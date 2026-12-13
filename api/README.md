# Mail API (PHP + PHPMailer)

Handles every website form and sends the enquiry to the sales desk over SMTP,
with an optional confirmation copy to the visitor.

| Form | `type` |
| --- | --- |
| Quote / bulk pricing form (`InquirySection`) | `quote` |
| Contact page "General Contact Enquiry" | `contact` |
| Contact page "Service / Warranty Request" | `service` |
| Footer "Get Wholesale Catalog" | `catalog` |

Endpoint: `POST /api/send-mail.php` with a JSON body. Successful responses
return `{ "ok": true, "reference": "PA-2026-1234" }`; errors return
`{ "ok": false, "error": "...", "fields": { ... } }` with a 4xx/5xx status.

## Files

| File | Purpose |
| --- | --- |
| `send-mail.php` | Public endpoint: validation, throttle, HTML/text email rendering, sending |
| `bootstrap.php` | Config loading, JSON responses, sanitising, throttling, logging, HTML escaping |
| `config.example.php` | Template config — copy to `config.php` |
| `config.php` | Real credentials. **Git-ignored, never commit** |
| `composer.json` / `composer.lock` | PHPMailer dependency |
| `.htaccess` | Apache hardening (blocks config, logs and vendor over HTTP) |
| `logs/mail.log` | Created at runtime; used by log mode and error logging |

## Local development

Requirements: PHP 8.1+ with `openssl` and `mbstring`, Composer, Node.

```bash
npm install
npm run mail:install        # composer install inside /api
npm run mail:serve          # PHP API on http://127.0.0.1:8080
npm run dev                 # Vite on http://localhost:5173
```

Vite proxies `/api/*` to the PHP server (see `vite.config.js`), so the browser
still calls `/api/send-mail.php`.

The checked-out `api/config.php` uses the `log` driver, which writes each
rendered email to `api/logs/mail.log` instead of sending it. This lets you test
the forms without SMTP credentials. Open the log to inspect the exact email
that would be delivered.

To test real delivery locally, set `driver` to `smtp` and fill in the mailbox:

```php
'driver' => 'smtp',
'smtp' => [
    'host' => 'smtp.yourhost.com',
    'port' => 465,              // 465 with 'ssl', 587 with 'tls'
    'encryption' => 'ssl',
    'username' => 'sales@palappallilagencies.in',
    'password' => 'YOUR_MAILBOX_PASSWORD',
    'timeout' => 20,
],
```

Every value can also come from environment variables:
`MAIL_DRIVER`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_ENCRYPTION`, `SMTP_USERNAME`,
`SMTP_PASSWORD`, `MAIL_FROM`, `MAIL_TO`.

## Production deployment (PHP host / cPanel / Hostinger)

The site is a static Vite build, but the mail API needs PHP. Typical setup:

1. Run `npm run build`.
2. Upload the **contents of `dist/`** to `public_html/` (or the domain root).
3. Upload the **`api/` folder** to `public_html/api/`.
4. On the server, inside `api/`, run `composer install --no-dev --optimize-autoloader`
   (or upload `vendor/` if the host has no Composer/SSH).
5. Copy `config.example.php` to `config.php` and enter the real SMTP mailbox.
6. Set `driver` to `smtp`, and an absolute `to` address.
7. Ensure `api/logs/` is writable by PHP (created automatically on first send).
8. Keep `api/.htaccess` so `config.php`, `logs/` and `vendor/` are not public.

> **Vercel / Netlify:** these platforms serve static files and do not run PHP.
> Host `api/` on a PHP host and point the site at it with
> `VITE_MAIL_ENDPOINT=https://api.example.com/send-mail.php` (see below), or
> keep the site on the PHP host as described above.

### Split hosting (static site + API on another domain)

1. Add the site origin to `allowed_origins` in `api/config.php`.
2. Create `.env.production` (or set the variable in the build settings):

   ```env
   VITE_MAIL_ENDPOINT=https://api.palappallilagencies.in/send-mail.php
   ```

3. Rebuild (`npm run build`) and redeploy.

Same-origin deployments need no environment variable; the default is
`/api/send-mail.php`.

### Nginx note

Nginx ignores `.htaccess`. Add equivalent rules:

```nginx
location ~ ^/api/(logs|vendor)/ { deny all; }
location ~ ^/api/(config.*\.php|bootstrap\.php|composer\.(json|lock))$ { deny all; }
```

## Security built in

- Server-side validation of every field, independent of the browser.
- Honeypot field (`companyWebsite`) — bots get a fake success and no email.
- File-based per-IP throttle, default 5 submissions per 10 minutes.
- JSON-only POST endpoint; other methods return 405.
- CORS allowlist for split hosting (`allowed_origins`).
- All user values HTML-escaped in notification emails; CR/LF stripped from
  single-line fields to prevent header injection.
- SMTP credentials live only in the git-ignored `config.php` or environment.
- Apache rules deny direct access to config, logs and vendor.

## Troubleshooting

| Message | Fix |
| --- | --- |
| `Mail component is not installed` | Run `composer install` inside `api/` |
| `Mail service is not configured` | Copy `config.example.php` to `config.php` |
| `Too many requests…` | Wait for the throttle window (10 min) or raise `throttle` limits |
| `We could not send your request` | Check SMTP host/port/encryption, mailbox password, and `api/logs/mail.log` |
| CORS error in browser | Add the exact site origin (scheme + host + port) to `allowed_origins` |
| Repeated 500 with no JSON | Enable PHP error logging; check `api/logs/mail.log` and the host error log |

Use a mailbox whose address matches `from_email`, and publish SPF/DKIM records
for the sending domain so messages do not land in spam.
