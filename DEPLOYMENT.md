# Suraj ❤️ Aditi — Wedding Invitation Guide & Deployment

## Live Websites
- **Primary (Vercel):** https://suraj-aditi.vercel.app
- **Mirror (GitHub Pages):** https://rajkale07.github.io/suraj-aditi-wedding/
- **GitHub Repository:** https://github.com/RajKale07/suraj-aditi-wedding

## 1. Updating Invitation Content & Photos
All Marathi & English invitation details are centralized in:
- `src/data/weddingData.ts`

Media assets in `public/`:
- `public/images/ganesha.jpg` — Lord Ganesha artwork
- `public/images/groom.jpg` — Groom portrait
- `public/images/bride.jpg` — Bride portrait
- `public/images/mandap-top.jpg`, `floral-toran.jpg`, `courtyard-kalash.jpg`, `kalash-badge.jpg` — Mandap, Toran & Kalash artwork
- `public/audio/wedding-song.mp3` — Background wedding song

## 2. How to Publish Updates Later
1. Edit files locally (for example, `src/data/weddingData.ts` or `src/data/translations.ts`).
2. Run `npm run typecheck` and `npm run build` to verify zero errors.
3. Push to GitHub (`git add . && git commit -m "Update invitation" && git push origin main`) — GitHub Pages updates automatically via GitHub Actions.
4. Deploy the updated production build to Vercel with `vercel --prod`.

## 3. Local Commands
- `npm run dev` — Start local development server
- `npm run typecheck` — Run strict TypeScript check
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview production build locally
