# Habify

Task `task-049` · Phone · 6 required screens

[Read-only Figma starter](https://www.figma.com/design/elu3FZGvfjGRPc5Ydv20zp/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Habify — habit tracking app

Design the complete Habify mobile app: a habit tracker where the user is welcomed, picks their first habits in a two-step setup, sees today’s habits and streak on the home screen, opens one habit’s statistics, creates a new habit and reviews the monthly streak.

Canvas 402 × 874 (iPhone); the home, detail and streak screens run to 994–1091. Light mode only, on an off-white page background. Build the long screens as tall frames. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 6 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color, the near-black action color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, the pastel category tints, completed / uncompleted / priority / disabled), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the header, the floating nav bar, the selection controls and every business component as reusable components in your file.

5. Use the logo, the intro image and the icons from 04 · Media. People have no photos: use Avatar_Neutral or initials.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Intro

Goal: Welcome the user and start the setup.

MUST INCLUDE

• Actions: “Get Started” · “Already Have Account?”

• Brand: the “Habify” wordmark, set in the task typeface

• Copy: “Welcome to Habify!” · “Small habits, create big changes with Habify” · the body paragraph

• Image: Photo_Intro

LINKS

→ “Get Started” → 02_Setup_Habits

02_Setup_Habits

Goal: Pick the first habits, step 2 of 2.

MUST INCLUDE

• Actions: “Skip” · “Add Custom Habit” · “Finish”

• Copy: “Two steps to get started a Habit!”

• Habit cards: 2 suggested habits, each with its name, its priority, its duration and its notification time · one already added, one still to add

• Step: step 2 of 2 is current

LINKS

→ “Finish” → 03_Home

→ “Skip” → 03_Home

03_Home

Goal: See today’s habits and the running streak.

MUST INCLUDE

• Account: greeting with the user’s name · menu · notifications (Icon_Notification)

• Habits: 3 habit cards, each with its name, its streak count, its countdown line and a Completed / Uncompleted state (Icon_Tick_Circle)

• Main navigation: the floating nav bar · current tab Home

• Streak: “68 Days” · “Streak Steps” · “Keep up your streak!”

• Week strip: 5 days from Wed 23 to Sun 27 · the current day selected

LINKS

→ a habit card → 04_Habit_Detail

→ streak card → 06_Streak

→ add action → 05_Add_Habit

→ tabs → 03 / 06

04_Habit_Detail

Goal: Read one habit’s statistics.

MUST INCLUDE

• Actions: back (Icon_Arrow_Left) · more (Icon_More) · “Get Started”

• Description: “Description” + the paragraph

• Habit: “Read Book Before Sleep” · its category, priority, duration, time window and repetition

• Stats: “Streak” 18 · “Goals” · Habit Completed 68 · Habit Missed 24 · Longest Streak 68 · Completed Rate 86%

LINKS

→ back → 03_Home

→ “Get Started” → 03_Home

05_Add_Habit

Goal: Create a new habit.

MUST INCLUDE

• Actions: back · more · “Create”

• Category: “Category” · 6 options · exactly one selected

• Fields: Name (empty, “Enter your name”) and Description (empty, “Enter your description”)

• Settings: Priority, Duration, Notification and Repetition — each a picker with its current value (Icon_Arrow_Down)

• Title: “Add Habit”

LINKS

→ back → 03_Home

→ “Create” → 03_Home

06_Streak

Goal: Review the monthly streak.

MUST INCLUDE

• Calendar: “Juli” · a month strip from 21 to 31 with a completed / uncompleted state per day

• Habits: the same 3 habit cards as 03, with their states

• Legend: “Completed” and “Uncompleted”

• Main navigation: the floating nav bar · current tab Streak

• Streak: “Keep Up Your Streak!” · “68” · “Days Streak”

• Title: “Streak”

LINKS

→ a habit card → 04_Habit_Detail

→ tabs → 03 / 06

Navigation structure

• Entry: 01_Intro → 02_Setup_Habits → 03_Home.

• Main navigation on 03 and 06 — a floating nav bar with Home (Icon_Nav_Active / Icon_Nav_Inactive) → 03, Streak → 06 and a centre add action (Icon_Add) → 05. The current tab must match the frame.

• Pushed screens with back: 04_Habit_Detail and 05_Add_Habit. Neither carries the floating nav bar.

