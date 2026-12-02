# Audio Shop

Task `task-030` · Phone · 10 required screens

[Read-only Figma starter](https://www.figma.com/design/uGsRdNIB7b7zcDmYt6ddzL)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Audio — a mobile shop for modular headphones

Design a mobile shop for modular headphones and accessories: sign in, browse and search, filter a product list, read a product’s overview and features, manage the cart and the profile. iPhone, 375 × 812, light mode. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 10 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand color and the typeface in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell. Design all other states, the headers, the bottom sheet and every business component as reusable components in your file.
5. Use the logo mark, the photos, the avatar, the third-party logos and the icons from 04 · Media.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Sign_In

Goal: Sign in to the shop.

MUST INCLUDE

• Background photo Photo_Auth_Background with overlay
• Email field (Icon_Mail) with placeholder “Email”
• Password field (Icon_Lock) with placeholder “Password”
• Status bar and home indicator (from 02 · Components)
• Wordmark “Audio” · tagline “It’s modular and designed to last”
• “Don’t have an account? Sign Up here”
• “Forgot Password”
• “Sign In” (Button)

LINKS

Sign In → 03_Home
Sign Up here → 02_Sign_Up

02_Sign_Up

Goal: Create an account.

MUST INCLUDE

• Background photo Photo_Auth_Background with overlay
• Email field (Icon_Mail) with placeholder “Email”
• Password field (Icon_Lock) with placeholder “Password”
• Social sign-up: Apple (Logo_Apple) · Facebook (Logo_Facebook) · Google (Logo_Google)
• Status bar and home indicator (from 02 · Components)
• Wordmark “Audio” · tagline “It’s modular and designed to last”
• “Already have an account? Sign In here”
• “Sign Up” (Button)

LINKS

Sign Up → 03_Home
Sign In here → 01_Sign_In

03_Home

Goal: Find something to buy.

MUST INCLUDE

• Categories: Headphone · Headband · Earpads · Cable · current: Headphone
• Featured: “Featured Products” · “See All” · 2 product cards (see DATA · Products)
• Greeting “Hi, Andrea” · “What are you looking for today?”
• Header: menu (Icon_Menu) · Logo_Mark with “Audio” · Avatar_User
• Promo cards, horizontally scrollable: “MOD-2 Modular Headphone” · “Shop now” (Icon_Arrow_Right) · Photo_Headphone_HD; “MOD-2 DJ Modular” · “Shop now”
• Search field (Icon_Search) with placeholder “Search headphone”
• Status bar and home indicator (from 02 · Components)

LINKS

Search field → 04_Search
Shop now (first card) or See All → 05_Explore_Products
MOD-2 HD Wireless card → 07_Product_Overview
Avatar → 10_Profile

04_Search

Goal: Search and pick a popular product.

MUST INCLUDE

• Header: back (Icon_Back) · “Search” · cart (Icon_Cart)
• Search field (Icon_Search) with placeholder “Search headphone”
• Status bar and home indicator (from 02 · Components)
• “Latest search” · 2 rows with Icon_Clock and remove (Icon_Close): “MOD-2 Wireless” · “Cable”
• “Popular product” · 3 product rows with photo, name, price, rating (Icon_Star_Filled), reviews and more (Icon_More) (see DATA · Popular)

LINKS

Back → 03_Home
Cart → 09_Shopping_Cart
Product row → 07_Product_Overview

05_Explore_Products

Goal: Browse a category and sort it.

MUST INCLUDE

• 6 product cards, 2 per row, each Photo_Headphone_HD · “MOD-2 HD Wireless” · “USD 350” · 4.6 (Icon_Star_Filled) · “86 Reviews” · more (Icon_More)
• Controls: “Filter” (Icon_Filter) · sort chips Popularity · Newest · Most Expensive
• Header: back (Icon_Back) · cart (Icon_Cart)
• Status bar and home indicator (from 02 · Components)
• Title “Headphone” · “MOD Wireless”

LINKS

Back → 03_Home
Cart → 09_Shopping_Cart
Filter → 06_Filter
Product card → 07_Product_Overview

06_Filter

Goal: Narrow the list.

MUST INCLUDE

• 05_Explore_Products dimmed behind a bottom sheet
• Sheet title “Filter” · close (Icon_Close)
• Status bar and home indicator (from 02 · Components)
• “Apply Filter” (Button)
• “Category” · Headphone · Headband · Earpads · Cable · current: Headphone
• “Price Range” · “Min Price” field · “Max Price” field
• “Sort By” · Popularity · Newest · Oldest · High Price · Low Price · Review · current: Popularity

LINKS

Apply Filter or close → 05_Explore_Products

07_Product_Overview

Goal: Decide whether to buy the MOD-2 HD Wireless.

MUST INCLUDE

• Another product: “Another Product” · “See All” · 2 product cards (see DATA · Products)
• Gallery, horizontally scrollable: Photo_Headphone_Detail · Photo_Detail_Closeup
• Header: back (Icon_Back) · cart (Icon_Cart)
• Price “USD 350” · name “MOD-2 / HD WIRELESS”
• Reviews: “Review (102)” · 3 reviews with Avatar_User, name, “1 Month ago”, star rating (Icon_Star_Filled / Icon_Star_Outline) and text; the second review has 3 photo thumbnails (Photo_Headphone_HD) (see DATA · Reviews) · “See All Reviews”
• Status bar and home indicator (from 02 · Components)
• Tabs: Overview · Features · Specification · current: Overview
• “Add To Cart” (Button)

LINKS

Back → 05_Explore_Products
Cart → 09_Shopping_Cart
Features tab → 08_Product_Features
Add To Cart → 09_Shopping_Cart

08_Product_Features

Goal: Read what makes the product special.

MUST INCLUDE

• 2 feature rows with photo, title and text: Photo_Feature_Headband · Photo_Feature_Earpad (see DATA · Features)
• Header: back (Icon_Back) · cart (Icon_Cart)
• Price “USD 350” · name “MOD-2 / HD WIRELESS”
• Status bar and home indicator (from 02 · Components)
• Tabs: Overview · Features · Specification · current: Features
• “Add To Cart” (Button)
• “Highly Detailed Audio” · 1 paragraph (see DATA · Features)

LINKS

Back → 05_Explore_Products
Overview tab → 07_Product_Overview
Add To Cart → 09_Shopping_Cart

09_Shopping_Cart

Goal: Review the cart before checkout.

MUST INCLUDE

• 2 cart rows with photo, name, price, quantity stepper (Icon_Minus / Icon_Plus) and delete (Icon_Trash) (see DATA · Cart)
• Header: back (Icon_Back) · “Shopping Cart” · delete all (Icon_Trash)
• Status bar and home indicator (from 02 · Components)
• Summary “Total 2 Items” · “USD 295”
• “Proceed to Checkout” (Icon_Chevron_Right) (Button)

LINKS

Back → 07_Product_Overview

10_Profile

Goal: Reach account settings.

MUST INCLUDE

• Avatar_User · “Andrea Halim” · “andrea.halim@example.com”
• General: Edit Profile · Notifications · Wishlist
• Header: back (Icon_Back) · “Profile”
• Legal: Terms of Use · Privacy Policy
• Personal: Report a Bug · Logout
• Status bar and home indicator (from 02 · Components)

LINKS

Back → 03_Home
Logout → 01_Sign_In

Navigation structure

• Start: 01_Sign_In ↔ 02_Sign_Up → 03_Home.
• Browse: 03_Home → 05_Explore_Products → 06_Filter (sheet) → back to 05; product → 07_Product_Overview ↔ 08_Product_Features.
• Search: 03_Home → 04_Search → product → 07_Product_Overview.
• Cart: Add To Cart or cart icon → 09_Shopping_Cart.
• Profile: avatar on 03_Home → 10_Profile → Logout → 01_Sign_In.
• Entry only (no frame): menu, Forgot Password, social sign-up, category chips, second promo card, Another Product cards, See All Reviews, Specification tab, sort chips, remove recent search, more menus, quantity stepper, delete, Proceed to Checkout, profile rows other than Logout.

Fixed data & copy

Use these values verbatim.

Products

MOD-2 HD Wireless · USD 350 · Photo_Headphone_HD
C02 - Cable · USD 25 · Photo_Cable

Popular (04_Search)

1 · Photo_Headphone_Comfort · MOD-2 Comfort Wireless · USD 270 · 4.6 · 86 Reviews
2 · Photo_Headphone_Comfort · MOD-2 DJ · USD 270 · 4.6 · 86 Reviews
3 · Photo_Headphone_Comfort · MOD-2 Move Wireless · USD 270 · 4.6 · 86 Reviews

Reviews (07)

1 · Madelina · 1 Month ago · 4 stars · “Great sound for the price and the modular parts feel solid. The headband could be a little softer.”
2 · Irfan · 1 Month ago · 5 stars · “Swapped the earpads in a minute — comfortable for long sessions and the bass is tight.” · 3 photos
3 · Ravi Putra · 1 Month ago · 5 stars · “Clean, detailed sound and very easy to pair.”

Features (08)

Highly Detailed Audio — “The speaker unit contains a diaphragm that is precision-grown from bio-cellulose, making it stiffer, lighter and stronger than regular PET speaker units, and allowing the sound-producing diaphragm to vibrate without the levels of distortion found in other speakers.”
HD WIRELESS AUDIO — “The HD wireless codec transmits 24-bit hi-res audio, equal to or better than CD quality.”
ULTRA SOFT MICROSUEDE — “Microsuede is a highly innovative material offering an unrivalled combination of comfort and durability.”

Cart

1 · Photo_Headphone_Comfort · MOD-2 Comfort Wireless · USD 270 · qty 1
2 · Photo_Cable_Coiled · C02 - Cable · USD 25 · qty 1
Total 2 Items · USD 295

User

Andrea Halim · andrea.halim@example.com · greeting “Hi, Andrea”

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy
• Brand color #0ACF83 and DM Sans
• Media: logo mark, photos, avatar, third-party logos, icons
• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, photo overlay, rating stars, borders, chips and tabs (default / current), delete, error / disabled
• Type scale, spacing, radii, elevation
• All states: current category and sort chips, current tab, dimmed background behind the sheet
• Headers, bottom sheet, category chips, promo cards, product cards and rows, recent-search rows, review items, feature rows, gallery, cart rows with stepper, price-range fields, profile rows, social sign-in buttons

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any original.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse

Deliverable: the link to your own Figma file containing the 10 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Audio

Fixed: the brand color and the typeface below (the logo mark is in 04 · Media). Everything else is yours to define and apply consistently: neutrals and grays, text colors, backgrounds and surfaces, the image overlay on the sign-in screens, rating star color, borders, selected chip / tab states, destructive (delete), error / disabled, type scale, spacing, radii and elevation.

Brand color

Brand primary · green

#0ACF83

The shop’s signature accent (primary actions, current chips, prices on detail). Where and how much to use it is your decision.

Typeface

Aa Bb Cc 0123456789  USD 350

Use DM Sans for all UI text (the source also used Montserrat for the “Audio” wordmark and SF Pro for the status bar — DM Sans replaces both). Sizes, weights and line heights are yours to define as a consistent type scale.

Canvas: 375 × 812 (iPhone X/11 Pro). Light mode. 07_Product_Overview and 08_Product_Features may scroll vertically — frame height is free.
