# Project memory

## Product intent & audience

- Single-page hotel website for Hotel Sunrise Inn & Restaurant, Kanatal (Jaripani, Chamba–Mussoorie Rd, Uttarakhand, India); phone 09528130471.
- Sections on one homepage (no routes): hero carousel, about, rooms, restaurant enquiry, gallery, destinations, booking enquiry form, FAQ accordion, contact with Google Maps embed, dark forest-green footer.
- Audience: travelers seeking mountain-stay accommodation and dining; conversion via enquiry (form + WhatsApp + click-to-call), not real-time booking.
- Strict honesty rule: no fabricated guest names, testimonials, quotes, ratings, or review counts; no invented menus, timings, prices, or facilities.

## Brand personality & voice

- Premium, warm, editorial — "Every Stay, A Special Mountain Memory" tone; welcoming hospitality and peaceful Himalayan atmosphere.
- CTAs must never claim confirmed bookings; copy states availability/final confirmation must be verified directly with the hotel.

## Visual design & UX direction

- Sophisticated editorial layout; masonry/editorial grid gallery with hover zoom, lightbox, elegant captions, categories only for photos that exist (Hotel Exterior, Guest Rooms, Restaurant, Food & Dining, Mountain Views, Hotel Surroundings).
- Dark forest-green footer; sticky transparent navbar turning solid on scroll, active-section highlighting, mobile hamburger panel.
- Interactions: scroll reveal, fade/slide-up, subtle parallax, card hover transitions, animated buttons, floating mobile call button; respect reduced-motion; keep animations lightweight.
- Responsive: desktop/laptop/tablet/mobile; mobile hero crops, full-width CTAs, no horizontal overflow, usable forms.
- Icons: Lucide; reusable components; semantic HTML; lazy-load below-fold images.

## Decisions, constraints & rationale

- Vite + React framework; maintain existing architecture; no routing libraries — SPA with smooth-scroll section IDs only.
- Images: direct React imports of original local PNG/JPG/WEBP only (10 supplied photos); forbidden: JSON image files/maps, Base64, external stock (Unsplash/Pexels).
- Booking form: validate required fields + phone, block past check-in, check-out after check-in, show success/error messages; WhatsApp fallback includes all entered details using supplied phone number.
- Enquiry submissions stored in Supabase; use current server-form API method (older one deprecated).
- SEO: title "Hotel Sunrise Inn & Restaurant Kanatal | Stay in Uttarakhand", meta description, Open Graph, Hotel/LocalBusiness structured data, proper heading hierarchy, descriptive alt text.
- Google Maps embed uses the exact provided business embed URL; directions + click-to-call buttons.
- Pnpm is the working package manager; esbuild build-script approval was enabled to build.
- Verification checklist includes: no console errors, no broken imports, no horizontal overflow, grep for JSON image handling.

## Open questions & assumptions

- Full-project lint still fails on pre-existing generated Supabase formatting (unrelated to changes); only touched files verified clean.
- Live browser click-through testing not yet performed in this environment.
- Supabase schema/credentials for enquiry storage assumed present from existing project setup.