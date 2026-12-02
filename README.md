# Hotel Blanco Mar

Bilingual Next.js hotel site for El Rodadero, Santa Marta. Spanish starts at `/` and English starts at `/en`.

Install with `npm ci`. Use `npm run dev` for local development. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` to validate changes.

Set `NEXT_PUBLIC_SITE_URL` to the production HTTPS origin before building for deployment. It enables canonical URLs, language alternates, and absolute sitemap URLs.

The hotel details come from the two Blanco Mar listings supplied for the project. The directory’s About page describes the directory itself. The map uses OpenStreetMap tiles and the hotel coordinates listed in both HTML files.
