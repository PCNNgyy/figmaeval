# Booker

Task `task-047` · Phone · 19 required screens

[Read-only Figma starter](https://www.figma.com/design/NavZ3Cv9H0kYooRtMqFTOa/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Booker — hotel booking app

Design the complete Booker mobile app: a hotel booking app where Finn Miller signs up, discovers hotels around Jakarta, tours a room in 360°, reviews a two-night booking at Emerald Hotel, and adds a bank card to pay for it.
Canvas 375 × 812, light mode only. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 19 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links. A card that names several frames lists what they share and how each one differs.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, success / error / selected / disabled, supporting colors), plus type scale, spacing, radii and elevation, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the main navigation, selection controls and every business component as reusable components in your file.
5. Use the photos, the map, the illustration, logos and icons from 04 · Media; names in parentheses are component names on that page. People have no photos: use Avatar_Neutral for the guest.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit. “Entry only” means the control is shown but not linked.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Onboarding

Goal: Understand what Booker offers and get started.

MUST INCLUDE

• Actions: Get Started (Icon_Arrow_Right)
• Copy: “Enjoy your vacation with the best hotel services!”
• Photo: Photo_Welcome

LINKS

→ Get Started → 02_Register

02_Register

Goal: Create a Booker account.

MUST INCLUDE

• Actions: Create · “Already have an account? Sign in” · “Or sign up with” Google (Logo_Google) · Facebook (Logo_Facebook) · Apple (Logo_Apple)
• Copy: “Create your Account”
• Fields: Your name (Icon_Person) · Phone number (Icon_Phone) · Email (Icon_Mail) · Set password (Icon_Key) · Set password again (Icon_Key) — all empty, placeholder “Input”

LINKS

→ Create → 04_Home
→ Sign in → 03_Sign_In
→ Google, Facebook, Apple: entry only

03_Sign_In

Goal: Sign in to an existing account.

MUST INCLUDE

• Actions: Log in · Forgot password? · “Don’t have an account yet? Sign up” · “Or sign in with” Google (Logo_Google) · Facebook (Logo_Facebook) · Apple (Logo_Apple)
• Copy: “Sign in”
• Fields: Your name (Icon_Person) · Email (Icon_Mail) · Password (Icon_Key) — all empty, placeholder “Input”
• Option: Remember me, checked

LINKS

→ Log in → 04_Home
→ Sign up → 02_Register
→ Forgot password, Google, Facebook, Apple: entry only

04_Home

Goal: Discover hotels and places around Jakarta.

MUST INCLUDE

• Account: guest avatar (Avatar_Neutral) · “Jakarta, Indonesia” (Icon_Location) · notifications entry (Icon_Notifications)
• Around you: “Around you” · See more · the 3 hotels in Fixed data, each with photo, name, location and favorite (Icon_Favorite) · Panama’s Hotel is a favorite
• Copy: “Find Hotels, Villas, Lodging that are around you!”
• Main navigation: current tab Home
• Places: “Places you can visit” · See more · the 3 places in Fixed data, each with photo and name
• Search: “Find the best Hotels” · search (Icon_Search)
• Virtual tour: “Virtual tour 360°” · See more · the 3 hotels in Fixed data, each with photo, 360 mark (Icon_360), name, location and favorite

LINKS

→ search → 05_Search
→ Emerald Hotel → 08_Hotel_Detail
→ notifications → 06_Notifications
→ See more, other cards, favorites, other tabs: entry only

05_Search

Goal: Search for a hotel and browse suggestions.

MUST INCLUDE

• Actions: back (Icon_Back) · Go · See more
• Copy: “Search”
• Explore: “Explore” · the 3 virtual-tour hotels, each with photo, 360 mark, name, location and favorite
• Search: “Find the best Hotels” · search (Icon_Search)
• Suggestions: “You may be interested” · the 3 around-you hotels, each with photo, name, location and favorite

LINKS

→ back → 04_Home
→ Emerald Hotel → 08_Hotel_Detail
→ Go, See more, other cards: entry only

06_Notifications · 07_Notifications_Empty

