"""Validate the published task corpus and the release guard's narrow exception."""
import copy
import hashlib
import importlib.util
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('release_guard', ROOT/'scripts/check-release.py')
guard = importlib.util.module_from_spec(spec)
spec.loader.exec_module(guard)


class TaskReleaseTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files = {str(p.relative_to(ROOT)): p.read_bytes()
                     for p in (ROOT/'dataset').rglob('*') if p.is_file()}
        cls.manifest = json.loads(cls.files['dataset/tasks.json'])

    def test_full_paper_scope_and_unique_screen_inventory(self):
        tasks = self.manifest['tasks']
        self.assertEqual(len(tasks), 84)
        self.assertEqual({t['id'] for t in tasks}, {f'task-{i:03d}' for i in range(1, 85)})
        self.assertEqual(sum(t['expected_screens'] for t in tasks), 783)
        for task in tasks:
            frames = task['required_frames']
            self.assertEqual(len(frames), task['expected_screens'])
            self.assertEqual(len(set(frames)), len(frames), task['id'])
            self.assertEqual([s['name'] for s in task['screens']], frames)
            text = self.files['dataset/'+task['brief']].decode()
            self.assertIn(task['starter_url'], text)
            for frame in frames:
                self.assertIn(frame, text, (task['id'], frame))
            self.assertTrue(task['captured_pages'])
            self.assertTrue(all(p['text_blocks'] > 0 for p in task['captured_pages']))

    def test_only_the_exact_reviewed_corpus_receives_an_exception(self):
        trusted = guard.reviewed_task_files(self.files)
        self.assertEqual(len(trusted), 85)
        self.assertNotIn('dataset/README.md', trusted)
        for name in trusted:
            self.assertTrue(guard.allowed_path(name))
            self.assertEqual(guard.scan_content(self.files[name], reviewed_task=True), [])
        tampered = dict(self.files)
        tampered['dataset/tasks/task-001.md'] += b'\nChanged content\n'
        self.assertEqual(guard.reviewed_task_files(tampered), set())
        # Updating the manifest to agree with changed text still requires a new review pin.
        manifest = copy.deepcopy(self.manifest)
        manifest['tasks'][0]['brief_sha256'] = hashlib.sha256(tampered['dataset/tasks/task-001.md']).hexdigest()
        tampered['dataset/tasks.json'] = json.dumps(manifest).encode()
        self.assertEqual(guard.reviewed_task_files(tampered), set())
        missing = dict(self.files)
        del missing['dataset/tasks/task-084.md']
        self.assertEqual(guard.reviewed_task_files(missing), set())

    def test_task_exception_never_exempts_secrets_or_internal_paths(self):
        for value in ['gh'+'p_'+'A'*32, '/mnt/'+'afs-project/person/runtime',
                      '-----BEGIN '+'OPENSSH PRIVATE KEY-----']:
            self.assertTrue(guard.scan_content(value.encode(), reviewed_task=True))
        for name in ['dataset/accounts.json', 'dataset/tasks/task-085.md',
                     'dataset/tasks/task-000.md', 'dataset/tasks/design.png']:
            self.assertFalse(guard.allowed_path(name), name)


if __name__ == '__main__':
    unittest.main()
