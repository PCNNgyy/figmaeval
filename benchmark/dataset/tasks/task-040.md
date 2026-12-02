# Placoo Rental

Task `task-040` · Phone · 14 required screens

[Read-only Figma starter](https://www.figma.com/design/QIzfhHceo3GQ6mQHWMWYlr)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Placoo — find and rent a place to live

Design a mobile app for finding a home to rent or buy: sign in, browse and search properties on a list and a map, filter, read a property’s details, book it, chat with hosts and keep saved places. iPhone, 375 × 812, light mode. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 14 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand color and the typeface in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell. Design all other states, the headers, the tab bar, the bottom sheets and every business component as reusable components in your file.
5. Use the photos, the map image, the avatars, the third-party logos and the icons from 04 · Media.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Onboarding

Goal: Welcome a new user and send them to log in or sign up.

MUST INCLUDE

• Body “Are you ready to uproot and start over in a new area? Placoo will help you on your journey!”
• Collage of 7 house photos (Photo_Onboarding_1 … 7)
• Heading “New Place, New Home!”
• Status bar and home indicator (from 02 · Components)
• “Log in” (Button)
• “Sign up”

LINKS

Log in → 02_Log_In
Sign up → 03_Sign_Up

02_Log_In

Goal: Log in with an existing account.

MUST INCLUDE

• Back (Icon_Arrow_Left)
• Body “Log in to your Placoo account to explore your dream place to live across the whole world!”
• Heading “Welcome Back!”
• Password field (Icon_Key) with placeholder “Insert your password here”
• Status bar and home indicator (from 02 · Components)
• Username field (Icon_User) filled with “lucy.bond@example.com”
• “Forgot password?”
• “Log in” (Button)
• “or” divider
• “Sign in with Apple” (Logo_Apple)
• “Sign in with Google” (Logo_Google)

LINKS

Back → 01_Onboarding
Log in → 04_Home
Sign in with Apple / Google → 04_Home

03_Sign_Up

Goal: Create a new account.

MUST INCLUDE

• Back (Icon_Arrow_Left)
• Body “Create your Placoo account to explore your dream place to live across the whole world!”
• Heading “Let’s explore together!”
• Password field (Icon_Key) with placeholder “Insert your password here”
• Phone number field with country picker (Icon_Flag_Indonesia, Icon_Chevron_Down) and placeholder “Enter your phone number”
• Status bar and home indicator (from 02 · Components)
• Username field (Icon_User) filled with “lucy.bond@example.com”
• “Create account” (Button)
• “or” divider
• “Sign in with Apple” (Logo_Apple)
• “Sign in with Google” (Logo_Google)

LINKS

Back → 01_Onboarding
Create account → 04_Home

04_Home

Goal: See properties near you and top-rated places, get trip ideas and tips.

MUST INCLUDE

• Host banner: “Want to host your own place?” · “Earn passive income by renting or selling your properties!” · “Become a host” · Photo_Host_Banner
• Location: “Find your place in” · “Surabaya, Indonesia” (Icon_Location, Icon_Chevron_Down)
• Near your location: “Near your location” · “243 properties in Surabaya” · “See all” · 2 property cards, horizontally scrollable (see DATA · Home)
• Search field “Search address, city, location” (Icon_Search) with filter (Icon_Filter)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Nav_Home) · Explore (Icon_Nav_Explore) · Chat (Icon_Nav_Chat) · Saved (Icon_Heart) · Profile (Icon_Nav_Profile) · current: Home
• Top rated: “Top rated in Surabaya” · “See all” · 2 property cards, horizontally scrollable (see DATA · Home)
• Travel tips: “Travel tips for you!” · 2 article cards with photo, date, title, excerpt, “Read more” and save (Icon_Heart) (see DATA · Articles) · “Read more articles”
• Trips: “Find out your next trip!” · “See all” · 2 destination cards (see DATA · Destinations)
• “What do you need?” · options “I need to rent” / “I need to buy” · current: I need to rent

