# Oloha Local

Task `task-068` · Phone · 7 required screens

[Read-only Figma starter](https://www.figma.com/design/DAmiSertYVVWckx6wfvLLJ)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Oloha — travel guide, local guide

Design the Oloha local-guide module: a guide’s profile with photos, interests and reviews, a discovery filter, and the VIP-member screen where a signed-in user tracks missions, unlocks achievements and shares one. This is the community side of a larger travel-guide app.

Canvas 375 × 812 (iPhone), light mode only. 02_Localguide_Detail, 05_Profile and 07_Filter scroll past the frame height — build each as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 7 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, VIP gold, rating green, error, success, achievement gradients), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar, the tab switcher, the gift sheet and every business component as reusable components in your file.

5. Use the photos and icons from 04 · Media. Every person in the kit is a stock photo — reuse the avatars as given. There is no brand mark — set the “Oloha” wordmark in the task typeface.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Call

Goal: Show an in-progress video call with a local guide.

MUST INCLUDE

• Backdrop: Photo_Call_Backdrop, full bleed

• Self view: Photo_Avatar_Caller in a small rounded window, top right

• Caller: “Ross Adkins” · the duration “22:01”

• Actions: back (Icon_Chevron_Left) top left · mute (Icon_Mic) · end call, a red circular control (Icon_Phone) · camera (Icon_Video)

• Text and controls sit on the artwork — they need to stay legible

LINKS

→ end call → 02_Localguide_Detail

02_Localguide_Detail

Goal: Read a local guide’s profile and contact them.

MUST INCLUDE

• Hero: Photo_Localguide_Hero with a page indicator and a back control

• Identity: “V. Phuong Trang” · “Hanoi, Vietnam” (Icon_Map_Pin) · a favourite control (Icon_Heart) in the accent color

• About: heading “About me” · the bio paragraph

• Interested: heading “Interested” · 8 tags — Tennis, Music, Fast food, Outdoor activities, Bicycle, Basketball, Video game, Ski

• Languages: heading “Languages” · English and Vietnamese, each with a proficiency bar

• Activities: heading “Activities” · 6 rows — Translation & Interpretation, Shopping, Food & Restaurants, Sports & Recreation, Pick up & Driving Tours, History & Culture — each with its own line icon

• Review: heading “Review (374)” · 3 reviews, each with avatar, name, “Posted” age line, a green rating chip and body text

• Actions: “Check availability” (secondary) · “Contact” (primary, accent)

LINKS

→ “Contact” → 01_Call

→ back → 05_Profile

03_VIP_Mission

Goal: Browse the missions that earn points.

MUST INCLUDE

• Header: back (Icon_Chevron_Left) · a crown badge (Icon_Crown) · “VIP member” · the balance “4685 points” in the accent color

• Tabs: “Mission” (selected) / “Achievements”

• Missions: 4 cards, each with a gradient artwork panel, a level line, a title, an icon and a “Join now” button — Level 1 Add photo of 10 places, Level 2 Get 10,000 photo view, Level 1 Add 1,000 photo, Level 1 Invite 10 friends

LINKS

→ “Achievements” → 04_VIP_Achievements

→ back → 05_Profile

04_VIP_Achievements

Goal: Browse the achievement badges.

MUST INCLUDE

• Header: back · crown badge (Icon_Crown) · “VIP member” · “4685 points”

• Tabs: “Mission” / “Achievements” (selected)

• Badges: 8 tiles in a 2-column grid, each a colourful gradient rounded square with a white icon and 3 stars, with its label below — VVip Member, Traveller, Reviewer, Player, Fact Finder, Trailblazer, Photographer, Good Friend

LINKS

→ “Mission” → 03_VIP_Mission

→ a badge → 06_VIP_Achievement_Popup

→ back → 05_Profile

05_Profile

Goal: Manage the signed-in account.

MUST INCLUDE

• Header: avatar Photo_Avatar_Profile · “Ross Adkins” with a verified tick (Icon_Check) · “Show profiles”

• Banner: Photo_Profile_Banner behind the header

• Stats: three counters, each with a value and the label “Photo”

• Badges: 4 small gradient badges in a row

• VIP banner: “VIP Member” · “4685 points” · a crown (Icon_Crown) on a dark card

• Account: heading “Account” · 4 rows with chevrons — Personal informations, Change Password, Social Connect, Switch to localguide

• Notifications: heading “Notifications” · Push notifications and Email notifications, both switches on

• Support: heading “Support” · 3 rows with chevrons — Contact support, Privacy policy, Terms of services

• Other: heading “Other” · Language with a flag · Currency “USD - US Dollar” · “Log out” in the error color

• Main navigation: current tab Profile

LINKS

→ the VIP banner → 03_VIP_Mission

→ tabs → 02 / 03 / 05

06_VIP_Achievement_Popup

Goal: Celebrate a completed achievement and share it.

MUST INCLUDE

• Modal: a centred dialog over the dimmed Achievements screen

• Copy: “Congratulation!”

• Art: a gift illustration of your own making · a soft ground shadow

• Achievement: “Invite 5 friends” · “You have just completed the achievement”

• Actions: “Back” (dark) · “Share” (accent, with Icon_Share)

LINKS

→ “Back” → 04_VIP_Achievements

→ “Share” → 04_VIP_Achievements

07_Filter

Goal: Narrow the guide search by price, language and activity.

