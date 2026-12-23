<?php
/**
 * Demo request form handler for the 911 Command Center page.
 *
 * The page sends the form here as JSON. This script checks the details and
 * emails them through mail.avyukta.in with the same settings as Avyukta's
 * PHPMailer code: port 25, no login, no encryption, sent from
 * leads@avyukta.in. It talks to the mail server directly, so it needs no
 * other files and works from the /commandcenter/ folder on its own.
 *
 * After `npm run build` this file is at dist/api/demo.php, and on the live
 * site at https://www.avyukta.in/commandcenter/api/demo.php.
 */

declare(strict_types=1);

// Settings
const LEAD_TO = 'pankaj.t@avyukta.in';      // receives every demo request
const MAIL_FROM = 'leads@avyukta.in';
const MAIL_FROM_NAME = 'AvyuktaLEADS';
const SMTP_HOST = 'mail.avyukta.in';
const SMTP_PORT = 25;
const SMTP_TIMEOUT = 60;                     // seconds
const MAX_BODY_BYTES = 24576;
const LIMIT_PER_IP = 5;                      // requests per visitor per hour
const LIMIT_TOTAL = 200;                     // requests from everyone per day
const LOGO_FILE = __DIR__ . '/avyukta-email-logo.png'; // shown at the top of the email
const LOGO_CID = 'avyukta-logo@avyukta.in';

// Same fields and limits as src/data/demoRequest.js
const FIELDS = [
    'name' => ['Full name', 100],
    'company' => ['Organization', 160],
    'email' => ['Email address', 254],
    'phone' => ['Phone number', 32],
    'message' => ['Message', 2000],
];

function respond(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function char_count(string $value): int
{
    return (int) preg_match_all('/./su', $value);
}

/** Returns ['details' => [...]] or ['field' => name, 'error' => message]. */
function validate(array $input): array
{
    $details = [];
    foreach (FIELDS as $name => [$label, $max]) {
        $value = is_string($input[$name] ?? null) ? trim($input[$name]) : '';
        if ($value === '' || !preg_match('//u', $value) || char_count($value) > $max || strpos($value, "\0") !== false) {
            return ['field' => $name, 'error' => sprintf('Enter a %s of up to %d characters.', strtolower($label), $max)];
        }
        if ($name !== 'message' && preg_match('/[\r\n]/', $value)) {
            return ['field' => $name, 'error' => sprintf('Enter %s on one line.', strtolower($label))];
        }
        $details[$name] = $value;
    }

    $atom = "[A-Za-z0-9!#$%&'*+\\/=?^_`{|}~-]+";
    $emailPattern = "/^$atom(?:\\.$atom)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\\.)+[A-Za-z]{2,63}$/D";
    if (!preg_match($emailPattern, $details['email'])) {
        return ['field' => 'email', 'error' => 'Enter a valid email address.'];
    }

    $digits = preg_replace('/\D/', '', $details['phone']);
    if (!preg_match('/^\+?[0-9 ().-]+$/D', $details['phone']) || !preg_match('/^[0-9]{7,15}$/D', $digits) || preg_match('/^(\d)\1+$/D', $digits)) {
        return ['field' => 'phone', 'error' => 'Enter a valid phone number, including your area or country code.'];
    }
    return ['details' => $details];
}

/** Allows LIMIT_PER_IP requests per visitor per hour and LIMIT_TOTAL per day. */
function within_rate_limit(string $ip): bool
{
    $file = rtrim(sys_get_temp_dir(), '/\\') . DIRECTORY_SEPARATOR . 'avyukta-commandcenter-demo-limit.json';
    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        error_log('911 demo form: rate limit file is not writable');
        return true;
    }
    try {
        flock($handle, LOCK_EX);
        $data = json_decode(stream_get_contents($handle) ?: '{}', true);
        $data = is_array($data) ? $data : [];
        $now = time();
        $recent = static fn ($times, int $seconds): array => array_values(array_filter(
            is_array($times) ? $times : [],
            static fn ($time) => is_int($time) && $time > $now - $seconds
        ));

        $key = hash('sha256', $ip);
        $all = $recent($data['all'] ?? [], 86400);
        $visitors = [];
        foreach (($data['ip'] ?? []) as $visitor => $times) {
            $kept = $recent($times, 3600);
            if ($kept) {
                $visitors[$visitor] = $kept;
            }
        }
        if (count($visitors[$key] ?? []) >= LIMIT_PER_IP || count($all) >= LIMIT_TOTAL) {
            return false;
        }

        $visitors[$key][] = $now;
        $all[] = $now;
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, json_encode(['all' => $all, 'ip' => $visitors]));
        fflush($handle);
        return true;
    } finally {
        flock($handle, LOCK_UN);
        fclose($handle);
    }
}