LINKS

Search field or filter → 07_Filter
Bromo cabin card → 06_Property_Details
Tabs → 05_Explore / 11_Chat / 13_Saved / 14_Profile

05_Explore

Goal: Browse destinations, living styles and experiences.

MUST INCLUDE

• Experiences: “Want to discover other experiences?” · 2 cards “Learn other culture” (Photo_Learn_Culture) · “Online events” (Photo_Online_Events)
• Living style: “Exploring about your living style?” · 2 cards “Outdoor living” (Photo_Outdoor_Living) · “Japanese housing” (Photo_Japanese_Housing)
• Search field “Search address, city, location” (Icon_Search) with filter (Icon_Filter)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Nav_Home) · Explore (Icon_Nav_Explore) · Chat (Icon_Nav_Chat) · Saved (Icon_Heart) · Profile (Icon_Nav_Profile) · current: Explore
• Trips: “Find out your next trip!” · “See all” · 2 destination cards (see DATA · Destinations)

LINKS

Search field or filter → 07_Filter
Tabs → 04_Home / 11_Chat / 13_Saved / 14_Profile

06_Property_Details

Goal: Decide whether to rent the Bromo cabin.

MUST INCLUDE

• Back (Icon_Arrow_Left) · share (Icon_Share)
• Booking bar: “$1,290 / month” · “Payment estimation” · “Rent” (Button)
• Gallery: Photo_Bromo_Cabin with play (Icon_Play) and counter “1 / 11”
• Home facilities: “Home facilities” · “See all facilities” · Air conditioner (Icon_Air_Conditioner) · Kitchen (Icon_Kitchen) · Free parking (Icon_Parking) · Free WiFi (Icon_Wifi)
• Map: Image_Map with location pin (Icon_Location), facility pins (Icon_Pin_Minimarket, Icon_Pin_Hospital, Icon_Pin_Canteen, Icon_Pin_Train) and expand (Icon_Maximize)
• Nearest public facilities: “Nearest public facilities” · Minimarket 200m (Icon_Minimarket) · Hospital 130m (Icon_Hospital) · Public canteen 400m (Icon_Canteen) · Train station 500m (Icon_Train)
• Neighborhood: “About location’s neighborhood” · 3 paragraphs (see DATA · Property)
• Owner: Avatar_Owner · “Louis Varga” · “Property owner” · message (Icon_Message) · call
• Status bar and home indicator (from 02 · Components)
• Summary: “Entire Bromo mountain view Cabin in Surabaya” · save (Icon_Heart) · “4.8 (73 reviews)” (Icon_Star) · “Malang, Probolinggo” (Icon_Location) · “2 room” (Icon_Bed) · “673 m²” (Icon_Area)
• Testimonials: “Testimonials” · 2 reviews with avatar, name, 5 stars and text ending in “Read more” (see DATA · Testimonials)
• “Average living cost” · “$500 / month”
• “Watch 360°” (Icon_Video)

LINKS

Back → 04_Home
Rent → 10_Rent_Booking

07_Filter

Goal: Narrow the search before showing results.

MUST INCLUDE

• Back (Icon_Arrow_Left)
• Search field “Jakarta, Indonesia” (Icon_Search) with filter (Icon_Filter)
• Status bar and home indicator (from 02 · Components)
• “How long do you want to stay?” · “11 Nov - 5 Dec” (Icon_Calendar)
• “How many guests coming?” · Adults 1 · Children 0 · Infants 0 · each with minus / plus
• “I need to rent” / “I need to buy” · current: I need to rent
• “Price range” · “$1,200 - $3,000+ / month” · price distribution chart with a two-handle range slider · price units Any · Monthly · Annually · Per night · current: Monthly
• “Property facilities” · “See more” · Any · WiFi · Self check-in · Kitchen · Free parking · Air conditioner · Security · current: WiFi and Air conditioner
• “Property type” · Any · House · Studio · Cabin · current: House
• “Reset all” (Icon_Reset)
• “Rooms and beds” · Bedrooms 1 · Bathrooms 0 · Beds 0 · each with minus (Icon_Minus_Circle) / plus (Icon_Plus_Circle)
• “Show results” (Button)

