<?php
session_start();

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// handle preflight (WAJIB)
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

// ambil data JSON
$data = json_decode(file_get_contents("php://input"), true);

$email = $data['email'] ?? null;
$password = $data['password'] ?? null;

// ambil user berdasarkan email
$stmt = $conn->prepare("
    SELECT id_user, username, email, password, role 
    FROM users 
    WHERE email = ?
");

$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

$user = $result->fetch_assoc();

if (!$user) {
    // email tidak ditemukan
    http_response_code(404);
    echo json_encode([
        "message" => "Email tidak ditemukan"
    ]);
    exit;
}

// cek password
if (!password_verify($password, $user['password'])) {
    // password salah
    http_response_code(401);
    echo json_encode([
        "message" => "Password salah"
    ]);
    exit;
}

// 🔥 SET SESSION (INI YANG PENTING)
$_SESSION['id_user'] = $user['id_user'];
$_SESSION['email'] = $user['email'];
$_SESSION['role'] = $user['role'];

// response sukses
echo json_encode([
    "success" => true,
    "message" => "Login berhasil",
    "data" => [
        "id_user" => $user['id_user'],
        "username" => $user['username'],
        "email" => $user['email'],
        "role" => $user['role']
    ]
]);

$conn->close();
?>