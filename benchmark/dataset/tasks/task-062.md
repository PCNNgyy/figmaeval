# Speaker

Task `task-062` · Phone · 7 required screens

[Read-only Figma starter](https://www.figma.com/design/MDIvYhGTPRy93Q4cKXGt9z/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Speaker — language learning app

Design the complete Speaker mobile app: an English-learning app where the learner starts the first lesson, works through two chapters of a B1 course, reviews vocabulary sets, answers daily speaking tasks and corrections from other learners, checks their own progress and manages their account.

Canvas 393 × 852 (iPhone), light mode only. 02_Lessons, 03_Vocabulary, 04_Chat_Tasks, 06_Profile and 07_Settings scroll past the frame height — build each as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 7 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, success / error / locked / premium / disabled), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar, the tabs and every business component as reusable components in your file.

5. Use the logo, illustrations and icons from 04 · Media. People have no photos: use Avatar_Neutral or initials.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Start

Goal: Open the app and begin the first lesson.

MUST INCLUDE

• Actions: “Let’s start studying!”

• Brand: Logo_Speaker

• Copy: “Let’s Go!” · “Welcome to your first lessons!”

• Illustration: Illustration_Start

LINKS

→ “Let’s start studying!” → 02_Lessons

02_Lessons

Goal: Pick a lesson inside the current level.

MUST INCLUDE

• Chapters: 2 chapters, each with its number, its name, a “Lessons completed 0/5” counter, 5 lesson rows and a “Test work” row that is locked (Icon_Lock)

• Level: “Intermediate” · “B1” · overall progress 0/20 · 0%

• Lesson rows: each has an illustration from the Illustration_Lesson_* set and its title

• Main navigation: current tab Lessons

• Premium banner: “7 days - Free” · “Try Premium For Free” (Icon_Premium)

LINKS

→ tabs → 02 / 03 / 04 / 06

→ Premium banner → stays on 02

03_Vocabulary

Goal: Review vocabulary sets and saved words.

MUST INCLUDE

• Copy: “Vocabulary” · “Popular Vocabulary” · “Your saved vocabulary”

• Main navigation: current tab Vocabulary

• Premium banner: same as 02

• Saved words: 15 words total · Mistakes 0 · Average 6 · Success 8 (Icon_Progress_Chart)

• Search: search entry (Icon_Search)

• Vocabulary sets: 3 sets, each with an illustration, its title and a “Repeat” action (Icon_Info_Card)

LINKS

→ tabs → 02 / 03 / 04 / 06

04_Chat_Tasks

Goal: Do today’s speaking tasks and check corrections from other learners.

MUST INCLUDE

• Audio correction: a voice message from Jessica Jones · 00:10 · “Right!” and “Change”

• Main navigation: current tab Chat

• Premium banner: same as 02

• Tasks: “Tasks today” · 3 task cards, each with an icon, its title and a 0/n counter

• Text correction: a card from Mark Riess titled “Help those who are learning Russian”, the learner’s Russian sentence, its English version, and the actions “Right!” and “Change”

• Views: “New Users” / “Friends” / “Chat” · current: Friends

LINKS

→ “Chat” view → 05_Chat_Empty

→ tabs → 02 / 03 / 04 / 06

05_Chat_Empty

Goal: Show the empty state before the learner has any friends.

MUST INCLUDE

• Copy: “Find friends” · “Make friends with a native speaker and improve your English”

• Empty state: “It’s kind of quiet here... Add friends! You can check each other’s exercises and help in learning the language.”

• Main navigation: current tab Chat

• Views: “New Users” / “Friends” / “Chat” · current: Chat

LINKS

→ “Friends” view → 04_Chat_Tasks

→ tabs → 02 / 03 / 04 / 06

06_Profile

Goal: See learning progress, study days and rating.

MUST INCLUDE

• Identity: avatar · Eric Rodd · “Estonia, Tallinn” (Icon_Location) · “Intermediate” · settings entry

• Language: “Language knowledge” · English — British · 50%

• Main navigation: current tab Profile

• Rating: “Rating” · 5 correction (Icon_Rating) · 3 likes (Icon_Like) · 1 the best (Icon_Discussions)

• Stats: 1 Active day · 3 Words learned · 1 Certificates (Icon_Certificates)

• Study days: “Study days” · Mo Tu We Th Fr Sa Su with a done / not-done state per day (Icon_Day_Filled, Icon_Day_Outline)

• Views: “Progress” / “Exercises” / “Corrections” / “Friends 0” · current: Progress

LINKS

→ settings entry → 07_Settings

→ tabs → 02 / 03 / 04 / 06

07_Settings

Goal: Manage the account and the app.

MUST INCLUDE

