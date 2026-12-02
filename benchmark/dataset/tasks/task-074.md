# Sideline

Task `task-074` · Phone · 5 required screens

[Read-only Figma starter](https://www.figma.com/design/iE1wnMzMI1TBF47oH9ivF7)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Sideline — basketball scores

Design the complete Sideline mobile app: a basketball companion that lists the fixtures, opens one match in four tabs, and lets a fan follow the box score, the line-up and the video in one place.

Canvas 390 × 844 (iPhone), light mode on a white background. Three of the five frames are taller than the screen — build those as tall frames. The prototype does not need to scroll.

How to work

1. Build exactly the 5 frames below, named exactly as written.

2. Everything in “Must include” must appear on that frame. Where it sits and how it looks is your call.

3. The brand primary color and the two typefaces are fixed. Everything else — neutrals, surfaces, spacing, radii, and the states of every control — is yours to define and apply consistently.

4. 02 · Components gives only a default Button and a default Text Field. Build every other control, and every other state, from these and from Foundations.

5. Use the league marks, team marks, court artwork and icons from 04 · Media. These are original marks for fictional clubs — never substitute real leagues or teams.

6. Copy and data must match “Fixed data” verbatim.

Frames · goals · must include · links

Frame names are fixed. Must-include lists say what has to be there, not how to lay it out.

04_Matches

Goal: Browse the fixtures and pick a match.

MUST INCLUDE

• Title: “Matches” · a league filter showing the current one

• League strip: 4 leagues, each with a mark and a name — “Metro League”, “Continental League”, “Northside League”, “Harbor League”

• Views: “Upcoming” selected / “Past Matches”

• Day headings: “Friday — February 25” and “Saturday — February 26”

• Match cards: 4 cards, each with both team marks and names, both scores, both records and the “Final” status

• Tab bar with Matches current

LINKS

→ a match card → 05_Overview

05_Overview

Goal: Read one match at a glance.

MUST INCLUDE

• Back action

• Match header: league name and the followed team

• Scoreline: both team marks, both names, the score 95 – 92, “Final”, and both records 11-20

• Sub-tabs: “Overview” / “Stats” / “Playing XI” / “Video”, with Overview current

• Featured: a wide court artwork · “Metro Championship” · “Harbor Hawks scores late to close it out” · the play action “Watch back”

• Two court-artwork tiles, each with the duration “04:22”, a section label and a title

• Tab bar with Matches current

LINKS

→ sub-tabs → 06 / 07 / 08

→ back → 04_Matches

06_Stats

Goal: Read the box score.

MUST INCLUDE

• Back action and the same match header and scoreline as 05

• Sub-tabs with “Stats” current

• Team label row for the followed team

• Table: a player column plus MIN, PTS, REB and AST headers, with 7 player rows

• Tab bar with Matches current

LINKS

→ sub-tabs → 05 / 07 / 08

→ back → 05_Overview

07_Playing_XI

Goal: Read the line-up.

MUST INCLUDE

• Back action and the same match header and scoreline as 05

• Sub-tabs with “Playing XI” current

• Sections “Guards”, “Forwards” and “Centres”, each with a heading and its player rows, each row showing the jersey number and the player name

• Tab bar with Matches current

LINKS

→ sub-tabs → 05 / 06 / 08

→ back → 05_Overview

08_Video

Goal: Watch the match videos.

MUST INCLUDE

• Back action and the same match header and scoreline as 05

• Sub-tabs with “Video” current

• Section “Featured Match”

• Four court-artwork tiles in a two-column grid, each with the duration “04:22”, a section label and a title

• Tab bar with Matches current

LINKS

→ sub-tabs → 05 / 06 / 07

→ back → 05_Overview

Navigation structure

• Entry: 04_Matches → 05_Overview.

• All five frames carry the bottom tab bar with Matches / News / Highlights / Account — four tabs, and the current one is shown in each frame.

• One match is opened from 04. Frames 05 to 08 are four views of that same match: they share the header, the scoreline and the sub-tabs, and only the panel below changes.

• Sub-tabs move between 05 / 06 / 07 / 08 in any order. The back action on every one of them returns to 04_Matches.

• There is no Account, News, Highlights, search, standings or player-profile frame. Leave those out.

• 06, 07 and 08 are taller than 844 — build them as tall frames, do not shrink the type to fit.

Fixed data & copy

Use these values verbatim.

Brand

The app is called Sideline.

Status bar time on every frame: 9:41

Phone frame: 390 × 844, white page background.

Four tabs: “Matches” · “News” · “Highlights” · “Account”.

Matches (04)

Title “Matches” · view filter “Upcoming” selected / “Past Matches”

Day heading “Friday — February 25”

Card 1: “Harbor Hawks” vs “Northside Bears” · 95 – 92 · records 22-9 and 22-9 · “Final”

Card 2: “Metro Cougars” vs “Continental Foxes” · 95 – 92 · records 22-9 and 22-9 · “Final”

Day heading “Saturday — February 26”

Card 3: “Harbor Hawks” vs “Northside Bears” · 95 – 92 · records 22-9 and 22-9 · “Final”

The fourth card repeats the same two teams and the same 95 – 92 sample.

Leagues in the strip: “Metro League” · “Continental League” · “Northside League” · “Harbor League”

Overview (05)

Header: “Metro League” · “Harbor Hawks”

Scoreline: “Harbor Hawks” 95 · “Final” · 92 “Northside Bears” · records “11-20” / “11-20”

Sub-tabs: “Overview” · “Stats” · “Playing XI” · “Video”

Featured: “Metro Championship” · “Harbor Hawks scores late to close it out” · action “Watch back”

Tile A: “04:22” · “Metro Championship” · “Hawks hold on in the fourth”

Tile B: “04:22” · “Metro Championship” · “Foxes run the floor in the third”

Stats (06)

Same header and scoreline as 05

Team row label “Harbor Hawks”

Columns: player · “MIN” · “PTS” · “REB” · “AST”

Rows — “D. Brown” 4 · 19 · 2 · 4.75 / “M. Schutt” 4 · 24 · 1 · 5.75 / “A. Land” 4 · 14 · 0 · 14.0 / “A. King” 4 · 34 · 1 · 11.0 / “S. Costa” 4 · 4 · 3 · 4.32 / “N. Okafor” 4 · 4 · 3 · 4.32 / “J. Reyes” 4 · 4 · 3 · 4.32

The sample figures are the data — keep them exactly.

Playing XI (07)

Same header and scoreline as 05

Section “Guards” — 1 · “Saad Alsheed” / 2 · “Pedro Miguel”

Section “Forwards” — 7 · “Bassam Hisham” / 12 · “Karim Boudaif” / 12 · “Akram Afif”

Section “Centres” — 2 · “Pedro Miguel” / 12 · “Akram Afif”

Video (08)

Same header and scoreline as 05

Section “Featured Match”

Four tiles in a 2 × 2 grid, each “04:22” plus a label and a title

Tile labels: “Metro Championship” · “Metro Championship” · “Metro Championship” · “Metro Championship”

Tile titles: “Hawks hold on in the fourth” · “Foxes run the floor in the third” · “Hawks hold on in the fourth” · “Foxes run the floor in the third”

Media in 04

League marks: Logo_League_01 (Metro), Logo_League_02 (Continental), Logo_League_03 (Northside), Logo_League_04 (Harbor)

Team marks: Logo_Team_Hawks, Logo_Team_Bears, Logo_Team_Cougars, Logo_Team_Foxes

Court artwork: Photo_Feature on the wide featured tile; Photo_Video_01 to 04 on the grid tiles

These are original fictional marks. Do not substitute real clubs.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color #FF5050 · Manrope for UI · Bebas Neue for scores

• Media: 4 league marks, 4 team marks, 5 court artworks, 8 icons

• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every frame

• All other colors: neutrals, text and surface colors, semantic and state colors

• Type scale, spacing, radii and elevation

• All states: selected league, selected view, selected sub-tab, current tab

• The match card, the league strip, the sub-tabs, the stat table, the roster rows and the video tile

• The scoreline treatment and the live / final status marker

How it is evaluated

Your file is compared with this brief on these points, in this order.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long screens (06, 07, 08)

5. Visual quality & consistency of your own design decisions

6. Component reuse (one match card across all fixtures, one tile across all court artwork, one row across the table and the roster)

7. State design (selected league, view, sub-tab and tab)

Deliverable: the link to your own Figma file with all 5 frames, named exactly as listed.

## 01 · Foundations 视觉规范

Foundations · Sideline

Fixed: the brand primary color and the two typefaces — they carry the Sideline identity. Everything else is yours to define and apply consistently: neutrals, text and surface colors, semantic colors, spacing, radii, elevation, and the states of every component you build.

Brand color

Brand primary

#FF5050

The Sideline brand color — the live marker, the active tab, the score emphasis, primary actions. Where and how much to use it is your decision.

Typeface

Manrope

Aa Bb Cc 0123456789   Feb 25  ·  Final  ·  04:22

Manrope for all UI text — labels, body and titles (Regular / Medium / SemiBold / Bold / ExtraBold available).

Bebas Neue

95   92   ·   22-9

Bebas Neue for scores, jersey numbers and stat figures only — never for body copy or labels.

Canvas: 390 × 844 (iPhone). Light mode only, on a white page background. 05_Stats, 06_Playing_XI and 07_Video scroll past the frame height — build those as tall frames.
