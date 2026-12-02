# Hawkeye Travel

Task `task-033` · Phone · 18 required screens

[Read-only Figma starter](https://www.figma.com/design/5AvAPdk8B79vTcOxJ5zx2E)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Hawkeye — plan a private trip

Design a travel-planning app: splash and three onboarding screens, sign-in and sign-up, a destination home, a place page, a map, booking a plan (dates, itinerary, hotel and flights), the trip home and itinerary, travel partners, social links and the profile. iPhone, 402 × 874, light mode. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 18 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand color and the typefaces in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell. Design all other states, the headers, the tab bar and every business component as reusable components in your file.
5. Use the logo, the illustrations, the photos, the avatars, the weather / activity / flag marks, the social marks and the icons from 04 · Media.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Splash

Goal: Show the brand while the app opens.

MUST INCLUDE

• Brand: Logo_Hawkeye_Owl on a full-screen brand background
• Status bar and home indicator (from 02 · Components)

LINKS

Auto → 02_Onboarding_1

02_Onboarding_1

Goal: Introduce private trip planning.

MUST INCLUDE

• Heading “Make your own private travel plan” · body “Formulate your strategy to receive wonderful gift packs”
• Illustration_Onboarding_1
• Round next button (Icon_Arrow_Next)
• Sponsor line “Nordic Vacation Sponsor” (Weather_Bolt)
• Status bar and home indicator (from 02 · Components)

LINKS

Next → 03_Onboarding_2

03_Onboarding_2

Goal: Introduce high-end travel.

MUST INCLUDE

• Heading “Customize your high-end travel” · body “Countless high-end entertainment facilities”
• Illustration_Onboarding_2
• Round next button (Icon_Arrow_Next)
• Sponsor line “Nordic Vacation Sponsor” (Weather_Bolt)
• Status bar and home indicator (from 02 · Components)

LINKS

Next → 04_Onboarding_3

04_Onboarding_3

Goal: Introduce leisure projects.

MUST INCLUDE

• Heading “High-end leisure projects to choose from” · body “The world’s first-class modern leisure and entertainment method”
• Illustration_Onboarding_3
• Round next button (Icon_Arrow_Next)
• Sponsor line “Nordic Vacation Sponsor” (Weather_Bolt)
• Status bar and home indicator (from 02 · Components)

LINKS

Next → 06_Sign_Up

05_Sign_In

Goal: Sign in with email or a provider.

MUST INCLUDE

• Back (Icon_Back)
• Button “Continue”
• Divider “Or continue with”
• Field “Enter e-mail address” (Icon_Mail)
• Heading “Sign in”
• Provider buttons: “Continue with Apple” (Icon_Apple) · “Continue with Facebook” (Icon_Facebook)
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 06_Sign_Up
Continue → 07_Home

06_Sign_Up

Goal: Create a free account.

MUST INCLUDE

• Back (Icon_Back)
• Button “Continue”
• Checkbox “I have read the Terms of Service” (“Terms of Service” as link)
• Fields with labels: “E-mail” — “Enter e-mail address” (Icon_Mail) · “Password” — “Create a password” (Icon_Lock) · “Repeat password” — “Repeat password” (Icon_Lock)
• Heading “Sign up free”
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 05_Sign_In
Continue → 07_Home

07_Home

Goal: Find the next trip.

MUST INCLUDE

• Header “Find your next trip” · “Nordic scenery”
• Search field “Search...” (Icon_Search) · filter button (Icon_Filter)
• Section “Popular categories”: Western Strait · 16 locations (Photo_Western_Strait) · Beach House · 22 locations (Photo_Beach_House) · Mountain range · 36 locations (Photo_Mountain_Range)
• Section “Popular locations”: Switzerland · from $699 · 4.9 (Icon_Star) (Photo_Switzerland) · Ilulissat Icefjord · from $726 (Photo_Ilulissat_Icefjord)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Tab_Home) · Wallet (Icon_Tab_Wallet) · Guide (Icon_Tab_Guide) · Chart (Icon_Tab_Chart) · current: Home

