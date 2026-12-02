# Restaurant Booking

Task `task-072` · Phone · 4 required screens

[Read-only Figma starter](https://www.figma.com/design/F42IaJgVfoNVXblYqyILyl)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Restaurant Booking — discover & book

Design the Restaurant Booking mobile app: a home feed of what is new nearby, a browsable restaurant list, a map of places around you, and one restaurant in full with its hours, services and sibling locations.

Canvas 375 × 812 (iPhone), light mode only. 02_Explore, 03_Map and 04_Details scroll — build each as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 4 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, open / closed, warning, error, promo gradients), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar and every business component as reusable components in your file.

5. Use the photos and icons from 04 · Media. There is no brand mark — set the wordmark in the task typeface.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Home

Goal: Open the app on the home feed.

MUST INCLUDE

• Header: menu (Icon_Menu) · the current location “Agrabad 435, Chittagong” with a pin (Icon_Location) · the user avatar Avatar_User

• Search: a search field (Icon_Search)

• Promo: a horizontal carousel of slides — each with a badge, a headline, a supporting line, an “Order” action and a food photo — plus 3 page dots

• Shortcut: a partial slide peeking at the right edge (the row scrolls)

• Today: heading “Today New Avarible” · subtitle “Best of the today food list update” · action “See All”

• Dish cards: a horizontal row of 3 cards, each with a dish photo, a title and a restaurant line with a pin

• Booking: heading “Booking Restaurant” · subtitle “Check your city Near by Restaurant” · action “See All”

• Restaurant row: one card with a thumbnail, a name, an address line with a pin and a “Book” button

• Main navigation: current tab Home

LINKS

→ “See All” under Today → 02_Explore

→ “Book” → 04_Details

→ a restaurant row → 04_Details

→ tabs → 01 / 02 / 03

02_Explore

Goal: Browse the full list of restaurants nearby.

MUST INCLUDE

• Header: menu (Icon_Menu) · “Agrabad 435, Chittagong” · Avatar_User

• Search: a search field (Icon_Search)

• Today: heading “Today New Avarible” · subtitle · action “See All”

• Dish cards: the same horizontal row of 3 cards as 01

• Restaurants: heading “Explore Restaurant” · subtitle “Check your city Near by Restaurant” · action “See All”

• Restaurant list: 3 full-width rows, each with thumbnail, name, address line with a pin and a “Book” button

• Main navigation: current tab Explore

LINKS

→ “Book” → 04_Details

→ a restaurant row → 04_Details

→ tabs → 01 / 02 / 03

03_Map

Goal: See the restaurants around the current location.

MUST INCLUDE

• Search: a search field (Icon_Search) on a floating pill · back (Icon_Arrow_Left) · Avatar_User

• Map: the map background (Photo_Map) with one large area circle and restaurant pins inside it

• Map control: a floating Map_Tile card bottom left

• Main navigation: current tab Explore, with the Map entry marked current

LINKS

→ back → 02_Explore

→ tabs → 01 / 02 / 03

04_Details

Goal: Read one restaurant and book it.

MUST INCLUDE

• Header: a brand-filled bar with back (Icon_Arrow_Left) and the title “Details Restaurant”

• Restaurant: name “Tava Restaurant” · address “kazi Deiry, Taiger Pass,Chittagong” with a pin (Icon_Location)

• Hero: Photo_Detail_Hero

• Status: an open indicator and “Open today” · hours “10:00 AM - 12:00 PM” · action “Visit the Restaurant” with a link icon

• Siblings: heading “List other restaurant” · subtitle “check the menu at this restaurant” · action “See All”

• Sibling rows: 3 rows, each with a thumbnail, a name, an address line with a pin and a “Check” button

• Primary action: “Booking” fixed at the bottom

LINKS

→ back → 01_Home

→ “Booking” → 01_Home

→ a “Check” row → 04_Details

Navigation structure

• Entry: 01_Home.

• Main navigation on 01, 02 and 03 — three tabs in this order: Home (Icon_Tab_Home) → 01 · Explore (Icon_Tab_Book) → 02 · Profile (Icon_Tab_Profile), which has no frame. The current tab must match the frame; 03 keeps Explore current.

