# PRODUCT.md — Ekadanttalaya Dental Clinic

Facts only. Sources: `.bunshin/harvest/facts.md` (client brief, photos, Google reviews), `.bunshin/research/synthesis.md`.

## Platform
Public marketing website, mobile first (most visitors arrive from Google Search / Google Maps on an Android phone over 4G), desktop second.

## Stack
Next.js 16.5 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, `motion` 15 (import from `motion/react`), `lenis` smooth scroll. Static output, no backend. Fonts via `next/font`.

## Users
- **A. In pain:** someone in Kalaburagi or a nearby town with a toothache, swelling or broken tooth, searching now. Needs speed, reassurance, a call button, Dr. Aditya.
- **B. Elective:** an adult wanting crowns, implants, veneers or dentures, comparing over days. Needs process, depth, the doctor's craft, Dr. Kavitha.
- Families (reviews mention family treatment).

## Product purpose
Turn a phone visit into a WhatsApp message or a call to book with the right specialist.

## Positioning
The only clinic in Kalaburagi (Gulbarga) where an MDS Endodontist and an MDS Prosthodontist work together: one saves the tooth, the other rebuilds it. Founded by a husband-and-wife team trained at Clove Dental, Bengaluru. Name: Ekadanttalaya, "abode of Ekadanta" (Ganesha, the one-tusked); logo is a tooth outline with Ganesha's trunk spiral and a bindu.

## Operating context
Newly opened (all reviews 1 day to 2 weeks old on 2026-12-25). Tier-2 city, competitors' sites are weak templates (research). One clinic location.

## Capabilities and constraints
- Booking = prefilled WhatsApp (wa.me) message built from need, doctor, time, name. No server form. Call (tel:) as secondary, Directions as tertiary.
- Five pages: `/` Home, `/treatments`, `/doctors`, `/clinic`, `/contact`. English only.
- Phone, WhatsApp number, address, hours, email, domain are NOT known yet: placeholders live in one content file, marked TODO, and a launch guard warns at build.

## Brand commitments
- Logo: tooth + trunk spiral + bindu, maroon on light (src/components/Logo.tsx, traced; original vector pending).
- Signage spelling **EKADANTTALAYA** (bio spells "Ekadantatalaya": pending confirmation). Doctor name **Dr. Kavitha Parik** (signage) (bio says "Kavitha G": pending).
- Clinic wall line: "A beautiful smile starts here."
- The real room: cream/sand cabinetry, blush-pink fluted wall with backlit tooth, reeded glass with bronze frames, brass handles, bamboo in terrazzo planters, living green wall, textured white wall.

## Evidence on hand
- Dr. Aditya Parik, BDS (College of Dental Sciences, Davangere), MDS Conservative Dentistry & Endodontics (SDM College of Dental Sciences & Hospital, Dharwad). 7+ years, incl. 3 yrs specialist training and 4+ yrs Resident/Consultant Endodontist, Clove Dental Bengaluru. KDC 42237 A. Award: "Best Performing Endodontist", Clove Dental Conclave, April 2024. Course: Rubber Dam & Direct Composite Hands-on, Dr. Vishal Gupta (Acharya Foundation, Chennai, Oct 2025). Focus: painless & single-visit RCT, re-treatment, conservative restorative, dental trauma. Founder & Clinical Director.
- Dr. Kavitha Parik, BDS (SRM Dental College, Chennai), MDS Prosthodontics (KLE Society's Institute of Dental Sciences, Bengaluru). 4 years incl. 3 yrs MDS training and 1 yr Resident Dentist, Clove Dental Bengaluru. KDC 31ET054. Course: The Art & Science of Porcelain Veneers, Dr. Manav Kalra. Focus: crowns & bridges, implants, porcelain veneers, complete & partial dentures, full-mouth rehabilitation. Co-Founder & Clinical Director.
- Five 5-star Google reviews (verbatim in facts.md): Shalini Muralidaran, Pooja Rai, Aishwarya Joshi, Srikant Verma, Dheeraj Nippanikar.
- Photos (WhatsApp quality, ~1280 px, green fluorescent cast): reception, reception desk, entrance, two operatory views, consultation room, two doctor portraits, two certificate photos.

## Never invent
Prices, patient counts, success rates, years established, overall Google rating or review count, equipment brands or technologies (laser, CBCT, digital X-ray…), same-day guarantees, "best dentist" claims, testimonials beyond the five, before/after images, sterilisation photos we do not have. "Painless" and "single visit" are never guarantees: "designed to be painless", "often in a single visit". No aggregateRating/review JSON-LD.

## Product principles
1. Split by need once, at the top: "My tooth hurts" → Dr. Aditya; "Fix, replace or perfect my teeth" → Dr. Kavitha.
2. Save, then rebuild: the two specialties meet in one story (a root canal usually needs a crown).
3. Real people, real room, real words. No stock.
4. Every page ends in a booking route; the mobile action bar is always there.
5. Content is server-rendered and readable before any animation.

## Accessibility and inclusion
WCAG AA contrast, visible focus, keyboard paths, reduced-motion path for every animation, 48 px touch targets, works on mid-range Android over 4G, plain English (many readers are not native English speakers), Kalaburagi and Gulbarga both named.
