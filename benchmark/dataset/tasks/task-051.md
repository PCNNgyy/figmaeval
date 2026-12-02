# Hireview

Task `task-051` · Web · 5 required screens

[Read-only Figma starter](https://www.figma.com/design/OPCLeNcmrGrq03BKsWyh9L/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Hireview — AI video interview app

Design the complete Hireview desktop app: an AI video-interview platform where a candidate accepts the interview invitation, fills in their basic details, watches the tutorial, checks their camera, microphone and connection, and answers a coding question on camera.

Canvas 1440 × 960 (desktop web), light mode only. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 5 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, ready / warning / error / recording / disabled), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button and a default Text Field. This is a desktop web app, so there is no platform shell — design the top bar, the FAQ entry, the Back / Next actions and every other state and business component as reusable components in your file.

5. Use the player icons and the neutral avatar from 04 · Media. The candidate’s camera feed is never a real photo: show Avatar_Neutral on a neutral surface.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Welcome

Goal: Accept the interview invitation.

MUST INCLUDE

• Brand bar: the five-colour band across the top

• Copy: “Welcome 👋🏻” · “Thank you for joining our interview invitation.”

• Card: “Accept Your Interview” · “Please confirm your availability to proceed with the interview or choose to reschedule.” · “Accept” and the reschedule link

• Top bar: the Hireview wordmark · “FAQs”

LINKS

→ “Accept” → 02_Basic_Details

02_Basic_Details

Goal: Fill in the candidate’s contact details.

MUST INCLUDE

• Actions: “Back” · “Next”

• Brand bar and top bar: same as 01

• Copy: “You’re just steps away from your dream job.” · “Mention the necessary details below to proceed!!”

• Card: “Fill the Basic Details”

• Fields: Your Name, Email and Phone No. (with a country-code selector) — all filled

LINKS

→ “Back” → 01_Welcome

→ “Next” → 03_Tutorial

03_Tutorial

Goal: Watch how the interview works.

MUST INCLUDE

• Actions: “Next”

• Brand bar and top bar: same as 01, plus the candidate’s name and avatar

• Copy: “How to Complete Your AI Video Interview” · “Follow these steps for a smooth interview experience. Make sure to have a quiet space, good lighting, and a stable internet connection.”

• Player: a video player with a progress bar, the time “1:25 / 9:15” and the controls play, volume, captions, settings and full screen

LINKS

→ “Next” → 04_Connection_Check

04_Connection_Check

Goal: Confirm the camera, microphone and connection are ready.

MUST INCLUDE

• Actions: “Next”

• Brand bar and top bar: same as 03

• Camera preview: the candidate’s camera feed (Avatar_Neutral on a neutral surface)

• Checks: 3 check rows, each with a tick (Icon_Check), a status line and an advice line

• Copy: “Check Your Connection Strength” · “Ensure optimal performance by checking your video, microphone, and internet connection strengths.”

LINKS

→ “Next” → 05_Coding_Question

05_Coding_Question

Goal: Answer the coding question on camera.

MUST INCLUDE

• Actions: “Back” · “Save Code” · “RUN the Code” · “See Full Screen” (Icon_Fullscreen) · “Submit & Continue”

• Camera preview: the candidate’s camera feed, recording

• Editor: a code editor with line numbers 1–16 and the React sample

• Progress: “(04/04)” · countdown “20:00”

• Question: “Coding Question” · the question text, numbered 1

• Top bar: same as 03

• Warning: “Note : Do not refresh the page or you’ll lose your data”

LINKS

→ “Back” → 04_Connection_Check

→ “Submit & Continue” → 01_Welcome

Navigation structure

• The flow is linear: 01_Welcome → 02_Basic_Details → 03_Tutorial → 04_Connection_Check → 05_Coding_Question.

• Every frame shares the same five-colour brand bar and the same top bar (wordmark + “FAQs”). From 03 on, the top bar also shows the candidate’s name and avatar.

• “Back” appears on 02 and 05; “Next” on 02, 03 and 04.

• The FAQ entry, the reschedule link and the question numbers 01–03 have no frames — leave them inactive.

• There is no login, scheduling, video-answer or results screen: do not add frames beyond the 5.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Hireview. It has no logo image — set the wordmark in the task typeface.

The five-colour brand bar, left to right: #E0302D · #F5901D · #D5DE23 · #8AC43F · #00A398

The original kit used a real company’s logo in the top bar — replace it with the Hireview wordmark.

Candidate

Rahul Mehta · rahul.mehta@example.com · +91 7897 878 678 · avatar = Avatar_Neutral

The original kit used a well-known person’s name and a live mail domain — use the details above.

Welcome (01)

“Welcome 👋🏻” · “Thank you for joining our interview invitation.”

Card: “Accept Your Interview” · “Please confirm your availability to proceed with the interview or choose to reschedule.”

Actions: “Accept” · “Reschedule”

Basic details (02)

“You’re just steps away from your dream job.” · “Mention the necessary details below to proceed!!”

Card title: “Fill the Basic Details”

Your Name: Rahul Mehta · Email: rahul.mehta@example.com · Phone No.: +91 · 7897 878 678

Actions: “Back” · “Next”

Tutorial (03)

“How to Complete Your AI Video Interview”

“Follow these steps for a smooth interview experience. Make sure to have a quiet space, good lighting, and a stable internet connection.”

Player time: 1:25 / 9:15 · action “Next”

Connection check (04)

“Check Your Connection Strength” · “Ensure optimal performance by checking your video, microphone, and internet connection strengths.”

“Your camera is ready to record.” — “Ensure you have good lighting for a clear video.”

“Your microphone is Working properly.” — “Make sure your surroundings are quiet to capture clear audio.”

“Your internet connection is stable.” — “A strong connection ensures a smooth interview experience.”

Action: “Next”

Coding question (05)

Header: “Coding Question” · “(04/04)” · countdown “20:00”

Question 1: “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod ?”

Editor: lines 1–16 of the React “HelloMessage” sample, with line numbers

Actions: “Save Code” · “RUN the Code” · “See Full Screen” · “Back” · “Submit & Continue”

Warning: “Note : Do not refresh the page or you’ll lose your data”

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• The shared brand bar and top bar, and all links

• All data and copy

• Brand primary color + Overpass

• Media: the player icons, the check icon, the neutral avatar

• Default Button, default Text Field

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, ready / warning / error / recording / disabled

• Type scale, spacing, radii, elevation

• All states: filled fields, playing / paused, recording, enabled / disabled Next

• The top bar, the step layout and every business component (info card, media player, code editor, question panel, check row, FAQ pill)

• The “Hireview” wordmark and how the camera feed is framed

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on a 1440-wide canvas

5. Visual quality & consistency of your own system

6. Component reuse (one top bar, one card shell, one action row)

7. State design (filled fields, player state, recording, countdown)

Deliverable: the link to your own Figma file containing the 5 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Hireview

Fixed: the brand primary color and the typeface below — they carry the Hireview identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (ready, warning, error, recording, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#00A398

The Hireview brand color. Where and how much to use it is your decision.

Typeface

Overpass

Aa Bb Cc 0123456789  20:00  (04/04)

Use Overpass for all UI text (Regular / Medium / SemiBold / Bold / ExtraBold available).

Canvas: 1440 × 960 (desktop web). Light mode only.
