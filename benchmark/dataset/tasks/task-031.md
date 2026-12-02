# Cyber Phone Store

Task `task-031` · Web · 7 required screens

[Read-only Figma starter](https://www.figma.com/design/HaLzHEpBoalGec0J8bvnLn)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

cyber — an online store for phones and gadgets

Design the desktop shop for an electronics retailer: home page, a smartphone catalog with filters, a product page, the cart and a three-step checkout. Desktop web, 1440 wide, light mode. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 7 frames below, named exactly as listed (one page / step per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand color and the typeface in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button and a default Text Field. Design all other states, the header, the footer, the navigation and every business component as reusable components in your file.
5. Use the photos, the payment card visual, the reviewer avatars and the icons from 04 · Media. There is no logo file — set the wordmark “cyber”.
6. Copy and data must match “Fixed data” exactly. All product and brand names are fictional. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the page, never where it goes or how it looks.

01_Home

Goal: Promote flagship products and lead shoppers into the catalog.

MUST INCLUDE

• Categories: “Browse By Category” · previous / next (Icon_Arrow_Left) · 6 tiles Phones · Smart Watches · Cameras · Headphones · Computers · Gaming (Icon_Category_…)
• Discounts: “Discounts up to -50%” · 4 product cards (see DATA · Discounts)
• Footer: see DATA · Footer
• Header: wordmark “cyber” · search field “Search” (Icon_Search) · navigation Home · About · Contact Us · Blog · wishlist (Icon_Heart) · cart (Icon_Cart) · account (Icon_User) · current: Home
• Hero: “Beyond Pro.” · “Pomelo One 14 Pro” · “Created to change everything for the better. For everyone” · “Shop Now” · Photo_Hero_Phone
• Popular products: 4 tiles with photo, title, description placeholder (~15 words) and “Shop Now”: Popular Products (Photo_Popular_Earbuds, Photo_Popular_Watch) · Pomelo Tab Pro (Photo_Tablet_Pro) · Nova Fold (Photo_Fold_Phone_Open) · Pomelo Book Pro (Photo_Laptop_Pro)
• Product tabs: New Arrival · Bestseller · Featured Products · current: New Arrival · 8 product card = photo, favorite (Icon_Heart_Filled outline), name, price, “Buy Now” (Button) (see DATA · Home products) · the second card in row 2 is liked
• Promo tiles: PlayCube 5 — “Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will redefine your gaming experience.” (Photo_Hero_Console) · Pomelo Book Air — “The new 15-inch Pomelo Book Air makes room for more of what you love with a spacious display.” · “Shop Now” (Photo_Hero_Laptop) · Pomelo Pods Max — “Computational audio. Listen, it’s powerful” (Photo_Hero_Headphones) · Pomelo Vision — “An immersive way to experience entertainment” (Photo_Hero_Headset)
• Sale banner: “Big Summer Sale” · placeholder line (~10 words) · “Shop Now” · Photo_Banner_Sale

LINKS

Hero Shop Now or Phones tile → 02_Products
Pomelo One 14 Pro Max card → 03_Product_Details
Cart icon → 04_Shopping_Cart

02_Products

Goal: Find a smartphone with filters.

MUST INCLUDE

• Breadcrumb: Home › Catalog › Smartphones (Icon_Chevron_Right)
• Filter sidebar: “Brand” (Icon_Chevron_Up, expanded) with search field “Search” and 9 checkbox options with counts (see DATA · Brands), Pomelo checked · collapsed groups (Icon_Chevron_Down): Battery capacity · Screen type · Screen diagonal · Protection class · Built-in memory
• Footer: see DATA · Footer
• Header: wordmark “cyber” · search field “Search” (Icon_Search) · navigation Home · About · Contact Us · Blog · wishlist (Icon_Heart) · cart (Icon_Cart) · account (Icon_User) · current: Home
• Pager: previous / 1 · 2 · 3 · … · 12 / next · current: 1
• Product grid: 9 product card = photo, favorite (Icon_Heart_Filled outline), name, price, “Buy Now” (Button) (see DATA · Catalog)
• Results header: “Selected Products: 85” · sort dropdown “By rating” (Icon_Chevron_Down)

LINKS

Pomelo One 14 Pro 512GB Gold card → 03_Product_Details
Home (breadcrumb or nav) → 01_Home

03_Product_Details

Goal: Decide to buy the Pomelo One 14 Pro Max.

MUST INCLUDE

• Actions: “Add to Wishlist” · “Add to Cart” (Button)
• Breadcrumb: Home › Catalog › Smartphones › Pomelo › Pomelo One 14 Pro Max
• Buy box: “Pomelo One 14 Pro Max” · “$1399” · old price “$1499” · “Select color :” 5 swatches (black, purple, red, gold, white) · storage 128GB · 256GB · 512GB · 1TB · current: 128GB
• Delivery badges: Free Delivery 1-2 day (Icon_Delivery) · In Stock Today (Icon_Stock) · Guaranteed 1 year (Icon_Guarantee)
• Details: “Details” · paragraph (see DATA · Product copy) · Screen table (Screen diagonal 6.7" · resolution 2796x1290 · refresh rate 120 Hz · pixel density 460 ppi · Screen type OLED · Additionally: Dynamic Island, Always-On display, HDR display, True Tone, Wide color (P3)) · CPU table (CPU P16 · Number of cores 6) · “View More” (Icon_Chevron_Down)
• Footer: see DATA · Footer
• Gallery: 4 thumbnails + large image (Photo_PDP_Front, Photo_PDP_Back, Photo_PDP_Side)
• Header: wordmark “cyber” · search field “Search” (Icon_Search) · navigation Home · About · Contact Us · Blog · wishlist (Icon_Heart) · cart (Icon_Cart) · account (Icon_User) · current: Home
• Related Products: 4 product cards (see DATA · Discounts)
• Reviews: “Reviews” · 4.8 of 125 reviews · 5 stars · bars Excellent 100 · Good 11 · Average 3 · Below Average 8 · Poor 3 · “Leave Comment” field · 3 reviews with avatar, name, date, stars and text, the third with 2 photos (see DATA · Reviews) · “View More”
• Spec chips: Screen size 6.7" (Icon_Spec_Screen) · CPU Pomelo P16 · Number of Cores 6 · Main camera 48-12-12 MP · Front camera 12 MP · Battery capacity 4323 mAh
• Summary text: see DATA · Product copy · “more…”

LINKS

Add to Cart → 04_Shopping_Cart
Breadcrumb Smartphones → 02_Products

04_Shopping_Cart

Goal: Review the cart and start checkout.

MUST INCLUDE

• 3 cart rows with photo, name, item code, quantity stepper (Icon_Minus / Icon_Plus), price and remove (Icon_Close) (see DATA · Cart)
• Footer: see DATA · Footer
• Header: wordmark “cyber” · search field “Search” (Icon_Search) · navigation Home · About · Contact Us · Blog · wishlist (Icon_Heart) · cart (Icon_Cart) · account (Icon_User) · current: Home
• Order Summary: “Discount code / Promo code” field “Code” · “Your bonus card number” field “Enter Card Number” with “Apply” · Subtotal $2347 · Estimated Tax $50 · Estimated shipping & Handling $29 · Total $2426 · “Checkout” (Button)
• Title “Shopping Cart”

LINKS

Checkout → 05_Checkout_Address
Product name → 03_Product_Details

05_Checkout_Address

Goal: Choose the delivery address.

MUST INCLUDE

• Checkout stepper: Step 1 Address (Icon_Step_Address) · Step 2 Shipping (Icon_Step_Shipping) · Step 3 Payment (Icon_Step_Payment) · current: Step 1 Address
• Footer: see DATA · Footer
• Header: wordmark “cyber” · search field “Search” (Icon_Search) · navigation Home · About · Contact Us · Blog · wishlist (Icon_Heart) · cart (Icon_Cart) · account (Icon_User) · current: Home
• “Add New Address” (Icon_Plus_Circle)
• “Back” · “Next” (Button)
• “Select Address” · 2 address cards with radio, name, tag, address, phone, edit (Icon_Edit) and remove (Icon_Close) (see DATA · Addresses) · selected: 2118 Thornridge

LINKS

Next → 06_Checkout_Shipping
Back → 04_Shopping_Cart

06_Checkout_Shipping

Goal: Choose how the order is shipped.

MUST INCLUDE

• Checkout stepper: Step 1 Address (Icon_Step_Address) · Step 2 Shipping (Icon_Step_Shipping) · Step 3 Payment (Icon_Step_Payment) · current: Step 2 Shipping
• Footer: see DATA · Footer
• Header: wordmark “cyber” · search field “Search” (Icon_Search) · navigation Home · About · Contact Us · Blog · wishlist (Icon_Heart) · cart (Icon_Cart) · account (Icon_User) · current: Home
• “Back” · “Next” (Button)
• “Shipment Method” · 3 options with radio: Free — “Regular shipment” — 17 Oct, 2023 · $8.50 — “Get your delivery as soon as possible” — 1 Oct, 2023 · Schedule — “Pick a date when you want to get your delivery” — “Select Date” (Icon_Chevron_Down) · selected: Free

LINKS

Next → 07_Checkout_Payment
Back → 05_Checkout_Address

07_Checkout_Payment

Goal: Pay for the order.

MUST INCLUDE

• Checkout stepper: Step 1 Address (Icon_Step_Address) · Step 2 Shipping (Icon_Step_Shipping) · Step 3 Payment (Icon_Step_Payment) · current: Step 3 Payment
• Footer: see DATA · Footer
• Header: wordmark “cyber” · search field “Search” (Icon_Search) · navigation Home · About · Contact Us · Blog · wishlist (Icon_Heart) · cart (Icon_Cart) · account (Icon_User) · current: Home
• Payment: “Payment” · tabs Credit Card · PayPal · PayPal Credit · current: Credit Card · card visual Image_Payment_Card · fields “Cardholder Name” · “Card Number” · “Exp.Date” · “CVV” · “Same as billing address” checkbox · checked
• Summary: “Summary” · 3 items with photo, name and price (see DATA · Cart) · “Address” 2118 Thornridge Cir. Syracuse, Connecticut 35624 · “Shipment method” Free · Subtotal $2347 · Estimated Tax $50 · Estimated shipping & Handling $0 · Total $2397
• “Back” · “Pay” (Button)

LINKS

Back → 06_Checkout_Shipping

Navigation structure

• Header on every page: wordmark (→ 01_Home) · search · Home · About · Contact Us · Blog · wishlist · cart (→ 04_Shopping_Cart) · account.
• Shopping: 01_Home → 02_Products → 03_Product_Details → Add to Cart → 04_Shopping_Cart.
• Checkout: 04 → Checkout → 05_Checkout_Address → Next → 06_Checkout_Shipping → Next → 07_Checkout_Payment; Back goes one step back.
• Entry only (no frame): About, Contact Us, Blog, wishlist, account, search, other product cards and Buy Now, category tiles other than Phones, tabs, filters, sort, pager, color / storage, Add to Wishlist, View More, Leave Comment, promo / bonus code Apply, quantity, remove, edit, Add New Address, Select Date, PayPal tabs, Pay, footer links.

Fixed data & copy

Use these values verbatim.

Home products (New Arrival)

Pomelo One 14 Pro Max 128GB Deep Purple · $1399 · Photo_Phone_Purple_Home
Darkroom Pocket Cinema Camera 6K · $2535 · Photo_Camera
Pomelo Watch Series 9 GPS 41mm Starlight Aluminium · $399 · Photo_Watch_Starlight
Pomelo Pods Max Silver · $549 · Photo_Headphones_Silver
Nova Watch 6 Classic 47mm Black · $369 · Photo_Watch_Classic
Nova Fold 5 Unlocked | 256GB | Phantom Black · $1799 · Photo_Fold_Phone (liked)
Nova Buds FE Graphite · $99.99 · Photo_Earbuds
Pomelo Tab 9 10.2" 64GB Wi-Fi Silver (2021) · $398 · Photo_Tablet

Discounts / Related

Pomelo One 14 Pro 512GB Gold · $1437 · Photo_Phone_Gold
Pomelo Pods Max Silver · $549 · Photo_Headphones_Silver
Pomelo Watch Series 9 GPS 41mm Starlight Aluminium · $399 · Photo_Watch_Starlight
Pomelo One 14 Pro 1TB Gold · $1499 · Photo_Phone_Silver

Catalog (02, in order)

1 Pomelo One 14 Pro 512GB Gold · $1437 · Photo_Phone_Gold
2 Pomelo One 11 128GB White · $510 · Photo_Phone_White
3 Pomelo One 11 256GB White · $550 · Photo_Phone_White
4 Pomelo One 14 Pro 1TB Gold · $1499 · Photo_Phone_Silver
5 Pomelo One 14 Pro 256GB Gold · $1299 · Photo_Phone_Gold
6 Pomelo One 14 Pro 128GB Deep Purple · $1099 · Photo_Phone_Purple_Grid
7 Pomelo One 13 mini 128GB Pink · $850 · Photo_Phone_Mini_Pink
8 Pomelo One 14 Pro 256GB Space Black · $1299 · Photo_Phone_Black
9 Pomelo One 14 Pro 256GB Silver · $1299 · Photo_Phone_Silver

Brands (filter, count)

Pomelo 110 · Nova 125 · Kumo 68 · Pixo 44 · Ora 36 · Hono 10 · Mova 34 · Norda 22 · Realmo 35 · (search field above the list)

Product copy (03)

Summary: “Enhanced capabilities thanks to an enlarged 6.7-inch display and all-day battery life. Incredible photos in low and bright light with the new camera system.”
Details: “Just as a book is judged by its cover, the first thing you notice when you pick up a modern smartphone is the display. The Pomelo One 14 Pro Max’s 6.7-inch OLED panel with slim bezels and a 120 Hz refresh rate makes everything look sharp and smooth.”

Reviews (03, all 24 January 2023)

Grace Carey (Avatar_Grace) · 4 stars · “I was a bit nervous buying a refurbished phone online, but I couldn’t be happier! It connected to my prepaid plan right away and arrived in perfect condition. Highly recommended.”
Ronald Richards (Avatar_Ronald) · 4 stars · “1TB of storage, very durable, and the new USB-C port is a big plus. If you want a phone that lasts, grab the 14 Pro Max.”
Darcy King (Avatar_Darcy) · 4 stars · “The camera is a little funky — hoping a software update fixes it. Otherwise I love this phone! Came in great condition.” · photos Photo_Review_1, Photo_Review_2

Cart

Pomelo One 14 Pro Max 128GB Deep Purple · #25139526913984 · qty 1 · $1399 · Photo_Phone_Purple
Pomelo Pods Max Silver · #53459358345 · qty 1 · $549 · Photo_Headphones_Silver
Pomelo Watch Series 9 GPS 41mm Starlight Aluminium · #63632324 · qty 1 · $399 · Photo_Watch_Starlight

Addresses (05)

2118 Thornridge · tag HOME · 2118 Thornridge Cir. Syracuse, Connecticut 35624 · (209) 555-0104
Headoffice · tag OFFICE · 2715 Ash Dr. San Jose, South Dakota 83475 · (704) 555-0127

Footer

Wordmark “cyber” · “cyber is an online store for phones, wearables and accessories, with free delivery and a one-year guarantee.”
Services: Bonus program · Gift cards · Credit and payment · Service contracts · Non-cash account · Payment
Assistance to the buyer: Find an order · Terms of delivery · Exchange and return of goods · Guarantee · Frequently asked questions · Terms of use of the site
Social: Icon_Twitter · Icon_Facebook · Icon_TikTok · Icon_Instagram

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy (product and brand names are fictional)
• Brand color #000000 and Inter
• Media: photos, payment card visual, reviewer avatars, icons
• Default Button and default Text Field

Yours (designer decides)

• Layout, grid, grouping, order and emphasis of every section
• All other colors: grays and surfaces, text, borders, rating stars, old price, liked state, step states, error / disabled
• Type scale, spacing, radii, elevation
• All states: current nav / tab / step / storage / color / payment tab, checked filter and checkbox, selected radio, liked card, hover
• Header, footer, hero and promo tiles, category tiles, product cards, filter sidebar, sort, pager, breadcrumb, gallery, spec chips, badges, spec tables, rating summary, review items, cart rows, order summary, stepper, address cards, shipment options, payment form

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any original.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse

Deliverable: the link to your own Figma file containing the 7 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · cyber

Fixed: the brand color and the typeface below. The store name is set as a lowercase wordmark “cyber” (no logo file). Everything else is yours to define and apply consistently: grays and surfaces, text colors, borders, rating star color, discount / old-price styling, favorite (liked) state, step states, error / disabled, type scale, spacing, radii, elevation and the page grid.

Brand color

Brand ink · black

#000000

The store’s signature: black buttons, current states, dark hero and footer bands on white and light gray. Where and how much to use it is your decision.

Typeface

Aa Bb Cc 0123456789  $1399

Use Inter for all text (as the source). Sizes, weights and line heights are yours to define as a consistent type scale.

Canvas: desktop web, 1440 wide. Light mode with dark hero / footer bands. Frame height is free — pages scroll vertically. Desktop only (the source’s mobile frames are not part of this task).
