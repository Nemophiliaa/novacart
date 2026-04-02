<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

// Koneksi ke database
$conn = new mysqli("localhost", "root", "", "db_novacart");

// Cek koneksi
if ($conn->connect_error) {
    die(json_encode([
        "success" => false,
        "message" => "Koneksi gagal"
    ]));
}

// Ambil id_product dari query
$id_product = $_GET['id_product'] ?? null;

// Validasi
if (!$id_product) {
    echo json_encode([
        "success" => false,
        "message" => "id_product wajib diisi"
    ]);
    exit;
}

// Query ambil 1 produk
$stmt = $conn->prepare("
    SELECT 
        product.*, 
        category.name AS category_name
    FROM product
    JOIN category ON product.id_category = category.id_category
    WHERE product.id_product = ?
    LIMIT 1
");

$stmt->bind_param("i", $id_product);
$stmt->execute();
$result = $stmt->get_result();

// Ambil 1 data
$product = $result->fetch_assoc();

if ($product) {
    echo json_encode([
        "success" => true,
        "data" => $product
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Produk tidak ditemukan"
    ]);
}

$stmt->close();
$conn->close();
?>