/**
 * Header text as RFC 2047 encoded words unless it is plain ASCII. Names keep
 * only letters, digits and spaces unencoded, because commas, brackets and
 * similar characters have a meaning in address headers.
 */
function header_text(string $text, bool $isName = false): string
{
    $plain = $isName ? '/^[A-Za-z0-9 ]+$/D' : '/^[\x20-\x7E]+$/D';
    if (preg_match($plain, $text) && strpos($text, '=?') === false) {
        return $text;
    }
    $words = [];
    $chunk = '';
    foreach (preg_split('//u', $text, -1, PREG_SPLIT_NO_EMPTY) as $char) {
        if (strlen($chunk . $char) > 45) {
            $words[] = $chunk;
            $chunk = '';
        }
        $chunk .= $char;
    }
    if ($chunk !== '') {
        $words[] = $chunk;
    }
    return implode("\r\n ", array_map(static fn ($word) => '=?UTF-8?B?' . base64_encode($word) . '?=', $words));
}

function html_text(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function base64_lines(string $content): string
{
    return rtrim(chunk_split(base64_encode($content), 76, "\r\n"));
}

/** The email as the team sees it. Keep in step with emailHtml in api/demo.js. */
function email_html(array $details, string $received, string $page, bool $withLogo): string
{
    $cell = 'padding:10px 0;border-bottom:1px solid #eceff3;vertical-align:top;';
    $row = static fn (string $label, string $value): string => '<tr>'
        . '<td style="' . $cell . 'width:140px;color:#6b7280;font-size:14px">' . html_text($label) . '</td>'
        . '<td style="' . $cell . 'color:#111827;font-size:15px;word-break:break-word">' . $value . '</td></tr>';
    $link = static fn (string $href, string $text): string => '<a href="' . html_text($href) . '" style="color:#b84d06;text-decoration:underline">' . html_text($text) . '</a>';

    $logo = $withLogo
        ? '<img src="cid:' . LOGO_CID . '" width="240" height="59" alt="Avyukta Intellicall" style="display:block;border:0;width:240px;height:auto">'
        : '<span style="font-size:22px;font-weight:bold;color:#111827">Avyukta Intellicall</span>';
    $pageLine = $page === '' ? '' : '<br>Page: ' . $link($page, $page);

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        . '<title>' . html_text('911 Command Center demo request: ' . $details['name']) . '</title></head>'
        . '<body style="margin:0;padding:0;background:#f3f4f6">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6"><tr><td align="center" style="padding:24px 12px">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;font-family:Arial,Helvetica,sans-serif">'
        . '<tr><td style="padding:24px 28px;border-bottom:3px solid #b84d06">' . $logo . '</td></tr>'
        . '<tr><td style="padding:24px 28px 8px">'
        . '<h1 style="margin:0 0 6px;font-size:20px;line-height:1.3;color:#111827">New demo request</h1>'
        . '<p style="margin:0;font-size:14px;line-height:1.5;color:#4b5563">Sent from the demo form on the 911 Command Center page.</p>'
        . '</td></tr>'
        . '<tr><td style="padding:8px 28px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">'
        . $row('Full name', html_text($details['name']))
        . $row('Organization', html_text($details['company']))
        . $row('Email address', $link('mailto:' . $details['email'], $details['email']))
        . $row('Phone number', $link('tel:' . preg_replace('/[^0-9+]/', '', $details['phone']), $details['phone']))
        . '</table></td></tr>'
        . '<tr><td style="padding:20px 28px 0">'
        . '<p style="margin:0 0 8px;font-size:14px;color:#6b7280">Message</p>'
        . '<div style="padding:14px 16px;background:#fff5ee;border:1px solid #fbcdac;border-radius:8px;font-size:15px;line-height:1.6;color:#111827">' . nl2br(html_text($details['message']), false) . '</div>'
        . '</td></tr>'
        . '<tr><td style="padding:20px 28px 24px;font-size:13px;line-height:1.6;color:#6b7280">'
        . 'Reply to this email to answer ' . html_text($details['name']) . ' directly.<br>'
        . 'Received: ' . html_text($received) . $pageLine
        . '</td></tr>'
        . '</table></td></tr></table></body></html>';
}

function build_message(array $details): string
{
    date_default_timezone_set('Asia/Kolkata');
    $received = date('j M Y, g:i a') . ' IST';
    $referer = (string) ($_SERVER['HTTP_REFERER'] ?? '');
    $page = preg_match('#^https?://[^\s]{1,300}$#D', $referer) ? $referer : '';
    $lines = [
        'New demo request from the 911 Command Center page.',
        '',
        'Full name: ' . $details['name'],
        'Organization: ' . $details['company'],
        'Email address: ' . $details['email'],
        'Phone number: ' . $details['phone'],
        '',
        'Message:',
        $details['message'],
        '',
        'Reply to this email to answer ' . $details['name'] . ' directly.',
        'Received: ' . $received,
    ];
    if ($page !== '') {
        $lines[] = 'Page: ' . $page;
    }
    $text = preg_replace('/\r\n?|\n/', "\r\n", implode("\n", $lines));

    $logo = is_readable(LOGO_FILE) ? file_get_contents(LOGO_FILE) : false;
    if ($logo === false) {
        error_log('911 demo form: email logo not found at ' . LOGO_FILE . ', sending without it');
    }
    $html = email_html($details, $received, $page, $logo !== false);

    // Plain text and HTML versions of the same email; the logo travels inside
    // the message, so it shows without loading remote images.
    $alt = 'alt-' . bin2hex(random_bytes(12));
    $alternative = "--$alt\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . base64_lines($text) . "\r\n"
        . "--$alt\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . base64_lines($html) . "\r\n"
        . "--$alt--";
    if ($logo === false) {
        $contentType = "multipart/alternative; boundary=\"$alt\"";
        $body = $alternative;
    } else {
        $related = 'rel-' . bin2hex(random_bytes(12));
        $contentType = "multipart/related; type=\"multipart/alternative\"; boundary=\"$related\"";
        $body = "--$related\r\n"
            . "Content-Type: multipart/alternative; boundary=\"$alt\"\r\n\r\n" . $alternative . "\r\n"
            . "--$related\r\n"
            . "Content-Type: image/png; name=\"avyukta-logo.png\"\r\nContent-Transfer-Encoding: base64\r\n"
            . 'Content-ID: <' . LOGO_CID . ">\r\nContent-Disposition: inline; filename=\"avyukta-logo.png\"\r\n\r\n"
            . base64_lines($logo) . "\r\n"
            . "--$related--";
    }

    $headers = [
        'Date: ' . date('r'),
        'From: ' . header_text(MAIL_FROM_NAME, true) . ' <' . MAIL_FROM . '>',
        'To: <' . LEAD_TO . '>',
        'Reply-To: ' . header_text($details['name'], true) . ' <' . $details['email'] . '>',
        'Subject: ' . header_text('911 Command Center demo request: ' . $details['name']),
        'Message-ID: <' . bin2hex(random_bytes(16)) . '@avyukta.in>',
        'MIME-Version: 1.0',
        'Content-Type: ' . $contentType,
    ];
    return implode("\r\n", $headers) . "\r\n\r\n" . $body;
}

function smtp_write($socket, string $data): void
{
    for ($written = 0, $length = strlen($data); $written < $length; $written += $sent) {
        $sent = fwrite($socket, substr($data, $written));
        if ($sent === false || $sent === 0) {
            throw new RuntimeException('could not write to the mail server');
        }
    }
}

function smtp_reply($socket, array $codes): string
{
    $reply = '';
    while (($line = fgets($socket, 1024)) !== false) {
        $reply .= $line;
        if (strlen($line) < 4 || $line[3] !== '-') {
            break;
        }
    }
    if (stream_get_meta_data($socket)['timed_out']) {
        throw new RuntimeException('the mail server did not answer in time');
    }
    if (!in_array((int) substr($reply, 0, 3), $codes, true)) {
        throw new RuntimeException('mail server replied: ' . trim($reply));
    }
    return $reply;
}

function smtp_command($socket, string $command, array $codes): string
{
    smtp_write($socket, $command . "\r\n");
    return smtp_reply($socket, $codes);
}

/** Sends the message the way PHPMailer does with the settings above. */
function smtp_send(string $message): void
{
    $socket = @stream_socket_client('tcp://' . SMTP_HOST . ':' . SMTP_PORT, $errno, $errstr, SMTP_TIMEOUT);
    if ($socket === false) {
        throw new RuntimeException("could not connect to the mail server: $errstr ($errno)");
    }
    stream_set_timeout($socket, SMTP_TIMEOUT);
    try {
        smtp_reply($socket, [220]);
        $hostname = 'localhost.localdomain';
        foreach ([$_SERVER['SERVER_NAME'] ?? '', gethostname() ?: ''] as $candidate) {
            if (preg_match('/^[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?$/D', $candidate)) {
                $hostname = $candidate;
                break;
            }
        }
        try {
            smtp_command($socket, "EHLO $hostname", [250]);
        } catch (RuntimeException $error) {
            smtp_command($socket, "HELO $hostname", [250]);
        }
        smtp_command($socket, 'MAIL FROM:<' . MAIL_FROM . '>', [250]);
        smtp_command($socket, 'RCPT TO:<' . LEAD_TO . '>', [250, 251]);
        smtp_command($socket, 'DATA', [354]);
        smtp_write($socket, preg_replace('/^\./m', '..', $message) . "\r\n.\r\n");
        smtp_reply($socket, [250]);
        try {
            smtp_command($socket, 'QUIT', [221]);
        } catch (RuntimeException $error) {
            // The message is already accepted.
        }
    } finally {
        fclose($socket);
    }
}

// Request handling

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Submit the enquiry using the demo form.']);
}

