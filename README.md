# Window Washing Pro — website

Astro + React islands. Motion: GSAP (ScrollTrigger, SplitText), Lenis smooth scroll, React Bits components
(SplitText, ScrollReveal, DecryptedText, ShinyText, SpotlightCard, Magnet — MIT + Commons Clause, see src/components/bits).
Every page is static HTML, so Google and AI crawlers read all the copy.

## Change business facts
Edit `src/data/site.ts` (phone, email, towns, packages, insurance, guarantee). It feeds every page, the schema and the footer.
Also update `public/llms.txt` if facts change. Search the site for `class="ph"` — those yellow tags are facts to confirm before launch.

## Run locally
npm install
npm run dev        # http://localhost:4321
npm run build      # output in dist/

## Deploy to Cloudflare (Workers — current dashboard flow)
Workers & Pages → Create → Import a repository → pick this repo.
Build command: `npm run build` · Deploy command: `npx wrangler deploy` (uses wrangler.jsonc).
Add the variables below under the Worker's Settings → Variables and Secrets.

## Or: Cloudflare Pages
1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Framework preset: Astro. Build command: `npm run build`. Output: `dist`.
4. Settings → Variables (for the quote form, functions/api/quote.js):
   RESEND_API_KEY (secret), QUOTE_TO = where leads go, QUOTE_FROM = a sender verified in Resend.
5. Custom domains → add windowwashing.pro and www.windowwashing.pro. Cloudflare shows the DNS records to add
   at your registrar (Bluehost) — or move the domain's nameservers to Cloudflare.
6. After it's live: Google Search Console → submit https://windowwashing.pro/sitemap-index.xml,
   then URL Inspection → Request indexing on the home, residential and commercial pages.
