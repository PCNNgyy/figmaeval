# Bloom

Task `task-044` · Phone · 6 required screens

[Read-only Figma starter](https://www.figma.com/design/8zn2N4lwuF1DGp2pVphiuX/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Bloom — plant care app

Design the complete Bloom mobile app: a plant-care app where the user signs in, sees the local weather and the app’s care features on the home screen, keeps a garden of five plants with their status, reads a plant’s favored conditions, follows the week’s care schedule and points the camera at a plant to identify it.

Canvas 375 × 812, light mode only. 02_Home is one tall scrolling frame (375 × 1360). Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 6 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, and the healthy / needs-attention / ready-to-harvest / disabled semantics), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the main navigation and every business component as reusable components in your file.

5. Use the photos and icons from 04 · Media. People have no photos: use Avatar_Neutral or initials.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Sign_In

Goal: Sign in to Bloom with an email address.

MUST INCLUDE

• Actions: back · “Recovery Password” · “Sign In” · “Sign in with google” (Logo_Google) · “Sign Up for free”

• Copy: “Hello Again!” · “Welcome Back You’ve Been Missed!” · “Don’t have an account?”

• Fields: Email Address, filled with hello@example.com · Password, filled and masked, with a show / hide control (Icon_Eye)

LINKS

→ “Sign In” → 02_Home

02_Home

Goal: See local conditions and start a plant check.

MUST INCLUDE

• Actions: menu · notifications with an unread dot · scan entry

• Features: “All Features” · 4 feature cards, each with an image, a name and a line of copy

• Hero: Photo_Home_Hero

• Main navigation: current tab Home

• Plant categories: a horizontal category bar of 5 items; the selected one is labelled “Orchid”, the others are icon-only

• Promo: “Check your plant” · “Take photos, start diagnose diseases & get plant care tips” · “Diagnose” · Photo_Diagnose_Promo

• Search: “Search plants & Flowers” (Icon_Search)

• Location: “Your location” · Gampaha, Sri Lanka (Icon_Location)

• Weather: 23°C · “Gampaha ,Sri Lanka” · a rain-and-thunder condition indicator

LINKS

→ “Diagnose” → 06_Camera_Detector

→ scan entry → 06_Camera_Detector

→ tabs → 02 / 03

03_My_Garden_Plants

Goal: Review the plants in my garden and their status.

MUST INCLUDE

• Actions: menu · scan entry · per-plant delete (Icon_Trash) · per-plant open (Icon_Arrow_Right)

• Copy: “My Garden”

• Main navigation: current tab Garden

• Plants: 5 plants, each with a photo, a name and a status

• View: switch between “My Plants” and “Schedule” · current: My Plants

LINKS

→ Tomato → 04_Plant_Details

→ “Schedule” → 05_My_Garden_Schedule

→ tabs → 02 / 03

04_Plant_Details

Goal: Read a plant’s description and favored conditions, and add it to the garden.

MUST INCLUDE

• Actions: back · “Add to My Plants”

• Conditions: “Favored Conditions” · Water 250 ml (Icon_Water) · Sunlight Normal (Icon_Sunlight) · Fertilizer 70 ml (Icon_Fertilizer) · Humidity 54% (Icon_Humidity)

• Copy: “Solanum lycopersicum(Tomato)” · “Description” + the description text

• Hero: Photo_Tomato_Hero

LINKS

→ back → 03_My_Garden_Plants

05_My_Garden_Schedule

Goal: Follow the day’s plant-care schedule.

MUST INCLUDE

• Actions: menu · scan entry · add task (Icon_Add) · per-task edit (Icon_Edit) · per-task delete (Icon_Trash)

• Copy: “My Garden” · “Wednesday”

• Main navigation: current tab Garden

• Tasks: 3 tasks, each with an image, a name and a time

• View: “My Plants” / “Schedule” · current: Schedule

• Week strip: Mon 5 – Sun 11 · current: Wed 7

LINKS

→ “My Plants” → 03_My_Garden_Plants

→ tabs → 02 / 03

06_Camera_Detector

Goal: Point the camera at a plant and open what was detected.

MUST INCLUDE

• Actions: back · open the detected plant (Icon_Arrow_Right)

• Camera: a live camera view with a scan frame over it

• Copy: “Point your camera at Plant”

