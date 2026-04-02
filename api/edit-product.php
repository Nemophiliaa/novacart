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

// cek admin
if (!isset($_SESSION['id_user']) || $_SESSION['role'] !== 'admin') {
    http_response_code(403);
    echo json_encode([
        "success" => false,
        "message" => "Forbidden"
    ]);
    exit;
}

// ambil data
$id_product  = $_POST['id_product']  ?? null;
$name        = $_POST['name']        ?? null;
$price       = $_POST['price']       ?? null;
$stock       = $_POST['stock']       ?? null;
$id_category = $_POST['id_category'] ?? null;
$description = $_POST['description'] ?? null;

// validasi
if (!$id_product || !$name || !$price || !$stock || !$id_category || !$description) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Semua field wajib diisi"
    ]);
    exit;
}

// ambil data lama (untuk gambar lama)
$getOld = $conn->prepare("SELECT image FROM product WHERE id_product = ?");
$getOld->bind_param("i", $id_product);
$getOld->execute();
$result  = $getOld->get_result();
$oldData = $result->fetch_assoc();

$oldImage  = $oldData['image'] ?? null;
$imageName = $oldImage;

// kalau ada upload gambar baru
if (isset($_FILES['image']) && $_FILES['image']['name'] != "") {
    $file = $_FILES['image'];

    $ext       = pathinfo($file['name'], PATHINFO_EXTENSION);
    $imageName = time() . '.' . $ext;

    // ✅ Fix: gunakan __DIR__ agar path absolut, buat folder jika belum ada
    $uploadDir = __DIR__ . "/../uploads/";
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }

    $target = $uploadDir . $imageName;

    if (move_uploaded_file($file['tmp_name'], $target)) {
        // hapus gambar lama
        if ($oldImage && file_exists($uploadDir . $oldImage)) {
            unlink($uploadDir . $oldImage);
        }
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Upload gambar gagal"
        ]);
        exit;
    }
}

// update data
$stmt = $conn->prepare("
    UPDATE product 
    SET id_category = ?, name = ?, price = ?, stock = ?, description = ?, image = ?
    WHERE id_product = ?
");

$stmt->bind_param("isdissi", $id_category, $name, $price, $stock, $description, $imageName, $id_product);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Produk berhasil diupdate"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Gagal update produk"
    ]);
}

$conn->close();
?>