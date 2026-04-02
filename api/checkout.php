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

// 🔥 cek login
if (!isset($_SESSION['id_user'])) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Unauthorized"
    ]);
    exit;
}

$id_user = $_SESSION['id_user'];

// ambil data dari frontend
$data = json_decode(file_get_contents("php://input"), true);

$recipient_name = $data['fullname'] ?? null;
$recipient_phone = $data['phone'] ?? null;
$recipient_address = $data['address'] ?? null;
$recipient_city = $data['city'] ?? null;
$recipient_postal = $data['postal'] ?? null;

// validasi
if (!$recipient_name || !$recipient_phone || !$recipient_address || !$recipient_city || !$recipient_postal) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Data pengiriman tidak lengkap"
    ]);
    exit;
}

// 🔥 ambil cart user
$stmt = $conn->prepare("
    SELECT cart.id_product, cart.quantity, product.price, product.stock
    FROM cart
    JOIN product ON cart.id_product = product.id_product
    WHERE cart.id_user = ?
");
$stmt->bind_param("i", $id_user);
$stmt->execute();
$result = $stmt->get_result();

$cart_items = [];
$grand_total = 0;

while ($row = $result->fetch_assoc()) {
    // cek stok
    if ($row['stock'] < $row['quantity']) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Stok tidak mencukupi"
        ]);
        exit;
    }

    $row['total_price'] = $row['price'] * $row['quantity'];
    $grand_total += $row['total_price'];

    $cart_items[] = $row;
}

if (count($cart_items) === 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Keranjang kosong"
    ]);
    exit;
}

// ✅ Generate payment_code otomatis: NC- + tanggal hari ini (Ymd)
$payment_code = "NC-" . date("Ymd");

// 🔥 START TRANSACTION
$conn->begin_transaction();

try {

    // 1. insert ke orders
    $insertOrder = $conn->prepare("
        INSERT INTO orders (
            id_user, payment_code, grand_price, 
            recipient_name, recipient_phone, 
            recipient_address, recipient_city, recipient_postal
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $insertOrder->bind_param(
        "isdsssss",
        $id_user,
        $payment_code,
        $grand_total,
        $recipient_name,
        $recipient_phone,
        $recipient_address,
        $recipient_city,
        $recipient_postal
    );

    $insertOrder->execute();

    // ambil id_order terakhir
    $id_order = $conn->insert_id;

    // 2. insert ke order_items
    $insertItem = $conn->prepare("
        INSERT INTO order_items (id_order, id_product, quantity, price)
        VALUES (?, ?, ?, ?)
    ");

    foreach ($cart_items as $item) {
        $insertItem->bind_param(
            "iiid",
            $id_order,
            $item['id_product'],
            $item['quantity'],
            $item['price']
        );
        $insertItem->execute();

        // 🔥 OPTIONAL (bonus): kurangi stok
        $updateStock = $conn->prepare("
            UPDATE product SET stock = stock - ?
            WHERE id_product = ?
        ");
        $updateStock->bind_param("ii", $item['quantity'], $item['id_product']);
        $updateStock->execute();
    }

    // 3. hapus cart
    $deleteCart = $conn->prepare("DELETE FROM cart WHERE id_user = ?");
    $deleteCart->bind_param("i", $id_user);
    $deleteCart->execute();

    // commit
    $conn->commit();

    echo json_encode([
        "success" => true,
        "message" => "Checkout berhasil",
        "id_order" => $id_order
    ]);

} catch (Exception $e) {
    $conn->rollback();

    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Checkout gagal"
    ]);
}

$conn->close();
?>