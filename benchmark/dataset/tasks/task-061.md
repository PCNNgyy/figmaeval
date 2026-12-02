# Si-sehat

Task `task-061` · Phone · 26 required screens

[Read-only Figma starter](https://www.figma.com/design/L7zkmjaK0h2yv4TTPaBp4z/)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Si-Sehat — doctor appointment app

Design the complete Si-Sehat mobile app: a healthcare app where Dimas Pratama creates an account with a phone number, books an ear, nose and throat specialist, pays the consultation fee, and on another visit joins a clinic queue by scanning a QR code.
Canvas 375 × 812, light mode only. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 26 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links. A card that names several frames lists what they share and how each one differs.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, success / error / unavailable / selected, service tints), plus type scale, spacing, radii and elevation, and apply them consistently.
4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the main navigation, selection controls and every business component as reusable components in your file.
5. Use the logos, photos, map, illustration, flag and icons from 04 · Media; names in parentheses are component names on that page. People have no photos: use Avatar_Neutral for every doctor and reviewer.
6. Copy and data must match “Fixed data” exactly. This brief wins over anything you may know of the original kit. “Entry only” means the control is shown but not linked.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Splash

Goal: Recognize the app while it loads.

MUST INCLUDE

• Brand: Si-Sehat logo (Logo_Si_Sehat) · “Si-Sehat Mobile App”

LINKS

→ after loading → 02_Onboarding_Welcome

02_Onboarding_Welcome · 03_Onboarding_Specialization · 04_Onboarding_Schedule

Goal: Learn what the app does in three steps.

MUST INCLUDE

• Actions: 02 and 03 Skip · Next — 04 Get Started!
• Copy 02: “Welcome!” · “We will assist you in efficiently and easily scheduling appointments with doctors. Let’s get started!”
• Copy 03: “Choose Specialization” · “Select the medical specialization you need so we can tailor your experience.”
• Copy 04: “Schedule Your First Appointment” · “Choose a suitable time and date to meet your preferred doctor. Begin your journey to better health!”
• Photo: 02 Photo_Onboarding_Welcome · 03 Photo_Onboarding_Specialization · 04 Photo_Onboarding_Schedule
• Progress: step 1, 2 or 3 of 3

LINKS

→ Next → the following step
→ Skip → 05_Get_Started
→ Get Started! → 05_Get_Started

05_Get_Started

Goal: Choose how to enter the app.

MUST INCLUDE

• Actions: Continue With Phone Number · Sign in with Google (Logo_Google) · Sign in with Apple (Logo_Apple) · “Already have an account? Sign In”
• Copy: “Si-Sehat” · “Begin your journey to better health!”
• Legal: “By signing up or logging in, I accept the app’s Terms of Service and Privacy Policy” (Terms of Service and Privacy Policy are links)
• Photo: Photo_Get_Started

LINKS

→ Continue With Phone Number → 06_Register_Phone_Empty
→ Sign In → 13_Sign_In_Empty
→ Google, Apple, legal links: entry only

06_Register_Phone_Empty · 07_Register_Phone_Filled

Goal: Enter a phone number to start registration.

MUST INCLUDE

• Actions: back (Icon_Back) · Continue — unavailable in 06, available in 07
• Copy: “Register” · “Please enter your number to continue your registration”
• Legal: same text as 05
• Phone: “Phone Number” · country code +62 (Flag_Indonesia, changeable, Icon_Chevron_Down) · 06 placeholder “e.g. 812-3123-3123” · 07 number 812-2569-2023

LINKS

→ back → 05_Get_Started
→ number entered → 07_Register_Phone_Filled
→ Continue → 08_OTP_Empty

08_OTP_Empty · 09_OTP_Filled

Goal: Verify the phone number with a 6-digit code.

MUST INCLUDE

• Actions: back (Icon_Back) · Resend Code · Continue — unavailable in 08, available in 09
• Code: 6 digits · 08 none entered · 09 all six entered and masked
• Copy: “Send OTP Code” · “Enter the 6-digit code that we have sent to the phone number +62 812-2569-2023”
• Legal: same text as 05
• Timer: 00:59 (Icon_Timer)

LINKS

→ back → 07_Register_Phone_Filled
→ code entered → 09_OTP_Filled
→ Continue → 10_Register_Details_Empty
→ Resend Code: entry only

10_Register_Details_Empty · 11_Register_Details_Filled

Goal: Complete the account with a name, email and password.

MUST INCLUDE

