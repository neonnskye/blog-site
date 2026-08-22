<?php
header('Content-Type: application/json');

require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'invalid request method.']);
    exit;
}

$authorId = $_COOKIE['user_id'] ?? null;
if (!$authorId || !ctype_digit((string) $authorId)) {
    echo json_encode(['success' => false, 'message' => 'you must be logged in to create posts.']);
    exit;
}
$authorId = (int) $authorId;

$title   = trim($_POST['title'] ?? '');
$image   = trim($_POST['image'] ?? '');
$content = $_POST['content'] ?? '';

$errors = [];

if ($title === '') {
    $errors[] = 'title is required.';
} elseif (strlen($title) > 255) {
    $errors[] = 'title must be no longer than 255 characters.';
}

if ($image === '') {
    $errors[] = 'image url is required.';
} elseif (!filter_var($image, FILTER_VALIDATE_URL)) {
    $errors[] = 'image url is not valid.';
}

if (trim($content) === '') {
    $errors[] = 'content is required.';
} elseif (strlen($content) > 2048) {
    $errors[] = 'content must not exceed 2048 characters.';
}

if (!empty($errors)) {
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

$stmt = mysqli_prepare($conn, 'INSERT INTO posts (author_id, title, image, content) VALUES (?, ?, ?, ?)');
mysqli_stmt_bind_param($stmt, 'isss', $authorId, $title, $image, $content);

if (mysqli_stmt_execute($stmt)) {
    mysqli_stmt_close($stmt);
    echo json_encode(['success' => true, 'message' => 'post created successfully.']);
} else {
    mysqli_stmt_close($stmt);
    echo json_encode(['success' => false, 'message' => 'failed to create post: ' . mysqli_error($conn)]);
}

mysqli_close($conn);
