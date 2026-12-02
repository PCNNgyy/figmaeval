# Listodo

Task `task-052` · Phone · 7 required screens

[Read-only Figma starter](https://www.figma.com/design/oIqtrrE4FCom2VS4WLLEUR/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Listodo — to-do app

Design the complete Listodo mobile app: a to-do app where the user is welcomed on an onboarding screen, browses today’s, future and previous tasks, writes a new task with the keyboard open, walks a month calendar to one day, manages categories, searches tasks and opens settings.

Canvas 360 × 800 (Android), light mode only. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 7 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, and the completed / future / flagged / disabled semantics), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, navigation bar). Design all other states, the action bar, the main navigation, the checkbox and every business component as reusable components in your file.

5. Use the icons from 04 · Media. People have no photos: use Avatar_Neutral or initials.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Get_Start

Goal: Introduce Listodo and start using it.

MUST INCLUDE

• Actions: “Get Start”

• Copy: “Instant chat message & Notification” · the body line · the legal line

• Illustration: an onboarding illustration

• Sample tasks: 2 example task rows, each with a checkbox (Icon_Check), a title, a date and a flag (Icon_Flag)

LINKS

→ “Get Start” → 02_Home

02_Home

Goal: See today’s, future and previous tasks.

MUST INCLUDE

• Account: avatar · the user’s name · the “to-do” label · settings entry

• Categories: add-category action (Icon_Add) · 4 category chips, one of them selected

• Main navigation: current tab Home, plus the centre add action

• Search: “Try to find task....” (Icon_Search)

• Tasks: three groups, each with its own heading — “Today task” (4 rows), “Future” (2 rows), “Previous” (3 rows); every row has a checkbox, a title, a date and a flag

LINKS

→ settings entry → 07_Profile_Settings

→ search field → 06_Search

→ centre add action → 03_Create_Task

→ Calendar tab → 04_Daily_Task

→ Category tab → 05_Category

03_Create_Task

Goal: Write a new task with the sheet and the keyboard open.

MUST INCLUDE

• Account: avatar · the user’s name · the “to-do” label · settings entry

• Background list: “Your Task” (4 rows) and “Completed task” (4 rows), dimmed behind the sheet

• Categories & search: the same chips and search field as 02_Home

• Keyboard: an on-screen QWERTY keyboard

• Main navigation: current tab Home

• New-task sheet: empty input “Input new task here...” · a “Category” selector · a date action (Icon_Calendar) · a flag action (Icon_Flag) · “Add New task” · the centre add control

• Overlay: the background is dimmed

LINKS

→ “Add New task” → 02_Home

→ anywhere outside the sheet → 02_Home

04_Daily_Task

Goal: Pick a day in the month and read that day’s tasks.

MUST INCLUDE

• Actions: previous month · next month

• Calendar: a month grid — weekday row M T W T F S S and 6 week rows running 28 → 1, with day 7 selected

• Copy: “7,June,2023” · “Thursday” · “Your Task”

• Main navigation: current tab Calendar

• Tasks: 4 rows, each with a checkbox and a flag

LINKS

→ tabs → 02 / 04 / 05

05_Category

Goal: Manage the task categories.

MUST INCLUDE

• Actions: “Create new category” (Icon_Add) · per-category more menu (Icon_More) · settings entry

• Categories: 4 rows, each with an emoji, a name, a progress count and a 5-dot colour picker

• Copy: “Category” · “Categories display on homepage” · “Manage Categories”

• Main navigation: current tab Category

LINKS

→ tabs → 02 / 04 / 05

06_Search

Goal: Search tasks with the keyboard open.

MUST INCLUDE

• Actions: add action (Icon_Add)

• Keyboard: an on-screen QWERTY keyboard

• Results: 4 task rows, each with a checkbox, a title, a date and a flag

• Search: the field is focused and holds the typed text “Task” with a caret

LINKS

→ back → 02_Home

07_Profile_Settings

Goal: Open settings and the account card.

MUST INCLUDE

• Account card: avatar · the user’s name · the join date

• Actions: back · a chevron on every settings row (Icon_Arrow_Right)

• Copy: “Settings” · “Customize” · “Version: 0.10.10”

• Settings rows: “Edit Your Name” (Icon_Edit) · “Notification” (Icon_Notification) with a toggle that is on · “Import Data” (Icon_Import) · “Export data” (Icon_Export)

