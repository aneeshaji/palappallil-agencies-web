# palappallil-agencies-web

Official multi-page React &amp; Framer Motion website for Palappallil Agencies (Karunagappally, Kerala · Est. 2018) — supplying &amp; trading designer wardrobes, dining room tables, and designer dressing tables in retail and bulk.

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

## Email forms

The contact form, quote/bulk enquiry, service request and footer catalog
request all post to `api/send-mail.php`, which validates input, throttles
abuse, escapes values, sends the sales-desk email over SMTP, and optionally
sends the visitor a confirmation copy with a reference number.

Full configuration, deployment and troubleshooting guide:
[`api/README.md`](api/README.md).
