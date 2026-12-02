# Brew

Task `task-048` · Phone · 27 required screens

[Read-only Figma starter](https://www.figma.com/design/atFuhdt6rkpVO9O9pIzPec/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Brew — drink delivery app

Design the complete Brew mobile app: a drink delivery app where Ethan Clarke signs up with a phone number, confirms he is 21 or older, browses beers, orders a Carlsberg from the quick-order screen, checks out a cart with a card, and follows the rider on a map.
Canvas 375 × 812, light mode only. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 27 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links. A card that names several frames lists what they share and how each one differs.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, success / low stock / selected / disabled, supporting colors), plus type scale, spacing, radii and elevation, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the main navigation, selection controls and every business component as reusable components in your file.
5. Use the product images, illustrations, the photo, the map, logos, the flag and icons from 04 · Media; names in parentheses are component names on that page. People have no photos: use Avatar_Neutral for the customer and the delivery partner.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit. “Entry only” means the control is shown but not linked.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Splash

Goal: Recognize the app while it loads.

MUST INCLUDE

• Brand: Logo_Brew on a brand-color screen

LINKS

→ after loading → 02_Onboarding_Choose

02_Onboarding_Choose · 03_Onboarding_Refresh · 04_Onboarding_Delivery

Goal: Learn what the app does in three steps.

MUST INCLUDE

• Actions: 02 and 03 SKIP — 04 Get Started
• Copy 02: “Choose Your Favorite Drink” · “Find your favorite drink anytime from your existing location easily”
• Copy 03: “Refresh Yourself with a Drink” · “Be it a game night or a long day after office, we are always there to refresh you”
• Copy 04: “Fastest Delivery Ever” · “Because chilled drinks are always better”
• Illustration: 02 Illustration_Onboarding_Choose · 03 Illustration_Onboarding_Refresh · 04 Illustration_Onboarding_Delivery
• Progress: step 1, 2 or 3 of 3

LINKS

→ SKIP or Get Started → 05_Phone_Number
→ 02 → 03 → 04

05_Phone_Number

Goal: Enter a phone number to sign in or sign up.

MUST INCLUDE

• Actions: Continue
• Copy: “Enter your phone number” · “Login or sign up to place your order”
• Number pad: 1–9, 0, delete
• Phone: country code +1 (Flag_USA, changeable, Icon_Chevron_Down) · 484 463 4783

LINKS

→ Continue → 06_Verify_Code

06_Verify_Code

Goal: Verify the phone number with the code.

MUST INCLUDE

• Actions: back (Icon_Back) · Continue
• Code: 5 digits, all entered, the last one active
• Copy: “Verify mobile number” · “Enter the OTP sent to +1 484 463 4783”
• Number pad: 1–9, 0, delete

LINKS

→ back → 05_Phone_Number
→ Continue → 07_Personal_Details

07_Personal_Details

Goal: Complete the account.

MUST INCLUDE

• Actions: back (Icon_Back) · Continue
• Copy: “Welcome to Brew” · “Please provide us with a few more details”
• Fields: First Name · Last Name · Email Id · Password with show/hide (Icon_Show) — filled with the customer in Fixed data, password masked
• Number pad: 1–9, 0, delete

LINKS

→ back → 06_Verify_Code
→ Continue → 08_Age_Check

08_Age_Check

Goal: Confirm the customer is 21 or older.

MUST INCLUDE

• Actions: Continue
• Copy: “Are you 21 or older?” · “Please verify that you are 21 or older.”
• Scan: a camera area with a scan frame and a scanning line

LINKS

→ Continue → 09_Welcome

09_Welcome

Goal: Welcome the new customer.

MUST INCLUDE

• Copy: “Hello, Ethan” · “Thanks for joining Brew!”

LINKS

→ after a short pause → 10_Home

10_Home

Goal: Find a drink from the home screen.

MUST INCLUDE

