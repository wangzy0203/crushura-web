<?php
declare(strict_types=1);

namespace Crushura;

const RECIPIENT = 'sales@crushura.com';
const SENDER = 'CRUSHURA Website <no-reply@crushura.com>';
const MESSAGES = [
    'success_message' => 'Inquiry sent. Our wear-parts team has received your request and will reply within 24–48 hours.',
    'validation_error' => 'Please enter a valid Email or a WhatsApp / Phone number so we can reply.',
    'fast_submit_retry' => 'Please wait a second and click Send again to confirm your request.',
    'rate_limit_error' => 'Too many submissions from this connection. Please wait a few minutes or contact sales@crushura.com or WhatsApp +86 175 0399 6333.',
    'fallback_error' => 'We could not submit the form right now. Please email sales@crushura.com or message us on WhatsApp at +86 175 0399 6333.',
];
const LOCALIZED = [
    'ru' => [
        'ok' => 'Ваш запрос принят. Инженерный отдел проверит список оборудования и деталей и ответит на указанный email.',
    ],
    'es' => [
        'ok' => 'Su solicitud de verificación ha sido recibida. Nuestro equipo revisará la lista de equipos y piezas y responderá por correo electrónico.',
    ],
];
const LIMITS = [
    'name' => 100, 'email' => 254, 'whatsapp' => 80, 'message' => 4000,
    'inferred_product' => 5000, 'page_url' => 2048, 'page_lang' => 10,
];
const WINDOW_MS = 300000;
const MAX_INQUIRIES = 5;

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
header("Content-Security-Policy: default-src 'none'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'");

function respond(int $status, string $key = 'fallback_error', array $extra = [], array $values = []): void
{
    $ok = $status === 200;
    $message = MESSAGES[$key];
    $lang = $values['page_lang'] ?? 'en';
    if (isset(LOCALIZED[$lang]) && $ok && !empty($values['email'])) {
        $message = LOCALIZED[$lang]['ok'];
    }
    $accept = strtolower($_SERVER['HTTP_ACCEPT'] ?? '');
    if ($status !== 405 && strpos($accept, 'text/html') !== false && strpos($accept, 'application/json') === false) {
        if ($ok) {
            header('Location: /thank-you.html', true, 303);
            exit;
        }
        http_response_code($status);
        header('Content-Type: text/html; charset=utf-8');
        echo '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
             '<title>Send Inquiry</title><link rel="stylesheet" href="/styles.css">',
             '<main class="wrap intro"><h1>Send Inquiry</h1><p>', $message, '</p>',
             '<div class="actions"><a class="link" href="mailto:sales@crushura.com">Email</a>',
             '<a class="link" href="https://wa.me/8617503996333">WhatsApp</a>',
             '<a class="link" href="/contact.html">Contact</a></div></main></html>';
        exit;
    }
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => $ok, 'message' => $message, 'error' => $ok ? null : $key] + $extra, JSON_UNESCAPED_UNICODE);
    exit;
}

function storage(): string
{
    $root = dirname(__DIR__);
    $deny = "<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n"
          . "<IfModule !mod_authz_core.c>\nOrder allow,deny\nDeny from all\n</IfModule>\n";
    foreach ([dirname($root), $root] as $base) {
        $dir = $base . '/.crushura-inquiries';
        if (@is_link($dir) || (!@is_dir($dir) && !@mkdir($dir, 0700) && !@is_dir($dir)) || !@is_writable($dir)) {
            continue;
        }
        // Never write private data to the fallback directory before protecting it.
        if ($base === $root) {
            $rules = $dir . '/.htaccess';
            if (@is_link($rules)) {
                continue;
            }
            if (@file_get_contents($rules) !== $deny &&
                (@file_put_contents($rules, $deny, LOCK_EX) !== strlen($deny) ||
                 @file_get_contents($rules) !== $deny)) {
                continue;
            }
        }
        return $dir;
    }
    throw new \RuntimeException('Storage unavailable');
}