LINKS

Back → 04_Home
Show results → 08_Search_Results

08_Search_Results

Goal: Compare results on a map and in a list.

MUST INCLUDE

• Back (Icon_Arrow_Left)
• Map: Image_Map with 10 price pins (see DATA · Map pins), none selected
• Results sheet: “Showing 72 results” · “Sort” (Icon_Sort) · 3 property cards (see DATA · Search results) · “Show more results”
• Search field “Jakarta, Indonesia” (Icon_Search) with filter (Icon_Filter)
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 07_Filter
Filter → 07_Filter
Price pin “$1,290” → 09_Search_Pin_Selected

09_Search_Pin_Selected

Goal: Preview the property behind a selected map pin.

MUST INCLUDE

• Back (Icon_Arrow_Left)
• Collapsed results sheet “See more 72 results”
• Map: Image_Map with 11 price pins (see DATA · Map pins) · current: “$1,290”
• Preview card: Photo_Puri_Orchard · “4.8 (73)” (Icon_Star) · “Entire rental unit, Puri Orchard Apartment” · “$1,290 / month” · save (Icon_Heart)
• Search field “Jakarta, Indonesia” (Icon_Search) with filter (Icon_Filter)
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 08_Search_Results
See more 72 results → 08_Search_Results

10_Rent_Booking

Goal: Review the booking and choose how to pay.

MUST INCLUDE

• Back (Icon_Arrow_Left) · “Rent booking” · help (Icon_Help)
• Input details: “Your input details” · “Edit” · Date “11 Nov - 5 Dec” · Guests count “3 guests”
• Pay with: “Pay with” · Debit card “Accepting Visa, Mastercard, etc” (Icon_Card) · Google Pay (Logo_Google) · Apple Pay (Logo_Apple) · PayPal (Logo_PayPal) · each with add (Icon_Add_Circle)
• Price details: “Price details” · “More info” · Staying duration (24 days) $2,360 · Service fee $200 · Total price $2,560
• Property: Photo_Bromo_Cabin · “4.8 (73)” (Icon_Star) · “Entire Bromo mountain view Cabin in Surabaya” · “Malang, Probolinggo” · “$1,290 / month”
• Status bar and home indicator (from 02 · Components)
• “Place booking request” (Button)
• “Read other policies” (Icon_Policies, Icon_Chevron_Down), collapsed

LINKS

Back → 06_Property_Details

11_Chat

Goal: See conversations with hosts.

MUST INCLUDE

• 5 conversation rows with avatar, name, last message, time and status (see DATA · Conversations) · Kari Rasmussen has 2 unread messages
• Search field “Search messages” (Icon_Search)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Nav_Home) · Explore (Icon_Nav_Explore) · Chat (Icon_Nav_Chat) · Saved (Icon_Heart) · Profile (Icon_Nav_Profile) · current: Chat

LINKS

Kari Rasmussen row → 12_Chat_Room
Tabs → 04_Home / 05_Explore / 13_Saved / 14_Profile

12_Chat_Room

Goal: Talk to a host.

MUST INCLUDE

• 4 messages with time and read receipts on sent messages (see DATA · Chat room)
• Back (Icon_Arrow_Left) · Avatar_Kari · “Kari Rasmussen” · menu (Icon_Menu)
• Composer: attach (Icon_Add_Circle) · “Type something” (Icon_Message)
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 11_Chat

13_Saved

Goal: Return to saved places.

MUST INCLUDE

• 4 saved property cards, each with saved state (Icon_Heart_Filled) (see DATA · Saved)
• Search field “Search saved properties” (Icon_Search)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Nav_Home) · Explore (Icon_Nav_Explore) · Chat (Icon_Nav_Chat) · Saved (Icon_Heart) · Profile (Icon_Nav_Profile) · current: Saved

