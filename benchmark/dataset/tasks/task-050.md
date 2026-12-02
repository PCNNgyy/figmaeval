# Helios

Task `task-050` · Phone · 8 required screens

[Read-only Figma starter](https://www.figma.com/design/oOLUJu5RmvJH8cRNJ1yiXQ/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Helios — fitness & workout app

Design the complete Helios mobile app: a strength-training app where the athlete opens the app, sees the next and last workout on the home screen, runs a workout set by set, lands on the completion summary, and tracks calories, time under tension, body weight and the training calendar.

Canvas 375 × 812 (iPhone); the tracking screens run to 866–886. Dark mode only — the source sits on a vertical gradient from #353A40 to #121416 and treats every card as a softly lit 3D surface. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 8 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (dark surfaces, neutrals, text, complete / in progress / rest / over target / disabled), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar and every business component as reusable components in your file.

5. Use the logo and the icons from 04 · Media. People have no photos: use Avatar_Neutral or initials.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Splash

Goal: Open the app on the brand screen.

MUST INCLUDE

• Actions: “Get started”

• Brand: Logo_Helios · “Helios Sports Tech” · “Here To Compete.”

LINKS

→ “Get started” → 02_Home

02_Home

Goal: See the next and last workout and jump into training.

MUST INCLUDE

• Account: “Welcome back, Nick!” · brand mark · Bluetooth status (Icon_Bluetooth)

• Actions: “Create new plan” · “See metrics” · “Leave us feedback!!”

• Last workout: “Your last workout:” · Pull ups · Duration 30 minutes · Reps 115 · Sets 15 · Exercise 5 · “Redo workout”

• Main navigation: current tab Home

• Next workout: “Your next workout:” · Push ups · Duration 30 minutes · Reps 115 · Sets 15 · Exercise 5 · “Start workout”

• Premium: “Try Premium Now”

• Progress: “Overall progress:” 70%

LINKS

→ “Start workout” → 03_Workout

→ “See metrics” → 05_Calories

→ tabs → 02 / 03 / 05 / 08

03_Workout

Goal: Run the current set of the workout.

MUST INCLUDE

• Actions: rewind (Icon_Rewind) · pause (Icon_Pause) · forward (Icon_Forward) · edit (Icon_Pencil)

• Current set: “Pushups” · “Completed Sets:” 3/5 · “Weight: 150lbs” · “Reps: 10” · “Rest: 80 seconds”

• Main navigation: current tab Workout

• Plan: “Push ups” · Reps 115 · Sets 15 · Weight 150

• Timers: 7:59 (set) and 30:00 (session)

• Title: “Workout”

LINKS

→ last set complete → 04_Workout_Complete

→ tabs → 02 / 03 / 05 / 08

04_Workout_Complete

Goal: Read the summary after finishing the workout.

MUST INCLUDE

• Background: 03_Workout stays visible, dimmed, behind the summary

• Next: “Next workout:” · Push ups · Duration 30 minutes · Reps 115 · Sets 15 · Exercise 5

• Primary action: “See full Summary”

• Summary: “Workout Complete” · “Streak: 10 days” · Exercise Completed 6 · Duration 45 minutes · Calories burned 356 kcal · Weight lifted 1000 lbs · TUT accuracy 68% · Overall progress 70%

LINKS

→ “See full Summary” → 05_Calories

→ tap outside → 02_Home

05_Calories

Goal: Track calories burned per exercise.

MUST INCLUDE

• Actions: back (Icon_Arrow_Left) · “Add calories” (Icon_Plus)

• Groups: “Today:” · “This week”

• Entries: 3 exercises, each with its name, its reps-completed counter and its calories

• Footnote: “These numbers are based on distance and weight”

• Main navigation: current tab Metrics

• Total: “Total Calories burned” 3,600 cal, shown as a ring

• Title: “Calories”

LINKS

→ back → 02_Home

→ tabs → 02 / 03 / 05 / 08

06_Time_Under_Tension

Goal: Compare time under tension against the targets.

MUST INCLUDE

• Accuracy: “Overall Accuracy:” 78%

• Actions: back · info (Icon_Info)

• Exercises: 4 exercises, each with “Target:” and “Average:” values

• Footer: “Completed: October 25th, 2023” · “Bench exercise”

• Suggested: “Suggested Time under tension” · 5 training styles, each with a time value

• Title: “Time under Tension (TuT)”

LINKS

→ back → 05_Calories

07_Body_Weight

Goal: Track body weight against the goal.

MUST INCLUDE

• Actions: back · “Add new weight” (Icon_Plus_Small)

• Chart: a line chart for 2023 · y axis 0–250 in steps of 25 · x axis Week 1 – Week 9 · goal line “Goal: 120kg”

• Goal: “Weight goal:” 120kg · “Time left to goal:” 10/9/2023

• Log: “Weekly weight log” · 4 rows, each with its week and its weight

• Title: “Body weight”

LINKS

→ back → 05_Calories

08_Calendar

Goal: See the training calendar for the month.

MUST INCLUDE

• Actions: “Add a plan” (Icon_Plus)

• Calendar: “October 2023” · weekday row S M T W T F S · the full month grid

• Empty state: “No Scheduled Plan Today”

• Main navigation: current tab Calendar

• Title: “Calendar”

LINKS

→ tabs → 02 / 03 / 05 / 08

Navigation structure

• Entry: 01_Splash → 02_Home.

• Main navigation on 02, 03, 05 and 08 — four tabs in this order: Home (Icon_Home) → 02 · Workout (Icon_Gym) → 03 · Metrics / Add (Icon_Add) → 05 · Calendar (Icon_Calendar) → 08, plus the profile avatar at the end. The current tab must match the frame.

• 04_Workout_Complete is an overlay over 03_Workout; the workout screen must stay visible and dimmed behind it.

• 06_Time_Under_Tension and 07_Body_Weight are pushed from the metrics area and have a back action; neither carries the main navigation.

• There is no sign-up, exercise-library, create-plan or settings screen: do not add frames beyond the 8.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Athlete & brand

“Welcome back, Nick!” · avatar = Avatar_Neutral

Brand: “Helios Sports Tech” · tagline “Here To Compete.” · Logo_Helios

Overall progress: 70% · Streak: 10 days

Workouts (02_Home)

Next workout: Push ups · Duration 30 minutes · Reps 115 · Sets 15 · Exercise 5 · “Start workout”

Last workout: Pull ups · Duration 30 minutes · Reps 115 · Sets 15 · Exercise 5 · “Redo workout”

Other actions: “Create new plan” · “See metrics” · “Try Premium Now” · “Leave us feedback!!”

Workout in progress (03)

Exercise: Pushups · “Completed Sets:” 3/5

Current set: Weight: 150lbs · Reps: 10 · Rest: 80 seconds

Timers: 7:59 · 30:00

Plan summary: Push ups · Reps 115 · Sets 15 · Weight 150

Workout complete (04)

“Workout Complete” · “Streak: 10 days”

Exercise Completed 6 · Duration 45 minutes · Calories burned 356 kcal

Weight lifted 1000 lbs · TUT accuracy 68% · Overall progress 70%

Button: “See full Summary”

Calories (05)

“Total Calories burned” 3,600 cal

Today: Push ups · Reps completed 10/10 · 150 cal

This week — Tuesday: Squats · Reps completed 7/10 · 85 cal

This week — Monday: Deadlift · Reps completed 10/20 · 165 cal

Footnote: “These numbers are based on distance and weight” · action “Add calories”

Time under tension (06)

“Overall Accuracy:” 78%

Suggested Time under tension: Beginner 2:0:1:0 · Body building 3:1:2:0 · Explosives: 1:0:1:0 · Sustained: 4:2:4:2 · Powerlifting: 2:1:1:1

Bench — Target: 3:1:2:0 · Average: 2:1:2:0

Squats — Target: 3:1:2:0 · Average: 3:1:1:0

Lat Press — Target: 2:1:2:0 · Average: 2:1:2:1

Deadlift — Target: 2:0:2:0 · Average: 2:1:2:0

Footer: “Completed: October 25th, 2023” · “Bench exercise”

The original kit left every time as 0:0:0:0 — use the values above.

Body weight (07)

“Body weight” · 2023 · y axis 0–250 in steps of 25 · x axis Week 1 – Week 9

“Weight goal:” 120kg · “Time left to goal:” 10/9/2023 · goal line “Goal: 120kg”

Weekly weight log: Week 9 130kg · Week 8 140kg · Week 7 145kg · Week 6 150kg

Action: “Add new weight”

Calendar (08)

“October 2023” · weekday row S M T W T F S

Empty state: “No Scheduled Plan Today” · action “Add a plan”

The original kit skipped day 10 in the grid — show the full month, 1–31.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Figtree (substituting the kit’s TT Commons)

• Media: the logo, the icons, the neutral avatar

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• The dark surface system and all other colors: neutrals, text, complete / in progress / rest / over target / disabled

• Type scale, spacing, radii, elevation and the “3D” lighting

• All states: selected tab, running timer, completed set, dimmed overlay, empty day, disabled

• Headers, tab bar and every business component (workout card, metric tile, progress ring, calendar grid, weight-log row, set tracker)

• Chart and ring styling

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on dense metric screens

5. Visual quality & consistency of your own system in dark mode

6. Component reuse

7. State design (selected tab, 3/5 sets, overlay, empty calendar day)

Deliverable: the link to your own Figma file containing the 8 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Helios

Fixed: the brand primary color and the typeface below — they carry the Helios identity. Everything else is yours to define and apply consistently: the dark surfaces, neutrals and grays, text colors, semantic colors (complete, in progress, rest, over target, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#FF612F

The Helios brand color. The source applies it as an orange gradient on primary actions and active states; how and how much is your decision.

Typeface

Figtree

Aa Bb Cc 0123456789  150 lbs  3/5 sets

Use Figtree for all UI text (Regular / Medium / SemiBold / Bold available).

Canvas: 375 × 812 (iPhone); the tracking screens are 866–886 tall. Dark mode only — the source sits on a vertical gradient from #353A40 to #121416 and treats cards as softly lit 3D surfaces.

Font note: the original kit uses TT Commons, which is not available in Figma. Figtree is the substitute and is what this task is graded on.
