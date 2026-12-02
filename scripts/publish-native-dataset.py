#!/usr/bin/env python3
"""Materialize reviewed native blobs and package the public Figma starter release."""
import argparse
import base64
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
from pathlib import PurePosixPath
import re
import stat
import subprocess
import tempfile
import time
import urllib.error
import urllib.request
from zipfile import ZipFile, ZipInfo, ZIP_STORED

TASK_IDS = {f'task-{number:03d}' for number in range(1, 85)}
ROW_FIELDS = {'id', 'title', 'bytes', 'sha256', 'blob_sha', 'provenance'}
PROVENANCE_FIELDS = {'method', 'source_file_key', 'captured_text_blocks',
                     'captured_text_match', 'workspace'}


def validate_manifest(manifest):
    if not isinstance(manifest, dict) or set(manifest) != {'schema_version', 'release_tag', 'task_count', 'tasks'}:
        raise ValueError('Unexpected manifest fields')
    if manifest['schema_version'] != 'figmaeval-native/v1':
        raise ValueError('Unsupported manifest schema')
    if not isinstance(manifest['release_tag'], str) or not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9._-]{0,79}', manifest['release_tag']):
        raise ValueError('Invalid release tag')
    records = manifest['tasks']
    if not isinstance(records, list) or len(records) != 84:
        raise ValueError('This release requires all 84 tasks')
    if any(not isinstance(r, dict) or set(r) != ROW_FIELDS for r in records):
        raise ValueError('Unexpected task fields')
    if len({r['id'] for r in records}) != len(records):
        raise ValueError('Duplicate task IDs')
    for row in records:
        if not re.fullmatch(r'task-0(?:0[1-9]|[1-7][0-9]|8[0-4])', row['id']):
            raise ValueError('Unexpected task ID')
        if not re.fullmatch(r'[a-f0-9]{40}', row['blob_sha']):
            raise ValueError('Invalid Git blob digest')
        if not re.fullmatch(r'[a-f0-9]{64}', row['sha256']):
            raise ValueError('Invalid SHA-256 digest')
        if type(row['bytes']) is not int or not 0 < row['bytes'] <= 100 * 1024 * 1024:
            raise ValueError('Invalid native file size')
        if not isinstance(row['title'], str) or not row['title'].strip() or len(row['title']) > 300:
            raise ValueError('Invalid task title')
        provenance = row['provenance']
        if not isinstance(provenance, dict) or set(provenance) != PROVENANCE_FIELDS:
            raise ValueError('Unexpected provenance fields')
        if provenance['method'] not in {'native-browser-local-copy', 'native-template-cache', 'native-workspace-cleanup'}:
            raise ValueError('Unreviewed native export method')
        if not isinstance(provenance['source_file_key'], str) or not re.fullmatch(r'[A-Za-z0-9]{10,64}', provenance['source_file_key']):
            raise ValueError('Invalid source file key')
        if type(provenance['captured_text_blocks']) is not int or provenance['captured_text_blocks'] <= 0:
            raise ValueError('Missing captured source text')
        if provenance['captured_text_match'] != 'all' or provenance['workspace'] != 'empty-or-absent':
            raise ValueError('Unverified source content or nonempty workspace')
    if type(manifest['task_count']) is not int or manifest['task_count'] != len(records):
        raise ValueError('Task count mismatch')
    if {r['id'] for r in records} != TASK_IDS:
        raise ValueError('Incomplete task inventory')
    return sorted(records, key=lambda r: r['id'])


