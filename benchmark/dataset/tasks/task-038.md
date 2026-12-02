# Nikle

Task `task-038` · Phone · 18 required screens

[Read-only Figma starter](https://www.figma.com/design/R1R8jGy3CW0tlyPlWc4PIG)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Nike App — member onboarding and shopping

Design the Nike App on iPhone: a welcome screen, email sign-in and member sign-up, a dark personalisation onboarding (products, shoe size, interests, notifications), then the light shopping experience — Home, Discover, Shop, product lists, a product page, stores and a Playlist story. 375 × 812. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 18 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand color and the typeface in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell. Design all other states, the headers, the tab bar and every business component as reusable components in your file.
5. Use the Swoosh logos, photos, product photos, option avatars and icons from 04 · Media.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original app.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Welcome

Goal: Welcome a visitor and offer to join or sign in.

MUST INCLUDE

• Actions: “Join Us” · “Sign In”
• Brand: Logo_Swoosh_White
• Full-bleed photo: Photo_Welcome
• Heading “Nike App” · body “Bringing Nike Members the best products, inspiration and stories in sport.”
• Status bar and home indicator (from 02 · Components)

LINKS

Join Us → 02_Email_Sign_In
Sign In → 02_Email_Sign_In

02_Email_Sign_In

Goal: Enter an email to join or sign in — invalid email shown.

MUST INCLUDE

• Brand: Logo_Swoosh_Black
• Country “United States” · “Change”
• Email field: label “Email” · value “john.miller@” · error “Invalid email address”
• Heading “Enter your email to join us or sign in.”
• Sign-in sheet header: “Cancel” · “accounts.nike.com”
• Status bar and home indicator (from 02 · Components)

LINKS

Cancel → 01_Welcome
Valid email submitted → 03_Create_Member

03_Create_Member

Goal: Finish creating a Nike Member account.

MUST INCLUDE

• Brand: Logo_Swoosh_Black
• Code field “Code” · value “35450910” · resend (Icon_Refresh)
• Date field “Date of Birth” (Icon_Calendar), empty · helper “Get a Nike Member Reward on your birthday.”
• Heading “Now let’s make you a Nike Member.” · “We’ve sent a code to john.miller@example.com” · “Edit”
• Name fields: “First name” John · “Surname” Miller
• Password checklist, both met (Icon_Check): “Minimum of 8 characters” · “Uppercase, lowercase letters and one number”
• Password field “Password” · masked 8 characters · show (Icon_Eye)
• Sign-in sheet header: “Cancel” · “accounts.nike.com”
• Status bar and home indicator (from 02 · Components)

LINKS

Cancel → 01_Welcome
Edit → 02_Email_Sign_In
Form completed → 04_Personalize_Intro

04_Personalize_Intro

Goal: Explain the personalisation questions (dark).

MUST INCLUDE

• Action “Get Started”
• Heading “To personalize your experience and connect you to sport, we’ve got a few questions for you.”
• Onboarding progress bar
• Photo collage: Photo_Personalize_01 – Photo_Personalize_09
• Status bar and home indicator (from 02 · Components)

LINKS

Get Started → 05_Products_You_Use

05_Products_You_Use

Goal: Pick which product ranges are used (dark).

MUST INCLUDE

• Heading “First up, which products do you use the most?”
• Onboarding progress bar
• Options with photo and radio (Icon_Radio), none selected: Mens (Avatar_Mens) · Womens (Avatar_Womens)
• Status bar and home indicator (from 02 · Components)
• Subheading “Any others?” · options Boys (Avatar_Boys) · Girls (Avatar_Girls)

LINKS

Any option → 06_Shoe_Size

06_Shoe_Size

Goal: Choose a shoe size (dark).

MUST INCLUDE

• Action “Next”
• Heading “What’s your shoe size?”
• Onboarding progress bar
• Size grid of 26 sizes (see Fixed data) · selected: 11
• Status bar and home indicator (from 02 · Components)

LINKS

Next → 07_Interests

07_Interests

Goal: Choose sport interests (dark).

MUST INCLUDE

• Action “Next”
• Interest options with photo and radio (Icon_Radio), none selected: Air Max · Baseball · Big & Tall · Cross-Training · Dance · Lacrosse · Maternity · N7 · Nike Sportswear (Interest_ images)
• Onboarding progress bar
• Status bar and home indicator (from 02 · Components)

LINKS

Next → 08_Notifications

08_Notifications

Goal: Ask for notifications (dark).

MUST INCLUDE

• Action “Next”
• Message “Stay in the know with notifications about First Access to products, invites to experiences, personalized offers, and order updates.”
• Onboarding progress bar
• Status bar and home indicator (from 02 · Components)

LINKS

Next → 09_Welcome_To_App

09_Welcome_To_App

Goal: Welcome the new member into the app.

MUST INCLUDE

• Back (Icon_Back)
• Heading “Welcome to the Nike App”
• Photo collage: Photo_Welcome_Collage_01 – Photo_Welcome_Collage_05
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Shop (Icon_Search) · Favorites (Icon_Favorites) · Bag (Icon_Bag) · Profile (Icon_Profile)

LINKS

Back → 08_Notifications
Home → 10_Home
Shop → 12_Shop

10_Home

Goal: Show the latest arrivals.

MUST INCLUDE

• Heading “What’s new” · subheading “The latest arrivals from Nike”
• Product carousel: card Air Jordan XXXVI · US$185 (Product_Air_Jordan_XXXVI) · next card partly visible (Product_Revolution_5)
• Status bar and home indicator (from 02 · Components)
• Story image: Photo_Home_Story
• Tab bar: Home (Icon_Home) · Shop (Icon_Search) · Favorites (Icon_Favorites) · Bag (Icon_Bag) · Profile (Icon_Profile) · current: Home

LINKS

Photo_Home_Story → 18_Playlist_Story
Shop → 12_Shop

11_Discover

Goal: Feature today’s editorial story.

MUST INCLUDE

• Heading “Discover” · date “Tuesday, 3 May”
• Hero: Photo_Discover_Jordan_Flight_Essentials (headline and “Shop Now” are part of the image)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Shop (Icon_Search) · Favorites (Icon_Favorites) · Bag (Icon_Bag) · Profile (Icon_Profile) · current: Home

LINKS

Hero → 14_Jordan_Flight_Essentials
Shop → 12_Shop

12_Shop

Goal: Browse the shop by gender.

MUST INCLUDE

• Banners: New & Featured (Photo_Shop_New_Featured) · Shoes (Photo_Shop_Shoes)
• Gender tabs: Men · Women · Kids · current: Men
• Header: “Shop” · search (Icon_Search)
• Section “Must-Haves, Best Sellers & More” · tiles Best Sellers (Photo_Shop_Best_Sellers) · Featured in Nike Air (Photo_Shop_Featured_Nike_Air)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Shop (Icon_Search) · Favorites (Icon_Favorites) · Bag (Icon_Bag) · Profile (Icon_Profile) · current: Shop

LINKS

Best Sellers → 13_Best_Sellers
Featured in Nike Air → 15_Product_Detail
Shoes → 16_Style_Matching
Home → 10_Home

13_Best_Sellers

Goal: List best-selling products.

MUST INCLUDE

• 4 product cards with photo, status, name, type, price and favorite (Icon_Favorites) — see Fixed data “Best Sellers”
• Category tabs: Base Layer · Socks · Accessories & Equipment
• Header: back (Icon_Back) · “Best Sellers” · filter (Icon_Filter) · search (Icon_Search)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Shop (Icon_Search) · Favorites (Icon_Favorites) · Bag (Icon_Bag) · Profile (Icon_Profile) · current: Shop

LINKS

Back → 12_Shop

14_Jordan_Flight_Essentials

Goal: List the Jordan Flight Essentials collection.

MUST INCLUDE

• 3 product cards with photo, name, type, colours, price and favorite (Icon_Favorites) — see Fixed data “Jordan Flight Essentials”
• Category tabs: All · Tops & T-Shirts · Hoodies & Pullovers · current: All
• Header: back (Icon_Back) · “Jordan Flight Essentials” · filter (Icon_Filter) · search (Icon_Search)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Shop (Icon_Search) · Favorites (Icon_Favorites) · Bag (Icon_Bag) · Profile (Icon_Profile) · current: Home

LINKS

Back → 11_Discover

15_Product_Detail

Goal: Show a product’s gallery and colours.

MUST INCLUDE

• Colour thumbnails: Black (Product_AF1_Black) · White (Product_AF1_White) · selected: Black
• Header: back (Icon_Back) · “Nike Air Force 1 ’07” · search (Icon_Search)
• Main image Product_AF1_Black · gallery progress indicator
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Shop (Icon_Search) · Favorites (Icon_Favorites) · Bag (Icon_Bag) · Profile (Icon_Profile) · current: Shop

LINKS

Back → 12_Shop

16_Style_Matching

Goal: List matching shoes with availability.

MUST INCLUDE

• 4 product cards with photo, status, name, type, price and favorite (Icon_Favorites) — see Fixed data “Style Matching”
• Header: back (Icon_Back) · “Style Matching” · search (Icon_Search)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Shop (Icon_Search) · Favorites (Icon_Favorites) · Bag (Icon_Bag) · Profile (Icon_Profile) · current: Shop

LINKS

Back → 12_Shop

17_Stores

Goal: Find a nearby Nike store.

MUST INCLUDE

• Entry “Store Locator” (Icon_Location)
• Header: “Shop” · search (Icon_Search)
• Section “Nearby Stores” · “Find a Store”
• Status bar and home indicator (from 02 · Components)
• Store card: Photo_Store_Flatiron · “Nike By Flatiron” · “1.4mi”
• Tab bar: Home (Icon_Home) · Shop (Icon_Search) · Favorites (Icon_Favorites) · Bag (Icon_Bag) · Profile (Icon_Profile) · current: Shop

LINKS

Shop → 12_Shop
Home → 10_Home

18_Playlist_Story

Goal: Read a Nike Playlist story for kids.

MUST INCLUDE

• Actions: share (Icon_Share) · comment (Icon_Comment)
• Back (Icon_Back)
• Body copy (see Fixed data “Playlist story”)
• Heading “Soyeon’s Dance Challenge 😎”
• Image Photo_Playlist_Story · action “Explore”
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Shop (Icon_Search) · Favorites (Icon_Favorites) · Bag (Icon_Bag) · Profile (Icon_Profile) · current: Home

LINKS

Back → 10_Home

Navigation structure

• Entry & sign-up: 01_Welcome → 02_Email_Sign_In → 03_Create_Member (Cancel on 02/03 returns to 01).
• Onboarding (dark, with progress bar): 04 → 05 → 06 → 07 → 08 → 09_Welcome_To_App.
• Tab bar on 09–18 — order: Home · Shop · Favorites · Bag · Profile. Home tab: 10_Home and 11_Discover are two views of the Home tab (wire 10 ↔ 11 with an entry of your choice). Shop tab: 12_Shop; 17_Stores is the lower part of the Shop tab (reached by scrolling 12).
• Shopping: 12 → 13 Best Sellers / 15 Product Detail / 16 Style Matching; 11 hero → 14 Jordan Flight Essentials; 10 story image → 18 Playlist Story.
• Entry only (no frame): Join Us vs Sign In difference, Change country, resend code, show password, date picker, search, filter, category and gender tabs other than current, favorites, product cards, Store Locator, Find a Store, store card, share, comment, Explore, Favorites / Bag / Profile tabs.

Fixed data & copy

Use these values verbatim.

Member

John Miller · john.miller@example.com · country United States · verification code 35450910 · invalid entry on 02: “john.miller@”

Onboarding options

Products: Mens · Womens · Boys · Girls
Shoe sizes (US): 4 · 4.5 · 5 · 5.5 · 6 · 6.5 · 7 · 7.5 · 8 · 8.5 · 9 · 9.5 · 10 · 10.5 · 11 · 11.5 · 12 · 12.5 · 13 · 13.5 · 14 · 14.5 · 15 · 16 · 17 · 18 (selected 11)
Interests: Air Max · Baseball · Big & Tall · Cross-Training · Dance · Lacrosse · Maternity · N7 · Nike Sportswear

Best Sellers (13)

Bestseller · Nike Therma · Men’s Pullover Training Hoodie · US$33.97 (Product_Therma_Hoodie)
Bestseller · Nike Sportswear Club Fleece · Men’s Pants · US$33.97 (Product_Sportswear_Club_Pants)
Bestseller · Nike Sportswear Club Fleece · Men’s Pullover Hoodie · 3 Colours · US$85 (Product_Sportswear_Club_Hoodie)
Bestseller · Nike Dri-FIT Miler · 3 Colours · US$85 (Product_Dri_FIT_Miler)

Jordan Flight Essentials (14)

Jordan Essentials · Men’s Fleece Pullover Hoodie · 5 Colours · US$60 (Product_Jordan_Essentials_Hoodie)
Jordan Essentials · Men’s Fleece Pullover · 6 Colours · US$60 (Product_Jordan_Essentials_Pullover)
Jordan Essentials Statement · Men’s Fleece Hoodie · 3 Colours · US$85 (Product_Jordan_Statement_Hoodie)

Style Matching (16)

Bestseller · Nike Flex Experience Run 10 · Women’s Road Running Shoes · US$65
Unavailable · Nike Downshifter 11 · Men’s Road Running Shoes (Extra Wide) · US$54.97
Bestseller · Nike Legend Essential 2 · Men’s Training Shoes · US$60
Unavailable · Nike Air Max Bella TR 4 · Women’s Training Shoes · US$85
(photos: Product_Flex_Experience_Run_10 · Product_Downshifter_11 · Product_Legend_Essential_2 · Product_Air_Max_Bella_TR_4)

Home, product & store

Home: Air Jordan XXXVI · US$185
Product page: Nike Air Force 1 ’07 · colours Black, White
Store: Nike By Flatiron · 1.4mi
Discover date: Tuesday, 3 May

Playlist story (18)

Soyeon’s Dance Challenge 😎
“Hip hop dancer Soyeon Jang shows us an epic dance challenge in the latest Playlist episode. Soyeon dances three parts of the routine — first fast, then slow. Then she combines all the moves for an awesome dance party with her buddy, Disco Dancer. Kids will get inspired to dance along and make up a dance routine of their own.”

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy
• Brand color #000000; Inter
• Media: Swoosh logos, photos, product photos, option avatars, icons
• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, dark onboarding backgrounds, image overlays, status labels (Bestseller / Unavailable), success / error, disabled
• Type scale, spacing, radii, elevation
• All states: error and filled fields, selected option / size / colour, current tab / category, met checklist items
• Sign-in sheet header, progress bar, option rows, size grid, collages, product cards, tiles and banners, tabs, gallery and thumbnails, store card, story layout, tab bar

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

Foundations · Nike App

Fixed: the brand color and the typeface below (the Nike Swoosh is in 04 · Media). Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and dark onboarding backgrounds, image overlays, status label colors (Bestseller / Unavailable), success and error colors, selected / disabled states, type scale, spacing, radii and elevation.

Brand color

Brand primary · Nike black

#000000

The Nike App signature (primary actions, headlines, current tab, selected size). Where and how much to use it is your decision.

Typefaces

Inter Semi Bold — Bringing Nike Members the best products. US$185

Inter Medium / Regular — Men’s Road Running Shoes · 0123456789

Use Inter (Regular / Medium / Semi Bold) for all text — as the source does. Sizes, weights and line heights are yours to define as a consistent type scale.

Canvas: 375 × 812 (iPhone X/11 Pro). Onboarding screens are dark, the shopping screens light — as the brief lists. Long screens may scroll vertically — frame height is free.
