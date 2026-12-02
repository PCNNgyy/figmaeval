# Mibet

Task `task-054` · Web · 5 required screens

[Read-only Figma starter](https://www.figma.com/design/jkaJhbd86yxO0eYXdRYx0K/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Mibet — online game platform

Design the complete Mibet desktop site: an online game platform where a visitor lands on the dashboard, browses the open case battles and plays three originals — Slide, 21 and Mines.

Canvas 1440 wide, free height (the pages are long: 1283–2844 px). Dark mode only — every page sits on a near-black navy surface. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 5 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (the dark surfaces, neutrals, text, and the win / loss / active-play / disabled semantics), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button and a default Text Field. This is a desktop web app, so there is no platform shell — design the top bar, the side rail, the footer, every other state and every business component as reusable components in your file.

5. Use the artwork and icons from 04 · Media. People have no photos: use Avatar_Neutral or initials.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Dashboard

Goal: Land on Mibet and pick a game.

MUST INCLUDE

• Footer: the shared footer

• Games: “Originals Games” · 10 game cards, each with its artwork, the game name and the label “Mibet Original”

• Hero: “Three Modes. Unlimited Fun.” · “5 Millions+ Case Battles last Year” · “Battle Now” · Photo_Hero_Banner

• Promos: “No Purchase Necessary” · “Here are all the ways you can play without payment.” · 10 tiles, each with an icon and one line of copy

• Side rail: the shared side rail

• Top bar: the shared top bar

LINKS

→ Case Battles card → 02_Case_Battles

→ Slide card → 03_Slide

→ 21 card → 04_21

→ Mines card → 05_Mines

02_Case_Battles

Goal: Browse the open case battles and start one.

MUST INCLUDE

• Battles: 4 battle rows, each with a total value, the mode “2v2”, two player sides split by “vs”, “Cases”, “Rounds” and a round counter

• Footer: the shared footer

• Header: “Case Battles” · “Open Games” 3 · “Total Value” 3,331 · “Hide” toggle · an “FC” filter · “Create Battle”

• More: “Load More”

• Side rail: the shared side rail

• Top bar: the shared top bar

LINKS

→ Mibet wordmark → 01_Dashboard

→ side rail Slide → 03_Slide

→ side rail 21 → 04_21

→ side rail Mines → 05_Mines

03_Slide

Goal: Set a play amount on Slide and read the round history.

MUST INCLUDE

• Board: the slide reel — a row of 10 tiles

• Footer: the shared footer

• History: “Last 100” with the results 49 · 20 · 31 · “Roll History”

• Play panel: “Play Amount” 5 (Icon_Coin) · 1/2 (Icon_Half) · 2x (Icon_Double) · “Play”

• Rounds: 3 result columns, each headed “Play” with its multiplier and its number of plays, and listing players with an avatar, a name and an amount

• Side rail: the shared side rail

• Title: “Slide”

• Top bar: the shared top bar

LINKS

→ Mibet wordmark → 01_Dashboard

→ side rail Case Battles → 02_Case_Battles

→ side rail 21 → 04_21

→ side rail Mines → 05_Mines

04_21

Goal: Set the plays for a hand of 21.

MUST INCLUDE

• Felt: two card positions and the Mibet mark on the table · the rule line “21 Pays 3 To 2 - Insurance Pays 2 To 1”

• Footer: the shared footer

• Play panel: “Main Play” 5 (Icon_Coin) · 1/2 · 2x · “Max” (Icon_Max) · “21+3” 0 · “Perfect Pair” 0 · “Play” · “Total Plays” 5

• Side rail: the shared side rail

• Title: “21”

• Top bar: the shared top bar

LINKS

→ Mibet wordmark → 01_Dashboard

→ side rail Case Battles → 02_Case_Battles

→ side rail Slide → 03_Slide

→ side rail Mines → 05_Mines

05_Mines

Goal: Set up a round of Mines.

MUST INCLUDE

• Board: a grid of 30 unopened tiles (Icon_Mine)

• Footer: the shared footer

• Play panel: “Play Amount” 5 (Icon_Coin) · 1/2 · 2x · “Max” · “Numbers of Mines” 1 · “Play”

• Side rail: the shared side rail

• Title: “Mines”

• Top bar: the shared top bar

LINKS

→ Mibet wordmark → 01_Dashboard

→ side rail Case Battles → 02_Case_Battles

→ side rail Slide → 03_Slide

→ side rail 21 → 04_21

Navigation structure

• All 5 frames share three fixed pieces: the top bar (Mibet wordmark · “Log In” · “Register” · a search entry), the left side rail of game shortcuts, and the footer. They are identical everywhere except for which rail item is current.

• From 01_Dashboard, a game card opens its page: Case Battles → 02 · Slide → 03 · 21 → 04 · Mines → 05.

• Every game page returns to 01_Dashboard through the Mibet wordmark.

• Cases, Roll, Limbo, Chicken, Crash and Coinflip have no frame — leave those cards and rail items inactive.

• There is no log-in, register, profile, wallet or in-play result screen: do not add frames beyond the 5.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Shared top bar & side rail

Top bar: “Mibet” wordmark · “Log In” · “Register” · a search entry (Icon_Search)

Side rail: a vertical column of game shortcuts down the left edge, with the current one marked

The original kit labelled the cards “RBXGOLD Original” — use “Mibet Original” everywhere.

Shared footer

Brand column: “Mibet”

“Resources”: Cases · Case Battles · Roll

“Quick link”: Blogs · Terms of Service · Privacy Policy · AML Policy

“Features”: AI Chat · Mines · Limbo

Bottom line: “@2025 Mibet. All rights reserved” · Privacy Policy · Terms of Service

The original kit misspelt “Case Batles” — use “Case Battles”.

Dashboard hero & games

Hero: “Three Modes. Unlimited Fun.” · “5 Millions+ Case Battles last Year” · button “Battle Now”

Game cards, in this order: Cases · Case Battles · Slide · Roll · Mines · Limbo · 21 · Chicken · Crash · Coinflip

Artwork: Photo_Game_Cases · Photo_Game_Case_Battles · Photo_Game_Slide · Photo_Game_Roll · Photo_Game_Mines · Photo_Game_Limbo · Photo_Game_21 · Photo_Game_Chicken · Photo_Game_Crash · Photo_Game_Coinflip

Every card carries the label “Mibet Original”.

“No Purchase Necessary” tiles (10, in this order)

Redeem free promo codes (Icon_Promo) · Free token rains every Hours (Icon_Rain) · Free tokens every 30 minutes (Icon_Timer)

Redeem your free daily chests (Icon_Chest_Daily) · Redeem your free chests every level (Icon_Chest_Level) · Redeem your free casket every 10 levels (Icon_Casket)

Redeem your free rakeback every day, week, and month (Icon_Rakeback) · Earn free tokens with your friends (Icon_Friends)

Daily giveaways & free tokens on Discord (Icon_Discord) · Daily giveaways & free tokens on Twitter (Icon_Twitter)

Section copy: “No Purchase Necessary” · “Here are all the ways you can play without payment.”

Case Battles

Header: “Open Games” 3 · “Total Value” 3,331 · “Hide” · an “FC” filter · “Create Battle”

Row 1: 3,331 · 2v2 · Rounds 0/12

Row 2: 1,561 · 2v2 · Rounds 0/5

Row 3: 3,331 · 2v2 · Rounds 0/12

Row 4: 1,561 · 2v2 · Rounds 0/5

Footer action: “Load More”

Slide

Play panel: “Play Amount” 5 · 1/2 · 2x · button “Play”

History: “Last 100” 49 · 20 · 31 · “Roll History”

Column 1 — Play 2x · 4 Plays: Kristin Watson 156 · Bessie Cooper 23 · Robert Fox 416 · Ronald Richards 541

Column 2 — Play 14x · 2 Plays: Esther Howard 416 · Kristin Watson 541

Column 3 — Play 2x · 3 Plays: Eleanor Pena 23 · Dianne Russell 416 · Bessie Cooper 541

All players use Avatar_Neutral.

21 & Mines

21 — rule line “21 Pays 3 To 2 - Insurance Pays 2 To 1”

21 — “Main Play” 5 · 1/2 · 2x · Max · “21+3” 0 · “Perfect Pair” 0 · “Play” · “Total Plays” 5

Mines — “Play Amount” 5 · 1/2 · 2x · Max · “Numbers of Mines” 1 · “Play”

Mines — the board is a grid of 30 unopened tiles.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• The shared top bar, side rail and footer, and all links

• All data and copy

• Brand primary color + Outfit

• Media: the hero banner, all 10 game artworks, the promo icons, the UI icons, the neutral avatar

• Default Button, default Text Field

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: the dark surfaces, panels, neutrals, text, win / loss / active-play / disabled colors

• Type scale, spacing, radii, elevation and glow

• All states: current rail item, hover and pressed cards, selected multiplier, disabled

• The top bar, side rail, footer and every business component (game card, battle row, play-amount control, roll-history strip, result column, promo tile)

• How the brand color is used — the original treats primary actions as a gradient

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on a long 1440-wide page

5. Visual quality & consistency of your own system in dark mode

6. Component reuse (one top bar, one rail, one footer, one game card)

7. State design (current rail item, selected multiplier, unopened tiles, empty round counters)

Deliverable: the link to your own Figma file containing the 5 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Mibet

Fixed: the brand primary color and the typeface below — they carry the Mibet identity. Everything else is yours to define and apply consistently: the dark surfaces, neutrals and grays, text colors, semantic colors (win, loss, active play, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#D42F55

The Mibet brand color. Where and how much to use it is your decision — the source uses it as a gradient on primary actions.

Typeface

Outfit

Aa Bb Cc 0123456789  3,331  2v2

Use Outfit for all UI text (Regular / Medium / SemiBold / Bold available).

Canvas: 1440 wide, free height (desktop web). Dark mode only — the pages sit on a near-black navy surface.
