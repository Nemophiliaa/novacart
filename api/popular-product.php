<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

// Koneksi
$conn = new mysqli("localhost", "root", "", "db_novacart");

// Cek koneksi
if ($conn->connect_error) {
    die(json_encode(["error" => "Koneksi gagal"]));
}

// Query ambil produk populer
$stmt = $conn->prepare("
    SELECT 
        product.*, 
        category.name AS category_name
    FROM product
    JOIN category ON product.id_category = category.id_category
    WHERE product.rating > 4.5
    ORDER BY product.rating DESC
    LIMIT 4
");

$stmt->execute();
$result = $stmt->get_result();

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);

$stmt->close();
$conn->close();
?> 