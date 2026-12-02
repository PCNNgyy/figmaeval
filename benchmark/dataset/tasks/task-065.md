# Flut

Task `task-065` · Phone · 8 required screens

[Read-only Figma starter](https://www.figma.com/design/UR5rWOKUTaIzDXrYwQGfAJ)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here

LEVEL L2 · DESIGN TASK · v2

Flut — events app

Design the complete Flut mobile app: an events app where the user opens on the brand screen, browses what is popular in their city, reads one event in detail, picks ticket tiers, checks out, reviews their tickets and manages favourites — including the empty state.

Canvas 390 × 844 (iPhone), light mode only. 02_Home, 03_Event and 05_Checkout scroll past the frame height — build each as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 8 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in "Must include" must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, on-sale / sold-out / selected / new / disabled), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar, the tabs and every business component as reusable components in your file.

5. Use the event artwork and icons from 04 · Media exactly as supplied. Any person shown is a photo of a performer, not a placeholder to replace.

6. Copy and data must match "Fixed data" exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Splash

Goal: Open the app on the brand screen.

MUST INCLUDE

• Brand: the "Flut" wordmark, set in the task typeface

• Canvas: full-bleed brand surface

LINKS

→ auto → 02_Home

02_Home

Goal: Browse what is popular in the chosen city.

MUST INCLUDE

• Events: "Popular in Barcelona" · 4 event cards, each with artwork, date-and-time line, title and venue · 2 of them carry a "New" badge

• Location: "Find events in" · Barcelona · a change-city control (Icon_Map_Pin, Icon_Chevron_Down)

• Main navigation: current tab Home

• Search: a search entry (Icon_Search)

LINKS

→ an event card → 03_Event

→ tabs → 02 / 06 / 07

03_Event

Goal: Read one event and go to tickets.

MUST INCLUDE

• Actions: back (Icon_Arrow_Left) · favourite (Icon_Heart) · share (Icon_Share)

• Artwork: Photo_Event_Hero

• About: "About" + the description paragraph

• Event: "La Rosalia" · "Mon, Apr 18 · 21:00 Pm"

• Price: "Price" · "€ 35.00 - € 75.00" (Icon_Price)

• Primary action: "Tickets"

• Refund: "Refund Policy" · "Flut fee is not-refundable."

• Time & place: "21:00 Pm - 23.30 Pm" · "Add to calandar" (Icon_Calendar) · "Palau Sant Jordi" · the street address · "View on maps" (Icon_Map)

LINKS

→ back → 02_Home

→ "Tickets" → 04_Buy_Ticket

04_Buy_Ticket

Goal: Choose ticket tiers and quantities.

MUST INCLUDE

• Actions: back

• Event: "La Rosalia" · "Mon, Apr 18 · 21:00 Pm" · "Palau Sant Jordi, Barcelona"

• Primary action: "Buy" with the running total €67.00

• Tiers: 3 tiers, each with its name, price + fee, sales-end date and a quantity stepper (Icon_Minus, Icon_Plus) — Early Bird is sold out, Second Release is at 0, General is at 1

LINKS

→ back → 03_Event

→ "Buy" → 05_Checkout

05_Checkout

Goal: Enter contact details and pay.

MUST INCLUDE

• Actions: back · close (Icon_Close)

• Contact info: "Contact info" · Name and Surname fields, both empty with their placeholders

• Event: "La Rosalia" · "Remaining time 20.32" (Icon_Clock)

• Payment methods: "Payment methods" · Apple Play, Credit Card and BitCoin as a single-choice list (Icon_Credit_Card)

• Primary action: "Pay with" and the total €67.00

• Terms: the terms paragraph

LINKS

→ back → 04_Buy_Ticket

→ "Pay with" → 06_Tickets

06_Tickets

Goal: Review bought tickets by year.

MUST INCLUDE

• Copy: "Tickets"

• Main navigation: current tab Tickets

• Tickets: grouped under "2022" (2 tickets) and "2021" (2 tickets), each with artwork, artist, date-and-time and a ticket count

• Views: "Upcoming" / "Past Tickets" · current: Upcoming

LINKS

→ tabs → 02 / 06 / 07

07_Favourites

Goal: See the saved events.

MUST INCLUDE

• Copy: "Favourites" · a count of 2

• Events: 2 event cards, each with artwork, date-and-time, title and venue

• Main navigation: current tab Favourites

LINKS

→ an event card → 03_Event

→ tabs → 02 / 06 / 07

08_Favourites_Empty

Goal: Show the empty state before anything is saved.

MUST INCLUDE

• Copy: "No favourites yet" · "Make sure you have added event's in this section"

• Empty state: an illustration or mark of your own

• Main navigation: current tab Favourites

• Primary action: "Add favourites"

LINKS

