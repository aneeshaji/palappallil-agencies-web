<?php

declare(strict_types=1);

/**
 * POST /api/send-mail.php
 *
 * Accepts JSON from the website forms and delivers it over SMTP with
 * PHPMailer. Supported request types: quote, contact, service, catalog.
 */

require __DIR__ . '/bootstrap.php';

handle_cors();

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_response(405, ['ok' => false, 'error' => 'Only POST requests are accepted.']);
}

require_autoloader();

$config = app_config();

$rawBody = file_get_contents('php://input');
if ($rawBody === false || trim($rawBody) === '') {
    json_response(400, ['ok' => false, 'error' => 'Empty request body.']);
}

if (strlen($rawBody) > 100_000) {
    json_response(413, ['ok' => false, 'error' => 'Request is too large.']);
}

$payload = json_decode($rawBody, true);
if (!is_array($payload)) {
    json_response(400, ['ok' => false, 'error' => 'Request body must be valid JSON.']);
}

/**
 * Hidden field filled by bots. Pretend everything went fine so the bot
 * does not retry, but never send anything.
 */
if (!empty($payload['companyWebsite'])) {
    log_event('spam', ['reason' => 'honeypot', 'type' => clean_text($payload['type'] ?? '', 20)]);
    json_response(200, ['ok' => true, 'reference' => reference_code(), 'message' => 'Request received.']);
}

$type = clean_text($payload['type'] ?? '', 24);
$allowedTypes = ['quote', 'contact', 'service', 'catalog'];

if (!in_array($type, $allowedTypes, true)) {
    json_response(422, ['ok' => false, 'error' => 'Unknown request type.']);
}

if (!throttle_allows(client_ip(), $config['throttle'] ?? [])) {
    json_response(429, [
        'ok' => false,
        'error' => 'Too many requests from this connection. Please wait a few minutes or call us directly.',
    ]);
}

$fields = [
    'name' => clean_text($payload['fullName'] ?? $payload['name'] ?? '', 120),
    'email' => clean_text($payload['email'] ?? '', 190),
    'phone' => clean_text($payload['phone'] ?? '', 40),
    'orderType' => clean_text($payload['orderType'] ?? '', 100),
    'productLine' => clean_text($payload['productLine'] ?? '', 120),
    'quantity' => clean_text($payload['quantity'] ?? '', 80),
    'location' => clean_text($payload['location'] ?? '', 140),
    'shortlist' => clean_text($payload['shortlist'] ?? '', 700),
    'source' => clean_text($payload['source'] ?? '', 190),
    'notes' => clean_multiline($payload['notes'] ?? $payload['message'] ?? '', 4000),
];

$errors = [];

if (!is_valid_email($fields['email'])) {
    $errors['email'] = 'A valid email address is required.';
}

if ($type !== 'catalog') {
    if ($fields['name'] === '') {
        $errors['name'] = 'Name is required.';
    }
    if (($fields['phone'] === '' || strlen(preg_replace('/\D/', '', $fields['phone']) ?? '') < 8)
        && $type !== 'contact') {
        $errors['phone'] = 'A valid phone number is required.';
    }
    if ($type === 'quote' && $fields['location'] === '') {
        $errors['location'] = 'Delivery city or district is required.';
    }
}

if ($type === 'contact' && $fields['notes'] === '') {
    $errors['notes'] = 'Please include a short message.';
}

if ($errors !== []) {
    json_response(422, [
        'ok' => false,
        'error' => 'Please correct the highlighted fields and try again.',
        'fields' => $errors,
    ]);
}

$labels = [
    'quote' => 'Quote Request',
    'contact' => 'Contact Enquiry',
    'service' => 'Service Request',
    'catalog' => 'Wholesale Catalog Request',
];

$typeLabel = $labels[$type];
$reference = reference_code();

$rows = [
    'Reference' => $reference,
    'Name / Firm' => $fields['name'],
    'Email' => $fields['email'],
    'Phone / WhatsApp' => $fields['phone'],
    'Order Category' => $fields['orderType'],
    'Product Line' => $fields['productLine'],
    'Quantity' => $fields['quantity'],
    'Delivery Location' => $fields['location'],
    'Shortlisted Models' => $fields['shortlist'],
    'Submitted From' => $fields['source'],
];

$rows = array_filter(
    $rows,
    static fn (string $value): bool => $value !== ''
);

$subject = build_subject($type, $fields, $typeLabel);

$html = build_enquiry_html($typeLabel, $rows, $fields['notes'], $config);
$text = build_enquiry_text($typeLabel, $rows, $fields['notes'], $config);

$driver = strtolower((string) ($config['driver'] ?? 'smtp'));

