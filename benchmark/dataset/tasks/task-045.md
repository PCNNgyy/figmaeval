# Bloveed

Task `task-045` · Phone · 14 required screens

[Read-only Figma starter](https://www.figma.com/design/YbB5NjbYnu3NkMtEl4LZMP/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Bloveed — blood donation app

Design the complete Bloveed mobile app: a blood donation network where Fahim Ekan registers, finds donors near him, reads a donor’s details, posts his own request for blood and keeps his donor profile up to date.
Canvas 414 × 896, light mode only. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 14 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links. A card that names several frames lists what they share and how each one differs.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, semantic colors (available, urgent, selected, disabled)), plus type scale, spacing, radii and elevation, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the main navigation, selection controls and every business component as reusable components in your file.
5. Use the the logo, the home banner, the map and icons from 04 · Media; names in parentheses are component names on that page. People have no photos: use Avatar_Neutral for the account holder and every donor.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit. “Entry only” means the control is shown but not linked.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Splash

Goal: Recognize the app while it loads.

MUST INCLUDE

• Brand: Logo_Bloveed · “Dare To Donate” · “By Bloveed”

LINKS

→ after loading → 02_Onboarding_Find

02_Onboarding_Find · 03_Onboarding_Request

Goal: Learn what the app does in two steps.

MUST INCLUDE

• Actions: Skip · Next
• Copy 02: “Find Blood Donors” and its one-paragraph explanation from Fixed data
• Copy 03: “Post A Blood Request” and its one-paragraph explanation from Fixed data
• Illustration: each step keeps its own artwork
• Progress: step 1 or 2 of 3

LINKS

→ Next → the following step
→ Skip → 04_Onboarding_Start

04_Onboarding_Start

Goal: Choose to log in or register.

MUST INCLUDE

• Actions: LOG IN · REGISTER
• Copy: “Dare To Donate” · “You can donate for ones in need and request blood if you need.”
• Progress: step 3 of 3

LINKS

→ LOG IN → 05_Log_In
→ REGISTER → 06_Register

05_Log_In

Goal: Sign in to an existing account.

MUST INCLUDE

• Actions: LOG IN · Forgot Password? · “Don’t have an account? Register Now.”
• Brand: “Dare To Donate”
• Fields: email fahim@example.com (Icon_Mail) · password, masked (Icon_Lock)

LINKS

→ LOG IN → 07_Home
→ Register Now → 06_Register
→ Forgot Password: entry only

06_Register

Goal: Create a donor account.

MUST INCLUDE

• Actions: REGISTER · “Already have an account? Log In.”
• Brand: “Dare To Donate”
• Fields: Fahim Ekan (Icon_User) · fahim@example.com (Icon_Mail) · password, masked (Icon_Lock) · +8801628162522 (Icon_Phone) · blood type O+ (Icon_Blood_Drop) · Chittagong, BD. (Icon_Location)

LINKS

→ REGISTER → 07_Home
→ Log In → 05_Log_In

07_Home

Goal: Reach every service and the newest requests.

MUST INCLUDE

• Banner: Illustration_Home_Banner
• Main navigation: current tab Home · notifications entry (Icon_Notification)
• Requests: “Donation Request” · the newest request from Fixed data with name, blood type, hospital, time and a Donate action
• Services: Find Donors (Icon_Donate) · Donates (Icon_Blood_Drop) · Order Bloods (Icon_Doctor) · Assistant (Icon_Announce) · Report (Icon_Report) · Campaign (Icon_Schedule)

LINKS

→ Find Donors → 08_Find_Donors
→ Donation Request → 10_Donation_Requests
→ tabs → 07 / 08 / — / 13
→ other services, notifications, Donate: entry only

08_Find_Donors

Goal: Browse donors nearby.

MUST INCLUDE

• Actions: search (Icon_Search)
• Copy: “Find Donors”
• Donors: the 6 donors in Fixed data, each with Avatar_Neutral, name, blood type and location (Icon_Map_Pin)
• Main navigation: current tab Search

LINKS

→ a donor → 09_Donor_Details
→ search → 11_Search_Filters
→ tabs

09_Donor_Details

Goal: Read one donor and ask for blood.

MUST INCLUDE

• Actions: back (Icon_Back) · Call Now (Icon_Person_Call) · Request (Icon_Share)
• Copy: “Find Donors”
• Donor: Mir Hamza · AB+ · Mirpur 10, Dhaka · +8801628162522 · “6 Times Donated” · “Blood Type - AB+” · Avatar_Neutral
• Location: Map_Donor_Location with a pin (Icon_Location_Pin) and directions (Icon_Directions)
• Other donors: the rest of the list from Fixed data stays reachable

LINKS

→ back → 08_Find_Donors
→ Request → 12_Create_Request
→ Call Now: entry only

10_Donation_Requests

Goal: See every open request.

MUST INCLUDE

• Actions: back (Icon_Back) · Donate on each request
• Copy: “Donation Request”
• Requests: the 4 requests in Fixed data, each with “Name”, donor name, blood type, “Location”, hospital, time and Donate

LINKS

→ back → 07_Home
→ Donate: entry only

11_Search_Filters

Goal: Filter the donor list.

MUST INCLUDE

• Actions: back (Icon_Back) · Apply
• Copy: “Search” · “Filters”
• Blood type: A+ · A- · B+ · B- · O+ · AB+ · AB-
• Search: “Search” field (Icon_Search)
• Type: “Location” · “Blood Bank” · “Donors”

