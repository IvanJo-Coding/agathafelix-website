# Agatha Felix — Website (production)

One repository, one folder. `project/` holds the design-system source you edit.
`build.mjs` reads it and produces a self-contained `dist/`, which is published to
the **`gh-pages`** branch served by GitHub Pages.

GitHub Pages is configured to publish `gh-pages` / root at https://agatha-felix.com.
The `main` branch holds the editable source and is safe to push independently.

| Branch | Holds | You touch it? |
|---|---|---|
| `main` | the source: `project/`, the build scripts | **yes, this is where you work** |
| `gh-pages` | the built site | no, `npm run deploy` writes it |

`dist/` is a git worktree attached to `gh-pages`, so a build drops straight into
the branch that gets published. It is gitignored on `main` and never tracked there.

## What the build does

- **Pre-transpiles JSX → JS at build time** — no Babel in the browser.
- **Prerenders the three React pages to HTML** and hydrates them in the browser.
  Text, links, and responsive styles are available before JavaScript runs.
- **Builds components from `project/components/`**, rather than copying the old
  design-tool `_ds_bundle.js`. Changes to component source now reach production.
- **Vendors React + ReactDOM production builds** locally.
- **Creates WebP copies of 29 product, portfolio, and factory photos**, capped
  at 1200 × 1200, plus the two logos (480 px and 192 px wide, from 2929 px and
  4800 px PNGs). Original PNG URLs remain available; page photos use WebP.
- **Writes narrower srcset copies** (`name-480.webp`, `name-800.webp`) of every
  WebP in `assets/products`, `assets/portfolio`, `assets/factory`, and
  `raporsekolah/img`. `afSrcSet()` in `Shell.jsx` builds the srcset for the
  React cards; `/raporsekolah/` lists its candidates in the HTML.
- **Inlines the CSS and self-hosts the fonts.** The tokens (about 7 KB) go into
  each page's `<style>` instead of the old `styles.css` → five `@import`s →
  Google Fonts chain, and the two latin woff2 files in `project/assets/fonts/`
  are preloaded. `tokens/fonts.css` is the one source of the `@font-face`
  rules, including the size-matched Arial fallbacks; the landing pages get it
  through their `<!-- AF_FONTS -->` marker.
- **Copies all assets in** and rewrites every `../../` path → root-relative
  (`/assets/...`) so nothing depends on the design-system folder layout.
- **Clean URLs via folders** — `/produk-standar/`, `/produk-custom/` work on any
  static host with **zero server config**.
- **SEO** — per-page `<title>` + `<meta description>`, Open Graph + Twitter cards
  (nice WhatsApp/Instagram share previews), `robots.txt`, `sitemap.xml`.