• Actions: back (Icon_Back) · Sign up — unavailable in 10, available in 11 · “Already have an account? Sign in”
• Copy: “Register” · “Please fill in the form to continue your registration”
• Fields: Full Name · Email · Password · Confirm password · show/hide on both password fields (Icon_Eye_Closed)
• Password strength: 11 only — “Strong”
• Values: 10 placeholders “Enter your full name” · “Enter your Email” · “Enter your password” · “Confirm your password” — 11 the user in Fixed data, passwords masked

LINKS

→ back → 09_OTP_Filled
→ form filled → 11_Register_Details_Filled
→ Sign up → 12_Welcome
→ Sign in → 13_Sign_In_Empty

12_Welcome

Goal: Confirm the account is ready.

MUST INCLUDE

• Copy: “Hello Dimas 👋” · “Welcome to Si-Sehat Mobile App”
• Mark: Icon_Check_Double

LINKS

→ after a short pause → 15_Home

13_Sign_In_Empty · 14_Sign_In_Filled

Goal: Sign in to an existing account.

MUST INCLUDE

• Actions: back (Icon_Back) · Forgot Password · Sign In — unavailable in 13, available in 14 · Sign in with Google (Logo_Google) · Sign in with Apple (Logo_Apple) · “Don’t have an account? Register”
• Copy: “Welcome Back” · “Please fill in the form to log in to this app”
• Fields: Email or Username · Password with show/hide (Icon_Eye_Closed)
• Values: 13 placeholders “Enter your email or username” · “Enter your password” — 14 dimas@example.com and a masked password

LINKS

→ back → 05_Get_Started
→ form filled → 14_Sign_In_Filled
→ Sign In → 15_Home
→ Register → 06_Register_Phone_Empty
→ Forgot Password, Google, Apple: entry only

15_Home · 22_Home_Appointment · 26_Home_Queue

Goal: Reach every service from Home and see the current appointment or queue.

MUST INCLUDE

• Account: “Hi Dimas!” · “May you always be in good condition” · notifications entry (Icon_Notifications)
• Health notice: “Prevent the spread of COVID-19 Virus” · “Find out now →” (Illustration_Virus)
• Main navigation: current tab Home
• Search: “symptoms, diseases...” (Icon_Search) · filter (Icon_Filter)
• Services: the 4 in Fixed data, each with icon, name and description
• Status: 15 none — 22 upcoming appointment with doctor avatar, name, specialty, “Wed, 10 Jan 2024” (Icon_Calendar), “Morning set: 11:00” (Icon_Clock), chat entry (Icon_Chat) — 26 “Queue Number” A-12 (Icon_Queue), progress, “Remaining 5 queues”, See Details (Icon_Chevron_Right)

LINKS

→ Book an Appointment → 16_Specialties
→ Appointment with QR → 23_QR_Appointment
→ See Details (26) → 25_Queue_Number
→ Request Consultation, Locate a Pharmacy, search, filter, notifications, health notice, chat, other tabs: entry only

16_Specialties

Goal: Pick a medical specialty.

MUST INCLUDE

• Actions: back (Icon_Back) · See More (Icon_Chevron_Right)
• Copy: “Book an Appointment” · “Medical Specialties” · “Wide selection of doctor’s specialties”
• Search: “symptoms, diseases...” (Icon_Search) · filter (Icon_Filter)
• Specialties: the 4 in Fixed data, each with emoji, name, “Wide selection of doctor’s specialties” and Icon_Chevron_Right

LINKS

→ Ear, Nose & Throat → 17_Doctors
→ back → 15_Home
→ other specialties, See More, search, filter: entry only

17_Doctors

Goal: Compare ear, nose and throat specialists and choose one.

MUST INCLUDE

• Actions: back (Icon_Back)
• Copy: “Ear, Nose & Throat”
• Doctors: the 5 in Fixed data, each with avatar, name, specialty, fee and rating (Icon_Star)
• Filters: Available Today · Gender · Price — each a dropdown (Icon_Chevron_Down)
• Search: “Search Doctor” (Icon_Search) · filter (Icon_Filter)

LINKS

→ Dr. Stone Gaze → 18_Doctor_Detail
→ back → 16_Specialties
→ other doctors, filters, search: entry only

18_Doctor_Detail

Goal: Check the doctor’s details and start booking.

MUST INCLUDE

• Actions: back (Icon_Back) · Make Appointment · chat entry (Icon_Chat)
• Biography: “Biography” · text in Fixed data
• Copy: “Ear, Nose & Throat”
• Doctor: Dr. Stone Gaze with avatar, specialty and fee · “Hospital” RS. Hermina (Icon_Hospital) · “Working Hour” 07:00 – 21:00 (Icon_Clock)
• Location: “Work Location” · address · map (Map_RS_Hermina)
• Reviews: “Rating (72)” 4.5 (Icon_Star) · the 3 in Fixed data, each with avatar, name, time, stars (Icon_Star, Icon_Star_Half), score and text

