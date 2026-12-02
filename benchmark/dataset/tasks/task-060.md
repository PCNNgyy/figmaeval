# Room Finder

Task `task-060` · Phone · 12 required screens

[Read-only Figma starter](https://www.figma.com/design/ikMigR7USjoOfwy0LpETM8/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Room Finder — property rental app

Design the complete Room Finder mobile app: a rental marketplace where Umet Ale signs in, searches for a room around Lalitpur, reads a listing in full, books it, and keeps track of notifications and his account.
Canvas 375 × 812, light mode only. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 12 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links. A card that names several frames lists what they share and how each one differs.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, semantic colors (available, booked, rating, disabled)), plus type scale, spacing, radii and elevation, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the main navigation, selection controls and every business component as reusable components in your file.
5. Use the property photos, location photos, the map, the sign-in marks and icons from 04 · Media; names in parentheses are component names on that page. People have no photos: use Avatar_Neutral for the account holder and the property owner.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit. “Entry only” means the control is shown but not linked.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Splash

Goal: Recognize the app while it loads.

MUST INCLUDE

• Brand: “Room Finder” · “Ultimate Property Finder”

LINKS

→ after loading → 02_Sign_In

02_Sign_In · 04_Sign_In_Error

Goal: Sign in, and see the error when the password is wrong.

MUST INCLUDE

• Actions: Log In · Reset Password · “New Member? Sign up Here” · Continue with Facebook (Logo_Facebook) · Continue with Google (Logo_Google)
• Brand: “Room Finder” · “Ultimate property finder”
• Copy: “Sign In to Continue” · “Sign In with”
• Error: 04 only — “Password didn’t Match!”
• Fields: “Email Address” umetale@example.com · “Password” masked

LINKS

→ Log In (02) → 05_Home
→ wrong password → 04_Sign_In_Error
→ Sign up Here → 03_Sign_Up
→ Reset Password, Facebook, Google: entry only

03_Sign_Up

Goal: Create an account.

MUST INCLUDE

• Actions: Create Account · “Have an account? Sign In Here” · Continue with Facebook (Logo_Facebook) · Continue with Google (Logo_Google)
• Brand: “Room Finder” · “Ultimate property finder”
• Copy: “Create an Account” · “Sign Up with”
• Fields: “Full Name” Umet Ale · “Email Address” umetale@example.com · “Password” masked · “Confirm Password” masked

LINKS

→ Create Account → 02_Sign_In
→ Sign In Here → 02_Sign_In
→ Facebook, Google: entry only

05_Home

Goal: Find a property from the home screen.

MUST INCLUDE

• Actions: Search Now · Advanced Search
• Copy: “Room Finder” · “Find a property anywhere.”
• Main navigation: current tab Home
• Properties: “Recently Added Properties” · “1040 Results” · the 3 listings in Fixed data, each with photo, title, location, price, distance, rating and availability
• Search: “Enter an address, neighbourhood or city”

LINKS

→ Advanced Search → 06_Advanced_Search
→ Search Now → 07_Search_Results
→ 1 Big Hall at Lalitpur → 09_Property_Detail
→ tabs → 05 / 07 / 12 / 11 / —

06_Advanced_Search

Goal: Narrow the search down.

MUST INCLUDE

• Copy: “Room Finder” · “Advanced Search” · “Locations”
• Fields: “Enter an address or city” · “Enter price range” · “Resident Type” (Icon_Menu, Icon_Chevron_Down)
• Locations: Lalitpur “10 Found” (Photo_Location_1) · Koteshwor “8 Found” (Photo_Location_2) · a third location (Photo_Location_3)
• Main navigation: current tab Search
• Search: Search Now

LINKS

→ Search Now → 07_Search_Results
→ Lalitpur → 08_Location
→ tabs

07_Search_Results

Goal: Read the matching properties.

MUST INCLUDE

• Actions: back (Icon_Back) · help (Icon_Help)
• Copy: “Search Details” · “Showing Results” · “94 Results”
• Main navigation: current tab Search
• Query: “Lalitpur, Kathmandu” (Icon_Search_Small)
• Results: 1 Big Hall at Lalitpur (available) and A Flat at Rent (booked), each with photo, location, price, applicants and views, distance and status

