<?php
session_start();

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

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

// cek login
if (!isset($_SESSION['id_user'])) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Unauthorized"
    ]);
    exit;
}

$id_user = $_SESSION['id_user'];

// ambil id_order dari query
$id_order = $_GET['id'] ?? null;

if (!$id_order) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "ID order tidak ada"
    ]);
    exit;
}

// ambil order
$stmt = $conn->prepare("
    SELECT id_order, payment_code, grand_price, status, created_at
    FROM orders
    WHERE id_order = ? AND id_user = ?
");

$stmt->bind_param("ii", $id_order, $id_user);
$stmt->execute();
$result = $stmt->get_result();

$order = $result->fetch_assoc();

if (!$order) {
    http_response_code(404);
    echo json_encode([
        "success" => false,
        "message" => "Order tidak ditemukan"
    ]);
    exit;
}

// ambil items
$itemStmt = $conn->prepare("
    SELECT 
        oi.quantity,
        oi.price,
        p.name,
        p.image
    FROM order_items oi
    JOIN product p ON oi.id_product = p.id_product
    WHERE oi.id_order = ?
");

$itemStmt->bind_param("i", $id_order);
$itemStmt->execute();
$itemResult = $itemStmt->get_result();

$items = [];

while ($row = $itemResult->fetch_assoc()) {
    $row['total_price'] = $row['price'] * $row['quantity'];
    $items[] = $row;
}

// response
echo json_encode([
    "success" => true,
    "data" => [
        "order" => $order,
        "items" => $items
    ]
]);

$conn->close();
?> 