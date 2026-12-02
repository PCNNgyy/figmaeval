# Lustre

Task `task-066` · Phone · 6 required screens

[Read-only Figma starter](https://www.figma.com/design/XR0JmtsL0GWCpa2u7SyMVx)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Lustre — beauty salon app

Design the complete Lustre mobile app: a salon booking app where the client opens on the brand screen, browses service categories, picks a stylist and a time, pays, and later reviews past appointments in their profile.

Canvas 390 × 844 (iPhone), light mode only. 02_Home, 03_Booking and 06_Profile scroll past the frame height — build each as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 6 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in "Must include" must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, category-tile colours, selected time slot, success / error), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar and every business component as reusable components in your file.

5. Use the photography and icons from 04 · Media exactly as supplied — the salon, category and stylist imagery is the original kit imagery.

6. All copy and data must be in English and must match "Fixed data" exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Splash

Goal: Open the app on the brand screen.

MUST INCLUDE

• Brand: the "Lustre" wordmark, set in the task typeface

• Canvas: full-bleed image backdrop (Photo_Splash_Backdrop)

• Primary action: "Let's Start"

• Tagline: "Look Awesome & Save Some"

• Supporting line: "Step into a world of personalized services that enhance your beauty and well-being."

LINKS

→ "Let's Start" → 02_Home

02_Home

Goal: Browse categories and stylists, then start a booking.

MUST INCLUDE

• Categories: "Categories" · 6 tiles — Hair Style (Photo_Category_Hair_Style) · Hair Spa (Photo_Category_Hair_Spa) · Shampoo (Photo_Category_Shampoo) · Hair dryer (Photo_Category_Hair_Dryer) · Facial (Photo_Category_Facial) · Makeup (Photo_Category_Makeup)

• Greeting: "Hi" · "Jane Doe" · avatar (Photo_Avatar_Header)

• Main navigation: current tab Home

• Promo: a banner with the artwork Photo_Promo_Banner · "Look Awesome & Save Some" · "Get Upto 50% off"

• Stylists: "Hair Specialist" · 3 cards — Lucy · +732 8888 111 · rating; Laila · +732 8888 111 · rating; John · +732 8888 111 · rating · each with its photo

LINKS

→ a category tile → 03_Booking

→ a stylist card → 03_Booking

→ tabs → 02 / 05 / 06

03_Booking

Goal: Choose a date, a time and a service.

MUST INCLUDE

• Calendar: "Appointment" · "April" · a week strip Mo Tu We Th Fr Sa Su · dates 10–16 with one date selected

• Day parts: "Morning" and "Afternoon", each with its slots — Morning 9:00, 10:00, 11:00 · Afternoon 1:00, 2:00, 3:00, 4:00, 5:00, 6:00

• Primary action: "Book Appointment"

• Stylist picker: "Choose Hair Stylish" · 5 stylist avatars · one selected (Photo_Stylist_01 … Photo_Stylist_05)

• Services: 3 rows — Hair Spa $40 · Shampoo $40 · Hairdryer $19 · one row selected

LINKS

→ "Book Appointment" → 04_Payment

→ back → 02_Home

04_Payment

Goal: Review the order and pay.

MUST INCLUDE

• Card: an artwork tile (Photo_Card_Brand) · "**** **** 711 9035" · avatar (Photo_Avatar_Payment)

• Overview: "Overview" · "Hair Spa :" $40 · "Tax :" $2.5 · "Total Price :" $42.5

• Payment: "Payment"

• Primary action: "Book Now / $42.5"

LINKS

→ "Book Now / $42.5" → 06_Profile

→ back → 03_Booking

05_Settings

Goal: Manage account preferences.

MUST INCLUDE

• Account: "Settings" · avatar (Photo_Avatar_Settings)

• Rows with a forward affordance (Icon_Chevron_Right): "Account Info" · "Language"

• Toggle: "Dark Mode" with a switch

• Links: "Help Center" · "Privacy Policy" · "Recommendations"

• Action: "Sign-out"

• Main navigation: current tab Profile

LINKS

→ back → 02_Home

→ tabs → 02 / 05 / 06

→ "Sign-out" → 01_Splash

06_Profile

Goal: See the client's past appointments.

MUST INCLUDE

• Appointment history: 2 rows, each with service name, date, stylist, weekday-and-time and price

• Header: "Jane Doe" · portrait (Photo_Profile_Portrait)

