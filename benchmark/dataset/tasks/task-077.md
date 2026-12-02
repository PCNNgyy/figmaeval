# VogueAI

Task `task-077` · Phone · 21 required screens

[Read-only Figma starter](https://www.figma.com/design/tGee4IVbYPWzKLncmtz9WT)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

VogueAI — virtual wardrobe

Design a mobile wardrobe for Isabella. She sets style preferences, browses and scans clothes, finds outfits, plans her week and manages reminders. English · light mode · 390 × 780 base viewport; extend long content vertically.

Deliver 21 named editable frames, reusable components and the specified prototype links in your own Figma file.

Prototype & scope

•  Start: Splash → Style Preferences → Usage Context → Access Permissions → Home. Continue or Skip advances the current question; either permission action reaches Home.
•  Daily outfits: Home → Today’s Look or Shuffle. Street Style opens the same Outfit Detail. Plan Week opens Weekly Planner.
•  Wardrobe: Home → View all → Wardrobe. Open Tops or Silk Blouse. Scan from Home, Tops or Empty Wardrobe. Profile opens Settings, then Notifications or Style Evolution.
•  Main navigation: Home (Icon_Home) → 05 · Wardrobe (Icon_Wardrobe) → 08 · Calendar (Icon_Calendar) → 13 · Profile (Icon_Profile) → 19. On London Weather only: Home · Weather (Icon_Weather) is current · Wardrobe · Profile. See each card for its current item.
•  Independent scenarios: Saved Outfits, London Weather, Hidden Gems, Missing Pieces, Help & Tips and Empty Wardrobe. Use the links on their cards. Other controls are entry only.

Use 01 for brand anchors, 02 for default controls, and 04 for named assets. Camera, weather and AI actions are simulated.

Frames · goals · must include · links

Use each exact frame name. Read Must Include by topic. Choose the layout, grouping, hierarchy and state styling yourself.

Onboarding

01_Splash

Goal · Recognize the brand while the app starts.

MUST INCLUDE

•  Brand: “VogueAI” (VogueAI Mark) · “Style, simplified.”

LINKS

→ After launch → 02_Style_Preferences

02_Style_Preferences

Goal · Tell VogueAI which clothing styles suit you.

MUST INCLUDE

•  Actions: Continue · Skip for now
•  Copy: “What's your vibe?” · “Select the styles that resonate with you most. We'll curate outfits just for you.”
•  Styles: Casual (Casual) · Formal (Formal) · Minimalist (Minimalist) · Smart Casual (Smart Casual) · Streetwear (Streetwear) · Vintage (Vintage). Casual and Streetwear selected.

LINKS

→ Continue or Skip for now → 03_Usage_Context

03_Usage_Context

Goal · Tell VogueAI where you spend your time.

MUST INCLUDE

•  Actions: back (Icon_Back) · Continue · Skip
•  Contexts: Events (Icon_Events) · Hybrid Work (Icon_Hybrid_Work) · Office (Icon_Office) · Weekends (Icon_Weekends). None selected.
•  Copy: “Where do you spend most of your time?” · “Help us tailor your wardrobe suggestions to your lifestyle.”
•  Progress: “Step 2 of 3” (Icon_Clock)

LINKS

→ Back → 02_Style_Preferences
→ Continue or Skip → 04_Access_Permissions

04_Access_Permissions

Goal · Understand why access is requested and choose whether to continue.

MUST INCLUDE

•  Access reasons: “Scan Your Closet” (Icon_Allow_Camera) — allow camera access to digitize clothes · “Daily Outfit Ideas” (Icon_Daily_Outfit) — get weather-based outfit suggestions each morning.
•  Actions: Enable Access · Maybe Later
•  Copy: “Let's style you up!” · “To create your perfect wardrobe and give you daily inspiration, we need a little access.” · “Your data is private & never shared.” (Icon_Privacy)

LINKS

→ Enable Access or Maybe Later → 05_Home

Home & outfit choices

05_Home

Goal · See today’s outfit, check wardrobe usage and reach common actions.

MUST INCLUDE

•  Account: “Good Morning,” · Isabella
•  Actions: “Quick Actions” · Scan New Item (Icon_Scan) · Plan Week (Icon_Plan)
•  Main navigation: current Home
•  Outfit: “Today’s Look” (DATA · Today’s outfit) · Shuffle (Icon_Sparkle).
•  Recently added: “Recently Added” · White Sneakers (Footwear), Gold Link Chain (Accessories), Silk Blouse (Tops), each with its image (DATA · Wardrobe items) · View all.
•  Usage: “Wardrobe Usage” (Icon_Usage) · 60% worn this month · +5% from last month (Icon_Trend) · Tops & Tees 82% most worn · Jackets 12% least worn · Full Report.
•  Weather: New York · “Sunny, 72°F” (Icon_Weather)

LINKS

→ Today outfit → 06_Outfit_Detail
→ Shuffle → 07_Outfit_Alternatives
→ Scan New Item → 10_Scan_Item
→ Plan Week → 13_Weekly_Planner
→ View all → 08_Wardrobe
→ Full Report is entry only

06_Outfit_Detail

Goal · Understand the suggested outfit and its color match.

MUST INCLUDE

•  Actions: back (Icon_Back) · edit outfit (Icon_Edit) · more (Icon_More) · Save Look (Icon_Heart) · Swap Item (Icon_Swap)
•  Copy: “Outfit Detail”
•  Harmony: “Color Harmony” · 94% Match and explanation (DATA · Today’s outfit).
•  Outfit: today’s outfit image, Sunny Day and Office tags, and four items (DATA · Today’s outfit).

LINKS

→ Back → 05_Home
→ Save Look, Swap Item, edit outfit and more are entry only

07_Outfit_Alternatives

Goal · Compare three alternatives for the same weather.

MUST INCLUDE

•  Actions: Generate New Options; Select this Look on each option
•  Copy: “Outfit Alternatives” · “3 curated options”
•  Main navigation: current Home
•  Options: three alternatives with name, outfit, explanation, match and photo (DATA · Alternative outfits).
•  Weather: “Sunny, 72°F” (Icon_Weather)

LINKS

→ Street Style / Select this Look → 06_Outfit_Detail (same outfit)
→ Other selections and Generate New Options are entry only

Wardrobe, scan & saved looks

08_Wardrobe

Goal · Find clothes in the wardrobe.

MUST INCLUDE

•  Categories: All Items · Tops · Bottoms · Outerwear · Shoes · Accessories; current All Items
•  Collection: 124 items total; six sample items with photo, category and brand (DATA · Wardrobe items).
•  Copy: “Wardrobe” · “Total 124 items”
•  Main navigation: current Wardrobe
•  Search: “Search your clothes...” (Icon_Search) · filter (Icon_Filter)

LINKS

→ Tops → 09_Tops
→ Silk Blouse → 11_Item_Detail
→ Search and other categories/items are entry only

09_Tops

Goal · Browse tops and find a piece to use or add.

MUST INCLUDE

•  Actions: back (Icon_Back) · search (Icon_Search) · Add New · Select
•  Collection: “24 Items”; four sample tops with photo, attributes and any status (DATA · Wardrobe items).
•  Copy: “Tops”
•  Filters: All Tops (Icon_Chevron_Down) is current · Color · Frequency · Recent
•  Main navigation: current Wardrobe

LINKS

→ Back → 08_Wardrobe
→ Silk Blouse → 11_Item_Detail
→ Add New → 10_Scan_Item

10_Scan_Item

Goal · Scan an item and review the detected details.

MUST INCLUDE

•  Actions: back (Icon_Back) · capture · flash off (Icon_Flash_Off) · switch camera (Icon_Switch_Camera) · Save to Wardrobe (Icon_Check)
•  Copy: “Add New Item” · “AI Detected Details” · “Scanning Item...”
•  Detection: Category = Summer Blouse · Color = Beige (Icon_Color); an Edit action for each
•  Media: Silk Blouse camera sample (Silk Blouse)

LINKS

→ Back → 08_Wardrobe
→ Save to Wardrobe, capture, flash, switch camera and Edit are entry only

11_Item_Detail

Goal · Review an item’s usage and a suggested pairing.

MUST INCLUDE

•  Actions: back to Wardrobe (Icon_Back) · Archive (Icon_Archive) · Edit Details (Icon_Edit) · Pair with...
•  Item: Silk Blouse (DATA · Wardrobe items) · “Purchased from Zara” · Cream · Summer · Formal.
•  Main navigation: current Wardrobe
•  Suggestion: “AI Suggestion” · “Great match for tomorrow's sunny weather.”
•  Usage: “Last Worn” 3 days ago · “Usage Count” 12

LINKS

→ Back to Wardrobe → 08_Wardrobe
→ Edit Details, Archive and Pair with... are entry only

12_Saved_Outfits

Goal · Find a previously saved outfit.

MUST INCLUDE

•  Collection: four saved looks with name, outfit and photo (DATA · Saved outfits). Include Wear Today for each.
•  Copy: “Your Collection” · “Saved Outfits”
•  Filters: All (current) · Casual Chic · Office · Evening · Vacation
•  Main navigation: current Wardrobe
•  Search: “Search looks, items...” (Icon_Search)

LINKS

→ Search, filters and Wear Today are entry only

Plan & wardrobe insights

13_Weekly_Planner

Goal · See what is planned for the week and which days are open.

MUST INCLUDE

•  Actions: planner options (Icon_More) · edit today’s look (Icon_Edit) · plan Friday/Saturday/Sunday (Icon_Plus)
•  Calendar: February 12–18, 2024; Wednesday the 14th is today; four planned days and three unplanned (DATA · Weekly planner).
•  Copy: “February 2024” · “Weekly Planner” · “Week Planned” · “4/7 Days” · “You're on track! Plan 3 more outfits to complete your week.”
•  Main navigation: current Calendar

LINKS

→ Today outfit → 06_Outfit_Detail
→ Planner options, edit and unplanned-day actions are entry only

14_Weather_Forecast

Goal · Find clothing suitable for rain in a separate weather example.

MUST INCLUDE

•  Actions: back (Icon_Back) · Customize
•  Advice: AI Insight (DATA · Rain recommendations).
•  Copy: “Weather Forecast” · “Curated for Rain”
•  Main navigation: Weather variant; current Weather
•  Outfits: three recommendations with descriptions, tags and photo samples (DATA · Rain recommendations).
•  Weather: Rainy Day · London, UK · 58°F · Feels like 54°F · 90% Precip (Icon_Precipitation) · 12 mph Wind (Icon_Wind)

LINKS

→ Back or Home → 05_Home
→ Customize is entry only

15_Hidden_Gems

Goal · Rediscover pieces that have not been worn in over a month.

MUST INCLUDE

•  Copy: “Hidden Gems” · “Rediscover Your Closet” · “Rediscover pieces you haven’t worn in over 30 days.”
•  Main navigation: current Wardrobe
•  Suggestions: three pieces with last-worn ages, pairing suggestions and media (DATA · Hidden gems). Include View Outfit for each.

LINKS

→ View Outfit is entry only

16_Missing_Pieces

Goal · Identify additions that expand the wardrobe’s outfit options.

MUST INCLUDE

•  Analysis: “Wardrobe Analysis” · “Missing Pieces” · 78% versatility · “Unlock 13 New Looks”. Explain that three basics connect existing orphan items.
•  Main navigation: current Wardrobe
•  Suggestions: three items with rationale, unlock counts and media (DATA · Missing pieces). Include I own this and See Combinations for each.

LINKS

→ I own this and See Combinations are entry only

Preferences, profile & empty state

17_Notifications

Goal · Understand and adjust which reminders are enabled.

MUST INCLUDE

•  Copy: “Notifications” · “Customize how you receive updates about your daily style, local weather, and wardrobe analytics.”
•  Main navigation: current Profile
•  Reminders: Daily Outfit Reminder (Icon_Daily_Outfit) — on, 8:00 AM daily · Weather Alerts (Icon_Weather) — on, sudden changes · Closet Insights (Icon_Insights) — off, weekly usage and style summary.

LINKS

→ Back → 19_Settings
→ Show the specified settings state; no alternate frames required

18_Style_Evolution

Goal · Review how personal style has changed over six months.

MUST INCLUDE

•  Copy: “Your Journey” · “Style Evolution”
•  Current style: “Eclectic Soul” · “Trend Alert” · “You’ve embraced bold patterns and textures this month, moving away from minimalism.”
•  Main navigation: current Profile
•  Most worn: Outerwear 15 (+3 this week) · Accessories 8 (Trending up) · Tops 12 (Consistent).
•  Palette: Earth 1 · Sage 2 · Cream 3. Choose their visual representation.
•  Timeline: “Last 6 Months” · Eclectic now · Casual Chic 2 months ago · Minimalist 6 months ago.

LINKS

→ Back → 19_Settings

19_Settings

Goal · Find account, personalization and notification settings.

MUST INCLUDE

•  Account: Isabella · Premium Member · initial I
•  Actions: Log Out
•  Copy: “Settings” · “Version 2.4.0 (Build 18)”
•  General: Account (Icon_Chevron_Right) · Notifications (Icon_Notifications) · Data & Privacy
•  Main navigation: current Profile
•  Personalization: Style Profile · Preferences

LINKS

→ Notifications → 17_Notifications
→ Style Profile → 18_Style_Evolution
→ Preferences, Account, Data & Privacy and Log Out are entry only

20_Help_and_Tips

Goal · Find practical tips and common questions about the wardrobe.

MUST INCLUDE

•  Copy: “Help & Tips” · “Quick Tips” (Icon_Tips) · “Common Questions” · “How it Works”
•  FAQ: “How do I reset my style?” · “Can I add items manually?” · “Is my wardrobe private?”
•  Main navigation: current Profile
•  Quick tips: Clear Photos (Icon_Photo_Tip) — use natural light · Daily Mix (Icon_Daily_Mix) — refresh the dashboard · Rate Looks (Icon_Rate_Looks) — like outfits · Wardrobe (Icon_Wardrobe) — keep the closet updated.
•  Search: “Search for help...” (Icon_Search)
•  Steps: 1 Scan Items (Icon_Scan) → 2 AI Plan (Icon_Plan) → 3 Get Styled

LINKS

→ Back → 19_Settings
→ Search and FAQ entries are entry only

21_Empty_Wardrobe

Goal · Understand the empty wardrobe and start the first scan.

MUST INCLUDE

•  Actions: Add an Item
•  Copy: “My Wardrobe” · “Start Your Collection” · “Your closet is looking a bit light! Let's add your first item.”
•  Main navigation: current Wardrobe
•  Media: empty wardrobe illustration (Illustration_Empty_Wardrobe)
•  State: empty wardrobe, no item records

LINKS

→ Add an Item → 10_Scan_Item

Fixed data & copy

Use these records as specified. Media names match 04. Choose how to arrange and crop assets.

Today’s outfit

•  Casual Chic — “Beige Trench & Denim” — “Perfect for a sunny coffee run.” (Beige Trench and Denim).
•  Sunny Day · Office. Top: Silk Blouse; Bottom: Straight Leg Jeans (placeholder); Shoes: White Sneakers; Accessory: Gold Chain. Photos: see Wardrobe items.
•  “94% Match” is the color harmony score. “The beige trench creates a perfect neutral base, allowing the gold accents to add warmth without overpowering the look.”

Alternative outfits

•  Street Style — Beige Trench & Denim · 98% Match · “Classic layering for transitional weather.” (Beige Trench and Denim).
•  Office Chic — Silk Blouse & Slacks · 94% Match · “Professional yet breathable for the office.” (Silk Blouse).
•  Casual Friday — White Tee & Sneakers · 88% Match · “Relaxed vibe for a low-key day.” (White Sneakers).

Wardrobe items

•  All Items: Beige Trench · Outerwear, Burberry (Beige Trench and Denim) · Gold Link Chain · Accessories, Mejuri (Gold Chain) · Linen Shirt · Tops, Uniqlo (placeholder).
•  All Items: Silk Blouse · Tops, Zara (Silk Blouse) · Straight Leg Jeans · Bottoms, Levi’s (Beige Trench and Denim) · White Sneakers · Shoes, Nike (White Sneakers).
•  Tops: Beige Knit Sweater · Casual, Beige, Frequent (Beige Knit Sweater) · Black Turtleneck · Basic, Black (Black Turtleneck) · Silk Blouse · Formal, Cream, last worn 3 days ago (same photo as All Items) · Striped Tee · Casual, Pattern, New (Striped Tee).

Saved outfits

•  Coffee Date — Beige Trench & Denim (Beige Trench and Denim).
•  Summer Office — Silk Blouse & Slacks (Silk Blouse).
•  Weekend Walk — Sneakers & Shorts (White Sneakers).
•  Dinner Party — Gold Chain & LBD (Gold Chain).

Weekly planner

•  Mon 12 — Casual Monday · White Sneakers & Jeans (White Sneakers).
•  Tue 13 — Work Meeting · Silk Blouse (Silk Blouse).
•  Wed 14 (today) — Today’s Look · Beige Trench & Denim · 72°F (Beige Trench and Denim, White Sneakers, Gold Chain) · unnamed accessory placeholder.
•  Thu 15 — Dinner Date · Gold Accessories Focus (Gold Chain).
•  Fri 16 — “Plan outfit for Friday” · Sat 17 — “Plan outfit for Saturday” · Sun 18 — “Plan outfit for Sunday”.

Rain recommendations

•  “AI Insight: Waterproof layers and closed-toe shoes are recommended. Keep fabrics breathable but resistant.”
•  The Classic Trench — “Water-resistant cotton gabardine paired with dark denim.” · Waterproof · Windproof (Beige Trench and Denim).
•  Urban Utility — “Combat boots with high traction soles and a waxed canvas jacket.” · Non-slip · Warm · clothing placeholder.
•  Pop of Color — “Brighten the grey skies with a vivid silk scarf and breathable layers.” · Breathable · Vibrant · clothing placeholder.

Hidden gems

•  Vintage Jacket — “Not worn in 45 days” · “Try it with...” · “A flowy midi skirt for a structured-meets-soft look.” (Denim Jacket); use placeholders for pairing samples.
•  Silk Scarf — “Not worn in 32 days” · “Refresh it with...” · “A classic white tee and high-waist jeans.” · clothing placeholder; use a placeholder for the pairing sample.
•  Patterned Pants — “Not worn in 60 days” · “Style it with...” · “A solid neutral sweater to balance the pattern.” · clothing placeholder; pairing sample (Beige Knit Sweater).

Missing pieces

•  White Linen Shirt · Top Pick · “Bridges the gap between your patterned skirts and weekend denim.” · Unlocks 6 Outfits · +4 additional preview items · clothing placeholder.
•  Classic Trench · “Elevates your casual layers instantly. Essential for transition weather.” · Unlocks 4 Outfits · +3 additional preview items (Beige Trench and Denim).
•  Gold Link Chain · “The finishing touch that makes basic tees feel intentional.” · Unlocks 3 Outfits · +2 additional preview items (Gold Chain).
•  Preview samples: White Linen Shirt → sneakers and chain (White Sneakers, Gold Chain) · Classic Trench and Gold Link Chain → blouse (Silk Blouse). The +N values count other previews, not extra unlocked outfits.

Fixed / Yours

Fixed

•  Frame names, links, data, copy and specified business states
•  Brand primary #D4A373 · Inter and Playfair Display · named media
•  Default Button and Text Field; optional system shell

Yours

•  Layout, hierarchy, type scale, spacing, crop and all remaining colors
•  Headers, navigation, business components and visual state treatments

Evaluation & handoff

Checklist coverage · data, copy and media accuracy · specified links · hierarchy · visual consistency · component reuse · state design.

Submit the link to your own Figma file with the 21 named editable frames, reusable components and specified prototype links.

## 01 · Foundations 视觉规范

01  /  FOUNDATIONS

Brand primary & typefaces

Brand Primary  ·  #D4A373

Inter · Playfair Display

These are the two permitted UI typefaces. Choose where each is used.

Build the remaining palette, type scale, spacing, radii and elevation for your design.