function record(string $path, array $entry): void
{
    $line = json_encode($entry, JSON_THROW_ON_ERROR | JSON_INVALID_UTF8_SUBSTITUTE |
        JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n";
    if (@is_link($path) || @file_put_contents($path, $line, FILE_APPEND | LOCK_EX) !== strlen($line)) {
        throw new \RuntimeException('Log write failed');
    }
}

// Serialize the read, expiry, quota check and reservation across PHP workers.
// Only valid submissions reserve a slot. Never trust a client-supplied forwarding header.
function reserve(string $dir, string $ip, int $now): int
{
    $path = $dir . '/rate.json';
    $lock = @fopen($dir . '/rate.lock', 'c');
    if (!$lock || !flock($lock, LOCK_EX)) {
        throw new \RuntimeException('Lock unavailable');
    }
    try {
        $recent = is_file($path) ? json_decode(@file_get_contents($path), true, 4, JSON_THROW_ON_ERROR) : [];
        foreach ($recent as $key => $times) {
            $times = array_values(array_filter($times, static function ($time) use ($now) {
                return $time > $now - WINDOW_MS;
            }));
            if ($times) {
                $recent[$key] = $times;
            } else {
                unset($recent[$key]);
            }
        }
        $times = $recent[$ip] ?? [];
        if (count($times) >= MAX_INQUIRIES) {
            return max(1, (int) ceil((min($times) + WINDOW_MS - $now) / 1000));
        }
        $recent[$ip][] = $now;
        $json = json_encode($recent, JSON_THROW_ON_ERROR);
        if (@file_put_contents($path . '.tmp', $json, LOCK_EX) !== strlen($json) || !@rename($path . '.tmp', $path)) {
            throw new \RuntimeException('Quota write failed');
        }
        return 0;
    } finally {
        fclose($lock);
    }
}

function fields(array $data): array
{
    $values = [];
    foreach (LIMITS as $key => $max) {
        $raw = array_key_exists($key, $data) ? $data[$key] : '';
        if (!is_string($raw) || strlen($raw) > 4 * $max || !preg_match('//u', $raw) ||
            preg_match_all('/./us', str_replace("\r\n", "\n", $raw)) > $max ||
            ($key !== 'message' && preg_match('/[\p{Cc}\p{Zl}\p{Zp}]/u', $raw))) {
            respond(422, 'validation_error');
        }
        $values[$key] = trim($raw);
    }
    $email = $values['email'];
    $phone = $values['whatsapp'];
    if (($email === '' && $phone === '') ||
        ($email !== '' && (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\s"\\\\\[\]]/', $email))) ||
        ($phone !== '' && (!preg_match('~^\+?[0-9 ()./-]+$~D', $phone) || preg_match_all('/[0-9]/', $phone) < 6))) {
        respond(422, 'validation_error');
    }
    // Only the originating page belongs here, never its query string, fragment or credentials.
    $lang = in_array($values['page_lang'], ['en', 'ru', 'es'], true) ? $values['page_lang'] : 'en';
    $url = parse_url($values['page_url']);
    $path = $url['path'] ?? '';
    $values['page_url'] = 'https://crushura.com' . (
        ($url['scheme'] ?? '') === 'https' &&
        in_array($url['host'] ?? '', ['crushura.com', 'www.crushura.com'], true) &&
        in_array($path, ['/', '/contact.html', '/ru/contact/', '/es/contact/'], true)
            ? $path : ($lang === 'en' ? '/contact.html' : '/' . $lang . '/contact/')
    );
    $values['page_lang'] = $lang;
    $values['message'] = preg_replace('/\r\n?|\n/', "\r\n", $values['message']);
    return $values;
}

// Input was validated as UTF-8. Strip at most one incomplete code point at the cut.
function prefix(string $text, int $bytes): string
{
    $part = substr($text, 0, $bytes);
    while (!preg_match('//u', $part)) {
        $part = substr($part, 0, -1);
    }
    return $part;
}

function encodedSubject(string $product, string $contact): string
{
    // Bound only the subject summary. The full context stays in the message and log.
    $summary = $product === '' ? 'General' : prefix($product, 144);
    $text = '[CRUSHURA Inquiry] ' . $summary . ' — ' . $contact;
    $words = [];
    // Each RFC 2047 encoded-word must fit in 75 characters, without splitting a UTF-8 character.
    while ($text !== '') {
        $chunk = prefix($text, 45);
        $words[] = '=?UTF-8?B?' . base64_encode($chunk) . '?=';
        $text = substr($text, strlen($chunk));
    }
    return implode(' ', $words);
}

function notify(array $values, string $id, string $utc): bool
{
    $contact = $values['email'] !== '' ? $values['email'] : $values['whatsapp'];
    $subject = encodedSubject($values['inferred_product'], $contact);
    $body = implode("\r\n", [
        'Note: Reply directly to Buyer Email or WhatsApp below (do not reply to no-reply@crushura.com).',
        '',
        'Buyer Email: ' . ($values['email'] !== '' ? $values['email'] : '(not provided)'),
        'WhatsApp / Phone: ' . ($values['whatsapp'] !== '' ? $values['whatsapp'] : '(not provided)'),
        'Buyer Name: ' . ($values['name'] !== '' ? $values['name'] : '(not provided)'),
        'Language / Page URL: ' . $values['page_lang'] . ' | ' . $values['page_url'],
        'Product / Model (Page Context): ' . ($values['inferred_product'] !== '' ? $values['inferred_product'] : 'General (verify with buyer)'),
        'Inquiry ID: ' . $id,
        'Submitted (UTC): ' . $utc,
        '',
        'Message:',
        $values['message'] !== '' ? $values['message'] : '(empty)',
    ]);
    $headers = [
        'From' => SENDER,
        'Reply-To' => SENDER,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ];
    try {
        return @mail(RECIPIENT, $subject, chunk_split(base64_encode($body)), $headers);
    } catch (\Throwable $error) {
        return false;
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405);
}
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'none') === 'cross-site' ||
    (isset($_SERVER['HTTP_ORIGIN']) && !in_array($_SERVER['HTTP_ORIGIN'], ['https://crushura.com', 'https://www.crushura.com'], true))) {
    respond(403);
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 131072 || !empty($_FILES)) {
    respond(413);
}
$type = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
if ($type === 'application/json') {
    $data = json_decode((string) file_get_contents('php://input', false, null, 0, 131073), true, 3);
} elseif (in_array($type, ['application/x-www-form-urlencoded', 'multipart/form-data'], true)) {
    $data = $_POST;
} elseif ($type === '' && empty($_SERVER['CONTENT_LENGTH'])) {
    respond(422, 'validation_error');
} else {
    respond(415);
}
if (!is_array($data) || !$data) {
    respond(422, 'validation_error');
}

$now = (int) floor(microtime(true) * 1000);
$loaded = $data['form_loaded_at'] ?? null;
$elapsed = (is_int($loaded) || is_string($loaded)) && preg_match('/^[1-9][0-9]{12}$/D', (string) $loaded)
    ? $now - (int) $loaded : null;
$honeypot = ($data['website'] ?? '') !== '';
if (!$honeypot) {
    $values = fields($data);
}
try {
    umask(0077);
    $dir = storage();
    $id = bin2hex(random_bytes(12));
    $utc = gmdate('Y-m-d\TH:i:s\Z', intdiv($now, 1000));
    $ip = hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''));
    $meta = ['inquiry_id' => $id, 'submitted_utc' => $utc, 'ip_hash' => $ip, 'elapsed_ms' => $elapsed];
    $quarantine = $dir . '/quarantine.jsonl';
    if ($honeypot) {
        record($quarantine, $meta + ['flag' => 'honeypot', 'data' => $data]);
        respond(200, 'success_message');
    }
    if ($elapsed === null || $elapsed < 2000) {
        record($quarantine, $meta + ['flag' => 'fast_submit', 'data' => $data]);
        respond(422, 'fast_submit_retry', $elapsed === null || $elapsed < 0 ? ['server_ms' => $now] : []);
    }
    $retry = reserve($dir, $ip, $now);
    if ($retry > 0) {
        record($quarantine, $meta + ['flag' => 'rate_limit', 'retry_after' => $retry, 'data' => $data]);
        header('Retry-After: ' . $retry);
        respond(429, 'rate_limit_error');
    }

    $log = $dir . '/inquiries.jsonl';
    record($log, $meta + ['data' => $values, 'mail_accepted' => null]);
    $accepted = notify($values, $id, $utc);
    record($log, ['inquiry_id' => $id, 'mail_accepted' => $accepted]);
    respond($accepted ? 200 : 503, $accepted ? 'success_message' : 'fallback_error', [], $values);
} catch (\Throwable $error) {
    respond(503);
}
