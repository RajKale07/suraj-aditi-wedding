# Suraj ❤️ Aditi — Wedding Invitation Guide & Deployment

## 1. Updating Invitation Content & Photos
All Marathi & English invitation details are centralized in:
- `src/data/weddingData.ts`

Media assets in `public/`:
- `public/images/ganesha.jpg` — Lord Ganesha artwork
- `public/images/groom.jpg` — Groom portrait
- `public/images/bride.jpg` — Bride portrait
- `public/audio/wedding-song.mp3` — Background wedding song

## 2. Free Deployment on Vercel (Recommended)
1. Push this project to a GitHub repository (or install Vercel CLI with `npm i -g vercel`).
2. Import the repository on [vercel.com](https://vercel.com) or run `vercel --prod` from `d:\suraj wedding`.
3. Choose a free subdomain such as `suraj-aditi.vercel.app` (subject to availability).
4. `vercel.json` is pre-configured with SPA routing and immutable asset caching.

## 3. Local Commands
- `npm run dev` — Start local development server
- `npm run typecheck` — Run strict TypeScript check
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview production build locally
