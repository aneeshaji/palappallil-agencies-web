<?php

declare(strict_types=1);

/**
 * Shared bootstrap for the Palappallil Agencies mail API.
 * Nothing in this file is meant to be served directly.
 */

date_default_timezone_set('Asia/Kolkata');

define('PA_API_ROOT', __DIR__);

/**
 * Load the autoloader only when a request actually needs it so a missing
 * composer install produces a clean JSON error instead of a fatal.
 */
function require_autoloader(): void
{
    $autoload = PA_API_ROOT . '/vendor/autoload.php';
    if (!is_file($autoload)) {
        json_response(500, [
            'ok' => false,
            'error' => 'Mail component is not installed on the server. Run "composer install" inside /api.',
        ]);
    }
    require_once $autoload;
}

/**
 * @return array<string, mixed>
 */
function app_config(): array
{
    static $config = null;

    if ($config !== null) {
        return $config;
    }

    $configFile = PA_API_ROOT . '/config.php';
    if (!is_file($configFile)) {
        json_response(500, [
            'ok' => false,
            'error' => 'Mail service is not configured. Copy api/config.example.php to api/config.php.',
        ]);
    }

    /** @var array<string, mixed> $loaded */
    $loaded = require $configFile;
    $config = $loaded;

    return $config;
}

/**
 * Send a JSON response and stop.
 */
function json_response(int $status, array $payload): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Allow only configured cross-origin sites (split front-end/API hosting).
 */
function handle_cors(): void
{
    $config = app_config();
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = $config['allowed_origins'] ?? [];

    if ($origin !== '' && in_array($origin, $allowed, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Methods: POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type');
        header('Access-Control-Max-Age: 86400');
    }
}

/**
 * Trim, strip control characters and cap the length of a user value.
 */
function clean_text(mixed $value, int $maxLength): string
{
    if (!is_scalar($value)) {
        return '';
    }

    $text = (string) $value;
    $text = str_replace(["\r", "\n", "\t", "\0"], ' ', $text);
    $text = preg_replace('/[\x00-\x1F\x7F]/u', ' ', $text) ?? '';
    $text = trim(preg_replace('/\s+/u', ' ', $text) ?? '');
    $text = mb_substr($text, 0, $maxLength);

    return $text;
}

/**
 * Keep line breaks for the "notes" field only.
 */
function clean_multiline(mixed $value, int $maxLength): string
{
    if (!is_scalar($value)) {
        return '';
    }

    $text = (string) $value;
    $text = str_replace(["\r\n", "\r", "\0"], "\n", $text);
    $text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $text) ?? '';
    $text = trim($text);
    $text = mb_substr($text, 0, $maxLength);

    return $text;
}

function is_valid_email(string $email): bool
{
    return $email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

/**
 * HTML-escape a value for the notification emails.
 */
function esc(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function client_ip(): string
{
    // REMOTE_ADDR is the only value a client cannot spoof. If the site sits
    // behind Cloudflare and you need the real visitor IP, add its header here.
    return (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
}

/**
 * File based per-IP throttle. Returns false when the visitor must wait.
 *
 * @param array{max?: int, window?: int} $settings
 */
function throttle_allows(string $ip, array $settings): bool
{
    $max = max(1, (int) ($settings['max'] ?? 5));
    $window = max(60, (int) ($settings['window'] ?? 600));
    $now = time();

    $file = sys_get_temp_dir() . '/pa_mail_' . hash('sha256', PA_API_ROOT . '|' . $ip) . '.json';
    $hits = [];

    if (is_file($file)) {
        $stored = json_decode((string) @file_get_contents($file), true);
        if (is_array($stored)) {
            $hits = array_values(array_filter(
                $stored,
                static fn ($time): bool => is_int($time) && $time > ($now - $window)
            ));
        }
    }

    if (count($hits) >= $max) {
        return false;
    }

    $hits[] = $now;
    @file_put_contents($file, json_encode($hits), LOCK_EX);

    return true;
}

function reference_code(): string
{
    return 'PA-' . date('Y') . '-' . random_int(1000, 9999);
}

/**
 * Append a JSON line to the API log. Never exposed over HTTP.
 */
function log_event(string $level, array $context): void
{
    $dir = PA_API_ROOT . '/logs';
    if (!is_dir($dir) && !@mkdir($dir, 0775, true) && !is_dir($dir)) {
        return;
    }

    $entry = [
        'time' => date('c'),
        'level' => $level,
        'ip' => client_ip(),
        'context' => $context,
    ];

    @file_put_contents(
        $dir . '/mail.log',
        json_encode($entry, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . PHP_EOL,
        FILE_APPEND | LOCK_EX
    );
}

/**
 * Persist the rendered email when the API runs in "log" mode.
 */
function log_mail(string $to, string $subject, string $html, string $text): void
{
    $dir = PA_API_ROOT . '/logs';
    if (!is_dir($dir) && !@mkdir($dir, 0775, true) && !is_dir($dir)) {
        json_response(500, ['ok' => false, 'error' => 'Log directory is not writable.']);
    }

    $blocks = [
        'Time: ' . date('c'),
        'To: ' . $to,
        'Subject: ' . $subject,
        '--- TEXT ---',
        $text,
        '--- HTML ---',
        $html,
        '',
    ];

    @file_put_contents(
        $dir . '/mail.log',
        implode(PHP_EOL, $blocks) . PHP_EOL,
        FILE_APPEND | LOCK_EX
    );
}
