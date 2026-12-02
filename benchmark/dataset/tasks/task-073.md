# Routiner

Task `task-073` · Phone · 6 required screens

[Read-only Figma starter](https://www.figma.com/design/cHuFWdNXsUbsfIVMv1xf68)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Routiner — habit tracker

Design the complete Routiner mobile app: a habit tracker where the user picks their first habits, runs the daily check-in from Home, joins a group challenge, creates a custom habit, reviews the weekly activity report and climbs the leaderboard.

Canvas 393 × 844 (iPhone), light mode only. 02_Home, 03_Challenge_Detail and 06_Leaderboard scroll past the frame height — build each as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 6 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, success, streak, failure, medal, disabled, selected), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar, the segmented controls and every business component as reusable components in your file.

5. Use the icons and the avatars from 04 · Media. Habit icons are emoji, set in the system emoji font — the source kit uses 💧 🏃🏻‍♀️ 📖 🧘🏻‍♀️ 🧑🏻‍💻 📕 🌿 😴 🚶‍♀️.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Create_Account

Goal: Pick the first habits during onboarding.

MUST INCLUDE

• Copy: “Create Account” · “Choose your first habits” · “You may make more habits later”

• Habit choices: 8 tiles, each with its emoji and its label — Drink water, Run, Read books, Meditate, Study, Journal, Water plant, Sleep

• Selection: Drink water is selected; the other 7 are not

• Actions: back (Icon_Arrow_Left) · primary “Next”

• Header: title bar, no tab bar

LINKS

→ back → 02_Home

→ “Next” → 02_Home

02_Home

Goal: Run the daily check-in and see goals at a glance.

MUST INCLUDE

• Header: greeting “Hi, Mert 👋” · subtitle “Let’s make habits together!” · notification bell (Icon_Time area) · calendar entry (Icon_Calendar)

• Views: “Today” (selected) / “Clubs” with a count of 2

• Date strip: 8 days, Tue 2 to Tue 9, “3 SAT” selected, weekday abbreviations under each day

• Daily progress: a circular “%25” indicator · “Your daily goals almost done!” · “1 of 4 completed”

• Challenges: heading “Challenges” · action “VIEW ALL” · one card “Best Runners! 🏃” · “5 days 13 hours left” · “2 friends joined” · two overlapping avatars · progress bar at 72 of 313

• Habits: heading “Habits” · action “VIEW ALL” · 3 rows, each with emoji, title, progress line, avatar stack and an add control (Icon_Plus)

• Main navigation: current tab Home

LINKS

→ the challenge card → 03_Challenge_Detail

→ “VIEW ALL” under Challenges → 03_Challenge_Detail

→ the add control (Icon_Plus) → 04_Create_Custom_Habit

→ tabs → 02 / 05 / 06

03_Challenge_Detail

Goal: Read a group challenge and join it.

MUST INCLUDE

• Actions: back (Icon_Arrow_Left) · add (Icon_Plus)

• Artwork: a running emoji 🏃🏻 over the brand surface

• Challenge: “Best Runners!” · “May 28 to 4 June”

• Members: 5 overlapping avatars plus a “+9” chip

• About: the description paragraph

• Primary action: “Join the Challenge”

• Tasks: heading “Tasks” · 4 rows, each with emoji, title, progress line and an avatar stack

LINKS

→ back → 02_Home

→ “Join the Challenge” → 02_Home

04_Create_Custom_Habit

Goal: Define a new habit with its goal and reminder.

MUST INCLUDE

• Copy: “Create Custom Habit”

• Actions: back (Icon_Arrow_Left)

• Name: field labelled “NAME” holding “Walk”

• Icon and color: section “ICON AND COLOR” · two selectors — “Walking / Icon” with 🚶‍♀️ and “Orange / Color” with an orange swatch

• Goal: section “GOAL” · “1 times” · “or more per day” · an edit control (Icon_Edit) · an interval row “Daily” · “Every day”

• Reminders: section “REMINDERS” · helper “Remember to set off time for a workout today.” · a switch in the on position · a time row “09:30” · “Every day” · action “Add Reminder”

• Habit type: section “HABIT TYPE” · “Build” (selected) / “Quit”

• Location: section “LOCATION”

• Primary action: “Add Habit”

LINKS

→ back → 02_Home

→ “Add Habit” → 02_Home

05_Activity

Goal: Review the weekly report for all habits.

MUST INCLUDE

• Copy: “Activity” · profile entry (Icon_Profile)

• Ranges: “Daily” / “Weekly” (selected) / “Monthly”

• Period: “This week” · “May 28 - Jun 3” · previous and next arrows (Icon_Arrow_Left, Icon_Arrow_Right)

• Summary card: “All Habits” · “Summary” · a collapse control (Icon_Arrow_Down) · 6 stat pairs — SUCCESS RATE %98 · COMPLETED 244 · POINTS EARNED 322 · BEST STREAK DAY 22 · SKIPPED 4 · FAILED 2

• Habits card: “Habits” · “Comparison by week” · chip “Burn! 32 habits” · a line chart with the axis labels 4 to 11

• Mood card: “Happy” · “Avg. Mood” · a mood grid over 7 days labelled S M T W T F S

• Main navigation: current tab Activity

LINKS

→ “< ” / “ > ” change the week → 05_Activity

→ tabs → 02 / 05 / 06

06_Leaderboard

Goal: See where the user ranks this week.

MUST INCLUDE

• Copy: “Leaderboard”

• Actions: back (Icon_Arrow_Left)

