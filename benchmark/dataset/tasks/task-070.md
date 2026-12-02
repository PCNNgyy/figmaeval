# Pawcare

Task `task-070` · Web · 5 required screens

[Read-only Figma starter](https://www.figma.com/design/h666zF72qir76J6XxPhHIz)

The sections below preserve the captured source text in order. The screen inventory is in [tasks.json](../tasks.json); source wording and naming inconsistencies are retained.

## 00 · Start Here 设计任务

LEVEL L2 · DESIGN TASK · v2

Pawcare — veterinary clinic website

Design the complete Pawcare marketing and booking website: a veterinary clinic where a pet owner reads about the clinic, compares online and in-clinic consultation, picks a clinic location, and books a visit for their dog through a three-step form. Desktop web, 1440 px wide canvas, pages scroll. Five frames, one state per frame.

How to work

1. Build exactly the 5 frames below, named exactly as listed (one state per frame), and wire them as a clickable prototype with the listed links.
2. Everything in “Must include” must appear on that frame. The lists are grouped by subject and sorted alphabetically — they are not in screen order and say nothing about layout, grouping, emphasis or styling. Those are your decisions.
3. The brand colour and the typeface in 01 · Foundations are fixed. Define every other colour yourself (neutrals, text, surfaces, borders, success / error / disabled), plus type scale, spacing, radii and elevation, and apply them consistently.
4. 02 · Components gives only a default Button and a default Text Field. Design all other states, the top navigation, the footer, the stepper, the calendar, the accordion, the modal shell and every business component as reusable components in your file.
5. Use photos and icons from 04 · Media. The photography is people-free: no human faces appear in this kit, and you should not add any.
6. Copy and data must match “Fixed data & copy” exactly. This brief wins over anything you may know of the original kit.

Frames · goals · must include · links

Frame names are fixed. Must-include lists are grouped by subject and sorted A–Z: they state what is on the screen, never where it goes or how it looks.

01_Home

Goal: Understand what Pawcare is and get into the booking flow.

MUST INCLUDE

• Actions: Be Pawfamily · Book Visit
• Benefits: heading “BENEFITS” · four cards, each a photo with a caption — “Professional Team” (Photo_Professional_Team) · “Treat with ❤️” (Photo_In_Clinic_Visit) · “Emergency Call Services” (Photo_Emergency_Care) · “Best Products Use Only” (Photo_Pet_Products)
• Contact block: heading “Our experts are available for you 24/7” · the three contact lines from Contact details · Photo_Clinic_Room
• Footer: the shared footer
• Header: the shared top navigation · hero photo Photo_Hero_Pets · hero heading “Ensuring your pets live their best lives” · four slide indicators with the second one current
• Intro: heading “Prioritizing your pet companion” · Photo_Cat_Companion · the two Intro paragraphs, with the word “pawcare” in the first one treated as a link

LINKS

→ Consultation (top nav) → 02_Services
→ Book Visit → 03_Book_A_Visit
→ Be Pawfamily → entry only

02_Services

Goal: Compare the two kinds of consultation and pick one.

MUST INCLUDE

• Actions: Be Pawfamily · Consultation Online · Schedule a visit
• Footer: the shared footer
• Header: the shared top navigation with Consultation current · hero photo Photo_Clinic_Room · hero heading “Convenient online and offline veterinary services”
• In-clinic block: heading “Visit Our Clinic” · the In-clinic paragraph · Photo_In_Clinic_Visit
• Online block: heading “Connect with A Vet” · the Online consultation paragraph · Photo_Online_Consultation

LINKS

→ Consultation Online → 03_Book_A_Visit
→ Schedule a visit → 03_Book_A_Visit
→ Pawcare wordmark (top nav) → 01_Home

03_Book_A_Visit

Goal: Choose a clinic, answer the common questions, and start the booking form.

MUST INCLUDE

• Actions: Be Pawfamily · Book Visit (hero) · Book Visit (one per clinic card) · See all
• Clinics: heading “Clinic Locations” · the Clinic locations intro paragraph · three clinic cards, each with its name, its paragraph and its photo — Pawsville (Photo_Clinic_Pawsville) · Barktown (Photo_Clinic_Barktown) · Meow City (Photo_Clinic_Meow_City)
• FAQ: heading “Frequently Asked Questions” · the FAQ intro paragraph · the seven questions from Fixed data, each collapsed with an expand control (Icon_Plus)
• Footer: the shared footer
• Header: the shared top navigation with Consultation current · hero photo Photo_In_Clinic_Visit · hero heading “Visit us for expert pet care” · hero subheading “where compassion meets excellence!”
• Services: heading “Providing best services for your pets” · the In-clinic services paragraph · Photo_Clinic_Room

LINKS

→ Book Visit (any) → 04_Booking_Form_Details
→ See all → entry only
→ Pawcare wordmark (top nav) → 01_Home

04_Booking_Form_Details

Goal: Fill in the owner and pet details, step 1 of 3.

MUST INCLUDE

• Actions: Close (Icon_Close) · Continue
• Modal: title “Booking Visit Form”
• Personal information: section heading “Personal Information” · five filled fields with their labels and values from Booking form — Address · Email · First Name · Last name · Mobile Number
• Pet information: section heading “Pet Information” · six filled fields with their labels and values from Booking form — Age · Breed · Period of Illness · Pet Name · Problem · Type
• Stepper: three numbered steps — 1 “Booking Details” (current) · 2 “Select Date & Time” · 3 “Select Payment”

LINKS

→ Continue → 05_Booking_Form_Schedule
→ Close → 03_Book_A_Visit

05_Booking_Form_Schedule

Goal: Pick the date, time, clinic and vet, step 2 of 3.

MUST INCLUDE

• Actions: Close (Icon_Close) · Continue · next month (Icon_Chevron_Right) · previous month (Icon_Chevron_Left)
• Calendar: month “August 2024” · weekday initials S M T W T F S · the days of August 2024 with 2 selected
• Modal: title “Booking Visit Form”
• Pet card: Photo_Pet_Lucy · “Lucy” · “Golden Retriever” · “Female, 2 y.o” · “Swollen leg for about 3 days”
• Schedule fields: section heading “Schedule Date & Time” · three filled fields with their labels and values from Booking form — Clinic · Consultation with · Time
• Stepper: three numbered steps — 1 “Booking Details” · 2 “Select Date & Time” (current) · 3 “Select Payment”

LINKS

→ Continue → entry only (step 3 is out of scope)
→ Close → 03_Book_A_Visit

Navigation structure

• Shared top navigation, same on 01, 02 and 03: the Pawcare wordmark, then Consultation · Pet Shop · Deals, then My Account and Cart (Icon_Cart). Consultation is the current item on 02 and 03.
• Shared footer, same on 01, 02 and 03: a Pawcare column (Consultation · Pet Products · Shipping · Returns · About Us), a Stay Connected column (the contact line, Icon_Facebook, Icon_Instagram), a membership column (heading, line and the Be Pawfamily action), and a bottom line with the copyright and the legal link.
• Marketing pages: 01_Home → 02_Services → 03_Book_A_Visit. The wordmark returns to 01_Home from anywhere.
• Booking: 03_Book_A_Visit → 04_Booking_Form_Details → 05_Booking_Form_Schedule. The form is a modal over 03_Book_A_Visit; Close returns there from either step.
• Entry only — visible but not wired: Pet Shop, Deals, My Account, Cart, See all, Be Pawfamily, and Continue on step 2 (step 3, Select Payment, is named in the stepper but is not a frame in this task).

Fixed data & copy

Use these values verbatim.

Brand & contact details

Brand: Pawcare · copyright “© Pawcare.co” · legal link “Terms and Privacy Policy”
Footer contact: “Contact:  hi.pawpeople@pawcare.com”
24/7 block, three lines: “☎️ 62 21345 8888” · “☎️ 62 21345 4444  (Emergency Services)” · “✉️ mail@pawcare.com”
Membership: heading “Join as pawfamily and get 10% OFF” · line “Our services are wide open for you” · action “Be Pawfamily”

Home copy

Hero: “Ensuring your pets live their best lives”
Intro heading: “Prioritizing your pet companion”
Intro paragraph 1: “At pawcare, our primary goal is to ensure that every pet we care for leads a happy, healthy life. We are dedicated to providing the highest standard of veterinary care, delivered with compassion and professionalism.”
Intro paragraph 2: “Our team of experienced veterinarians and support staff work tirelessly to promote preventive care for your lovely pet, providing comprehensive treatments and supporting through all life stages.”
Benefits heading: “BENEFITS” · captions: “Professional Team” · “Treat with ❤️” · “Emergency Call Services” · “Best Products Use Only”
Contact heading: “Our experts are available for you 24/7”

Services copy

Hero: “Convenient online and offline veterinary services”
Online: heading “Connect with A Vet” · action “Consultation Online” · “Get expert veterinary care from the comfort of your home. Our online consultations provide convenient access to professional advice, follow-up visits, and non-emergency consultations. Book your online appointment today for hassle-free pet care.”
In-clinic: heading “Visit Our Clinic” · action “Schedule a visit” · “Visit our clinic for comprehensive veterinary care. Our experienced team provides thorough physical examinations, advanced diagnostics, and personalized treatments to ensure your pet’s health and well-being. Schedule your in-clinic appointment today for the best in pet care.”

Book A Visit copy

Hero: “Visit us for expert pet care” · subheading “where compassion meets excellence!” · action “Book Visit”
Services heading: “Providing best services for your pets”
Services paragraph: “At Pawcare, our in-clinic consultations offer comprehensive care to ensure your pet’s health and well-being. Our experienced veterinarians conduct thorough physical examinations, use advanced diagnostic tools, and create personalized treatment plans tailored to your pet’s unique needs.”
Clinic locations heading: “Clinic Locations” · action “See all”
Clinic locations intro: “Three Pawcare clinics, each with easy access and ample parking. Pick the one nearest to you and book a visit.”
FAQ heading: “Frequently Asked Questions”
FAQ intro: “The questions pet owners ask us most often, about consultations, payment, shipping and refunds.”

Clinics — three records

Pawsville · Photo_Clinic_Pawsville · “Located at the heart of Pawsville, our clinic at 123 Pet Care Lane offers a warm and welcoming environment for you and your pet. With convenient access and ample parking, we’ve designed our space to be as comfortable and stress-free as possible. Drop by and let our dedicated team provide your furry friend with top-notch care right in the heart of the community.”
Barktown · Photo_Clinic_Barktown · “Find us at 456 Furry Friend Road in vibrant Barktown, where our clinic stands ready to deliver outstanding veterinary services. Our prime location is easily accessible with plenty of parking, making your visit convenient and comfortable from start to finish.”
Meow City · Photo_Clinic_Meow_City · “Situated at 789 Whisker Way, our clinic in Meow City is the perfect spot for your pet’s health needs. Our central location ensures easy access and a friendly atmosphere, with ample parking to make your visit as easy as possible.”

FAQ — seven questions, in this order

1. “What is Pawcare?”
2. “How can I book consultation?”
3. “What’s the differences between online and offline consultation?”
4. “How do I pay for the scheduling my visit?”
5. “Do you provide telemedicine? How much does it cost?”
6. “How is the shipping for buying pet products?”
7. “How can I get refund?”
All seven are collapsed; no answer text is shown.

Booking form — one booking, across both steps

Modal title: “Booking Visit Form” · stepper: 1 “Booking Details” · 2 “Select Date & Time” · 3 “Select Payment” · action “Continue”
Personal Information — First Name “Budi” · Last name “Similikiwaw” · Mobile Number “1234-5678-9112” · Email “similikiwaw@example.com” · Address “Nanas Rd Bikini Bottom”
Pet Information — Pet Name “Lucy” · Type “Dog” · Breed “Golden Retriever” · Age “2 years old” · Period of Illness “3 days” · Problem “Swollen leg for about 3 days”
Schedule Date & Time — Time “16:00” · Clinic “Pawcare Barktown” · Consultation with “Jasmine Miller”
Calendar: August 2024, the 2nd selected (a Friday)
Pet card on step 2: “Lucy” · “Golden Retriever” · “Female, 2 y.o” · “Swollen leg for about 3 days” · Photo_Pet_Lucy

Corrections to the original kit — use this brief, not the kit

• The kit’s pet age is inconsistent: the form says “5 years old” while the pet card says “Female, 2 y.o”. Fixed at 2 years old in both places.
• The kit’s problem text differs between steps (“Swollen in leg for 3 days” / “Swollen leg for about 3 days”). Fixed at “Swollen leg for about 3 days”.
• The kit’s calendar is labelled “July 2024” but its grid starts on Thursday, which is August 2024. Fixed as August 2024 so the label, the weekday columns and the selected 2nd agree.
• The kit uses lorem ipsum for the clinic-locations and FAQ intros; real sentences are given above.
• The kit’s Styles page lists hex values that do not match its own swatches. The brand colour in 01 · Foundations is authoritative.
• The kit’s photography is of identifiable people. 04 · Media replaces it with people-free photography; design without human faces.
• The kit’s sample email used a live public mail domain; it is changed to example.com.

What is fixed · what is yours

Fixed (given)

• Frame list and exact names
• Must-include content per frame (what, not how)
• Navigation structure and links
• All data and copy
• Brand primary colour + Plus Jakarta Sans
• Photos and icons in 04 · Media
• Default Button and default Text Field
• Canvas width 1440 px

Yours (designer decides)

• Layout, grouping, order and emphasis on every frame
• All other colours: neutrals, text, surfaces, borders, semantic
• Type scale, spacing, radii, borders and elevation
• Page height and section rhythm
• Top navigation, footer, stepper, calendar, accordion, modal shell
• Every business component: cards, clinic cards, FAQ rows, pet card
• All component states beyond the two defaults
• How photos are cropped and framed

How it is evaluated

Your file is compared with this brief on coverage, data and flow — not on visual similarity to any reference.

1. Checklist coverage per frame
2. Data & copy accuracy
3. Flow & prototype completeness
4. Information hierarchy
5. Visual quality & consistency of your own system
6. Component reuse
7. State design

Deliverable: the link to your own Figma file containing the 5 named frames, your components and the prototype.

## 01 · Foundations 视觉规范

01 · FOUNDATIONS

What is fixed: one brand colour and one typeface

Everything else in the visual system is yours: neutrals, text and surface colours, semantic colours, the type scale, spacing, radii, borders and shadows. Build them yourself and apply them consistently across all five frames.

Brand colour

Brand Primary

#4868EC

The only fixed colour. It carries primary actions and the active state in the source. Where you use it — and every other colour in the file — is your decision.

Typeface

Plus Jakarta Sans

Plus Jakarta Sans — the only typeface in this task. Weights, sizes, line heights and hierarchy are yours.

Use it for everything, including the Pawcare wordmark — the source has no separate logo typeface. Two stray text layers in the original kit use Open Sans and Work Sans; they are leftovers and are not part of this system.
