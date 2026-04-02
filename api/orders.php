<?php
session_start();

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");

// koneksi
$conn = new mysqli("localhost", "root", "", "db_novacart");

if ($conn->connect_error) {
    echo json_encode([
        "success" => false,
        "message" => "Koneksi gagal"
    ]);
    exit;
}

// cek login
if (!isset($_SESSION['id_user'])) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Unauthorized"
    ]);
    exit;
}

// 🔥 ambil order terbaru (limit 5 untuk dashboard)
$result = $conn->query("
    SELECT 
        o.id_order,
        o.payment_code,
        o.status,
        o.grand_price,
        o.created_at,
        u.username
    FROM orders o
    JOIN users u ON o.id_user = u.id_user
    ORDER BY o.created_at DESC
    LIMIT 5
");

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode([
    "success" => true,
    "data" => $data
]);

$conn->close();
?> 