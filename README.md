# Hotel Siri Grand
Next.js 14 + Tailwind CSS. Booking uses the PureBook `<hotel-booking-engine>` button. Same project structure as the other hotel sites (everything is edited in `site.js`), with its own design.

- `npm install && npm run dev` then open http://localhost:3104
- Edit `site.js` only: PureBook slug, phone, email, map link, rooms, amenities, FAQ, nearby places, gallery.
- Photos: originals live in `images-original/` (never served). `python3 scripts/optimize-images.py` turns them into responsive WebP files in `public/images` and writes `image-manifest.json` + `image-sizes.json` (needs `pip install pillow`). To add a photo, drop it in `images-original/`, add a line to `MAP` in the script, re-run, then use its short name (e.g. "suite-1") in `site.js`. The supplied photos are 720 px wide, so they are kept at that size and never scaled up: send larger originals if you want sharper full-screen images.
- Colours and fonts: `tailwind.config.js` (navy, cobalt, sun/marigold, marble) and `app/layout.js` (Bricolage Grotesque + Figtree). The booking button colour is `site.embed.primary`.
- SEO: page title/description, Open Graph image (`public/og.jpg`), Twitter card, sitemap, robots, and Hotel + FAQ structured data (`components/Seo.js`).
- Set `NEXT_PUBLIC_SITE_URL` to the live domain before deploying.
- TODO before launch: PureBook hotel slug (`hotel.slug`), confirm room beds/perks, confirm which photos belong to which room type, check-in/check-out times (`policy` in `site.js`).
