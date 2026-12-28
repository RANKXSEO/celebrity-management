<?php
declare(strict_types=1);

/** Enquiry form: checks the input, stores the request in _private/leads.csv and emails it. */
const RECIPIENT = 'contact@celebrity-reputation-management.com';
const SENDER = 'contact@celebrity-reputation-management.com'; // must exist as a mailbox at All-Inkl
const URGENCY = ['crisis' => 'Happening now', 'week' => 'Within a week', 'planning' => 'Planning ahead'];
const KEEP = '-24 months'; // older requests are deleted, as the privacy policy says
const WAIT_SECONDS = 20;

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
$json = str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'application/json');

function respond(int $code, array $body): never
{
    global $json;
    http_response_code($code);
    if ($json) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body);
    } elseif ($code === 200) {
        header('Location: /thank-you', true, 303);
    } else {
        header('Content-Type: text/plain; charset=utf-8');
        echo $body['error'] . "\nPlease go back and try again, or call (646) 222-4346.";
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Method not allowed']);
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && strcasecmp((string) parse_url($origin, PHP_URL_HOST), explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]) !== 0) {
    respond(403, ['error' => 'Forbidden']);
}
$in = $json ? json_decode((string) file_get_contents('php://input', false, null, 0, 40000), true) : $_POST;
if (!is_array($in)) {
    respond(400, ['error' => 'Invalid request']);
}
// People do not see this field, automated senders fill it in.
if (!empty($in['fax'])) {
    respond(200, ['success' => true]);
}

$field = static function (string $key, int $max, bool $multiline = false) use ($in): string {
    $v = is_string($in[$key] ?? null) ? trim($in[$key]) : '';
    $v = (string) preg_replace($multiline ? '/[^\P{C}\n\t]/u' : '/\p{C}/u', '', str_replace("\r\n", "\n", $v));
    if (preg_match_all('/./us', $v) > $max) {
        respond(400, ['error' => "This entry is too long: $key."]);
    }
    return $v;
};
$lead = [
    'name' => $field('name', 100),
    'email' => $field('email', 255),
    'phone' => $field('phone', 30),
    'urgency' => URGENCY[$field('urgency', 20)] ?? '',
    'message' => $field('message', 4000, true),
    'source_page' => $field('source_page', 300),
];
if ($lead['name'] === '') {
    respond(400, ['error' => 'Please enter your name.']);
}
if (!filter_var($lead['email'], FILTER_VALIDATE_EMAIL)) {
    respond(400, ['error' => 'Please check the email address.']);
}
if ($lead['message'] === '') {
    respond(400, ['error' => 'Please describe what people find.']);
}

$dir = __DIR__ . '/_private';
$stamp = sys_get_temp_dir() . '/lead_' . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? ''));
if (is_file($stamp) && time() - (int) filemtime($stamp) < WAIT_SECONDS) {
    respond(429, ['error' => 'Your last request has just arrived. Wait a moment before you send another one.']);
}

// Leading = + - @ would run as a formula when the CSV is opened in Excel.
$csv = array_map(static fn(string $v): string => preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v, array_values($lead));
$saved = false;
if ($fh = @fopen($dir . '/leads.csv', 'c+b')) {
    if (flock($fh, LOCK_EX)) {
        $limit = strtotime(KEEP);
        $keep = [];
        $old = 0;
        while (($row = fgetcsv($fh, null, ',', '"', '')) !== false) {
            $time = $row === [null] ? false : strtotime((string) $row[0]);
            if ($keep !== [] && $time !== false && $time < $limit) {
                $old++;
            } elseif ($row !== [null]) {
                $keep[] = $row;
            }
        }
        if ($old > 0) {
            rewind($fh);
            ftruncate($fh, 0);
            foreach ($keep as $row) {
                fputcsv($fh, $row, ',', '"', '');
            }
        }
        fseek($fh, 0, SEEK_END);
        if ($keep === []) {
            fputcsv($fh, array_merge(['date'], array_keys($lead)), ',', '"', '');
        }
        $saved = fputcsv($fh, array_merge([date('c')], $csv), ',', '"', '') !== false;
        fflush($fh);
        flock($fh, LOCK_UN);
    }
    fclose($fh);
}

$body = "New request from celebrity-reputation-management.com\n\n";
foreach ($lead as $k => $v) {
    $body .= ucfirst(str_replace('_', ' ', $k)) . ': ' . ($v === '' ? '-' : $v) . "\n";
}
$subject = ($lead['urgency'] === URGENCY['crisis'] ? 'URGENT: ' : '') . 'Audit request from ' . $lead['name'];
$sent = @mail(
    RECIPIENT,
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    $body,
    ['From' => 'Website <' . SENDER . '>', 'Reply-To' => $lead['email'], 'Content-Type' => 'text/plain; charset=UTF-8'],
    '-f' . SENDER
);
if (!$saved && !$sent) {
    error_log('contact.php: request could not be stored or sent');
    respond(500, ['error' => 'Your request could not be sent. Please call (646) 222-4346.']);
}
@touch($stamp);
respond(200, ['success' => true]);