LINKS

→ back → 05_Home
→ 1 Big Hall at Lalitpur → 09_Property_Detail
→ tabs

08_Location

Goal: Browse one area on the map.

MUST INCLUDE

• Actions: back (Icon_Back)
• Areas: Imadol “Available (4)” · Patan “Available (4)” · Satdobato “Not Available” · Balkumari “Available (5)” · Gwarko “Available (1)”
• Copy: “Lalitpur”
• Listings: the 3 area listings in Fixed data, each with photo, price, title, location, distance and status
• Map: Map_Lalitpur
• Views: “All Available (14)” and “Booked”, with All Available current

LINKS

→ back → 06_Advanced_Search
→ a listing → 09_Property_Detail

09_Property_Detail

Goal: Read the whole listing and book it.

MUST INCLUDE

• Actions: back (Icon_Back) · View on Google Maps · Book Now
• Description: “Description” and the text in Fixed data
• Facilities: “Facilities” · 1 Big Hall · Shared Toilet · Bikes and Car Parking · 24/7 Water facility (Icon_Check)
• Photo: Photo_Property_Hero
• Property: “1 Big Hall at Lalitpur” · rating 3.5 · Rs. 8000 / per month · Mahalaxmi, Lalitpur · 1.2 km from Gwarko (Icon_Location) · Available · “Property Owned By: Alok” · “0 Applied | 19 Views”

LINKS

→ back → 07_Search_Results
→ Book Now → 10_Notifications
→ View on Google Maps: entry only

10_Notifications

Goal: Catch up on alerts.

MUST INCLUDE

• Actions: Mark all read · Upgrade
• Copy: “Notifications” · “hold and swipe down to refresh” (Icon_Swipe)
• Main navigation: current tab Settings
• Notifications: “Today” with the 2 notices in Fixed data and “Yesterday” with 4 more (Icon_Notification)
• Promo: “Get ready to get Featured?” · “Go for Premium Service” · Upgrade

LINKS

→ tabs
→ Mark all read, Upgrade, a notification: entry only

11_Account

Goal: See the account and saved properties.

MUST INCLUDE

• Account: Courtney Henry · “10 Applied | Kathmandu” · Avatar_Neutral
• Actions: Call Me (Icon_Call) · Message Me (Icon_Message)
• Contact: “Email” henry11@example.com · “Location” Kathmandu, Nepal · “Phone No” (+977) 9125331510
• Main navigation: current tab Account
• Properties: “Applied (4)” and “Liked”, with Applied current, listing the 3 area listings in Fixed data

LINKS

→ a listing → 09_Property_Detail
→ tabs
→ Call Me, Message Me, Liked: entry only

12_Settings

Goal: Reach the account settings.

MUST INCLUDE

• Account: Courtney Henry · “10 Applied | Kathmandu” · Avatar_Neutral
• Main navigation: current tab Settings
• Promo: “Get ready to get Featured?” · “Go for Premium Service” · Upgrade
• Settings: “Edit Profile” with “Edit all the basic profile information associated with your profile” (Icon_User) · Notifications (Icon_Notification) · Recent Viewed (Icon_Activity) · Get Help (Icon_Help) · About us (Icon_Document) · Sign Out (Icon_Logout)

LINKS

→ Notifications → 10_Notifications
→ tabs
→ other rows: entry only

Navigation structure

• Start: 01_Splash → 02_Sign_In → 05_Home. 02 ↔ 03_Sign_Up; a wrong password shows 04_Sign_In_Error.
• Search: 05_Home → 06_Advanced_Search → 07_Search_Results → 09_Property_Detail; 06_Advanced_Search → 08_Location → 09_Property_Detail.
• Booking: 09_Property_Detail → Book Now → 10_Notifications.
• Account: 12_Settings → 10_Notifications; 11_Account lists the properties the user applied for.
• Main navigation on 05, 06, 07, 10, 11 and 12 — five tabs in this order: Home (Icon_Home) · Search (Icon_Search) · Settings (Icon_Settings) · Account (Icon_Account) · Message (Icon_Message). The current tab must match the frame; Message is entry only. How it looks is yours.
• Pushed screens with back: 07, 08, 09. 01–04 have no main navigation.
• There is no message, help, about, recent-viewed or booking-confirmation screen — do not add frames beyond the 12.