Goal: Check payment notifications, or see that there are none.

MUST INCLUDE

• Actions: back (Icon_Back)
• Copy: “Notification” — 07 also “Empty” · “You don’t see any notifications here”
• Illustration: 07 only — Illustration_Empty
• Notifications: 06 only — the 2 in Fixed data, newest first, each with status mark (Icon_Success or Icon_Fail), title, message and time · the newest is unread

LINKS

→ back → 04_Home
→ 07 is a separate scenario: a guest with no notifications yet

08_Hotel_Detail

Goal: Learn about Emerald Hotel and start a booking.

MUST INCLUDE

• Actions: back (Icon_Back) · 360 tour entry (Icon_360) · favorite (Icon_Favorite) · Booking now
• Description: “Description” · text in Fixed data
• Hotel: Emerald Hotel · $140/night · Jakarta, Indonesia (Icon_Location)
• Map: “Map” · Map_Emerald_Hotel · “Emerald Hotel” marker · Open map
• Photo: Photo_Tour_Bedroom
• Public facilities: “Public facilities” · See more · Wi-Fi (Icon_Wifi) · Pool (Icon_Pool) · Food Court (Icon_Food) · Park (Icon_Park)
• Room facilities: “Room facilities” · 2 Bedrooms · 1 Bathroom · 1 Living room
• Room type: “Room type” · Family Room (changeable, Icon_Chevron_Down)

LINKS

→ back → 04_Home
→ 360 tour → 09_Room_Tour
→ Booking now → 10_Booking_Detail
→ See more, Open map, favorite, room type: entry only

09_Room_Tour

Goal: Look around the room in 360°.

MUST INCLUDE

• Actions: back (Icon_Back) · 360 mark (Icon_360)
• Copy: “Bedroom 1” · “Shake your phone left and right”
• View: the current view fills the screen (Photo_Tour_Bedroom) with a pan hint
• Views: 5 thumbnails — Pool (Photo_Emerald_Hotel) · Bedroom 1 (Photo_Tour_Bedroom, current) · Bathroom (Photo_Tour_Bathroom) · Bedroom 2 (Photo_Tour_Bedroom_2) · Living room (Photo_Tour_Living_Room)

LINKS

→ back → 08_Hotel_Detail
→ other thumbnails: entry only

10_Booking_Detail

Goal: Review the whole booking and pay.

MUST INCLUDE

• Actions: back (Icon_Back) · Pay
• Check-in & Check-out: “Check-in & Check-out” · 25/12/2021 · 27/12/2021
• Copy: “Booking detail”
• Date: “Date” · Set a date · 25/12/2021 (Icon_Calendar) · 2 Nights (Icon_Clock)
• Hotel: “Hotel name” · Emerald Hotel (Icon_Hotel)
• Location: “Location” · Open route · Jakarta (Icon_Location)
• Payment: “Payment” · Change · Mastercard (Icon_Card, Logo_Mastercard) · option “Pay at the hotel”, not selected
• Personal data: “Personal data” · Check (Icon_Person, Icon_Arrow_Right)
• Room & quantity: “Room & quantity” · Set · Family Room (Icon_Room) · 2 Adults · 0 Kids (Icon_Guests)
• Total: Sub total $280 · Tax 10% · Total $308

LINKS

→ back → 08_Hotel_Detail
→ Check → 11_Personal_Data
→ Set a date → 12_Dates
→ Set → 13_Room_Quantity
→ Change → 14_Payment
→ Pay → 06_Notifications
→ Open route: entry only

11_Personal_Data

Goal: Check the guest’s personal and contact data.

MUST INCLUDE

• Actions: back (Icon_Back)
• Contact: “Contact” · Email (Icon_Mail) · Phone number (Icon_Phone)
• Copy: “Personal data”
• Personal data: “Personal data” · Full name (Icon_Person) · Address (Icon_Location) · ID number (Icon_ID)
• Values: the guest in Fixed data, read-only

LINKS

→ back → 10_Booking_Detail

12_Dates

Goal: Choose the check-in and check-out dates.

MUST INCLUDE

