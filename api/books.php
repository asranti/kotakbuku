<?php
require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];

// Helper to format book cover colors & badge gradients
function getBookGradient($categoryName) {
    $map = [
        'Komik Anak' => 'linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%)',
        'Buku Anak' => 'linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)',
        'Travel Humor' => 'linear-gradient(135deg, #D97706 0%, #FBBF24 100%)',
        'Parenting' => 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
        'Bisnis dan Keuangan' => 'linear-gradient(135deg, #0D9488 0%, #2DD4BF 100%)',
        'Agama Islam' => 'linear-gradient(135deg, #15803D 0%, #4ADE80 100%)',
        'Seni & Desain' => 'linear-gradient(135deg, #EA580C 0%, #FB923C 100%)',
        'Pengembangan Diri' => 'linear-gradient(135deg, #4F46E5 0%, #818CF8 100%)',
        'Novel' => 'linear-gradient(135deg, #BE185D 0%, #F472B6 100%)'
    ];
    return $map[$categoryName] ?? 'linear-gradient(135deg, #1E293B 0%, #475569 100%)';
}

if ($method === 'GET') {
    // Single Book Detail
    if (isset($_GET['id'])) {
        $id = (int)$_GET['id'];
        $stmt = $pdo->prepare("
            SELECT 
                b.ID AS id,
                b.book_title AS title,
                b.book_author AS author,
                b.filename AS filename,
                b.content AS synopsis,
                b.STATUS AS raw_status,
                b.CATEGORY_ID AS category_id,
                c.NAME_CATEGORY AS category,
                b.user_id,
                u.name AS owner_name,
                b.kepemilikan,
                b.created_at,
                b.updated_at
            FROM BUKU b
            LEFT JOIN CATEGORY c ON b.CATEGORY_ID = c.ID
            LEFT JOIN users u ON b.user_id = u.id
            WHERE b.ID = ?
        ");
        $stmt->execute([$id]);
        $book = $stmt->fetch();

        if (!$book) {
            sendResponse(['status' => 'error', 'message' => 'Buku tidak ditemukan'], 404);
        }

        // Get latest loan if currently borrowed
        $loanStmt = $pdo->prepare("
            SELECT 
                p.id AS loan_id,
                p.tanggal_pinjam AS borrow_date,
                p.tanggal_kembali AS return_date,
                p.status_peminjaman AS loan_status,
                u.name AS borrower_name
            FROM peminjam_buku p
            JOIN users u ON p.user_id = u.id
            WHERE p.buku_id = ? AND (p.status_peminjaman = 'pinjam' OR p.tanggal_kembali IS NULL)
            ORDER BY p.id DESC LIMIT 1
        ");
        $loanStmt->execute([$id]);
        $activeLoan = $loanStmt->fetch();

        // Standardize status: 'masuk' -> 'available', 'pinjam' -> 'borrowed', 'order' -> 'reserved'
        $status = 'available';
        if ($book['raw_status'] === 'pinjam' || $activeLoan) {
            $status = 'borrowed';
        } elseif ($book['raw_status'] === 'order') {
            $status = 'reserved';
        }

        $book['status'] = $status;
        $book['currentBorrower'] = $activeLoan ? $activeLoan['borrower_name'] : null;
        $book['coverGradient'] = getBookGradient($book['category']);
        $book['rating'] = 4.9;
        $book['ageGroup'] = ($book['category_id'] == 1 || $book['category_id'] == 5) ? 'Anak & Remaja' : 'Umum';

        sendResponse(['status' => 'success', 'data' => $book]);
    }

    // List All Books with Filters
    $q = isset($_GET['q']) ? trim($_GET['q']) : '';
    $categoryId = isset($_GET['category_id']) ? (int)$_GET['category_id'] : 0;
    $statusFilter = isset($_GET['status']) ? trim($_GET['status']) : '';

    $sql = "
        SELECT 
            b.ID AS id,
            b.book_title AS title,
            b.book_author AS author,
            b.filename AS filename,
            b.content AS synopsis,
            b.STATUS AS raw_status,
            b.CATEGORY_ID AS category_id,
            c.NAME_CATEGORY AS category,
            b.user_id,
            b.kepemilikan,
            b.created_at
        FROM BUKU b
        LEFT JOIN CATEGORY c ON b.CATEGORY_ID = c.ID
        WHERE 1=1
    ";
    $params = [];

    if (!empty($q)) {
        $sql .= " AND (b.book_title LIKE ? OR b.book_author LIKE ? OR c.NAME_CATEGORY LIKE ?)";
        $searchParam = "%{$q}%";
        $params[] = $searchParam;
        $params[] = $searchParam;
        $params[] = $searchParam;
    }

    if ($categoryId > 0) {
        $sql .= " AND b.CATEGORY_ID = ?";
        $params[] = $categoryId;
    }

    $sql .= " ORDER BY b.ID DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    $books = array_map(function($b) {
        $status = 'available';
        if ($b['raw_status'] === 'pinjam') {
            $status = 'borrowed';
        } elseif ($b['raw_status'] === 'order') {
            $status = 'reserved';
        }

        return [
            'id' => 'kb-' . $b['id'],
            'raw_id' => (int)$b['id'],
            'title' => $b['title'] ?: 'Buku Tanpa Judul',
            'author' => $b['author'] ?: 'Pustaka Kotak Buku',
            'publisher' => 'Pustaka Kotak Buku',
            'year' => substr($b['created_at'] ?: '2021', 0, 4),
            'category' => $b['category'] ?: 'Umum',
            'category_id' => (int)$b['category_id'],
            'ageGroup' => ($b['category_id'] == 1 || $b['category_id'] == 5) ? '6-14 Tahun' : 'Semua Umur',
            'pages' => 120 + ((int)$b['id'] % 50),
            'isbn' => '978-602-' . str_pad($b['id'], 4, '0', STR_PAD_LEFT) . '-0',
            'shelfLocation' => 'Rak ' . chr(65 + ($b['category_id'] % 5)) . ($b['id'] % 4 + 1),
            'condition' => 'Sangat Baik (Koleksi Perpustakaan)',
            'rating' => 4.8 + round(((int)$b['id'] % 3) * 0.1, 1),
            'status' => $status,
            'featured' => (in_array((int)$b['id'], [1, 24, 124, 125, 244, 248, 281, 288, 289, 290, 291])),
            'coverGradient' => getBookGradient($b['category']),
            'synopsis' => $b['synopsis'] ?: "Koleksi bacaan bermutu '{$b['title']}' karya {$b['author']} yang tersedia di perpustakaan Kotak Buku untuk dipinjam dan dibaca bersama keluarga.",
            'borrowCount' => (int)$b['id'] % 20 + 5
        ];
    }, $rows);

    sendResponse([
        'status' => 'success',
        'total' => count($books),
        'data' => $books
    ]);
}