Fixed data & copy

Use these values verbatim. Prices are in Nepalese rupees, written “Rs. 8000 / per month”.

Accounts

Sign-in user: Umet Ale · umetale@example.com · password masked
Account holder: Courtney Henry · “10 Applied | Kathmandu” · henry11@example.com · Kathmandu, Nepal · (+977) 9125331510 · Avatar_Neutral
Property owner: Alok

Recently added properties (05)

1 Big Hall at Lalitpur · Mahalaxmi, Lalitpur · Rs. 8000 / per month · 1.2 km from Gwarko · 3.5 · Available (Photo_Property_1)
A Flat at Ekantakuna · Ekantakuna, Lalitpur · Rs. 25000 / per month · 1.2 km from Gwarko · 4.0 · Booked (Photo_Property_2)
2BHK Flat · Mahalaxmi, Lalitpur · Rs. 8000 / per month · 1.2 km from Gwarko · 3.8 · Available (Photo_Property_3)
Header count: 1040 Results

1 Big Hall at Lalitpur (09)

Rs. 8000 / per month · Mahalaxmi, Lalitpur · 1.2 km from Gwarko · 3.5 · Available · Property Owned By: Alok · 0 Applied | 19 Views (Photo_Property_Hero)
Description: “1 big hall room for rent at Lalitpur, Kathmandu with bike parking and tap water. It offers 1 bedroom and 1 common bathroom for the whole flat. It is suitable for students only. The price is negotiable for students.”
Facilities: 1 Big Hall · Shared Toilet · Bikes and Car Parking · 24/7 Water facility

Search & areas

Search query: Lalitpur, Kathmandu · 94 Results
Results: 1 Big Hall at Lalitpur · 9 Applied | 19 Views · Available — A Flat at Rent · 9 Applied | 10 Views · Booked
Locations: Lalitpur 10 Found (Photo_Location_1) · Koteshwor 8 Found (Photo_Location_2) · a third location (Photo_Location_3)
Areas in Lalitpur: Imadol Available (4) · Patan Available (4) · Satdobato Not Available · Balkumari Available (5) · Gwarko Available (1) · All Available (14)

Area listings (08, 11)

2 Rooms Available · Rs 9000 · Mahalaxmi, Lalitpur · 1.2 km from Gwarko · 3.5 · Booked
1 Room Available · Rs 4000 · Mahalaxmi, Lalitpur · 1.2 km from Gwarko · 3.5 · Booked
A Flat at Rent · Rs 10,000 · Mahalaxmi, Lalitpur · 1.2 km from Gwarko · 3.5 · Booked

Notifications (10)

Today: “Welcome, don’t forget to complete your personal info.” · “There are 4 available properties you recently selected. Click here for more details.”
Yesterday: the same “4 available properties” notice, four times
Promo: “Get ready to get Featured?” · “Go for Premium Service” · Upgrade

What is fixed · what is yours

Fixed (given)

• Frame list and exact names
• Must-include content per frame (what, not how)
• Navigation structure and links
• All data and copy
• Brand primary color + Inter
• Media: property photos, location photos, map, sign-in marks, icons, neutral avatar
• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, semantic and supporting colors
• Type scale, spacing, radii, elevation
• All states: current tab, current view, available vs booked, error message, unread notification
• Headers, main navigation, selection controls and all business components
• Property-card, rating-badge and map-panel styling

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse
7. State design (current tab, current view, available vs booked listing, password error, area availability, unread notification)

Deliverable: the link to your own Figma file containing the 12 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Room Finder

Fixed: the brand primary color and the typeface below — they carry the Room Finder identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (available, booked, rating, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#7472E0

The Room Finder brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  Rs. 8000 / per month

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

The source kit is set in SF UI Display, which is an Apple system font and cannot be shared in Figma; use Inter as the substitute typeface.

Canvas: 375 × 812 (iPhone). Light mode only.