• Actions: back (Icon_Back) · previous / next month (Icon_Chevron_Left, Icon_Chevron_Right)
• Calendar: “December, 2021” · weekdays S M T W T F S · every day of the month · 25 is check-in · 26 is inside the stay · 27 is check-out
• Copy: “Date”
• Fields: “Check-in” 25/12/2021 · “Check-out” 27/12/2021 (Icon_Calendar)

LINKS

→ back → 10_Booking_Detail
→ month arrows: entry only

13_Room_Quantity

Goal: Set the room type and the number of guests.

MUST INCLUDE

• Actions: back (Icon_Back) · Pay
• Copy: “Room & quantity”
• Guests: Adult 2 · Kid 0 — each with minus (Icon_Minus) and plus (Icon_Add) · minus is unavailable at 0
• Room type: “Room type” · Family Room (changeable, Icon_Chevron_Down)

LINKS

→ back → 10_Booking_Detail
→ Pay → 14_Payment
→ steppers, room type: entry only

14_Payment · 19_Payment_Updated

Goal: Choose how to pay — before and after adding the new card.

MUST INCLUDE

• Actions: back (Icon_Back) · add (Icon_Add) · Done
• Cards: “Your debit card” — 14 the Mastercard only · 19 two cards, the new BCA card first, with a position indicator · each card shows logo, balance, masked number, name and expiry (Fixed data)
• Copy: “Payment”
• Methods: “Choose payment methods” — 14 Mastercard (selected) · PayPal · Visa — 19 Mastercard · PayPal · Visa · BCA (selected) · each with its logo (Logo_Mastercard, Logo_PayPal, Logo_Visa, Logo_BCA)

LINKS

→ back or Done → 10_Booking_Detail
→ add (14) → 15_Add_Card
→ add (19): entry only

15_Add_Card · 16_Confirm_Card

Goal: Enter the new bank card, then confirm it.

MUST INCLUDE

• Actions: back (Icon_Back) · Next
• Copy: 15 “Add payment” · “Fill in all the data correctly” — 16 “Confirm” · “Make sure all the data below is correct according to your original bank account data.” · “Your bank account”
• Data: Card holder name (Icon_Person) · Bank code (Icon_Bank) · Bank (Icon_Bank) · Card number (Icon_Card) · Account Number (Icon_Card) — values of the new card in Fixed data
• Form: 15 five labelled, filled fields — 16 the same five values as a read-only summary without labels

LINKS

→ 15 back → 14_Payment
→ 15 Next → 16_Confirm_Card
→ 16 back → 15_Add_Card
→ 16 Next → 17_PIN

17_PIN

Goal: Authorize the new card with the account PIN.

MUST INCLUDE

• Actions: back (Icon_Back) · delete (Icon_Delete)
• Code: 6 digits · 4 entered and masked, 2 empty
• Copy: “PIN” · “Enter your Account PIN”
• Number pad: 1–9, 0

LINKS

→ back → 16_Confirm_Card
→ code complete → 18_Card_Added

18_Card_Added

Goal: Confirm the card was added.

MUST INCLUDE

• Actions: Done
• Copy: “Success!” · “Your bank account has been successfully added. Now you can use your bank account.”
• Mark: Icon_Checklist

LINKS

→ Done → 19_Payment_Updated

Navigation structure

• Start: 01_Onboarding → 02_Register → 04_Home. 02 and 03 link to each other; 03_Sign_In → 04_Home.
• Discover: 04_Home → 05_Search → 08_Hotel_Detail, or 04_Home → 08_Hotel_Detail directly. 08 → 09_Room_Tour and back.
• Booking: 08_Hotel_Detail → 10_Booking_Detail. From 10: Check → 11_Personal_Data · Set a date → 12_Dates · Set → 13_Room_Quantity · Change → 14_Payment. Each returns to 10 with back.
• Add a card: 14_Payment → 15_Add_Card → 16_Confirm_Card → 17_PIN → 18_Card_Added → 19_Payment_Updated → 10_Booking_Detail.
• Notifications: 04_Home → 06_Notifications; Pay on 10 also opens 06 with the payment result. 07_Notifications_Empty is a separate scenario with the same back link.
• Main navigation on 04 only — five tabs in this order: Home (Icon_Home) · Explore (Icon_Explore) · History (Icon_History) · Inbox (Icon_Inbox) · Profile (Icon_Profile). Home is the current tab; the other four are entry only. How it looks is yours.
• Pushed screens with back: 05–17 and 19. They have no main navigation.
• There is no Explore, History, Inbox, Profile, forgot-password, route or hotel-list screen — do not add frames beyond the 19.