• Account: “Account” · User Name Eric Rodd · Avatar · About Me (empty, “Write a little about yourself”) · Email · I speak Russian · Plan of education Free · “Language level test”

• Actions: back

• Copy: “Settings”

• General: “General” · Notification · Interface language English · Dark Mode toggle

• Premium banner: same as 02

• Storage: “Clear lessons date” · 669.6kb · the explanation line · “Clear”

• Support: “Support” · Contact us · Log out · version 31.10.3(906071)

LINKS

→ back → 06_Profile

Navigation structure

• Entry: 01_Start → 02_Lessons.

• Main navigation on 02–07 — four tabs in this order: Lessons (Icon_Book) → 02 · Vocabulary (Icon_Vocabulary) → 03 · Chat (Icon_Chat) → 04 · Profile (Icon_Profile) → 06. The current tab must match the frame. How it looks is yours.

• Chat is one screen with three views switched in place (New Users / Friends / Chat). 04 and 05 are two of those views; the “New Users” view has no frame — leave it inactive.

• 07_Settings is pushed from the settings entry on 06_Profile and has a back action.

• There is no sign-up, log-in, password, lesson-player or premium-purchase screen: do not add frames beyond the 7.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Learner

Eric Rodd · Estonia, Tallinn · level Intermediate (B1) · avatar = Avatar_Neutral

Email: username@example.com · I speak: Russian · Plan of education: Free

Rating: 5 correction · 3 likes · 1 the best

Stats: 1 Active day · 3 Words learned · 1 Certificates · Language knowledge English — British 50%

The original kit used a personal gmail address — use username@example.com.

Course level & premium

“Intermediate” · “B1” · overall progress 0/20 · 0%

Premium banner (on 02, 03, 04, 07): “7 days - Free” · “Try Premium For Free”

Chapter - 1 — Traveling (0/5)

We’re going on vacation

Description of travel experiences

Discussing types of vacation

Trip planning

Developing speaking and writing skills

Test work — “Test your skills to unlock the next chapter” (locked)

Chapter - 2 — Friendship (0/5)

First meeting

Small friendly conversation

Learning to express your opinion

We participate in disputes

Developing speaking and writing skills

Test work — “Test your skills to unlock the next chapter” (locked)

Vocabulary

“Popular Vocabulary” — 3 sets, each with a “Repeat” action:

Everything you need to know while on vacation (Illustration_Vocab_1)

Travel and speak 150 words for you (Illustration_Vocab_2)

300 words you need to know to move (Illustration_Vocab_3)

“Your saved vocabulary”: 15 words · Mistakes 0 · Average 6 · Success 8

Tasks today (04_Chat_Tasks)

Answer using English · 0 / 5 (Icon_Task_Question)

Describe the image · 0 / 2 (Icon_Task_Picture)

Record an audio message · 0 / 3 (Icon_Task_Translate)

Corrections (04_Chat_Tasks)

Mark Riess · “Help those who are learning Russian”

Learner’s sentence: “Нет, я сказал, можешь ли ты дать мне свой номер телефона”

English: “No! I said, can you give me your phone number”

Actions on both cards: “Right!” · “Change”

Jessica Jones · voice message · 00:10

Settings

Account: User Name · Avatar · About Me (“Write a little about yourself”) · Email · I speak · Plan of education · “Language level test”

General: Notification · Interface language English · Dark Mode (toggle)

Support: Contact us · Log out

Storage: “Clear lessons date” 669.6kb · “Free up space on your device. Information about archives within the lessons will not be lost” · “Clear”

Footer: 31.10.3(906071)

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Inter (substituting the kit’s SF Pro Text)

• Media: the logo, illustrations, icons, neutral avatar

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, success / error / locked / premium / disabled

• Type scale, spacing, radii, elevation

• All states: selected tab, selected view, locked lesson, empty inputs, toggle on/off

• Headers, tab bar, view switchers and every business component (lesson row, chapter header, vocabulary card, task card, correction card, profile stat, settings row, premium banner)

• Progress visualisation (0/20 ring, study-day strip, vocabulary chart)

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on long scrolling frames

5. Visual quality & consistency of your own system

6. Component reuse

7. State design (selected tab and view, locked rows, empty states, zero counters)

Deliverable: the link to your own Figma file containing the 7 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Speaker

Fixed: the brand primary color and the typeface below — they carry the Speaker identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (success, error, locked, premium, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#007AFF

The Speaker brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  B1  0/5 lessons

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 393 × 852 (iPhone). Light mode only. Several screens are taller than the frame — build each as one tall frame.

Font note: the original kit uses SF Pro Text, an Apple system font that cannot be shared in Figma. Inter is the substitute and is what this task is graded on.
