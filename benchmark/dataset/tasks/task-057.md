# Parkly

Task `task-057` · Phone · 7 required screens

[Read-only Figma starter](https://www.figma.com/design/di491cVXyVfLQTu5cE58Yi/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Parkly — parking app

Design the complete Parkly mobile app: a parking app where the driver reads what the service does, sees the active reservation on the home screen, reviews a parking area in detail and reserves it, finds parking on a map, follows the directions there, looks back at previous parkings and watches the remaining time on a running session.

Canvas 375 × 812 (iPhone), light mode only. 03_Checkout is 375 × 872 — build it as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 7 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, reserved / available / running / expired / disabled), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar and every business component as reusable components in your file.

5. Use the map, illustrations and icons from 04 · Media. People have no photos: use Avatar_Neutral or initials.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_About

Goal: Explain what Parkly does and start using it.

MUST INCLUDE

• Actions: back · “Get Started”

• Copy: “About App” + the description paragraph

• Illustration: Illustration_About

LINKS

→ “Get Started” → 02_Home

02_Home

Goal: See the active reservation, recent parkings and saved cars.

MUST INCLUDE

• Account: greeting “Hi, John!” · avatar · menu (Icon_Menu)

• Cars: “Cars” · “View all” · 3 cars, each with its model and plate · “Add new car” (Icon_Add)

• Main navigation: current tab Home

• Previous parking: “Previous parking” · “View all” · 3 entries, each with its place, label, distance, spots and price

• Reservation: “Reserved parking spaces” card with amount, place, bay, time range, date range and distance

LINKS

→ “Reserved parking spaces” card → 03_Checkout

→ “View all” (Previous parking) → 06_Previous_Parking

→ tabs → 02 / 04 / 06

03_Checkout

Goal: Review a parking area and reserve a slot.

MUST INCLUDE

• Account: greeting “Hi, John!” · avatar · menu

• Actions: “Directions” (Icon_Directions) · “Share” (Icon_Share) · “Call” (Icon_Call)

• Area: “Opal Tower, Business bay” · “Parking area” 26 km away · “Car Spots” 4 · “15 Spots Available”

• Buildings: “Buildings” · “View all” · 3 buildings, each with its address and label · “Add new building”

• Cars: “Cars” · “View all” · 3 cars · “Add new car”

• Copy: “Checkout details” · “You can change the duration of booking by selecting any one of the options below”

• Date: “Date” · 1:30 am · 22 April, Monday (Icon_Calendar, Icon_Clock)

• Reservation: the same reserved card as 02

• Reserve: “Reserve for:” · 3hr - 4hrs: · 60 AED

• Views: “Price Tariff” / “Plan” / “Services” · current: Price Tariff

• Tariffs: 4 price rows plus “Car wash” (Icon_Car_Wash, Icon_Electric)

LINKS

→ “Directions” → 05_Direction

→ back → 02_Home

04_Map

Goal: Find parking nearby on the map.

MUST INCLUDE

• Main navigation: current tab Map

• Map: the map surface (Photo_Map) with parking markers (Icon_Marker, Icon_Marker_Pin)

• Results: a list of the 3 parking entries over the map, each with its place, label, distance, spots and price

• Search: “Where to park?”

LINKS

→ a result → 03_Checkout

→ “Opal Tower” marker → 05_Direction

→ tabs → 02 / 04 / 06

05_Direction

Goal: Follow the route to the chosen parking.

MUST INCLUDE

• Actions: back

• Destination: “Opal Tower” · “15 Car Spots” · “A03 (Base 2)” · “On Spot Parking” · “1.3 km away”

• Map: the map surface with the route drawn and the current position (Icon_Navigation)

• Route: “Arrival” · “1.7km ( 2 mins )”

• Search: “Where to park?”

LINKS

→ back → 04_Map

→ destination card → 07_Timer

06_Previous_Parking

Goal: Look back at past parkings.

MUST INCLUDE

• Copy: “My Previous parking” · “View all”

• Entries: the 3 parking entries, each with its place, label, distance, spots and price

• Main navigation: current tab Tickets

LINKS

→ an entry → 03_Checkout

→ tabs → 02 / 04 / 06

07_Timer

Goal: Watch the time left on a running parking session.

MUST INCLUDE

• Actions: “Finish” · “Renew”

