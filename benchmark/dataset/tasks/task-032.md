# Fyrre Magazine

Task `task-032` · Web · 7 required screens

[Read-only Figma starter](https://www.figma.com/design/tnGLwEYdvdi7ZNVzwdn6hy)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Fyrre Magazine — art & life magazine and podcast

Design a 7-page editorial website for an art and culture magazine with a podcast: a front page, the magazine index, an article, the podcast index, an episode page, the authors index and an author profile. Desktop web, 1680 wide, strict black and white. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 7 frames below, named exactly as listed (one page per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand color and the typeface in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button and a default Text Field. Design all other states, the header, the newsletter / footer band, the navigation and every business component as reusable components in your file.
5. Use the photos, the avatars, the listening-platform logos and the icons from 04 · Media. There is no logo file — set the wordmark “FYRRE MAGAZINE” in the typeface.
6. Copy and data must match “Fixed data” exactly. Where the brief says “placeholder text”, the source uses lorem ipsum: keep it as placeholder copy of about the stated length. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the page, never where it goes or how it looks.

01_Frontpage

Goal: Show the latest issue of the magazine, the podcast and the authors.

MUST INCLUDE

• Article list: 6 list items with thumbnail, title, placeholder text (lorem ipsum, ~30 words), meta and category tag (see DATA · Front list) · “All articles” (Icon_Arrow_Right)
• Authors: “AUTHORS” · “All Authors” (Icon_Arrow_Right) · 6 author items with avatar, name, Job and City (see DATA · Authors)
• Header: wordmark “FYRRE MAGAZINE” · navigation Magazine · Authors · Podcast · social icons (Icon_Instagram, Icon_Twitter, Icon_YouTube, Icon_RSS) · no item current
• Lead story: “Don’t close your eyes” · placeholder text (lorem ipsum, ~40 words) · meta “Text” author · “Date” 16. March 2022 · “Read” 1 Min (Jakob Grønberg) · tag “Art” · Photo_Dont_Close_Your_Eyes
• Most popular: “MOST POPULAR” · 01 Street art festival — Cristofer Vaccaro · 02 Hope dies last — Jakob Grønberg · 03 Artists who want to rise above — Anne Henry
• News ticker: “NEWS TICKER+++” followed by repeating placeholder text (lorem ipsum, ~8 words) items
• Newsletter / footer band: see DATA · Footer
• Page title “ART & LIFE”
• Podcast: “PODCAST” · “All Episodes” (Icon_Arrow_Right) · 3 episode cards Ep 05 · Ep 04 · Ep 03 with cover, title, date and duration (see DATA · Episodes)
• Print magazine: “PRINTMAGAZINE” · “03/2022” · cover Photo_Print_Cover with “FYRRE MAGAZINE 03/2022” lettering and Icon_Arrow_Diagonal · “BUY” (Button)
• Sidebar newsletter: “NEWSLETTER” · “Design News to your inbox” · email field “Email” · “SIGN UP” (Button)

LINKS

Hope dies last → 03_Magazine_Post
All articles or Magazine (nav) → 02_Magazine
Ep 05 card → 05_Podcast_Post
All Episodes or Podcast (nav) → 04_Podcast
Louise Jensen → 07_Author_Profile
All Authors or Authors (nav) → 06_Authors

02_Magazine

Goal: Browse all articles and filter by category.

MUST INCLUDE

• Article grid: 18 article cards, each with date, category tag, photo, title, placeholder text (lorem ipsum, ~30 words), author and “Duration 1 Min” (see DATA · Articles, in order)
• Category filter: “CATEGORIES” · All · Art · Street Art · Sculptures · current: All
• Header: wordmark “FYRRE MAGAZINE” · navigation Magazine · Authors · Podcast · social icons (Icon_Instagram, Icon_Twitter, Icon_YouTube, Icon_RSS) · current: Magazine
• Newsletter / footer band: see DATA · Footer
• Page title “MAGAZINE”
• Pager “Next” (Icon_Arrow_Right)

LINKS

Hope dies last card → 03_Magazine_Post
Wordmark → 01_Frontpage

03_Magazine_Post

Goal: Read an article.

MUST INCLUDE

• Article body: 5 paragraphs — placeholder text (lorem ipsum, ~600 words)
• Author block: Avatar_Jakob · “Jakob Grønberg” · Date 16. March 2022 · Read 1 Min · “Share” with social icons
• Back link “GO BACK” (Icon_Arrow_Left) · section label “MAGAZINE”
• Header: wordmark “FYRRE MAGAZINE” · navigation Magazine · Authors · Podcast · social icons (Icon_Instagram, Icon_Twitter, Icon_YouTube, Icon_RSS) · current: Magazine
• Hero image Photo_Hope_Dies_Last
• Latest posts: “LATEST POSTS” · “See all” (Icon_Arrow_Right) · 3 article cards: Don’t close your eyes · The best art museums · The devil is the details
• meta “Text” author · “Date” 16. March 2022 · “Read” 1 Min (Jakob Grønberg) · tag “Art”
• Newsletter / footer band: see DATA · Footer
• Pull quote: “The greatest glory in living lies not in never falling, but in rising every time we fall.” — Nelson Mandela
• Title “HOPE DIES LAST” · intro placeholder text (lorem ipsum, ~40 words)

LINKS

Go Back → 02_Magazine
See all → 02_Magazine

04_Podcast

Goal: Browse all podcast episodes.

MUST INCLUDE

• 5 episode rows with episode number, cover, title, Date, Duration and “LISTEN” (Icon_Arrow_Right) (see DATA · Episodes, newest first)
• Header: wordmark “FYRRE MAGAZINE” · navigation Magazine · Authors · Podcast · social icons (Icon_Instagram, Icon_Twitter, Icon_YouTube, Icon_RSS) · current: Podcast
• Newsletter / footer band: see DATA · Footer
• Page title “PODCAST”

LINKS

Ep 05 Listen → 05_Podcast_Post
Wordmark → 01_Frontpage

05_Podcast_Post

Goal: Listen to an episode and read its notes.

MUST INCLUDE

• Back link “GO BACK” (Icon_Arrow_Left) · section label “PODCAST”
• Cover Photo_Podcast_Ep05 with “FYRRE PODCAST” · “EP 05” lettering and Icon_Arrow_Diagonal
• Episode meta: “Listen On” Spotify (Logo_Spotify) · Apple Podcasts (Logo_Apple) · SoundCloud (Logo_SoundCloud) · Date 16. March 2022 · Duration 1h 20 Min · “Share” with social icons
• Header: wordmark “FYRRE MAGAZINE” · navigation Magazine · Authors · Podcast · social icons (Icon_Instagram, Icon_Twitter, Icon_YouTube, Icon_RSS) · current: Podcast
• Latest episodes: “Latest Episodes” · “All Episodes” (Icon_Arrow_Right) · 3 episode cards Ep 04 · Ep 03 · Ep 02
• Newsletter / footer band: see DATA · Footer
• Show notes: 4 paragraphs — placeholder text (lorem ipsum, ~450 words) · pull quote “The greatest glory in living lies not in never falling, but in rising every time we fall.” — Nelson Mandela
• “EPISODE 05” · title “THE PROBLEM OF TODAY’S CULTURAL DEVELOPMENT” · intro placeholder text (lorem ipsum, ~40 words)

LINKS

Go Back or All Episodes → 04_Podcast

06_Authors

Goal: Meet the writers.

MUST INCLUDE

• 6 author rows with avatar, name, Job, City and “ABOUT” (Icon_Arrow_Right) (see DATA · Authors)
• Header: wordmark “FYRRE MAGAZINE” · navigation Magazine · Authors · Podcast · social icons (Icon_Instagram, Icon_Twitter, Icon_YouTube, Icon_RSS) · current: Authors
• Newsletter / footer band: see DATA · Footer
• Page title “AUTHORS”

LINKS

Louise Jensen About → 07_Author_Profile
Wordmark → 01_Frontpage

07_Author_Profile

Goal: Learn about one author and read their articles.

MUST INCLUDE

• Articles: “Articles by Louise Jensen” · 4 items with thumbnail, title, Date 16. March 2022 and Read 1 Min: The best art museums · An indestructible hope · The chains of our lives · Keep on Smiling
• Back link “GO BACK” (Icon_Arrow_Left) · section label “AUTHOR”
• Biography: 2 paragraphs — placeholder text (lorem ipsum, ~150 words)
• Header: wordmark “FYRRE MAGAZINE” · navigation Magazine · Authors · Podcast · social icons (Icon_Instagram, Icon_Twitter, Icon_YouTube, Icon_RSS) · current: Authors
• Newsletter / footer band: see DATA · Footer
• Profile: Avatar_Louise · “LOUISE JENSEN” · placeholder text (lorem ipsum, ~40 words) · “FOLLOW” with social icons

LINKS

Go Back → 06_Authors
The best art museums → 03_Magazine_Post

Navigation structure

• Header on every page: wordmark (→ 01_Frontpage) · Magazine (→ 02) · Authors (→ 06) · Podcast (→ 04) · social icons.
• Magazine: 01 or 02 → article → 03_Magazine_Post → Go Back → 02.
• Podcast: 01 or 04 → Ep 05 → 05_Podcast_Post → Go Back → 04.
• Authors: 01 or 06 → Louise Jensen → 07_Author_Profile → Go Back → 06.
• Entry only (no frame): news ticker items, other articles / episodes / authors, category filters, pager, BUY, Sign up, Listen On platforms, Share, Follow, social icons, footer links.

Fixed data & copy

Use these values verbatim.

Articles (all 16. March 2022 · 1 Min)

1 Hope dies last · Art · Jakob Grønberg
2 Don’t close your eyes · Art · Jakob Grønberg
3 The best art museums · Sculptures · Louise Jensen
4 The devil is the details · Art · Jakob Grønberg
5 An indestructible hope · Art · Louise Jensen
6 Street art festival · Street Art · Cristofer Vaccaro
7 The chains of our lives · Sculptures · Louise Jensen
8 Through the eyes of street artists · Street Art · Jakob Grønberg
9 Artists who want to rise above · Street Art · Anne Henry
10 Secret garden · Art · Jakob Grønberg
11 Getting real · Art · Jakob Grønberg
12 Most colorful places · Street Art · Jakob Grønberg
13 Keep on Smiling · Street Art · Louise Jensen
14 History of Paper · Art · Jakob Grønberg
15 How are you, really? · Sculptures · Jakob Grønberg
16 Beauty of Colors · Art · Jakob Grønberg
17 Colorful Future · Art · Jakob Grønberg
18 Only in Your Heart · Sculptures · Jakob Grønberg
Each article’s photo is Photo_<title> in 04 · Media.

Front list (01, in order)

Hope dies last · The best art museums · The devil is the details · An indestructible hope · Street art festival · Through the eyes of street artists

Episodes (all 16. March 2022)

Ep 05 · The Problem of today’s cultural development · 1h 20 Min
Ep 04 · The hidden messages of Jack Nielson · 60 Min
Ep 03 · Behind the scenes of the street art culture · 45 Min
Ep 02 · The art of movement · 1h 20 Min
Ep 01 · 10 artists you should definitely know · 1h 20 Min
Covers: Photo_Podcast_Ep05 … Ep01

Authors (Job · City)

Jakob Grønberg · Artist · Berlin
Louise Jensen · Artist · Stockholm
Anne Henry · Photographer · New York
Anna Nielsen · Columnist · Copenhagen
Jane Cooper · Artist · Lisbon
Cristofer Vaccaro · Artist · Berlin
Avatars: Avatar_Jakob, Avatar_Louise, Avatar_Anne, Avatar_Anna, Avatar_Jane, Avatar_Cristofer

Footer

Marquee “NEWSLETTER+++” repeated · “DESIGN NEWS TO YOUR INBOX” · email field “Email” · “SIGN UP”
Wordmark “FYRRE MAGAZINE” · links Art · Design · Architecture · Magazine · Podcast · Authors · Styleguide · Licensing · Changelog
“© Fyrre Magazine” · social icons Instagram · Twitter · YouTube · RSS

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy (placeholder text stays placeholder, about the stated length)
• Brand color #000000 and Hanken Grotesk
• Media: photos, avatars, listening-platform logos, icons
• Default Button and default Text Field

Yours (designer decides)

• Layout, grid, grouping, order and emphasis of every section, including the oversized page titles
• All other colors: grays, tints, rules and borders, error / disabled
• Type scale, spacing, radii
• All states: current nav item, current category filter, hover
• Header, news ticker, newsletter / footer band, article list items and cards, category tags, print teaser, most-popular list, podcast covers and rows, author rows, meta blocks, pull quote, share / listen-on rows, pager

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any original.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse

Deliverable: the link to your own Figma file containing the 7 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Fyrre Magazine

Fixed: the brand color and the typeface below. The masthead is a wordmark “FYRRE MAGAZINE” (no logo file). Everything else is yours to define and apply consistently: grays, background tints, borders and rules, tag / chip styles, hover and current states, error / disabled, type scale (including the oversized page titles), spacing, radii and the page grid.

Brand color

Brand ink · black

#000000

The magazine is a strict black-and-white system: black type, rules, buttons and bands on white. Where and how much to use it is your decision.

Typeface

ART & LIFE  Aa Bb Cc 0123456789

Use Hanken Grotesk for all text (the source used General Sans, which is not available in Figma — Hanken Grotesk replaces it). Sizes, weights and line heights are yours to define as a consistent type scale.

Canvas: desktop web, 1680 wide (as the source). Light mode with a black newsletter / footer band. Frame height is free — every page scrolls vertically.