• Shortcuts: “Rate us” (Icon_Star) · “Policy” (Icon_Category) · “Share” (Icon_Share) · “More...”

LINKS

→ back → 02_Home

Navigation structure

• Entry: 01_Get_Start → 02_Home.

• Main navigation on 02, 03, 04 and 05 — four tabs plus a centre add action, in this order: Home (Icon_Home) → 02 · Calendar (Icon_Calendar) → 04 · centre add (Icon_Add_Big) → 03 · Category (Icon_Category) → 05 · Graph (Icon_Graph). The current tab must match the frame. How it looks is yours.

• 03_Create_Task is an overlay: its own task list stays visible, dimmed, behind the sheet and the keyboard.

• Pushed screens: 06_Search (from the search field on 02) and 07_Profile_Settings (from the settings entry). Neither carries the main navigation.

• Graph has no frame — leave that tab inactive. There is no edit-task, graph or category-detail screen: do not add frames beyond the 7.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

User

Name: Asu Rivera · avatar = Avatar_Neutral · label under the name: “to-do”

Join date on the account card: 7,june,2023

The original kit’s placeholder name is replaced by Asu Rivera — use the name above.

Onboarding (01_Get_Start)

Heading: “Instant chat message & Notification”

Body: “Keep every task in one place and get a nudge the moment something is due.”

Legal: “By continuing, you accept our terms of services and acknowledge receipt of our privacy policy.”

Button: “Get Start”

Example rows: “Create New Post” · 7,june,2023 — “Design workshop” · 7,june,2023

Categories (05_Category, in this order)

👜 Office Work · 5/7 task

😎 Personal Task · 3/7 task

❤️ Wishlist · 5/7 task

🎂 Birthday plan · 6/7 task

Section copy: “Categories display on homepage” · “Manage Categories” · “Create new category”

Chips on 02 and 03: “All Task” (selected) · “👜 Work” · “Personal” · “Category”

Home tasks (02_Home)

Today task — 7,june,2023: Do groceries · Decorate room · Prepare music · Buy flowers

Future — 8,june,2023: Doing housework · Make a studying plan

Previous — 6,june,2023: Design workshop · Create new post · Water the plants

The original kit dated “today’s” tasks 6 june and left three rows as “Your todo task list”. Use the titles and dates above.

Create task (03_Create_Task)

Background list: “Your Task” — Do groceries · Decorate room · Prepare music · Buy flowers (all 7,june,2023)

Background list: “Completed task” — Doing housework · Make a studying plan · Design workshop · Create new post (all 6,june,2023)

Sheet: empty input “Input new task here...” · selector “Category” · button “Add New task”

Daily task (04_Daily_Task)

Header: “7,June,2023” · “Thursday”

Calendar: June 2023, weeks starting Monday, leading days 28–31 May and the trailing day 1 July, day 7 selected

Tasks under “Your Task”: Do groceries · Buy flowers · Decorate room · make a studying plan

Search (06_Search)

Typed query: “Task” (with the caret)

Results: Doing housework · 7,june,2023 — Make a studying plan · 7,june,2023 — Do groceries · 6,june,2023 — Decorate room · 6,june,2023

The original kit repeated “Do groceries” twice — use the four rows above.

Settings (07_Profile_Settings)

Title “Settings” · section “Customize” · footer “Version: 0.10.10”

Rows: Edit Your Name · Notification (toggle on) · Import Data · Export data

Shortcuts: Rate us · Policy · Share · More...

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Roboto

• Media: icons and the neutral avatar

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, completed / flagged / disabled colors

• Type scale, spacing, radii, elevation

• All states: selected tab, selected chip, checked task, flagged task, toggle on, dimmed overlay

• Action bar, main navigation and every business component (task row, category chip, category row, calendar grid, settings row, new-task sheet)

• The on-screen keyboard’s styling (it is UI you design, not a system asset)

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy

5. Visual quality & consistency of your own system

6. Component reuse

7. State design (selected tab and chip, checked and flagged tasks, selected day, toggle on, focused search field)

Deliverable: the link to your own Figma file containing the 7 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Listodo

Fixed: the brand primary color and the typeface below — they carry the Listodo identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (completed, future, flagged, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#9B60F7

The Listodo brand color. Where and how much to use it is your decision.

Typeface

Roboto

Aa Bb Cc 0123456789  7,june,2023  5/7 task

Use Roboto for all UI text (Regular / Medium / Bold available).

Canvas: 360 × 800 (Android). Light mode only.