• Illustration: Illustration_Timer and Illustration_Timer_Car

• Session: “PARKING ZONE 1, № 32B”

• Timer: “35 m : 22 s” · “Remaining time”

LINKS

→ “Finish” → 02_Home

→ “Renew” → 03_Checkout

Navigation structure

• Entry: 01_About → 02_Home.

• Main navigation on 02, 04 and 06 — four tabs in this order: Home (Icon_Home) → 02 · Map (Icon_Map) → 04 · Tickets (Icon_Tickets) → 06 · Notifications (Icon_Notification). The current tab must match the frame; Notifications has no frame — leave it inactive.

• Pushed screens with back: 03_Checkout, 05_Direction and 07_Timer. None of them carries the main navigation.

• 03_Checkout is reached from the reservation card on 02 and from a result on 04; 07_Timer is reached from the destination card on 05.

• There is no sign-up, payment, add-car or notifications screen: do not add frames beyond the 7.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Driver

Greeting: “Hi, John!” · avatar = Avatar_Neutral

Status bar time on every frame: 4:05

About copy (01_About)

Title: “About App”

Body: “Secure Parking operates and manages the parking facilities at various malls, shopping centers, and residential areas. Each facility contains many parking lots of different categories like VIP, Normal, Reserved Slots etc. The parking slots are having different tariffs for (per hour) usage.”

Button: “Get Started”

Active reservation

600 AED · Marina diamond, Dubai Marina · A03 (Base 2)

10:00 AM → 11:00 PM · 11 Apr, 2021 → 12 Apr, 2021 · 3.3 km

Parking entries (3, in this order)

Marina Mall · Office · 22.3 km · 80 Car Spots · 12 AED for hr

Marina Mall · Security Parking · 1.3 km · 1222 Car Spots · 12 AED for 3-4 hr

Opal Tower · Home · 3.3 km · 15 Car Spots · 60 AED for hr

The original kit misspelt “Secuirity Parking” — use “Security Parking”.

Cars (3, in this order)

Mercedes G 63 · A 61026

Renault Clio · B 10033

Ford F350 · C 44120

The original kit gave three different cars the same plate and swapped the third car between screens — use the three above everywhere.

Buildings (3, in this order)

Opal Tower, Business bay · Office

Opal Tower, Business bay · Medicine

Marina Diamond, Dubai Marina · Home

The original kit truncated the third address — use the full one above.

Checkout (03)

Area: Opal Tower, Business bay · “Parking area” 26 km away · “Car Spots” 4 · “15 Spots Available”

Date: 1:30 am · 22 April, Monday

Views: Price Tariff (selected) / Plan / Services

Tariffs: 1hr - 2hrs: 20 AED · 3hr - 4hrs: 60 AED · 4hr - 8hrs: 100 AED · Electric charge: 40 AED · Car wash

Reserve for: 3hr - 4hrs: · 60 AED

Actions: Directions · Share · Call

Direction & timer

Search: “Where to park?”

Arrival: 1.7km ( 2 mins )

Destination: Opal Tower · 15 Car Spots · A03 (Base 2) · On Spot Parking · 1.3 km away

Timer: “35 m : 22 s” · “Remaining time” · “PARKING ZONE 1, № 32B” · actions “Finish” and “Renew”

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Montserrat

• Media: the map, illustrations, icons, neutral avatar

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, reserved / available / running / expired / disabled

• Type scale, spacing, radii, elevation

• All states: selected tab, selected view, pressed, disabled

• Headers, tab bar and every business component (parking card, car row, building row, reservation card, tariff row, timer, map marker, map sheet)

• How the map surface and the route are presented

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the dense checkout frame

5. Visual quality & consistency of your own system

6. Component reuse

7. State design (selected tab and view, running timer, map markers)

Deliverable: the link to your own Figma file containing the 7 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Parkly

Fixed: the brand primary color and the typeface below — they carry the Parkly identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (reserved, available, running, expired, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#656CEE

The Parkly brand color. Where and how much to use it is your decision.

Typeface

Montserrat

Aa Bb Cc 0123456789  600 AED  3.3 km

Use Montserrat for all UI text (Medium / SemiBold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only. 01_Home_Checkout is 375 × 872 — build it as one tall frame.

Font note: the original kit mixes Montserrat and Roboto. Montserrat is the single typeface for this task.
