# Careerplace

Task `task-081` · Phone · 13 required screens

[Read-only Figma starter](https://www.figma.com/design/7qpr77Mlr1OdYeOsxD3mpq)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Careerplace — learning and careers

Design Careerplace for Jane Sodi: create or access an account, explore learning, find jobs and review profile activity. English · USD · dark theme · 393 × 852 mobile base viewport. Allow long content to scroll.

Deliver 13 named editable frames, reusable components and the specified links in your own Figma file.

Prototype & scope

•  Entry: 00 Splash → 01 Welcome → Sign up (02) or Sign in (02B) → 03 Home.
•  Learning: Home → Learning (04) → Interface Design (05) → Back to 04.
•  Career & account: Career (07) → Favorites (08). Profile (09) → Settings (10) or Notifications (03B); Home also opens Notifications.
•  Main navigation in order: Home (Icon_Home) → 03 · Search (Icon_Search) → 06 · Learning (Icon_Learning) → 04 · Career (Icon_Career) → 07 · Profile (Icon_Profile) → 09. Apply wherever main navigation is listed. Back from Notifications returns to its source screen.
•  The listed actions wire the prototype. Search results, individual jobs, settings entries, playback and other unspecified actions are entry only.

Use 01 for brand anchors, 02 for default controls, and 04 for named artwork and icons.

Frames · goals · must include · links

Use the exact names. Read Must Include by topic. Design the layout, grouping and visual emphasis yourself.

Entry & account access

00_Splash

Goal · Recognize Careerplace at launch.

MUST INCLUDE

•  Brand: wordmark “careerplace//” (Logo_Careerplace)

LINKS

→ After launch → 01_Welcome

01_Welcome

Goal · Understand the app’s purpose and begin account creation.

MUST INCLUDE

•  Actions: Sign in · Sign up
•  Copy: “Let’s start your career!”
•  Media: welcome illustration (Illustration_Welcome)

LINKS

→ Sign up → 02_Create_Account
→ Sign in → 02B_Sign_In

02_Create_Account

Goal · Review the account details and enter the app.

MUST INCLUDE

•  Action: Create an account
•  Copy: “Create account”
•  Form: Email = jane.sodi@example.com · Full name = Jane Sodi · Username = design_ninja; all three values present

LINKS

→ Create an account → 03_Home

02B_Sign_In

Goal · Enter the app as a returning learner.

MUST INCLUDE

•  Actions: Log in
•  Copy: “Log in”
•  Form: Email = jane.sodi@example.com · Password = masked; both values present

LINKS

→ Log in → 03_Home

Home, notifications & learning

03_Home

Goal · Browse courses and reach the learning schedule.

MUST INCLUDE

•  Account: “Hello, Jane” (Avatar_Jane) · notifications with unread indicator (Icon_Notifications)
•  Categories: Coding · Game dev · Java · Marketing · Python · UX/UI
•  Collection: Courses · Lectures · On Top, two items each (DATA · Course catalog)
•  Main navigation: current Home

LINKS

→ Notifications → 03B_Notifications
→ Learning → 04_Learning_Calendar
→ Course, category and favorite actions are entry only.

03B_Notifications

Goal · Review learning reminders, messages and awards.

MUST INCLUDE

•  Actions: back (Icon_Back) · clear all (Icon_Delete) · dismiss each notification (Icon_Close)
•  Copy: “Notifications” · “No more notifications” after the list
•  Main navigation: current Home
•  Messages: “Hi, Jane! You have one unfinished lecture. Watch it to complete your progress.” · “You have a new unread message!” · “You’re in the top 100 students. Congratulations! You’ve earned 1,000 rating points.”

LINKS

→ Back → originating Home or Profile. Home → 03_Home. Clear and dismiss are entry only.

04_Learning_Calendar

Goal · See the selected day’s online work and open the first lesson.

MUST INCLUDE

•  Calendar: Mon 20 through Sun 26; Tue 21 selected. Activity indicators on Wed 22 and Sat 25.
•  Copy: “CALENDAR” · “Items and tasks”
•  Filters: All (current) · Unread with indicator
•  Main navigation: current Learning
•  Schedule: three items with title, time, task count and Online (Icon_Online) (DATA · Tuesday schedule)

LINKS

→ Interface Design → 05_Lesson_Detail
→ Home → 03_Home. Other schedule entries and calendar controls are entry only.

05_Lesson_Detail

Goal · Review the Interface Design lesson and locate the homework entry.

MUST INCLUDE

•  Actions: back (Icon_Back) · favorite (Icon_Heart) · download (Icon_Download) · “Home work” (Icon_Chevron_Right)
•  Copy: “My learning” · “Interface Design” · “Learn how to create clear, usable interfaces. Watch the video, then complete the homework.”
•  Main navigation: current Learning
•  Video: lesson cover (Photo_Lesson) · verification badge (Icon_Verified) · 48:03 · play (Icon_Play) · progress partway through

LINKS

→ Back or Learning → 04_Learning_Calendar
→ Home → 03_Home. Playback, homework, favorite and download are entry only.

Search & career

06_Search

Goal · Find subjects and reach available category entries.

MUST INCLUDE

•  Actions: See all (Icon_Chevron_Right) · filter (Icon_Filter)
•  Categories: UX/UI Design · Adobe Photoshop · Adobe XD · Java · Lightroom · Adobe Illustrator
•  Copy: “Popular search” · “Categories”
•  Main navigation: current Search
•  Popular search: Adobe Photoshop · C++ · FigJam · Java · Portfolio · UX/UI (selected)
•  Search: empty query field (Icon_Search)

LINKS

→ Search actions, category entries and See all are entry only.

07_Career

Goal · Browse jobs and find saved openings.

MUST INCLUDE

•  Actions: Favorites (Icon_Bookmark) · search (Icon_Search) · filter (Icon_Filter)
•  Copy: “Career” · “Jobs”
•  Jobs: four job records with company, location, description, work arrangement and seniority (DATA · Job board). Junior UI Designer is saved.
•  Main navigation: current Career

LINKS

→ Favorites → 08_Favorites
→ Search, filters, individual openings and save actions are entry only.

08_Favorites

Goal · Review saved items across jobs and learning.

MUST INCLUDE

•  Actions: back (Icon_Back)
•  Copy: “Favorites”
•  Courses: UX/UI Designer and SMM & Marketing (DATA · Course catalog)
•  Jobs: Junior UI Designer and QA Engineer (DATA · Job board)
•  Lectures: Adobe Full Course and Design Portfolio + 2 Cases (DATA · Course catalog)
•  Main navigation: current Career

LINKS

→ Back or Career → 07_Career
→ Item actions are entry only.

Profile & settings

09_Profile

Goal · Check profile activity and locate account settings.

MUST INCLUDE

•  Account: “Jane Sodi” (Avatar_Jane) · “My profile”
•  Actions: settings (Icon_Settings) · notifications with unread indicator (Icon_Notifications)
•  Analytics: “Analytics” · “10 Days” (Icon_Chevron_Down) · selected point 65 Views, 12 Jan, 2024, +55%. The other data points illustrate a trend.
•  Document: “CV_Jane Sodi.pdf” (Icon_Document) · “Views 39” · download (Icon_Download) and share (Icon_Share)
•  Main navigation: current Profile
•  Views: Statistics (selected) · Portfolio · Reviews

LINKS

→ Settings → 10_Profile_Settings
→ Notifications → 03B_Notifications
→ Other profile actions are entry only.

10_Profile_Settings

Goal · Locate account management and support.

MUST INCLUDE

•  Account: Jane Sodi (Avatar_Jane) · “My profile”
•  Actions: back (Icon_Back) · Log out
•  Entries: About the app · Edit profile · Payment · Support
•  Main navigation: current Profile

LINKS

→ Back → 09_Profile
→ Log out and all settings entries are entry only.

Fixed data & copy

Course catalog · 03 / 08

Name · rating · duration · learners · price · artwork

Courses

UX/UI Designer · 4.7 · 147 h · 10k learners · $800 (Art_UX_UI) · favorited
SMM & Marketing · 4.9 · 125 h · 7k learners · $400 (Art_Marketing)

Lectures

Figma Components · 4.9 · 26 h · 9k learners · $100 (Art_Figma)
Design Portfolio + 2 Cases · 5.0 · 10 h · 17k learners · $300 (Art_Portfolio)

On Top

Adobe Full Course · 5.0 · 147 h · 10k learners · $800 (Art_Adobe)
Java Developer · 5.0 · 250 h · 3k learners · $800 (Art_Java)

Tuesday schedule · 04

Interface Design · 09:00–12:30 · 1 Task · Online
Portfolio Design · 14:00–15:00 · 3 Tasks · Online
Figures in Figma · 15:30–17:30 · 2 Tasks · Online

Job board · 07 / 08

Use company initials as marks. The selected favorite on Career is Junior UI Designer.

UX Designer · Searchlight · California, USA · Full-time · Middle — Design intuitive user interfaces for a growing product team.
QA Engineer · Orchard Systems · New York, USA · Hybrid · Middle+ — Test product releases and help improve quality in a hybrid team.
Junior UI Designer · Skyline Studio · London, UK · Remote · Junior — Help the digital engagement team design clear, accessible experiences.
Content Designer · Hayni Studio · Warsaw, Poland · Full-time · Senior — Write and refine product content for digital services.

Fixed / Yours

Fixed

•  Frame names, navigation, content, data and initial states
•  Brand primary, typefaces, named assets and default controls

Yours

•  Layout, hierarchy, type scale, spacing and all other colors
•  Headers, navigation, reusable business components and state appearance

Evaluation & handoff

Checklist coverage · accuracy of data and copy · specified links · information hierarchy · visual quality and consistency · reuse · state design.

Submit your own Figma file link with the 13 named frames, components and clickable prototype.

## 01 · Foundations 视觉规范

01 · FOUNDATIONS

Brand primary & typefaces

Brand primary · #D2FF1F

Space Grotesk · Display

Inter · UI

Unbounded · Price numerals

Set the rest of the dark palette, type scale, spacing, radii and elevation for your design.
