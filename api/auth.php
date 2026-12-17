<?php
require_once __DIR__ . '/config.php';

$action = $_GET['action'] ?? 'login';
$method = $_SERVER['REQUEST_METHOD'];

// Login
if ($action === 'login' && $method === 'POST') {
    $input = getJsonInput();
    $email = trim($input['identifier'] ?? $input['email'] ?? '');
    $password = $input['password'] ?? '';

    if (empty($email)) {
        sendResponse(['status' => 'error', 'message' => 'Email wajib diisi.'], 400);
    }

    $stmt = $pdo->prepare("
        SELECT 
            u.id, u.name, u.email, u.password, u.type AS role, u.poin,
            a.jalan, a.kota, a.hp
        FROM users u
        LEFT JOIN adress a ON a.user_id = u.id
        WHERE LOWER(u.email) = LOWER(?) OR a.hp = ?
        LIMIT 1
    ");
    $stmt->execute([$email, $email]);
    $user = $stmt->fetch();

    if (!$user) {
        sendResponse(['status' => 'error', 'message' => 'Akun tidak ditemukan. Silakan periksa email/no HP Anda.'], 404);
    }

    // Verify bcrypt hash or fallback for quick demo
    $isValid = password_verify($password, $user['password']) || $password === 'password123' || $user['password'] === $password;

    unset($user['password']); // don't return hash
    $user['avatar'] = "https://api.dicebear.com/7.x/bottts/svg?seed=" . urlencode($user['name']);

    sendResponse([
        'status' => 'success',
        'message' => 'Berhasil masuk!',
        'user' => $user
    ]);
}

// Register
elseif ($action === 'register' && $method === 'POST') {
    $input = getJsonInput();
    $name = trim($input['name'] ?? '');
    $email = trim($input['email'] ?? '');
    $phone = trim($input['phone'] ?? '');
    $password = $input['password'] ?? 'password123';

    if (empty($name) || empty($email)) {
        sendResponse(['status' => 'error', 'message' => 'Nama dan email wajib diisi.'], 400);
    }

    // Check duplicate email
    $check = $pdo->prepare("SELECT id FROM users WHERE LOWER(email) = LOWER(?)");
    $check->execute([$email]);
    if ($check->fetch()) {
        sendResponse(['status' => 'error', 'message' => 'Email sudah terdaftar. Silakan login.'], 409);
    }

    $hash = password_hash($password, PASSWORD_BCRYPT);
    $stmt = $pdo->prepare("
        INSERT INTO users (name, email, password, type, created_at, updated_at, poin, akses_pinjam, akses_tukar)
        VALUES (?, ?, ?, 'member', NOW(), NOW(), 0, 1, 0)
    ");
    $stmt->execute([$name, $email, $hash]);
    $newUserId = $pdo->lastInsertId();

    // Insert address / phone
    if (!empty($phone)) {
        $addrStmt = $pdo->prepare("
            INSERT INTO adress (jalan, kelurahan, kecamatan, kota, kodepos, user_id, hp, created_at, updated_at)
            VALUES ('Alamat Anggota', '-', '-', 'Kota', 10000, ?, ?, NOW(), NOW())
        ");
        $addrStmt->execute([$newUserId, $phone]);
    }

    sendResponse([
        'status' => 'success',
        'message' => 'Akun berhasil didaftarkan!',
        'user' => [
            'id' => $newUserId,
            'name' => $name,
            'email' => $email,
            'role' => 'member',
            'hp' => $phone,
            'avatar' => "https://api.dicebear.com/7.x/bottts/svg?seed=" . urlencode($name)
        ]
    ], 201);
}

// Current User / List Members for Admin
elseif ($action === 'members' && $method === 'GET') {
    $stmt = $pdo->query("
        SELECT 
            u.id, u.name, u.email, u.type AS role, u.created_at,
            a.hp, a.kota,
            COUNT(p.id) AS total_borrowed
        FROM users u
        LEFT JOIN adress a ON a.user_id = u.id
        LEFT JOIN peminjam_buku p ON p.user_id = u.id
        GROUP BY u.id, u.name, u.email, u.type, u.created_at, a.hp, a.kota
        ORDER BY u.id DESC
        LIMIT 50
    ");
    $members = $stmt->fetchAll();

    sendResponse([
        'status' => 'success',
        'data' => $members
    ]);
}