• Ranges: “Daily” / “Weekly” (selected) / “Monthly”

• Podium: 3 ranked members with avatar, name, rank and points — 1st Mert Kahveci 1452 · 2nd MirayK 1223 · 3rd Onur O. 968 · a crown on 1st · concentric rings behind

• Rest of the board: 5 rows from rank 4, each with rank, name, points and avatar

LINKS

→ back → 02_Home

→ rank rows → 06_Leaderboard

Navigation structure

• Entry: 01_Create_Account → 02_Home.

• Main navigation on 02 and 05 — a bar with a raised centre action, five slots in this order: Home (Icon_Home) → 02 · Activity (Icon_Discovery) → 05 · create (Icon_Plus, raised, on the brand color) → 04 · Leaderboard (Icon_Medal) → 06 · Profile (Icon_Profile), which has no frame. The current tab must match the frame.

• Pushed screens with back and no tab bar: 01, 03, 04, 06.

• 03 is reached from 02 only. 04 is reached from 02 only.

• There is no sign-up, profile, clubs or reminder-edit screen: do not add frames beyond the 6.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Routiner. It has no logo image — set the wordmark in the task typeface.

Status bar time on every frame: 9:41

The signed-in user is Mert.

Create Account (01)

Title: “Create Account”

Header: “Choose your first habits” · “You may make more habits later”

Tiles, in this order: 💧 Drink water · 🏃🏻‍♀️ Run · 📖 Read books · 🧘🏻‍♀️ Meditate · 🧑🏻‍💻 Study · 📕 Journal · 🌿 Water plant · 😴 Sleep

Button: “Next”

Home (02)

Greeting: “Hi, Mert 👋” · “Let’s make habits together!”

Views: “Today” (selected) · “Clubs”, count 2

Date strip: 2 TUE · 3 SAT (selected) · 4 SUN · 5 MON · 6 TUE · 7 WED · 8 THU · 9 FRI

Progress: “%25” · “Your daily goals almost done! 🔥” · “1 of 4 completed”

Challenge card: “Best Runners! 🏃” · “5 days 13 hours left” · “2 friends joined”

Habits: 💧 Drink the water · 500/2000 ML

🚶 Walk · 0/10000 STEPS

🌿 Water Plants · 0/1 TIMES

Challenge Detail (03)

Title: “Best Runners!” · “May 28 to 4 June”

Members: 5 avatars shown, then “+9”

About: “Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.”

Button: “Join the Challenge”

Tasks: 💧 Drink the water · 500/2000 ML

🚶 Walk · 0/10000 STEPS

🌿 Water Plants · 0/1 TIMES

🧘 Meditate · 30/300 MINUTES

Create Custom Habit (04)

Section labels, in order: NAME · ICON AND COLOR · GOAL · REMINDERS · HABIT TYPE · LOCATION

Name value: “Walk”

Selectors: “Walking” / “Icon” · “Orange” / “Color”

Goal: “1 times” · “or more per day” · “Daily” · “Every day”

Reminder: “Remember to set off time for a workout today.” · switch on · “09:30” · “Every day” · “Add Reminder”

Habit type: “Build” (selected) · “Quit”

Button: “Add Habit”

LOCATION has a section label and no filled value in the source — keep the section, leave the value to your own design.

Activity (05)

Title: “Activity”

Period: “This week” · “May 28 - Jun 3”

Summary: “All Habits” · “Summary”

Stats, label then value: SUCCESS RATE %98 · COMPLETED 244 · POINTS EARNED 322 · BEST STREAK DAY 22 · SKIPPED 4 · FAILED 2

Habits: “Habits” · “Comparison by week” · “Burn!” · “32 habits”

Chart axis: 4 5 6 7 8 9 10 11

Mood: “Happy” · “Avg. Mood” · day labels S M T W T F S

Leaderboard (06)

Title: “Leaderboard”

Podium: 1st Mert Kahveci · 1452 · 2nd MirayK · 1223 · 3rd Onur O. · 968

Rank 4 Jennings Stohler · 912 Points

Rank 5 Scotty Tovias · 846 Points

Rank 6 Amelina Aguila · 771 Points

Rank 7 Kally Cirrincione · 693 Points

Rank 8 Layla Schupbach · 555 Points

Media in 04 · Media

Avatar_1 to Avatar_8 are the kit’s own photos. Which member wears which avatar is your decision — reuse and crop them.

The icons ship at 24 × 24.

Habit icons are emoji, not image assets.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Inter

• Media: the icons, the avatars

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, success, streak, failure, medal, disabled, selected

• Type scale, spacing, radii, elevation

• All states: selected day, selected view, selected habit tile, selected habit type, switch on/off, active tab

• Headers, tab bar with its raised centre action, segmented controls and every business component (habit row, challenge card, stat pair, rank card, progress ring, avatar stack)

• The progress ring, the line chart and the mood grid

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long scrolling frames

5. Visual quality & consistency of your own system

6. Component reuse (one habit row across Home and Challenge Detail)

7. Data visualisation (progress ring, line chart, mood grid, podium)

Deliverable: the link to your own Figma file containing the 6 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Routiner

Fixed: the brand primary color and the typeface below — they carry the Routiner identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (success, streak orange, failure red, medal gold, disabled, today/selected chip), type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#3843FF

The Routiner brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  98%  244  1452

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 393 × 844 (iPhone). Light mode only. 02_Home, 03_Challenge_Detail and 06_Leaderboard scroll past the frame height — build each as one tall frame.
