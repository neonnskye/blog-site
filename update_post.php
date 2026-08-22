<?php
header('Content-Type: application/json');

require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'invalid request method.']);
    exit;
}

$authorId = $_COOKIE['user_id'] ?? null;
if (!$authorId || !ctype_digit((string) $authorId)) {
    echo json_encode(['success' => false, 'message' => 'you must be logged in to update posts.']);
    exit;
}
$authorId = (int) $authorId;

$postId = $_POST['post_id'] ?? null;
if (!$postId || !ctype_digit((string) $postId)) {
    echo json_encode(['success' => false, 'message' => 'invalid post id.']);
    exit;
}
$postId = (int) $postId;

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

$stmt = mysqli_prepare($conn, 'UPDATE posts SET title = ?, image = ?, content = ?, updated_at = NOW() WHERE id = ? AND author_id = ?');
mysqli_stmt_bind_param($stmt, 'sssii', $title, $image, $content, $postId, $authorId);

if (mysqli_stmt_execute($stmt)) {
    $updated = mysqli_stmt_affected_rows($stmt) > 0;
    mysqli_stmt_close($stmt);
    if ($updated) {
        echo json_encode(['success' => true, 'message' => 'post updated successfully.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'post not found or you are not the author.']);
    }
} else {
    mysqli_stmt_close($stmt);
    echo json_encode(['success' => false, 'message' => 'failed to update post: ' . mysqli_error($conn)]);
}

mysqli_close($conn);
