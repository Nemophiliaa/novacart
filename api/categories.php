<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

// Koneksi ke database
$conn = new mysqli("localhost", "root", "", "db_novacart");

// Cek koneksi
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

// Query ambil kategori + jumlah produk
$sql = "
    SELECT 
        c.id_category, 
        c.name, 
        COUNT(p.id_product) AS total_product
    FROM category c
    LEFT JOIN product p 
        ON p.id_category = c.id_category
    GROUP BY c.id_category
";

$result = $conn->query($sql);

// Ambil data
$data = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

// Output JSON
echo json_encode($data);

// Tutup koneksi
$conn->close();
?>