• Address: “DELIVER TO” · “Home - 15/4 Dean Ave...” (Icon_Location)
• Categories: “Explore Categories” · Show all · the 5 in Fixed data, each with its illustration and name
• Main navigation: current tab Home
• Promo: “Big Discount” · “Only $1.00” · “Heineken” (Photo_Banner_Heineken)
• Popular: “Popular Liquor” · the 3 popular products in Fixed data, each with image, name, size and ABV, price, and “10 left in Stock” where it applies
• Search: “Search for drink” (Icon_Search)

LINKS

→ address → 12_Manage_Address
→ search → 11_Search
→ Beer → 14_Category_Beer
→ a popular product → 15_Product
→ tabs → 10 / 16 / 18 / 25
→ Show all, promo: entry only

11_Search

Goal: Search for a drink.

MUST INCLUDE

• Actions: back is not shown — the screen keeps the home header
• Address: same as 10_Home
• Recent searches: “Recent Searches” · “Budweiser Can 100ml” · “Carlsberg Beer”
• Search: “Search for drink” (Icon_Search), empty and active

LINKS

→ a recent search → 14_Category_Beer
→ address → 12_Manage_Address

12_Manage_Address

Goal: Pick the delivery address.

MUST INCLUDE

• Actions: close (Icon_Close) · Add New Address (Icon_Plus)
• Copy: “Search Address”
• Current location: “Current Location” · “Using GPS” (Icon_Target)
• Saved addresses: “Saved Addresses” · the 3 in Fixed data, each with its icon (Icon_Home for Home, Icon_Work for Office, Icon_Location_Outline for Other), label, address and a more menu (Icon_More)
• Search: “Search location” (Icon_Search)
• Structure: the sheet covers 10_Home, which stays visible behind it

LINKS

→ close → 10_Home
→ Add New Address → 13_Add_Address
→ saved address, current location, more menu: entry only

13_Add_Address

Goal: Add a new delivery address.

MUST INCLUDE

• Actions: Save Address
• Copy: “United States” · “Dean Ave, New Jersey”
• Fields: “HOME/FLAT/BLOCK NO” 1A-3BG · “landmark” Near Iris Ct
• Save as: HOME (selected) · OFFICE · OTHER
• Structure: the sheet covers 10_Home, which stays visible behind it

LINKS

→ Save Address → 12_Manage_Address

14_Category_Beer

Goal: Browse the beer category.

MUST INCLUDE

• Actions: back (Icon_Back) · sort (Icon_Sort) · Add to Cart on the last product
• Copy: “Beer”
• Filters: All (selected) · Craft · Imported · Local
• Products: the 6 beer products in Fixed data, each with image, name, size and ABV, price, and “10 left in Stock” where it applies
• Search: “Search for drink” (Icon_Search)

LINKS

→ back → 10_Home
→ a product → 15_Product
→ Add to Cart → 18_Cart
→ filters, sort: entry only

15_Product

Goal: Read about one drink and add it to the cart.

MUST INCLUDE

• Actions: back (Icon_Back) · Add to Cart
• Product: Carlsberg Premium Beer (Can_Carlsberg) · 375ml Can | 5%
• Quantity & price: “Qty” 1 with minus (Icon_Minus) and plus (Icon_Plus) · “Price” $3.50
• Tasting notes: “Tasting Notes” · text in Fixed data · Read More

LINKS

→ back → 14_Category_Beer
→ Add to Cart → 18_Cart
→ Read More, steppers: entry only

16_Quick_Order

Goal: Order a favorite drink in one step.

MUST INCLUDE

• Address: same as 10_Home
• Drinks: the 7 quick-order drinks in Fixed data as bubbles, each with its product image and name · Jack Daniel’s Cola Whiskey is the largest
• Main navigation: current tab Quick Order

LINKS

→ a drink → 17_Quick_Order_Confirm
→ address → 12_Manage_Address
→ tabs

17_Quick_Order_Confirm

Goal: Confirm the one-step order.

MUST INCLUDE

