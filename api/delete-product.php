<?php
session_start();

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");

// preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// koneksi
$conn = new mysqli("localhost", "root", "", "db_novacart");

if ($conn->connect_error) {
    echo json_encode([
        "success" => false,
        "message" => "Koneksi gagal"
    ]);
    exit;
}

// 🔐 cek admin
if (!isset($_SESSION['id_user']) || $_SESSION['role'] !== 'admin') {
    http_response_code(403);
    echo json_encode([
        "success" => false,
        "message" => "Forbidden"
    ]);
    exit;
}

// ambil id
$id_product = $_POST['id_product'] ?? null;

if (!$id_product) {
    echo json_encode([
        "success" => false,
        "message" => "ID produk wajib"
    ]);
    exit;
}

// 🔍 ambil data produk (buat gambar)
$stmt = $conn->prepare("SELECT image FROM product WHERE id_product = ?");
$stmt->bind_param("i", $id_product);
$stmt->execute();
$result = $stmt->get_result();
$product = $result->fetch_assoc();

if (!$product) {
    echo json_encode([
        "success" => false,
        "message" => "Produk tidak ditemukan"
    ]);
    exit;
}

// 🗑️ hapus file gambar (kalau ada)
if ($product['image']) {
    $filePath = "../uploads/" . $product['image'];

    if (file_exists($filePath)) {
        unlink($filePath);
    }
}

// 🧹 hapus dari database
$stmt = $conn->prepare("DELETE FROM product WHERE id_product = ?");
$stmt->bind_param("i", $id_product);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Produk berhasil dihapus"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Gagal hapus produk"
    ]);
}

$conn->close();
?> 