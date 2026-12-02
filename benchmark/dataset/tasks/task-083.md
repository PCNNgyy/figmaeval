# Free Bunny

Task `task-083` · Phone · 20 required screens

[Read-only Figma starter](https://www.figma.com/design/CM88DcqOgIUvQWe4H5Redg)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here

L2–V2 DESIGN BENCHMARK   /   DESIGNER STARTER

Free Bunny

A shopping companion for checking products, comparing alternatives and finding where to buy.

Design for Phoebe Bridges as she sets preferences, searches for a primer and checks its in-app product assessment.

MOBILE  ·  375 × 812  ·  LIGHT  ·  ENGLISH  ·  20 FRAMES

Prototype paths

•  Start → Sign Up → Diet → Shopping Preferences → Home. Returning users open Login from Start and continue to Home.
•  Shared navigation: Home (Home Glyph) · Products (Products Glyph) → Categories · Feed (Feed Glyph) → Friends · Profile (Profile Glyph). Scan shortcut (Scan Glyph) → Scan. Search (Search Glyph) → Primer results. Notifications opens from Home or Profile.
•  Open the featured primer from Makeup, Search or Scan, then find Nearby Stores. Start the standalone alternative-assessment scenario at 18_Product_Alternative and use Find alternatives to return to Search.
•  Feed tabs switch between Friends, Articles and Stats. Keep the current destination apparent. Updates and other unprovided destinations are entry only. Menu (Menu Glyph) and Back (Back Glyph) apply where shown.

Keep the exact frame names below. Extend long screens vertically. Build the specified links and preserve context on back or dismiss.

Screen checklist

Goal, required content and prototype links for each frame.

01_Start

Understand the app and pick an account path.

MUST INCLUDE

•  Actions · Get started · Login.
•  Brand · Free Bunny (Free Bunny Mark) · “Be good, feel good”.

LINKS

Get started → 03_Sign_Up
Login → 02_Login

02_Login

Return to an existing account.

MUST INCLUDE

•  Actions · Login · Forgot my password.
•  Fields · Email · Password.
•  Title · Welcome back!

LINKS

Login → 06_Home
Dismiss → 01_Start
Forgot my password · entry only

03_Sign_Up

Create an account and accept the terms.

MUST INCLUDE

•  Actions · Sign up for free · agreement to Terms & Conditions.
•  Fields · Name Phoebe Bridges · Email phoebe@example.com · masked Password and Confirm Password.

LINKS

Sign up for free → 04_Diet
Back → 01_Start
Terms & Conditions · entry only

04_Diet

Choose one dietary preference.

MUST INCLUDE

•  Options · Vegetarian (Vegan Mark) selected · Vegan (Eco Friendly Mark) · Pescatarian (Pescatarian Glyph) · None (Free Bunny Mark).
•  Progress · Step 1 of 2 · Next.

LINKS

Next → 05_Shopping_Preferences
Back → 03_Sign_Up

05_Shopping_Preferences

Choose the kinds of products you buy.

MUST INCLUDE

•  Options · Decorative cosmetics and Personal hygiene selected · Skincare cosmetics · Other products.
•  Progress · Step 2 of 2 · Start exploring.

LINKS

Start exploring → 06_Home
Back → 04_Diet

06_Home

Start shopping research or scanning.

MUST INCLUDE

•  Discover · Cruelty-Free (Free Bunny Mark) · Eco Friendly (Eco Friendly Mark) · Vegan (Vegan Mark).
•  Greeting · Hello, Phoebe · What are you looking for today?
•  Highlights · Moisturizer under $30 (Moisturizer Photo) · Face Cream under $50 (Face Cream Photo) · Eye Cream under $20 (Eye Cream Photo).
•  Shortcuts · Browse all · Notifications (Notifications Glyph) · Scan · Search.

LINKS

Browse all → 08_Categories
Search → 16_Search
Scan → 07_Scan
Notifications → 20_Notifications
Shared navigation

07_Scan

Scan a product to identify its ingredients.

MUST INCLUDE

•  Copy · Scan the product · “And discover your product’s ingredients.”
•  State · Scanning… over the product image (Scanner Product Photo), with a targeting cue.

LINKS

Scan result → 17_Product_Positive
Back → 06_Home

08_Categories

Choose how to browse the catalogue.

MUST INCLUDE

•  Browse · All Products (All Products Category Illustration) · Body Care (Body Care Category Illustration) · Cleaning (Cleaning Category Illustration) · Skincare (Skincare Category Illustration) · Hygiene (Hygiene Category Illustration) · Makeup (Makeup Category Illustration).
•  Modes · Product list · Brands · Search.

LINKS

Makeup → 11_Makeup
Brands → 09_Brands
Search → 16_Search
Other categories · entry only
Shared navigation

09_Brands

Browse brands alphabetically.

MUST INCLUDE

•  Brands · 100% Pure (100% Pure Brand Art) · 14e Cosmetics (14e Cosmetics Brand Art) · 3INA (3INA Brand Art) · Acure (Acure Brand Art) · Adorn Cosmetics (Adorn Cosmetics Brand Art) · AG Hair (AG Hair Brand Art).
•  Modes · All Brands A–Z · Product list · Search.

LINKS

3INA → 10_Brand_Profile
Product list → 08_Categories
Search → 16_Search
Other brands · entry only
Shared navigation

10_Brand_Profile

Understand a brand’s sample assessment.

MUST INCLUDE

•  Actions · Official website · Where to find?
•  Brand · 3INA (3INA Hero Photo) · Cruelty-Free.
•  Evidence · In the sample catalogue, the finished-product and ingredient animal-testing answers are both No.

LINKS

Back → 09_Brands
Official website and Where to find? · entry only

11_Makeup

Browse makeup with brand and product names.

MUST INCLUDE

•  Catalogue · Five product rows with packshots (DATA · Product catalogue).
•  Context · Makeup · Product list · Search.

LINKS

Marshmallow Soothing Primer → 17_Product_Positive
Search → 16_Search
Other products · entry only
Shared navigation

12_Friends

See friends’ latest shopping activity.

MUST INCLUDE

•  Activity · Posts with portraits and packshots (DATA · Friend activity).
•  Context · Your feed · Friends · Articles · Stats · Updates.

LINKS

Your Marshmallow Primer item → 17_Product_Positive
Other activity · entry only
Shared navigation and feed tabs

13_Articles

Browse ethical-shopping reading and updates.

MUST INCLUDE

•  Articles · Why the ‘Save Ralph’ short went viral (Save Ralph Article Illustration) · Vegan companies that don’t test on animals (Vegan Companies Article Illustration).
•  Browse · Read our blog · Browse all · 2021 Makeup Tips (Makeup Tips Illustration) · New Brands (New Brands Illustration).
•  Context · Your feed · Articles selected.

LINKS

Article and blog links · entry only
Shared navigation and feed tabs

14_Stats

Check shopping progress and points.

MUST INCLUDE

•  Activity · Hygiene products (past 2 months), Cosmetics (since last year), Cleaning products (past 3 months).
•  Context · Your feed · Stats selected.
•  Points · 78 consumer points in 2021 · Use your points · See more.

LINKS

Points actions · entry only
Shared navigation and feed tabs

15_Profile

Review your profile and find account options.

MUST INCLUDE

•  Account · Phoebe Bridges (Phoebe Avatar) · 12 Friends (Friends Glyph) · 30 Favorites (Favorite Glyph) · Edit (Edit Glyph).
•  Actions · Account Settings · Privacy & Security · Notifications (Notifications Glyph) · Search History · Log out.
•  Invite · Invite your friends for a chance to win the giveaway.

LINKS

Notifications → 20_Notifications
Log out → 01_Start
Other account actions · entry only
Shared navigation

16_Search

Find primers by name and brand.

MUST INCLUDE

•  Query · Primer (Search Glyph) · Search results · Recommend a product.
•  Results · Last four product rows (DATA · Product catalogue).

LINKS

Marshmallow Soothing Primer → 17_Product_Positive
Back → invoking browse or Home screen
Other results and Recommend a product · entry only

17_Product_Positive

Decide whether the featured primer fits your preferences.

MUST INCLUDE

•  Actions · Favorite (Favorite Glyph) · Leave a review · See more details · Where to find?
•  Assessment · NYX Marshmallow Soothing Primer (DATA · Product catalogue) · Cruelty-Free and Vegan · 32 reviews. Rating (Rating Star) and reviewer photos (Reviewer Avatar A, Reviewer Avatar B, Reviewer Avatar C).
•  Evidence · In the sample catalogue, the brand, suppliers and third parties do not test finished products or ingredients on animals.

LINKS

Where to find? → 19_Nearby_Stores
Back → invoking list or Scan
Review and details · entry only

18_Product_Alternative

Recognize a product that fails the sample assessment.

MUST INCLUDE

•  Actions · Favorite (Favorite Glyph) · Find alternatives · Leave a review · See more details.
•  Assessment · Clinique Superprimer Face Primers (Superprimer Packshot) · Not Cruelty-Free and Not Vegan · 68 reviews. Use the review assets from 17_Product_Positive.
•  Evidence · The sample catalogue flags possible direct or third-party testing.

LINKS

Independent prototype starting point
Find alternatives → 16_Search
Review and details · entry only

19_Nearby_Stores

Find a shop that carries the featured primer.

MUST INCLUDE

•  Actions · Open in maps · Directions (Directions Glyph).
•  Map · Map (Nearby Stores Map) and Watsons (Watsons Mark), a Beauty & Hygiene Store.
•  Product · NYX Marshmallow Soothing Primer (DATA · Product catalogue).

LINKS

Back → 17_Product_Positive
Maps and Directions · external entry only

20_Notifications

Review offers and a new follower.

MUST INCLUDE

•  Updates · Exclusive Offer (Offer Glyph), up to 50% off cruelty-free moisturizers, expires in 2 days · Happy birthday, codes up to 30% off · Emily started following you, with Follow (Follow Glyph).

LINKS

Back → Home or Profile
Offer and follower destinations · entry only

Fixed data & copy

Product catalogue

11_Makeup · 16_Search · 17_Product_Positive · 19_Nearby_Stores

•  100% Pure · 2nd Skin Foundation (2nd Skin Foundation Packshot)
•  NYX Professional Makeup · Marshmallow Soothing Primer (Marshmallow Primer Packshot)
•  e.l.f. · Poreless Face Primer (e.l.f. Primer Packshot)
•  Urban Decay · Poreless Face Primer (Urban Decay Primer Packshot)
•  Milk Makeup · Hydro Grip Primer (Hydro Grip Primer Packshot)

Friend activity

12_Friends

•  Phoebe (Phoebe Avatar) added NYX Marshmallow Soothing Primer to favorites (Marshmallow Primer Packshot).
•  Stella (Stella Avatar) favorited NYX Ultimate Shadow Palette (Ultimate Shadow Palette Packshot) · 3 min ago.
•  Hayley (Hayley Avatar) bought Garnier Sensitive Face Wash (Sensitive Face Wash Packshot) · 11 min ago.
•  Lyra (Lyra Avatar) reviewed e.l.f. Soothing Face Primer (Soothing Face Primer Packshot) · 11 min ago · “I love it! 100% recommended.”

Deliver in your own Figma file

Fixed · Frame scope and data, named media, brand color and typography from 01, starter primitives from 02.

Yours · Layout, hierarchy, supporting palette, interaction states and business components.

Review covers feature and data coverage, prototype connections, readability and visual coherence. Submit an editable design file link.

Product assessments in this exercise use a fictional sample catalogue.

## 01 · Foundations

Free Bunny · Foundations

Brand color

Brand primary  #4754F0

Typography

Nunito