LINKS

Bromo cabin card → 06_Property_Details
Tabs → 04_Home / 05_Explore / 11_Chat / 14_Profile

14_Profile

Goal: Reach account settings.

MUST INCLUDE

• Avatar_Lucy · “Lucy Bond” · “lucy.bond@example.com”
• Menu rows with chevrons: Personal details (Icon_User) · Settings (Icon_Settings) · Payment details (Icon_Card) · FAQ (Icon_Help)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Nav_Home) · Explore (Icon_Nav_Explore) · Chat (Icon_Nav_Chat) · Saved (Icon_Heart) · Profile (Icon_Nav_Profile) · current: Profile
• “Switch to hosting” (Icon_Toggle)

LINKS

Tabs → 04_Home / 05_Explore / 11_Chat / 13_Saved

Navigation structure

• Start: 01_Onboarding → 02_Log_In or 03_Sign_Up → 04_Home.
• Tab bar on 04, 05, 11, 13, 14 — order: Home · Explore · Chat · Saved · Profile.
• Search flow: 04_Home (search / filter) → 07_Filter → 08_Search_Results → 09_Search_Pin_Selected.
• Booking flow: 04_Home or 13_Saved (Bromo cabin) → 06_Property_Details → Rent → 10_Rent_Booking.
• Chat: 11_Chat → 12_Chat_Room.
• Entry only (no frame): location picker, See all, Read more / Read more articles, Become a host, destination / living-style / experience cards, other property cards, share, save, Watch 360°, gallery, owner message / call, See all facilities, map expand, Payment estimation, Forgot password, Sort, Show more results, Edit, More info, payment rows, Read other policies, Place booking request, Reset all, other conversation rows, Profile menu rows, Switch to hosting.

Fixed data & copy

Use these values verbatim.

Home · property cards

Near your location
1 · Photo_Bromo_Cabin · 4.8 (73) · Entire Bromo mountain view Cabin in Surabaya · Malang, Probolinggo · 2 room · 673 m² · $1,290 / month
2 · Photo_Modern_House · 4.5 (98) · Entire Classic-modern House in Surabaya · Ahmad Yani, Yonocolo · 3 room · 475 m² · $785 / month
Top rated in Surabaya
1 · Photo_Private_Villa · 4.9 (104) · Entire private villa in Surabaya City · Harapan Raya, Surabaya · 2 room · 488 m² · $400 / month
2 · Photo_White_Apartment · 4.8 (73) · Modern white and sleek apartment in Surabaya · Malang, Probolinggo · 2 room · 673 m² · $800 / month

Destinations

Bali, Indonesia · 345 rented props · Photo_Bali
Yogyakarta, Indonesia · 290 rented props · Photo_Yogyakarta

Articles

1 · Photo_Tip_Ecosystem · Wednesday, November 10, 2021 · Learn more about Surabaya’s Ecosystem in 2022 · “Surabaya as the second largest city in Indonesia has very high dynamics of land…”
2 · Photo_Tip_City · Thursday, November 11, 2021 · 8 things you need to know to live in Surabaya, Indonesia! · “Surabaya as the second largest city in Indonesia has very high dynamics of land…”

Property · neighborhood

This cabin comes with Smart Home System and beautiful viking style. You can see sunrise in the morning with City View from full Glass Window.

This unit is surrounded by business district of West Surabaya that offers you the city life as well as wide range of culinary.

This cabin is equipped with Washing Machine, Electric Stove, Microwave, Refrigerator, Cutlery.

Testimonials

1 · Avatar_Noah · Sans Jose · 5 stars · “My wife and I had a dream of downsizing from our house in Malang into a small condo closer to where we work and play in Surabaya. Louis and his skilled team helped make that dream a reality. The sale went smoothly, and we just closed on an ideal new place we’re excited to call home…” Read more
2 · Avatar_Anita · Anita Cruz · 5 stars · “My wife & I have moved 6 times in the last 25 years. Obviously, we’ve dealt with many realtors both on the buying and selling side. I have to say that Louis is by far the BEST realtor we’ve ever worked with, his professionalism, personality, attention to detail, responsiveness and…” Read more

