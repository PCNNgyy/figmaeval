# Open Fashion

Task `task-039` · Phone · 20 required screens

[Read-only Figma starter](https://www.figma.com/design/Hbdx20wbqkXyUsk5E5O9tj)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Open Fashion — a luxury fashion store

Design a mobile fashion store: an editorial home, menu, search and results, a category grid, a product page, collections, cart (empty and filled), checkout with shipping, address and card forms, payment success, blog, story, contact and a 404 page. 375 wide, pages scroll. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 20 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The two brand colors and the typefaces in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell. Design all other states, the header, the menu, the footer and every business component as reusable components in your file.
5. Use the logo, ornaments, editorial and product photos, feature doodles, social marks and icons from 04 · Media.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Home

Goal: Inspire and lead into the catalog.

MUST INCLUDE

• Brand block: Logo_Open_Fashion · “Making a luxurious lifestyle accessible for a generous group of women is our daily drive.” · 3 promises with doodles: “Fast shipping. Free on orders over $25.” (Icon_Feature_1) · “Sustainable process from start to finish.” (Icon_Feature_2) · “Unique designs and high-quality materials.” (Icon_Feature_3) · Ornament_Signature
• Brand row of 6 wordmarks: Maison Lior · Aurel · Verdant · Celeste · Noor · Halden
• Footer (see Fixed data “Footer”)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Hero Photo_Hero · headline “LUXURY FASHION & ACCESSORIES” (Bodoni Moda) · button “EXPLORE COLLECTION” · carousel dots
• Section “@TRENDING”: #2021 · #spring · #collection · #fall · #dress · #autumncollection · #openfashion
• Section “COLLECTIONS”: banner “10 October Collection” (Photo_Collection_October) · banner “Autumn Collection” (Photo_Collection_Autumn) · video block Photo_Video_Cover with play (Icon_Play)
• Section “FOLLOW US” (Social_Instagram): 4 photos Photo_Instagram_1–4 tagged @mia · @_jihyn · @mia · @_jihyn
• Section “JUST FOR YOU”: carousel Harris Tweed Three button Jacket · $120 (Product_Green_Cardigan) · Cashmere Blend Cropped Jacket SW1WJ285-AM · $120 (Product_Cashmere_Cropped_Jacket) · indicator
• Section “NEW ARRIVAL” (Ornament_Divider) · tabs All · Apparel · Dress · Tshirt · Bag · current: All · 4 product cards (see Fixed data “New arrival”) · link “Explore More” (Icon_Arrow_Forward)
• Status bar and home indicator (from 02 · Components)

LINKS

Menu → 02_Menu
Search → 03_Search
Bag → 10_Cart
EXPLORE COLLECTION → 07_Collections
Explore More → 05_Category_Grid
Any product card → 06_Product_Detail
October Collection → 08_Collection_Detail

02_Menu

Goal: Browse departments.

MUST INCLUDE

• Accordion rows (Icon_Chevron_Down): New · Apparel · Bag · Shoes · Beauty · Accessories
• Close (Icon_Close)
• Contact: (786) 713-8616 (Icon_Phone) · “Store locator” (Icon_Location)
• Social marks: Social_Twitter · Social_Instagram · Social_YouTube
• Status bar and home indicator (from 02 · Components)
• Tabs: Women · Man · Kids · current: Women

LINKS

Close → 01_Home
Apparel → 05_Category_Grid

03_Search

Goal: Start a search.

MUST INCLUDE

• Search field “Search items” (Icon_Search) · close (Icon_Close)
• Status bar and home indicator (from 02 · Components)
• “Popular search terms”: Trend · Dress · Bag · Tshirt · Beauty · Accessories
• “Recent search” chips with remove (Icon_Close): Dress · Collection · Sneakers

LINKS

Close → 01_Home
Dress → 04_Search_Results

04_Search_Results

Goal: See results for “Dress”.

MUST INCLUDE

• 8 product cards with photo, brand, name, price and favorite (Icon_Heart) — see Fixed data “Dress results”
• Count “8 RESULTS OF DRESS”
• Footer (see Fixed data “Footer”)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Pagination 1 · 2 · 3 · 4 · 5 (Icon_Chevron_Right) · current: 1
• Search field with value “Dress” · clear (Icon_Close) · search (Icon_Search)
• Status bar and home indicator (from 02 · Components)
• Toolbar: sort “New” (Icon_Chevron_Down) · grid / list view (Icon_Grid, Icon_List) · filter (Icon_Filter)

LINKS

Any card → 06_Product_Detail
Bag → 10_Cart

05_Category_Grid

Goal: Browse apparel in a grid.

MUST INCLUDE

• 5 product cards with photo, brand, name, price and favorite (Icon_Heart) — see Fixed data “Apparel”
• Count “4500 APPAREL”
• Filter chips with remove (Icon_Close): Women · All apparel
• Footer (see Fixed data “Footer”)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Pagination 1 · 2 · 3 · 4 · 5 (Icon_Chevron_Right) · current: 1
• Status bar and home indicator (from 02 · Components)
• Toolbar: sort “New” (Icon_Chevron_Down) · grid / list view (Icon_Grid, Icon_List) · filter (Icon_Filter)

LINKS

Double-breasted Wool Coat → 06_Product_Detail
Menu → 02_Menu

06_Product_Detail

Goal: Choose options and add to basket.

MUST INCLUDE

• Action bar “ADD TO BASKET” (Icon_Plus) · favorite (Icon_Heart)
• Footer (see Fixed data “Footer”)
• Gallery Product_Wool_Coat · 5 dots · current: 1 · expand (Icon_Expand)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Status bar and home indicator (from 02 · Components)
• “CARE” · copy · 4 care rows: Do not use bleach (Icon_No_Bleach) · Do not tumble dry (Icon_No_Tumble_Dry) · Dry clean with tetrachloroethylene (Icon_Dry_Clean) · Iron at a maximum of 110ºC/230ºF (Icon_Iron)
• “Color”: black · terracotta · light gray · selected: black
• “DELIVERY” accordions: Free Flat Rate Shipping (Icon_Truck) · expanded “Estimated to be delivered on 09/11/2021 - 12/11/2021.” · COD Policy (Icon_Tag) · Return Policy (Icon_Return)
• “MATERIALS” · copy (see Fixed data “Product copy”)
• “Morane” · “Double-breasted Wool Coat” · $120 · share (Icon_Share)
• “Size”: S · M · L · selected: S
• “YOU MAY ALSO LIKE”: North 21 · Hooded Puffer Jacket · $120 (Product_Puffer_Black) · Studio Oi · 2021 Signature Sweatshirt · $120 (Product_Signature_Sweatshirt)

LINKS

ADD TO BASKET → 10_Cart
Back / logo → 01_Home

07_Collections

Goal: Browse collections (dark page).

MUST INCLUDE

• 3 numbered banners: 01 October collection (Photo_Collection_October_Detail) · 02 Black collection (Photo_Collection_Black) · 03 Haelin Studio (image placeholder)
• Footer (see Fixed data “Footer”)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Status bar and home indicator (from 02 · Components)
• Title “October Collection” (Bodoni Moda)

LINKS

01 October collection → 08_Collection_Detail
Logo → 01_Home

08_Collection_Detail

Goal: Shop one collection (dark page).

MUST INCLUDE

• 5 product cards with photo, collection, name, price and favorite (Icon_Heart) — see Fixed data “October collection”
• Footer (see Fixed data “Footer”)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Status bar and home indicator (from 02 · Components)
• Title “October Collection” (Bodoni Moda) · hero Photo_Collection_October_Detail
• “YOU MAY ALSO LIKE”: Black collection (Photo_Collection_Black) · Haelin Studio (image placeholder)

LINKS

Back / logo → 07_Collections
Any card → 06_Product_Detail

09_Cart_Empty

Goal: Show an empty bag.

MUST INCLUDE

• Action bar “CONTINUE SHOPPING” (Icon_Bag)
• Close (Icon_Close) · title “CART”
• Message “You have no items in your Shopping Bag.”
• Status bar and home indicator (from 02 · Components)

LINKS

CONTINUE SHOPPING → 01_Home
Close → 01_Home

10_Cart

Goal: Review the bag.

MUST INCLUDE

• 2 cart rows with photo, brand, name, stepper (Icon_Minus, Icon_Plus) and price — see Fixed data “Order”
• Action bar “BUY NOW” (Icon_Bag)
• Close (Icon_Close) · title “CART”
• Status bar and home indicator (from 02 · Components)
• “SUB TOTAL” $240 · note “*shipping charges, taxes and discount codes are calculated at the time of accounting.”

LINKS

BUY NOW → 11_Checkout
Close → 01_Home

11_Checkout

Goal: Confirm items and delivery.

MUST INCLUDE

• 2 item rows with photo, brand, name, stepper and price — see Fixed data “Order”
• Action bar “CHECKOUT” (Icon_Bag)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Row “Add promo code” (Icon_Promo) · row “Delivery” (Icon_Truck) · Free
• Status bar and home indicator (from 02 · Components)
• Title “CHECKOUT” (Ornament_Divider)
• “EST. TOTAL” $240

LINKS

CHECKOUT → 12_Checkout_Shipping

12_Checkout_Shipping

Goal: Set shipping and payment.

MUST INCLUDE

• Action bar “PLACE ORDER” (Icon_Bag)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Status bar and home indicator (from 02 · Components)
• Title “CHECKOUT”
• “PAYMENT METHOD”: select “select payment method” (Icon_Chevron_Down)
• “SHIPPING ADDRESS”: Iris Watson · 606-3727 Ullamcorper Street, Roseville NH 11523 · (786) 713-8616 (Icon_Chevron_Right) · “Add shipping address” (Icon_Plus)
• “SHIPPING METHOD”: select “Pickup at store” · FREE (Icon_Chevron_Down)
• “TOTAL” $240

LINKS

Add shipping address → 13_Add_Address
Payment method → 14_Add_Card
PLACE ORDER → 15_Payment_Success

13_Add_Address

Goal: Add a shipping address.

MUST INCLUDE

• Action bar “ADD NOW”
• Fields: First name · Last name · Address · City · State · ZIP code · Phone number
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Status bar and home indicator (from 02 · Components)
• Title “ADD SHIPPING ADDRESS”

LINKS

ADD NOW → 12_Checkout_Shipping

14_Add_Card

Goal: Add a payment card.

MUST INCLUDE

• Action bar “ADD CARD”
• Card preview: Iris Watson · 2365 3654 2365 3698 · 03/25 (Icon_Card)
• Fields: Name On Card · Card Number · Exp Month · Exp Year · CVV
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Status bar and home indicator (from 02 · Components)
• Title “PAYMENT METHOD”

LINKS

ADD CARD → 12_Checkout_Shipping

15_Payment_Success

Goal: Confirm payment and ask for a rating.

MUST INCLUDE

• Dialog: title “PAYMENT SUCCESS” (Icon_Check_Circle) · “Your payment was successful” · “Payment ID 15263541”
• Dimmed checkout behind: Iris Watson address · Card ending ••••89 (Icon_Card) · order items · Total $240
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Link “Back to home”
• Rating “Rate your purchase” · 5 stars (Icon_Star_Outline) · button “Submit”
• Status bar and home indicator (from 02 · Components)

LINKS

Submit → 01_Home
Back to home → 01_Home

16_Blog

Goal: Read fashion stories.

MUST INCLUDE

• 4 post rows with photo, title, excerpt and date — see Fixed data “Blog”
• Button “Load more”
• Footer (see Fixed data “Footer”)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Status bar and home indicator (from 02 · Components)
• Tabs: Fashion · Promo · Policy · Lookbook · Sale · current: Fashion
• Title “BLOG” (Ornament_Divider)

LINKS

First post → 17_Blog_Post

17_Blog_Post

Goal: Read one story.

MUST INCLUDE

• Footer (see Fixed data “Footer”)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Photo_Blog_Post
• Status bar and home indicator (from 02 · Components)
• Title “2021 Style Guide: The Biggest Fall Trends”
• Two paragraphs (see Fixed data “Blog post”)
• “Posted by Open Fashion” · “3 Days ago” · tags #Fashion · #Tips

LINKS

Back / logo → 16_Blog

18_Our_Story

Goal: Tell the brand story and collect sign-ups.

MUST INCLUDE

• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Newsletter: “Sign Up” · “Receive early access to new arrivals, sales, exclusive content, events and much more!” · field “Email address” · button “SUBMIT”
• Photo_Our_Story
• Status bar and home indicator (from 02 · Components)
• Story text: placeholder text (~60 words)
• Title “OUR STORY” (Ornament_Divider)

LINKS

Logo → 01_Home

19_Contact

Goal: Offer ways to get help.

MUST INCLUDE

• Chat block (Icon_Chat): “Need an ASAP answer? Contact us via chat, 24/7! For existing orders, please call us.” · button “Chat with us”
• Footer (see Fixed data “Footer”)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Social block: “To send us a private or direct message, like @Open Fashion on Facebook or follow us on Twitter. We’ll get back to you ASAP. Please include your name, order number, and email address for a faster response!”
• Status bar and home indicator (from 02 · Components)
• Text block (Icon_Message): copy (see Fixed data “Contact”) · button “Text us”
• Title “CONTACT US” (Ornament_Divider)

LINKS

Logo → 01_Home

20_Page_Not_Found

Goal: Recover from a missing page.

MUST INCLUDE

• Body “We can’t find the page you’re looking for, it will return to the” · link “Home Page”
• Footer (see Fixed data “Footer”)
• Header: menu (Icon_Menu) · Logo_Open_Fashion · search (Icon_Search) · bag (Icon_Bag)
• Heading “PAGE NOT FOUND” (Bodoni Moda)
• Status bar and home indicator (from 02 · Components)

LINKS

Home Page → 01_Home
Bag → 09_Cart_Empty

Navigation structure

• Global: header on content pages — menu → 02_Menu, search → 03_Search, bag → 10_Cart, logo → 01_Home. Footer links About → 18_Our_Story, Contact → 19_Contact, Blog → 16_Blog.
• Shopping: 01 → 05_Category_Grid / 04_Search_Results → 06_Product_Detail → ADD TO BASKET → 10_Cart → 11_Checkout → 12_Checkout_Shipping (→ 13_Add_Address, 14_Add_Card) → 15_Payment_Success → 01.
• Collections: 01 → 07_Collections → 08_Collection_Detail.
• 09_Cart_Empty shows the bag before anything is added — wire it from the bag icon on 20_Page_Not_Found.
• Entry only (no frame): tabs other than current, Explore Collection carousel, video, hashtags, Instagram photos, accordion expansion in the menu, recent-search removal, sort / view / filter, pagination, gallery dots, color / size other than selected, favorites, share, policies, steppers, promo code, store locator, blog tabs, Load more, Chat / Text us.

Fixed data & copy

Use these values verbatim.

Footer

Social_Twitter · Social_Instagram · Social_YouTube · Ornament_Divider
support@openfashion.example · +60 825 876 · 08:00 - 22:00 - Everyday
About · Contact · Blog
Copyright© Open Fashion All Rights Reserved.

New arrival (01)

North 21 · reversible angora cardigan · $120 (Product_Angora_Cardigan_Tan)
North 21 · reversible angora cardigan · $120 (Product_Green_Cardigan)
North 21 · reversible angora cardigan · $120 (Product_Angora_Cardigan_Grey)
Oblong bag · $120 (Product_Oblong_Bag)

Dress results (04)

8 cards alternating North 21 · Wool midi dress · $120 and Lumière · Wool midi dress · $120
photos Product_Dress_1 – Product_Dress_7 (one repeats)

Apparel (05)

Morane · Double-breasted Wool Coat · $120 (Product_Wool_Coat)
Morane · Cable Knit Sweater Brown · $120 (Product_Cable_Knit_Brown)
Morane · Cable Knit Sweater Blue · $120 (Product_Cable_Knit_Blue)
Morane · Wool Blend Coat Yellow · $120 (Product_Yellow_Coat)
Morane · Striped Collar Cardigan · $120 (Product_Striped_Cardigan)

October collection (08)

Puff-sleeve Dress · $120 (Product_Collection_Dress)
Leather Combat Boots · $120 (Product_Collection_Boots)
Silver Hoop Earrings · $120 (Product_Collection_Earrings)
Triple Band Ring · Mnema · $120 (Product_Ring_Triple)
Slim Diamond Ring · Mnema · $120 (Product_Ring_Slim)
each labelled “October collection”

Order (10–12, 15)

Lumière · Recycle Boucle Knit Cardigan Pink · qty 1 · $120 (Product_Boucle_Cardigan)
Studio Oi · 2021 Signature Sweatshirt [BROWN] · qty 1 · $120 (Product_Signature_Sweatshirt)
Sub total / total $240 · delivery Free · pickup at store
Iris Watson · 606-3727 Ullamcorper Street, Roseville NH 11523 · (786) 713-8616 · card ending ••••89 · Payment ID 15263541

Product copy (06)

MATERIALS: “We work with monitoring programmes to ensure compliance with safety, health and quality standards for our products.”
CARE: “To keep your jackets and coats clean, you only need to freshen them up and go over them with a cloth or a clothes brush. If you need to dry clean a garment, look for a dry cleaner that uses technologies that are respectful of the environment.”

Blog (16)

2021 Style Guide: The Biggest Fall Trends · 4 days ago (Photo_Blog_1)
3 Pairs of Denim You Won’t Believe · 5 days ago (Photo_Blog_2)
5 Fall Looks I’m Loving · 01/11/2021 (Photo_Blog_3)
5 Fall Boot Trends You Need to Try · 25/10/2021 (Photo_Blog_4)
Excerpt on each: “The excitement of fall fashion is here and I’m already loving some of the trend forecasts”

Blog post (17)

“You guys know how much I love mixing high and low-end – it’s the best way to get the most bang for your buck while still elevating your wardrobe. The same goes for handbags! And honestly they are probably the best pieces to mix and match. I truly think the key to completing a look is with a great bag and I found so many this year that I wanted to share a round-up of my most worn handbags.”
“I found this Maison Lior canvas handbag this summer and immediately fell in love. The neutral fabrics are so beautiful and I like how this handbag can also carry into fall. The mini Aurel bucket bag with the sheer fabric is so fun and such a statement bag. Also this Celeste off-white bag is so cute to carry to a dinner with you or going out, it’s small but not too small to fit your phone and keys still.”

Contact (19)

“You can text us at 800-555-0199 – or click on the “text us” link below on your mobile device. Please allow the system to acknowledge a simple greeting (even “Hi” will do!) before providing your question/order details. Consent is not required for any purchase. Message and data rates may apply. Text messaging may not be available via all carriers.”

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy
• Brand colors #000000 + #DD8560; Tenor Sans + Bodoni Moda
• Media: logo, ornaments, editorial and product photos, feature doodles, social marks, icons
• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: grays, text, off-white panels, the dark collection pages, dividers, input lines, disabled
• Type scale, letter-spacing, spacing, radii, elevation
• All states: current tab / page / dot, selected color / size, expanded accordion, filled field, dimmed dialog
• Header, menu, footer, hero, section titles, product cards (grid / list), brand row, banners, video block, chips, feature list, Instagram grid, search, toolbar, pagination, gallery, pickers, accordions, care list, cart and checkout rows, forms, card preview, success dialog, rating, blog rows, newsletter, contact blocks, image placeholders

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any original.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse

Deliverable: the link to your own Figma file containing the 20 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Open Fashion

Fixed: the two brand colors, the typefaces below and the Open Fashion logo and ornaments (in 04 · Media). Everything else is yours to define and apply consistently: grays and text colors, surfaces (off-white panels, the dark collection page), dividers, input lines, selected / disabled states, type scale, spacing, radii and elevation.

Brand colors

Brand primary · Open Fashion black

#000000

Logo, headlines, the full-width bottom action bars, active filters and pagination. Where and how much to use it is your decision.

Brand accent · terracotta

#DD8560

Prices, ratings, the active-tab dot and small highlights. Where and how much to use it is your decision.

Typefaces

Tenor Sans — NEW ARRIVAL · Recycle Boucle Knit Cardigan Pink · $120

Bodoni Moda Bold Italic — Luxury Fashion & Accessories

Use Tenor Sans (Regular) for all UI text and Bodoni Moda (Italic / Bold Italic) for the editorial display words (hero headline, collection names, 404). Sizes, letter-spacing and line heights are yours to define as a consistent type scale.

Canvas: 375 wide (iPhone). Light mode with one dark collection page. Pages scroll — frame height is free (the home page is long).
