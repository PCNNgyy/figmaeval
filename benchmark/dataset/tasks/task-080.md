# Medical Store

Task `task-080` · Phone · 15 required screens

[Read-only Figma starter](https://www.figma.com/design/KWDzBYmWZm3Ff2fy6Meuku)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here

L2–V2 DESIGN BENCHMARK   /   DESIGNER STARTER

Medical Store

A mobile storefront for browsing healthcare products and placing an order.

Rahul signs in by phone, finds a sweetener, reviews his cart and confirms a delivery address.

375 × 812 MOBILE  ·  LIGHT  ·  ENGLISH  ·  15 FRAMES

Prototype paths

•  Start at Splash → Walkthrough → Phone Login → Verify Code → Phone Verified → Home.
•  On Home and Profile use Home (Icon_Home) · Notifications (Icon_Notifications) · Custom Order (Icon_Custom_Order) · Cart (Icon_Cart) · Profile (Icon_Profile). Custom Order is entry only.
•  Home → Diabetes Care → Product Detail → Cart → Checkout → Order Success. Open Empty Cart after removing both items, or open Offline as a separate recovery scenario.

Use the exact frame names. Show the current navigation item where applicable. Preserve the invoking screen on back or dismiss.

Screen checklist

Asset names in parentheses match components on 04 · Media.

Access

01_Splash

Recognize the store on launch.

MUST INCLUDE

•  Brand · Nilkanth Medical (Logo_Nilkanth_Medical).

LINKS

After launch → 02_Walkthrough

02_Walkthrough

Understand what the store offers.

MUST INCLUDE

•  Actions · Skip · Next.
•  Copy · “View and buy medicine online.”
•  Illustration · Shopper (Illustration_Onboarding_Shopper).

LINKS

Skip or Next → 03_Phone_Login

03_Phone_Login

Enter a phone number to sign in or register.

MUST INCLUDE

•  Action · Continue.
•  Brand · Nilkanth Medical (Logo_Nilkanth_Medical).
•  Input · Mobile number with +91 and sample ending 01470.

LINKS

Continue → 04_Verify_Code

04_Verify_Code

Confirm the phone number using a six-digit code.

MUST INCLUDE

•  Actions · Submit code · Resend code.
•  State · Sample code 042610 · 00:59 left · same masked phone ending 01470.

LINKS

Submit code → 05_Phone_Verified
Resend code stays on this screen

05_Phone_Verified

Recognize that phone verification succeeded.

MUST INCLUDE

•  Action · Continue.
•  Result · “Phone Number Verified” and confirmation artwork (Illustration_Phone_Verified).

LINKS

Continue → 06_Home

Browse and order

06_Home

Browse offers and find a product category.

MUST INCLUDE

•  Account · Hi, Rahul (Photo_Rahul) · Welcome to Nilkanth Medical Store.
•  Browse · Dental · Wellness · Homeo · Eye care · Deals of the Day (DATA · Catalogue) · More.
•  Offer · “Save extra on every order” (Photo_Pharmacy_Offer).
•  Search · Search Medicine & Healthcare products (Icon_Search).

LINKS

More → 07_Diabetes_Care
Shared navigation
Search and category shortcuts · entry only

07_Diabetes_Care

Compare the sample products within Diabetes Care.

MUST INCLUDE

•  Actions · Back (Icon_Back).
•  Categories · Sugar Substitutes (Photo_Sugar_Substitutes) · Juices & Vinegars (Photo_Juices_and_Vinegars) · Vitamins & Medicines (Photo_Vitamins_and_Medicines).
•  Products · Two distinct product rows from DATA · Catalogue. Show ratings (Icon_Rating).

LINKS

Sugar Free Gold → 08_Product_Detail
Back → 06_Home
Other entries · entry only

08_Product_Detail

Check package choices and add a sweetener to the cart.

MUST INCLUDE

•  Actions · Back (Icon_Back) · Add to cart (Icon_Add) · Go to Cart (Icon_Cart) · Notifications (Icon_Notifications).
•  Product · Sugar Free Gold Low Calories (DATA · Catalogue) · package sizes, ingredients entry, expiry and brand.
•  Reviews · 4.4 (Icon_Rating) · 923 ratings · 257 reviews · one review by Erric Hoffman, dated 5 Oct 2020.

LINKS

Add to cart or Go to Cart → 09_Cart
Notifications → 12_Notifications
Back → 07_Diabetes_Care

09_Cart

Review two items and check the payable total.

MUST INCLUDE

•  Actions · Add more (Icon_Add) · Back (Icon_Back) · Place Order · remove (Icon_Remove) · increase/decrease (Icon_Add, Icon_Decrease).
•  Order · Two products, quantities, prices and payment summary (DATA · Order).

LINKS

Add more or Back → 07_Diabetes_Care
Place Order → 10_Checkout
Remove both items → 14_Empty_Cart

10_Checkout

Confirm the delivery address and payment method.

MUST INCLUDE

•  Actions · Back (Icon_Back) · Add Address (Icon_Add) · edit address (Icon_Edit) · Pay Now.
•  Order · Two items and total from DATA · Order.
•  Selections · Home selected, Office available (DATA · Delivery addresses). Cash on Delivery is the sample method.

LINKS

Pay Now → 11_Order_Success
Back → 09_Cart
Address add/edit · entry only

11_Order_Success

Confirm the order and identify the invoice.

MUST INCLUDE

•  Action · Continue Order.
•  Result · “Thank you” (Illustration_Order_Success) · invoice #9DS69HS · tracking is available from My orders.

LINKS

Continue Order → 06_Home

Account and recovery

12_Notifications

Review and clear store updates.

MUST INCLUDE

•  Actions · Back (Icon_Back) · Clear all.
•  Updates · Order confirmed #9DS69HS · Delivery update · Coupon applied · Your cart is ready · Saved address updated.

LINKS

Back → entry screen
Clear all clears the list in place

13_Profile

Find the account and order services.

MUST INCLUDE

•  Account · Hi, Rahul (Photo_Rahul) · My Profile.
•  Entries · Edit Profile (Icon_Edit_Profile) · My orders (Icon_Orders) · Billing (Icon_Billing) · FAQ (Icon_FAQ).

LINKS

Shared navigation
Profile services · entry only

14_Empty_Cart

Recognize that the cart has no items.

MUST INCLUDE

•  State · “Whoops” · “Your cart is empty!” (Illustration_Empty_Cart).

LINKS

Back → 06_Home

15_Offline

Understand why the app cannot load and retry.

MUST INCLUDE

•  Action · Try again.
•  State · “No network connection” (Illustration_Offline).

LINKS

Try again → 06_Home

Fixed data & copy

Catalogue

06_Home · 07_Diabetes_Care · 08_Product_Detail · 09_Cart

•  Home deal · Daily Wellness Capsules · ₹112 · 4.2 (Photo_Wellness_Capsules).
•  Diabetes Care · Sugar Free Gold Low Calories · 500 pellets ₹106, 1,100 pellets ₹166, 3,000 pellets ₹252 · 500 selected (Photo_Sugar_Free_Gold).
•  Detail · Low-calorie tabletop sweetener · ingredients: see package · expires 25 Dec 2027 · brand Sugar Free.
•  Diabetes Care · Green Leaf Sweetener · one bottle ₹122.80 · 4.2 (Photo_Green_Leaf_Sweetener).

Order

09_Cart · 10_Checkout

•  1 × Sugar Free Gold, 500 pellets · ₹106.00. 1 × Green Leaf Sweetener · ₹122.80. Use Catalogue images.
•  Subtotal ₹228.80 · item discount −₹28.80 · coupon −₹15.00 · shipping free · total ₹185.00.

Delivery addresses

10_Checkout

•  Home · 14 Cedar Lane, Pune · phone ending 01470.
•  Office · 22 Market Road, Pune · phone ending 01470.

Deliver in your own Figma file

Fixed · Scope, content, named media, brand anchors and prototype links.

Yours · Layout, visual hierarchy, supporting palette, components and states.

Review covers content, data, media, prototype links, readability and visual coherence. Submit your editable Figma file link.

## 01 · Foundations

Medical Store · Foundations

Brand primary  #4157FF

Typeface

Overpass
