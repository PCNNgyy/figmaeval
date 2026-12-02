# Bay Nine

Task `task-064` · Phone · 6 required screens

[Read-only Figma starter](https://www.figma.com/design/ihO7FU3j9d4XoYuyYxCTsi)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Bay Nine — car rental

Design the complete Bay Nine mobile app: an airport car-rental booking flow that shows the full trip price before payment and gives every renter a numbered bay to walk to on pickup day.

Canvas 390 × 844 (iPhone), light mode on a white background. Four of the eight frames are taller than the screen — build those as tall frames. The prototype does not need to scroll.

How to work

1. Build exactly the 8 frames below, named exactly as written.

2. Everything in “Must include” must appear on that frame. Where it sits and how it looks is your call.

3. The brand primary color and the typeface are fixed. Everything else — neutrals, surfaces, spacing, radii, and the states of every control — is yours to define and apply consistently.

4. 02 · Components gives only a default Button and a default Text Field. Build every other control, and every other state, from these and from Foundations.

5. Use the car photos, the two photographs and the line icons from 04 · Media. Do not redraw or replace them.

6. Copy and data must match “Fixed data” verbatim; where a frame says a value is a sample, keep the sample.

Frames · goals · must include · links

Frame names are fixed. Must-include lists say what has to be there, not how to lay it out.

01_Welcome

Goal: Open the app and choose how to enter.

MUST INCLUDE

• Hero: Photo_Welcome_Keys across the top of the screen

• Wordmark: the “9” numeral in a rounded plate plus “Bay Nine”

• Headline: “Your car, in a numbered bay.”

• Promises: “See the full trip price before you pay.” and “Get your bay number the day before you land.”, each with an icon

• Actions: “Sign in”, “Create account”, “Continue without an account”

• Legal: “By continuing you accept the Terms and the Privacy notice.”

LINKS

→ any action → 04_Results

04_Results

Goal: Compare cars and pick one.

MUST INCLUDE

• Header: back “Search” · action “Edit search”

• Title: “6 cars at LIS”

• Trip tag: Pick up “Fri 16 Oct, 10:30” · Return “Tue 20 Oct, 10:30” · Where “LIS T1, car park P2” · Class “Choose below”

• Controls: “Sort: Lowest total” and “Filters”

• Price note: “Totals cover 4 days with taxes, the €22.00 airport fee and mandatory fees.”

• Six result cards, each with class, model, specs, differentiator, “Total · 4 days”, the total figure, the per-day line with deposit, “Select” and the cancellation line

• Footer: “Models shown are examples. You get the class, or a similar car. Prices are sample data.”

LINKS

→ back → 01_Welcome

→ a card → 05_Car_Detail

05_Car_Detail

Goal: Read one car in full and continue.

MUST INCLUDE

• Header: back “6 cars at LIS”

• Class pill “Compact SUV” · title “Nissan Qashqai or similar” · specs “5 seats · 3 bags · Automatic · Petrol”

• Stage: Photo_Car_Compact_SUV

• Price: “Total · 4 days” · “€196.00” · “Taxes and fees included · €49.00 / day”

• Included: 4 lines — kilometres, cover and excess, full-to-full, second keys

• Deposit: the €600 paragraph

• Pick up: heading “Pick up at Lisbon Airport (LIS)” and 3 numbered steps

• Renter ratings: 4.4 · “out of 5 · 312 ratings (sample data)” · five bars 54/28/10/5/3 % · the downside line

• Cancellation: “Free cancellation until Thu 15 Oct, 10:30”

• Sticky total: “Total · 4 days” · “€196.00” · “See price breakdown” · “Continue”

LINKS

→ back → 04_Results

→ “Continue” → 06_Protection

06_Protection

Goal: Choose protection and extras.

MUST INCLUDE

• Header: back “Car” · title “Protection and extras”

• Summary: Photo_Car_Compact_SUV · “Nissan Qashqai or similar · 4 days”

• Intro: the paragraph ending “Shown here: reduced excess and a phone mount.”

• Protection: 3 options — Basic cover (included), Reduced excess €32.00, Zero excess €56.00 — each with its description

• Excess explainer: the paragraph beginning “Excess is what you pay if the car is damaged.”

• Extras: Child seat €32.00, Additional driver €36.00, Phone mount €12.00, each with its description

• Sticky total: “Total · 4 days” · “€240.00” · “See price breakdown” · “Continue”

LINKS

→ back → 05_Car_Detail

→ “Continue” → 09_Pickup_Day

09_Pickup_Day

Goal: Find the car at the airport.

MUST INCLUDE

• Greeting: “Good morning, Martin.” and the flight line

• Bay tag: “Bay” and “9”, car park, level and terminal, plate “58-TL-21”, class with model, pick up and return times

• Primary action: “Unlock with app”

• Note: “Unlock works within 10 m of the car. No signal? The keys are in the cup holder.”

• Walk: “Walk to Bay 9, about 6 min” · Photo_Car_Park_Bay · the caption · 3 numbered steps

• Branch: “Call the branch” and “Message” · “Lisbon Airport (LIS) · Open until 00:00”

• Tab bar with Home current

LINKS

→ tabs → 09 / 10

→ “View tag” from 10 → 09_Pickup_Day

10_Trips

Goal: See this trip and past rentals.

MUST INCLUDE

• Title “Trips”

• Status: “Licence checked (Germany)” and “Payment card: Visa ending 4417”

• Views: “Upcoming” selected / “Past”

• Upcoming: one trip card — “Lisbon Airport (LIS)” · “Fri 16 Oct – Tue 20 Oct” · “Compact SUV, Nissan Qashqai or similar” · “Bay 9 · €240.00” · “View tag”

• Past: two trip cards — Frankfurt with “€96.00” and Porto with “€84.00”, each with “Book again”

• Tab bar with Trips current

LINKS

→ tabs → 09 / 10

Navigation structure

• Entry: 01_Welcome → 04_Results.

• 09_Pickup_Day and 10_Trips both carry the bottom tab bar with Home / Trips / Account — three tabs, and the current one is shown in each frame.

• The booking flow is 04 → 05 → 06 → 09. Each step keeps a back link to the one before it; the sticky total on 05 and 06 is a fixed footer.

• There is no Account, Profile, Search-results-map, payment or confirmation frame. Leave those out.

• 04, 05, 06 and 09 are taller than 844 — build them as tall frames, do not shrink the type to fit.

Fixed data & copy

Use these values verbatim. This brief wins over anything you remember about the brand.

Brand

The app is called Bay Nine. The mark is the numeral “9” in a small rounded plate, set beside the wordmark.

Status bar time on every frame: 9:41

Phone frame: 390 × 844, white page background.

Welcome (01)

“Your car, in a numbered bay.”

“See the full trip price before you pay.”

“Get your bay number the day before you land.”

“Sign in” · “Create account” · “Continue without an account”

“By continuing you accept the Terms and the Privacy notice.”

Results (04)

“6 cars at LIS” · “Edit search” · “Sort: Lowest total” · “Filters”

Pick up “Fri 16 Oct, 10:30” · Return “Tue 20 Oct, 10:30”

Where “LIS T1, car park P2” · Class “Choose below”

“Totals cover 4 days with taxes, the €22.00 airport fee and mandatory fees.”

The six cars

Economy · Volkswagen Polo or similar · 4 seats · 2 bags · Manual · Petrol · “Easy to park. Small boot for 2 soft bags.” · €118.00 · €29.50 / day · Deposit €300

Compact · Volkswagen Golf or similar · 5 seats · 3 bags · Manual · Petrol · “Fits 3 cabin bags. Gears are manual.” · €148.00 · €37.00 / day · Deposit €400

Compact SUV · Nissan Qashqai or similar · 5 seats · 3 bags · Automatic · Petrol · “Automatic and higher seats, good for the Sintra hills.” · €196.00 · €49.00 / day · Deposit €600

Estate · Mercedes E-Class Estate or similar · 5 seats · 5 bags · Automatic · Diesel · “Largest boot in the range: 5 bags.” · €214.00 · €53.50 / day · Deposit €600

Electric · Tesla Model 3 or similar · 5 seats · 3 bags · Automatic · up to 490 km · “Charged to at least 80% at pickup. Cable included.” · €232.00 · €58.00 / day · Deposit €800

Premium · BMW 5 Series or similar · 5 seats · 3 bags · Automatic · Diesel · “Leather seats, built-in navigation, adaptive cruise.” · €338.00 · €84.50 / day · Deposit €1,200

Every card: “Total · 4 days” · “Select” · “Free cancellation until Thu 15 Oct, 10:30”

Footer: “Models shown are examples. You get the class, or a similar car. Prices are sample data.”

Car detail (05)

Class “Compact SUV” · “Nissan Qashqai or similar” · “5 seats · 3 bags · Automatic · Petrol”

“Total · 4 days” · “€196.00” · “Taxes and fees included · €49.00 / day”

Included: “Unlimited kilometres” · “Basic cover for collision and theft, excess €1,200” · “Full to full: pick up full, return full” · “Second set of keys at the bay, 24 h roadside help”

“€600 is held on your card at pickup. We release it within 7 days of return. Reduced excess lowers it to €300.”

Steps: “Follow signs to Parking P2” / “From arrivals, the signs are green.” — “Walk to P2, level 0” / “About 6 min from the arrivals hall.” — “Find your bay number” / “Keys are in the car, or unlock with the app.”

“4.4” · “out of 5 · 312 ratings (sample data)” · 5 stars 54% · 4 stars 28% · 3 stars 10% · 2 stars 5% · 1 star 3%

“Most mentioned downside: the boot is smaller than it looks.”

Sticky: “€196.00” · “See price breakdown” · “Continue”

Protection (06)

“Protection and extras” · “Nissan Qashqai or similar · 4 days”

“Basic cover is included. Nothing else is added unless you choose it. Shown here: reduced excess and a phone mount.”

“Basic cover” / “Included” / “Collision and theft. Excess €1,200. Deposit €600.”

“Reduced excess” / “€32.00 for 4 days” / “Adds glass and tyres. Excess €300. Deposit €300.”

“Zero excess” / “€56.00 for 4 days” / “Adds mirrors, underbody and lost keys. Excess €0. Deposit €150.”

“Excess is what you pay if the car is damaged. No level covers fuel, fines, tolls or interior damage from misuse.”

Extras: “Child seat” €32.00 “Group 1, 9 to 18 kg. Fitted at the bay.” · “Additional driver” €36.00 “They show a valid licence at pickup.” · “Phone mount” €12.00 “Clips to the air vent. Use your own phone for navigation.”

Sticky: “€240.00” · “See price breakdown” · “Continue”

Pickup day (09)

“Good morning, Martin.”

“Flight LH 1166 landed 09:55. Your car is ready.”

Bay “9” · “Car park P2” · “Level 0, Lisbon Airport T1”

Plate “58-TL-21” · Class “Compact SUV” / “Nissan Qashqai or similar”

Pick up “Today, 10:30” · Return “Tue 20 Oct, 10:30”

“Unlock with app”

“Unlock works within 10 m of the car. No signal? The keys are in the cup holder.”

“Walk to Bay 9, about 6 min” · “Bays are numbered on the ground. Look for 9 and plate 58-TL-21.”

Steps: “Leave arrivals” / “Follow the green signs to Parking P2.” — “Enter P2, level 0” / “Cross at the zebra crossing outside door 4.” — “Walk to Bay 9” / “Your plate is 58-TL-21.”

“Call the branch” · “Message” · “Lisbon Airport (LIS) · Open until 00:00”

Tabs: “Home” (current) · “Trips” · “Account”

Trips (10)

“Trips” · “Licence checked (Germany)” · “Payment card: Visa ending 4417”

Views: “Upcoming” (selected) / “Past”

Upcoming: “Lisbon Airport (LIS)” · “Fri 16 Oct – Tue 20 Oct” · “Compact SUV, Nissan Qashqai or similar” · “Bay 9 · €240.00” · “View tag”

Past: “Frankfurt Airport (FRA)” · “Sat 14 Mar – Tue 17 Mar 2026” · “Compact, Volkswagen Golf or similar” · “€96.00” · “Book again”

Past: “Porto Campanhã station” · “Sun 6 Jul – Wed 9 Jul 2025” · “Economy, Volkswagen Polo or similar” · “€84.00” · “Book again”

Tabs: “Home” · “Trips” (current) · “Account”

Media in 04

Photo_Car_Economy · Photo_Car_Compact · Photo_Car_Compact_SUV · Photo_Car_Estate · Photo_Car_Electric · Photo_Car_Premium

Photo_Welcome_Keys (01 hero) · Photo_Car_Park_Bay (09 walk)

Which car photo goes on which card is fixed by the class name. The two photographs are fixed crops.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color #0D6670 + Inter

• Media: the six car photos, the two photographs, the 39 line icons

• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every frame

• All other colors: neutrals, text, surfaces, semantic and state colors

• Type scale, spacing, radii and elevation

• All states: selected chip, selected tab, selected option card, checked extra, current step

• Headers, the tab bar, chips, control chips, the result tag, the trip tag and the sticky total

• The wordmark lock-up and the deposit / excess visual treatment

How it is evaluated

Your file is compared with this brief on these points, in this order.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long screens (04, 05, 06, 09)

5. Visual quality & consistency of your own design decisions

6. Component reuse (one result card across all six cars, one step item across both step lists)

7. State design (selected vs unselected on chips, tabs, protection options and extras)

Deliverable: the link to your own Figma file with all 8 frames, named exactly as listed.

## 01 · Foundations 视觉规范

Foundations · Bay Nine

Fixed: the brand primary color and the typeface — they carry the Bay Nine identity. Everything else is yours to define and apply consistently: neutrals, text and surface colors, semantic colors, spacing, radii, elevation, and the states of every component you build.

Brand color

Brand primary

#0D6670

The Bay Nine brand color — the bay-number plate, primary buttons and the active tab. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789   €196.00   Bay 9   58-TL-21

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 390 × 844 (iPhone). Light mode only, on a white page background. Results, Car detail, Protection and Pickup day scroll past the frame height — build those as tall frames.
