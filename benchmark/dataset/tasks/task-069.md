# Oloha Map Detail

Task `task-069` · Phone · 5 required screens

[Read-only Figma starter](https://www.figma.com/design/E1V5ONPkJTHDFyg1EpHIWu)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Oloha — travel guide, map detail

Design the Oloha discovery flow: a brand welcome, a destination feed browsed by category, a place on the map, and the place detail with its overview and its reviews. This is the map-and-place module of a larger travel-guide app.

Canvas 375 × 812 (iPhone), light mode only. 03_Destination, 04_Place_Detail and 05_Place_Review scroll past the frame height — build each as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 5 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, rating green, error, success, map accents), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar, the category chips, the tabs and every business component as reusable components in your file.

5. Use the photos, the map tile, the logo and the icons from 04 · Media. Every person in the photos is stock photography — reuse them as given.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Welcome

Goal: Open the app and choose how to sign in.

MUST INCLUDE

• Brand: Logo_Oloha · the wordmark “Oloha”

• Backdrop: the brand color fills the upper half

• Sheet: a white rounded panel with the sign-in options

• Copy: “Welcome to Oloha” · “Live life with no excuses, travel with no regret”

• Provider buttons, in order: “Sign in with Apple” (dark) · “Continue with Google” (red) · “Continue with Facebook” (blue)

• Guest: “Continue as guest”

• Divider: “Or” between two rules

• Actions: “Sign In” (accent) · “Sign Up” (dark)

LINKS

→ “Continue as guest” → 03_Destination

→ “Sign In” → 03_Destination

→ “Sign Up” → 03_Destination

02_Map

Goal: Find coffee places on the map.

MUST INCLUDE

• Search: a search field (Icon_Search) · back (Icon_Chevron_Left) · filter (Icon_Filter)

• Categories: a horizontal chip row — “Coffee” (selected, accent) · “Breakfast” · “Museum” · “Souvenir” — the row scrolls

• Map: the map background with 6 coffee pins (Icon_Coffee) and one brand pin (Icon_Map_Pin_Solid)

• Map control: a recentre button (Icon_Map_Pin) bottom right

• Place carousel: 3 place cards, each with a photo, a favourite control (Icon_Heart), a category line, a title, a distance line with a pin, and a green rating chip

• Main navigation: current tab Map

LINKS

→ a place card → 04_Place_Detail

→ back → 03_Destination

→ tabs → 01 / 03 / 04 / 05

03_Destination

Goal: Browse a city feed by category.

MUST INCLUDE

• Header: the destination name “Hanoi, Vietnam” (Icon_Map_Pin) · the headline “Make your travel memorable” · a “Map” button (Icon_Map)

• Hero: Photo_Destination_Hero behind the header

• Categories: a horizontal chip row — “Coffee” (selected, accent) · “Breakfast” · “Museum” · “Souvenir” — the row scrolls

• Feed: at least 2 full-width place cards, each with photo, favourite control, category line “Coffee Shop · Cosy”, title, green rating chip and distance line

• Main navigation: current tab Home

LINKS

→ “Map” → 02_Map

→ a place card → 04_Place_Detail

→ tabs → 01 / 03 / 04 / 05

04_Place_Detail

Goal: Read one place’s overview.

MUST INCLUDE

• Header: Photo_Detail_Hero · back · favourite control (Icon_Heart)

• Place: “Hanoi, Vietnam” (Icon_Map_Pin) · title “All Day Coffee” · a green rating chip with “4.5” · category line “Coffee Shop · Cosy”

• Tabs: “Overview” (selected) · “Photo” · “Review” · “Community”

• About: heading “About” · the description paragraph

• Facts: 6 label-and-value rows — Opening hours “Opening 07:30 - 23:00” in green · Waiting time · Type · Capacity · Good for

• Services: 3 rows, each with its own line icon — Coffee / Breakfast · Free bike park · Delivery services

• Location: heading · a distance line with a pin · Map_Tile

• Travellers: heading “Travel participants” · 6 overlapping avatars plus a “+24” chip

LINKS

→ “Review” → 05_Place_Review

→ back → 03_Destination

05_Place_Review

Goal: Read and give reviews for the place.

MUST INCLUDE

• Header: Photo_Review_Hero · back · favourite control

• Place: “Hanoi, Vietnam” · title “All Day Coffee”

• Tabs: “Overview” · “Photo” · “Review” (selected) · “Community”

• Your rating: a label and 5 empty stars (Icon_Star)

• Reviews: 3 rows — each with avatar, name, “Posted 3 hours ago”, a green “4.5” chip, the body paragraph and a 3-photo strip ending with a “More” tile

• Main navigation: none — a pushed screen with back

LINKS

