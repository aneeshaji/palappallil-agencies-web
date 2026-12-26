# Palappallil Agencies — Website

Official multi-page React & Framer Motion website for Palappallil Agencies
(Karunagappally, Kerala — Est. 2018), supplying and trading designer wardrobes,
dining room tables, and designer dressing tables in retail and bulk.

## Stack

- React 19 + Vite 6
- Framer Motion for page, scroll and hover animation
- PHP 8.1+ with PHPMailer for the website forms (`/api`)

## Development

```bash
npm install
npm run mail:install   # PHP mailer dependencies
npm run mail:serve     # PHP API on 127.0.0.1:8080
npm run dev            # Vite on localhost:5173
```

`npm run dev` alone works for the site; the forms need `npm run mail:serve` so
Vite can proxy `/api` to PHP.

Copy `api/config.example.php` to `api/config.php` and add SMTP credentials. The
included local config uses log mode, which writes rendered emails to
`api/logs/mail.log` for testing.

## Build

```bash
npm run build
```

The static site is written to `dist/`. The `api/` folder must be deployed
alongside it on a PHP-capable host (Vercel/Netlify cannot run PHP — see
[`api/README.md`](api/README.md) for split-hosting setup with
`VITE_MAIL_ENDPOINT`).

## Content & asset scripts

```bash
npm run images    # regenerate WebP renditions of src/assets photography
npm run sitemap   # regenerate public/sitemap.xml from product data
```

The downloadable catalog lives at `public/palappallil-catalog.pdf`, and the
social preview card at `public/og-image.jpg` (1200×630). The PWA/touch icons are
`public/icon-192.png`, `public/icon-512.png` and `public/apple-touch-icon.png`.

## SEO

- Per-route titles, descriptions, canonicals, Open Graph and Twitter tags are
  applied client-side from `src/lib/seo.js`.
- Structured data: `FurnitureStore` (in `index.html`), `Product` +
  `BreadcrumbList` on product pages, `FAQPage` on the contact page and `Service`
  on the services page.
- `public/robots.txt` allows crawling and points to the sitemap. If the site is
  temporarily hosted on a staging domain, restore `Disallow: /` and the
  `noindex` meta in `index.html` until the production domain is connected.

## Analytics

Set `VITE_GA_MEASUREMENT_ID` to enable Google Analytics 4. Without it no
third-party analytics script is loaded; events are still pushed to
`window.dataLayer` for Google Tag Manager. Tracked events include `page_view`,
`quote_open`, `quote_submitted`, `whatsapp_click`, `call_click`,
`catalog_request`, `catalog_download` and shortlist actions.

## Email forms

The contact form, quote/bulk enquiry, service request and footer catalog
request all post to `api/send-mail.php`, which validates input, throttles
abuse, escapes values, sends the sales-desk email over SMTP, and optionally
sends the visitor a confirmation copy with a reference number.

Full configuration, deployment and troubleshooting guide:
[`api/README.md`](api/README.md).

## cPanel GitHub Actions deploy

Workflow: `.github/workflows/deploy-cpanel.yml` (runs on push to `main` or manual dispatch).

Add these GitHub repository secrets:

- `CPANEL_FTP_SERVER` — FTP host (e.g. `ftp.palappallilagencies.in`)
- `CPANEL_FTP_USERNAME`
- `CPANEL_FTP_PASSWORD`
- `CPANEL_FTP_SERVER_DIR` — remote web root, ending with `/` (e.g. `/public_html/`)

Optional GitHub repository variables (used at build time):

- `VITE_SITE_URL`
- `VITE_GA_MEASUREMENT_ID`
- `VITE_MAIL_ENDPOINT`

The workflow builds the Vite site, packages `dist/` + `api/`, and deploys over FTPS. It **does not** upload `api/config.php` or `api/logs/`; create `api/config.php` manually on the server from `api/config.example.php`.

## Go-live checklist

1. **Mail** — copy `api/config.example.php` to `api/config.php` on the server,
   set `MAIL_DRIVER=smtp` (or the `smtp` block), SMTP host/port/username/password,
   `MAIL_FROM` and `MAIL_TO`; test all four form types from the live site.
2. **API hosting** — deploy `/api` on PHP 8.1+ with `openssl`/`mbstring`; if it
   is on a different domain, set `VITE_MAIL_ENDPOINT` and add the site origin to
   `allowed_origins`.
3. **Domain & indexing** — set `VITE_SITE_URL`, confirm `index.html` robots is
   `index, follow`, `public/robots.txt` is not disallowing, and submit
   `sitemap.xml` in Google Search Console / Bing Webmaster Tools.
4. **Google Business Profile** — claim the Karunagappally listing and keep the
   NAP (name, address, phone) identical to the website.
5. **Analytics** — set `VITE_GA_MEASUREMENT_ID`, verify `page_view`,
   `quote_submitted` and `whatsapp_click` events in GA4 realtime.
6. **Photography** — replace the shared stock imagery in `src/assets` with real
   showroom/product photos (keep the same filenames, then run `npm run images`).
7. **Legal** — review the Privacy Policy and Terms copy with the business owner.
