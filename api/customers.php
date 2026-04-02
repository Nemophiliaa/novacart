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

// cek login + admin
if (!isset($_SESSION['id_user']) || $_SESSION['role'] !== 'admin') {
    http_response_code(403);
    echo json_encode([
        "success" => false,
        "message" => "Forbidden"
    ]);
    exit;
}

// ✅ JOIN + COUNT orders
$query = "
    SELECT 
        u.id_user,
        u.username,
        u.email,
        u.role,
        u.created_at,
        COUNT(o.id_order) AS total_order
    FROM users u
    LEFT JOIN orders o ON u.id_user = o.id_user
    WHERE u.role = 'user'
    GROUP BY u.id_user
    ORDER BY u.created_at DESC
";

$result = $conn->query($query);

$customers = [];

while ($row = $result->fetch_assoc()) {
    $customers[] = $row;
}

// response
echo json_encode([
    "success" => true,
    "data" => $customers
]);

$conn->close();
?>