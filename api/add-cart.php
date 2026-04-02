<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// 🔥 HANDLE PREFLIGHT (WAJIB)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
// koneksi
$conn = new mysqli("localhost", "root", "", "db_novacart");

if ($conn->connect_error) {
    die(json_encode([
        "success" => false,
        "message" => "Koneksi gagal"
    ]));
}

// ambil input JSON
$data = json_decode(file_get_contents("php://input"), true);

$id_user = $data['id_user'] ?? null;
$id_product = $data['id_product'] ?? null;
$quantity = $data['quantity'] ?? 1;

// validasi
if (!$id_user || !$id_product) {
    echo json_encode([
        "success" => false,
        "message" => "Data tidak lengkap"
    ]);
    exit;
}

// 🔥 cek stock produk dulu
$cekStock = $conn->prepare("
    SELECT stock FROM product WHERE id_product = ?
");
$cekStock->bind_param("i", $id_product);
$cekStock->execute();
$stockResult = $cekStock->get_result();
$product = $stockResult->fetch_assoc();

if (!$product || $product['stock'] <= 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Stok habis"
    ]);
    exit;
}

// cek apakah sudah ada di cart
$check = $conn->prepare("
    SELECT quantity FROM cart 
    WHERE id_user = ? AND id_product = ?
");
$check->bind_param("ii", $id_user, $id_product);
$check->execute();
$result = $check->get_result();

if ($result->num_rows > 0) {
    // kalau sudah ada → update quantity
    $row = $result->fetch_assoc();
    $newQty = $row['quantity'] + $quantity;

    $update = $conn->prepare("
        UPDATE cart SET quantity = ? 
        WHERE id_user = ? AND id_product = ?
    ");
    $update->bind_param("iii", $newQty, $id_user, $id_product);
    $update->execute();

    echo json_encode([
        "success" => true,
        "message" => "Quantity diperbarui"
    ]);

} else {
    // kalau belum → insert baru
    $insert = $conn->prepare("
        INSERT INTO cart (id_user, id_product, quantity)
        VALUES (?, ?, ?)
    ");
    $insert->bind_param("iii", $id_user, $id_product, $quantity);
    $insert->execute();

    echo json_encode([
        "success" => true,
        "message" => "Produk ditambahkan ke cart"
    ]);
}

$conn->close();
?>