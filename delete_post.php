<?php
header('Content-Type: application/json');

require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'invalid request method.']);
    exit;
}

$authorId = $_COOKIE['user_id'] ?? null;
if (!$authorId || !ctype_digit((string) $authorId)) {
    echo json_encode(['success' => false, 'message' => 'you must be logged in to delete posts.']);
    exit;
}
$authorId = (int) $authorId;

$postId = $_POST['post_id'] ?? null;
if (!$postId || !ctype_digit((string) $postId)) {
    echo json_encode(['success' => false, 'message' => 'invalid post id.']);
    exit;
}
$postId = (int) $postId;

$stmt = mysqli_prepare($conn, 'DELETE FROM posts WHERE id = ? AND author_id = ?');
mysqli_stmt_bind_param($stmt, 'ii', $postId, $authorId);

if (mysqli_stmt_execute($stmt)) {
    $deleted = mysqli_stmt_affected_rows($stmt) > 0;
    mysqli_stmt_close($stmt);
    if ($deleted) {
        echo json_encode(['success' => true, 'message' => 'post deleted successfully.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'post not found or you are not the author.']);
    }
} else {
    mysqli_stmt_close($stmt);
    echo json_encode(['success' => false, 'message' => 'failed to delete post: ' . mysqli_error($conn)]);
}

mysqli_close($conn);
