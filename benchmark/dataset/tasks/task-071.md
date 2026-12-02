# Pitchside

Task `task-071` · Phone · 4 required screens

[Read-only Figma starter](https://www.figma.com/design/v9qb60VakDVApZaapZQVwj)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Pitchside — football match day

Design the complete Pitchside mobile app: a football companion that opens one finished match and lets a fan read the report, the stats, the line-up and the highlights without leaving it.

Canvas 390 × 844 (iPhone), light mode on a white background. Two of the four frames are taller than the screen — build those as tall frames. The prototype does not need to scroll.

How to work

1. Build exactly the 4 frames below, named exactly as written.

2. Everything in “Must include” must appear on that frame. Where it sits and how it looks is your call.

3. The brand primary color and the two typefaces are fixed. Everything else — neutrals, surfaces, spacing, radii, and the states of every control — is yours to define and apply consistently.

4. 02 · Components gives only a default Button and a default Text Field. Build every other control, and every other state, from these and from Foundations.

5. Use the club marks, competition mark, pitch artwork and icons from 04 · Media. These are original badges for fictional clubs — never substitute real clubs or a real broadcast.

6. Copy and data must match “Fixed data” verbatim.

Frames · goals · must include · links

Frame names are fixed. Must-include lists say what has to be there, not how to lay it out.

04_Overview

Goal: Read the match report at a glance.

MUST INCLUDE

• Status and header: the match state and the kick-off date

• Scoreline: both club marks and names, the score 3 – 3 with the shoot-out figures (4) and (2), the result line “Rovers win 4-2 on penalties” and the “Full-Time” marker

• Sub-tabs: “Overview” / “Stats” / “Playing XI” / “Video”, with Overview current

• Featured: a wide pitch artwork · a section label · a headline · the “Read more” action

• Two pitch-artwork tiles, each with the duration “04:22”, a section label and a title

LINKS

→ sub-tabs → 05 / 06 / 07

05_Stats

Goal: Read the match statistics.

MUST INCLUDE

• The same scoreline block as 04, kept identical

• Sub-tabs with “Stats” current

• A stats section headed “Attacking”, with “Total” rows for possession (47% / 41% and “13% in contest”), goals (1 / 3), inside the penalty area (2 / 3) and assists (3 / 3)

• Every row shows its two values with a bar between them

LINKS

→ sub-tabs → 04 / 06 / 07

06_Playing_XI

Goal: Read the line-up.

MUST INCLUDE

• The same scoreline block as 04, kept identical

• Sub-tabs with “Playing XI” current

• Sections “Goalkeeper”, “Defender”, “Forward” and “Midfield”, each with its player rows, each row showing the shirt number and the player name

LINKS

→ sub-tabs → 04 / 05 / 07

07_Video

Goal: Watch the match videos.

MUST INCLUDE

• The same scoreline block as 04, kept identical

• Sub-tabs with “Video” current

• Section “Featured Match”

• Four pitch-artwork tiles in a two-column grid, each with the duration “04:22”, a section label and a title

LINKS

→ sub-tabs → 04 / 05 / 06

Navigation structure

• Entry: 04_Overview. It is the only frame reachable on its own; the other three are views of the same match.

• All four frames share one header and one scoreline block. Only the panel below the sub-tabs changes — build that block once and reuse it.

• Sub-tabs move between 04 / 05 / 06 / 07 in any order.

• There is no fixtures list, no league table, no team page and no account screen. Leave those out.

• 06 and 07 are taller than 844 — build them as tall frames, do not shrink the type to fit.

Fixed data & copy

Use these values verbatim.

Brand

The app is called Pitchside.

Status bar time on every frame: 9:41

Phone frame: 390 × 844, white page background.

Scoreline block (all four frames)

State “Final” · kick-off “20:00 • 18 Dec 2022”

Home: mark + “Rovers” · away: mark + “Kings”

Score “3 – 3”, shoot-out “(4)” home and “(2)” away

Result line “Rovers win 4-2 on penalties”

Marker “Full-Time”

This block is identical on 04, 05, 06 and 07.

Overview (04)

Section “National Cup” · action “View all”

Featured: “Cup Final 2025” · “Rovers level late to force extra time” · action “Read more”

Tile A: “04:22” · “Cup Final 2025” · “Rovers level late to force extra time”

Tile B: “04:22” · “Cup Final 2025” · “Kings hold the midfield in the second half”

Stats (05)

Section “Attacking” · row label “Total”

Possession “47%” / “41%” · under it “13% in contest”

Goal “1” / “3”

Inside the penalty area “2” / “3”

Assists “3” / “3”

Home is always the left value, away the right.

Playing XI (06)

Section “Goalkeeper” — 1 · “Saad Alsheed”

Section “Defender” — 2 · “Pedro Miguel” / 7 · “Bassam Hisham” / 12 · “Karim Boudaif” / 12 · “Akram Afif”

Section “Forward” — 2 · “Pedro Miguel” / 7 · “Bassam Hisham”

Section “Midfield” — 2 · “Pedro Miguel” / 12 · “Akram Afif”

The repeated sample names are the data — keep them exactly.

Video (07)

Section “Featured Match”

Four tiles in a 2 × 2 grid, each “04:22” plus a section label and a title

Labels: “Cup Final 2025” × 4

Titles: “Rovers level late to force extra time” · “Kings hold the midfield in the second half” · “Rovers level late to force extra time” · “Kings hold the midfield in the second half”

Media in 04

Logo_Club_Home (Rovers) · Logo_Club_Away (Kings) · Logo_Competition (National Cup)

Photo_Feature on the wide featured tile; Photo_Pitch_01 to 04 on the grid tiles

Original fictional marks — do not substitute real clubs.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color #FF5050 · Manrope for UI · Bebas Neue for scores

• Media: 3 marks, 5 pitch artworks, 3 icons

• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every frame

• All other colors: neutrals, text and surface colors, semantic and state colors

• Type scale, spacing, radii and elevation

• All states: selected sub-tab, expanded row, current tab

• The scoreline block, the sub-tabs, the stat rows, the roster rows and the video tile

• The result marker and the possession bar treatment

How it is evaluated

Your file is compared with this brief on these points, in this order.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long screens (06, 07)

5. Visual quality & consistency of your own design decisions

6. Component reuse (one scoreline block across all four frames, one tile across all pitch artwork, one row across the stat and roster lists)

7. State design (selected sub-tab and the current view)

Deliverable: the link to your own Figma file with all 4 frames, named exactly as listed.

## 01 · Foundations 视觉规范

Foundations · Pitchside

Fixed: the brand primary color and the two typefaces — they carry the Pitchside identity. Everything else is yours to define and apply consistently: neutrals, text and surface colors, semantic colors, spacing, radii, elevation, and the states of every component you build.

Brand color

Brand primary

#FF5050

The Pitchside brand color — the win marker, the active sub-tab, the scoreline emphasis and primary actions. Where and how much to use it is your decision.

Typeface

Manrope

Aa Bb Cc 0123456789   Full-Time  ·  47%  ·  04:22

Manrope for all UI text — labels, body and titles (Regular / Medium / SemiBold / Bold / ExtraBold available).

Bebas Neue

3   3   ·   (4) – (2)

Bebas Neue for scores, penalty shoot-out figures and shirt numbers only — never for body copy or labels.

Canvas: 390 × 844 (iPhone). Light mode only, on a white page background. 07_Video and 08_Playing_XI scroll past the frame height — build those as tall frames.
