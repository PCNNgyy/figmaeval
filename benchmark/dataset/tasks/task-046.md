# Book Vault

Task `task-046` · Phone · 7 required screens

[Read-only Figma starter](https://www.figma.com/design/ckeipHyiZFynfK5JmY4egm/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Book Vault — book reading app

Design the complete Book Vault mobile app: a reading app where the reader is welcomed by an onboarding screen, explores recommended books, searches for writers and publications, reads the search results for one writer, opens a book’s details and reviews, reads a chapter and visits a reader profile.

Canvas 390 × 844 (iPhone), light mode only on an off-white page background. 02_Explore and 03_Search scroll past the frame height — build those as tall frames. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 7 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, saved / following / rating / disabled), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar, the tabs and every business component as reusable components in your file.

5. Use the covers, illustration and icons from 04 · Media. Which cover goes with which title is your decision. People have no photos: use Avatar_Neutral or initials.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Onboarding

Goal: Introduce Book Vault and get the reader in.

MUST INCLUDE

• Actions: “Next” · “Skip”

• Copy: “Find Your Next Great Read!” · “Browse thousands of books, from timeless classics to the latest bestsellers. Get personalized recommendations tailored just for you!”

• Illustration: Illustration_Reading

• Progress: a page indicator for the onboarding sequence, first step active

LINKS

→ “Next” → 02_Explore

→ “Skip” → 02_Explore

02_Explore

Goal: Browse recommended books.

MUST INCLUDE

• Copy: “Explore”

• Groups: three shelves, each with its heading and a horizontal row of book cards

• Main navigation: current tab Explore

• Book cards: each has a cover, its title, its author and its rating (Icon_Star)

LINKS

→ the “EGO is the ENEMY” card → 05_Book_Detail

→ search entry → 03_Search

→ tabs → 02 / 03 / 07

03_Search

Goal: Browse top writers and top publications.

MUST INCLUDE

• Actions: filter (Icon_Filter)

• Copy: “Find your Favorites” · “Top Writers” · “Top Publications”

• Main navigation: current tab Explore

• Publications: a row of book cards with titles · “View All →”

• Search: an empty field with the placeholder “Search”

• Writers: a row of 7 writers, each with an avatar and a name · “View All →”

LINKS

→ the writer “Kashaf” → 04_Search_Results

→ back → 02_Explore

→ tabs → 02 / 03 / 07

04_Search_Results

Goal: Read the results for one writer.

MUST INCLUDE

• Chips: “Writer” / “Novel” / “Drama” · current: Writer

• Copy: the query “Kashaf” in the search field

• Publications: “Publications” · a row of book cards, each with a cover and a title

• Views: “Writers” / “Novels” · current: Writers

• Writers: 4 writers, each with an avatar, a name, a follower count and a publication count

LINKS

→ a writer → 07_Profile

→ back → 03_Search

05_Book_Detail

Goal: Read a book’s details and its reviews.

MUST INCLUDE

• Actions: back · “Save” (Icon_Add) · “Review” (Icon_Edit)

• Book: cover · “EGO is the ENEMY” · “Ryan Holiday” · “Non Fiction/ Self Help”

• Facts: “Year” 2016 · “Language” English · “Pages” 168

• Rating: a star rating and “Reviews:” with “(1k People Reviewed)”

• Reviews: 2 reviews, each with an avatar, a reader name, the review text and a date

LINKS

→ back → 02_Explore

→ cover → 06_Reader

06_Reader

Goal: Read a chapter of the book.

MUST INCLUDE

• Actions: back · font size (Icon_Font) · settings (Icon_Settings)

• Body: the chapter text, running the full height of the frame

• Progress: a reading-progress indicator

• Title: “First Story - Which Treats of a Mirror and of the Splinters”

LINKS

→ back → 05_Book_Detail

07_Profile

Goal: See a reader’s profile and their collection.

MUST INCLUDE

• Actions: “Following” · settings (Icon_Settings)

• Bio: the profile description

• Collection: “My Collection” · 4 books, each with a cover, a title and a rating

• Identity: avatar · “Aila Amir” · “@aila090” · “Fashion Designer”

• Main navigation: current tab Profile

• Stats: 4 · “Publications” 123 · “Followers” 2.9K

LINKS

→ a book → 05_Book_Detail

→ tabs → 02 / 03 / 07

Navigation structure

• Entry: 01_Onboarding → 02_Explore.

