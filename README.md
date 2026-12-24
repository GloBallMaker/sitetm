# T&M Partners — tmlaw.com.ua

Website of АО «Танасишин, Михалевський і Партнери» (T&M Boutique Law Firm), Lviv.
Vite + React + TypeScript + Tailwind, statically prerendered for SEO; contact form stored in Supabase.

## Development

```bash
cp .env.example .env.local   # fill in Supabase keys (the site works without them, only the form is disabled)
npm install
npm run dev
```

`npm run build` produces a fully static site in `dist/`:

- one HTML file per page and language (`index.html`, `team.html`, `en/team.html`, …) with its own
  title, description, canonical, hreflang, Open Graph and JSON-LD;
- `sitemap.xml` with UA/EN alternates, `robots.txt`, `404.html`;
- `_redirects` with 301s from the old site's URLs.

`npm run lint` and `npm run typecheck` should pass before deploying.

## Content

| What | Where |
| --- | --- |
| Services and prices (pages `/services/<slug>`) | `src/data/services.ts` |
| Blog articles (`/blog/<slug>`) | the editor at `/admin`, or `content/blog/<slug>.json` directly |
| Blog categories | `src/data/articles.ts` and `public/admin/config.yml` (keep both in sync) |
| Practice areas, team, testimonials, contacts | `src/data/content.ts` |
| Page titles and descriptions | the `<Seo>` element at the top of each page in `src/pages/` |

Ukrainian is served at the root, English under `/en`. An article without English text exists only in Ukrainian.

## Article editor (`/admin`)

[Sveltia CMS](https://sveltiacms.app) (free, MIT) runs entirely in the browser. "Опублікувати" commits the article to
the `main` branch on GitHub, and the host rebuilds the site. It therefore needs the site to be deployed from this
repository with automatic builds of `main`. The branch is set in `public/admin/config.yml`.

**Signing in.** Click "Увійти за допомогою токена доступу" and follow the link to create a GitHub token. Use the
repository owner's account and a fine-grained token limited to this repository with *Contents: Read and write*.
The token stays in that browser; treat it like a password and do not sign in on shared computers.

**Writing.** The page URL is made from the title and can be changed (tag icon on the right) only before the first
publication. The English version is optional.

**Updating the CMS.** The version is pinned in `public/admin/index.html`. Change it there and replace the
`integrity` value with `sha384-` plus the output of:

```bash
curl -sL https://unpkg.com/@sveltia/cms@VERSION/dist/sveltia-cms.js | openssl dgst -sha384 -binary | base64
```

## Moving from the old Weblium site without losing search rankings

1. **Deploy** `dist/` to Netlify, Cloudflare Pages or Vercel (build command `npm run build`, output `dist`).
   Netlify and Cloudflare read `dist/_redirects`; Vercel reads `vercel.json`. Both contain the same 301 list,
   generated from `src/seo/redirects.ts`. On any other host, configure those redirects on the server.
2. **Point the domain** `tmlaw.com.ua` at the new host. Keep the same domain and `https://` without `www`
   (canonical URLs assume `https://tmlaw.com.ua`).
3. **Check the redirects** after the switch, for example:
   ```bash
   curl -sI https://tmlaw.com.ua/home/reiestraciya-yuridichnih-osib-2 | grep -i -E "^(HTTP|location)"
   ```
   It should return `301` → `/services/reiestraciya-tov`.
4. **Google Search Console** (same property as before): submit `https://tmlaw.com.ua/sitemap.xml`,
   then use URL Inspection → "Request indexing" on the home page and the main service pages.
5. **Google Analytics** keeps working on the same property (`G-S7KX426SP`, override with `VITE_GA_ID`).
   Only `tmlaw.com.ua` is measured, not local or preview addresses.
   Form submissions are sent as the `generate_lead` event.
6. **Google Business Profile**: make sure the address and phone there match the site
   (вул. Стрийська, 148, офіс 73; +38 068 100 99 10) and the website link is `https://tmlaw.com.ua/`.

Old → new URL map:

| Old | New |
| --- | --- |
| `/home/reiestraciya-yuridichnih-osib-2` | `/services/reiestraciya-tov` |
| `/home/reiestraciya-yuridichnih-osib-1` | `/services/reiestraciya-fop` |
| `/home/reiestraciya-yuridichnih-osib-1-1` | `/services/stvorennya-go-bf` |
| `/home/reiestraciya-yuridichnih-osib-1-1-1` | `/services/reiestraciya-torgovelnoyi-marky` |
| `/home/reiestraciya-yuridichnih-osib-1-1-1-1` | `/services/dogovory-intelektualna-vlasnist` |
| `/home/reiestraciya-yuridichnih-osib-1-1-1-1-1` | `/services/zakhyst-prav-intelektualnoyi-vlasnosti` |
| `/home/gotovi-dokumenti-dlya-biznesu-1` | `/services/gotovi-dokumenty-dlya-biznesu` |
| `/home/abonentske-obslugovuvannya` | `/services/abonentske-obslugovuvannya` |
| `/home/podatkove-konsultuvannya` | `/services/podatkove-konsultuvannya` |
| `/home/llc-v-shtati-delaver` | `/services/llc-v-shtati-delaver` |
| `/home/llc-v-shtati-delaver-1` | `/services/ltd-u-velykij-brytaniyi` |
| `/home/llc-v-shtati-delaver-1-1` | `/services/korporaciya-v-shtati-delaver` |
| `/home/politika`, `/en/home/politika-1` | `/privacy`, `/en/privacy` |
| `/blog-1`, `/home/blog-1`, `/en/home/blog-1` | `/blog`, `/en/blog` |
| `/en/home/<same slugs>` | `/en/services/<new slug>` |
| `/blog/<slug>` | unchanged |

## Supabase (contact form)

1. Apply the migrations in `supabase/migrations/` (SQL editor or `supabase db push`).
   The second migration closes a hole where any signed-up user could read all inquiries.
2. Read inquiries in the Supabase dashboard (Table editor → `contact_inquiries`).
3. Notifications: deploy `supabase/functions/notify-inquiry` (instructions at the top of the file)
   and add a Database Webhook on `INSERT` into `contact_inquiries`. It sends each inquiry to Telegram and/or email.
