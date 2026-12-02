# Bako

Task `task-063` · Phone · 8 required screens

[Read-only Figma starter](https://www.figma.com/design/YfGE0ADY7pWgFqX3Tq2s19)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Bakö — mental health app

Design the complete Bakö mobile app: a mental-health app where the user checks in with how they feel, books a session with a specialist, pays for it and gets confirmation — plus the onboarding that sets the tone.

Canvas 375 × 812 (iPhone), light mode only. 03_Home and 05_Experts scroll past the frame height — build each as one tall frame. Work in your own new Figma file — this file is read-only reference.

How to work

1. Build exactly the 8 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.

2. Everything in "Must include" must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.

3. The brand primary color and the typeface in 01 · Foundations are fixed. Define every other color yourself (neutrals, text, surfaces, mood colours, badge colours, success / warning / error), plus type scale, spacing, radii and elevation, and apply them consistently.

4. 02 · Components gives only a default Button, a default Text Field and the platform shell (status bar, home indicator). Design all other states, the headers, the tab bar and every business component as reusable components in your file.

5. Use the photos, the mood illustrations and the icons from 04 · Media exactly as supplied. The photos are the original portraits of the fictional specialists and reviewer — keep them as they are.

6. All copy and data must be in English and must match "Fixed data" exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Splash

Goal: Open the app and set the tone.

MUST INCLUDE

• Brand: the "bakö" wordmark in the display face shown in 01 · Foundations

• Copy: "Mood tracker" · the supporting line

• Primary action: "Get Started"

LINKS

→ "Get Started" → 02_Home

02_Home

Goal: See today's check-in and what is coming up.

MUST INCLUDE

• Check-in prompt: "Today's Check In" · "Today might be rough, but you passed it! How you'd feel, Mala?" · a call-to-action into the mood check-in

• Greeting: the user is called Mala

• Main navigation: current tab Journey

• Mood entries: "Today's Mood" · 2 entries — Fri, Jul 26 · 3:03 PM · Feeling: Exhausted; and Fri, Jul 26 · 3:03 PM · Feeling: Thankful · each with its illustration (Illustration_Mood_Exhausted, Illustration_Mood_Thankful style from 04)

• Upcoming: "Upcoming Sessions" · Michelle Tan · Aug 16, 2024 · 7:00 - 8:30 PM · avatar · badges "Relationship" and "Trauma" · action "Join"

LINKS

→ the check-in action → 08_Mood_Check_In

→ the upcoming session → 05_Experts

→ tabs → 02 / 04

03_Experts

Goal: Browse specialists and see them by price.

MUST INCLUDE

• Condition blocks: "Check Mental Health Condition" · a block "Take tests" · a block "Get to know yourself" · "Professional Lists" with "See All"

• Copy: the section intro as given

• Main navigation: current tab Specialists

• Specialists: Jack River (3+ years experience · Parenting, Trauma · USD 72) · Michelle Tan (Relationship · USD 54) · Dara Shabrina (4+ years experience · Family · USD 84) — each with photo and a badge row

• Tests: "Personality Type" · "Trauma Childhood"

LINKS

→ a specialist card → 05_Experts

→ tabs → 02 / 04

04_Expert_Profile

Goal: Decide on one specialist.

MUST INCLUDE

• About: "About" + the full paragraph

• Actions: back

• Expertise: "Expertise" · badges "Relationship" and "Trauma"

• Experiences: "Experiences" · "3+ years of experience"

• Header: the portrait · "Michelle Tan"

• Primary action: "Book Session ($54)"

• Study: "Study" · "Master of Psychological Science"

• Testimonial: "What they've said" · Tania Hauw · the review text · reviewer avatar

LINKS

→ back → 03_Experts

→ "Book Session ($54)" → 06_Booking_Date

05_Booking_Date

Goal: Pick a date, a duration and a time.

MUST INCLUDE

• Calendar: "Date Started" · "August 2024" · a week strip S M T W F with days 1–30 · one day selected

• Consultation: "Consultation Type" · "Online"

• Duration: "Duration" · "90 Mins"

• Note: "Tell a bit of your problems" · the filled note

• Primary action: "Continue"

• Step counter: "1 of 2: Choose Date"

• Time: "Time" · "7:00 - 8:30 PM"

LINKS

→ "Continue" → 07_Payment

→ back → 04_Expert_Profile

06_Payment

Goal: Review the session and pay.

MUST INCLUDE

• Card: a saved card row · "Visa Debit Card" · "**** - **** - **** - 9035" · action "Change"

• Details: "Details" · action "Edit" · "Online Counseling" · "90 Mins" · "Michelle Tan" · "Aug 16, 2024" · "7:00 - 8:30 PM"

• Payment method: "Payment Method"

• Price breakdown: "Payment Details" · Session "$32" · "Platform Fee" "$1" · "Total Payment" "USD 33"

• Promo: a promo-code entry with placeholder "Use promo code" · action "Enter"

• Primary action: "Pay Now"

• Step counter: "2 of 2: Payment Methods"

LINKS

→ "Pay Now" → 08_Booking_Confirmed

→ back → 05_Booking_Date

07_Booking_Confirmed

Goal: Reassure the user after paying.

MUST INCLUDE

• Copy: "Booking Confirmed" · the confirmation paragraph

• Primary action: "Return to Home"

• A mark or illustration of your own for the confirmed state

LINKS

→ "Return to Home" → 02_Home

08_Mood_Check_In

Goal: Record how the user feels right now.

MUST INCLUDE

• Actions: back · close

• Copy: "How do you feel?"

• Moods: 15 feeling words — Affectionate · Blissful · Calm · Carefree · Confident · Energetic · Grateful · Happy · In love · Joyful · Lively · Proud · Relaxed · Valued · a further one, each as a selectable chip

• Primary action: "Continue"

• Selection: one mood is selected

LINKS

→ back → 02_Home

→ "Continue" → 02_Home

Navigation structure

• Entry: 01_Splash → 02_Home.

• Main navigation on 02 and 03 — four tabs in this order: Journey (Icon_Home) → 02 · Specialists (Icon_Heart) → 03 · Mind-Course (Icon_Book) · Profile (Icon_Profile). The current tab must match the frame.

• Mind-Course and Profile have no frame — leave those tabs inactive.

• The booking flow is 02 → 04 → 05 → 06 → 07. Pushed screens with back: 04, 05, 06; none of them carries the tab bar.

• 08 is a pushed screen from the home check-in prompt; "Continue" and back both return to 02.

• There is no sign-up, walkthrough, journal or chat screen: do not add frames beyond the 8.

Fixed data & copy

Use these values verbatim. This brief wins over the original kit wherever they differ.

Brand

The app is called bakö (lower case, with the umlaut over the o). Set the wordmark in the display face shown in 01 · Foundations — there is no logo image.

Status bar time on every frame: 9:41

The user is called Mala.

Home (02)

"Today's Check In"

"Today might be rough, but you passed it! How you'd feel, Mala?"

"Today's Mood"

Fri, Jul 26 · 3:03 PM · Feeling · Exhausted

Fri, Jul 26 · 3:03 PM · Feeling · Thankful

"Upcoming Sessions" · Michelle Tan · Aug 16, 2024 · 7:00 - 8:30 PM · badges Relationship, Trauma · action "Join"

Experts (03)

"Check Mental Health Condition"

"Take tests" · "Get to know yourself" · "Personality Type" · "Trauma Childhood"

"Professional Lists" · "See All"

Jack River · 3+ years experience · Parenting · Trauma · USD 72

Michelle Tan · Relationship · USD 54

Dara Shabrina · 4+ years experience · Family · USD 84

Expert profile (04)

Michelle Tan

Study: "Master of Psychological Science"

Expertise: Relationship · Trauma

Experiences: "3+ years of experience"

About: "Specializing in helping individuals who have experienced trauma and parents seeking guidance. Michelle's approach is empathetic and client-centred, focusing on creating a safe space for you to explore your feelings and challenges. Whether you are navigating the aftermath of a traumatic experience or looking for support in your parenting journey, she is here to help. Let's work together to find effective strategies and foster healing and growth in your life."

Testimonial: Tania Hauw — "Michelle has been very humble and soft spoken. She helped me through my anxiety these past months. She is really heart-warming. Thank you for hearing all my stories."

Button: "Book Session ($54)"

Booking date (05)

Step: "1 of 2: Choose Date" · button "Continue"

"Date Started" · "August 2024" · week strip S M T W F · days 1 to 30 · one day selected

"Duration" · "90 Mins"

"Time" · "7:00 - 8:30 PM"

"Consultation Type" · "Online"

"Tell a bit of your problems" · "I have been feeling drained all week and I cannot switch off."

The original kit wrote "Augusts 2024" and used an Indonesian sentence here — use the versions above.

Payment (06)

Step: "2 of 2: Payment Methods" · button "Pay Now"

"Details" · action "Edit" · Online Counseling · 90 Mins · Michelle Tan · Aug 16, 2024 · 7:00 - 8:30 PM

"Payment Method" · Visa Debit Card · **** - **** - **** - 9035 · action "Change"

"Payment Details" · Session $32 · Platform Fee $1 · "Total Payment" USD 33

"Use promo code" · action "Enter"

Confirmation (07)

"Booking Confirmed"

"A huge act of self-appreciation — thank you for making this decision for yourself. While you wait for your session, you can start your own mindful sessions in Mind-Course."

Button: "Return to Home"

Mood check-in (08)

"How do you feel?" · button "Continue"

Feeling words, in full: Affectionate · Blissful · Calm · Carefree · Confident · Energetic · Grateful · Happy · In love · Joyful · Lively · Proud · Relaxed · Sexy · Valued

The original kit misspelt "Blissfull" and used a heart emoji for one chip ("In ♥️") — use the plain words above.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names

• Must-include content per frame (what, not how)

• Navigation structure and links

• All data and copy, in English

• Brand primary color + Plus Jakarta Sans

• Media: the specialist photographs, the mood illustrations, the icons

• Default Button, default Text Field, platform shell

Yours (designer decides)

• Layout, grouping, order and emphasis on every screen

• All other colors: neutrals, text, surfaces, mood colours, badge colours, success / warning / error

• Type scale, spacing, radii, elevation

• All states: selected tab, selected calendar day, selected mood, current step, saved card, disabled Pay

• Headers, tab bar and every business component (mood chip, expert card, session card, status badge, pill filter, calendar day cell, time slot)

• The "bakö" wordmark and the confirmed-state mark

How it is evaluated

Your file is compared with the brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame

2. Data & copy accuracy

3. Flow & prototype completeness

4. Information hierarchy on the two long scrolling frames

5. Visual quality & consistency of your own system

6. Component reuse (one expert card on Home and Experts; one mood entry on Home and check-in)

7. State design (selected day, selected mood, step counter, saved card)

Deliverable: the link to your own Figma file containing the 8 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

Foundations · Bakö

Fixed: the brand primary color and the typeface below — they carry the Bakö identity. Everything else is yours to define and apply consistently: neutrals and grays, text colors, surfaces and backgrounds, mood colours, status-badge colours (pending, confirmed), semantic colours (success, warning, error), supporting colors, type scale, weights per role, spacing, radii and elevation.

Brand color

Brand primary

#4868EC

The Bakö brand color. Where and how much to use it is your decision.

Typeface

Plus Jakarta Sans

Aa Bb Cc 0123456789  $32  Aug 16, 2024

Use Plus Jakarta Sans for all UI text (Regular / Medium / SemiBold / Bold available).

Canvas: 375 × 812 (iPhone). Light mode only. 03_Home, 04_Experts and 05_Expert_Profile scroll past the frame height — build each as one tall frame.