• Main navigation: current tab Profile

• Section heading: "Appointment History"

LINKS

→ back → 02_Home

→ tabs → 02 / 05 / 06

→ the settings affordance → 05_Settings

Navigation structure

• Entry: 01_Splash → 02_Home.

• Main navigation on 02, 05 and 06 — four tabs in this order: Home (Icon_Home) → 02 · Appointment (Icon_Calendar) → 03 · Message (Icon_Message) · Profile (Icon_Profile) → 06. The current tab must match the frame.

• Message has no frame — leave that tab inactive.

• The booking flow is 02 → 03 → 04 → 06. Pushed screens with back: 03, 04; neither carries the tab bar.

• 05 Settings is reached from 06 Profile, not from the tab bar.

• There is no sign-up, chat, search or stylist-detail screen: do not add frames beyond the 6.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Lustre. There is no logo image — set the wordmark in the task typeface.

Status bar time on every frame: 9:41

The client is Jane Doe.

Splash (01)

"Look Awesome & Save Some"

"Step into a world of personalized services that enhance your beauty and well-being."

Button: "Let's Start"

Home (02)

"Hi" · "Jane Doe"

Promo: "Look Awesome & Save Some" · "Get Upto 50% off"

"Categories"

Hair Style · Hair Spa · Shampoo · Hair dryer · Facial · Makeup

"Hair Specialist"

Lucy · +732 8888 111

Laila · +732 8888 111

John · +732 8888 111

Booking (03)

"Appointment" · "April"

Week strip: Mo · Tu · We · Th · Fr · Sa · Su · dates 10 to 16 · one date selected

"Morning" · 9:00 · 10:00 · 11:00

"Afternoon" · 1:00 · 2:00 · 3:00 · 4:00 · 5:00 · 6:00

"Choose Hair Stylish" · 5 stylists, one selected

Hair Spa $40 · Shampoo $40 · Hairdryer $19 · one selected

Button: "Book Appointment"

Payment (04)

"Overview"

"Hair Spa :" · $40

"Tax :" · $2.5

"Total Price :" · $42.5

"Payment" · card ending **** **** 711 9035

Button: "Book Now / $42.5"

The original kit sampled a real card brand logo here — do not place a card-network logo; the ending digits above are the whole card row.

Settings (05)

"Settings"

"Account Info" · "Language"

"Dark Mode" — a switch

"Help Center" · "Privacy Policy" · "Recommendations"

"Sign-out"

The original kit wrote "Dark Mood" — use "Dark Mode".

Profile (06)

"Jane Doe"

"Appointment History"

Hair dryer · 10 April 2023 · Stylist: Lucy · Tue, afternoon at 2:00 pm · Price of service: $20

Makeup · 30 March 2023 · Stylist: Laila · Tue, morning at 9:00 am · Price of service: $120

The original kit wrote "Hair dry" and dated rows as "10.April.2023" — use the versions above.

Photography in 04 · Media

Splash backdrop · promo banner · 6 category tiles · 3 stylist photos · the profile portrait · 3 header avatars · 5 small stylist avatars

They are the original salon photographs from the source kit. How each image is cropped and where it appears is your decision, within what the frames above require.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy, in English

• Brand primary color + Sansation

• Media: all photography, the icons

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, category-tile colours, selected time slot, success / error

• Type scale, spacing, radii, elevation

• All states: selected tab, selected date, selected time slot, selected stylist, selected service row, dark-mode switch on / off

• Headers, tab bar and every business component (category tile, promo banner, stylist card, appointment row, time-slot chip, service row, calendar day)

• The "Lustre" wordmark

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the three long scrolling frames

5. Visual quality & consistency of your own system

6. Component reuse (one category tile across Home and Booking; one stylist card across Home and the picker)

7. State design (selected date, selected time slot, selected stylist, selected service, switch on / off)

Deliverable: the link to your own Figma file containing the 6 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Lustre

Fixed: the brand primary color and the typeface below — they carry the Lustre identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, category-tile colours, service-selection colour, booking-time slot states, success / error, supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#FF5B5B

The Lustre brand color. Where and how much to use it is your decision.

Typeface

Sansation

Aa Bb Cc 0123456789  $42.5  April 2023

Use Sansation for all UI text (Regular / Bold available).

Canvas: 390 × 844 (iPhone). Light mode only. 02_Home, 04_Booking and 06_Profile scroll past the frame height — build each as one tall frame.
