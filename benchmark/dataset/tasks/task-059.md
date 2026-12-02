# Recipeo

Task `task-059` · Phone · 12 required screens

[Read-only Figma starter](https://www.figma.com/design/CqkbHtNJurgreyGG2L2bUv/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Recipeo — recipe sharing app

Design the complete Recipeo mobile app: a cooking community where Nadia signs up, browses and searches recipes, reads a recipe in full, uploads one of her own in two steps, and keeps everything on her profile.
Canvas 375 × 812, light mode only. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 12 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links. A card that names several frames lists what they share and how each one differs.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, semantic colors (success, liked, selected, disabled)), plus type scale, spacing, radii and elevation, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the main navigation, selection controls and every business component as reusable components in your file.
5. Use the food photos, the success illustration, the Google mark and icons from 04 · Media; names in parentheses are component names on that page. People have no photos: use Avatar_Neutral for every cook and author.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit. “Entry only” means the control is shown but not linked.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Onboarding

Goal: Understand what Recipeo is for.

MUST INCLUDE

• Actions: Get Started
• Copy: “Start Cooking” · “Let’s join our community to cook better food!”
• Photos: a collage of food photos from 04 · Media

LINKS

→ Get Started → 02_Sign_In

02_Sign_In

Goal: Sign in to an existing account.

MUST INCLUDE

• Actions: Login · Forgot password? · Google (Logo_Google) · “Don’t have any account? Sign Up”
• Copy: “Welcome Back!” · “Please enter your account here” · “Or continue with”
• Fields: Email or phone number (Icon_Mail) · Password with show/hide (Icon_Lock, Icon_Show) — both empty

LINKS

→ Login → 05_Home
→ Sign Up → 03_Sign_Up
→ Forgot password, Google: entry only

03_Sign_Up

Goal: Create an account.

MUST INCLUDE

• Actions: Sign Up
• Copy: “Welcome!” · “Please enter your account here”
• Fields: Email or phone number · Password, filled and masked
• Keyboard: the system keyboard
• Password rules: “Your Password must contain:” · “At least 6 characters” · “Contains a number”, both met (Icon_Check)

LINKS

→ Sign Up → 04_Verification_Code

04_Verification_Code

Goal: Confirm the emailed code.

MUST INCLUDE

• Actions: Verify · Send again
• Code: 4 digits, all entered — 8 8 7 6
• Copy: “Check your email” · “We’ve sent the code to your email”
• Keyboard: the system keyboard
• Timer: “code expires in: 03:12”

LINKS

→ Verify → 05_Home
→ Send again: entry only

05_Home

Goal: Browse recipes.

MUST INCLUDE

• Categories: “Category” · Food · Drink · All, with All current
• Main navigation: current tab Home
• Recipes: the 4 recipe cards in Fixed data, each with photo, title, category, cooking time, author with Avatar_Neutral and a favorite mark (Icon_Heart)
• Search: “Search” (Icon_Search)

LINKS

→ search → 06_Search
→ a recipe → 08_Recipe_Detail
→ tabs → 05 / 09 / — / — / 12
→ categories, favorite: entry only

06_Search

Goal: Look for a recipe.

MUST INCLUDE

• Actions: back (Icon_Back) · clear (Icon_Close_Circle)
• Keyboard: the system keyboard
• Recent: “Sandwich” · “Pancakes” · “Salad” (Icon_Recent)
• Suggestions: “Search suggestions” · sushi · sandwich · seafood · fried rice (Icon_Trending)

LINKS

→ back → 05_Home
→ a suggestion → 07_Search_Results

07_Search_Results

Goal: Read the results for one search.

MUST INCLUDE

• Actions: back (Icon_Back) · filter (Icon_Filter)
• Main navigation: current tab Home
• Query: “Sandwich”
• Recipes: the same 4 recipe cards as 05_Home

LINKS

→ back → 06_Search
→ a recipe → 08_Recipe_Detail
→ filter: entry only

08_Recipe_Detail

Goal: Cook from a recipe.

MUST INCLUDE

• Actions: back (Icon_Back) · favorite (Icon_Heart_Filled) · share (Icon_Share)
• Author: Elena Shelby with Avatar_Neutral · “273 Likes”
• Description: “Description” and the text in Fixed data
• Ingredients: “Ingredients” · 4 Eggs · 1/2 Butter · 1/2 Butter
• Recipe: “Cacao Maca Walnut Milk” · Food · 60 mins, with its photo
• Steps: “Steps” · step 1 and its text

LINKS

→ back → 07_Search_Results

09_Upload_Step_1 · 10_Upload_Step_2

Goal: Upload a recipe in two steps.

MUST INCLUDE

• Actions: Cancel · 09 Next — 10 Back · Next
• Cover: 09 “Add Cover Photo” · “(up to 12 Mb)” (Icon_Camera)
• Duration: 09 “Cooking Duration (in minutes)” · <10 · 30 · >60
• Fields 09: “Food Name” placeholder “Enter food name” · “Description” placeholder “Tell a little about your food”
• Fields 10: “Ingredients” with a “Group” row and two “Enter ingredient” rows (Icon_List, Icon_Drag, Icon_Close) · “Steps” with step 1 and “Tell a little about your food”
• Progress: “1/2”

