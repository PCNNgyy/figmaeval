# Touchline

Task `task-076` · Phone · 2 required screens

[Read-only Figma starter](https://www.figma.com/design/Y2r0h3zbCl15nOViaXIJux)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Touchline — sports news

Design the complete Touchline mobile app: a sports news feed where a fan reads the stories of the day, filters by sport, and opens one story in full.

Canvas 390 × 844 (iPhone), light mode on an off-white background. 04_Feed scrolls well past the screen height — build it as a tall frame. The prototype does not need to scroll.

How to work

1. Build exactly the 2 frames below, named exactly as written.

2. Everything in “Must include” must appear on that frame. Where it sits and how it looks is your call.

3. The brand primary color and the two typefaces are fixed. Everything else — neutrals, surfaces, spacing, radii, and the states of every control — is yours to define and apply consistently.

4. 02 · Components gives only a default Button and a default Text Field. Build every other control, and every other state, from these and from Foundations.

5. Use the logo, editorial artwork and icons from 04 · Media. The artwork is abstract — it is not a photograph of anyone.

6. Copy and data must match “Fixed data” verbatim.

Frames · goals · must include · links

Frame names are fixed. Must-include lists say what has to be there, not how to lay it out.

04_Feed

Goal: Read the stories of the day and filter them.

MUST INCLUDE

• Header: the “Touchline” wordmark and a notification action

• Category chips: “Top news”, “Football”, “Basketball”, “Track” — the first one current

• Lead story: a wide editorial image · the category and timestamp line · the headline “Phoenix Suns vs Boston Celtics”

• Section “Football” with “View all”, and two story cards, each with an image, a category label and a title

• Section “Basketball” with a wide story card, its image, category label and title

• Section “More stories” with a four-item news list, each row a bullet and a headline, and a chevron

• A statement block with an editorial image, the “Read more” action and a caption line

• Tab bar with News current (the app opens on the news tab)

LINKS

→ a story → 05_Story

05_Story

Goal: Read one story in full.

MUST INCLUDE

• Header: back action and an overflow action

• Hero: a wide editorial image with the story category over it

• Byline row: category · the date · the time

• Headline and the body paragraph

• Two editorial images side by side inside the article

• Related: a “Top news” strip with the lead story again

• Tab bar with News current

LINKS

→ back → 04_Feed

Navigation structure

• Entry: 04_Feed.

• Both frames carry the bottom tab bar with Matches / News / Highlights / Account. News is the current tab on both, because the whole brief lives inside the news tab.

• The only link out of 04 is a story card, which opens 05_Story. The back action on 05 returns to 04.

• There is no Matches, Highlights or Account frame — the other three tabs are not part of this task.

• 04_Feed is much taller than 844. Build it as one tall frame; do not split it across two screens.

Fixed data & copy

Use these values verbatim.

Brand

The app is called Touchline.

Status bar time on every frame: 9:41

Phone frame: 390 × 844, off-white page background.

Four tabs: “Matches” · “News” · “Highlights” · “Account”.

Feed header and chips (04)

Wordmark “Touchline” · a notification action with Icon_Bell

Chips: “Top news” (current) · “Football” · “Basketball” · “Track”

Lead story: “Basketball” · “Wed 12/16” · “8:30 PM” · “Phoenix Suns vs Boston Celtics”

Feed sections (04)

“Football” + “View all”

Story A: “Football” · “Wed 12/16” · “Rovers level late to force extra time”

Story B: “Football” · “Wed 12/16” · “Kings hold the midfield in the second half”

“Basketball” + “View all”

Wide story: “Basketball” · “Hawks hold on in the fourth quarter”

“More stories” — four rows: “Rare record for the Roots during the Bangladesh ODI” · “Australia respond quickly to the leadership ban” · “Root’s reign over as Labuschagne closes on the top ranking” · “Board issues update after the captain suffers an injury”

Closing block: “Read more” · caption “Keep an eye on the stadium · Round of 16 · Cup Finals”

Story (05)

Back · overflow (Icon_More)

Hero: the story category over the image

Byline: “Basketball” · “Wed 12/16” · “8:30 PM”

Headline “Phoenix Suns vs Boston Celtics”

Body: “We explored the tough decisions regarding the selection of Western Conference backcourt players looming later this month, once the league officially opens voting for the All-Star Game. So, naturally, it is time to turn attention to the Eastern Conference, which added a couple of experienced guards to an already deep pool.”

Two images side by side inside the article

Related: “Top news” · “Phoenix Suns vs Boston Celtics”

Media in 04

Photo_Lead on the lead story · Photo_Story_01 and 02 in Football · Photo_Story_02 again on the wide Basketball story

Photo_Story_03 and 04 on the two “More stories” rows you choose to illustrate

Photo_Feature on the closing block

Photo_Detail_Cover as the hero on 05 · Photo_Detail_A and B as the two in-article images

The artwork is abstract. Do not substitute photographs of real people or real clubs.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color #FF5050 · Manrope for UI · Bebas Neue for display

• Media: 1 logo, 9 editorial images, 8 icons

• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every frame

• All other colors: neutrals, text and surface colors, semantic and state colors

• Type scale, spacing, radii and elevation

• All states: selected chip, current tab, pressed card

• The header, the category chips, the lead story, the story cards, the news list and the tab bar

• The story hero and the in-article image treatment

How it is evaluated

Your file is compared with this brief on these points, in this order.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the long feed (04)

5. Visual quality & consistency of your own design decisions

6. Component reuse (one story card across the feed, one news row across the list)

7. State design (selected chip and current tab)

Deliverable: the link to your own Figma file with both frames, named exactly as listed.

## 01 · Foundations 视觉规范

Foundations · Touchline

Fixed: the brand primary color and the two typefaces — they carry the Touchline identity. Everything else is yours to define and apply consistently: neutrals, text and surface colors, semantic colors, spacing, radii, elevation, and the states of every component you build.

Brand color

Brand primary

#FF5050

The Touchline brand color — the active category chip, the section marker and the primary action. Where and how much to use it is your decision.

Typeface

Manrope

Aa Bb Cc 0123456789   Wed 12/16  ·  8:30 PM  ·  Basketball

Manrope for all UI text — labels, body and headlines (Regular / Medium / SemiBold / Bold / ExtraBold available).

Bebas Neue

Top news  ·  3 – 1

Bebas Neue for display numerals and scores only — never for body copy or labels.

Canvas: 390 × 844 (iPhone). Light mode only, on an off-white page background. 04_Feed is a long scrolling frame — build it as a tall frame.
