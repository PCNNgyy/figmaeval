# Pharma One

Task `task-058` · Web · 4 required screens

[Read-only Figma starter](https://www.figma.com/design/FiQW6OGegcfSkjsA9IopL0/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Pharma One — pharmacy management dashboard

Design the complete Pharma One desktop dashboard: a pharmacy-management web app where the owner reads a quick overview of the inventory, reviews the December sales report, opens one medicine group and configures the application.

Canvas 1280 × 720 (desktop web). A fixed dark navy sidebar on the left, a fixed header on top, and a light content area. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 4 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (the dark sidebar, neutrals, text, surfaces, table rows, and the good / shortage / info / disabled semantics), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button and a default Text Field. This is a desktop web app, so there is no platform shell — design the sidebar, the header, the breadcrumb, the tables, the filters and every other state and business component as reusable components in your file.

5. Use the logo, the illustration and the icons from 04 · Media. People have no photos: use Avatar_Neutral or initials.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Dashboard

Goal: Read a quick overview of the whole inventory.

MUST INCLUDE

• Alert cards: “Inventory Status” Good (Icon_Inventory_Status) + “View Detailed Report” · “Medicines Available” 298 (Icon_Medicines) + “Visit Inventory” · “Medicine Shortage” 01 (Icon_Shortage) + “Resolve Now” · “Revenue : Jan 2022” Rs. 8,55,875 (Icon_Revenue) + “View Detailed Report”

• Header: the shared header (search, greeting, date and clock, language, Download Report, user)

• Page title: “Dashboard” · “A quick data overview of the inventory.”

• Sidebar: the shared sidebar · current item Dashboard

• Stat panels: 4 panels — “Inventory”, “Quick Report” (January 2022), “My Pharmacy” and “Customers” — each with two figures and a link out

LINKS

→ sidebar Inventory → 03_Medicine_Group_Details

→ sidebar Reports → 02_Sales_Report

→ sidebar Configuration → 04_Configuration

→ “Visit Inventory” → 03_Medicine_Group_Details

→ “Go to Configuration” → 04_Configuration

02_Sales_Report

Goal: Review the pharmacy’s sales over a date range.

MUST INCLUDE

• Chart: “Sales Made” · y axis 0 / 50 / 100 / 150 / 200 · x axis 1 Dec · 8 Dec · 16 Dec · 31 Dec · one highlighted point reading 146

• Filters: “Date Range” 01 December 2021 - 31 December 2021 · “Medicine Group” - Select Group - · “User Name” - Select User Name -

• Header: the shared header

• Page title: breadcrumb “Reports” › “Sales Report” · “Sales related report of the pharmacy.”

• Sidebar: the shared sidebar · Reports expanded · current item Sales Report

• Table: columns “Order ID” and “Date & Time” · 8 rows

LINKS

→ sidebar Dashboard → 01_Dashboard

→ sidebar Inventory → 03_Medicine_Group_Details

→ sidebar Configuration → 04_Configuration

03_Medicine_Group_Details

Goal: Review the medicines inside one group.

MUST INCLUDE

• Actions: “Add Medicine” · “Delete Group” · search field “Search for Medicine”

• Header: the shared header

• Page title: breadcrumb “Inventory” › “Medicine Groups” › “Generic Medicine (02)” · “Detailed view of a medicine group.”

• Sidebar: the shared sidebar · Inventory expanded · current item Medicine Groups

• Table: columns “Medicine Name”, “No of Medicines” and “Action” · 2 rows, each ending in “Remove from Group”

LINKS

→ sidebar Dashboard → 01_Dashboard

→ sidebar Reports → 02_Sales_Report

→ sidebar Configuration → 04_Configuration

04_Configuration

Goal: Configure the branding, the pages and the owner account.

MUST INCLUDE

• Branding: “Branding” · “Pharmacy Name” empty with the placeholder “Enter Name” · “Pharmacy ID” PH349TY228

• Header: the shared header

• Owner: “Owner” · “Owner Name” empty with the placeholder “Enter Name” · “Email ID” user@mail.com

• Page title: “Configurations” · “Configure your pharmacy application.”

• Pages table: “+ Add a New Page” · columns “Page” and “Action” · 6 rows, each ending in “+ Add Sub Page”

• Sidebar: the shared sidebar · current item Configuration

LINKS

→ sidebar Dashboard → 01_Dashboard

→ sidebar Inventory → 03_Medicine_Group_Details

→ sidebar Reports → 02_Sales_Report

Navigation structure

• The app is one shell: a fixed dark sidebar on the left and a fixed header on top. Only the content area changes between the 4 frames — the sidebar and the header are identical on all of them except for the current item.

• Sidebar order: Dashboard → 01 · Inventory (sub-items “List of Medicines” and “Medicine Groups” → 03) · Reports (sub-items “Sales Report” → 02 and “Payments Report”) · Configuration → 04 · Contact Management · Notifications (badge 01) · Chat with Visitors. Sub-items are only visible when their parent is expanded, which happens on 03 (Inventory) and 02 (Reports).

• The sidebar also carries a footer block: Application Settings · Covid -19 · Get Technical Help (Get Technical Help is absent on 02_Sales_Report) · “Powered by Pharma One © 2022” · “v 1.1.2”.

• Items without a frame — List of Medicines, Payments Report, Contact Management, Notifications, Chat with Visitors, Application Settings, Covid -19, Get Technical Help — stay inactive.

• There is no login, medicine-detail, customer or user-management screen: do not add frames beyond the 4.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Shared header (identical on all 4 frames)

Search placeholder: “Search for anything here..” (Icon_Search is yours to draw)

Greeting: “Good Morning” · date “14 January 2022” · clock “22:45:04”

Language: “English (US)” (Icon_Translate)

Action: “Download Report” (on 01 and 02)

User: Nadia Perera · “Super Admin” · Avatar_Neutral

The original kit used the author’s own name here — use Nadia Perera.

Shared sidebar

Brand: Logo_Pharma_One · “Pharma One”

Items: Dashboard · Inventory · Reports · Configuration · Contact Management · Notifications (01) · Chat with Visitors

Footer: Application Settings · Covid -19 · Get Technical Help · “Powered by Pharma One © 2022” · “v 1.1.2”

The original kit credited the author in the footer line — use “Powered by Pharma One © 2022”.

Dashboard alert cards

Inventory Status · Good · “View Detailed Report”

Revenue : Jan 2022 · Rs. 8,55,875 · “View Detailed Report”

Medicines Available · 298 · “Visit Inventory”

Medicine Shortage · 01 · “Resolve Now”

Dashboard stat panels

Inventory — “Total no of Medicines” 298 · “Medicine Groups” 24 · “Go to Configuration”

Quick Report — January 2022 · “Qty of Medicines Sold” 70,856 · “Invoices Generated” 5,288 · “Go to Configuration”

My Pharmacy — “Total no of Suppliers” 04 · “Total no of Users” 05 · “Go to User Management”

Customers — “Total no of Customers” 845 · “Frequently bought Item” Adalimumab · “Go to Customers Page”

Sales report

Filters: Date Range “01 December 2021 - 31 December 2021” · Medicine Group “- Select Group -” · User Name “- Select User Name -”

Chart “Sales Made”: y 0–200 in steps of 50 · x 1 Dec, 8 Dec, 16 Dec, 31 Dec · highlighted value 146

Order IDs, newest last: 2485855848598 · 2485855848577 · 2485855848563 · 2485855848599 · 2485855848568 · 2485855848567 · 2485855848564 · 2485855848544

Dates & times, in the same order: 01 Dec 2021 10:25 · 02 Dec 2021 18:25 · 03 Dec 2021 18:25 · 05 Dec 2021 18:25 · 09 Dec 2021 18:25 · 10 Dec 2021 18:25 · 15 Dec 2021 18:25 · 21 Dec 2021 18:25

Medicine group details

Group: “Generic Medicine (02)”

Augmentin 625 Duo Tablet · 22 · “Remove from Group”

Azithral 500 Tablet · 08 · “Remove from Group”

Actions: “Add Medicine” · “Delete Group” · search “Search for Medicine”

Configurations

Branding: “Pharmacy Name” empty (“Enter Name”) · “Pharmacy ID” PH349TY228

Owner: “Owner Name” empty (“Enter Name”) · “Email ID” user@mail.com

Pages, in this order: Dashboard · Inventory · Reports · Configuration · Contact Management · Notifications — every row has “+ Add Sub Page”

Action: “+ Add a New Page”

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Sidebar structure, header content and links

• All data and copy

• Brand primary color + Poppins

• Media: the logo, the stat icons, the neutral avatar

• Default Button, default Text Field

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: the dark sidebar, neutrals, text, surfaces, table rows, status colors

• Type scale, spacing, radii, elevation

• All states: current sidebar item, expanded sidebar group, hover and pressed rows, empty and filled fields, disabled

• The sidebar, header, breadcrumb and every business component (stat card, alert card, data table, filter field, chart panel)

• Chart styling and the icons that are not in 04 · Media (sidebar icons, search, chevrons)

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy and density on a 1280-wide canvas

5. Visual quality & consistency of your own system

6. Component reuse (one sidebar, one header, one table)

7. State design (current and expanded sidebar items, empty fields, status colors)

Deliverable: the link to your own Figma file containing the 4 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Pharma One

Fixed: the brand primary color and the typeface below — they carry the Pharma One identity. Everything else is yours to define and apply consistently: the dark navy shell, neutrals and grays, text colors, surfaces and backgrounds, semantic colors (good, shortage, info, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#F0483E

The Pharma One brand color. Where and how much to use it is your decision.

Typeface

Poppins

Aa Bb Cc 0123456789  Rs. 8,55,875  298

Use Poppins for all UI text (Regular / Medium / SemiBold / Bold available).

Canvas: 1280 × 720 (desktop web). Light content on a dark navy shell.