→ "Add favourites" → 02_Home

→ tabs → 02 / 06 / 07

Navigation structure

• Entry: 01_Splash → 02_Home.

• Main navigation on 02, 06, 07 and 08 — five tabs in this order: Home (Icon_Home) → 02 · Search (Icon_Search) · Tickets (Icon_Ticket) → 06 · Favourites (Icon_Heart) → 07 · Profile (Icon_Profile). The current tab must match the frame.

• Search and Profile have no frame — leave those tabs inactive.

• The buy flow is 02 → 03 → 04 → 05 → 06. Pushed screens with back: 03, 04, 05; none of them carries the tab bar.

• 07 and 08 are the full and empty states of the same Favourites screen.

• There is no sign-up, map, profile or ticket-detail screen: do not add frames beyond the 8.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Flut. It has no logo image — set the wordmark in the task typeface.

Status bar time on every frame: 9:41

Home (02)

"Find events in" · Barcelona

"Popular in Barcelona"

Mon, Apr 18 · 21:00 Pm — La Rosalia — Palau Sant Jordi, Barcelona — New

Thu, Apr 19 · 20.00 Pm — The Kooks — Razzmatazz — New

Fri, Apr 22 · 21.00 Pm — The Wombats — Sala Apolo

Mon, Apr 25 · 17.30 — Foster The People — La Monumental

Event (03)

La Rosalia · Mon, Apr 18 · 21:00 Pm

Time: 21:00 Pm - 23.30 Pm · action "Add to calandar"

Venue: Palau Sant Jordi · "Passeig Olímpic, 5-7, 08038 Barcelona" · action "View on maps"

Price: "€ 35.00 - € 75.00" · button "Tickets"

Refund Policy: "Flut fee is not-refundable."

About: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."

Ticket tiers (04)

Early Bird · €45.00 + €2 Fee · Sales end on Apr 17, 2022 · Sold Out!

Second Release · €55.00 + €2 Fee · Sales end on Apr 17, 2022 · quantity 0

General · €65.00 + €2 Fee · Sales end on Apr 17, 2022 · quantity 1

Total on the button: €67.00 · label "Buy"

Checkout (05)

Header: La Rosalia · "Remaining time 20.32"

Contact info: "Name" (empty, "Your name") · "Surname" (empty, "Your surname")

Payment methods: Apple Play · Credit Card · BitCoin

Button: "Pay with" · €67.00

Terms: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."

Tickets (06)

Views: "Upcoming" (selected) / "Past Tickets"

2022 — The Weeknd · Mon, Feb 11 · 21:00 Pm · 1 Ticket

2022 — The Killers · Sat, Jan 22 · 21:00 Pm · 2 Tickets

2021 — Nick Mulvey · Thu, May 18 · 21:30 Pm · 2 Tickets

2021 — Ben Platt · Fri, Mar 2 · 20:30 Pm · 6 Tickets

The original kit misspelt "The Kilelers", "Nik Mulvey", "Ben Plat" and "Ticket's" — use the spellings above.

Favourites (07 / 08)

Count: 2

Thu, Apr 19 · 20.00 Pm — Of Monsters and Men — Razzmatazz

Fri, Apr 20 · 20.00 Pm — The Fratellis — Sala Apolo

Empty state: "No favourites yet" · "Make sure you have added event's in this section" · button "Add favourites"

The original kit wrote "No favourites yes" and "Of Monster and Man" — use the versions above.

Event artwork in 04 · Media

Photo_Event_Card · Photo_Event_Hero · Photo_Event_Thumb_01 … 05 · Photo_Ticket_01 … 04

They are the original concert photographs from the source kit. Which artwork goes with which event is your decision — reuse and crop them as needed.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Inter

• Media: the event photography, the icons

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, on-sale / sold-out / selected / new / disabled

• Type scale, spacing, radii, elevation

• All states: selected tab, selected view, sold-out tier, quantity 0 vs 1, favourited, empty list

• Headers, tab bar, tabs and every business component (event tile, ticket-tier row, quantity stepper, ticket card, payment-method row)

• The "Flut" wordmark and the empty-state illustration

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long scrolling frames

5. Visual quality & consistency of your own system

6. Component reuse (one event tile across Home, Favourites and Tickets)

7. State design (selected tab and view, sold-out tier, stepper at 0, empty state)

Deliverable: the link to your own Figma file containing the 8 named frames, your components and the prototype.

## 01 · Foundations

Foundations · Flut

Fixed: the brand primary color and the typeface below — they carry the Flut identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (on sale, sold out, selected, new, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#0DCDAA

The Flut brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  € 67.00  21:00 Pm

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 390 × 844 (iPhone). Light mode only. 02_Home, 03_Event and 05_Checkout scroll past the frame height — build each as one tall frame.
