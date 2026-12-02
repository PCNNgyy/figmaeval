# Self Care Clinic

Task `task-042` · Phone · 17 required screens

[Read-only Figma starter](https://www.figma.com/design/IjKL2XrCHhizrV82XaoZ3a)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Self Care — book doctors, chat and get prescriptions

Design a patient app for a medical clinic: onboarding (role, profile), sign-in, sign-up with an error state and code verification, home, doctor list, an upcoming visit, a doctor profile with booking, the booking confirmation, payment, chats, a conversation, prescriptions and a video call. iPhone, 414 × 896, light mode. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 17 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in page order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The two brand colors and the typefaces in 01 · Foundations are fixed. Define every other color yourself, plus type scale, spacing, radii, elevation and the page grid, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell. Design all other states, the headers, the tab bar and every business component as reusable components in your file.
5. Use the logo, the photos, the doctor avatars, the map and the icons from 04 · Media.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Onboarding

Goal: Introduce the app.

MUST INCLUDE

• Brand: Logo_Self_Care_Mark · “Self Care”
• Button “Get started”
• Header photo Photo_Onboarding_Doctor with Image_Pills_Decor
• Heading “Manage your health and happy future”
• Status bar and home indicator (from 02 · Components)

LINKS

Get started → 02_Choose_Role

02_Choose_Role

Goal: Choose patient or doctor.

MUST INCLUDE

• Brand: Logo_Self_Care_Mark
• Button “Continue”
• Heading “Let’s get acquainted” · body placeholder text (lorem ipsum)
• Role cards with icon, title and placeholder text (lorem ipsum): “I’m a patient” (Icon_Patient) · “I’m a doctor” (Icon_Doctor) · selected: I’m a patient
• Status bar and home indicator (from 02 · Components)

LINKS

Continue → 03_About_You

03_About_You

Goal: Tell the app a little about yourself.

MUST INCLUDE

• Brand: Logo_Self_Care_Mark
• Button “Continue”
• Heading “A little about yourself” · body placeholder text (lorem ipsum)
• Status bar and home indicator (from 02 · Components)
• “Your birthday”: Day 23 · Month 11 · Year 2000
• “Your gender”: Male (Icon_Male) · Female (Icon_Female) · selected: Male
• “Your location”: select “Poland, Warsaw” (Icon_Flag_Poland, Icon_Chevron_Down)

LINKS

Continue → 04_Sign_In

04_Sign_In

Goal: Sign in.

MUST INCLUDE

• Brand: Logo_Self_Care_Mark
• Button “Sign In”
• Fields: “Email” placeholder “jan.kowalski@example.com” · “Password” placeholder “Min 8 characters” (Icon_Eye_Off)
• Footer “Don’t have an account? Sign Up”
• Heading “Sign In”
• Link “Forgot your password?”
• Status bar and home indicator (from 02 · Components)

LINKS

Sign In → 08_Home
Sign Up → 05_Sign_Up

05_Sign_Up

Goal: Create an account (filled in).

MUST INCLUDE

• Brand: Logo_Self_Care_Mark
• Button “Sign Up”
• Checkbox checked (Icon_Check) “I agree with Terms and Privacy Policy” (“Privacy Policy” as link)
• Filled fields: “Full Name” Jan Kowalski · “Email” jan.kowalski@example.com · “Password” Jan2kowalski (visible, Icon_Eye)
• Footer “Already have account? Sign In”
• Heading “Sign Up”
• Status bar and home indicator (from 02 · Components)

LINKS

Sign Up → 07_Verify_Code
Sign In → 04_Sign_In

06_Sign_Up_Error

Goal: Show sign-up validation errors.

MUST INCLUDE

• Brand: Logo_Self_Care_Mark
• Button “Sign Up”
• Checkbox unchecked “I agree with Terms and Privacy Policy” with error message (placeholder text (lorem ipsum))
• Field “Password” masked
• Fields in error, each with required mark “*” and error message (placeholder text (lorem ipsum)): “Full Name” Jan Kowalski · “Email” jan.kowalski@example.com
• Footer “Already have account? Sign In”
• Heading “Sign Up”
• Status bar and home indicator (from 02 · Components)

LINKS

Sign Up (fixed) → 07_Verify_Code

07_Verify_Code

Goal: Enter the emailed code.

MUST INCLUDE

• 4 code boxes filled 1 · 4 · 2 · 7
• Brand: Logo_Self_Care_Mark
• Button “Verify”
• Heading “Your Code” · body “Code sent to your email”
• Numeric keypad 1–9, 0, delete (Icon_Backspace) with entry “1427”
• Status bar and home indicator (from 02 · Components)
• Timer “(2:10)” · “Resend Code? Click here”

LINKS

Verify → 08_Home

08_Home

Goal: See recent visits, categories and popular doctors.

MUST INCLUDE

• Header: “Welcome Back, Jan!” · “Warsaw, Poland” (Icon_Location) · notifications (Icon_Bell)
• Search field “Example “heart”” (Icon_Search) · filter button (Icon_Filter)
• Section “Categories”: Cardiologist (Icon_Heart) · Ophthalmologist (Icon_Ophthalmology) · Dentist (Icon_Tooth)
• Section “Popular Doctors” · “See all”: 2 doctor rows (see Fixed data “Doctors”)
• Section “Recent” · “See all”: visit card Dr. Eleanor Pena · Pediatrics · 4.8 (220 reviews) · 23 Mar · 16:00 · $80 (Avatar_Eleanor_Pena, Icon_Calendar, Icon_Clock) · test card “Blood test” · placeholder text (lorem ipsum) · 23 Mar (Icon_Blood)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Visits (Icon_Visits) · center add (Icon_Plus) · Chat (Icon_Chat) · Profile (Icon_Profile) · current: Home
• Tag chips: #heart · #teeth · #Surgeon · #eyes · #mouth

LINKS

Eleanor Pena visit card → 09_Visit
Popular Doctors · See all → 10_Doctors
Dr. Floyd Miles → 11_Doctor_Profile
Chat → 14_Chats
Visits → 16_Prescriptions

09_Visit

Goal: Review an upcoming visit.

MUST INCLUDE

• Action “Cancel a visit” (Icon_Arrow_Right)
• Back (Icon_Back) “Back”
• Doctor header: photo Avatar_Eleanor_Pena · rating 4.8 (Icon_Star) · “Dr. Eleanor Pena” · “Pediatrics” · message (Icon_Message) · call (Icon_Phone) · price $80 · more (Icon_More)
• Location: “3891 Ranchview Dr. Richardson, San Francisco 62639” (Icon_Location) · “Jane Cooper Medical College” (Icon_Building)
• Stat tiles: Patients +423 · Experiences +8 year · Ratings 4.8
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Visits (Icon_Visits) · center add (Icon_Plus) · Chat (Icon_Chat) · Profile (Icon_Profile)
• “About a doctor” · placeholder text (lorem ipsum)
• “Schedule”: 23 · 25 · 26 · 30 · 31 March · selected: 23
• “Time”: 9:00 (unavailable) · 12:00 · 13:00 · 16:00 · 16:45 · selected: 16:00

LINKS

Back → 08_Home

10_Doctors

Goal: Browse doctors by specialty.

MUST INCLUDE

• Category tiles: Cardiologist · Ophthalmologist · Dentist
• Header: back (Icon_Back) “Back” · notifications (Icon_Bell) · heading “Doctors”
• Search field “Example “heart”” (Icon_Search) · filter (Icon_Filter)
• Section “All”: 5 doctor rows with photo, name, specialty, reviews and rating (see Fixed data “Doctors”)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Visits (Icon_Visits) · center add (Icon_Plus) · Chat (Icon_Chat) · Profile (Icon_Profile)
• Tag chips: #heart · #teeth · #Surgeon · #eyes · #mouth

LINKS

Back → 08_Home
Dr. Floyd Miles → 11_Doctor_Profile

11_Doctor_Profile

Goal: Book a visit with a doctor.

MUST INCLUDE

• Back (Icon_Back) “Back”
• Button “Make appointment” (Icon_Arrow_Right)
• Doctor header: photo Avatar_Floyd_Miles · rating 4.9 (Icon_Star) · “Dr. Floyd Miles” · “Pediatrics” · message (Icon_Message) · call (Icon_Phone) · price $95 · more (Icon_More)
• Location: “3891 Ranchview Dr. Richardson, San Francisco 62639” (Icon_Location) · “Jane Cooper Medical College” (Icon_Building) · map Image_Map
• Stat tiles: Patients +617 · Experiences +10 year · Ratings 4.9
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Visits (Icon_Visits) · center add (Icon_Plus) · Chat (Icon_Chat) · Profile (Icon_Profile)
• “About a doctor” · placeholder text (lorem ipsum)
• “Schedule”: 23 · 25 (unavailable) · 26 · 30 · 31 March · selected: 26
• “Time”: 9:00 (unavailable) · 12:00 · 13:00 · 16:00 · 16:30 · selected: 16:00

LINKS

Back → 10_Doctors
Make appointment → 12_Booking_Confirmed
Message → 15_Chat

12_Booking_Confirmed

Goal: Confirm the reservation.

MUST INCLUDE

• Button “Go to payment” · link “Cancel reservation”
• Confirmation “Thank you!” (Icon_Check_Circle) · “Your visit has been successfully reserved, please pay for it to get an appointment with the selected doctor”
• Doctor: Dr. Floyd Miles · Pediatrics · 4.9 (123 reviews) (Avatar_Floyd_Miles)
• Header: back (Icon_Back) “Back” · Brand: Logo_Self_Care_Mark “Self Care”
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Visits (Icon_Visits) · center add (Icon_Plus) · Chat (Icon_Chat) · Profile (Icon_Profile)
• “Cost:” $95
• “Date:” 26 March, 2023 · “Time:” 16:00
• “Location:” 3891 Ranchview Dr. Richardson, San Francisco 62639 · Jane Cooper Medical College

LINKS

Go to payment → 13_Payment
Cancel reservation → 11_Doctor_Profile

13_Payment

Goal: Choose a payment option.

MUST INCLUDE

• Back (Icon_Back) “Back” · heading “Payment Options”
• Button “Pay”
• Options with radio (Icon_Radio): “Online wallet” · “Credit Card” · selected: Online wallet
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Visits (Icon_Visits) · center add (Icon_Plus) · Chat (Icon_Chat) · Profile (Icon_Profile)

LINKS

Back → 12_Booking_Confirmed
Pay → 08_Home

14_Chats

Goal: See conversations with doctors.

MUST INCLUDE

• 6 chat rows with photo, online dot, name, specialty, placeholder text (lorem ipsum) preview, time and unread count (see Fixed data “Chats”)
• Header: back (Icon_Back) “Back” · notifications (Icon_Bell) · heading “Chat”
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Visits (Icon_Visits) · center add (Icon_Plus) · Chat (Icon_Chat) · Profile (Icon_Profile) · current: Chat
• Third row swiped open with call action (Icon_Phone)

LINKS

Dr. Floyd Miles → 15_Chat
Home → 08_Home

15_Chat

Goal: Message a doctor.

MUST INCLUDE

• Composer “Write a message” · mic (Icon_Mic) · attach (Icon_Attach) · send (Icon_Send)
• Date divider “Today”
• Header: back (Icon_Back) “Back” · Dr. Floyd Miles · “Online” (Avatar_Floyd_Miles) · call (Icon_Phone)
• Messages (see Fixed data “Conversation”) with times and read ticks (Icon_Check)
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Visits (Icon_Visits) · center add (Icon_Plus) · Chat (Icon_Chat) · Profile (Icon_Profile) · current: Chat
• Voice message 1:24 (Icon_Play) · photo message Photo_Chat_Pills

LINKS

Back → 14_Chats
Call → 17_Video_Call

16_Prescriptions

Goal: See prescribed medicines and advice.

MUST INCLUDE

• Back (Icon_Back) “Back” · heading “Prescriptions”
• Card “Recommendations for treatment” · placeholder text (lorem ipsum) · bullets “Drink plenty of fluids” · “Get out into the fresh air”
• Groups by doctor with photo, name and specialty; medicine cards with pill icon (Icon_Pill), name and dosage — see Fixed data “Prescriptions”
• Status bar and home indicator (from 02 · Components)
• Tab bar: Home (Icon_Home) · Visits (Icon_Visits) · center add (Icon_Plus) · Chat (Icon_Chat) · Profile (Icon_Profile) · current: Visits

LINKS

Home → 08_Home
Chat → 14_Chats

17_Video_Call

Goal: Talk to a doctor on video.

MUST INCLUDE

• Call timer “1:32”
• Caller “Dr. Wade Warren” · “Psychiatrist”
• Controls: mute (Icon_Mic) · hang up (Icon_Hang_Up) · video (Icon_Video)
• Full-screen video Photo_Video_Call_Doctor · self view Photo_Video_Call_Patient · switch camera (Icon_Switch_Camera)
• Hint “Swipe up to chat”
• Status bar and home indicator (from 02 · Components)

LINKS

Hang up → 15_Chat

Navigation structure

• Onboarding & auth: 01 → 02 → 03 → 04_Sign_In → (05_Sign_Up / 06_Sign_Up_Error → 07_Verify_Code) → 08_Home.
• Tab bar on 08–16 — order: Home · Visits · center add · Chat · Profile. Wire Home → 08, Visits → 16, Chat → 14 where listed.
• Booking: 08 → 10_Doctors → 11_Doctor_Profile → Make appointment → 12_Booking_Confirmed → 13_Payment → 08. Upcoming visit: 08 → 09_Visit.
• Messaging: 14_Chats → 15_Chat → call → 17_Video_Call → 15.
• Entry only (no frame): Forgot your password?, location select, resend code, notifications, search, filter, tags, categories, See all (Recent), Cancel a visit, message / call / more on doctor headers, other doctors and dates, center add, Profile tab, attachments, mic.

Fixed data & copy

Use these values verbatim.

Patient

Jan Kowalski · jan.kowalski@example.com · password Jan2kowalski · born 23.11.2000 · male · Poland, Warsaw · code 1427

Doctors

Dr. Eleanor Pena · Pediatrics · 4.8 · 220 reviews · $80 (Avatar_Eleanor_Pena)
Dr. Floyd Miles · Pediatrics · 4.9 · 123 reviews · $95 (Avatar_Floyd_Miles)
Dr. Marvin McKinney · Nephrologist · 4.6 · 317 reviews (Avatar_Marvin_McKinney)
Dr. Guy Hawkins · Dentist · 4.9 · 85 reviews (Avatar_Guy_Hawkins)
Dr. Jane Cooper · Cardiologist · 4.7 · 44 reviews (Avatar_Jane_Cooper)
Dr. Jacob Jones · Nephrologist · 5.0 · 101 reviews (Avatar_Jacob_Jones)
Dr. Savannah Nguyen · Urologist · 4.8 · 168 reviews (Avatar_Savannah_Nguyen)
Dr. Annette Black · Urologist (Avatar_Annette_Black)
Dr. Wade Warren · Psychiatrist
Home “Popular Doctors”: Floyd Miles, Marvin McKinney · Doctors “All”: Floyd Miles, Guy Hawkins, Jane Cooper, Jacob Jones, Savannah Nguyen

Visits

Upcoming (09): Dr. Eleanor Pena · 23 March · 16:00 · $80
Booked (11–12): Dr. Floyd Miles · 26 March, 2023 · 16:00 · $95
Clinic: Jane Cooper Medical College · 3891 Ranchview Dr. Richardson, San Francisco 62639

Chats (14)

Dr. Floyd Miles · Pediatrics · 9:12 · 1 unread
Dr. Guy Hawkins · Dentist · 9:01 · 3 unread
Dr. Jane Cooper · Cardiologist · 20 Mar
Dr. Jacob Jones · Nephrologist · 5 Mar
Dr. Savannah Nguyen · Urologist · 3 Feb
Dr. Annette Black · Urologist · 3 Feb

Conversation (15)

Doctor 7:21 — “Hello, how are you feeling? Did you manage to buy medicines?”
Patient 7:24 — “Hello, yes. Only now my headaches have intensified”
Doctor 7:40 — “Please describe your pain”
Patient 7:41 — voice message 1:24
Patient 9:12 — photo (Photo_Chat_Pills)

Prescriptions (16)

Dr. Jacob Jones · Nephrologist: Doxepin — 1 pill before sleep (take 1 month) · Magnesium — 1 pill after eating (take 21 days)
Dr. Floyd Miles · Pediatrics: Vitamin A — 1 pill after eating (take 14 days) · Vitamin B12 — 1 pill after eating (take 14 days)

What is fixed · what is yours

Fixed (given)

• Frame names and the links listed per frame
• Must-include content (what, not how)
• All data and copy
• Brand colors #66CA98 + #F4A3EC; Plus Jakarta Sans (substitute for Gilroy) + Inter
• Media: logo, photos, doctor avatars, map, icons
• Default Button, default Text Field, status bar and home indicator

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, category tints, coral for tests / errors, blue for highlighted cards and calls, success / error, disabled
• Type scale, spacing, radii, elevation
• All states: selected role / gender / date / time / payment, error fields, checked box, unavailable slots, unread, swiped row, current tab
• Role and gender cards, date fields, select, code boxes and keypad, search and chips, visit and test cards, category tiles, doctor rows and header, stat tiles, pickers, location rows, summary, payment rows, chat rows and bubbles, voice / photo messages, prescription cards, call controls, tab bar

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any original.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse

Deliverable: the link to your own Figma file containing the 17 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Self Care

Fixed: the two brand colors, the typefaces below and the Self Care logo mark (in 04 · Media). Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and cards, category tints, the coral used for tests / errors, the blue used for highlighted visit cards and call buttons, success and error, selected / disabled states, type scale, spacing, radii and elevation.

Brand colors

Brand primary · Self Care green

#66CA98

Primary actions, selected date / time, current tab, the green half of the logo. Where and how much to use it is your decision.

Brand accent · Self Care pink

#F4A3EC

The pink half of the logo and rating stars. Where and how much to use it is your decision.

Typefaces

Plus Jakarta Sans SemiBold — Manage your health and happy future

Inter Regular — Dr. Floyd Miles · Pediatrics · $95 · 0123456789

The source uses Gilroy for headings, which is not available in Figma — use Plus Jakarta Sans (SemiBold / Bold) for headings and Inter (Regular / Medium / Semi Bold) for body text and labels. Sizes, weights and line heights are yours to define as a consistent type scale.

Canvas: 414 × 896 (iPhone 11). Light mode. Long screens may scroll vertically — frame height is free.