Map pins

08: $2,500 · $2,430 · $2,700 · $1,435 · $1,850 · $1,550 · $1,290 · $1,250 · $1,765 · $1,350
09: the same ten plus $3,200 · selected: $1,290

Search results (in order)

1 · Photo_Bromo_Cabin · 4.8 (73) · Entire Bromo mountain view Cabin in Jakarta · Malang, Jakarta · 2 room · 673 m² · $526 / month
2 · Photo_Private_Villa · 4.9 (104) · Entire private villa in Jakarta City · Harapan Raya, Jakarta · 2 room · 488 m² · $400 / month
3 · Photo_Puri_Orchard · 4.8 (73) · Entire rental unit, Puri Orchard Apartment · Kebon Sirih, Jakarta · 2 room · 874 m² · $1,290 / month

Conversations (in order)

Avatar_Kari · Kari Rasmussen · “Thanks for contacting me!” · 14:30 · 2 unread
Avatar_Anita · Anita Cruz · “Your payment was accepted.” · Yesterday
Avatar_Noah · Noah Pierre · “It was great experience!” · 11/10/2021
Mia Tan (initials, no photo) · “How much does it cost?” · 11/10/2021 · read (double check)
Avatar_Owner · Louis Varga · “Sure, man!” · 11/10/2021 · delivered (single check)

Chat room (Kari Rasmussen)

Sent 14:22 · “Hi! May I know about your property’s neighborhood?” · read
Received 14:24 · “Sure, man! You can check it from the description section of the property.”
Sent 14:28 · “I see, thanks for informing!” · read
Received 14:30 · “Thanks for contacting me!”

Saved (in order)

1 · Photo_Bromo_Cabin · 4.8 (73) · Entire Bromo mountain view Cabin in Surabaya · Malang, Probolinggo · $1,290 / month
2 · Photo_Private_Villa · 4.9 (104) · Entire private villa in Jakarta City · Harapan Raya, Jakarta · $400 / month
3 · Photo_Puri_Orchard · 4.8 (73) · Entire rental unit, Puri Orchard Apartment · Kebon Sirih, Jakarta · $1,290 / month
4 · Photo_Outdoor_Living · 4.8 (73) · Entire green medieval house in Bandung · Bukit Barisan, Bandung · $1,290 / month

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy
• Brand color #684DEC and Inter
• Media: photos, map, avatars, third-party logos, icons
• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, star rating, map pins (default / selected), chat bubbles, unread badge, chips and segments (default / selected), error / disabled
• Type scale, spacing, radii, elevation
• All states: selected segment and chips, current tab, selected pin, saved, focused field, unread / read
• Headers, tab bar, bottom sheets, property / destination / article cards, host banner, facility rows, range slider and chart, steppers, payment rows, chat rows and bubbles, profile rows
• How the map and its pins, the collage and the gallery are composed

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any original.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse

Deliverable: the link to your own Figma file containing the 14 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Placoo

Fixed: the brand color and the typeface below. Everything else is yours to define and apply consistently: neutrals and grays, text colors, backgrounds and surfaces, rating star color, map price-pin and selected-pin colors, chat bubble colors, unread badge, selected chip / segment / tab states, error / disabled, type scale, spacing, radii and elevation.

Brand color

Brand primary · violet

#684DEC

The app’s signature accent (the source also runs it as a light-to-dark violet gradient, #917AFD → #6246EA). Where and how much to use it is your decision.

Typeface

Aa Bb Cc 0123456789  $1,290 / month

Use Inter for all UI text (the source used SF Pro Display, which is not available in Figma web — Inter replaces it). Sizes, weights and line heights are yours to define as a consistent type scale.

Canvas: 375 × 812 (iPhone X/11 Pro). Light mode. Long screens may scroll vertically — frame height is free.