$contentType = strtolower(trim(explode(';', (string) ($_SERVER['CONTENT_TYPE'] ?? ''))[0]));
if ($contentType !== 'application/json') {
    respond(415, ['error' => 'Send the enquiry as JSON.']);
}

// Only accept requests sent from a page on this website.
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
$host = strtolower(preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
if ($origin !== '' && strtolower((string) parse_url($origin, PHP_URL_HOST)) !== $host) {
    respond(403, ['error' => 'Use the demo form on this website.']);
}

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_BODY_BYTES) {
    respond(413, ['error' => 'Invalid enquiry. Check the fields and try again.']);
}
$raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
$input = is_string($raw) && strlen($raw) <= MAX_BODY_BYTES ? json_decode($raw, true) : null;
if (!is_array($input)) {
    respond(400, ['error' => 'Invalid enquiry. Check the fields and try again.']);
}

$result = validate($input);
if (isset($result['error'])) {
    respond(422, $result);
}

// Hidden field that people never see. Bots that fill it are told it worked.
if (is_string($input['website'] ?? null) && trim($input['website']) !== '') {
    respond(200, ['sent' => true]);
}

$ip = (string) ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? '');
if (!filter_var($ip, FILTER_VALIDATE_IP)) {
    $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
}
if (!within_rate_limit($ip)) {
    respond(429, ['error' => 'Too many requests from your connection. Please try again later.']);
}

if (function_exists('set_time_limit')) {
    @set_time_limit(SMTP_TIMEOUT * 2 + 30);
}
try {
    smtp_send(build_message($result['details']));
} catch (Throwable $error) {
    error_log('911 demo form: email not sent: ' . $error->getMessage());
    respond(502, ['error' => 'We could not send your request just now. Your details are still in the form.']);
}
respond(200, ['sent' => true]);