try {
    if ($driver === 'log') {
        log_mail(implode(', ', $config['to'] ?? []), $subject, $html, $text);
    } else {
        send_message($config, [
            'to' => array_values((array) ($config['to'] ?? [])),
            'reply_to' => $fields['email'],
            'reply_to_name' => $fields['name'],
            'subject' => $subject,
            'html' => $html,
            'text' => $text,
        ]);
    }

    if (!empty($config['send_visitor_acknowledgement']) && $fields['email'] !== '') {
        $ackHtml = build_ack_html($reference, $typeLabel, $fields['name'], $config);
        $ackText = build_ack_text($reference, $typeLabel, $fields['name'], $config);
        $ackSubject = "We received your {$typeLabel} · {$reference}";

        try {
            if ($driver === 'log') {
                log_mail($fields['email'], $ackSubject, $ackHtml, $ackText);
            } else {
                send_message($config, [
                    'to' => [$fields['email']],
                    'reply_to' => (string) ($config['from_email'] ?? ''),
                    'reply_to_name' => (string) ($config['from_name'] ?? ''),
                    'subject' => $ackSubject,
                    'html' => $ackHtml,
                    'text' => $ackText,
                ]);
            }
        } catch (Throwable $ackError) {
            // The team copy is what matters; log auto-reply failures quietly.
            log_event('warning', ['reason' => 'acknowledgement_failed', 'reference' => $reference]);
        }
    }
} catch (Throwable $error) {
    log_event('error', [
        'reason' => 'send_failed',
        'reference' => $reference,
        'message' => $error->getMessage(),
    ]);

    json_response(502, [
        'ok' => false,
        'error' => 'We could not send your request right now. Please call or WhatsApp us, or try again shortly.',
    ]);
}

json_response(200, [
    'ok' => true,
    'reference' => $reference,
    'message' => 'Your request has been sent to our sales desk.',
]);

/**
 * @param array<string, string> $fields
 */
function build_subject(string $type, array $fields, string $typeLabel): string
{
    $name = $fields['name'] !== '' ? $fields['name'] : $fields['email'];

    return match ($type) {
        'quote' => sprintf(
            'New Quote Request · %s · %s (%s)',
            $name,
            $fields['orderType'] !== '' ? $fields['orderType'] : 'General',
            $fields['quantity'] !== '' ? $fields['quantity'] : 'Qty not specified'
        ),
        'catalog' => sprintf('Wholesale Catalog Request · %s', $fields['email']),
        'service' => sprintf('Service Request · %s', $name),
        default => sprintf('Website Enquiry · %s', $name),
    };
}

/**
 * @param array<string, string> $rows
 * @param array<string, mixed> $config
 */
function build_enquiry_html(string $typeLabel, array $rows, string $notes, array $config): string
{
    $tableRows = '';
    foreach ($rows as $label => $value) {
        $tableRows .= '<tr>'
            . '<td style="padding:8px 14px;border-bottom:1px solid #ecebf5;font-size:12px;color:#6b7280;width:150px;vertical-align:top;">'
            . esc($label)
            . '</td>'
            . '<td style="padding:8px 14px;border-bottom:1px solid #ecebf5;font-size:14px;color:#0e1220;font-weight:600;">'
            . esc($value)
            . '</td>'
            . '</tr>';
    }

    $notesBlock = '';
    if ($notes !== '') {
        $notesBlock = '<div style="margin-top:18px;">'
            . '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#6b7280;margin-bottom:6px;">Notes / Requirements</div>'
            . '<div style="white-space:pre-wrap;background:#f6f7fb;border:1px solid #ecebf5;border-radius:12px;padding:14px 16px;font-size:14px;line-height:1.6;color:#0e1220;">'
            . esc($notes)
            . '</div>'
            . '</div>';
    }

    $when = date('d M Y, h:i A') . ' IST';

    return <<<HTML
<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px 12px;background:#f6f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #ecebf5;">
    <tr>
      <td style="background:linear-gradient(120deg,#4f46e5 0%,#8b5cf6 60%,#ff5a5f 100%);padding:26px 28px;color:#ffffff;">
        <div style="font-size:11px;letter-spacing:.16em;text-transform:uppercase;opacity:.85;">Palappallil Agencies · Website</div>
        <div style="font-size:23px;font-weight:800;margin-top:6px;">{$typeLabel}</div>
        <div style="font-size:12px;opacity:.85;margin-top:6px;">{$when}</div>
      </td>
    </tr>
    <tr>
      <td style="padding:22px 28px 8px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          {$tableRows}
        </table>
        {$notesBlock}
      </td>
    </tr>
    <tr>
      <td style="padding:18px 28px 26px;">
        <a href="mailto:{$config['from_email']}" style="display:inline-block;background:#4f46e5;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:11px 20px;border-radius:999px;">Reply from the sales desk</a>
        <div style="margin-top:16px;font-size:11px;color:#8a90a0;line-height:1.6;">
          Sent from the Palappallil Agencies website contact form. Reply to this email to reach the customer directly.
        </div>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;
}

/**
 * @param array<string, string> $rows
 * @param array<string, mixed> $config
 */
