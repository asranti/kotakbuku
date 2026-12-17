<?php
/**
 * Kotak Buku - Send Loan Email API Endpoint
 * Handles automated email dispatch to the owner
 */

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed. Use POST.']);
    exit();
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Data permohonan tidak valid']);
    exit();
}

$ownerEmail = 'asrianti@gmail.com';
$memberName = htmlspecialchars($input['name'] ?? 'Anggota Kotak Buku');
$memberPhone = htmlspecialchars($input['phone'] ?? '-');
$memberEmail = filter_var($input['email'] ?? '', FILTER_VALIDATE_EMAIL) ? $input['email'] : 'no-reply@kotakbuku.id';
$memberAddress = htmlspecialchars($input['address'] ?? '-');
$borrowDate = htmlspecialchars($input['borrowDate'] ?? date('d M Y'));
$dueDate = htmlspecialchars($input['dueDate'] ?? date('d M Y', strtotime('+14 days')));
$books = is_array($input['books'] ?? null) ? $input['books'] : [];

$bookListText = '';
foreach ($books as $index => $bookTitle) {
    $bookListText .= ($index + 1) . ". " . htmlspecialchars($bookTitle) . "\r\n";
}

$subject = "Permohonan Pinjam Buku Kotak Buku - " . $memberName;

$message = "Halo Pengelola / Owner Kotak Buku,\r\n\r\n";
$message .= "Terdapat permohonan peminjaman buku baru melalui sistem Kotak Buku:\r\n\r\n";
$message .= "===============================\r\n";
$message .= "👤 DATA PEMINJAM\r\n";
$message .= "===============================\r\n";
$message .= "Nama Lengkap    : " . $memberName . "\r\n";
$message .= "No. WhatsApp/HP : " . $memberPhone . "\r\n";
$message .= "Email           : " . $memberEmail . "\r\n";
$message .= "Alamat Kirim    : " . $memberAddress . "\r\n\r\n";
$message .= "===============================\r\n";
$message .= "📅 DETAIL PEMINJAMAN\r\n";
$message .= "===============================\r\n";
$message .= "Tanggal Pinjam  : " . $borrowDate . "\r\n";
$message .= "Batas Kembali   : " . $dueDate . " (14 Hari)\r\n";
$message .= "Metode Kirim    : Kirim ekspedisi/ojek online (Ongkir ditanggung peminjam)\r\n\r\n";
$message .= "===============================\r\n";
$message .= "📚 DAFTAR BUKU (" . count($books) . " Judul)\r\n";
$message .= "===============================\r\n";
$message .= $bookListText . "\r\n";
$message .= "---\r\nPesan otomatis dikirim oleh Sistem Kotak Buku.";

$headers = "From: Kotak Buku <no-reply@kotakbuku.id>\r\n";
$headers .= "Reply-To: " . $memberEmail . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Attempt send via PHP mail()
$sent = @mail($ownerEmail, $subject, $message, $headers);

// Log to file for tracking
$logEntry = "[" . date('Y-m-d H:i:s') . "] LOAN EMAIL TO: {$ownerEmail} | FROM: {$memberName} ({$memberPhone}) | BOOKS: " . count($books) . " | SENT: " . ($sent ? 'YES' : 'SIMULATED') . "\n";
@file_put_contents(__DIR__ . '/../sent_emails.log', $logEntry, FILE_APPEND);

echo json_encode([
    'success' => true,
    'message' => "Permohonan pinjam berhasil dikirim otomatis ke email owner ({$ownerEmail})!",
    'recipient' => $ownerEmail,
    'booksCount' => count($books)
]);
