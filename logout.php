<?php
header('Content-Type: application/json');

setcookie('user_id', '', time() - 3600, '/', '', false, true);
setcookie('username', '', time() - 3600, '/', '', false, true);

echo json_encode(['success' => true, 'message' => 'Logged out successfully.']);