def verify_native(path, row):
    data = path.read_bytes()
    if len(data) != row['bytes'] or hashlib.sha256(data).hexdigest() != row['sha256']:
        raise ValueError(f"Integrity check failed: {row['id']}")
    git_sha = hashlib.sha1(b'blob ' + str(len(data)).encode() + b'\0' + data).hexdigest()
    if git_sha != row['blob_sha']:
        raise ValueError(f"Git blob check failed: {row['id']}")
    with ZipFile(path) as archive:
        members = archive.infolist()
        if len(members) > 20000 or len({m.filename for m in members}) != len(members):
            raise ValueError(f"Invalid ZIP inventory: {row['id']}")
        if sum(m.file_size for m in members) > 1024 ** 3:
            raise ValueError(f"Unreasonably large expanded ZIP: {row['id']}")
        for member in members:
            name = PurePosixPath(member.filename)
            if (name.is_absolute() or '..' in name.parts or '\\' in member.filename
                    or re.match(r'^[A-Za-z]:', member.filename)
                    or '\x00' in member.filename or member.flag_bits & 1
                    or stat.S_ISLNK(member.external_attr >> 16)):
                raise ValueError(f"Unsafe native ZIP member: {row['id']}")
        if archive.testzip() is not None:
            raise ValueError(f"Broken native ZIP: {row['id']}")
        if not archive.read('canvas.fig').startswith(b'fig-kiwi'):
            raise ValueError(f"Not a native Figma canvas: {row['id']}")


def download_blob(repository, row):
    request = urllib.request.Request(
        f"https://api.github.com/repos/{repository}/git/blobs/{row['blob_sha']}",
        headers={'Accept': 'application/vnd.github+json',
                 'Authorization': 'Bearer ' + os.environ['GH_TOKEN'],
                 'X-GitHub-Api-Version': '2022-11-28'})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(request, timeout=180) as response:
                # A base64 blob must fit comfortably below this strict response bound.
                payload = response.read(row['bytes'] * 2 + 65537)
            if len(payload) > row['bytes'] * 2 + 65536:
                raise ValueError('Oversized GitHub blob response')
            blob = json.loads(payload)
            if blob.get('encoding') != 'base64' or blob.get('sha') != row['blob_sha'] or blob.get('size') != row['bytes']:
                raise ValueError('Unexpected GitHub blob response')
            return base64.b64decode(''.join(blob['content'].split()), validate=True)
        except (urllib.error.URLError, TimeoutError) as error:
            retryable = not isinstance(error, urllib.error.HTTPError) or error.code in (429, 500, 502, 503, 504)
            if not retryable or attempt == 3:
                raise
            time.sleep(2 ** attempt)


def add_deterministic_file(archive, path, name):
    info = ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
    info.compress_type = ZIP_STORED
    info.external_attr = (stat.S_IFREG | 0o644) << 16
    archive.writestr(info, path.read_bytes())


