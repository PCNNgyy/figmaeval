# Run & Earn

Task `task-041` · Phone · 10 required screens

[Read-only Figma starter](https://www.figma.com/design/REaEMNTS5b1JF383okVnK8)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Run & Earn — a running app that pays you in points

Design a dark-mode mobile app that turns steps into points: onboarding and sign-in, a home dashboard with today’s run and step stats, run history, a points store, and withdrawing points to a bank account. iPhone, 375 × 812, dark mode. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 10 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand color and the typeface in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell. Design all other states, the headers, the bottom navigation, the modal and every business component as reusable components in your file.
5. Use the logo, the illustrations, the photos, the avatars and badges, the third-party logos and the icons from 04 · Media. Store brands are shown as text wordmarks — there are no brand logo files.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Get_Started

Goal: Introduce the app on first launch.

MUST INCLUDE

• Body “Run and earn with our app.”
• Full-bleed artwork Illustration_Runners
• Heading “Running App”
• Status bar and home indicator (from 02 · Components)
• “Get Started” (Button)

LINKS

Get Started → 02_Onboarding

02_Onboarding

Goal: Explain the idea before sign-in.

MUST INCLUDE

• Back (Icon_Arrow_Left) · “Skip”
• Body “Track every step of your run and turn it into points you can spend in the store.”
• Illustration_Onboarding_Run
• Page indicator: 3 pages · current: 2
• Status bar and home indicator (from 02 · Components)
• Title “Run”
• “Already have an account? Sign In”
• “Next” (Icon_Arrow_Right)

LINKS

Back → 01_Get_Started
Next, Skip or Sign In → 03_Log_In

03_Log_In

Goal: Sign in to an existing account.

MUST INCLUDE

• Back (Icon_Arrow_Left)
• Email field filled with “dani@example.com”
• Heading “Log In”
• Logo_App
• Password field with placeholder “Password” and show / hide (Icon_Eye_Closed)
• Status bar and home indicator (from 02 · Components)
• “Forgot Password?”
• “Log In” (Button)
• “New User? Sign Up”
• “Or continue with” · Google (Logo_Google) · Facebook (Logo_Facebook) · Twitter (Logo_Twitter)
• “Remember Me” checkbox · checked

LINKS

Back → 02_Onboarding
Log In → 05_Home
Sign Up → 04_Verify_Email

04_Verify_Email

Goal: Confirm the email address of a new account.

MUST INCLUDE

• 4-digit code input · first digit “3” entered, three empty
• Back (Icon_Arrow_Left)
• Body “We’ve sent a 4-digit code to the email associated with your account. Enter it to verify.”
• Heading “Verify your email”
• Illustration_Verify_Email
• Status bar and home indicator (from 02 · Components)
• “Open mail app”
• “Verify Email” (Button)

LINKS

Back → 03_Log_In
Verify Email → 05_Home

05_Home

Goal: See today’s progress and recent runs at a glance.

MUST INCLUDE

• Bottom navigation (icons only): Home (Icon_Nav_Home) · Challenges (Icon_Nav_Challenges) · Store (Icon_Nav_Store) · Profile (Icon_Nav_Profile) · current: Home
• Daily goal: “14,000 / 15,000 steps” with progress bar · “Level 5” · Badge_Level
• Header: menu (Icon_Menu) · Avatar_Daniela · “HELLO!” · “Daniela” · inbox (Icon_Inbox) · notifications with unread dot (Icon_Notification)
• History: “History” · “See All” · 4 history rows (see DATA · History, rows 1–4)
• Promo banner: “Share & Get” · “Get 2x points for every step, only valid for today” · “Share” (Icon_Share) · Illustration_Share
• Stat cards: “53,524” Steps (Icon_Steps) · “1000” Earned Points (Icon_Coin)
• Status bar and home indicator (from 02 · Components)
• Today card: Avatar_Run_Today · “28 May” · “Today” · timer “01 : 09 : 44” · ring “2345 / 5000” (Icon_Run)

LINKS

See All → 06_History
Earned Points card → 09_New_Wallet
Store → 07_Store

06_History

Goal: Review past days.

MUST INCLUDE

• 7 history rows with date, distance, kcal, steps and earned points where present (see DATA · History)
• Header: back (Icon_Back_Square) · “History” · inbox (Icon_Inbox) · notifications with unread dot (Icon_Notification)
• Status bar and home indicator (from 02 · Components)
• Summary: “18,3 H” Time (Icon_Timer) · “48,7 KM” Distance (Icon_Distance) · “123 BPM” Heart Beat (Icon_Heart_Rate)

LINKS

Back → 05_Home

07_Store

Goal: Spend points on gear.

MUST INCLUDE

• Bottom navigation (icons only): Home (Icon_Nav_Home) · Challenges (Icon_Nav_Challenges) · Store (Icon_Nav_Store) · Profile (Icon_Nav_Profile) · current: Store
• Brands: 7 brand tiles as text wordmarks + “See All” (see DATA · Store)
• Categories: 6 round photo shortcuts New · Men · Women · Kids · Equip · Nutrition (Photo_Category_New … Nutrition)
• Header: back (Icon_Back_Square) · “Store” · inbox (Icon_Inbox) · notifications with unread dot (Icon_Notification)
• Popular: “Popular” · “See All” · 2 product cards with photo, brand, name and points price (Icon_Coin) (see DATA · Store)
• Status bar and home indicator (from 02 · Components)
• Today’s special: 2 offer cards, horizontally scrollable, each “Today’s Special” · “Get 2x points for every step, only valid for today” · “x2” · Illustration_Special

LINKS

Back or Home → 05_Home
Product card → 08_Address_Empty

08_Address_Empty

Goal: Tell the user a delivery address is needed.

MUST INCLUDE

• Empty state: Illustration_Address · “Add your address” · “Unfortunately we don’t know where to deliver your items to you”
• Header: back (Icon_Back_Square) · “Address” · inbox (Icon_Inbox) · notifications with unread dot (Icon_Notification)
• Status bar and home indicator (from 02 · Components)
• “Add Address”

LINKS

Back → 07_Store

09_New_Wallet

Goal: Choose how to withdraw points.

MUST INCLUDE

• 2 option rows with icon, title, description and chevron (Icon_Chevron_Right): Bank Account (Icon_Bank) · Card (Icon_Card) — description for both “Unfortunately we don’t know where to send your money”
• Header: back (Icon_Back_Square) · “New Wallet” · inbox (Icon_Inbox) · notifications with unread dot (Icon_Notification)
• Heading “Select the withdrawal type”
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 05_Home
Bank Account → 10_Account_Updated

10_Account_Updated

Goal: Confirm that the bank account details were saved.

MUST INCLUDE

• Behind the modal (dimmed): header back (Icon_Back_Square) · “Select Account” · 3 bank account rows with bank icon (Icon_Bank_Small), name, masked number and edit (Icon_Edit) (see DATA · Accounts) · “Add New Account”
• Modal: Icon_Account_Updated · “Account Updated” · “Your account details have been successfully changed” · “Ok” (Button)
• Status bar and home indicator (from 02 · Components)

LINKS

Ok → 05_Home

Navigation structure

• Start: 01_Get_Started → 02_Onboarding → 03_Log_In → 05_Home; new users: 03_Log_In → Sign Up → 04_Verify_Email → 05_Home.
• Bottom navigation on 05 and 07 — order: Home · Challenges · Store · Profile (icons only, no labels).
• History: 05_Home → See All → 06_History.
• Store: 07_Store → product → 08_Address_Empty (no delivery address saved yet).
• Withdraw: 05_Home → Earned Points → 09_New_Wallet → Bank Account → 10_Account_Updated → Ok → 05_Home.
• Entry only (no frame): Challenges and Profile tabs, menu, inbox, notifications, Forgot Password, Remember Me, social sign-in, Open mail app, Share, category shortcuts, offer cards, brand tiles, See All (Store), Add Address, Card, edit account, Add New Account.

Fixed data & copy

Use these values verbatim.

History (newest first)

1 · 27 May · 11,120 steps · 12,4 km · 1222 kcal
2 · 26 May · 11,120 steps · 12,4 km · 1222 kcal
3 · 25 May · 10,120 steps · 100 pt · 12,4 km · 1222 kcal
4 · 24 May · 11,120 steps · 12,4 km · 1222 kcal
5 · 23 May · 10,120 steps · 100 pt · 12,4 km · 1222 kcal
6 · 22 May · 11,120 steps · 12,4 km · 1222 kcal
7 · 21 May · 10,120 steps · 100 pt · 12,4 km · 1222 kcal
05_Home shows rows 1–4.

Store

Brand tiles (in order): Stride · Pacer · Vela · Trio · Arma · Kinetix · Novo · See All
Popular products:
1 · Photo_Shoe_1 · Vela · Court Classic Low · 1200 points
2 · Photo_Shoe_2 · Vela · Lunar Runner 1 · 1200 points

Accounts (Select Account)

1 · Harbor Bank · “Default” tag · 1287 •••• 0832
2 · Crescent Islamic Bank · 4410 •••• 1975
3 · Union Gulf Bank · 6023 •••• 5518

User

Daniela · dani@example.com · Level 5 · daily goal 15,000 steps

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy
• Brand color #7B61FF and Poppins; dark mode
• Media: logo, illustrations, photos, avatars and badges, third-party logos, icons
• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: background and surface darks, text, points / reward accent, progress and ring, success, notification dot, offer-card and tile colors, error / disabled
• Type scale (including whether numerals get a display face), spacing, radii, elevation
• All states: checked checkbox, current page, current tab, filled / empty code boxes, dimmed background behind the modal
• Headers, bottom navigation, modal, progress bar, today card and ring, stat cards, promo banner, history rows, summary bar, category shortcuts, offer cards, brand tiles, product cards, empty state, option rows, account rows, code input

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any original.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse

Deliverable: the link to your own Figma file containing the 10 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Run & Earn

Fixed: the brand color and the typeface below (the app logo is in 04 · Media). The app is dark mode. Everything else is yours to define and apply consistently: background and surface darks, text colors, the points / reward accent, progress and ring colors, success, notification dot, category and special-offer card colors, selected / current states, disabled, type scale, spacing, radii and elevation.

Brand color

Brand primary · violet

#7B61FF

The app’s signature accent (primary actions, progress, links). Where and how much to use it is your decision.

Typeface

Aa Bb Cc 0123456789  53,524

Use Poppins for all UI text. The source sets the big stat numbers (53,524 · 1000 · 18,3 H) in a condensed display face (Bebas Neue) and two small labels in Lato / Open Sans — you may use a display face for numerals if you want; Poppins alone is fine. Sizes, weights and line heights are yours to define as a consistent type scale.

Canvas: 375 × 812 (iPhone X/11 Pro). Dark mode. 05_Home and 06_History may scroll vertically — frame height is free.
