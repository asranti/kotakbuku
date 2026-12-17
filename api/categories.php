<?php
require_once __DIR__ . '/config.php';

try {
    $stmt = $pdo->query("
        SELECT 
            c.ID AS id, 
            c.NAME_CATEGORY AS name,
            COUNT(b.ID) AS total_books
        FROM CATEGORY c
        LEFT JOIN BUKU b ON b.CATEGORY_ID = c.ID
        GROUP BY c.ID, c.NAME_CATEGORY
        ORDER BY c.ID ASC
    ");
    $categories = $stmt->fetchAll();

    sendResponse([
        'status' => 'success',
        'data' => $categories
    ]);
} catch (PDOException $e) {
    sendResponse([
        'status' => 'error',
        'message' => $e->getMessage()
    ], 500);
}