def check_published(manifest, repository):
    """Allow immutable release reruns without fetching potentially pruned Git blobs."""
    tag = manifest['release_tag']
    request = urllib.request.Request(
        f'https://api.github.com/repos/{repository}/releases/tags/{tag}',
        headers={'Accept': 'application/vnd.github+json',
                 'Authorization': 'Bearer ' + os.environ['GH_TOKEN'],
                 'X-GitHub-Api-Version': '2022-11-28'})
    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            release = json.load(response)
    except urllib.error.HTTPError as error:
        if error.code == 404:
            return False
        raise
    if release['draft']:
        return False
    if release['tag_name'] != tag:
        raise ValueError('Unexpected published release tag')
    expected = {r['id'] + '.fig': r for r in manifest['tasks']}
    names = set(expected) | {'figmaeval-native-tasks.zip', 'native-manifest.json', 'SHA256SUMS.txt'}
    assets = release['assets']
    if len(assets) != len(names) or {a['name'] for a in assets} != names:
        raise ValueError('Published release has an incomplete or unexpected asset inventory')
    for asset in assets:
        if asset['state'] != 'uploaded' or asset['size'] <= 0:
            raise ValueError('Published release contains an incomplete asset: ' + asset['name'])
        if asset['name'] in expected:
            row = expected[asset['name']]
            if asset['size'] != row['bytes']:
                raise ValueError('Published native file size differs: ' + asset['name'])
            if asset.get('digest') and asset['digest'] != 'sha256:' + row['sha256']:
                raise ValueError('Published native file digest differs: ' + asset['name'])
    with tempfile.TemporaryDirectory(prefix='figmaeval-release-check-') as directory:
        subprocess.run(['gh', 'release', 'download', tag, '--repo', repository,
                        '--pattern', 'native-manifest.json', '--dir', directory], check=True)
        published = json.loads((Path(directory) / 'native-manifest.json').read_text())
    published['tasks'] = validate_manifest(published)
    if published != manifest:
        raise ValueError('Published release differs from reviewed manifest; use a new release tag')
    return True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--manifest', type=Path, required=True)
    parser.add_argument('--output', type=Path)
    parser.add_argument('--local-source', type=Path, help='Validate local exports instead of downloading')
    parser.add_argument('--check-published', action='store_true',
                        help='Check immutable published assets before fetching any Git blobs')
    args = parser.parse_args()
    manifest = json.loads(args.manifest.read_text())
    records = validate_manifest(manifest)
    manifest['tasks'] = records
    repository = os.environ.get('GITHUB_REPOSITORY', 'PCNNgyy/figmaeval')
    if not re.fullmatch(r'[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+', repository):
        raise ValueError('Invalid GitHub repository')
    if args.check_published:
        published = check_published(manifest, repository)
        if os.environ.get('GITHUB_OUTPUT'):
            with open(os.environ['GITHUB_OUTPUT'], 'a') as output:
                output.write('already_published=' + str(published).lower() + '\n')
        print('Complete identical dataset is already published; no Git blobs needed.'
              if published else 'No published dataset yet; continue verification and packaging.')
        return
    if args.output is None:
        parser.error('--output is required unless --check-published is used')
    args.output.mkdir(parents=True, exist_ok=True)
    if any(args.output.iterdir()):
        raise ValueError('Output directory must be empty; refusing stale release assets')

    def materialize(row):
        dest = args.output / (row['id'] + '.fig')
        if args.local_source:
            data = (args.local_source / dest.name).read_bytes()
        else:
            data = download_blob(repository, row)
        temporary = dest.with_suffix('.fig.partial')
        try:
            temporary.write_bytes(data)
            verify_native(temporary, row)
            temporary.replace(dest)
        finally:
            temporary.unlink(missing_ok=True)
        print(f"Verified {row['id']}: {len(data)} bytes", flush=True)

    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(materialize, records))
    # Only reviewed release fields are distributed; no account state or export logs.
    public = {k: manifest[k] for k in ('schema_version', 'release_tag', 'task_count', 'tasks')}
    (args.output / 'native-manifest.json').write_text(json.dumps(public, indent=2, ensure_ascii=False, sort_keys=True) + '\n', encoding='utf-8')
    instructions = (
        '# FigmaEval native task files\n\n'
        f"This archive contains {len(records)} native Figma starter files.\n\n"
        'Import a .fig file from the Figma file browser into your own Drafts. '
        'Read Start Here and Foundations, inspect Components and Media, and work in Workspace. '
        'Each file remains native and editable. A Figma account is needed to import or edit; '
        'no benchmark runtime or Claude Code setup is needed to obtain the dataset.\n\n'
        'Task descriptions: https://pcnngyy.github.io/figmaeval/#dataset\n'
        'Source artwork, fonts and UI kits retain their original terms.\n')
    (args.output / 'README.txt').write_text(instructions)
    checksums = ''.join(f"{r['sha256']}  {r['id']}.fig\n" for r in records)
    (args.output / 'SHA256SUMS.txt').write_text(checksums)
    # Native .fig files are already compressed; store them without a second compression pass.
    bundle = args.output / 'figmaeval-native-tasks.zip'
    pending_bundle = bundle.with_suffix('.zip.partial')
    with ZipFile(pending_bundle, 'w', compression=ZIP_STORED, allowZip64=True) as archive:
        for name in ['README.txt', 'native-manifest.json', 'SHA256SUMS.txt']:
            add_deterministic_file(archive, args.output / name, name)
        for row in records:
            add_deterministic_file(archive, args.output / (row['id'] + '.fig'), 'tasks/' + row['id'] + '.fig')
    if pending_bundle.stat().st_size >= 2_000_000_000:
        pending_bundle.unlink()
        raise ValueError('Bundle exceeds release asset limit; split explicitly before publishing')
    pending_bundle.replace(bundle)
    print(f'Packaged {len(records)} files, {bundle.stat().st_size} bytes', flush=True)


if __name__ == '__main__':
    main()