• Main navigation on 02, 03, 04 and 07 — three tabs in this order: My Collection (Icon_Collection) · Explore (Icon_Explore) · My Profile (Icon_Profile) → 07. The current tab must match the frame; “My Collection” has no frame of its own — leave it inactive.

• 03_Search is reached from the search entry on 02; 04_Search_Results is the typed state of 03.

• Pushed screens with back: 05_Book_Detail and 06_Reader. Neither carries the main navigation.

• There is no sign-up, collection, write-review or settings screen: do not add frames beyond the 7.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Book Vault. It has no logo image — set the wordmark in the task typeface.

Covers live in 04 · Media as Photo_Book_Cover_01 … Photo_Book_Cover_15; which cover goes with which title is your decision.

Explore shelves (02)

“Top Pick for You”: Forty Rules of Love · Elif Shafak · 5 — The Snow Queen · Hans Christian · 5 — Pride and Prejudice · Jane Austen · 5

“People with similar interests also like”: Chanel · Emma Baxter · 5 — Namal · Nimra Ahmad · 5 — Tangled · Alessandro Ferrari · 4

“Your Occupation Pick”: EGO is the ENEMY · Ryan Holiday · 4.5 — The Fashion Design · Emma Baxter · 4.5 — Company of 1 · Paul Jarvis · 4.5

The original kit left one card untitled and repeated another — use the nine books above.

Search (03)

Placeholder: “Search” (empty) · heading “Find your Favorites”

“Top Writers” (7, in this order): Samir · Zahid · Sara · Noew · Zahi · Sang · Kashaf · “View All →”

“Top Publications”: The Psychology of Money · Namal · Company of 1 · The Snow Queen · “View All →”

The original kit repeated “Company of 1” twice — use the four titles above.

Search results for “Kashaf” (04)

Chips: Writer (selected) / Novel / Drama

Views: Writers (selected) / Novels

Kashaf Imaan · 106K - Followers · 1K - Publications

Kashaf Nadeem · 12.2K - Followers · 15 - Publications

Kashaf Kashif · 16.2K - Followers · 200 - Publications

Kashaf Aslam · 1K - Followers · 44 - Publications

“Publications”: Kashif · Knights Night

Book detail (05)

“EGO is the ENEMY” · Ryan Holiday · “Non Fiction/ Self Help”

Year 2016 · Language English · Pages 168

“Reviews:” · “(1k People Reviewed)” · actions “Save” and “Review”

Emma Stone · “Great Book.” · 3/28/2025

Aila Amir · “Recommended. It has a great ...” · 8/28/2024

Reader (06)

Title: “First Story - Which Treats of a Mirror and of the Splinters”

Body: the opening of the story, starting “There was a wicked sprite, indeed he was the most mischievous of all sprites…” — set enough running text to fill the frame.

Profile (07)

Aila Amir · @aila090 · Fashion Designer · avatar = Avatar_Neutral

Bio: “Hi, this is Aila Amir. I have a great interest in novel reading and love historical poems.”

Stats: 4 · Publications 123 · Followers 2.9K · action “Following”

“My Collection”: The Book of Art 5 · The Lord of the Rings 5 · Night Flights 5 · Alone 4.5

The original kit put a different name and several typos in the bio — use the bio above.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Poppins

• Media: the book covers, the illustration, the icons, the neutral avatar

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, saved / following / rating / disabled

• Type scale, spacing, radii, elevation

• All states: selected tab, selected chip and view, following, saved, empty search field

• Headers, tab bar, chips and every business component (book card, book row, writer chip, rating pill, review card, reader toolbar, profile stat)

• Which cover illustrates which title, and the reading typography on 06_Reader

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long shelf screens

5. Reading typography on 06_Reader

6. Visual quality & consistency of your own system

7. Component reuse and state design (selected tab, chips, following, empty search)

Deliverable: the link to your own Figma file containing the 7 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Book Vault

Fixed: the brand primary color and the typeface below — they carry the Book Vault identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (saved, following, rating, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#426A80

The Book Vault brand color. Where and how much to use it is your decision.

Typeface

Poppins

Aa Bb Cc 0123456789  4.5  2.9K followers

Use Poppins for all UI text (Light / Regular / Medium / SemiBold available).

Canvas: 390 × 844 (iPhone). Light mode only, on an off-white page background. Explore and Search scroll past the frame height — build those as tall frames.

Font note: the original kit mixes Poppins, Noto Sans and Josefin Sans. Poppins is the single typeface for this task.