• Actions: Swipe to Order
• Payment: Cash (selected) · Card
• Product: Carlsberg Premium Beer (Can_Carlsberg) · 375ml Can | 5%
• Quantity & price: “Qty” 1 with minus (Icon_Minus) and plus (Icon_Plus) · “Price” $3.50
• Structure: the sheet covers 16_Quick_Order, which stays visible behind it

LINKS

→ Swipe to Order → 22_Order_Tracking

18_Cart

Goal: Review the cart before ordering.

MUST INCLUDE

• Actions: Place Order
• Copy: “Cart”
• Items: the 2 cart items in Fixed data, each with image, name, size and ABV, quantity with minus (Icon_Minus) and plus (Icon_Plus), and price
• Main navigation: current tab Cart

LINKS

→ Place Order → 19_Order_Summary
→ tabs

19_Order_Summary

Goal: Check the totals before paying.

MUST INCLUDE

• Actions: Back · Continue
• Address: same as 10_Home
• Totals: Subtotal $6.96 · Tax & Fee $0.54 · Delivery Free · Promo Code FIRSTTIME · Total $7.50
• View: the sheet sits over the delivery map (Map_Route)

LINKS

→ Back → 18_Cart
→ Continue → 20_Payment

20_Payment

Goal: Choose how to pay.

MUST INCLUDE

• Actions: back (Icon_Back) · Add a Card (Icon_Plus) · Done
• Cards: 2 saved cards from Fixed data side by side, the first one shown fully, each with brand (Logo_Visa), holder, expiry and balance
• Copy: “Payment”
• Methods: Cash · Credit/Debit Card (selected)

LINKS

→ back → 19_Order_Summary
→ Add a Card → 21_Add_Card
→ Done → 22_Order_Tracking

21_Add_Card

Goal: Add a new card.

MUST INCLUDE

• Actions: Save Card
• Copy: “Add your card” · “Enter your card details”
• Fields: “CARD NUMBER” 1234 5678 9889 xxxx · “CARD HOLDER NAME” empty · “MM/YYYY” empty · “CVV” empty
• Structure: the sheet covers 20_Payment, which stays visible behind it

LINKS

→ Save Card → 20_Payment

22_Order_Tracking

Goal: Follow the order on the map.

MUST INCLUDE

• Actions: close (Icon_Close) · call (Icon_Call) · message (Icon_Chat) · Chat with Support (Icon_Support)
• Address: same as 10_Home
• Delivery partner: “Delivery Partner” · John Kent · “Top rated” (Icon_Star) · Avatar_Neutral
• Map: the route from the store to the delivery address (Map_Route)
• Status: “ETA” · “15 mins” · “Picking up Order”

LINKS

→ message → 24_Rider_Chat
→ Chat with Support → 23_Support_Chat
→ close → 10_Home
→ call: entry only

23_Support_Chat · 24_Rider_Chat

Goal: Write to support, or to the rider.

MUST INCLUDE

• Actions: back (Icon_Back) · send (Icon_Send)
• Copy: 23 “Support” — 24 “Message John”
• Input: an empty message field
• Messages: the 2 messages of that conversation from Fixed data, each with its time · the first is received, the second is sent

LINKS

→ 23 back → 25_Profile
→ 24 back → 22_Order_Tracking

25_Profile

Goal: Reach the account settings.

MUST INCLUDE

• Account: “Hello,” · Ethan Clarke · Avatar_Neutral with an edit badge (Icon_Edit)
• Main navigation: current tab Profile
• Management: “MANAGEMENT” · Notifications with a switch, on (Icon_Bell) · My Information (Icon_Edit_Square) · Payment (Icon_Card)
• Orders: My Order (Icon_Bag, Icon_Chevron_Right)
• Support: “SUPPORT” · Help (Icon_Help) · Support (Icon_Chat_Outline)

LINKS

