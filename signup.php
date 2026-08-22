<?php
header('Content-Type: application/json');

require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'invalid request method.']);
    exit;
}

$username = trim($_POST['username'] ?? '');
$email    = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';

$errors = [];

if ($username === '') {
    $errors[] = 'username is required.';
} elseif (strlen($username) > 50) {
    $errors[] = 'username must be no longer than 50 characters.';
}

if ($email === '') {
    $errors[] = 'email is required.';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'email is not valid.';
}

if ($password === '') {
    $errors[] = 'password is required.';
} elseif (strlen($password) < 8) {
    $errors[] = 'password must be at least 8 characters.';
}

if (empty($errors)) {
    $stmt = mysqli_prepare($conn, 'SELECT id FROM users WHERE username = ? OR email = ? LIMIT 1');
    mysqli_stmt_bind_param($stmt, 'ss', $username, $email);
    mysqli_stmt_execute($stmt);
    mysqli_stmt_store_result($stmt);

    if (mysqli_stmt_num_rows($stmt) > 0) {
        $errors[] = 'username or email is already taken.';
    }
    mysqli_stmt_close($stmt);
}

if (!empty($errors)) {
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

$stmt = mysqli_prepare($conn, 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)');
mysqli_stmt_bind_param($stmt, 'sss', $username, $email, $password);

if (mysqli_stmt_execute($stmt)) {
    $newId = mysqli_insert_id($conn);
    mysqli_stmt_close($stmt);

    setcookie('user_id', (string) $newId, time() + 86400, '/', '', false, true);
    setcookie('username', $username, time() + 86400, '/', '', false, true);

    echo json_encode(['success' => true, 'message' => 'account created successfully.']);
} else {
    mysqli_stmt_close($stmt);
    echo json_encode(['success' => false, 'message' => 'failed to create account: ' . mysqli_error($conn)]);
}

mysqli_close($conn);