LINKS

→ Make Appointment → 19_Select_Schedule
→ back → 17_Doctors
→ chat: entry only

19_Select_Schedule

Goal: Choose a visit date and time.

MUST INCLUDE

• Actions: back (Icon_Back) · calendar entry (Icon_Calendar) · Confirm
• Copy: “Make Appointment” · “Select your visit date & time” · “You can choose the date and time from the available doctor’s schedule”
• Days: “Choose Day, Jan 2024” · Wed 10 (selected) · Thu 11 · Fri 12 · Sat 13 (unavailable) · Sun 14
• Times: “Morning Set” 10:00 · 11:00 (selected) · 12:00 (unavailable) — “Afternoon Set” 13:30 · 18:00 (unavailable) · 19:00 · 20:00

LINKS

→ Confirm → 20_Payment
→ back → 18_Doctor_Detail
→ calendar: entry only

20_Payment

Goal: Review the appointment and pay the fee.

MUST INCLUDE

• Actions: back (Icon_Back) · Edit (Icon_Edit) · See All · Pay
• Copy: “Payment”
• Doctor: Dr. Stone Gaze with avatar and specialty · “Rating” 4.5 (Icon_Star, Icon_Star_Half)
• Payment methods: “Select Payment Method” · Credit Card (Logo_Mastercard, Logo_Visa), selected · Mandiri (Logo_Mandiri) · BCA (Logo_BCA)
• Schedule: “Schedule Date” · “Appointment” · Wednesday, 10 Jan 2024, 11:00 (Icon_Calendar)
• Total: “Total payment” · Consultation Fee IDR 120.000 · Admin Free · Total IDR 120.000

LINKS

→ Pay → 21_Appointment_Confirmed
→ Edit or back → 19_Select_Schedule
→ See All: entry only

21_Appointment_Confirmed

Goal: Confirm the appointment was booked.

MUST INCLUDE

• Actions: Back to home
• Appointment: Dr. Stone Gaze with avatar and specialty · “Appointment” · Wednesday, 10 Jan 2024, 11:00 (Icon_Calendar)
• Copy: “You have successfully made an appointment” · “The appointment confirmation has been sent to your email.”
• Mark: Icon_Check_Double

LINKS

→ Back to home → 22_Home_Appointment

23_QR_Appointment

Goal: Describe the visit before scanning the clinic’s QR code.

MUST INCLUDE

• Actions: back (Icon_Back) · See All · Scan With QR
• Copy: “Appointment With QR” · “Make an appointment with QR” · “Wide selection of doctor’s specialties”
• Fields: “Full Name” Dimas Pratama · “Symptoms” “My gums are swollen, they often bleed and a white lump has appeared.”
• Specialist: “Specialist” · the 4 in Fixed data as a single choice, each with emoji and name · Dentist selected

LINKS

→ Scan With QR → 24_Scan_QR
→ back → 15_Home
→ See All: entry only

24_Scan_QR

Goal: Scan the clinic’s QR code.

MUST INCLUDE

• Actions: back (Icon_Back) · flash (Icon_Flash)
• Camera: live preview (Photo_Scan_Preview) with a scan area
• Copy: “Scan QR Code” · “Place barcode inside the frame when scanning”

LINKS

→ scan area → 25_Queue_Number
→ back → 23_QR_Appointment
→ flash: entry only

25_Queue_Number

Goal: See the queue number and the expected turn.

MUST INCLUDE

• Actions: Back to home
• Copy: “Scan Successfully” · Puskesmas Pakis Kembar
• Mark: Icon_Queue
• Queue: “Your Queue Number” A-12 · 5 remaining, with progress · “Estimated turn time 08:45 - 09:00” · Wednesday, 10 Jan

LINKS

→ Back to home → 26_Home_Queue

Navigation structure