LINKS

→ Cancel → 05_Home
→ 09 Next → 10_Upload_Step_2
→ 10 Back → 09_Upload_Step_1
→ 10 Next → 11_Upload_Success

11_Upload_Success

Goal: Confirm the recipe is published.

MUST INCLUDE

• Actions: Back to Home
• Copy: “Upload Success” · “Your recipe has been uploaded, you can see it on your profile”
• Illustration: Illustration_Upload_Success
• Structure: the message covers 10_Upload_Step_2, which stays visible behind it

LINKS

→ Back to Home → 12_My_Profile

12_My_Profile

Goal: See your own recipes.

MUST INCLUDE

• Account: Nadia Farrell with Avatar_Neutral
• Main navigation: current tab Profile
• Recipes: the 4 recipe cards in Fixed data
• Stats: 32 Recipes · 782 Following · 1.287 Followers
• Views: “Recipes” and “Liked”, with Recipes current

LINKS

→ a recipe → 08_Recipe_Detail
→ tabs
→ Liked: entry only

Navigation structure

• Start: 01_Onboarding → 02_Sign_In → 03_Sign_Up → 04_Verification_Code → 05_Home. 02 and 03 link to each other.
• Browse: 05_Home → 06_Search → 07_Search_Results → 08_Recipe_Detail.
• Upload: 09_Upload_Step_1 → 10_Upload_Step_2 → 11_Upload_Success → 12_My_Profile.
• Main navigation on 05, 07 and 12 — five tabs in this order: Home (Icon_Home) · Upload (Icon_Upload) · Scan (Icon_Scan) · Notification (Icon_Notification) · Profile (Icon_Profile). The current tab must match the frame; Scan and Notification are entry only. How it looks is yours.
• Pushed screens with back: 06, 08. Upload runs as its own flow with Cancel.
• There is no scan, notification or liked-recipes screen — do not add frames beyond the 12.

Fixed data & copy

Use these values verbatim. Cooking time is written “>60 mins”.

Account

Nadia Farrell · avatar = Avatar_Neutral
32 Recipes · 782 Following · 1.287 Followers
Verification code: 4 digits, 8 8 7 6, expires in 03:12

Recipe cards (05, 07, 12)

Pancake · Food · >60 mins · Calum Lewis (Photo_Food_1)
Salad · Food · >60 mins · Eilif Sonas (Photo_Food_2)
Pancake · Food · >60 mins · Elena Shelby (Photo_Food_3)
Salad · Food · >60 mins · John Priyadi (Photo_Food_4)
Every author uses Avatar_Neutral

Cacao Maca Walnut Milk (08)

Food · 60 mins · Elena Shelby · 273 Likes (Photo_Food_5)
Description: “A smooth cacao and maca drink with walnut milk — rich enough for breakfast and light enough for the evening.”
Ingredients: 4 Eggs · 1/2 Butter · 1/2 Butter
Steps: step 1 — “Warm the walnut milk, whisk in the cacao and maca, then pour over ice.”

Search

Recent searches: Sandwich · Pancakes · Salad
Suggestions: sushi · sandwich · seafood · fried rice
Result query: Sandwich

Upload

Cover: “Add Cover Photo” · “(up to 12 Mb)”
Food Name placeholder: “Enter food name” · Description placeholder: “Tell a little about your food”
Cooking Duration: <10 · 30 · >60
Ingredients: a “Group” row and two “Enter ingredient” rows · Steps: step 1
Success: “Upload Success” · “Your recipe has been uploaded, you can see it on your profile”

Spare photos

Photo_Food_6 · Photo_Food_7 · Photo_Food_8 are extra food photos for the onboarding collage and any card you add

What is fixed · what is yours

Fixed (given)

• Frame list and exact names
• Must-include content per frame (what, not how)
• Navigation structure and links
• All data and copy
• Brand primary color + Inter
• Media: food photos, illustration, Google mark, icons, neutral avatar
• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, semantic and supporting colors
• Type scale, spacing, radii, elevation
• All states: current tab, current category, met password rule, favorite, filled form
• Headers, main navigation, selection controls and all business components
• Recipe-card, step-list and upload-progress styling

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse
7. State design (current tab, current category and view, met password rules, entered code, favorite recipe, empty and filled upload form)

Deliverable: the link to your own Figma file containing the 12 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Recipeo

Fixed: the brand primary color and the typeface below — they carry the Recipeo identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (success, liked, selected, disabled), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#1FCC79

The Recipeo brand color. Where and how much to use it is your decision.

Typeface

Inter

Aa Bb Cc 0123456789  >60 mins  273 Likes

Use Inter for all UI text (Regular / Medium / Semi Bold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only.
