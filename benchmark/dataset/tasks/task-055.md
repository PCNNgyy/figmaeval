# Mono

Task `task-055` · Phone · 12 required screens

[Read-only Figma starter](https://www.figma.com/design/n8xw6gU3RrfBJLkmnXW4cW/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Mono — income & expense tracker

Design the complete Mono mobile app: a personal finance tracker where Enjelin Morgeana watches her balance, reads her spending statistics, works through her wallet and upcoming bills, logs a new expense and pays a subscription.
Canvas 414 × 896, light mode only. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 12 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links. A card that names several frames lists what they share and how each one differs.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, income and expense colors, semantic colors (success, pending, disabled)), plus type scale, spacing, radii and elevation, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the main navigation, selection controls and every business component as reusable components in your file.
5. Use the illustrations, merchant logos and icons from 04 · Media; names in parentheses are component names on that page. People have no photos: use Avatar_Neutral for the account holder and the transfer contacts; the two 3D characters are illustrations.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit. “Entry only” means the control is shown but not linked.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Onboarding

Goal: Understand what Mono does.

MUST INCLUDE

• Actions: Get Started · “Already have account? Log In”
• Copy: “Spend Smarter Save More”
• Illustration: Illustration_Character_Onboarding

LINKS

→ Get Started → 02_Home
→ Log In: entry only

02_Home

Goal: See the balance and recent activity.

MUST INCLUDE

• Account: “Good afternoon,” · Enjelin Morgeana · notifications entry
• Balance: “Total Balance” $ 2,548.00 (Icon_Chevron_Down) · “Income” $ 1,840.00 · “Expenses” $ 284.00
• Contacts: “Send Again” · See all · 5 contacts with Avatar_Neutral
• Main navigation: current tab Home · add entry (Icon_Add)
• Transactions: “Transactions history” · See all · the 4 transactions in Fixed data, each with merchant logo, name, signed amount and date

LINKS

→ Upwork → 07_Transaction_Income
→ Transfer → 08_Transaction_Expense
→ add → 09_Add_Expense
→ tabs → 02 / 03 / 04 / 12
→ See all, notifications, contacts: entry only

03_Statistics

Goal: Read the spending trend.

MUST INCLUDE

• Actions: back (Icon_Chevron_Left) · download (Icon_Download) · sort (Icon_Sort)
• Chart: a line chart over Jan–Dec with a $1,230 marker on May
• Copy: “Statistics”
• Main navigation: current tab Statistics
• Period: Day (current) · Week · Month · Year · type selector “Expense” (Icon_Chevron_Down)
• Top spending: “Top Spending” · Starbucks - $ 150.00 · Jan 12, 2022 — Transfer - $ 85.00 · Yesterday — Youtube - $ 11.99 · Jan 16, 2022

LINKS

→ Transfer → 08_Transaction_Expense
→ tabs
→ download, sort, period, type: entry only

04_Wallet_Transactions · 05_Wallet_Bills

Goal: Switch between recent money and upcoming bills.

MUST INCLUDE

• Actions: Add (Icon_Plus) · Pay (Icon_QR) · Send (Icon_Send)
• Balance: “Total Balance” $ 2,548.00
• Bills: 05 only — the 4 upcoming bills in Fixed data, each with logo, name, due date and a Pay action
• Copy: “Wallet”
• Main navigation: current tab Wallet
• Transactions: 04 only — the same 4 transactions as 02_Home
• Views: “Transactions” and “Upcoming Bills” · 04 shows Transactions, 05 shows Upcoming Bills

LINKS

→ 04 ↔ 05 through the view switch
→ Youtube bill (05) → 10_Bill_Details
→ Upwork (04) → 07_Transaction_Income
→ tabs
→ Add, Pay, Send: entry only

06_Profile

Goal: Reach the account settings.

MUST INCLUDE

• Account: Enjelin Morgeana · @enjelin_morgeana · Illustration_Character_Profile · notifications entry
• Copy: “Profile”
• Main navigation: current tab Profile
• Settings: Invite Friends · Account info (Icon_User) · Personal profile (Icon_Mail) · Message center (Icon_Users) · Login and security (Icon_Shield) · Data and privacy (Icon_Lock)

LINKS

→ tabs
→ every settings row: entry only

07_Transaction_Income · 08_Transaction_Expense

Goal: Check one transaction in detail.

MUST INCLUDE

• Actions: back (Icon_Chevron_Left) · Download Receipt
• Amount: 07 “Income” $ 850.00 — 08 “Expense” $ 85.00
• Copy: “Transaction Details” · “Transaction details” (Icon_Chevron_Up)
• Details 07: Status Income · From Upwork Escrow · Time 10:00 AM · Date Feb 28, 2022 · Earnings $ 870.00 · Fee - $ 20.00 · Total $ 850.00
• Details 08: Status Expense · To Claire Jovalski · Time 04:30 PM · Date Feb 28, 2022 · Spending $ 85.00 · Fee - $ 0.99 · Total $ 85.99

LINKS

→ back → 02_Home
→ Download Receipt: entry only

09_Add_Expense

Goal: Log a new expense.

MUST INCLUDE

• Actions: back (Icon_Chevron_Left) · more · Clear · Add Invoice (Icon_Add_Circle)
• Fields: “NAME” Netflix with its logo · “AMOUNT” $ 48.00 · “DATE” Tue, 22 Feb 2022 (Icon_Calendar) · “INVOICE”
• Number pad: the system number keyboard

LINKS

