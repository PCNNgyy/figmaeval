# Nimbus

Task `task-056` · Phone · 5 required screens

[Read-only Figma starter](https://www.figma.com/design/h0OMB8YAyddeUpZxynR9GA/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Nimbus — weather forecast app

Design the complete Nimbus mobile app: a weather app where the user reads today’s conditions for their city, switches to a second saved city, checks weather notifications, searches for a place and opens the hourly and eight-day forecast.

Canvas 414 × 896 (iPhone), light UI over a sky background. The source uses a vertical gradient from #47BFDF to #4A91FF behind every screen; the exact background treatment is yours. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 5 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, sunny / cloudy / rain / alert / disabled), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the header, the back action and every business component as reusable components in your file.

5. Use the weather glyphs, the map and the icons from 04 · Media. The glyphs are white, so they need a coloured surface behind them.

6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Home_Semarang

Goal: Read today’s weather for the current city.

MUST INCLUDE

• Actions: notifications with an unread dot (Icon_Notification) · options (Icon_Options)

• Condition: “Cloudy” · Illustration_Weather_Cloudy

• Date: “Today, 12 September”

• Location: “Semarang” (Icon_Location)

• Measurements: “Wind” 10 km/h (Icon_Wind) · “Hum” 54 % (Icon_Humidity)

• Primary action: “Forecast report”

• Temperature: 29°

LINKS

→ “Forecast report” → 05_Detail

→ notifications → 03_Notifications

→ location → 04_Search

→ swipe / city switch → 02_Home_Surabaya

02_Home_Surabaya

Goal: Read today’s weather for the second saved city.

MUST INCLUDE

• Actions: notifications with an unread dot · options

• Condition: “Sunny” · Illustration_Weather_Sunny

• Date: “Today, 12 September”

• Location: “Surabaya”

• Measurements: “Wind” 15 km/h · “Hum” 26 %

• Primary action: “Forecast report”

• Temperature: 34°

LINKS

→ “Forecast report” → 05_Detail

→ notifications → 03_Notifications

→ location → 04_Search

→ swipe / city switch → 01_Home_Semarang

03_Notifications

Goal: Read the weather notifications.

MUST INCLUDE

• Background: 01_Home_Semarang stays visible behind the notification panel

• Copy: “Your notification”

• Groups: “New” and “Earlier”

• Notifications: 3 entries, each with an icon, its message and its relative time (Icon_Sun_Small, Icon_Rain_Small)

LINKS

→ back / tap outside → 01_Home_Semarang

04_Search

Goal: Search for a place and pick one of the recent ones.

MUST INCLUDE

• Actions: voice input (Icon_Mic) · locate me (Icon_Focus)

• Map: the map surface (Photo_Map) behind the sheet

• Recent: “Recent search” · 3 cities, each with its name, its high / low temperatures, a time icon (Icon_Clock) and an open arrow (Icon_Arrow)

• Search: an empty field with the placeholder “Search here”

LINKS

→ “Surabaya” → 02_Home_Surabaya

→ back → 01_Home_Semarang

05_Detail

Goal: Read the hourly and the eight-day forecast.

MUST INCLUDE

• Actions: “Back” (Icon_Expand)

• Attribution: “Weather data by Nimbus”

• Hourly: “Today” · “Sep, 12” · 5 hourly cards, each with its temperature, its time and a condition glyph

• Next days: “Next Forecast” · 8 rows, each with its date and its temperature

LINKS

→ “Back” → 01_Home_Semarang

Navigation structure

• Entry: 01_Home_Semarang.

• 01 and 02 are the same Home screen for two saved cities, switched in place — they share the same layout, header and actions.

• 03_Notifications is an overlay over 01_Home_Semarang; the home screen must stay visible behind it.

• 04_Search is a sheet over the map; 05_Detail is a pushed screen with a “Back” action.

• There is no settings, add-city, hourly-detail or alert screen: do not add frames beyond the 5.

• The app has no tab bar — navigation is the header actions plus the city switch.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called Nimbus. It has no logo image — set the wordmark in the task typeface.

The original kit credited a real commercial weather service on the detail screen — use “Weather data by Nimbus”.

Semarang (01)

“Semarang” · “Today, 12 September”

29° · “Cloudy”

“Wind” 10 km/h · “Hum” 54 %

Button: “Forecast report”

Surabaya (02)

“Surabaya” · “Today, 12 September”

34° · “Sunny”

“Wind” 15 km/h · “Hum” 26 %

Button: “Forecast report”

Notifications (03)

Title “Your notification” · groups “New” and “Earlier”

New: “A sunny day in your location, consider wearing your UV protection” · 10 minutes ago

Earlier: “A cloudy day will occur all day long, don’t worry about the heat of the sun” · 1 day ago

Earlier: “Potential for rain today is 84%, don’t forget to bring your umbrella.” · 2 days ago

Search (04)

Placeholder: “Search here” (empty)

“Recent search”: Surabaya 34° / 23° · Banjarmasin 30° / 21° · Yogyakarta 32° / 21°

Detail — hourly (05)

“Today” · “Sep, 12”

29°C 15.00 · 26°C 16.00 · 24°C 17.00 · 23°C 18.00 · 22°C 19.00

Detail — next forecast (05)

Sep, 13 21° · Sep, 14 22° · Sep, 15 34° · Sep, 16 27°

Sep, 17 32° · Sep, 18 25° · Sep, 19 25° · Sep, 20 25°

Weather glyphs in 04 · Media

Illustration_Weather_Sunny · Illustration_Weather_Cloudy · Illustration_Weather_Sun_Cloudy

Illustration_Weather_Rain · Illustration_Weather_Thunder · Illustration_Weather_Cloud_Moon

Which glyph goes with each hour and each day is your decision — only the two Home conditions are fixed.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy

• Brand primary color + Overpass

• Media: the weather glyphs, the map, the icons

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• The sky background treatment and all other colors: neutrals, text, surfaces, condition and alert colors

• Type scale, spacing, radii, elevation

• All states: unread notification, empty search field, selected city, pressed, disabled

• The header and every business component (weather hero card, hourly card, forecast row, notification row, recent-search row, search sheet)

• How temperature, wind and humidity are visualised

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on an image-led layout

5. Visual quality & consistency of your own system

6. Component reuse (one hero card, one hourly card, one forecast row)

7. State design (unread dot, empty search, two city states)

Deliverable: the link to your own Figma file containing the 5 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Nimbus

Fixed: the brand primary color and the typeface below — they carry the Nimbus identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (sunny, cloudy, rain, alert, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#4A91FF

The Nimbus brand color. Where and how much to use it is your decision.

Typeface

Overpass

Aa Bb Cc 0123456789  29°  54 %

Use Overpass for all UI text (Light / Regular / SemiBold / Bold / Black available).

Canvas: 414 × 896 (iPhone). Light UI over a sky background. The source uses a vertical gradient from #47BFDF to #4A91FF behind every screen — the exact background treatment is yours.
