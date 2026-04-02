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

// 🔥 cek login + admin
if (!isset($_SESSION['id_user'])) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Unauthorized"
    ]);
    exit;
}

// 🔥 optional: cek role admin
$id_user = $_SESSION['id_user'];
$roleCheck = $conn->query("SELECT role FROM users WHERE id_user = $id_user")->fetch_assoc();

if ($roleCheck['role'] !== 'admin') {
    http_response_code(403);
    echo json_encode([
        "success" => false,
        "message" => "Forbidden"
    ]);
    exit;
}

// 🔥 ambil data
$totalRevenue = $conn->query("SELECT SUM(grand_price) as total FROM orders")->fetch_assoc()['total'] ?? 0;

$totalOrders = $conn->query("SELECT COUNT(*) as total FROM orders")->fetch_assoc()['total'];

$totalUsers = $conn->query("SELECT COUNT(*) as total FROM users WHERE role = 'user'")->fetch_assoc()['total'];

$totalProducts = $conn->query("SELECT COUNT(*) as total FROM product")->fetch_assoc()['total'];

// response
echo json_encode([
    "success" => true,
    "data" => [
        "total_revenue" => (float)$totalRevenue,
        "total_orders" => (int)$totalOrders,
        "total_users" => (int)$totalUsers,
        "total_products" => (int)$totalProducts
    ]
]);

$conn->close();  

?> 