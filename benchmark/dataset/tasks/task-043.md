# Autoshield

Task `task-043` · Phone · 4 required screens

[Read-only Figma starter](https://www.figma.com/design/IJCyHgeespxubq4Yq1Pvbu/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Autoshield — car insurance app

Design the complete Autoshield mobile app: a motor-insurance app where the policyholder sees their insured cars and recent claims on the home screen, starts an upgrade to the comprehensive plan from a bottom sheet, fills in their personal details and then their ID and vehicle details.

Canvas 375 × 812 (iPhone), light mode only. 01_Home and 04_ID_Vehicle_Details scroll past the frame height — build each as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 4 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, active cover / claim / pending / disabled), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the header, the tab bar, the step indicator and every business component as reusable components in your file.

5. Use the car images and icons from 04 · Media. People have no photos: use Avatar_Neutral or initials. The app has no logo image — set the wordmark “Autoshield” in the task typeface.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Home

Goal: See the insured cars, the upgrade offer and recent claims.

MUST INCLUDE

• Account: greeting “Welcome back,” + the policyholder’s first name · avatar · menu (Icon_Menu)

• Cars: “Your Insured Cars” · “See all” · 2 cars, each with its photo, model and claim count · “Add New Car” (Icon_Add)

• Claims: “Recent Claims” · “See all” · 3 claims, each with its title, reference, location, date and time (Icon_Claim, Icon_Chevron_Right)

• Main navigation: current tab Insurance

• Promo: “Upgrade your Motor Insurance Plan” · “Enjoy more coverage on the Comprehensive Motor Insurance” · “Upgrade Now” · Photo_Promo_Car

LINKS

→ “Upgrade Now” → 02_Upgrade_Sheet

→ tabs → 01

02_Upgrade_Sheet

Goal: Choose who is upgrading and start the form.

MUST INCLUDE

• Background: 01_Home stays visible, dimmed, behind the sheet

• Consent: “I agree to the Data Privacy Notice” (checkbox, unchecked)

• Copy: “Upgrade to Comprehensive Motor Insurance Plan” · “Kindly select & update your information and we’ll get your vehicle covered in no time.”

• Options: “I am an Individual” and “I am a Corporate” — exactly one selected

• Primary action: “Continue”

LINKS

→ “Continue” → 03_Personal_Info

→ tap outside the sheet → 01_Home

03_Personal_Info

Goal: Fill in the personal details, step 1 of 3.

MUST INCLUDE

• Actions: back · “Continue”

• Copy: “Upgrade to Comprehensive Motor Insurance Plan” · “Fill or Update your information and we’ll get your vehicle covered in no time.”

• Fields: First Name, Last Name and Date of Birth — all filled

• Steps: “Personal Info” 1 / “ID/Vehicle Details” 2 / “Quote” 3 · current: Personal Info

LINKS

→ back → 01_Home

→ “Continue” → 04_ID_Vehicle_Details

04_ID_Vehicle_Details

Goal: Upload the licence and confirm the vehicle, step 2 of 3.

MUST INCLUDE

• Actions: back · “Continue” · “Upload more” (Icon_Add)

• Copy: “Upgrade to Comprehensive Motor Insurance Plan” · “Fill or Update your information and we’ll get your vehicle covered in no time.”

• Fields: Car Name, Number Plate and Date of Purchase — all filled

• Steps: “Personal Info” / “ID/Vehicle Details” 2 / “Quote” 3 · Personal Info is complete, current: ID/Vehicle Details

• Upload: a document card with the file name and an 87% progress state (Icon_Document)

• Vehicle: “Vehicle Information” · 2 cars with model and year, each with its photo · exactly one selected · “Add New Car”

LINKS

→ back → 03_Personal_Info

→ “Continue” → 01_Home

Navigation structure

• Entry: 01_Home. The upgrade flow is 01 → 02 (sheet) → 03 → 04.

• 02_Upgrade_Sheet is an overlay: 01_Home must stay visible and dimmed behind it.

