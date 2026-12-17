<?php
require_once __DIR__ . '/config.php';

try {
    $totalBooks = (int)$pdo->query("SELECT COUNT(*) FROM BUKU")->fetchColumn();
    $borrowedBooks = (int)$pdo->query("SELECT COUNT(*) FROM BUKU WHERE STATUS = 'pinjam' OR STATUS = 'order'")->fetchColumn();
    $availableBooks = (int)$pdo->query("SELECT COUNT(*) FROM BUKU WHERE STATUS = 'masuk' OR STATUS IS NULL")->fetchColumn();
    $totalMembers = (int)$pdo->query("SELECT COUNT(*) FROM users")->fetchColumn();
    $totalLoans = (int)$pdo->query("SELECT COUNT(*) FROM peminjam_buku")->fetchColumn();

    sendResponse([
        'status' => 'success',
        'data' => [
            'total_books' => $totalBooks,
            'available_books' => $availableBooks,
            'borrowed_books' => $borrowedBooks,
            'total_members' => $totalMembers,
            'total_loans' => $totalLoans
        ]
    ]);
} catch (PDOException $e) {
    sendResponse(['status' => 'error', 'message' => $e->getMessage()], 500);
}
