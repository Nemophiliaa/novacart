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

// cek login + admin
if (!isset($_SESSION['id_user']) || $_SESSION['role'] !== 'admin') {
    http_response_code(403);
    echo json_encode([
        "success" => false,
        "message" => "Forbidden"
    ]);
    exit;
}

// ambil data
$name        = $_POST['name']        ?? null;
$price       = $_POST['price']       ?? null;
$stock       = $_POST['stock']       ?? null;
$id_category = $_POST['id_category'] ?? null;
$description = $_POST['description'] ?? null;

// validasi
if (!$name || !$price || !$stock || !$id_category || !$description) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Semua field wajib diisi"
    ]);
    exit;
}

// upload image
$imageName = null;

if (isset($_FILES['image'])) {
    $file = $_FILES['image'];

    $ext       = pathinfo($file['name'], PATHINFO_EXTENSION);
    $imageName = time() . '.' . $ext;

    // ✅ Fix: gunakan __DIR__ agar path absolut, buat folder jika belum ada
    $uploadDir = __DIR__ . "/../uploads/";
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }

    $target = $uploadDir . $imageName;

    if (!move_uploaded_file($file['tmp_name'], $target)) {
        echo json_encode([
            "success" => false,
            "message" => "Upload gambar gagal"
        ]);
        exit;
    }
}

// insert (rating otomatis 0.0)
$stmt = $conn->prepare("
    INSERT INTO product 
    (id_category, name, price, rating, stock, description, image)
    VALUES (?, ?, ?, 0.0, ?, ?, ?)
");

$stmt->bind_param("isdiss", $id_category, $name, $price, $stock, $description, $imageName);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Produk berhasil ditambahkan"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Gagal menambahkan produk"
    ]);
}

$conn->close();
?>