LINKS

Search → 09_Map
Mountain range → 08_Nordic_Cottage
Guide → 15_Itinerary_Form
Chart → 16_Partners

08_Nordic_Cottage

Goal: Get inspired by a place.

MUST INCLUDE

• Actions: “Enter the plan” · “View other”
• Back (Icon_Back)
• Description “Blue Lagoon Drive from Reykjavík, the capital of Iceland, to the southeast for about an hour, you can reach Blue Lagoon, the famous …” (truncated preview)
• Full-screen photo Photo_Nordic_Cottage
• Rating 5 stars (Icon_Star) · 4.79 · (78 reviews) · “See reviews”
• Status bar and home indicator (from 02 · Components)
• Title “Nordic Cottage” (Andika)

LINKS

Back → 07_Home
Enter the plan → 10_Cottage_Info
View other → 09_Map

09_Map

Goal: Find a place on the map.

MUST INCLUDE

• Back (Icon_Back) · search field “Search...” (Icon_Search) · filter (Icon_Filter)
• Map area (map placeholder) with place pins (Icon_Map_Pin)
• Next card partly visible (Photo_Map_Card_2)
• Place card: Photo_Sunset_Evening_Avenue · “Sunset evening avenue” · 4 stars · “from $299 / night” · favorite button
• Section “Location targeting”
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 07_Home
Place card → 10_Cottage_Info

10_Cottage_Info

Goal: See details and pricing before planning.

MUST INCLUDE

• Back (Icon_Back)
• Button “Plan trip”
• Header photo Photo_Nordic_Cottage · title “Nordic Cottage” (Andika)
• Rating 5 stars (Icon_Star) · 4.79 · (78 reviews) · “See reviews”
• Section “About” · “Blue Lagoon Drive from Reykjavík, the capital of Iceland, to the southeast for about an hour, you can reach Blue Lagoon, the famous …” (truncated preview)
• Section “Pricing”: Flights · from $199 (Icon_Flight) · Hotels · from $199/ night (Icon_Hotel)
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 08_Nordic_Cottage
Plan trip → 11_New_Plan

11_New_Plan

Goal: Pick travel dates.

MUST INCLUDE

• Banner Photo_New_Plan_Banner · “Nordic Cottage”
• Button “Next step”
• Calendar March (Mon–Sun, the 1st on a Wednesday) · selected range 21–26
• Header: back (Icon_Back) · “New Plan”
• Section “Journey”: field “Query journey” (Icon_User) · send button (Icon_Send)
• Status bar and home indicator (from 02 · Components)
• Toggle “Send to your email” · on
• “Select dates” · month switcher “March” (Icon_Chevrons)

LINKS

Back → 10_Cottage_Info
Next step → 12_Add_Itinerary

12_Add_Itinerary

Goal: Plan each day’s activities.

MUST INCLUDE

• 4 activity rows with time (Icon_Clock), name and icon: 5:30 Wake up (Activity_Wake_Up) · 7:30 City tour (Activity_City_Tour) · 8:30 Sailing project (Activity_Sailing) · 9:30 Skydiving (Activity_Skydiving)
• Action “Add activity” (disabled)
• Button “Next step”
• Day tabs: Day 1 March 21 · Day 2 March 22 · Day 3 March 23 · current: Day 1
• Header: back (Icon_Back) · “Add itinerary”
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 11_New_Plan
Next step → 13_Travel_Plan

13_Travel_Plan

Goal: Review hotel, flights and cost.

MUST INCLUDE

• Button “Determine the plan”
• Header: back (Icon_Back) · “Travel plan”
• Section “Cost”: Hotel (5 nights) $886 · Flights $726 · Total $1612
• Section “Flights”: CHN (Flag_China) · 21.03 6:00 AM · First Class (Icon_Seat) → (Icon_Arrow_Flight) UK (Flag_UK) · 21.03 6:00 PM · First Class
• Section “Hotel”: Photo_Hotel_Nordic_Cottage · “Nordic Cottage” · 5 stars
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 12_Add_Itinerary
Determine the plan → 14_Trip_Home

