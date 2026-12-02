# Wearly

Public static landing page for Wearly, a virtual fitting room concept.

No photo uploads, accounts or server of its own. An optional waitlist (Supabase) and cookieless analytics (Cloudflare) can be switched on in `assets/config.js` — see below. The outfit selector switches between three prepared AI-generated images; it is not live personal try-on.

## Publish
GitHub Pages publishes the repository root from `main`. No build step is required.

## Edit
- `index.html`: page copy and structure
- `assets/site.css`: responsive styling
- `assets/site.js`: sample outfit selection
- `assets/look-*.webp`: generated campaign images

The imagery is AI generated. Both pages load the DM Sans and Italiana fonts from Google Fonts, so visitors' browsers contact Google's servers.


## Curated fitting room demo

Open [the six-look showcase](https://eldar0904.github.io/wearly/demo/). Includes winter layers, men�s tailoring, spring outfits, styling notes, same-model comparisons, browser-local favorites and downloadable look cards. All photography is prepared AI-generated concept imagery. See [demo notes](demo/README.md) for scope and a recording flow.


## Waitlist and analytics

Both are built in and **off until you fill in `assets/config.js`**. While they're off, the site looks and behaves exactly as before (no form, no tracking).

### Waitlist (Supabase)
1. Create a Supabase project, open **SQL Editor**, paste `supabase/waitlist.sql` and run it. This creates the `waitlist` table with Row Level Security that lets visitors *insert* a signup and nothing else.
2. In **Project Settings → API**, copy the Project URL and the **anon / publishable** key into `supabaseUrl` and `supabaseAnonKey`. Never use the `service_role` / secret key here.
3. Set `contactEmail` (shown on the privacy page for removal requests). The form stays hidden until all three values are set.
4. Read signups in **Table Editor → waitlist** (export to CSV from there). Each row records the page (`landing` or `demo`) and any `utm_source` / `utm_medium` / `utm_campaign` tags from the visitor's link, so tag your social links, e.g. `https://eldar0904.github.io/wearly/?utm_source=tiktok&utm_medium=social&utm_campaign=week1`.

Repeat signups return HTTP 409 and are shown as success, so the form never reveals whether an address is already listed. A hidden field catches simple bots. There is no rate limiting; if spam appears, add Supabase's CAPTCHA protection or move inserts behind an Edge Function.

### Analytics (Cloudflare Web Analytics)
Cloudflare dashboard → **Analytics & Logs → Web Analytics → Add a site** (`eldar0904.github.io`), choose the manual JavaScript snippet, and copy the `token` value from its `data-cf-beacon` attribute into `cloudflareAnalyticsToken`. It's cookieless, so no consent banner is needed.

`privacy.html` switches its wording automatically to match what is turned on.
