<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$conn = new mysqli("localhost", "root", "", "db_novacart");

if ($conn->connect_error) {
    die(json_encode([
        "success" => false,
        "message" => "Koneksi gagal"
    ]));
}

// ambil data JSON
$data = json_decode(file_get_contents("php://input"), true);

$username = $data['username'] ?? null;
$email = $data['email'] ?? null;
$password = $data['password'] ?? null;

// validasi
if (!$username || !$email || !$password) {
    echo json_encode([
        "success" => false,
        "message" => "Data tidak lengkap"
    ]);
    exit;
}

// cek email
$check = $conn->prepare("SELECT id_user FROM users WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
$result = $check->get_result();

if ($result->num_rows > 0) {
    echo json_encode([
        "success" => false,
        "message" => "Email sudah terdaftar"
    ]);
    exit;
}

// hash
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// insert
$stmt = $conn->prepare("
    INSERT INTO users (username, email, password) VALUES (?, ?, ?)
");
$stmt->bind_param("sss", $username, $email, $hashedPassword);
$stmt->execute();

echo json_encode([
    "success" => true,
    "message" => "Registrasi berhasil"
]);

$conn->close();
?>