<?php
/**
 * Sunrise Institute - XAMPP PHP API Endpoint
 * Handles enquiry submissions and retrievals with MySQL
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database Connection Settings (Default XAMPP credentials)
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "sunrise_institute";

try {
    $conn = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $user, $pass);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed: " . $e->getMessage()]);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    // Fetch all enquiries
    $stmt = $conn->prepare("SELECT * FROM enquiries ORDER BY created_at DESC");
    $stmt->execute();
    $enquiries = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(["success" => true, "count" => count($enquiries), "data" => $enquiries]);
    exit();
}

if ($method === 'POST') {
    // Read JSON payload
    $input = json_decode(file_get_contents("php://input"), true);

    if (empty($input['full_name']) || empty($input['email']) || empty($input['phone'])) {
        http_response_code(400);
        echo json_encode(["error" => "Full name, email, and phone number are required."]);
        exit();
    }

    $ref_id = "SUN-" . rand(1000, 9999);
    $full_name = trim($input['full_name']);
    $email = trim($input['email']);
    $phone = trim($input['phone']);
    $course = isset($input['course_interest']) ? trim($input['course_interest']) : "General Enquiry";
    $mode = isset($input['learning_mode']) ? trim($input['learning_mode']) : "Classroom Training (Thane)";
    $time = isset($input['preferred_time']) ? trim($input['preferred_time']) : "Morning Batch (10 AM - 1 PM)";
    $message = isset($input['message']) ? trim($input['message']) : "";

    $sql = "INSERT INTO enquiries (reference_id, full_name, email, phone, course_interest, learning_mode, preferred_time, message) 
            VALUES (:ref_id, :full_name, :email, :phone, :course, :mode, :time, :message)";
    
    $stmt = $conn->prepare($sql);
    $success = $stmt->execute([
        ':ref_id' => $ref_id,
        ':full_name' => $full_name,
        ':email' => $email,
        ':phone' => $phone,
        ':course' => $course,
        ':mode' => $mode,
        ':time' => $time,
        ':message' => $message
    ]);

    if ($success) {
        echo json_encode([
            "success" => true,
            "message" => "Enquiry submitted successfully!",
            "reference_id" => $ref_id,
            "data" => [
                "reference_id" => $ref_id,
                "full_name" => $full_name,
                "email" => $email,
                "phone" => $phone,
                "course_interest" => $course,
                "learning_mode" => $mode
            ]
        ]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Failed to save enquiry."]);
    }
    exit();
}
?>