// Add New Book
elseif ($method === 'POST') {
    $input = getJsonInput();
    if (empty($input['title']) || empty($input['category_id'])) {
        sendResponse(['status' => 'error', 'message' => 'Judul buku dan kategori wajib diisi.'], 400);
    }

    $stmt = $pdo->prepare("
        INSERT INTO BUKU (book_title, book_author, content, STATUS, CATEGORY_ID, user_id, kepemilikan, created_at, updated_at)
        VALUES (?, ?, ?, 'masuk', ?, ?, 'umum', NOW(), NOW())
    ");
    $stmt->execute([
        $input['title'],
        $input['author'] ?? 'Anonim',
        $input['synopsis'] ?? '',
        (int)$input['category_id'],
        $input['user_id'] ?? 2
    ]);

    $newId = $pdo->lastInsertId();
    sendResponse([
        'status' => 'success',
        'message' => 'Buku berhasil ditambahkan ke database MySQL!',
        'id' => $newId
    ], 201);
}

// Update Book
elseif ($method === 'PUT') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    if ($id <= 0) {
        sendResponse(['status' => 'error', 'message' => 'ID buku tidak valid'], 400);
    }

    $input = getJsonInput();
    $stmt = $pdo->prepare("
        UPDATE BUKU SET
            book_title = COALESCE(?, book_title),
            book_author = COALESCE(?, book_author),
            content = COALESCE(?, content),
            CATEGORY_ID = COALESCE(?, CATEGORY_ID),
            STATUS = COALESCE(?, STATUS),
            updated_at = NOW()
        WHERE ID = ?
    ");
    $stmt->execute([
        $input['title'] ?? null,
        $input['author'] ?? null,
        $input['synopsis'] ?? null,
        isset($input['category_id']) ? (int)$input['category_id'] : null,
        $input['raw_status'] ?? null,
        $id
    ]);

    sendResponse([
        'status' => 'success',
        'message' => 'Data buku berhasil diperbarui di database!'
    ]);
}

// Delete Book
elseif ($method === 'DELETE') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    if ($id <= 0) {
        sendResponse(['status' => 'error', 'message' => 'ID buku tidak valid'], 400);
    }

    $stmt = $pdo->prepare("DELETE FROM BUKU WHERE ID = ?");
    $stmt->execute([$id]);

    sendResponse([
        'status' => 'success',
        'message' => 'Buku telah dihapus dari database.'
    ]);
}