• 04 is a pushed screen with a back control and no tab bar.

• The flow is 01 → 02 → 03 and 01 / 02 → 04.

• There is no profile, checkout map or booking-form screen: do not add frames beyond the 4.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Restaurant Booking. It has no logo image — set the wordmark in the task typeface.

Status bar time on every frame: 9:41

Location on 01 and 02: “Agrabad 435, Chittagong”. Currency: USD.

Home (01)

Promo slide: “Flash Offer” · “We are here with the best deserts in town” · action “Order”

Second slide peeking: headline beginning “Ne…” — write your own complete line for it.

Today: “Today New Avarible” · “Best of the today food list update” · “See All”

Dish 1: “Chicken Biryani” · “Ambrosia Hotel & Restaurant”

Dish 2: “Sauce Tonkatsu” · “Handi Restaurant, Chittagong”

Dish 3: “Chicken Biryani” · “Ambrosia Hotel & Restaurant”

Booking: “Booking Restaurant” · “Check your city Near by Restaurant”

Restaurant: “Hotel Zaman Restaurant” · “kazi Deiry, Taiger Pass Chittagong” · “Book”

The kit spells it “Avarible” — keep that spelling.

Explore (02)

Today: “Today New Avarible” · “Best of the today food list update” · “See All”

Dish cards: “Chicken Biryani” / “Ambrosia Hotel & Restaurant” · “Sauce Tonkatsu” / “Handi Restaurant, Chittagong” · “Chicken Biryani” / “Ambrosia Hotel & Restaurant”

Explore: “Explore Restaurant” · “Check your city Near by Restaurant” · “See All”

Row 1: “Ambrosia Hotel & Restaurant” · “kazi Deiry, Taiger Pass Chittagong”

Row 2: “Tava Restaurant” · “Zakir Hossain Rd, Chittagong”

Row 3: “Haaktkola” · “6 Surson Road, Chittagong”

Every row action: “Book”

Map (03)

Search placeholder: “Search”

The map shows one highlighted area circle with restaurant pins and a floating info card.

Details (04)

Title bar: “Details Restaurant”

Restaurant: “Tava Restaurant”

Address: “kazi Deiry, Taiger Pass,Chittagong”

Status: “Open today” · “10:00 AM - 12:00 PM”

Action: “Visit the Restaurant”

Siblings: “List other restaurant” · “check the menu at this restaurant” · “See All”

Sibling 1: “Ambrosia Hotel” · “kazi Deiry, Taiger Pass Chittagong”

Sibling 2: “Tava Restaurant” · “Zakir Hossain Rd, Chittagong”

Sibling 3: “Haaktkola” · “6 Surson Road, Chittagong”

Every sibling action: “Check”

Primary action: “Booking”

Media in 04 · Media

Photo_Promo_Bg · Photo_Burger_Promo · Photo_Dish_1 to Photo_Dish_4

Photo_Thumb_1 to Photo_Thumb_8 · Photo_Detail_Hero · Photo_Map · Avatar_User

The photos are the kit’s own. Which photo sits on which card is your decision — reuse and crop them.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Inter

• Media: the photos, the map image, the avatar, the icons

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, open / closed, warning, error, promo gradients

• Type scale, spacing, radii, elevation

• All states: selected tab, promo page position, open vs closed, hovered or pressed row

• Headers, tab bar and every business component (restaurant card, dish card, promo slide, info row, sibling row)

• The map pin treatment and the area highlight

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long scrolling frames

5. Visual quality & consistency of your own system

6. Component reuse (one restaurant row across 01, 02 and 04; one dish card row across 01 and 02)

7. State design (selected tab, carousel position, open status)

Deliverable: the link to your own Figma file containing the 4 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Restaurant Booking

Fixed: the brand primary color and the typeface below — they carry the identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (open / closed green, warning, error, promo gradients), type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#32B768

The brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  4.5  $25

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only. 02_Explore scrolls past the frame height — build it as one tall frame.
