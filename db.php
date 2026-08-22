<?php
function load_env(string $file): array {
    if (!file_exists($file)) {
        return [];
    }
    $env = [];
    foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#') {
            continue;
        }
        $parts = explode('=', $line, 2);
        if (count($parts) !== 2) {
            continue;
        }
        [$key, $val] = $parts;
        $key = trim($key);
        $val = trim($val);
        if (strlen($val) > 1 && ($val[0] === '"' || $val[0] === "'") && $val[0] === $val[strlen($val) - 1]) {
            $val = substr($val, 1, -1);
        }
        $env[$key] = $val;
    }
    return $env;
}

$envFile = file_exists(__DIR__ . '/.env.local') ? __DIR__ . '/.env.local' : __DIR__ . '/.env';
$env = load_env($envFile);

$host = $env['DB_HOST'] ?? 'localhost';
$user = $env['DB_USER'] ?? 'root';
$pass = $env['DB_PASS'] ?? '';
$db   = $env['DB_NAME'] ?? 'blog_site';

$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    die(json_encode(['success' => false, 'message' => 'database connection failed: ' . mysqli_connect_error()]));
}

mysqli_set_charset($conn, 'utf8mb4');