→ back → 02_Home
→ Clear, Add Invoice, more: entry only

10_Bill_Details

Goal: Review a bill before paying.

MUST INCLUDE

• Actions: back (Icon_Chevron_Left) · Pay now
• Bill: Youtube Premium with its logo · Feb 28, 2022
• Payment method: “Select payment method” · Debit Card (Icon_Card, selected) · Paypal (Icon_PayPal)
• Totals: Price $ 11.99 · Fee $ 1.99 · Total $ 13.98

LINKS

→ back → 05_Wallet_Bills
→ Pay now → 11_Bill_Payment_Confirm

11_Bill_Payment_Confirm

Goal: Confirm the payment.

MUST INCLUDE

• Actions: back (Icon_Chevron_Left) · Confirm and Pay
• Copy: “Bill Payment” · “You will pay Youtube Premium for one month with your debit card”
• Totals: Price $ 11.99 · Fee $ 1.99 · Total $ 13.98

LINKS

→ back → 10_Bill_Details
→ Confirm and Pay → 12_Bill_Payment_Success

12_Bill_Payment_Success

Goal: Confirm the bill is paid.

MUST INCLUDE

• Actions: Share receipt · copy transaction ID (Icon_Copy)
• Copy: “Bill Payment” · “Payment Successfully” · Youtube Premium
• Details: “Transaction details” · Payment method Debit Card · Status Completed · Time 08:15 AM · Date Feb 28, 2022 · Transaction ID 2092913832472..
• Totals: Price $ 11.99 · Fee - $ 1.99 · Total $ 13.98

LINKS

→ Share receipt → 02_Home

Navigation structure

• Start: 01_Onboarding → 02_Home.
• Money: 02_Home → 07_Transaction_Income or 08_Transaction_Expense; 02_Home → 09_Add_Expense.
• Bills: 04_Wallet_Transactions ↔ 05_Wallet_Bills → 10_Bill_Details → 11_Bill_Payment_Confirm → 12_Bill_Payment_Success → 02_Home.
• Main navigation on 02, 03, 04, 05 and 06 — four tabs in this order: Home (Icon_Home) · Statistics (Icon_Statistics) · Wallet (Icon_Wallet) · Profile (Icon_Profile), with a raised add action (Icon_Add) between Statistics and Wallet. The current tab must match the frame. How it looks is yours.
• Pushed screens with back: 07, 08, 09, 10, 11. They have no main navigation.
• There is no notifications, contact, connect-wallet or settings detail screen — do not add frames beyond the 12.

Fixed data & copy

Use these values verbatim. Amounts are written “$ 2,548.00”; “+” is money in and “-” is money out.

Account

Enjelin Morgeana · @enjelin_morgeana · profile illustration = Illustration_Character_Profile
Total Balance $ 2,548.00 · Income $ 1,840.00 · Expenses $ 284.00
Send Again contacts: 5 people, all Avatar_Neutral

Transactions (newest first)

Upwork (Logo_Upwork) · + $ 850.00 · Today
Transfer · - $ 85.00 · Yesterday · to Claire Jovalski (Avatar_Neutral)
Paypal (Logo_PayPal) · + $ 1,406.00 · Jan 30, 2022
Youtube (Logo_YouTube) · - $ 11.99 · Jan 16, 2022

Transaction details

Income: From Upwork Escrow · 10:00 AM · Feb 28, 2022 · Earnings $ 870.00 · Fee - $ 20.00 · Total $ 850.00
Expense: To Claire Jovalski · 04:30 PM · Feb 28, 2022 · Spending $ 85.00 · Fee - $ 0.99 · Total $ 85.99

Statistics

Period: Day (current) · Week · Month · Year · type Expense
Line chart across Jan–Dec with a $1,230 marker on May
Top Spending: Starbucks (Logo_Starbucks) - $ 150.00 · Jan 12, 2022 — Transfer - $ 85.00 · Yesterday — Youtube (Logo_YouTube) - $ 11.99 · Jan 16, 2022

Upcoming bills

Youtube (Logo_YouTube) · Feb 28, 2022 · Pay
Electricity · Mar 28, 2022 · Pay
House Rent · Mar 31, 2022 · Pay
Spotify (Logo_Spotify) · Feb 28, 2022 · Pay

Add expense & bill payment

New expense: NAME Netflix (Logo_Netflix) · AMOUNT $ 48.00 · DATE Tue, 22 Feb 2022 · INVOICE not attached
Bill: Youtube Premium · Feb 28, 2022 · Price $ 11.99 + Fee $ 1.99 = Total $ 13.98
Paid with Debit Card · Status Completed · 08:15 AM · Feb 28, 2022 · Transaction ID 2092913832472..

What is fixed · what is yours

Fixed (given)

• Frame list and exact names
• Must-include content per frame (what, not how)
• Navigation structure and links
• All data and copy
• Brand primary color + Inter
• Media: illustrations, merchant logos, icons, neutral avatar
• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, income and expense colors, semantic colors
• Type scale, spacing, radii, elevation
• All states: current tab, current period, selected payment method, filled form
• Headers, main navigation, selection controls and all business components
• Balance-card, chart and receipt styling

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse
7. State design (current tab, current period and view, selected payment method, signed amounts, filled expense form)

Deliverable: the link to your own Figma file containing the 12 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Mono

Fixed: the brand primary color and the typeface below — they carry the Mono identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (income, expense, success, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#438883

The Mono brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  $ 2,548.00  + $ 850.00

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 414 × 896 (iPhone 11). Light mode only.
