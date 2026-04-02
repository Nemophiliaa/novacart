<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

// Koneksi ke database
$conn = new mysqli("localhost", "root", "", "db_novacart");

// Cek koneksi
if ($conn->connect_error) {
    die(json_encode(["error" => "Koneksi gagal"]));
}

$id_category = $_GET['id_category'] ?? null;

if ($id_category) {
    $stmt = $conn->prepare("
        SELECT 
            product.*, 
            category.name AS category_name
        FROM product
        JOIN category ON product.id_category = category.id_category
        WHERE product.id_category = ?
    ");
    $stmt->bind_param("i", $id_category);
} else {
    $stmt = $conn->prepare("
        SELECT 
            product.*, 
            category.name AS category_name
        FROM product
        JOIN category ON product.id_category = category.id_category
    ");
}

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