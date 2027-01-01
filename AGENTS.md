# Project conventions

- Spanish (Colombia) one-page preview site for personal trainer Andrés Blanco (@elandrecouch__), built with Astro 7 and Tailwind CSS 4 via `@tailwindcss/vite`.
- Use Node >=22.23.4 (`~/.nvm/versions/node/v22.23.5/bin`). Install with `npm ci`, develop with `npm run dev`, verify with `npm run build`, serve output with `npm run preview`.
- All copy, plans, FAQ and contact config live in `src/data/site.ts`. `WHATSAPP_NUMBER` is empty until the client confirms it; `wa.me` links then open WhatsApp with the pre-filled message and a contact picker. Do not invent a phone number, prices, testimonials or results.
- Photos live in `src/assets` and are served through `astro:assets` (responsive WebP). Fonts come from Fontsource (Anton, Inter, Instrument Serif).
- Keep preview indexing disabled (`noindex` meta and `public/robots.txt`).
- After UI changes, check mobile (~390px) and desktop: anchor navigation, mobile menu, sticky mobile CTA bar, no horizontal overflow, no broken images.