→ My Order → 26_My_Orders
→ My Information → 27_My_Information
→ Payment → 20_Payment
→ Help or Support → 23_Support_Chat
→ tabs
→ notifications switch, edit badge: entry only

26_My_Orders

Goal: Look through past orders.

MUST INCLUDE

• Actions: back (Icon_Back) · Track Order on the newest order · Re-Order on the others (Icon_Refresh)
• Copy: “My Order”
• Orders: the 3 orders in Fixed data, newest first, each with number, date and time, item count, item list and total

LINKS

→ back → 25_Profile
→ Track Order → 22_Order_Tracking
→ Re-Order: entry only

27_My_Information

Goal: Check the account details.

MUST INCLUDE

• Actions: back (Icon_Back)
• Copy: “My Information”
• Details: “NAME” Ethan Clarke · “EMAIL ID” ethan@example.com · “MOBILE NUMBER” +1 484 463 4783

LINKS

→ back → 25_Profile

Navigation structure

• Start: 01_Splash → 02 → 03 → 04 → 05_Phone_Number. SKIP on 02 and 03 jumps to 05.
• Sign up: 05 → 06_Verify_Code → 07_Personal_Details → 08_Age_Check → 09_Welcome → 10_Home.
• Shop: 10_Home → 11_Search or 14_Category_Beer → 15_Product → 18_Cart → 19_Order_Summary → 20_Payment → 22_Order_Tracking.
• Quick order, a separate scenario from the cart: 16_Quick_Order → 17_Quick_Order_Confirm → 22_Order_Tracking.
• Address: 10_Home → 12_Manage_Address → 13_Add_Address and back.
• Account: 25_Profile → 26_My_Orders · 27_My_Information · 20_Payment · 23_Support_Chat. 22_Order_Tracking → 23_Support_Chat or 24_Rider_Chat.
• Overlays that keep their parent visible behind them: 12 and 13 over 10_Home · 17 over 16_Quick_Order · 21 over 20_Payment · 19 over the map.
• Main navigation on 10, 16, 18 and 25 — four tabs in this order: Home (Icon_Home) · Quick Order (Icon_Quick_Order) · Cart (Icon_Cart) · Profile (Icon_Profile). The current tab must match the frame. How it looks is yours.
• There is no notifications, help-article, order-detail or re-order screen — do not add frames beyond the 27.

Fixed data & copy

Use these values verbatim. Prices are in US dollars; every product line reads “<size> Can | <ABV>”.

Customer

Ethan Clarke · avatar = Avatar_Neutral
Email: ethan@example.com · Password: 8 characters, always masked
Mobile number: +1 484 463 4783 (Flag_USA)
Addresses: Home — 15/4 Dean Ave, New Jersey (current) · Office — 220 Fairview Ave, New Jersey · Other — 9 Iris Ct, New Jersey
New address: United States · Dean Ave, New Jersey · 1A-3BG · Near Iris Ct · saved as HOME

Categories

Whisky (Illustration_Category_Whisky) · Beer (Illustration_Category_Beer) · Rum (Illustration_Category_Rum) · Sparkler (Illustration_Category_Sparkler) · Vodka (Illustration_Category_Vodka)

Popular Liquor (10_Home)

Smirnoff Lemon Vodka (Can_Smirnoff) · 375ml Can | 5% · $2.98
Jack Daniel’s Cola Whiskey (Can_Jack_Daniels) · 330ml Can | 6% · $3.98 · 10 left in Stock
Johnnie Walker Red Label (Can_Johnnie_Walker) · 375ml Can | 5% · $2.98

Beer category (14_Category_Beer)

Carlsberg Premium Beer (Can_Carlsberg) · 375ml Can | 5% · $3.50 · 10 left in Stock
Voodoo Ranger Imperial IPA (Can_Voodoo_Ranger) · 250ml Can | 9% · $2.99
Downeast Cider Original Blend (Can_Downeast) · 250ml Can | 5.1% · $7.99
Golden State Mighty Dry Cider (Can_Golden_State) · 375ml Can | 6.9% · $10.69 · 10 left in Stock
Samuel Adams Wicked Hazy (Can_Samuel_Adams) · 330ml Can | 6% · $3.98
Johnnie Walker Red Label (Can_Johnnie_Walker) · 375ml Can | 5% · $2.98 · 10 left in Stock