• 02_Setup_Habits is the second step of a two-step setup; the first step has no frame — show it in the step indicator only.

• There is no sign-in, profile, notification or edit-habit screen: do not add frames beyond the 6.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

User & brand

Greeting: “Good Morning, Mira Santoso” · avatar = Avatar_Neutral

Brand: the “Habify” wordmark · “Welcome to Habify!” — the app has no logo image; set the wordmark in the task typeface

The original kit used a real public figure’s name — use Mira Santoso.

Intro copy (01)

“Welcome to Habify!”

“Small habits, create big changes with Habify”

“Build a positive routine every day, achieving your life goals in a consistent and enjoyable way.”

Actions: “Get Started” · “Already Have Account?”

The original kit misspelt the brand as “Hebify” in the subtitle — use “Habify”.

Setup (02)

Heading: “Two steps to get started a Habit!” · step 2 of 2

Card 1 — Reading · Priority: Do First · Duration: 10 min · Notification: 07.30 AM · state “Habit Added”

Card 2 — Reading · Priority: Do First · Duration: 10 min · Notification: 07.30 AM · action “Add Habit”

Actions: “Skip” · “Add Custom Habit” · “Finish”

Streak & week (03)

“68 Days” · “Streak Steps” · “Keep up your streak!”

Week strip: 23 Wed · 24 Thu · 25 Fri · 26 Sat · 27 Sun — 25 Fri is the selected day

Habits (03 and 06, in this order)

Read Book Before Sleep · streak 18 · “03.20 Minute Coming!” · Completed

Learn Programming · streak 18 · “01.30 Hour Coming” · Uncompleted

Morning Workout · streak 18 · “02.30 Hour Coming” · Uncompleted

The original kit repeated “Read Book Before Sleep” as the third card and misspelt “Minut” — use the three habits above.

Habit detail (04)

“Read Book Before Sleep” · Knowledge · Do First · 15 min · 08.00 - 08.10 PM · Everyday

“Streak” 18 · “Goals”: Habit Completed 68 · Habit Missed 24 · Longest Streak 68 · Completed Rate 86%

Description: “Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.”

Action: “Get Started”

The original kit misspelt “Knowlage”, “Mised”, “Longers” and “Everiday” — use the spellings above.

Add habit (05)

Title: “Add Habit” · action “Create”

Name: empty, placeholder “Enter your name” · Description: empty, placeholder “Enter your description”

Priority: Do First · Duration: 10 min · Notification: 07.30 AM · Repetition: Everyday

Category (6, in this order): Knowledge · Health · Professionality · Creativity · Relaxation · Other — Knowledge is selected

The original kit misspelt “Knowladge”, “Healt”, “Profesionality”, “Kreatifity” and “Descrition” — use the spellings above.

Streak screen (06)

“Streak” · “Keep Up Your Streak!” · “68” · “Days Streak”

Month: “Juli” · days 21 – 31, each completed or uncompleted

Legend: “Completed” · “Uncompleted”

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color, the near-black action color and Roboto

• Media: the intro image, the icons, the neutral avatar

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, the pastel habit-card tints, completed / uncompleted / priority / disabled

• Type scale, spacing, radii, elevation

• All states: selected tab, selected day, selected category, completed vs uncompleted habit, empty fields, disabled

• The header, the floating nav bar and every business component (habit card, streak timeline, day chip, category option, stat tile, picker field)

• How streaks and completion are visualised

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long home and detail frames

5. Visual quality & consistency of your own system

6. Component reuse (one habit card used on 03 and 06)

7. State design (selected tab, day and category, completed vs uncompleted, empty fields)

Deliverable: the link to your own Figma file containing the 6 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Habify

Fixed: the brand primary color, the near-black action color and the typeface below. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (completed, uncompleted, priority, disabled) and the pastel category tints, supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand colors

Brand primary

#F25D07

The Habify brand color — the source uses it for the streak and for accents.

Action

#171717

The near-black the source uses for primary buttons and the floating nav bar.

Typeface

Roboto

Aa Bb Cc 0123456789  68 Days  86%

Use Roboto for all UI text (Regular / Medium / SemiBold / Bold available).

Canvas: 402 × 874 (iPhone); the home, detail and streak screens run to 994–1091 — build each as one tall frame. Light mode only, on an off-white page background.