Fixed data & copy

Use these values verbatim. Prices are in US dollars; dates are written DD/MM/YYYY.

Guest

Finn Miller · avatar = Avatar_Neutral
Address: Oklahoma City 311, Oklahoma, USA
ID number: 15987615791
Email: fi*****@example.com · Phone number: 0824-****-7890
Home location: Jakarta, Indonesia

Hotels

Around you: Panama’s Hotel (Photo_Panama_Hotel, favorite) · Casablanca Resort (Photo_Casablanca_Resort) · Autumn Hotel (Photo_Autumn_Hotel)
Virtual tour 360°: Emerald Hotel (Photo_Emerald_Hotel) · Francisco Hotel (Photo_Francisco_Hotel) · Summer Resort (Photo_Summer_Resort)
Every hotel: Jakarta, Indonesia

Places you can visit

Senayan City (Photo_Senayan_City)
Central Park (Photo_Central_Park)
Plaza Senayan (Photo_Plaza_Senayan)

Emerald Hotel

$140/night · Jakarta, Indonesia · Family Room
Room facilities: 2 Bedrooms · 1 Bathroom · 1 Living room
Public facilities: Wi-Fi · Pool · Food Court · Park
Description: “Family Room with facilities of 2 Bedrooms, 1 Bathroom, and 1 Living room is perfect for those of you who bring family for vacation. With a fairly affordable price per night, your vacation doesn’t feel heavy in terms of accommodation costs. The hotel’s location is very strategic with shopping centers and city parks that you can visit as one of your vacation agendas with your beloved family.”

Reservation

Emerald Hotel · Jakarta · Family Room · 2 Adults · 0 Kids
Check-in 25/12/2021 · Check-out 27/12/2021 · 2 Nights
2 nights × $140 = Sub total $280 · Tax 10% ($28) · Total $308
Payment: Mastercard · Reservation No. 0123456789

Notifications (newest first)

“Your payment succeeded” · “Your payment for hotel booking No. Reservation 0123456789 was successful $308” · Today, 08:54 AM · unread
“Your payment failed” · “Your payment for hotel booking failed” · Yesterday, 04:58 PM

Cards

Mastercard (existing): Finn Miller · 4342 **** **** 7322 · Exp 09/22 · balance $5,600
BCA (new): Finn Miller · Bank code 020 · Bank Central Asia · Card number 1546 / 8954 / 7854 / 5796 · Account Number 1579864645
BCA on the card: 1546 **** **** 5796 · Exp 08/25 · balance $4,560

What is fixed · what is yours

Fixed (given)

• Frame list and exact names
• Must-include content per frame (what, not how)
• Navigation structure and links
• All data and copy
• Brand primary color + Raleway
• Media: photos, map, illustration, logos, icons, neutral avatar
• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, semantic and supporting colors
• Type scale, spacing, radii, elevation
• All states: selected, unread, favorite, unavailable, checked, filled, masked
• Headers, main navigation, selection controls and all business components
• Payment card artwork, calendar and 360° viewer styling

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse
7. State design (current tab, favorite hotel, unread notification, empty notifications, check-in / stay / check-out days, unavailable minus, selected payment method, partly entered PIN, checked “Remember me”)

Deliverable: the link to your own Figma file containing the 19 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Booker

Fixed: the brand primary color and the typeface below — they carry the Booker identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (success, error, selected, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#2194FF

The Booker brand color. Where and how much to use it is your decision.

Typeface

Raleway

Aa Bb Cc 0123456789  $140  25/12/2021

Use Raleway for all UI text (Medium / SemiBold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only.