• Start: 01_Splash → 02 → 03 → 04 → 05_Get_Started. Skip on 02 and 03 jumps to 05.
• Register: 05 → 06 → 07 → 08 → 09 → 10 → 11 → 12_Welcome → 15_Home. Sign in: 05 → 13 → 14 → 15_Home.
• Booking: 15_Home → 16_Specialties → 17_Doctors → 18_Doctor_Detail → 19_Select_Schedule → 20_Payment → 21_Appointment_Confirmed → 22_Home_Appointment.
• QR queue, a separate scenario from the booking: 15_Home → 23_QR_Appointment → 24_Scan_QR → 25_Queue_Number → 26_Home_Queue.
• Home has three states of one screen: nothing booked (15), with the appointment (22), with the queue (26). All three share the account area, search, services, health notice and main navigation.
• Main navigation on 15, 22 and 26 — five tabs in this order: Home (Icon_Home) · Calendar (Icon_Calendar) · History (Icon_History) · Chat (Icon_Chat) · Account (Icon_Account). Home is the current tab; the other four are entry only. How it looks is yours.
• Pushed screens with back: 06–11, 13, 14, 16–20, 23, 24. They have no main navigation.
• There is no Calendar, History, Chat, Account, consultation, pharmacy, notifications or forgot-password screen — do not add frames beyond the 26.

Fixed data & copy

Use these values verbatim. Prices are in Indonesian rupiah, written “IDR 120.000”.

User

Dimas Pratama · greeting “Hi Dimas!” · welcome “Hello Dimas 👋”
Email: dimas@example.com
Phone: +62 (Indonesia, Flag_Indonesia) 812-2569-2023
Password: 8 characters, always masked · strength “Strong”
Today: Wednesday, 10 Jan 2024

Home services

Book an Appointment · “Find a Doctor or specialist” · Icon_Service_Appointment
Appointment with QR · “Queuing without the hustle” · Icon_Service_QR
Request Consultation · “Talk to specialist” · Icon_Service_Consultation
Locate a Pharmacy · “Purchase Medicines” · Icon_Service_Pharmacy

Specialties

👂🏻 Ear, Nose & Throat
🧠 Psychiatrist
🦷 Dentist
🤌 Dermatovenereologist
The emojis are typed characters, not media assets.

Doctors (Ear, Nose & Throat)

Dr. Patricia Ahoy · Ear, Nose & Throat specialist · IDR 120.000 · 4.5
Dr. Stone Gaze · Ear, Nose & Throat specialist · IDR 120.000 · 4.5
Dr. Wahyu · Ear, Nose & Throat specialist · IDR 120.000 · 4.5
Dr. Reza Razor · Ear, Nose & Throat specialist · IDR 120.000 · 4.5
Dr. Jacky Cun · Ear, Nose & Throat specialist · IDR 120.000 · 4.5
Every doctor avatar = Avatar_Neutral

Dr. Stone Gaze

Hospital: RS. Hermina · Working Hour: 07:00 – 21:00
Biography: “Dr. Stone Gaze is a specialist in Ear, Nose & Throat and works at RS. Hermina Malang.”
Work Location: Jl. Tangkuban Perahu No.31-33, Kauman, Kec. Klojen, Kota Malang, Jawa Timur 65119 (Map_RS_Hermina)
Rating (72) · 4.5

Reviews (newest first)

Abdul Rojak · Today · 4.5 · “Dr. Stone is really kind.”
Antok Godek · Yesterday · 4.5 · “Clear explanation and a short wait.”
Indah Julaiha · 1 week ago · 4.5 · “The treatment worked well for me.”
Every reviewer avatar = Avatar_Neutral

Appointment & payment

Dr. Stone Gaze · Ear, Nose & Throat specialist · Wednesday, 10 Jan 2024, 11:00
On Home: “Wed, 10 Jan 2024” · “Morning set: 11:00”
Consultation Fee IDR 120.000 + Admin Free = Total IDR 120.000
Paid with Credit Card

Queue

Clinic: Puskesmas Pakis Kembar
Queue number A-12 · 5 queues remaining
Estimated turn time 08:45 - 09:00 · Wednesday, 10 Jan

What is fixed · what is yours

Fixed (given)

• Frame list and exact names
• Must-include content per frame (what, not how)
• Navigation structure and links
• All data and copy
• Brand primary color + Manrope
• Media: logos, photos, map, illustration, flag, icons, neutral avatar
• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen
• All other colors: neutrals, text, surfaces, semantic colors and service tints
• Type scale, spacing, radii, elevation
• All states: selected, unavailable, disabled, filled, masked
• Headers, main navigation, selection controls and all business components
• Progress and queue indicator styling

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse
7. State design (unavailable and available actions, empty and filled forms, masked code and passwords, selected and unavailable days and times, selected specialist and payment method)

Deliverable: the link to your own Figma file containing the 26 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Si-Sehat

Fixed: the brand primary color and the typeface below — they carry the Si-Sehat identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, semantic colors (success, error, unavailable, selected), service tints, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#254EDB

The Si-Sehat brand color. Where and how much to use it is your decision.

Typeface

Manrope

Aa Bb Cc 0123456789  IDR 120.000  A-12

Use Manrope for all UI text (Regular / Medium / SemiBold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only.