Carlsberg Premium Beer

375ml Can | 5% · $3.50 · Can_Carlsberg
Tasting Notes: “Carlsberg Smooth, a premium mild beer crafted with the finest European barley for a rich and smooth taste. With a refreshing and elegant taste, Carlsberg Smooth offers a unique product and a new experience to our consumers.”

Quick order (16_Quick_Order)

Carlsberg Beer (Can_Carlsberg) · Tuborg Beer (Can_Tuborg) · Bacardi Rum Punch (Can_Bacardi) · Smirnoff Lemon Vodka (Can_Smirnoff) · Jack Daniel’s Cola Whiskey (Can_Jack_Daniels) · Johnnie Walker Red Label (Can_Johnnie_Walker) · Beck’s Beer (Can_Becks)
One-step order: Carlsberg Premium Beer · 375ml Can | 5% · Qty 1 · $3.50 · paid with Cash

Cart & checkout

Smirnoff Lemon Vodka · 375ml Can | 5% · Qty 1 · $2.98
Jack Daniel’s Cola Whiskey · 330ml Can | 6% · Qty 1 · $3.98
Subtotal $6.96 · Tax & Fee $0.54 · Delivery Free · Promo Code FIRSTTIME · Total $7.50

Cards

Viva Card · Ethan Clarke · Expiry 01/22 · balance $2,268.98 (Logo_Visa) · selected
Viva Card · Ethan Clarke · Expiry 01/22 · second card, partly visible
New card: CARD NUMBER 1234 5678 9889 xxxx · holder, MM/YYYY and CVV still empty

Delivery & chats

Delivery partner: John Kent · Top rated · ETA 15 mins · Picking up Order
Support (23): “Hello, welcome to support! How can we help you?” 10:40 pm · “Hello, I had a query regarding the payment details of my last order.” 10:42 pm
Rider (24): “Hi, I’m on my way with your order.” 10:40 pm · “Thanks! Please leave it at the door.” 10:42 pm

My orders (newest first)

#87234098772 · Jan 15, 2021 at 6:00 PM · 2 Items · Carlsberg Premium Beer x 1, Smirnoff Lemon Vodka x 1 · $6.48
#972430981233 · Jan 10, 2021 at 3:00 PM · 1 Item · Carlsberg Premium Beer x 1 · $3.50
#922220981456 · Jan 1, 2021 at 8:00 PM · 4 Items · Carlsberg Premium Beer x 1, Smirnoff Lemon Vodka x 1, Jack Daniel’s Cola Whiskey x 2 · $14.44

What is fixed · what is yours

Fixed (given)

• Frame list and exact names
• Must-include content per frame (what, not how)
• Navigation structure and links
• All data and copy
• Brand primary color + Poppins
• Media: product images, illustrations, photo, map, logos, flag, icons, neutral avatar
• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, semantic and supporting colors
• Type scale, spacing, radii, elevation
• All states: selected, current, low stock, switched on, filled, masked
• Headers, main navigation, selection controls and all business components
• Bubble, card artwork, map overlay and swipe-control styling

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse
7. State design (current tab, selected filter, selected payment method, low stock, notifications switch on, entered code and masked password, empty and filled card form, selected Save-as option)

Deliverable: the link to your own Figma file containing the 27 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Brew

Fixed: the brand primary color and the typeface below — they carry the Brew identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (success, low stock, selected, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#46DE99

The Brew brand color. Where and how much to use it is your decision.

Typeface

Poppins

Aa Bb Cc 0123456789  $3.50  375ml Can | 5%

Use Poppins for all UI text (Regular / Medium / SemiBold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only.
