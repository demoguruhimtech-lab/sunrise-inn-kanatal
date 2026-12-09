# Hotel Sunrise Inn & Restaurant — Single-Page Website

## What I’ll build
- Replace the template homepage with a premium, responsive hotel experience, using the ten supplied photographs as original local files and direct React imports only.
- Add a sticky responsive navigation bar and the requested editorial sections: hotel, rooms, restaurant, mountain surroundings, nearby destinations, confirmed offerings, gallery, booking enquiry, contact/map, FAQs, and footer.
- Add lightweight motion, an auto-advancing image carousel, accessible gallery lightbox, FAQ accordion, smooth section links, and reduced-motion support.
- Build the booking enquiry form with required-field, phone, and date validation; store each valid enquiry securely, then offer a prefilled WhatsApp handoff. Make clear that availability and confirmation come directly from the hotel.
- Add a separate restaurant enquiry route to WhatsApp, working telephone and directions links, the supplied Google map, and page-specific search/share metadata plus factual business structured data.

## Technical approach
- Keep the existing TanStack Start app and the single `/` route; no additional pages or routing libraries.
- Copy the uploaded original image files into `src/assets/` without converting them, then import those image files directly in the page.
- Use the existing Tailwind v4 design tokens, Lucide icons, and Zod validation. Enable Lovable Cloud for enquiry storage and keep database changes in the managed Cloud workflow rather than adding migration files, as required by the project instructions.
- Use a server-validated public submission function with only the fields needed for booking follow-up; do not expose stored enquiries to visitors.

## Verification
- Run the existing route test and the added booking validation tests.
- Exercise the page in a browser at desktop and mobile widths; check the menu, carousel, gallery, form validation/WhatsApp handoff, map, links, overflow, and console.
- Review diagnostics and confirm the project contains no JSON-based image handling or added routes.