14_Trip_Home

Goal: See today’s trip at a glance.

MUST INCLUDE

• Greeting “Good morning” · “Hello, Alan Love” · Avatar_Alan_Love
• Section “Maldives Island”: trip card Photo_Nordic_Cottage · “Beach Reef” (Icon_Location) · companions Avatar_Companion_1–3 · button “Maldives”
• Section “Schedule”: timeline 12:30 Maldives · Save the Turtles (Weather_Moon_Cloud) · 14:30 Golden beach · Surfing on the sea (Weather_Storm) · 17:30 Coconut grove · BBQ party by the sea (Weather_Moon_Wind)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Tab_Home) · Wallet (Icon_Tab_Wallet) · Guide (Icon_Tab_Guide) · Chart (Icon_Tab_Chart) · current: Home

LINKS

Schedule → 15_Itinerary_Form
Chart → 16_Partners

15_Itinerary_Form

Goal: Read the itinerary day by day.

MUST INCLUDE

• Button “View specific itinerary”
• Chips: Island · Beach · Resort · current: Island
• Day tabs: Day 1 July 14 · Day 2 July 15 · Day 3 July 16 · current: Day 2
• Header: back (Icon_Back) · “Itinerary Form” · scan (Icon_Scan)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Tab_Home) · Wallet (Icon_Tab_Wallet) · Guide (Icon_Tab_Guide) · Chart (Icon_Tab_Chart) · current: Guide
• Timeline with weather: 12:30 Maldives · Save the Turtles (Weather_Moon_Cloud) · 14:30 Golden beach · Surfing on the sea (Weather_Storm) · 17:30 Coconut grove · BBQ party by the sea (Weather_Moon_Wind) · 21:30 Maldives Islands · Sea blowing (Weather_Sun_Rain)

LINKS

Back → 14_Trip_Home
Home → 07_Home
Chart → 16_Partners

16_Partners

Goal: See travel partners.

MUST INCLUDE

• 5 partner rows with photo, name and role (see Fixed data “Partners”); first row with button “Edit profile”, others with arrow
• Action “Log out” (Icon_Logout)
• Heading “Your partner”
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Tab_Home) · Wallet (Icon_Tab_Wallet) · Guide (Icon_Tab_Guide) · Chart (Icon_Tab_Chart) · current: Chart

LINKS

Edit profile → 18_Profile
Home → 07_Home
Guide → 15_Itinerary_Form

17_Social_Links

Goal: Connect social channels.

MUST INCLUDE

• 4 cards with mark, name and note: Facebook · Limited time paid promotion (Social_Facebook) · Twitter · Limited time paid promotion (Social_Twitter) · Instagram · Promote your blog for free (Social_Instagram) · Pinterest · Promote your blog for free (Social_Pinterest)
• Back (Icon_Back)
• Footer “Add to see if your social links are correct”
• Heading “Your social links” (Icon_People) · body “Here you can post your travel blog and promote your travel videos”
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 18_Profile

18_Profile

Goal: Edit account settings.

MUST INCLUDE

• Back (Icon_Back)
• Button “Save Settings”
• Field “Authenticate” · Travel blogger (Icon_Badge)
• Field “E-mail address” · alan.love@example.com (Icon_Mail)
• Field “Password” · masked (Icon_Lock) · button “Change”
• Heading “Alan Love” · Avatar_Alan_Love
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 16_Partners
Authenticate → 17_Social_Links
Save Settings → 16_Partners

Navigation structure

