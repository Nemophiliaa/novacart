<?php
session_start();

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");

// cek apakah ada session
if (isset($_SESSION['id_user'])) {
    echo json_encode([
        "logged_in" => true,
        "data" => [
            "id_user" => $_SESSION['id_user'],
            "email" => $_SESSION['email'],
            "role" => $_SESSION['role']
        ]
    ]);
} else {
    echo json_encode([
        "logged_in" => false
    ]);
}
?> 