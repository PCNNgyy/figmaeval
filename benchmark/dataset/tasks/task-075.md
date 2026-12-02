# Spare

Task `task-075` · Phone · 6 required screens

[Read-only Figma starter](https://www.figma.com/design/JddunenFxclHEonvrjGeV4)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Spare — top-up & transfer

Design the Spare mobile wallet: the home balance with a weekly analysis, a wallet of spare cards and its transaction history, the send flow through a recipient list and a keypad, the empty messages state, and the receipt sheet that confirms a transfer.

Canvas 375 × 812 (iPhone), light mode only. 02_Wallet scrolls past the frame height — build it as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 6 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, credit green, debit red, muted tiles, card gradients), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar, the floating send action and every business component as reusable components in your file.

5. Use the photos, the Spare mark and the icons from 04 · Media. Every person in the kit is a stock photo — reuse the avatars as given.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Home

Goal: Show the balance and this week’s money in and out.

MUST INCLUDE

• Header: avatar Avatar_Ugo · “Good morning,” · “Ugo” · a notification bell with a count of 1

• Balance card: a brand-filled card with “spare balance” · “$ 5,760.19” · a hide control (Icon_Eye) · the card tail “•• 4552” · a decorative line pattern

• Quick actions: 3 outlined pills — “Add money” (Icon_Plus) · “Withdraw” (Icon_Send rotated) · “More…”

• Analysis: heading “My Analysis” · a period chip “Week” with a chevron · a bar chart of 7 days with its day labels

• History: the month heading “May, 2022” · 2 transaction rows, each with an avatar or mark, a title, a date line and a signed amount

• Main navigation: current tab Home, with the raised centre action

LINKS

→ “Add money” → 03_Transfer

→ “More…” → 02_Wallet

→ tabs → 01 / 02 / 05

02_Wallet

Goal: Browse the spare cards and the full transaction history.

MUST INCLUDE

• Header: back (Icon_Back) · title “My Wallet”

• Cards: subtitle “Your spare cards” · a card visual with the network mark, the masked number “•••• •••• 4552”, the expiry “12/24” and the holder “OSIAGWU CHINEDU UGO” · a 3-dot page indicator

• History: heading “Transactions” · a period chip “Week”

• Groups: “May, 2022” with 3 rows and “April, 2022” with 2 rows, each with a mark, a title, a date line and a signed amount

• Main navigation: current tab Wallet, with the raised centre action

LINKS

→ back → 01_Home

→ tabs → 01 / 02 / 05

03_Transfer

Goal: Enter an amount and send it to a recipient.

MUST INCLUDE

• Header: back (Icon_Back) · title “Transfer”

• Recipient: avatar Photo_Recipient_1 · the tag “•• 6917” · the name “Victory”

• Amount: “$170” as large editable text with a caret

• Source: a brand tile with a currency mark · “Spare Balance” · “$ 5,760.19” · the tail “•• 4552”

• Primary action: “Send”

• Keypad: 12 keys in a 3-column grid — 1 to 9 each with its letter row, 0, and a backspace key

LINKS

→ back → 04_Send

→ “Send” → 06_Success

04_Send

Goal: Pick who to send money to.

MUST INCLUDE

• Header: back (Icon_Back) · title “Send”

• Recent: heading “Recent Recipients” · a horizontal row of 5 avatars

• Search: a search field (Icon_Search) with the placeholder “Search by name”

• Recipients: a list of 7 rows, each with avatar, name, a tag chip and a chevron (Icon_Chevron_Right)

• Primary action: “New Recipient” with a plus, fixed at the bottom

LINKS

→ a recipient row → 03_Transfer

→ back → 01_Home

05_Messages

Goal: Show the empty inbox and offer to start a message.

MUST INCLUDE

• Header: back (Icon_Back) · title “Messages”

• Empty state: an illustration of your own making

• Copy: “No new messages!” · “Your inbox is empty. Start sending messages to your fellow spare friends.”

• Primary action: “New Message” with a plus, fixed at the bottom

• Main navigation: current tab Messages, with the raised centre action

LINKS

→ back → 01_Home

→ tabs → 01 / 02 / 05

06_Success

Goal: Confirm the transfer in a receipt sheet.

MUST INCLUDE

• Sheet: a white card with two side notches, floating over a dimmed backdrop

• Copy: “You successfully sent $170 to”

• Recipient: avatar Photo_Recipient_1 · “Victory Am” · the tag “•• 6917”

• Message: “Enjoy yourself at the movies darling”

• Actions: “Download Receipt” (left) · “Share” (right) · then “Done” (filled) and “Send More” (outlined)

LINKS

→ “Done” → 01_Home

→ “Send More” → 04_Send

Navigation structure

• Entry: 01_Home.

