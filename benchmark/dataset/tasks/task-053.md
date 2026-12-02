# MBooking

Task `task-053` · Phone · 13 required screens

[Read-only Figma starter](https://www.figma.com/design/U4ML7rfbm9uhCuvoLxIkEs/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

MBooking — movie ticket app

Design the complete MBooking mobile app: a cinema ticket app where Angelina signs up with a phone number, browses what is playing, picks a seat for Avengers: Infinity War at Vincom Ocean Park CGV, pays, and keeps the ticket in her account.
Canvas 430 × 932, dark mode only. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 13 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links. A card that names several frames lists what they share and how each one differs.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (the dark surfaces, neutrals, text, available / reserved / selected seats, success and error colors), plus type scale, spacing, radii and elevation, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the main navigation, selection controls and every business component as reusable components in your file.
5. Use the posters, photos, payment logos and icons from 04 · Media; names in parentheses are component names on that page. People have no photos: use Avatar_Neutral for the account holder, the director and the cast.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit. “Entry only” means the control is shown but not linked.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Sign_In_Sign_Up

Goal: Enter the app.

MUST INCLUDE

• Actions: Sign in · Sign up · language switch “English” (Icon_Translate)
• Brand: “MBooking hello!” · “Enjoy your favorite movies” (Photo_Sign_In)
• Legal: “By signing in or signing up, you agree to our Terms of Service and Privacy Policy”
• Progress: 3 welcome slides, the first one current

LINKS

→ Sign up → 02_Sign_Up
→ Sign in, language switch, legal links: entry only

02_Sign_Up

Goal: Register with a phone number.

MUST INCLUDE

• Actions: back (Icon_Back) · Continue · Facebook · Google
• Copy: “Sign up” · “Or continue with”
• Legal: same text as 01
• Phone: (704) 555-0127 (Icon_Phone)

LINKS

→ back → 01_Sign_In_Sign_Up
→ Continue → 03_Confirm_OTP
→ Facebook, Google: entry only

03_Confirm_OTP

Goal: Confirm the code sent by SMS.

MUST INCLUDE

• Actions: back (Icon_Back) · Continue
• Code: 6 digits, all entered — 7 8 4 3 9 0
• Copy: “Confirm OTP code” · “You just need to enter the OTP sent to the registered phone number (704) 555-0127.”
• Number pad: 1–9, 0, delete
• Timer: 00:59

LINKS

→ back → 02_Sign_Up
→ Continue → 04_Enter_Username

04_Enter_Username

Goal: Choose a display name.

MUST INCLUDE

• Actions: back (Icon_Back) · Done
• Copy: “Enter Username” · “Latin characters, no emoji/symbols”
• Number pad: the system keyboard
• Value: Angelina

LINKS

→ back → 03_Confirm_OTP
→ Done → 05_Home

05_Home

Goal: Find something to watch.

MUST INCLUDE

• Account: “Hi, Angelina 👋” · “Welcome back” · avatar (Avatar_Neutral) · notifications entry
• Coming soon: “Coming soon” · See all · the 3 upcoming films in Fixed data, each with poster, title, genre and release date
• Main navigation: current tab Home
• Movie news: “Movie news” · See all · the 2 articles in Fixed data, each with image and headline
• Now playing: “Now playing” · See all · Avengers: Infinity War (Poster_Avengers) with runtime, genre and rating
• Promo: “Promo & Discount” · See all · “30% OFF” · “Movie vouchers free” (Photo_Promo_Voucher)
• Search: “Search” (Icon_Search)
• Services: “Service” · See all · Retal · Imax · 4DX · Sweetbox, each with its photo

LINKS

→ Avengers: Infinity War → 07_Movie_Detail
→ tabs → 05 / 11 / 09 / 13
→ See all (Now playing) → 09_Movies_Now_Playing
→ See all (Coming soon) → 10_Movies_Coming_Soon
→ search, notifications, promo, services, news: entry only

06_Movie_Detail

Goal: Decide on a film and a cinema.

MUST INCLUDE

• Actions: back (Icon_Back) · Watch trailer (Icon_Play) · Review · See more · Continue
• Cinemas: the 3 in Fixed data, each with name, distance and address (Icon_Location) · Vincom Ocean Park CGV is selected
• Film: Avengers: Infinity War · 2h29m · 16.12.2022 (Icon_Duration, Icon_Calendar) · rating 4.8 (1.222)
• Meta: “Movie genre: Action, adventure, sci-fi” · “Censorship: 13+” · “Language: English”
• People: “Director” and “Actor” from Fixed data, each with Avatar_Neutral
• Storyline: “Storyline” and the text in Fixed data

LINKS

→ back → 05_Home
→ Continue → 07_Select_Seat
→ Watch trailer, Review, See more: entry only

07_Select_Seat

Goal: Pick seats, date and time.

MUST INCLUDE

• Actions: back (Icon_Back) · Buy ticket
• Copy: “Select seat”
• Date & time: “Select Date & Time” · Dec 07–13 with Dec 10 selected · 8:30 · 11:05 · 14:15 (selected) · 16:30 · 20:10
• Legend: Available · Reserved · Selected
• Screen: the screen edge above the seat map
• Seats: rows A–H and J, 14 seats per row · H7 and H8 selected · a few seats reserved
• Total: “Total” 210.000 VND

LINKS

→ back → 06_Movie_Detail
→ Buy ticket → 08_Payment

08_Payment

Goal: Pay for the booking.

MUST INCLUDE

• Actions: back (Icon_Back) · Apply · Continue
• Copy: “Payment”
• Countdown: “Complete your payment in” 15:00 (Icon_Clock)
• Discount: “discount code” field (Icon_Discount) · Apply
• Order: Avengers: Infinity War with poster, genre, Vincom Ocean Park CGV (Icon_Location), 10.12.2022 • 14:15 (Icon_Clock) · “Order ID” 78889377726 · “Seat” H7, H8
• Payment methods: Zalo Pay · MoMo · Shopee Pay (selected) · ATM Card · International payments “(Visa, Master, JCB, Amex)”, each with its logo
• Total: “Total” 189.000 VND

LINKS

→ back → 07_Select_Seat
→ Continue → 11_My_Tickets

09_Movies_Now_Playing · 10_Movies_Coming_Soon

Goal: Browse the catalogue.

MUST INCLUDE

• Actions: switch between “Now playing” and “Coming soon”
• Films 09: the 4 now-playing films in Fixed data, each with poster, title, rating, runtime and genre
• Films 10: the 4 upcoming films in Fixed data, each with poster, title, release date and genre
• Main navigation: current tab Movie

LINKS

→ 09 ↔ 10 through the switch
→ a film → 06_Movie_Detail
→ tabs

11_My_Tickets

Goal: See every booked ticket.

MUST INCLUDE

• Actions: a ticket opens its detail
• Copy: “My ticket”
• Main navigation: current tab Ticket
• Tickets: the 3 in Fixed data, each with poster, title, time and date, and cinema

LINKS

→ Avengers: Infinity War → 12_Ticket_Detail
→ tabs

12_Ticket_Detail

Goal: Show the ticket at the counter.

MUST INCLUDE

• Actions: back (Icon_Back)
• Barcode: a scannable code with “Order ID: 78889377726”
• Copy: “My ticket” · “Show this QR code to the ticket counter to receive your ticket” (Icon_Note)
• Ticket: Avengers: Infinity War with poster, “2 hours 29 minutes” (Icon_Duration), genre · 14h15’ · Section 4 · 10.12.2022 (Icon_Calendar) · Seat H7, H8 · 210.000 VND (Icon_Price) · Vincom Ocean Park with its address (Icon_Location)

LINKS

→ back → 11_My_Tickets

13_Profile

Goal: Manage the account.

MUST INCLUDE

• Account: Angelina · (704) 555-0127 (Icon_Call) · angelina@example.com (Icon_Mail) · avatar (Avatar_Neutral) · edit (Icon_Edit)
• Main navigation: current tab Profile
• Settings: My ticket (Icon_Ticket) · Payment history (Icon_History) · Change language (Icon_Translate) · Change password (Icon_Lock) · Face ID / Touch ID with a switch, on (Icon_Face_ID)

LINKS

→ My ticket → 11_My_Tickets
→ tabs
→ edit, payment history, change language, change password, switch: entry only

Navigation structure

• Start: 01_Sign_In_Sign_Up → 02_Sign_Up → 03_Confirm_OTP → 04_Enter_Username → 05_Home.
• Booking: 05_Home → 06_Movie_Detail → 07_Select_Seat → 08_Payment → 11_My_Tickets → 12_Ticket_Detail.
• Catalogue: 05_Home → 09_Movies_Now_Playing ↔ 10_Movies_Coming_Soon → 06_Movie_Detail.
• Main navigation on 05, 09, 10, 11 and 13 — four tabs in this order: Home · Ticket · Movie · Profile. The current tab must match the frame, and 09 and 10 are both the Movie tab. How it looks is yours.
• Pushed screens with back: 02, 03, 04, 06, 07, 08, 12. They have no main navigation.
• There is no notifications, trailer, review, payment-history or language screen — do not add frames beyond the 13.

Fixed data & copy

Use these values verbatim. Prices are in Vietnamese dong, written “210.000 VND”; dates are written DD.MM.YYYY.

Account

Angelina · avatar = Avatar_Neutral
Phone: (704) 555-0127 · Email: angelina@example.com
OTP: 6 digits, 7 8 4 3 9 0, timer 00:59

Avengers: Infinity War

2h29m · released 16.12.2022 · rating 4.8 (1.222) · Action, adventure, sci-fi · 13+ · English (Poster_Avengers)
Storyline: “As the Avengers and their allies have continued to protect the world from threats too large for any one hero to handle, a new danger has emerged from the cosmic shadows: Thanos….”
Director: Alan Reyes · Marco Reyes — Actor: Daniel Hart · Oscar Lindqvist · Elliot Pierce (all Avatar_Neutral)

Now playing

Avengers: Infinity War (Poster_Avengers) · 4.8 (1.222) · 2 hours 29 minutes · Action, Sci-fi
Shang Chi: Legend of the Ten Rings (Poster_Shang_Chi) · 4.0 (982) · 2 hours 5 minutes · Action, Sci-fi
Batman v Superman: Dawn of Justice (Poster_Batman_v_Superman) · 4.0 (982) · 2 hours 10 minutes · Action, Sci-fi
Guardians Of The Galaxy (Poster_Guardians) · 4.0 (901) · 2 hours 10 minutes · Action, Sci-fi

Coming soon

Avatar 2: The Way Of Water (Poster_Avatar_2) · 20.12.2022 · Adventure, Sci-fi
Ant Man Wasp: Quantumania (Poster_Ant_Man) · 25.12.2022 · Adventure, Sci-fi
Puss in Boots: The Last Wish (Poster_Puss_In_Boots) · 27.12.2022 · Comedy, animation, adventure
Shazam: Fury of the Gods (Poster_Shazam) · 17.03.2023 · Action, Sci-fi

Cinemas & services

Vincom Ocean Park CGV · 4.55 km · Da Ton, Gia Lam, Ha Noi (selected)
Aeon Mall CGV · 9.32 km · 27 Co Linh, Long Bien, Ha Noi
Lotte Cinema Long Bien · 14.3 km · 7-9 Nguyen Van Linh, Long Bien, Ha Noi
Services: Retal · Imax · 4DX · Sweetbox
Ticket address: 4th floor, Vincom Ocean Park, Da Ton, Gia Lam, Ha Noi

Booking

Seats H7, H8 · Section 4 · Wed 10.12.2022 · 14:15 · 210.000 VND
Payment: Order ID 78889377726 · Shopee Pay · total after discount 189.000 VND · countdown 15:00
Seat map: rows A–H and J, 14 seats each

Tickets & news

My tickets: Avengers: Infinity War · 14h15’ • 16.12.2022 — Batman v Superman: Dawn of Justice · 2h15m • 22.12.2022 — Guardians Of The Galaxy · 14h15’ • 29.12.2022 · all at Vincom Ocean Park CGV
Movie news: “When The Batman 2 Starts Filming Reportedly Revealed” (Photo_News_1) · “6 Epic Hulk Fights That Can Happen In The MCU’s Future” (Photo_News_2)
Promo: 30% OFF · “Movie vouchers free” (Photo_Promo_Voucher)

What is fixed · what is yours

Fixed (given)

• Frame list and exact names
• Must-include content per frame (what, not how)
• Navigation structure and links
• All data and copy
• Brand primary color + Inter
• Media: posters, photos, payment logos, icons, neutral avatar
• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: the dark surfaces, neutrals, text and semantic colors
• Type scale, spacing, radii, elevation
• All states: current tab, selected cinema, selected date and time, available / reserved / selected seats, selected payment method, switch on
• Headers, main navigation, selection controls and all business components
• Seat-map, poster-carousel and ticket-stub styling

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse
7. State design (current tab, selected cinema, selected date and time, available / reserved / selected seats, selected payment method, Face ID switch on)

Deliverable: the link to your own Figma file containing the 13 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · MBooking

Fixed: the brand primary color and the typeface below — they carry the MBooking identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (available, reserved, selected, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#FCC434

The MBooking brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  210.000 VND  14:15

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

The source kit is set in SF Pro, which is an Apple system font and cannot be shared in Figma; use Inter as the substitute typeface.

Canvas: 430 × 932 (iPhone 14 Pro Max). Dark mode only — the interface sits on a near-black surface.