• Result: a detected-plant card — “Plant Komarika” · “Regal Do Lobo” · Photo_Detected_Plant

LINKS

→ back → 02_Home

→ detected-plant card → 04_Plant_Details

Navigation structure

• Entry: 01_Sign_In → 02_Home.

• Main navigation on 02, 03 and 05 — four tabs plus a centre scan action, in this order: Home (Icon_Home) → 02 · Garden (Icon_Garden) → 03 · centre scan (Icon_Scan) → 06 · Community (Icon_Community) · Profile (Icon_Profile). The current tab must match the frame. How it looks is yours.

• My Garden is one screen with two views switched in place: My Plants (03) and Schedule (05). Both share the same header and the same switch.

• Pushed screens with back: 04 and 06. Neither carries the main navigation.

• Community and Profile have no frame — leave those tabs inactive. There is no sign-up, notifications, search-results or settings screen: do not add frames beyond the 6.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Account & sign in

Email hello@example.com · password masked, 8 characters

“Hello Again!” · “Welcome Back You’ve Been Missed!”

“Recovery Password” · “Don’t have an account?” + “Sign Up for free”

Buttons: “Sign In” · “Sign in with google” (Logo_Google)

The original kit’s personal address is replaced by hello@example.com — use the address above.

Home

“Your location” · Gampaha, Sri Lanka

Weather: 23°C · “Gampaha ,Sri Lanka” · rain and thunder

Search placeholder: “Search plants & Flowers”

Category bar: 5 items, selected one labelled “Orchid”

Promo: “Check your plant” / “Take photos, start diagnose diseases & get plant care tips” / button “Diagnose”

All Features (4, in this order)

Diagnose — “Check your plant’s health” (Photo_Feature_Diagnose)

Identify — “Recognize a plant” (Photo_Feature_Identify)

IOT Watering — “Optimize watering for your plant” (Photo_Feature_Watering)

Reminders — “Stay on top of your plant care” (Photo_Feature_Reminders)

My plants (5, in this order)

Anthurium · Healthy (Photo_Plant_Anthurium)

Potato · Need Attention (Photo_Plant_Potato)

Ginger · Add Fertilizer (Photo_Plant_Ginger)

Tomato · Ready to harvest (Photo_Plant_Tomato)

Sunflower · Ready to harvest (Photo_Plant_Sunflower)

Plant details

Title: “Solanum lycopersicum(Tomato)” · hero Photo_Tomato_Hero

Description: “Tomato is a visually appealing and not only adds a touch of elegance to indoor spaces but also carries a positive and symbolic message of prosperity and well-being.”

Favored Conditions: Water 250 ml · Sunlight Normal · Fertilizer 70 ml · Humidity 54%

Button: “Add to My Plants” (the original kit left a “Sign In” label here — use “Add to My Plants”)

Schedule

Day: “Wednesday” · week strip Mon 5 · Tue 6 · Wed 7 · Thu 8 · Fri 9 · Sat 10 · Sun 11 · current Wed 7

Watering plants · 07.50 A.M. (Photo_Task_Watering)

Fertilizing plants · 09.10 A.M. (use a plant photo from 04 · Media)

Misting plants · 11.30 A.M. (Photo_Task_Misting)

Camera detector

Copy: “Point your camera at Plant”

Detected: “Plant Komarika” · “Regal Do Lobo” (Photo_Detected_Plant)

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Poppins

• Media: photos, icons, the Google logo, the neutral avatar

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, plant-status and disabled colors

• Type scale, spacing, radii, elevation

• All states: selected, pressed, disabled, error, checked, destructive

• Header, main navigation and every business component (plant card, feature tile, weather strip, schedule row, care-condition tile, camera overlay, category bar)

• The scroll rhythm of the long Home frame

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy

5. Visual quality & consistency of your own system

6. Component reuse

7. State design (selected tab, selected view, selected day, plant status, filled fields)

Deliverable: the link to your own Figma file containing the 6 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Bloom

Fixed: the brand primary color and the typeface below — they carry the Bloom identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (healthy, needs attention, ready to harvest, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#1F4E20

The Bloom brand color. Where and how much to use it is your decision.

Typeface

Poppins

Aa Bb Cc 0123456789  250 ml  54%

Use Poppins for all UI text (Regular / Medium / SemiBold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only. Home scrolls past the frame height — build it as one tall frame.
