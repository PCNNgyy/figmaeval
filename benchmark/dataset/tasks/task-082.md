# Dating

Task `task-082` · Phone · 21 required screens

[Read-only Figma starter](https://www.figma.com/design/Bm2aUUdn3Mp4LwhKUHrGis)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here

L2–V2 DESIGN BENCHMARK   /   DESIGNER STARTER

Dating

A mobile dating app for discovering people, managing matches and starting conversations.

Design David Peterson’s experience from phone verification to browsing nearby profiles and messaging a match.

MOBILE  ·  375 × 812  ·  LIGHT  ·  ENGLISH  ·  21 FRAMES

Prototype paths

•  Onboarding → Sign Up → Phone → Verification → Profile Details → Birthday → Identity → Interests → Contacts → Push Notifications → Discover.
•  Signed-in navigation: Discover (Discover Glyph) · Matches (Matches Glyph) · Messages (Messages Glyph) · Account (Account Glyph), entry only. Jessica’s profile opens from her Discover card. Back (Back Glyph) applies where shown.
•  From Discover, open Filters or Jessica Profile and Gallery. Demonstrate the swipe sequence, the mutual match and the conversation entry. Open Grace’s existing conversation from Messages and Annabelle’s Story from Matches.

Keep the exact frame names below. Extend long screens vertically. Build the specified links and preserve context on back or dismiss.

Screen checklist

Goal, required content and prototype links for each frame.

01_Onboarding

Understand the introduction and start an account.

MUST INCLUDE

•  Actions · Create an account · Sign In.
•  Copy · Premium · “Sign up today and enjoy the first month of premium benefits on us.”
•  Media · Lead portrait (Onboarding Lead Portrait) and side portrait (Onboarding Side Portrait).

LINKS

Create an account → 02_Sign_Up
Sign In · entry only

02_Sign_Up

Choose a sign-up method.

MUST INCLUDE

•  Actions · Continue with email · Use phone number · Facebook (Facebook Mark) · Google (Google Mark) · Apple (Apple Mark).
•  Brand · Sign up to continue (Dating Mark).
•  Legal · Terms of use · Privacy Policy.

LINKS

Use phone number → 03_Phone
Back → 01_Onboarding
Other sign-up and legal destinations · entry only

03_Phone

Enter a number to receive a verification code.

MUST INCLUDE

•  Action · Continue.
•  Input · My mobile · United States +1 (United States Flag) · 202 555 0147 · four-digit code explanation.

LINKS

Continue → 04_Verification
Back → 02_Sign_Up

04_Verification

Verify the number with a one-time code.

MUST INCLUDE

•  Code · 0027 entered · 00:42 remaining · Send again.
•  Input · Numeric keypad or system equivalent.

LINKS

Valid code → 05_Profile_Details
Back → 03_Phone
Send again stays on this screen

05_Profile_Details

Add the basic information for your profile.

MUST INCLUDE

•  Actions · Choose birthday date (Calendar Glyph) · Confirm · Skip.
•  Fields · First name David · Last name Peterson · photo (David Avatar) and edit photo (Photo Edit Glyph).

LINKS

Birthday or Confirm → 06_Birthday
Skip → 07_Identity
Back → 04_Verification
Photo edit · entry only

06_Birthday

Choose and save a birth date.

MUST INCLUDE

•  Action · Save · dismiss.
•  Calendar · July 1995 with the 11th selected · previous and next month entries.
•  Context · Birthday picker over Profile Details.

LINKS

Save → 07_Identity
Dismiss → 05_Profile_Details

07_Identity

Choose how to identify yourself.

MUST INCLUDE

•  Actions · Continue · Skip.
•  Options · Woman · Man selected (Check Glyph) · Choose another.

LINKS

Continue or Skip → 08_Interests
Back → 05_Profile_Details
Choose another · entry only

08_Interests

Pick interests to show other people.

MUST INCLUDE

•  Actions · Continue · Skip.
•  Interests · Art (Art Interest Glyph) · Cooking (Cooking Interest Glyph) · Drink (Drink Interest Glyph) · Extreme (Extreme Interest Glyph) · Karaoke (Karaoke Interest Glyph) · Music (Music Interest Glyph) · Photography (Photography Interest Glyph) · Run (Run Interest Glyph) · Shopping (Shopping Interest Glyph) · Swimming (Swimming Interest Glyph) · Tennis (Tennis Interest Glyph) · Traveling (Traveling Interest Glyph) · Video games (Video Games Interest Glyph) · Yoga (Yoga Interest Glyph). Run, Shopping and Traveling selected.

LINKS

Continue or Skip → 09_Contacts
Back → 07_Identity

09_Contacts

Decide whether to look for friends from contacts.

MUST INCLUDE

•  Actions · Search friends · Skip.
•  Permission · Access to a contact list (Contacts Illustration).

LINKS

Search friends or Skip → 10_Push_Notifications
Back → 08_Interests

10_Push_Notifications

Choose whether to receive match and message alerts.

MUST INCLUDE

•  Actions · Enable notifications · Skip.
•  Permission · “I want to be notified” (Push Notifications Illustration).

LINKS

Either action → 11_Discover
Back → 09_Contacts

11_Discover

Browse nearby people and express interest.

MUST INCLUDE

•  Actions · Like (Like Glyph) · Pass (Pass Glyph) · Super Like (Super Like Glyph) · Filters (Filters Glyph).
•  Context · Discover · Chicago, IL · distance (Location Glyph).
•  Profile · Jessica’s name, age, profession, distance and portrait (DATA · Profile and swipes).

LINKS

Profile card → 19_Jessica_Profile
Filters → 21_Filters
Swipe → 16_Swipe_Right
Shared navigation

12_Messages

Find a conversation or check recent activity.

MUST INCLUDE

•  Activity · You (David Avatar) · Emma (Activity Portrait) · Ava (Onboarding Side Portrait) · Sophia (Onboarding Lead Portrait) · Amelia.
•  Inbox · Conversations with portraits, presence, recency and unread counts (DATA · Inbox).
•  Search · Search field (Search Glyph).

LINKS

Grace → 15_Grace_Chat
Other conversations and activities · entry only
Shared navigation

13_Matches

Review likes and matches by day.

MUST INCLUDE

•  Actions · Like (Like Glyph) · Pass (Pass Glyph) · Sort (Sort Glyph).
•  Context · People who have liked you and your matches.
•  People · People, ages and portraits grouped by day (DATA · Likes and matches).

LINKS

Annabelle’s card → 14_Story
Other people and sorting · entry only
Shared navigation

14_Story

View Annabelle’s story and reply.

MUST INCLUDE

•  Actions · Close (Pass Glyph) · message input · send (Send Glyph).
•  Story · Annabelle (Annabelle Story Photo) · progress.

LINKS

Close → 13_Matches
Send stays in Story

15_Grace_Chat

Read and reply to an existing conversation.

MUST INCLUDE

•  Composer · Message input · stickers (Sticker Glyph) · voice (Microphone Glyph).
•  Context · Grace (Grace Avatar) · Online · Today · more options (More Glyph).
•  Messages · Messages in time order (DATA · Grace conversation) and read receipts (Read Receipt Glyph).

LINKS

Back → 12_Messages
Composer sends in place
Other chat actions · entry only

16_Swipe_Right

Show the result of liking the next profile.

MUST INCLUDE

•  Context · Discover underneath the interaction.
•  Person · Camila Snow, 23 · Marketer (Camila Portrait).
•  Result · Like gesture and feedback (Like Glyph).

LINKS

Continue browsing → 17_Swipe_Left

17_Swipe_Left

Show the result of passing on a profile.

MUST INCLUDE

•  Context · Discover underneath the interaction.
•  Person · Bred Jackson, 25 · Photographer (Bred Portrait).
•  Result · Pass gesture and feedback (Pass Glyph).

LINKS

Next match event → 18_Mutual_Match

18_Mutual_Match

Celebrate a mutual match and choose what to do next.

MUST INCLUDE

•  Actions · Say hello · Keep swiping.
•  Copy · “It’s a match, David!” · Start a conversation now.
•  People · David (David Avatar) and Camila (Camila Portrait).

LINKS

Keep swiping → 11_Discover
Say hello · entry only

19_Jessica_Profile

Learn more about Jessica and inspect her photos.

MUST INCLUDE

•  Actions · Like (Like Glyph) · Pass (Pass Glyph) · Send a message (Send Glyph) · Super Like (Super Like Glyph).
•  Details · Jessica’s profile (DATA · Profile and swipes).
•  Gallery · Gallery preview · See all · portrait (Jessica Portrait) and sample photo (Gallery Photo).

LINKS

Gallery photo or See all → 20_Gallery
Back → 11_Discover
Message · entry only

20_Gallery

Inspect a profile photo at full size.

MUST INCLUDE

•  Photos · Selected image and thumbnail choices (Gallery Photo).
•  State · Selected photo and close control (Pass Glyph).

LINKS

Close → 19_Jessica_Profile

21_Filters

Set discovery preferences.

MUST INCLUDE

•  Actions · Clear · Continue · dismiss.
•  Context · Filters over Discover.
•  Preferences · Girls selected, Boys and Both available · Chicago, USA · distance 40 km · ages 20–28.

LINKS

Continue → 13_Matches
Dismiss → 11_Discover
Clear resets in place

Fixed data & copy

Profile and swipes

11_Discover · 19_Jessica_Profile

•  Jessica Parker, 23 (Jessica Portrait) · Professional model · Chicago, IL, United States · 1 km.
•  About: “My name is Jessica Parker and I enjoy meeting new people and finding ways to help them have an uplifting experience. I enjoy reading.”
•  Interests: Books, Dancing, Modeling, Music, Traveling.

Inbox

12_Messages

•  Emelie (Emelie Avatar) · Sticker 😍 · 23 min · 1 unread.
•  Abigail (Abigail Avatar) · Typing… · 27 min · 2 unread.
•  Elizabeth (Elizabeth Avatar) · “Ok, see you then.” · 33 min.
•  Penelope (Penelope Avatar) · “You: Hey! What’s up, long time…” · 50 min.
•  Chloe (Chloe Avatar) · “You: Hello how are you?” · 55 min.
•  Grace (Grace Avatar) · “You: Great I will write later…” · 1 hour.

Likes and matches

13_Matches · 14_Story

•  Today: Leilani, 19 (Leilani Match Portrait) · Annabelle, 20 (Annabelle Match Portrait) · Reagan, 24 (Jessica Portrait) · Hadley, 25 (Hadley Match Portrait).
•  Yesterday: Kyle, 24, in two sample entries (Kyle Match Portrait A, Kyle Match Portrait B).

Grace conversation

15_Grace_Chat

•  2:55 PM · Grace: Hi David! I saw on the app that we’ve crossed paths several times this week 😄
•  3:02 PM · David: Nice to meet you, Grace! What about coffee this evening? ☕️
•  3:10 PM · Grace: Sure, let’s do it! 😊
•  3:12 PM · David: Great, I’ll write later with the exact time and place. See you soon!

Deliver in your own Figma file

Fixed · Frame scope and data, named media, brand color and typography from 01, starter primitives from 02.

Yours · Layout, hierarchy, supporting palette, interaction states and business components.

Review covers feature and data coverage, prototype connections, readability and visual coherence. Submit an editable design file link.

## 01 · Foundations

Dating · Foundations

Brand color

Brand primary  #E94057

Typography

Inter