LINKS

→ back → 08_Find_Donors
→ Apply → 08_Find_Donors

12_Create_Request · 13_Request_Sent

Goal: Post a request for blood, and confirm it was posted.

MUST INCLUDE

• Actions: back (Icon_Back) · Request (Icon_Arrow_Right)
• Confirmation: 13 only — “Blood is successfully requested.”
• Copy: “Create A Request”
• Fields: City (Icon_City) · Hospital (Icon_Doctor) · Blood Type (Icon_Blood_Drop) · Mobile (Icon_Phone) · “Add a note” (Icon_Note)

LINKS

→ back → 09_Donor_Details
→ Request → 13_Request_Sent
→ 13 back → 07_Home

14_Profile

Goal: Keep the donor profile up to date.

MUST INCLUDE

• Account: Fahim Ekan · Chittagong, Bangladesh · Avatar_Neutral · edit (Icon_Edit)
• Actions: back (Icon_Back) · Call Now (Icon_Person_Call) · Request (Icon_Share)
• Main navigation: current tab Account
• Settings: “Available for donate” with a switch, on · Invite a friend (Icon_Invite) · Get help (Icon_Help) · Sign out (Icon_Sign_Out)
• Stats: “Blood Type” A+ · “Donated” 05 · “Requested” 02

LINKS

→ back → 07_Home
→ tabs
→ every settings row: entry only

Navigation structure

• Start: 01_Splash → 02_Onboarding_Find → 03_Onboarding_Request → 04_Onboarding_Start → 05_Log_In or 06_Register → 07_Home. Skip on 02 and 03 jumps to 04.
• Donors: 07_Home → 08_Find_Donors → 09_Donor_Details; 08_Find_Donors → 11_Search_Filters and back.
• Requests: 07_Home → 10_Donation_Requests; 09_Donor_Details → 12_Create_Request → 13_Request_Sent → 07_Home.
• Main navigation on 07, 08 and 14 — four tabs in this order: Home (Icon_Home) · Search (Icon_Search) · Report (Icon_Chart) · Account (Icon_Account). The current tab must match the frame; Report is entry only. How it looks is yours.
• Pushed screens with back: 09, 10, 11, 12, 13, 14. 01–06 have no main navigation.
• There is no report, assistant, campaign, order-blood or notifications screen — do not add frames beyond the 14.

Fixed data & copy

Use these values verbatim. Blood types are written “A+”, “AB-” and so on.

Account

Fahim Ekan · Chittagong, Bangladesh · Avatar_Neutral
Email fahim@example.com · password masked · Mobile +8801628162522
Blood Type A+ · Donated 05 · Requested 02 · Available for donate, on
Registration blood type: O+ · registration location: Chittagong, BD.

Onboarding copy

Step 1 — “Find Blood Donors”: “Search donors near you by blood type and city, and see how often they have donated.”
Step 2 — “Post A Blood Request”: “Tell the network which hospital needs blood and which type, and reach every nearby donor at once.”
Step 3 — “Dare To Donate”: “You can donate for ones in need and request blood if you need.”

Donors (08, 09)

Yasin Hossain · A+ · Mohammedpur, Dhaka
Mohammed Sami · AB+ · Mirpur 10, Dhaka
Rahimun Islam · B- · Chittagong
Rumana Akter · O+ · Lakshmipur
Jubayer Ahmed · A+ · Mohammedpur, Dhaka
Hayma Samia · AB+ · Dhanmondi, Dhaka
Detail donor: Mir Hamza · AB+ · Mirpur 10, Dhaka · +8801628162522 · 6 Times Donated
Every donor uses Avatar_Neutral and the phone number +8801628162522

Donation requests (07, 10)

Amir Hamza · B+ · Hertford British Hospital · 5 Min Ago
Abdul Qader · B+ · Apollo Hospital · 16 Min Ago
Irfan Hasan · B+ · Square Hospital · 45 Min Ago
Kamrul Islam · B+ · Popular Hospital · 59 Min Ago
The newest request is the one shown on 07_Home

Search & request

Blood types: A+ · A- · B+ · B- · O+ · AB+ · AB-
Search types: Location · Blood Bank · Donors
Create a request: City · Hospital · Blood Type · Mobile · “Add a note”
Confirmation: “Blood is successfully requested.”

What is fixed · what is yours

Fixed (given)

• Frame list and exact names
• Must-include content per frame (what, not how)
• Navigation structure and links
• All data and copy
• Brand primary color + Poppins
• Media: logo, home banner, map, icons, neutral avatar
• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, semantic and supporting colors
• Type scale, spacing, radii, elevation
• All states: current tab, selected blood type, switch on, filled form, confirmation
• Headers, main navigation, selection controls and all business components
• Donor-card, service-tile and map-panel styling

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse
7. State design (current tab, selected blood type and search type, availability switch on, filled request form, confirmation message)

Deliverable: the link to your own Figma file containing the 14 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Bloveed

Fixed: the brand primary color and the typeface below — they carry the Bloveed identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (available, urgent, selected, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#FF2156

The Bloveed brand color. Where and how much to use it is your decision.

Typeface

Poppins

Aa Bb Cc 0123456789  A+  5 Min Ago

Use Poppins for all UI text (Regular / Medium / SemiBold / Bold available).

Canvas: 414 × 896 (iPhone 11). Light mode only.
