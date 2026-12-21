<?php
declare(strict_types=1);

namespace Crushura;

const RECIPIENT = 'sales@crushura.com';
const SUCCESS = 'Your fit-check inquiry has been received. Our team will review your equipment and part list and reply by email.';
const FAILURE = 'Unable to submit online right now. Your filled details are kept below—copy and send them directly via email or WhatsApp.';
const FIELDS = [
    'name' => ['Your Name', 100],
    'organization' => ['Company Name', 180],
    'email' => ['Work Email', 254],
    'tel' => ['WhatsApp / Phone', 80],
    'destination' => ['Country / Destination Port', 180],
    'line' => ['Production Line', 160],
    'model' => ['Equipment Model or Series', 1800],
    'codes' => ['Part Name or Catalog Code', 4000],
    'quantity' => ['Quantity', 60],
    'duty' => ['Material Preference / Operating Condition', 2000],
];

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
header("Content-Security-Policy: default-src 'none'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'");

function respond(int $status, string $details = ''): void
{
    $ok = $status === 200;
    $message = $ok ? SUCCESS : FAILURE;
    $accept = strtolower($_SERVER['HTTP_ACCEPT'] ?? '');
    if ($status !== 405 && strpos($accept, 'text/html') !== false && strpos($accept, 'application/json') === false) {
        if ($ok) {
            header('Location: /thank-you.html', true, 303);
            exit;
        }
        http_response_code($status);
        header('Content-Type: text/html; charset=utf-8');
        echo '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
             '<title>Submit Fit-Check Inquiry · Crushura</title><link rel="stylesheet" href="/styles.css">',
             '<main class="wrap intro"><h1>Submit Fit-Check Inquiry</h1><p>', FAILURE, '</p>',
             '<textarea id="details" readonly rows="12" aria-label="Submit Fit-Check Inquiry">',
             htmlspecialchars($details, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'), '</textarea>',
             '<div class="actions"><a class="link" href="mailto:sales@crushura.com">Email</a>',
             '<a class="link" href="https://wa.me/8617503996333">WhatsApp</a>',
             '<a class="link" href="/contact.html">Contact</a></div></main></html>';
        exit;
    }
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405);
}
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'none') === 'cross-site' ||
    (isset($_SERVER['HTTP_ORIGIN']) && $_SERVER['HTTP_ORIGIN'] !== 'https://crushura.com')) {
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
} else {
    respond(415);
}
if (!is_array($data) || (array_key_exists('website', $data) && $data['website'] !== '')) {
    respond(422);
}

$fields = [];
$lines = [];
$bad = false;
foreach (FIELDS as $key => [$label, $max]) {
    $raw = $data[$key] ?? '';
    if (!is_string($raw) || strlen($raw) > 4 * $max || !preg_match('//u', $raw)) {
        $bad = true;
        continue;
    }
    $value = trim((string) preg_replace('/[\p{Cc}\p{Z}\s]+/u', ' ', $raw));
    if (preg_match_all('/./us', $value) > $max) {
        $bad = true;
    }
    if ($key === 'email' && (!filter_var($value, FILTER_VALIDATE_EMAIL) ||
         preg_match('/[\p{Cc}\p{Z}\s]/u', $raw) || strlen($value) > 254)) {
        $bad = true;
    }
    $fields[$key] = $value;
    if ($value !== '') {
        $lines[] = $label . ': ' . $value;
    }
}
$body = implode("\r\n", $lines);
foreach (['name', 'email', 'model', 'codes'] as $key) {
    if (($fields[$key] ?? '') === '') {
        $bad = true;
    }
}
if ($bad) {
    respond(422, $body);
}

$subject = ($fields['name'] === '[Release Verification Test]' ? '[Release Verification Test] ' : '') . 'Crushura | Submit Fit-Check Inquiry';
$headers = [
    'From' => 'Crushura <' . RECIPIENT . '>',
    'Reply-To' => $fields['email'],
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];
try {
    $accepted = @mail(RECIPIENT, $subject, chunk_split(base64_encode($body)), $headers);
} catch (\Throwable $error) {
    $accepted = false;
}
respond($accepted ? 200 : 503, $body);