• Main navigation appears on 01_Home only — a tab bar with Home (Icon_Home), Cars (Icon_Car), Claims (Icon_Grid), Help (Icon_Help) and Profile (Icon_User). The current tab is Insurance / Home. The other tabs have no frame — leave them inactive.

• 03 and 04 are pushed form steps with back; neither carries the main navigation. The third step, “Quote”, has no frame — show it in the step indicator only.

• There is no login, claim-detail, add-car or quote screen: do not add frames beyond the 4.

• Note on the source: the kit contains six artboards, but two of them are the same Home scrolled down and two are the same ID/Vehicle Details scrolled down. They are modelled here as two tall scrolling frames, so the task is 4 frames.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Policyholder

Dayo Adeyemi · greeting “Welcome back,” + “Dayo” · avatar = Avatar_Neutral

Personal Info: First Name “Dayo” · Last Name “Adeyemi” · Date of Birth “25 - January - 1990”

The original kit used the designer’s own name and an impossible birth year (1890) — use the values above.

Insured cars (2, in this order)

Toyota Yaris · 2008 · 0 Claim (Photo_Car_Thumb)

Benz CL250 · 2017 · 3 Claims (Photo_Car_Thumb)

Action: “Add New Car”

Recent claims (3, newest first)

Broken Windshield & Side Mirror · LA0029030117 · Lagos Island East · 02 Jan, 2022 · 16:44

Broken Windshield & Side Mirror · LA0029030118 · Lagos Island East · 18 Dec, 2021 · 11:20

Broken Windshield & Side Mirror · LA0029030119 · Lagos Mainland · 03 Nov, 2021 · 09:05

The original kit repeated the same claim three times — use the three distinct rows above.

Upgrade promo & sheet

Promo: “Upgrade your Motor Insurance Plan” · “Enjoy more coverage on the Comprehensive Motor Insurance” · button “Upgrade Now”

Sheet: “Upgrade to Comprehensive Motor Insurance Plan” · “Kindly select & update your information and we’ll get your vehicle covered in no time.”

Options: “I am an Individual” (selected) · “I am a Corporate”

Consent: “I agree to the Data Privacy Notice” (unchecked) · button “Continue”

Form steps

Step labels: “Personal Info” 1 · “ID/Vehicle Details” 2 · “Quote” 3

Helper on both steps: “Fill or Update your information and we’ll get your vehicle covered in no time.”

Button on both steps: “Continue”

ID & vehicle details (04)

Upload: “Driver’s Licence / Dayo-Adeyemi” · 87% · action “Upload more”

Vehicle Information: Toyota Yaris 2008 (selected) · Benz CL250 2017 · “Add New Car”

Car Name: “Toyota Yaris” · Number Plate: “KSF102HS07” · Date of Purchase: “25 - January - 2019”

The original kit reused the 1890 date here as well — use 25 - January - 2019.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Poppins

• Media: the car images, the icons, the neutral avatar

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, claim / cover / pending / disabled

• Type scale, spacing, radii, elevation

• All states: selected option, checked consent, filled fields, completed step, dimmed overlay, disabled

• Header, tab bar, step indicator and every business component (claim row, insured-car card, upgrade promo, upload card, radio row, bottom sheet)

• The “Autoshield” wordmark, set in the task typeface

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long Home and form frames

5. Visual quality & consistency of your own system

6. Component reuse

7. State design (selected option, checked consent, completed and current steps, 87% upload)

Deliverable: the link to your own Figma file containing the 4 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Autoshield

Fixed: the brand primary color and the typeface below — they carry the Autoshield identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (active cover, claim, pending, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#F9A130

The Autoshield brand color. Where and how much to use it is your decision.

Typeface

Poppins

Aa Bb Cc 0123456789  LA0029030117  87%

Use Poppins for all UI text (Regular / Medium / SemiBold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only. Home and ID/Vehicle Details scroll past the frame height — build each as one tall frame.
