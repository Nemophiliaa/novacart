<?php
session_start();

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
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

// ambil input
$data = json_decode(file_get_contents("php://input"), true);
$id_cart = $data['id_cart'] ?? null;

if (!$id_cart) {
    echo json_encode([
        "success" => false,
        "message" => "ID cart tidak ditemukan"
    ]);
    exit;
}

// 🔥 delete dengan validasi user
$stmt = $conn->prepare("
    DELETE FROM cart 
    WHERE id_cart = ? AND id_user = ?
");

$stmt->bind_param("ii", $id_cart, $id_user);
$stmt->execute();

if ($stmt->affected_rows > 0) {
    echo json_encode([
        "success" => true,
        "message" => "Item berhasil dihapus"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Item tidak ditemukan"
    ]);
}

$conn->close();
?>