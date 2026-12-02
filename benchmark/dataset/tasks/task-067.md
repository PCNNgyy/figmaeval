# Oloha Event

Task `task-067` · Phone · 5 required screens

[Read-only Figma starter](https://www.figma.com/design/T6pjFWT4TonSgvLaMpbkPX)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Oloha — travel guide, ticket booking

Design the Oloha event flow: a calendar of what is on in the city, one event in full, and a three-step ticket purchase covering seat tier, payment and a scannable ticket stub. This is the events module of a larger travel-guide app.

Canvas 375 × 812 (iPhone), light mode only. 02_Calendar and 04_Payment scroll past the frame height — build each as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 5 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, selected chip, sold-out, error, success), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar, the category chips and every business component as reusable components in your file.

5. Use the photos, card artwork and icons from 04 · Media. There is no brand mark in the kit — set the “Oloha” wordmark in the task typeface.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Event_Detail

Goal: Open one event and decide to buy.

MUST INCLUDE

• Actions: back (Icon_Chevron_Left) · favourite (Icon_Heart) in a circular control

• Artwork: Photo_Event_Hero, full bleed behind the content

• Event: venue “Hanoi Opera House” (Icon_Map_Pin) · title “Premium Staycation Package at Pan Pacific” · “Today at 8:30 PM” in the accent color

• About: the description paragraph

• Primary action: “Buy ticket - from $25”

• Scroll cue: “Discover more” with Icon_Chevron_Up

LINKS

→ back → 02_Calendar

→ “Buy ticket - from $25” → 03_Select_Ticket

02_Calendar

Goal: See what is on today and browse by category.

MUST INCLUDE

• Header: “March 2020” · previous and next month arrows (Icon_Chevron_Left, Icon_Chevron_Right)

• Month grid: Mon to Sun column labels · 5 week rows from 24 to 31 and 1 to 5 · event dots under many days · 21 is the selected day

• Categories: “Art” (selected) · “Music” · “Food & Drink” · “Movie & Theater” — a horizontal chip row

• Events in spotlight: a heading · 2 cards, each with artwork, a heart control, a time line, a title and a venue

• Events today: a heading · 2 full-width cards with the same parts

• Main navigation: current tab Calendar

LINKS

→ an event card → 01_Event_Detail

→ the category chips switch selection → 02_Calendar

→ tabs → 02 / 04 / 05

03_Select_Ticket

Goal: Choose the ticket type and quantity.

MUST INCLUDE

• Step header: a circular “1/3” badge · “Select Ticket” · back (Icon_Chevron_Left)

• Event: category “Music Event” · title “Premium Staycation Package at Pan Pacific”

• Organiser: Logo_British_Council · “British Council Vietnam”

• When and where: Sun, Mar 22, 2020, 8:30 PM - 10:00 PM (Icon_Calendar) · “Manzi Art Space and Cafe” · “14 Phan Huy Ich, Ba Dinh, Hanoi” (Icon_Map_Pin)

• Ticket type: “Ticket Type” · a select showing “General Admission” (Icon_Chevron_Down)

• Quantity: “Quantity” · a stepper at 1 with minus on the left and plus on the right (Icon_Minus, Icon_Plus)

• Ticket information: heading · the price “$42” in the accent color · a 6-line bulleted inclusion list

• Primary action: “Next”

LINKS

→ back → 01_Event_Detail

→ “Next” → 04_Payment

04_Payment

Goal: Enter the receiver and pay.

MUST INCLUDE

• Step header: “2/3” badge · “Payment info” · back

• Receiver: “Ticket receiver” · 5 fields — Phap, Nguyen, Email *, Phone number *, Last name *

• Payment method: heading · “Credit card” with a selected radio · two card artworks in a scroll row, Card_Visa and Card_Mastercard · “Add a new card” (Icon_Plus) · “Internet banking via ATM Card” with an unselected radio

• Total: heading · the amount “$42” in the accent color · the note paragraph

• Primary action: “Pay now”

LINKS

→ back → 03_Select_Ticket

→ “Pay now” → 05_Ticket

05_Ticket

Goal: Show the paid ticket to be scanned.

MUST INCLUDE

• Step header: “3/3” badge · “Finish” · back

• Stub artwork: a dark patterned panel with Icon_Music, the event title “Premium Staycation Package at Pan Pacific”, “Manzi Art Space and Cafe” and “14 Phan Huy Ich, Ba Dinh, Hanoi”

• Ticket facts, six labelled values: Date 22 March · Time 8:00 PM · Zone 6 · Row 4 · Gate 5 · Seat 46

• Code: Graphic_Barcode on the perforated stub half

• Primary action: “Back to homepage”

LINKS

→ back → 04_Payment