- **GitHub Pages ready** — emits `.nojekyll` (so `_ds_bundle.js` isn't stripped)
  and `CNAME` (custom domain).

## Commands

```bash
npm install        # once
npm run build      # -> dist/
npm run preview    # build + serve at http://localhost:4173 (clean URLs work)
npm run serve      # serve existing dist/ without rebuilding
npm test           # run after build: SEO, image, tracking and handoff checks
```

Use Node.js 22 or later. If PowerShell blocks `npm.ps1`, use `npm.cmd` instead.

## Configuration

Edit the `SITE` object at the top of [`build.mjs`](build.mjs):

| Field        | Current value                  | Notes                                  |
|--------------|--------------------------------|----------------------------------------|
| `domain`     | `https://agatha-felix.com`     | canonical origin, used in meta/sitemap |
| `cname`      | `agatha-felix.com`             | written to `dist/CNAME`                |
| `ogImage`    | `/assets/hero-products.png`    | share preview (ideal 1200×630)         |
| `themeColor` | `#E8542D`                      | browser UI tint                        |

The WhatsApp number is used in `Shell.jsx`, `build.mjs`, and the handwritten
landing/handoff pages. Update all references together if the number changes.

Google Ads conversion tracking lives in `SITE.googleAdsId` and
`SITE.waConversionLabel`. The build injects the same configuration into the
three React pages and both landing pages. The shared click handler is
`project/static/js/af-site.js` (deliberately not named tracking.js, which
antivirus and adblock lists block); it never loads Google tags on localhost.
It loads `async`, so it never delays the first paint; on the thank-you page the
synchronous `lead-handoff.js` still runs first. A WhatsApp click is sent once,
on click only: nothing fires when a page opens.

GA4 uses `SITE.googleAnalyticsId = G-F2P4YVFY6P`, verified in the existing
**Agatha Felix DB** property (`464888556`), web stream `9867882952`. Both
Google destinations use one `gtag.js` loader. GA4 receives `klik_whatsapp`
(`button_label` and `cta_source`) and `klik_telepon` (`button_label`), the
steps listed under **Events** below, and `generate_lead` with
`method: whatsapp_form` on a fresh form handoff. A lead here means a prepared
WhatsApp enquiry, not proof that the visitor sent the message. These events
are routed explicitly to GA4; the existing Ads WhatsApp and thank-you URL
goals stay in place without adding new Ads conversions. Do not import the
GA4 events as additional primary Ads goals for those same actions.

From 2026-10-23, a fresh prepared rapor form handoff also sends the existing
primary **Klik WhatsApp** conversion on the thank-you page. It carries a
random, non-personal `transaction_id`, stored with the prepared handoff in
sessionStorage, so a reload can retry the same conversion without creating a
new ID. The measured flag is set by the conversion's processing callback,
not by the script's load event. This callback does not prove server-side
receipt or ad attribution. The existing thank-you URL action stays secondary
for observation; do not promote it or import GA4 as another primary action.
Compare pre/post form conversion counts with this definition change in mind.
The Google loader retries a failed download on a later interaction, with a
maximum of three requests per page; queued events are retained. WhatsApp
navigation still works if all requests fail.
`generate_lead` is registered as a GA4 key event (once per event, with no
default monetary value). GA4 does not deduplicate it, so the handoff keeps a
separate GA4 flag, set by `generate_lead`'s own callback: a refresh while
only the Ads callback is pending does not send the lead to GA4 again
(until 2026-11-02 both waited on the Ads flag).

In GA4, keep enhanced measurement's **outbound clicks, form interactions,
and site search OFF**. Automatic outbound events could read the thank-you
page's prepared WhatsApp URL; contact and validated form events are measured
explicitly instead. Page views, scrolls, video engagement and file downloads
remain enabled. Email redaction is on; URL query redaction includes `wa`,
`text`, `email`, `phone`, `sekolah`, `kota`, and `pic`.

The existing Ads account (`378-871-5919`) is linked to that GA4 property,
with app/web metrics enabled. Clarity project `ytbsysdvb4` is connected to
both the same Ads account and GA4 property. GA4's event-scoped custom
dimension **Tombol kontak** uses `button_label` for comparing contact buttons.
To report on the other parameters, register `cta_source`, `model`,
`error_type` and `sim_source` as event-scoped custom dimensions too.

Campaign **Search | Sekolah | Rapor & Ijazah** (`24196852973`) has this
campaign-level final URL suffix (keep auto-tagging ON for `gclid`):

```text
utm_source=google&utm_medium=cpc&utm_campaign=Search%20%7C%20Sekolah%20%7C%20Rapor%20%26%20Ijazah&utm_id={campaignid}&utm_content={creative}
```

Use a unique, matching campaign name for each future campaign. Google Ads'
URL test found both `/raporsekolah/` and `/produk-custom/` with these parameters.
UTMs connect new ad sessions to Clarity's campaign reports; they cannot
retroactively tag older visits. See [Clarity advertising setup](https://learn.microsoft.com/en-us/clarity/advertising-dashboard/ad-getting-started).

Verified on the live site on 2026-10-07: Tag Assistant found both destination
IDs and a GA4 `page_view` hit to `analytics.google.com/g/collect`. The custom
sheet's WhatsApp href stayed at the bare business number after typing a
school and city; the simulator preview retained its Clarity mask. GA4's
Realtime/DebugView still showed no received events during the initial setup
check, so server-side receipt remains to be checked after initial processing.
Google notes that [first-time setup can take up to 24 hours to appear in
Realtime](https://support.google.com/analytics/answer/9311124?hl=en).

**Microsoft Clarity** (heatmaps, scroll depth, time on page, recordings) runs
when `SITE.clarityId` holds the project ID; empty keeps it off. In the Clarity
project, keep **Settings → Setup → Cookies OFF**: that is Microsoft's consent
mode, in which Clarity sets no cookie and counts each page view as its own
session until it receives a "granted" signal. `af-site.js` sends that signal
through the [Consent API v2](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2):
`consentv2` with `analytics_Storage` granted only when the visitor chose
**Izinkan**, and `ad_Storage` always denied. The choice is asked in a small
bar at the bottom of the screen (from the first scroll, above the WhatsApp
bubble and the landing page's sticky bar, never a pop-up; text and buttons in
one row, about 75px tall on a phone, hidden while a form field is focused) and can be changed
in the **Izin cookie Microsoft Clarity** section of `/kebijakan-privasi/`
(`#izin-clarity`). It is kept in the visitor's `localStorage`
(`af-clarity-consent`); with "granted", Clarity's `_clck` and `_clsk` cookies
join that visitor's pages into one session. This applies to Clarity only; the
Google tag's storage is unchanged. No element may have the id or name
`clarity`: the browser would expose it as `window.clarity`. It starts after the `load` event,
never on localhost, `/admin/` (recordings would show cost prices) or the
thank-you page (its WhatsApp link holds the visitor's message). Input fields
are always masked by Clarity. WhatsApp and phone clicks add the events
`klik_whatsapp` / `klik_telepon` and the tags `tombol_whatsapp` /
`tombol_telepon`, named by `data-wa` or the button text, never the link;
WhatsApp clicks also add `sumber_whatsapp` (the `cta_source` below).

Clarity records every `href` in the page and the link of every click, and
input masking does not cover either. So a WhatsApp message built from what a
visitor typed (the custom-product sheet, the rapor simulator) uses
`waPribadi(text)` from `Shell.jsx` instead of `waLink`: the button keeps the
bare number and the click opens the full message through
`AFTracking.openWhatsApp`, which counts one conversion. The simulator preview,
which shows the typed name and uploaded logo, carries `data-clarity-mask`.
`npm run check:privacy` (after a build; needs Chrome and network) runs Clarity's
real recorder on the local build, types marker values into every field, and
fails if any of them, or the logo, would be uploaded.

**Load order (mobile speed).** The Google tag and Clarity start after the
`load` event, once a frame is painted and the browser is idle, or at the first
tap or key press, whichever comes first; a WhatsApp click loads the Google tag
at once, and anything sent earlier waits in `dataLayer`. If the load event
is later than 2.5 s after `af-site.js` runs (a slow phone still fetching
images), they start then anyway, so a visitor who leaves early is still
counted. On 5 Dec 2026 GA4 had 149 paid sessions for about 200 valid website
ad clicks; the Shopee campaign's clicks land on shopee.co.id and never reach
GA4, so compare GA4 with the website campaign only. The thank-you page
still loads it immediately (its page view is the form conversion). The React
pages start their hydration scripts after the first paint, in order, from one
inline loader (`afterPaintScripts` in `build.mjs`). In the mobile lab
(simulated Moto G Power, Google tag on, hits blocked) this took LCP from
6.6–6.8 s to 2.3 s (rapor) and 2.5 s (custom).

**Events.** Contact clicks: `klik_whatsapp` / `klik_telepon` with
`button_label` = the button's `data-wa` (every WhatsApp button has one: `hero`,
`header`, `bubble`, `sticky`, `footer`, `model`, `hero-bantu`, `kontak-footer`,
`sheet-detail`, `sheet-bantu`, `sheet-standar`, `simulator`, `model-lain`,
`portofolio`, `penutup`, ...), to
GA4, plus Clarity tags `tombol_whatsapp` / `tombol_telepon`. `klik_whatsapp`
also carries `cta_source`, where the button sits: `formulir` (the rapor form),
`simulator`, `konfigurator` (`sheet-*`), `mengambang` (`bubble`, `sticky`),
`header` (`header`, `menu`), `footer` (`kontak-footer`, the number in the page
footer) or `halaman` (anything else). The rapor form opens
WhatsApp without a link, so it reports its handoff through
`AFTracking.noteWhatsApp('form')`: `klik_whatsapp` with `cta_source: formulir`
to GA4 and Clarity, and no Ads WhatsApp conversion, since the thank-you URL
goal already counts that lead.

Steps before contact go through `AFTracking.noteStep`, which accepts only these
names and values (anything else is dropped), and sends them to GA4 and Clarity:

| Event | Parameters | When |
|---|---|---|
| `product_detail_open` | `product_id` (code slug), `cta_position` = `kartu` \| `tautan` \| `navigasi` | a product sheet opens |
| `quote_start` | `product_id`, `quote_mode` = `detail` \| `bantu` \| `form` | first change in a sheet; first field of the rapor form |
| `quote_form_error` | `error_type` = `data_kurang` \| `di_bawah_minimum` | a rapor form submit fails its check |
| `quote_form_submit` | `model` = `jahit` \| `press` \| `belum` | the rapor form is valid and handed to WhatsApp (GA4 also gets `generate_lead` on the thank-you page) |
| `model_select` | `model` = `jahit` \| `press` | a model is picked on `/raporsekolah/` (card or form) |
| `simulator_start` | `sim_source` = `konfigurator` \| `langsung` | first change in the simulator, with or without a product draft |

Clarity also tags `produk`, `model_rapor`, `form_error` and `simulator_dari`
from these values. None of these is, or should be imported as, a primary Ads
conversion.

**Photo zoom.** `project/static/js/af-zoom.js` opens any `[data-zoom]` photo in
a `<dialog>`, fetching the large file only then; `[data-zoom-group]` adds
prev/next, arrow keys and swipes. Escape stays inside it, so a product sheet
underneath stays open. Product sheet photos, the portfolio, the homepage
factory photos and the landing page photos use it; `data-zoom-ask="off"`
(the factory photos) hides the "Tanya harga model ini" button; the simulator preview never does. On the React pages it
starts with the hydration scripts but runs on its own as soon as it arrives
(`afterPaintScripts(scripts, alone)` in `build.mjs`), so a photo tapped
before React is up still opens. The React pages and `/raporsekolah/` carry
`<meta name="format-detection" content="telephone=no">`: iOS Safari otherwise
turns a plain phone number into a link before hydration, the HTML stops
matching, and React re-renders the page (errors #418, #425, #423).

On `/raporsekolah/` the main action is **Kirim Contoh Map & Minta Harga**
(owner, 2026-10-17: the page is for schools that already have a sample), right
under the headline with the 50 pcs minimum and "rata-rata Rp50rb/pcs untuk
100 pcs" beside it. Its prefilled message is one short line, "...minta harga
map rapor / ijazah custom. Saya kirim foto contohnya ya."; quantity, date and
city follow in the chat, so nothing is a questionnaire first. Under it,
"Belum punya contoh? Kami bantu pilih model." is a WhatsApp link of its own
(`data-wa="hero-bantu"`, `data-msg="bantu"`) asking for help instead. The
header and footer contact links (`data-msg="tanya"`) ask a plain question.
There is no automatic pop-up.

Order on a phone: hero, the client logos (the label carries "500+ sekolah &
institusi" and "20 Juta+ unit"; phones show ten, `li.lg-extra` hides the other
five), then **Jahit atau Press?**: two small cards side by side, each with a
button that sets the same choice as the form's **Model rapor** radio. Picking
is optional. Once a model is picked, every quote message names it, the
WhatsApp button under the cards says "Minta Harga Rapor Jahit", and the form
message names it; "Belum tahu" removes it again. Next to that button,
**Isi detail pesanan (opsional)** opens the form, which starts closed; any
`#leadForm` link or address opens it too. While a form field is focused the
sticky bar and the consent bar step aside.

On `/produk-custom/` each product sheet offers **Saya pilih sendiri** or
**Bantu pilihkan spesifikasi**. The quick path hides the technical choices
(keeping any picks), and its message (`pesanBantu`) lists only what the buyer
picked, never defaults. Without instant prices (`CustomHarga.jsx` is still
empty), the sheet explains how the price is worked out; Map Jahit and Map
Press add the owner's average, about Rp50.000/pcs for 100 pcs.

Each product keeps one order draft (picks, colour count, quantity, order data,
quick path) in the page (`useCustomDrafts()` in `CustomProduk.jsx`, called by
`ProdukCustomPage`), so closing a sheet, stepping to another product or going
to the simulator loses nothing. Every colour needs 50 pcs: with 3 colours the
quantity starts at 150 and the quick picks and advice follow
(`jumlahSaran`). The simulator sends along the draft of the rapor product
configured last (Map Jahit or Map Press, or the one whose "Coba simulator
rapor" link was used): it shows "Map Press · 3 warna · 150 pcs" with a link
back to the sheet, and its WhatsApp message is that sheet's message with the
design added (`pesanSimulator` in `Simulator.jsx`). It names one cover
colour: a swatch picked in the simulator is written into the sheet's "Warna
sampul", and a colour typed in the sheet (say "Navy") replaces the
simulator's own. Without a draft it asks "Jumlah: ... pcs".

The form is the optional route. It asks for school, quantity (50 pcs or more,
or it points to the stock catalogue), city, timing, the model (Jahit, Press /
Hot Print or Belum tahu), whether a sample exists, and an optional contact
name. It has **no phone field**, since the reply goes to the WhatsApp the
visitor writes from, and nothing typed in it is sent to Google (only the
fixed model and error values above).
It prepares a WhatsApp message; it does **not** save a lead to a backend
or confirm that a WhatsApp message was sent. The prepared message travels between
pages in session storage (30-minute expiry), with a cleaned fragment fallback
when storage is unavailable. They are no longer placed in the thank-you query.
The thank-you page always loads the Google tag, so a WhatsApp click there is
sent, but only a fresh form handoff sends the page view that the URL-based
conversion counts; direct visits and refreshes load it with
`send_page_view: false`. The handoff is marked measured only after the tag
loads, so a failed or blocked load is retried on reload (within the 30 minutes)
and a measured one is never sent twice. The existing Google Ads URL-based
conversion handles the form; its WhatsApp retry button does not add a second
WhatsApp conversion for the same prepared lead. The footer's phone link there
still sends `klik_telepon`. The URL-based
conversion rule was verified in Ads: URL starts with
`agatha-felix.com/raporsekolah/terima-kasih.html`. End-to-end delivery still needs
verification after deployment; local tests never send real conversions.
The form conversion remains the existing URL rule; the GA4 measurement ID
was read from the signed-in Analytics account rather than created anew.

Owner-confirmed pricing (2026-09-24): minimum order **50 pcs** for every custom
product, including logo printing on a Produk Standar item; **100 pcs
recommended**, around **Rp50,000/pcs** depending on model, materials, and
printing. The product cards' "MOQ mulai 100 pcs" is patched to 50 pcs when the
WebP copies are made. Keep visible copy
and FAQ structured data consistent. The landing uses `Service` schema without
an exact offer price; the old incomplete `AggregateOffer` has been removed.
Sitemap dates are omitted until a reliable content-change date is available.

## Custom product options and prices

The six custom products on `/produk-custom/` (Map Jahit, Map Press, Map
Executive, Clear Holder Poly, Clear Holder Full Printing, Zipper Bag Custom
Printing) and their order options live in
[`CustomProduk.jsx`](project/ui_kits/website_v2/CustomProduk.jsx). Prices live
in [`CustomHarga.jsx`](project/ui_kits/website_v2/CustomHarga.jsx): every value
starts as `null`, and the page shows "Harga dikirim di penawaran" until all the
numbers a visitor's choices need are filled in. `npm test` checks that the price
file has a slot for every option.

## Standard product pages

The build generates /clear-holder/, /business-file/, /map-kancing/, /map-l/
and /zipper-bag/ from the catalogue. The page paths live on KATALOG in
ProdukStandarSections.jsx. Intro text and product photos are configured in
project/landing/standar.mjs. A ?tipe= parameter highlights the matching type.
Existing /produk-standar/# links still open the interactive catalogue sheet.

## Standard product prices

The price list on `/produk-standar/` (the "Daftar Harga" section, each type's
prices in its detail sheet, and "Mulai Rp…" on the cards) comes from
[`HargaStandar.jsx`](project/ui_kits/website_v2/HargaStandar.jsx), copied from
the "Harga baru" column of the owner's Shopee price sheet of 9 October 2026.
Business File, Map Kancing/Tali and Map L use the sheet's 12-pcs pack prices.
Items the sheet does not list are computed with its rule, (offline price +
1,250) ÷ 0.755 rounded up to Rp500 (Rp100 below 10,000), and are marked
`rumus`. Prices are final, so the page no longer says they exclude PPN. Its `tipe`
map links catalogue types to price rows: the B5 Clear Holder column is the
catalogue's A5 type, the Executive column is Dokumen Keeper Executive, and both
Carry File types show every width. Types without a mapping (File Case,
Expanding File) keep "Tanya Harga". Update `update` whenever prices change.

## Admin HPP calculator (`/admin/`)

[`AdminHpp.jsx`](project/ui_kits/website_v2/AdminHpp.jsx), served by
`project/static/admin/index.html`, costs the six custom products from the same
options as `CustomProduk.jsx`: a cost per option and quantity tier (50 / 100 /
300 / 500; an empty tier uses the one to its left), inner sleeves per sheet,
ring binders per ring size, and one-time costs spread over the order. A school
list assigns each school a price segment, and each segment has a markup on HPP,
so premium schools are not undercharged and budget schools not overcharged.

The repo and the site are public, so **no cost, markup or school data is ever
written in code.** The admin types it into the page; it stays in that browser's
localStorage and moves between devices as an exported JSON file. Keep those
files out of the repo. The page is `noindex`, loads no Google tag, is not in the
sitemap, and nothing on the site links to it.

## Hand-written pages (`project/static/`)

Everything under `project/static/` is copied into `dist/`. The build replaces
`<!-- AF_GOOGLE_TAG -->` in the two landing HTML files with shared tracking and
removes media slots whose files do not exist yet. The Google
Ads landing page `/raporsekolah/` lives there: plain HTML on purpose, no React
and no shared shell, so it loads fast and can be iterated on separately.

> **Never edit a page directly inside `dist/`.** `cleanDist()` wipes `dist/` on
> every build, so a page that exists only there is destroyed by the next deploy.
> Put it in `project/static/` instead, and add it to `STATIC_PAGES` in
> `build.mjs` so it also lands in `sitemap.xml`.

### Media slots waiting on files

These render a designed placeholder until the file exists — nothing is ever
broken by a missing asset. **Drop the file in, then rebuild**, and the slot
switches itself on; the build checks which files are present and only wires up
those, so an empty slot costs no failed request at page load:

| Drop file at | Shows up as |
|---|---|
| `project/assets/testimoni/cikeas.mp4` | Instagram testimonial clip, homepage |
| `project/assets/testimoni/nurul-fikri.mp4` | Instagram testimonial clip, homepage |
| `project/static/raporsekolah/img/testi-cikeas.mp4` | same clip on `/raporsekolah/` |
| `project/static/raporsekolah/img/testi-nurulfikri.mp4` | same clip on `/raporsekolah/` |
| `project/static/raporsekolah/img/klien/<slug>.png` | school logo in the "Sudah dipercaya" row |

Clips should be short, **muted**, H.264 MP4, ideally under 2 MB — they autoplay
on loop in the viewport and pause when scrolled away.

School logos: PNG with a transparent background reads best, since they are shown
greyscale until hovered. Roughly square crops sit better in the row than very
wide ones (the row caps logo width at 150px). Use the exact filenames above —
the slug is what ties a file to its school. And make sure you have each school's
permission before publishing their logo.

## Deploy — GitHub Pages

After the one-time migration, the live site uses **`gh-pages`**. Source `main`
must not be selected as the Pages publishing branch.

### Update the live site (the normal workflow)

Edit what you need under `project/`, then:

```bash
npm run deploy      # build + commit gh-pages + push
```

That is it. Live in about a minute at https://agatha-felix.com.

Commit your source changes on `main` separately, the way you would in any repo.
`npm run deploy` only touches `gh-pages`.

### If `dist/` is missing

`npm run deploy` recreates it automatically. To do it by hand:

```bash
git worktree add dist gh-pages
```

### One-time GitHub setup

1. Repo → **Settings → Pages** → **Source = Deploy from a branch**,
   **Branch = `gh-pages`**, folder **`/ (root)`** → Save.
2. **Custom domain** should auto-fill `agatha-felix.com` from the `CNAME` file
   the build writes. DNS lives at Hostinger:
   - `A` record `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record `www` → `IvanJo-Coding.github.io`
3. Enable **Enforce HTTPS** once the certificate is issued (a few minutes).

> Apex custom domain ⇒ served at root ⇒ the root-relative paths (`/assets/...`)
> are correct as-is, no extra config.

### Other hosts (the same `dist/` works everywhere)
- **Netlify / Vercel / Cloudflare Pages**: drag-and-drop the `dist/` folder.
- **cPanel / shared hosting**: upload the contents of `dist/` into `public_html`.

## ⚠️ Before you go live — content checklist

These are business decisions, not code blockers. The site is fully functional
with WhatsApp ordering as-is, but review:

- [ ] **Prices** still say "Chat untuk harga grosir" (intentional wholesale flow).
      Add a price list if you'd rather show numbers.
- [ ] **WhatsApp number** = `6282219472613`. Confirmed correct; change in
      `Shell.jsx` (`WA_NUMBER`) if it ever moves.
- [ ] **Forms / simulator** open a pre-filled WhatsApp chat (no backend). If you
      want submissions stored (e.g. Google Forms / Formspree / a CRM), that's a
      follow-up — say the word and I'll wire it.
- [ ] **OG share image** uses `hero-products.png`. For pixel-perfect previews,
      add a dedicated 1200×630 image and point `SITE.ogImage` at it.
- [x] **Fonts** are self-hosted (Baloo 2 + Plus Jakarta Sans, OFL, latin
      subset) in `project/assets/fonts/`; no request goes to Google Fonts.
- [ ] **Cache**: GitHub Pages serves every file with a fixed 10-minute
      `Cache-Control`, which the repo cannot change. Longer caching would need
      a CDN in front (e.g. Cloudflare).