MUST INCLUDE

• Header: close (Icon_Close) · action “Clear All Filter” in the accent color

• Price range: label · the current span “$10 - $80” · a histogram with a two-handle range slider over it, handles in the accent color

• Selects: “Languages” · “Activities” · “Gender” · “Sort by” — four closed dropdowns, each with its placeholder and a chevron (Icon_Chevron_Down)

• Primary action: “Apply” fixed at the bottom

LINKS

→ close → 05_Profile

→ “Apply” → 05_Profile

Navigation structure

• Entry: 05_Profile.

• Main navigation on 05 only — five tabs in this order: Discover · Local guides (Icon_People) → 02 · Trips (Icon_Calendar) · VIP (Icon_Crown) → 03 · Profile, current. The current tab must match the frame.

• 01, 02, 03, 04, 06 and 07 are pushed screens with no tab bar; 07 is a full-screen modal with a close action.

• 06 is a dialog state of 04, not a separate destination.

• 07 is reached from 05 in the source. There is no sign-in, photo-grid, trip or guide-list screen: do not add frames beyond the 7.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Oloha. It has no logo image — set the wordmark in the task typeface.

Status bar time on every frame: 9:41

The signed-in user is Ross Adkins.

Currency: USD.

Call (01)

Caller: “Ross Adkins”

Duration: “22:01”

Local guide (02)

Name: “V. Phuong Trang”

Location: “Hanoi, Vietnam”

About: “I stayed in UK for one year and work as travel guide for 2 years and have a tea house where travellers can meet and exchange travel tips in Vietnam and other countries.”

Interested: Tennis · Music · Fast food · Outdoor activities · Bicycle · Basketball · Video game · Ski

Languages: English (advanced) · Vietnamese (fluent)

Activities: Translation & Interpretation · Shopping · Food & Restaurants · Sports & Recreation · Pick up & Driving Tours · History & Culture

Review count: 374

Review 1: Laurie Blair · Posted 3 hours ago · 4.5 · “I had meet Linh for 5 hours in Hanoi old quarter. It was a great tour and she know too much about Hanoi.”

Review 2: Dana Cox · Posted 3 hours ago · 4.5 · “What a joy to see all of the beautiful exhibits. My daughter especially enjoyed this.”

Review 3: Janet Mcdonald · Posted 3 hours ago · 4.5 · “There is so much to see. The exhibits were spectacular. We ate small bites.”

Buttons: “Check availability” · “Contact”

VIP (03 / 04)

Title: “VIP member” · balance “4685 points”

Mission cards, in order: “Level 1” / “Add photo of 10 places” · “Level 2” / “Get 10,000 photo view” · “Level 1” / “Add 1,000 photo” · “Level 1” / “Invite 10 friends”

Card button on all four: “Join now”

Achievement labels, in order: VVip Member · Traveller · Reviewer · Player · Fact Finder · Trailblazer · Photographer · Good Friend

Profile (05)

Name: “Ross Adkins” · “Show profiles”

Stats: 2484 / 2484 / 2484, each labelled “Photo”

VIP banner: “VIP Member” · “4685 points”

Account: “Personal informations” · “Change Password” · “Social Connect” · “Switch to localguide”

Notifications: “Push notifications” · “Email notifications”

Support: “Contact support” · “Privacy policy” · “Terms of services”

Other: “Language” · “Currency” · “USD - US Dollar” · “Log out”

The source wrote “Personal informations” and “Terms of services” — keep those spellings.

Achievement popup (06)

Title: “Congratulation!”

Achievement: “Invite 5 friends”

Body: “You have just completed the achievement”

Buttons: “Back” · “Share”

Filter (07)

Title: “Clear All Filter”

Price range span: “$10 - $80”

Selects and placeholders: “Languages” / “Select languages” · “Activities” / “Select activities” · “Gender” / “Select gender” · “Sort by” / “Select an option”

Button: “Apply”

Media in 04 · Media

Photo_Call_Backdrop · Photo_Profile_Banner · Photo_Localguide_Hero

Photo_Avatar_Caller · Photo_Avatar_Profile · Photo_Reviewer_1 to Photo_Reviewer_3

Photo_Mission_1 to Photo_Mission_4 — the four mission gradient panels

The photos are the kit’s own stock photography. Which avatar wears which role is your decision.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Inter

• Media: the photos, avatars, mission panels, icons

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, VIP gold, rating green, error, success

• Type scale, spacing, radii, elevation

• All states: selected tab (Mission / Achievements), switches on, slider span, active nav tab, dimmed backdrop behind the dialog

• Headers, tab bar, tab switcher, activity row icons, and every business component (mission card, achievement tile, reviewer row, language meter, interested tag, profile menu row, filter select)

• The gift illustration, the achievement gradients and the histogram

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long scrolling frames

5. Visual quality & consistency of your own system

6. Component reuse (one achievement tile across Profile and Achievements; one reviewer row)

7. State design (tab switcher, switches, slider, the dimmed dialog backdrop)

Deliverable: the link to your own Figma file containing the 7 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Oloha

Fixed: the brand primary color and the typeface below — they carry the Oloha identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (VIP gold, rating green, error red, success green), gradient stops, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#FEBD2F

The Oloha brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  $10 - $80  4685 points

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only. 02_Localguide_Detail, 04_Profile scroll past the frame height — build each as one tall frame.