function build_enquiry_text(string $typeLabel, array $rows, string $notes, array $config): string
{
    $lines = [
        'Palappallil Agencies · Website',
        $typeLabel,
        date('d M Y, h:i A') . ' IST',
        str_repeat('-', 44),
    ];

    foreach ($rows as $label => $value) {
        $lines[] = $label . ': ' . $value;
    }

    if ($notes !== '') {
        $lines[] = '';
        $lines[] = 'Notes / Requirements:';
        $lines[] = $notes;
    }

    $lines[] = '';
    $lines[] = 'Reply to this email to reach the customer directly.';

    return implode(PHP_EOL, $lines);
}

/**
 * @param array<string, mixed> $config
 */
function build_ack_html(string $reference, string $typeLabel, string $name, array $config): string
{
    $greeting = $name !== '' ? 'Hi ' . esc($name) . ',' : 'Hello,';

    return <<<HTML
<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px 12px;background:#f6f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #ecebf5;">
    <tr>
      <td style="background:linear-gradient(120deg,#0b1020 0%,#2a1a6b 70%,#4f46e5 100%);padding:26px 28px;color:#ffffff;">
        <div style="font-size:11px;letter-spacing:.16em;text-transform:uppercase;opacity:.8;">Palappallil Agencies</div>
        <div style="font-size:22px;font-weight:800;margin-top:6px;">We received your {$typeLabel}</div>
        <div style="font-size:13px;opacity:.85;margin-top:6px;">Reference: {$reference}</div>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 28px;font-size:14px;line-height:1.7;color:#0e1220;">
        <p style="margin:0 0 12px;">{$greeting}</p>
        <p style="margin:0 0 12px;color:#4b5563;">
          Thank you for contacting Palappallil Agencies. Our Karunagappally sales desk has your enquiry and will reply with pricing, finish options and dispatch timelines within one business day.
        </p>
        <p style="margin:0 0 4px;color:#4b5563;">Please quote <strong>{$reference}</strong> in any follow-up.</p>
        <p style="margin:18px 0 0;color:#4b5563;">
          Need a faster response? Call <a href="tel:+919847002018" style="color:#4f46e5;font-weight:700;text-decoration:none;">+91 98470 02018</a>
          or WhatsApp us during business hours (Mon–Sat, 09:30–19:30 IST).
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:0 28px 24px;font-size:11px;color:#8a90a0;line-height:1.6;">
        This is an automated confirmation from the Palappallil Agencies website. If you did not submit this request, you can ignore this email.
      </td>
    </tr>
  </table>
</body>
</html>
HTML;
}

/**
 * @param array<string, mixed> $config
 */
function build_ack_text(string $reference, string $typeLabel, string $name, array $config): string
{
    $greeting = $name !== '' ? 'Hi ' . $name . ',' : 'Hello,';

    return implode(PHP_EOL, [
        $greeting,
        '',
        'Thank you for contacting Palappallil Agencies.',
        'We have received your ' . $typeLabel . ' (reference ' . $reference . ').',
        'Our Karunagappally sales desk will reply within one business day with pricing, finish options and dispatch timelines.',
        '',
        'Need a faster response? Call +91 98470 02018 or WhatsApp us during business hours.',
        'Mon – Sat · 09:30 AM – 07:30 PM IST',
        '',
        'Palappallil Agencies · Main Road, Karunagappally, Kollam, Kerala 690518',
    ]);
}

/**
 * Send one message through the configured SMTP mailbox.
 *
 * @param array<string, mixed> $config
 * @param array{to: array<int, string>, reply_to?: string, reply_to_name?: string, subject: string, html: string, text: string} $message
 */
function send_message(array $config, array $message): void
{
    $smtp = $config['smtp'] ?? [];

    $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = (string) ($smtp['host'] ?? '');
    $mail->Port = (int) ($smtp['port'] ?? 465);
    $mail->Timeout = (int) ($smtp['timeout'] ?? 20);
    $mail->SMTPAuth = !empty($smtp['username']);
    $mail->SMTPAutoTLS = false;

    if ($mail->SMTPAuth) {
        $mail->Username = (string) $smtp['username'];
        $mail->Password = (string) ($smtp['password'] ?? '');
    }

    $encryption = strtolower((string) ($smtp['encryption'] ?? ''));
    if ($encryption === 'ssl') {
        $mail->SMTPSecure = \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
    } elseif ($encryption === 'tls') {
        $mail->SMTPSecure = \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
    }

    $mail->CharSet = 'UTF-8';
    $mail->Encoding = 'base64';
    $mail->setFrom((string) $config['from_email'], (string) $config['from_name']);

    foreach ($message['to'] as $recipient) {
        if (is_valid_email($recipient)) {
            $mail->addAddress($recipient);
        }
    }

    if (!empty($message['reply_to']) && is_valid_email((string) $message['reply_to'])) {
        $mail->addReplyTo((string) $message['reply_to'], (string) ($message['reply_to_name'] ?? ''));
    }

    $mail->Subject = $message['subject'];
    $mail->isHTML(true);
    $mail->Body = $message['html'];
    $mail->AltBody = $message['text'];

    $mail->send();
}
