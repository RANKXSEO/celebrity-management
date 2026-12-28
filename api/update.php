<?php
declare(strict_types=1);

/**
 * Fetches the finished site from the branch "live" of the repository and puts it in place.
 * GitHub calls this address after every build that passed all checks. It takes no input: whoever opens it
 * can only cause the same official version to be loaded again. Nothing on the server is ever deleted.
 */
const SOURCE = 'https://codeload.github.com/RANKXSEO/celebrity-management/zip/refs/heads/live';
const ALLOWED = '~^(?:[a-z0-9][A-Za-z0-9_.-]*/)*(?:[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(?:html|css|js|woff2|webp|png|svg|ico|xml|txt|json))$|^\.htaccess$|^api/(?:contact|update)\.php$|^api/_private/\.htaccess$~';
const MAX_BYTES = 40_000_000;
const WAIT_SECONDS = 15;

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
header('Content-Type: application/json; charset=utf-8');
ignore_user_abort(true);
set_time_limit(120);

function finish(int $code, array $body): never
{
    http_response_code($code);
    echo json_encode($body), "\n";
    exit;
}

$root = dirname(__DIR__);
$current = trim((string) @file_get_contents("$root/version.txt"));
$lock = fopen(sys_get_temp_dir() . '/site_update_' . hash('sha256', __DIR__), 'c+');
if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) {
    finish(429, ['error' => 'An update is already running', 'version' => $current]);
}
if (time() - (int) stream_get_contents($lock) < WAIT_SECONDS) {
    finish(429, ['error' => 'Please wait a moment', 'version' => $current]);
}
ftruncate($lock, 0);
rewind($lock);
fwrite($lock, (string) time());
fflush($lock);

$zipFile = (string) tempnam(sys_get_temp_dir(), 'site');
register_shutdown_function(static fn() => @unlink($zipFile));
$out = fopen($zipFile, 'wb');
$curl = curl_init(SOURCE);
curl_setopt_array($curl, [
    CURLOPT_FILE => $out, CURLOPT_FAILONERROR => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 60,
    CURLOPT_SSL_VERIFYPEER => true, CURLOPT_SSL_VERIFYHOST => 2, CURLOPT_USERAGENT => 'site-update', CURLOPT_NOPROGRESS => false,
    CURLOPT_XFERINFOFUNCTION => static fn($c, $total, $now) => $now > MAX_BYTES ? 1 : 0,
]);
$ok = curl_exec($curl);
fclose($out);
if ($ok !== true) {
    finish(502, ['error' => 'Download failed: ' . curl_error($curl), 'version' => $current]);
}

// Everything is checked before the first file is written.
$zip = new ZipArchive();
if ($zip->open($zipFile) !== true) {
    finish(502, ['error' => 'Archive cannot be read', 'version' => $current]);
}
$files = [];
$bytes = 0;
for ($i = 0; $i < $zip->numFiles; $i++) {
    $name = (string) $zip->getNameIndex($i);
    $path = substr($name, (int) strpos($name, '/') + 1);
    if ($path === '' || str_ends_with($path, '/')) {
        continue;
    }
    if (str_contains($path, '..') || !preg_match(ALLOWED, $path)) {
        finish(422, ['error' => "File not allowed: $path", 'version' => $current]);
    }
    $bytes += (int) $zip->statIndex($i)['size'];
    $files[$path] = $i;
}
$pages = count(array_filter(array_keys($files), static fn(string $p): bool => str_ends_with($p, '.html')));
foreach (['index.html', '404.html', '.htaccess', 'sitemap.xml', 'version.txt', 'api/contact.php', 'api/update.php'] as $needed) {
    if (!isset($files[$needed])) {
        finish(422, ['error' => "File missing: $needed", 'version' => $current]);
    }
}
if ($pages < 50 || $bytes > MAX_BYTES) {
    finish(422, ['error' => "Unexpected content: $pages pages, $bytes bytes", 'version' => $current]);
}
$version = trim((string) $zip->getFromIndex($files['version.txt']));

// Files first, pages after them, server rules next, the version last.
$rank = static fn(string $p): int => match (true) { $p === 'version.txt' => 3, $p === '.htaccess' => 2, str_ends_with($p, '.html') => 1, default => 0 };
uksort($files, static fn(string $a, string $b): int => [$rank($a), $a] <=> [$rank($b), $b]);
$changed = 0;
foreach ($files as $path => $i) {
    $data = $zip->getFromIndex($i);
    if ($data === false) {
        finish(500, ['error' => "Cannot unpack: $path", 'version' => $current]);
    }
    $target = "$root/$path";
    if (is_file($target) && hash_file('sha256', $target) === hash('sha256', $data)) {
        continue;
    }
    if (!is_dir(dirname($target)) && !mkdir(dirname($target), 0755, true) && !is_dir(dirname($target))) {
        finish(500, ['error' => "Cannot create folder for: $path", 'version' => $current]);
    }
    // A finished file replaces the old one in one step, so nobody ever gets half a page.
    $part = $target . '.part';
    if (@file_put_contents($part, $data) !== strlen($data) || !@chmod($part, 0644) || !@rename($part, $target)) {
        @unlink($part);
        finish(500, ['error' => "Cannot write: $path", 'version' => $current, 'changed' => $changed]);
    }
    $changed++;
}
if (function_exists('opcache_reset')) {
    @opcache_reset();
}
finish(200, ['version' => $version, 'changed' => $changed, 'pages' => $pages]);
