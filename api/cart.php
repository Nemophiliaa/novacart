<?php
session_start();

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// koneksi DB
$conn = new mysqli("localhost", "root", "", "db_novacart");

if ($conn->connect_error) {
    echo json_encode([
        "success" => false,
        "message" => "Koneksi gagal"
    ]);
    exit;
}

// 🔥 CEK LOGIN
if (!isset($_SESSION['id_user'])) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Unauthorized"
    ]);
    exit;
}

$id_user = $_SESSION['id_user'];

// 🔥 ambil data cart + product + total_price
$stmt = $conn->prepare("
    SELECT 
        cart.id_cart,
        cart.id_product,
        cart.quantity,
        product.name,
        product.price,
        product.image,
        product.stock,
        (product.price * cart.quantity) AS total_price
    FROM cart
    JOIN product ON cart.id_product = product.id_product
    WHERE cart.id_user = ?
");

$stmt->bind_param("i", $id_user);
$stmt->execute();

$result = $stmt->get_result();

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

// response
echo json_encode([
    "success" => true,
    "data" => $data
]);

$conn->close();
?>