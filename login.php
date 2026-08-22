<?php
header('Content-Type: application/json');

require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'invalid request method.']);
    exit;
}

$username = trim($_POST['username'] ?? '');
$password = $_POST['password'] ?? '';

$errors = [];

if ($username === '') {
    $errors[] = 'username is required.';
}
if ($password === '') {
    $errors[] = 'password is required.';
}

if (!empty($errors)) {
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

$stmt = mysqli_prepare($conn, 'SELECT id, username, password FROM users WHERE username = ? LIMIT 1');
mysqli_stmt_bind_param($stmt, 's', $username);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);
$user = mysqli_fetch_assoc($result);
mysqli_stmt_close($stmt);

if (!$user) {
    echo json_encode(['success' => false, 'message' => 'invalid username or password.']);
    exit;
}

if ($password !== $user['password']) {
    echo json_encode(['success' => false, 'message' => 'invalid username or password.']);
    exit;
}

setcookie('user_id', (string) $user['id'], time() + 86400, '/', '', false, true);
setcookie('username', $user['username'], time() + 86400, '/', '', false, true);

echo json_encode(['success' => true, 'message' => 'logged in successfully.']);

mysqli_close($conn);