→ “Back to homepage” → 02_Calendar

Navigation structure

• Entry: 02_Calendar → 01_Event_Detail → 03_Select_Ticket → 04_Payment → 05_Ticket.

• Main navigation on 02 only — five tabs in this order: Discover (Icon_Earth) · Calendar (Icon_Calendar) → 02, current · Tickets (Icon_People) → 05 · Saved (Icon_Discover) · Profile (Icon_Profile). The current tab must match the frame.

• 01, 03, 04 and 05 are pushed screens with back and no tab bar.

• The purchase flow is 02 → 01 → 03 → 04 → 05.

• There is no search, map, profile or ticket-list screen: do not add frames beyond the 5.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Oloha. It has no logo image — set the wordmark in the task typeface.

Status bar time on every frame: 9:41

The currency is US dollars.

Event Detail (01)

Venue: “Hanoi Opera House”

Title: “Premium Staycation Package at Pan Pacific”

Time: “Today at 8:30 PM”

About: “Here’s your reason for a staycation in Hanoi as soon as possible! Offering an intimate retreat, Pan Pacific Hanoi welcomes all Vietnamese…”

Button: “Buy ticket - from $25”

Cue: “Discover more”

Calendar (02)

Month: “March 2020”

Selected day: 21

Categories: Art · Music · Food & Drink · Movie & Theater

Spotlight: “The Romanian – Solo Exhibition” · “Today at 8:30 PM” · “Vicas Art Studio”

Spotlight: “M.A in Arts & Cultural Management” · “Today at 8:30 PM” · “Vicas Art Studio”

Today: “Open Call for 11th Resident Artists at Seoul Art Space” · “Today at 8:30 PM” · “Vicas Art Studio”

Today: “Interview with authors of the new art book Chang is wild” · “Today at 8:30 PM” · “Vicas Art Studio”

Select Ticket (03)

Step: 1/3 · “Select Ticket”

Category: “Music Event”

Title: “Premium Staycation Package at Pan Pacific”

Organiser: “British Council Vietnam”

When: “Sun, Mar 22, 2020, 8:30 PM - 10:00 PM”

Where: “Manzi Art Space and Cafe” · “14 Phan Huy Ich, Ba Dinh, Hanoi”

Ticket type: “General Admission” · quantity 1

Price: “$42”

Includes: “Visit the display area” · “Experience traditional games” · “Does not include dining in the dining area” · “Enjoy traditional music repertoire” · “Bracelet, Light stick & accessories” · “Other Voucher”

Button: “Next”

Payment (04)

Step: 2/3 · “Payment info”

Receiver fields, top to bottom: “Phap” · “Nguyen” · placeholder “Email *” · placeholder “Phone number *” · placeholder “Last name *”

Methods: “Credit card” (selected) · “Internet banking via ATM Card”

Card on file: “Phap Nguyen” · “1234 5678 9012 4568”

Total: “$42”

Note: “*Please check your order information above before proceeding”

Button: “Pay now”

Ticket (05)

Step: 3/3 · “Finish”

Stub: “Premium Staycation Package at Pan Pacific” · “Manzi Art Space and Cafe” · “14 Phan Huy Ich, Ba Dinh, Hanoi”

Date “22 March” · Time “8:00 PM”

Zone “6” · Row “4”

Gate “5” · Seat “46”

Button: “Back to homepage”

Media in 04 · Media

Photo_Event_Hero · Photo_Ticket_Hero · Photo_Event_Today_1 · Photo_Event_Today_2 · Photo_Spotlight_1 · Photo_Spotlight_2

Card_Visa · Card_Mastercard · Graphic_Barcode · Logo_British_Council · Icon_Music

The photos are the kit’s own. Which photo sits on which card is your decision — reuse and crop them.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Inter

• Media: the photos, card artwork, barcode, organiser logo, icons

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, selected chip, sold-out, error, success

• Type scale, spacing, radii, elevation

• All states: selected day, selected category, open select, stepper at 1, selected vs unselected radio, active tab

• Headers, step header, tab bar, category chips and every business component (event card, ticket-tier selector, quantity stepper, payment row, ticket stub)

• The perforated stub shape and the dark patterned panel

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long scrolling frames

5. Visual quality & consistency of your own system

6. Component reuse (one event card across Spotlight and Today)

7. State design (selected day and category, the three-step progress, selected payment method)

Deliverable: the link to your own Figma file containing the 5 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Oloha

Fixed: the brand primary color and the typeface below — they carry the Oloha identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (selected chip, sold-out, error red, success green), tint, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#FEBD2F

The Oloha brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  $42  Mar 22, 2020

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only. 02_Calendar, 03_Event_Detail and 05_Payment scroll past the frame height — build each as one tall frame.