• Main navigation on 01, 02 and 05 — four tabs plus a raised centre action, in this order: Home (Icon_Home) → 01 · Wallet (Icon_Wallet) → 02 · the raised send action (Icon_Send) → 04 · Messages (Icon_Chat) → 05 · Profile (Icon_Profile), which has no frame. The current tab must match the frame.

• 03 and 06 carry no tab bar. 03 has a back control; 06 is a modal sheet.

• The flow is 01 → 04 → 03 → 06 → 01.

• There is no profile, add-money, withdraw or receipt screen: do not add frames beyond the 6.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Spare. Logo_Spare is the mark; use it wherever the brand needs a glyph.

Status bar time on every frame: 9:41

The signed-in user is Ugo (OSIAGWU CHINEDU UGO). Currency: USD.

Home (01)

Greeting: “Good morning,” · “Ugo”

Balance: “spare balance” · “$ 5,760.19” · tail “•• 4552”

Actions: “Add money” · “Withdraw” · “More…”

Analysis: “My Analysis” · “Week”

Chart day labels: Apr 30 · May 01 · May 02 · May 03 · May 04 · May 05 · May 06

Month: “May, 2022”

Row 1: “Sent to Wilfred Alffred” · “06 May 2022” · “-$50.60”

Row 2: “Deposit into spare” · “03 May 2022” · “+$150.00”

Wallet (02)

Title: “My Wallet” · “Your spare cards”

Card: “•••• •••• 4552” · “12/24” · “OSIAGWU CHINEDU UGO”

Transactions: “Transactions” · “Week”

May, 2022 — “Sent to Wilfred Alffred” · “06 May 2022” · “-$50.60”

May, 2022 — “Deposit into spare” · “03 May 2022” · “+$150.00”

May, 2022 — “From Victoria Ja” · “01 May 2022” · “+$40.30”

April, 2022 — “Netflix Subscription” · “28 April 2022” · “-$14.99”

April, 2022 — “Spotify Music” · “28 April 2022” · “-09.99”

The kit wrote “-09.99” without the dollar sign on the last row — keep that detail.

Transfer (03)

Title: “Transfer”

Recipient: “Victory” · tag “•• 6917”

Amount entered: “$170”

Source: “Spare Balance” · “$ 5,760.19” · “•• 4552”

Button: “Send”

Keypad letters: 2 ABC · 3 DEF · 4 GHI · 5 JKL · 6 MNO · 7 PQRS · 8 TUV · 9 WXYZ — 1 and 0 have none

Send (04)

Title: “Send” · “Recent Recipients”

Search placeholder: “Search by name”

Rows, name then tag: Victory Am · •• 9176

Special Chaws · •• 3727

Daniel Otoo · •• 5881

Wilfred Alffred · •• 8330

Kingsley Martins · •• 2772

Vanessa Wiliams · •• 8555

John Mendes · •• 1551

Button: “New Recipient”

The kit spells “Special Chaws” and “Vanessa Wiliams” — keep those spellings.

Messages (05)

Title: “Messages”

Headline: “No new messages!”

Body: “Your inbox is empty. Start sending messages to your fellow spare friends.”

Button: “New Message”

Success (06)

Headline: “You successfully sent $170 to”

Recipient: “Victory Am” · tag “•• 6917”

Message: “Enjoy yourself at the movies darling”

Actions: “Download Receipt” · “Share”

Buttons: “Done” · “Send More”

Media in 04 · Media

Avatar_Ugo · Photo_Recipient_1 to Photo_Recipient_10 · Logo_Spare

The photos are the kit’s own stock photography. Which avatar wears which role is your decision.

There is no card artwork image — build the card visual and its line pattern yourself.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Inter

• Media: the photos, the Spare mark, the icons

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, credit green, debit red, muted tiles, card gradients

• Type scale, spacing, radii, elevation

• All states: active tab, card page position, hidden vs shown balance, keypad key press, dimmed backdrop behind the sheet

• Headers, tab bar with its raised centre action, and every business component (transaction row, balance card, quick action pill, analysis bar chart, recipient row, keypad key, card visual)

• The empty-state illustration, the card line pattern and the receipt notches

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Visual quality & consistency of your own system

5. Component reuse (one transaction row across 01 and 02; one recipient row across the recent strip and the list)

6. State design (active tab, page position, hidden balance, the receipt modal)

7. Data presentation (the bar chart, the card visual, signed amounts)

Deliverable: the link to your own Figma file containing the 6 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Spare

Fixed: the brand primary color and the typeface below — they carry the Spare identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (credit green, debit red, muted tiles, card gradients), type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#407AFF

The Spare brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  $5,760.19  $170

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 375 × 812 (iPhone) with a 44px status bar. Light mode only. 02_Wallet scrolls past the frame height — build it as one tall frame.
