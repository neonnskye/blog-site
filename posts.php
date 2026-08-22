<?php
header('Content-Type: application/json');

require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    echo json_encode(['success' => false, 'message' => 'invalid request method.']);
    exit;
}

$authorId = $_GET['author_id'] ?? null;

if ($authorId !== null && $authorId !== '') {
    if (!ctype_digit((string) $authorId)) {
        echo json_encode(['success' => false, 'message' => 'invalid author id.']);
        exit;
    }
    $authorId = (int) $authorId;
    $stmt = mysqli_prepare($conn, 'SELECT p.id, p.author_id, u.username, p.title, p.image, p.content, p.created_at, p.updated_at FROM posts p JOIN users u ON u.id = p.author_id WHERE p.author_id = ? ORDER BY p.updated_at DESC');
    mysqli_stmt_bind_param($stmt, 'i', $authorId);
} else {
    $stmt = mysqli_prepare($conn, 'SELECT p.id, p.author_id, u.username, p.title, p.image, p.content, p.created_at, p.updated_at FROM posts p JOIN users u ON u.id = p.author_id ORDER BY p.updated_at DESC');
}

if (!mysqli_stmt_execute($stmt)) {
    mysqli_stmt_close($stmt);
    echo json_encode(['success' => false, 'message' => 'failed to fetch posts: ' . mysqli_error($conn)]);
    exit;
}

$result = mysqli_stmt_get_result($stmt);
$posts = [];
while ($row = mysqli_fetch_assoc($result)) {
    $posts[] = $row;
}

mysqli_stmt_close($stmt);
mysqli_close($conn);

echo json_encode(['success' => true, 'posts' => $posts]);