• Entry: 01_Splash → 02 → 03 → 04 → 06_Sign_Up ⇄ 05_Sign_In → 07_Home.
• Tab bar on 07, 14, 15, 16 — order: Home · Wallet · Guide · Chart. Wire Home → 07, Guide → 15, Chart → 16 where listed.
• Planning: 07 → 08_Nordic_Cottage / 09_Map → 10_Cottage_Info → Plan trip → 11_New_Plan → 12_Add_Itinerary → 13_Travel_Plan → 14_Trip_Home → 15_Itinerary_Form.
• Account: 16 Edit profile → 18_Profile → Authenticate → 17_Social_Links.
• Entry only (no frame): providers, Terms of Service, filter, other locations and categories, See reviews, pins, favorite, month switcher, query send, Add activity, other day tabs and chips, scan, Wallet tab, partner rows, Log out, Change password, social cards.

Fixed data & copy

Use these values verbatim.

Traveller

Alan Love · alan.love@example.com · Travel blogger (Avatar_Alan_Love)

Destinations (07)

Popular locations: Switzerland · from $699 · 4.9 — Ilulissat Icefjord · from $726
Popular categories: Western Strait · 16 locations — Beach House · 22 locations — Mountain range · 36 locations

Place & pricing (08–10)

Nordic Cottage · 4.79 (78 reviews) · Flights from $199 · Hotels from $199/ night
Map card: Sunset evening avenue · 4 stars · from $299 / night

Plan (11–13)

Dates: 21–26 March
Day 1 (March 21): 5:30 Wake up · 7:30 City tour · 8:30 Sailing project · 9:30 Skydiving
Flights: CHN 21.03 6:00 AM → UK 21.03 6:00 PM · First Class
Hotel (5 nights) $886 · Flights $726 · Total $1612

Trip itinerary (14–15)

Maldives Island · Beach Reef · Day 2 July 15
12:30 Maldives — Save the Turtles
14:30 Golden beach — Surfing on the sea
17:30 Coconut grove — BBQ party by the sea
21:30 Maldives Islands — Sea blowing

Partners (16)

Alan Love · Travel Blogger (Avatar_Alan_Love)
Charlotte · Chief Travel Experiencer (Avatar_Charlotte)
Evangeline · Chief Travel Experiencer (Avatar_Evangeline)
Geraldine · Private tour guide (Avatar_Geraldine)
Prudence · Travel video creator (Avatar_Prudence)

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy
• Brand color #0373F3; Poppins + Andika for place titles
• Media: logo, illustrations, photos, avatars, weather / activity / flag marks, social marks, icons
• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, splash gradient, photo overlays, light-blue tints, rating, disabled
• Type scale, spacing, radii, elevation
• All states: current tab / chip / day, selected date range, toggle on, checkbox, disabled action
• Next button, provider buttons, search + filter, location and category cards, rating row, map pins and place card, trip card, timeline with weather, day tabs, pricing rows, calendar, activity rows, hotel and flight cards, cost summary, partner rows, social cards, profile fields, tab bar, map placeholder

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any original.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse

Deliverable: the link to your own Figma file containing the 18 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Hawkeye

Fixed: the brand color, the typefaces below and the Hawkeye owl logo (in 04 · Media). Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and cards, the splash gradient, photo overlays, the light-blue tint used for illustrations and selected ranges, star / rating color, toggle on, disabled states, type scale, spacing, radii and elevation.

Brand color

Brand primary · Hawkeye blue

#0373F3

Primary actions, current tab, selected dates and chips, timeline dots, links. Where and how much to use it is your decision.

Typefaces

Poppins SemiBold — Make your own private travel plan · $1612

Poppins Regular — Formulate your strategy · 0123456789

Andika — Nordic Cottage

Use Poppins (Regular / Medium / SemiBold) for all UI text — as the source does — and Andika for the large place-name titles over photos (“Nordic Cottage”). Sizes, weights and line heights are yours to define as a consistent type scale.

Canvas: 402 × 874 (iPhone 16 Pro). Light mode. Long screens may scroll vertically — frame height is free.
