# Magic Coffee

Task `task-035` · Phone · 20 required screens

[Read-only Figma starter](https://www.figma.com/design/9LREW92tFZhINpFjzbQUbL)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Magic Coffee — order your coffee like a barista

Design a coffee-ordering app for Magic Coffee stores: welcome, sign-in, sign-up and verification, store picker, menu, order options, the “Coffee lover assemblage” builder (barista, origin, sort, milk, additives), cart and payment, confirmation with a pickup QR code, profile, rewards and order history. iPhone, 375 × 812, light mode. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 20 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand color and the typefaces in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell. Design all other states, the headers, the tab bar and every business component as reusable components in your file.
5. Use the logo emblem, drink photos, barista photos, map, QR code, illustration and icons from 04 · Media.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Welcome

Goal: Introduce Magic Coffee.

MUST INCLUDE

• Brand: Logo_Magic_Coffee · wordmark “Magic Coffee” (Reenie Beanie)
• Heading “Feel yourself like a barista!” · body “Magic coffee on order.”
• Page indicator, 3 dots · current: 1
• Round next button (Icon_Arrow_Right)
• Status bar and home indicator (from 02 · Components)

LINKS

Next → 02_Sign_In

02_Sign_In

Goal: Sign in with email and password.

MUST INCLUDE

• Back (Icon_Back)
• Email field “Email address” (Icon_Email)
• Footer “New member? Sign up”
• Heading “Sign in” · subheading “Welcome back”
• Link “Forgot Password?”
• Password field “Password” (Icon_Lock) · show (Icon_Show)
• Round next button (Icon_Arrow_Right)
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 01_Welcome
Next → 04_Verification
Sign up → 03_Sign_Up

03_Sign_Up

Goal: Create an account.

MUST INCLUDE

• Back (Icon_Back)
• Fields: “Name” (Icon_Profile) · “Mobile Number” (Icon_Phone) · “Email address” (Icon_Email) · “Password” (Icon_Lock, show Icon_Show)
• Footer “Already a member? Sign in”
• Heading “Sign up” · subheading “Create an account here”
• Round next button (Icon_Arrow_Right)
• Status bar and home indicator (from 02 · Components)
• Terms “By signing up you agree with our Terms of Use”

LINKS

Back → 02_Sign_In
Next → 04_Verification
Sign in → 02_Sign_In

04_Verification

Goal: Enter the one-time code.

MUST INCLUDE

• 4 empty code boxes
• Back (Icon_Back)
• Heading “Verification” · subheading “Enter the OTP code we sent you”
• Round next button (Icon_Arrow_Right)
• Status bar and home indicator (from 02 · Components)
• Timer “Resend in 00:30”

LINKS

Back → 02_Sign_In
Next → 05_Select_Store

05_Select_Store

Goal: Pick a Magic Coffee store.

MUST INCLUDE

• 3 store rows with store icon (Icon_Store) and chevron (Icon_Chevron_Right): Bradford BD1 1PR · Bradford BD4 7SJ · Bradford BD1 4RN
• Back (Icon_Back)
• Map Image_Store_Map · store pins (Icon_Map_Pin) · locate me (Icon_Target)
• Sheet title “Select Magic Coffee store”
• Status bar and home indicator (from 02 · Components)

LINKS

Any store → 06_Menu
Back → 04_Verification

06_Menu

Goal: Choose a drink.

MUST INCLUDE

• 6 drink cards with photo: Americano (Coffee_Americano) · Cappuccino (Coffee_Cappuccino) · Latte (Coffee_Latte) · Flat White (Coffee_Flat_White) · Raf (Coffee_Raf) · Espresso (Coffee_Espresso)
• Header: “Welcome!” · “Alex” · cart (Icon_Cart) · profile (Icon_Profile)
• Section “Select your coffee”
• Status bar and home indicator (from 02 · Components)
• Tab bar: Store (Icon_Tab_Store) · Rewards (Icon_Tab_Rewards) · Orders (Icon_Tab_Orders) · current: Store

LINKS

Cappuccino → 07_Order_Options
Cart → 14_My_Order
Profile → 17_Profile
Rewards → 18_Rewards
Orders → 20_My_Orders

07_Order_Options

Goal: Set options for a Cappuccino.

MUST INCLUDE

• Button “Next”
• Entry “Coffee lover assemblage” (Icon_Assemblage)
• Header: back (Icon_Back) · “Order” · cart (Icon_Cart)
• Hero photo Coffee_Cappuccino
• Status bar and home indicator (from 02 · Components)
• “Cappuccino” · quantity stepper − 1 +
• “Onsite / Takeaway”: onsite (Icon_Onsite) · takeaway (Icon_Takeaway) · selected: takeaway
• “Prepare by a certain time today?” toggle on · time 18 : 10
• “Ristretto”: One · Two · selected: One
• “Total Amount” · BYN 3.00
• “Volume, ml”: 250 · 350 · 450 (Icon_Volume_250 / _350 / _450) · selected: 350

LINKS

Back → 06_Menu
Coffee lover assemblage → 09_Assemblage
Next → 14_My_Order

08_Milk_Picker

Goal: Pick a milk type (sheet over the assemblage).

MUST INCLUDE

• Action “Cancel”
• Dimmed 09_Assemblage behind
• Options: None · Cow’s · Lactose-free · Skimmed · Vegetable
• Sheet title “What type of milk do you prefer?”
• Status bar and home indicator (from 02 · Components)

LINKS

Any option → 09_Assemblage
Cancel → 09_Assemblage

09_Assemblage

Goal: Build a custom coffee.

MUST INCLUDE

• Button “Next”
• Header: back (Icon_Back) · “Coffee lover assemblage” · cart (Icon_Cart)
• Row “Additives” (Icon_Chevron_Right)
• Row “Coffee sort” (Icon_Chevron_Right)
• Row “Select a barista” (Icon_Chevron_Right)
• Status bar and home indicator (from 02 · Components)
• “Coffee type” slider Arabica ↔ Robusta
• “Grinding”: coarse (Icon_Grind_Coarse) · fine (Icon_Grind_Fine) · selected: fine
• “Ice”: 3 levels (1, 2, 3 × Icon_Ice)
• “Milk” · “Select” · “Syrup” · “Select”
• “Roasting”: 3 levels (1, 2, 3 × Icon_Roast) · selected: 3
• “Total Amount” · BYN 9.00

LINKS

Back → 07_Order_Options
Select a barista → 10_Select_Barista
Coffee sort → 11_Coffee_Country
Milk → 08_Milk_Picker
Additives → 13_Additives
Next → 14_My_Order

10_Select_Barista

Goal: Choose who makes the coffee.

MUST INCLUDE

• 3 barista rows with photo, name, title and status: Victor · Top barista · online (Avatar_Victor) · Andrey · Top barista · online (Avatar_Andrey) · Vera · Barista · offline (Avatar_Vera)
• Header: back (Icon_Back) · “Coffee lover assemblage” · cart (Icon_Cart)
• Status bar and home indicator (from 02 · Components)
• Subheading “Select a barista”
• Tab bar: Store (Icon_Tab_Store) · Rewards (Icon_Tab_Rewards) · Orders (Icon_Tab_Orders) · current: Store

LINKS

Victor / Andrey → 09_Assemblage
Back → 09_Assemblage

11_Coffee_Country

Goal: Choose the coffee’s origin.

MUST INCLUDE

• 11 countries with chevron: Brazil · Colombia · Costa Rica · Jamaica · Yemen · Kenya · India · Tanzania · Hawaii · Indonesia · Ethiopia · selected: Brazil
• Header: back (Icon_Back) · “Coffee lover assemblage” · cart (Icon_Cart)
• Status bar and home indicator (from 02 · Components)
• Subheading “Select country and sort of coffee”
• Tab bar: Store (Icon_Tab_Store) · Rewards (Icon_Tab_Rewards) · Orders (Icon_Tab_Orders) · current: Store

LINKS

Brazil → 12_Coffee_Sort
Back → 09_Assemblage

12_Coffee_Sort

Goal: Choose the sort for Brazil.

MUST INCLUDE

• 6 sorts: Santos · Bourbon Santos · Minas · Rio · Conilon · Flat Bean · selected: Santos
• Header: back (Icon_Back) · “Select country” · cart (Icon_Cart)
• Status bar and home indicator (from 02 · Components)
• Subheading “Select a sort of coffee”
• Tab bar: Store (Icon_Tab_Store) · Rewards (Icon_Tab_Rewards) · Orders (Icon_Tab_Orders) · current: Store

LINKS

Any sort → 09_Assemblage
Back → 11_Coffee_Country

13_Additives

Goal: Add extras.

MUST INCLUDE

• 8 additives: Ceylon cinnamon · Grated chocolate · Liquid chocolate · Marshmallow · Whipped cream · Cream · Nutmeg · Ice cream · checked (Icon_Check): Ceylon cinnamon, Marshmallow
• Header: back (Icon_Back) · “Coffee lover assemblage” · cart (Icon_Cart)
• Status bar and home indicator (from 02 · Components)
• Subheading “Select additives”
• Tab bar: Store (Icon_Tab_Store) · Rewards (Icon_Tab_Rewards) · Orders (Icon_Tab_Orders) · current: Store

LINKS

Back → 09_Assemblage

14_My_Order

Goal: Review the cart.

MUST INCLUDE

• 3 order items (see Fixed data “Cart”) with photo, name, price, options and quantity
• Back (Icon_Back) · heading “My order”
• Button “Next” with cart icon (Icon_Cart)
• Second item swiped open with delete (Icon_Delete)
• Status bar and home indicator (from 02 · Components)
• “Total Price” · BYN 9.00

LINKS

Back → 06_Menu
Next → 15_Order_Payment

15_Order_Payment

Goal: Choose how to pay (sheet over the cart).

MUST INCLUDE

• Button “Pay Now”
• Dimmed 14_My_Order behind
• Payment methods: “Online payment” · “Credit Card” 2540 xxxx xxxx 2648 · selected: Online payment
• Pickup: Alex · Magic Coffee store · Bradford BD1 1PR (Icon_Cart)
• Sheet title “Order payment”
• Status bar and home indicator (from 02 · Components)
• “Amount” BYN 9.00 · “Total Price” BYN 9.00

LINKS

Pay Now → 16_Order_Confirmed

16_Order_Confirmed

Goal: Confirm the order and show the pickup code.

MUST INCLUDE

• Back (Icon_Back)
• Body “Alex, your order has been successfully placed.” · “The order will be ready today to 18:10 at the address Bradford BD1 1PR.” · “Submit your personal QR code at a coffee shop to receive an order.”
• Heading “Ordered”
• Illustration_Ordered
• Pickup code Image_QR_Code
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 06_Menu

17_Profile

Goal: View and edit personal data.

MUST INCLUDE

• 4 rows with icon, label, value and edit (Icon_Edit): Name — Alex (Icon_Profile) · Phone number — +375 33 123-45-67 (Icon_Phone_Call) · Email — alex@example.com (Icon_Email) · Magic Coffee store address — Bradford BD1 1PR (Icon_Location)
• Back (Icon_Back) · heading “Profile”
• Personal code Image_QR_Code
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 06_Menu

18_Rewards

Goal: Track loyalty stamps and points.

MUST INCLUDE

• Heading “Rewards”
• Loyalty card “Loyalty card” · 4 / 8 · 8 stamps, 4 filled (Icon_Stamp_Filled / Icon_Stamp_Empty)
• Points card “My Points:” 2750 · “Redeem drinks”
• Section “History Rewards” · 4 rows (see Fixed data “Rewards history”)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Store (Icon_Tab_Store) · Rewards (Icon_Tab_Rewards) · Orders (Icon_Tab_Orders) · current: Rewards

LINKS

Redeem drinks → 19_Redeem
Store → 06_Menu
Orders → 20_My_Orders

19_Redeem

Goal: Redeem points for drinks.

MUST INCLUDE

• 3 rows with photo, drink, validity and points button: Latte (Coffee_Latte) · Flat White (Coffee_Flat_White) · Cappuccino (Coffee_Cappuccino) — each “Valid until 04.07.21” · “1340 pts”
• Back (Icon_Back) · heading “Redeem”
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 18_Rewards

20_My_Orders

Goal: See current orders.

MUST INCLUDE

• 3 order rows (see Fixed data “Current orders”) with date, ready time, price, drink (Icon_Cup) and store (Icon_Location)
• Heading “My Order”
• Status bar and home indicator (from 02 · Components)
• Tab bar: Store (Icon_Tab_Store) · Rewards (Icon_Tab_Rewards) · Orders (Icon_Tab_Orders) · current: Orders
• Tabs: On going · History · current: On going

LINKS

Store → 06_Menu
Rewards → 18_Rewards

Navigation structure

• Entry: 01_Welcome → 02_Sign_In (or 03_Sign_Up) → 04_Verification → 05_Select_Store → 06_Menu.
• Tab bar on 06, 10–13, 18, 20 — order: Store · Rewards · Orders. Wire Store → 06, Rewards → 18, Orders → 20 where listed.
• Ordering: 06 → Cappuccino → 07_Order_Options → Coffee lover assemblage → 09 (→ 10 barista, 11 → 12 origin & sort, 08 milk sheet, 13 additives) → Next → 14_My_Order → 15_Order_Payment → 16_Order_Confirmed → 06.
• Account: 06 profile → 17_Profile; 18 Redeem drinks → 19_Redeem.
• Entry only (no frame): Forgot Password?, resend code, other drinks, quantity, options and toggles, syrup picker, slider, roasting / grinding / ice levels, delete item, payment method change, edit profile fields, History tab, cart from 07/09–13.

Fixed data & copy

Use these values verbatim.

User

Alex · +375 33 123-45-67 · alex@example.com · store Bradford BD1 1PR

Stores

Bradford BD1 1PR · Bradford BD4 7SJ · Bradford BD1 4RN

Order (07)

Cappuccino · quantity 1 · Ristretto One · Takeaway · 350 ml · ready by 18:10 · Total Amount BYN 3.00

Assemblage (09)

Coffee type slider Arabica–Robusta · Roasting 3 · Grinding fine · Milk Select · Syrup Select · Total Amount BYN 9.00
Milk: None · Cow’s · Lactose-free · Skimmed · Vegetable

Cart (14) & payment (15)

Americano · BYN 3.00 · single | iced | medium | full ice · x 1
Cappuccino · BYN 3.00 · single | iced | medium | full ice · x 1
Flat White · BYN 3.00 · single | iced | medium | full ice · x 1
Total Price BYN 9.00 · Amount BYN 9.00 · card 2540 xxxx xxxx 2648

Rewards history (18)

Americano · + 12 Pts · 24 June | 12:30
Latte · + 12 Pts · 22 June | 08:30
Raf · + 12 Pts · 16 June | 10:48
Flat White · + 12 Pts · 12 May | 11:25

Current orders (20)

24 June | 12:30 · by 18:10 · BYN 3.00 · Americano · Bradford BD1 1PR
24 June | 12:30 · by 18:10 · BYN 3.00 · Latte · Bradford BD1 1PR
24 June | 12:30 · by 18:10 · BYN 3.00 · Flat White · Bradford BD1 1PR

Origins & sorts (11–12)

Coffee origins: Brazil · Colombia · Costa Rica · Jamaica · Yemen · Kenya · India · Tanzania · Hawaii · Indonesia · Ethiopia
Brazil sorts: Santos · Bourbon Santos · Minas · Rio · Conilon · Flat Bean

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy
• Brand color #324A59; Poppins + DM Sans; wordmark in Reenie Beanie
• Media: logo emblem, drink and barista photos, map, QR code, illustration, icons
• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces and cards, accent for store rows, online / offline, error, disabled
• Type scale, spacing, radii, elevation
• All states: selected option / volume / level / store, toggle on, checked additive, current tab, swiped row, dimmed sheets
• Round arrow button, OTP boxes, store rows, drink cards, stepper, segmented options, icon option groups, time picker, slider, lists with checks, sheets, order rows, payment cards, loyalty card, reward and order rows, tab bar

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any original.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse

Deliverable: the link to your own Figma file containing the 20 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Magic Coffee

Fixed: the brand color, the typefaces below and the logo emblem (in 04 · Media). Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and cards, the accent used for store buttons and the encyclopedia card, success / online and error / offline colors, selected / disabled states, type scale, spacing, radii and elevation.

Brand color

Brand primary · slate teal

#324A59

The Magic Coffee signature (welcome panel, primary buttons, menu background, loyalty cards). Where and how much to use it is your decision.

Typefaces

Poppins SemiBold — Feel yourself like a barista! BYN 9.00

DM Sans Regular — Magic coffee on order. 0123456789

Reenie Beanie — Magic Coffee

Use Poppins (Regular / Medium / SemiBold) for headings, labels and buttons and DM Sans (Regular / Medium) for secondary text — as the source does. The “Magic Coffee” wordmark next to the emblem is set in Reenie Beanie. Sizes, weights and line heights are yours to define as a consistent type scale.

Canvas: 375 × 812 (iPhone X/11 Pro). Light mode. Long screens may scroll vertically — frame height is free.
