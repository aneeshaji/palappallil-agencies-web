<?php

/**
 * Copy this file to config.php and fill in your real values.
 * config.php is git-ignored and must never be committed.
 *
 * Every value can also be supplied through environment variables, which is
 * handy on hosting panels that expose env settings: SMTP_HOST, SMTP_PORT,
 * SMTP_ENCRYPTION, SMTP_USERNAME, SMTP_PASSWORD, MAIL_FROM, MAIL_TO.
 */
return [
    // 'smtp' sends real mail through your mailbox.
    // 'log' writes the rendered email to api/logs/mail.log instead, which is
    // useful while testing locally (no credentials required).
    'driver' => getenv('MAIL_DRIVER') ?: 'smtp',

    'smtp' => [
        'host' => getenv('SMTP_HOST') ?: 'smtp.palappallilagencies.in',
        'port' => (int) (getenv('SMTP_PORT') ?: 465),
        // 'ssl' for port 465, 'tls' for port 587, '' for unencrypted (avoid).
        'encryption' => getenv('SMTP_ENCRYPTION') ?: 'ssl',
        'username' => getenv('SMTP_USERNAME') ?: 'sales@palappallilagencies.in',
        'password' => getenv('SMTP_PASSWORD') ?: '',
        'timeout' => 20,
    ],

    'from_email' => getenv('MAIL_FROM') ?: 'sales@palappallilagencies.in',
    'from_name' => 'Palappallil Agencies Website',

    // Recipients of every website enquiry.
    'to' => [
        getenv('MAIL_TO') ?: 'sales@palappallilagencies.in',
    ],

    // Send the visitor a short confirmation copy.
    'send_visitor_acknowledgement' => true,

    // Browser origins allowed to call the API when it is hosted on a
    // different domain from the website. Same-origin calls need no entry.
    'allowed_origins' => [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'https://palappallilagencies.in',
        'https://www.palappallilagencies.in',
    ],

    // Simple per-IP rate limit: max submissions per window (seconds).
    'throttle' => [
        'max' => 5,
        'window' => 600,
    ],
];
