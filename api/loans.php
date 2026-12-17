<?php
require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];

// Get loans (All for admin, or by user_id)
if ($method === 'GET') {
    $userId = isset($_GET['user_id']) ? (int)$_GET['user_id'] : 0;
    
    $sql = "
        SELECT 
            p.id AS loan_id,
            p.user_id,
            u.name AS member_name,
            u.email AS member_email,
            a.hp AS member_phone,
            p.buku_id,
            b.book_title AS book_title,
            b.book_author AS book_author,
            c.NAME_CATEGORY AS category_name,
            p.tanggal_pinjam AS borrow_date,
            p.tanggal_kembali AS return_date,
            p.status_peminjaman AS status,
            p.created_at
        FROM peminjam_buku p
        LEFT JOIN users u ON p.user_id = u.id
        LEFT JOIN adress a ON a.user_id = u.id
        LEFT JOIN BUKU b ON p.buku_id = b.ID
        LEFT JOIN CATEGORY c ON b.CATEGORY_ID = c.ID
        WHERE 1=1
    ";
    $params = [];

    if ($userId > 0) {
        $sql .= " AND p.user_id = ?";
        $params[] = $userId;
    }

    $sql .= " ORDER BY p.id DESC";
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $loans = $stmt->fetchAll();

    sendResponse([
        'status' => 'success',
        'data' => $loans
    ]);
}

// Create new loan request
elseif ($method === 'POST') {
    $input = getJsonInput();
    if (empty($input['buku_id']) || empty($input['user_id'])) {
        sendResponse(['status' => 'error', 'message' => 'buku_id dan user_id wajib diisi.'], 400);
    }

    $bukuId = (int)$input['buku_id'];
    $userId = (int)$input['user_id'];

    // Check max 6 active borrowed books limit
    $checkLoans = $pdo->prepare("SELECT COUNT(*) FROM peminjam_buku WHERE user_id = ? AND status_peminjaman IN ('pinjam', 'order', 'pending')");
    $checkLoans->execute([$userId]);
    $activeCount = (int)$checkLoans->fetchColumn();
    if ($activeCount >= 6) {
        sendResponse(['status' => 'error', 'message' => 'Batas Maksimal: Anda telah meminjam 6 buku. Kembalikan buku terlebih dahulu sebelum meminjam yang baru.'], 400);
    }

    $today = date('Y-m-d');
    $durationDays = isset($input['duration']) ? (int)$input['duration'] : 14;
    $dueDate = date('Y-m-d', strtotime("+{$durationDays} days"));

    $stmt = $pdo->prepare("
        INSERT INTO peminjam_buku (user_id, buku_id, tanggal_pinjam, tanggal_kembali, status_peminjaman, created_at, updated_at)
        VALUES (?, ?, ?, ?, 'pinjam', NOW(), NOW())
    ");
    $stmt->execute([$userId, $bukuId, $today, $dueDate]);
    $loanId = $pdo->lastInsertId();

    // Update book status in BUKU table
    $updateBook = $pdo->prepare("UPDATE BUKU SET STATUS = 'pinjam', updated_at = NOW() WHERE ID = ?");
    $updateBook->execute([$bukuId]);

    sendResponse([
        'status' => 'success',
        'message' => 'Permohonan peminjaman berhasil disimpan ke database!',
        'loan_id' => $loanId
    ], 201);
}

// Update loan (mark returned or status update)
elseif ($method === 'PUT') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    if ($id <= 0) {
        sendResponse(['status' => 'error', 'message' => 'ID peminjaman tidak valid'], 400);
    }

    $input = getJsonInput();
    $status = $input['status'] ?? 'kembali';
    $returnDate = ($status === 'kembali') ? date('Y-m-d') : null;

    $stmt = $pdo->prepare("
        UPDATE peminjam_buku 
        SET status_peminjaman = ?, tanggal_kembali = ?, updated_at = NOW()
        WHERE id = ?
    ");
    $stmt->execute([$status, $returnDate, $id]);

    // If returned, free up book status
    if ($status === 'kembali') {
        $getLoan = $pdo->prepare("SELECT buku_id FROM peminjam_buku WHERE id = ?");
        $getLoan->execute([$id]);
        $loan = $getLoan->fetch();
        if ($loan && $loan['buku_id']) {
            $updateBook = $pdo->prepare("UPDATE BUKU SET STATUS = 'masuk', updated_at = NOW() WHERE ID = ?");
            $updateBook->execute([$loan['buku_id']]);
        }
    }

    sendResponse([
        'status' => 'success',
        'message' => 'Status peminjaman berhasil diperbarui!'
    ]);
}