→ “Overview” → 04_Place_Detail

→ back → 04_Place_Detail

Navigation structure

• Entry: 01_Welcome → 03_Destination.

• Main navigation on 02 and 03 — five tabs in this order: Discover (Icon_Earth) → 03 · Map (Icon_Map_Pin) → 02 · Trips (Icon_Calendar) · Places (Icon_Profile) · Profile. Show the tabs on 02 with Map current and on 03 with Discover current; the other tabs have no frame.

• 01 is a full-screen entry with no tab bar and no back.

• 04 and 05 are pushed screens with back and no tab bar.

• The flow is 01 → 03 → 02 → 04 → 05.

• There is no place-list, search-results or profile screen: do not add frames beyond the 5.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Oloha. Logo_Oloha is the mark; set the “Oloha” wordmark in the task typeface beside it.

Status bar time on every frame: 9:41

Currency: USD. Distances in kilometres.

Welcome (01)

Headline: “Welcome to Oloha”

Sub: “Live life with no excuses, travel with no regret”

Providers: “Sign in with Apple” · “Continue with Google” · “Continue with Facebook”

Guest: “Continue as guest”

Divider: “Or”

Buttons: “Sign In” · “Sign Up”

Destination (03)

Location: “Hanoi, Vietnam”

Headline: “Make your travel memorable”

Categories: Coffee · Breakfast · Museum · Souvenir

Card 1: “Coffee Shop · Cosy” · “All Day Coffee Quang Trung” · “4.5” · “1.2km”

The kit repeats the same card content down the feed — reuse that copy for the cards you build.

Map (02)

Search placeholder: “Search”

Categories: Coffee (selected) · Breakfast · Museum · Souvenir

Card 1: “Coffee Shop · Cosy” · “Tranquil Books & Coffee” · “2.5km” · “4.5”

Card 2: “Coffee Shop · Cosy” · “All Day Coffee Quang Trung” · “2.5km” · “4.5”

Card 3: “Coffee Shop · Cosy” · “Blackbird Coffee Chan Chủ” · “2.5km” · “4.5”

Place detail (04)

Location: “Hanoi, Vietnam” · title “All Day Coffee” · rating “4.5”

Category: “Coffee Shop · Cosy”

About: “A nice quaint cafe with a good view of the lower city and mountains. Good to visit even when cloudy or raining because they have a friendly pupper to keep guests company as you.”

Opening hours: “Opening 07:30 - 23:00”

Waiting time: “About 3-5 minutes”

Type: “Coffee shop” · Capacity: “10 Adults”

Good for: “Coffee, Snack food, Take away”

Services: “Coffee / Breakfast” · “Free bike park” · “Delivery services”

Location: “1.2km”

Participants: 6 avatars shown, then “+24”

Reviews (05)

Tabs: Overview · Photo · Review (selected) · Community

Your rating: 5 empty stars

Review 1: Lela Peterson · “Posted 3 hours ago” · 4.5

Review 2: Madeline Bush · “Posted 3 hours ago” · 4.5

Review 3: Benny Marsh · “Posted 3 hours ago” · 4.5

All three reviews share the About paragraph from 04 and the “More” photo tile.

The source wrote “they have a friendly pupper to keep guests company as you” — keep that wording.

Media in 04 · Media

Logo_Oloha · Photo_Welcome_Backdrop · Photo_Destination_Hero · Photo_Detail_Hero · Photo_Review_Hero

Photo_Place_1 · Photo_Place_2 · Photo_Card_1 to Photo_Card_3

Photo_Review_A to Photo_Review_D · Map_Tile

Avatar_Travel_1 to Avatar_Travel_6 · Avatar_Reviewer_1 to Avatar_Reviewer_3

The photos are the kit’s own stock photography. Which photo sits on which card is your decision.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Inter

• Media: the photos, the map tile, the logo, the icons

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, rating green, error, success, map accents

• Type scale, spacing, radii, elevation

• All states: selected category chip, selected tab, favourited, active nav tab, empty stars

• Headers, tab bar, category chips, the tab switcher and every business component (place card, rating chip, review row, photo strip, info row)

• The map rendering and the pin treatment

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long scrolling frames

5. Visual quality & consistency of your own system

6. Component reuse (one place card across Destination and Map; one review row)

7. State design (selected category, tabs, favourites, empty star rating)

Deliverable: the link to your own Figma file containing the 5 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Oloha

Fixed: the brand primary color and the typeface below — they carry the Oloha identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (rating green, error red, success green, map accents), type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#FEBD2F

The Oloha brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  $10 - $80  4.5

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only. 03_Destination and 04_Place_Detail and 05_Place_Review scroll past the frame height — build each as one tall frame.
