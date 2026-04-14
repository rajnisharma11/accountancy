<?php
header('Content-Type: application/json');

require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';
require 'PHPMailer/src/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// ─────────────────────────────
// DB CONFIG
// ─────────────────────────────
define('DB_HOST', 'localhost');
define('DB_NAME', 'aerdgsjt_theconvoke');
define('DB_USER', 'aerdgsjt_theconvoke');
define('DB_PASS', 'F3rfWspNKTcP4n@'); // replace

// ─────────────────────────────
// GET DATA
// ─────────────────────────────
$name    = htmlspecialchars(trim($_POST['name'] ?? ''));
$email   = htmlspecialchars(trim($_POST['email'] ?? ''));
$phone   = htmlspecialchars(trim($_POST['phone'] ?? ''));
$company = htmlspecialchars(trim($_POST['company'] ?? ''));
$consultation = htmlspecialchars(trim($_POST['consultation'] ?? 'No'));
$consent      = isset($_POST['consent']) ? 1 : 0;

if (!$name || !$email) {
    echo json_encode(['success' => false, 'message' => 'Required fields missing']);
    exit;
}

// ─────────────────────────────
// REF CODE
// ─────────────────────────────
$refCode = str_pad(random_int(100000, 999999), 6, '0', STR_PAD_LEFT);

// ─────────────────────────────
// SAVE TO DB
// ─────────────────────────────
try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $stmt = $pdo->prepare("
        INSERT INTO contact_submissions (name, email, phone, company, ref_code, consultation, consent)
VALUES (?, ?, ?, ?, ?, ?, ?)
    ");

    $stmt->execute([
    $name,
    $email,
    $phone,
    $company,
    $refCode,
    $consultation,
    $consent
]);

} catch (Exception $e) {
    // fail silently (optional log)
}

// ─────────────────────────────
// EMAIL TO ADMIN (YOUR OLD FLOW)
// ─────────────────────────────
$mail = new PHPMailer(true);

try {
    // SMTP config (UNCHANGED)
    $mail->isSMTP();
    $mail->Host       = 'mail.theconvoke.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'noreply@theconvoke.com';
    $mail->Password   = '+L5FsZfkP@k.ajz?';
    $mail->SMTPSecure = 'tls';
    $mail->Port       = 587;

    // Email setup (UNCHANGED)
    $mail->setFrom('noreply@theconvoke.com', 'The Convoke');
    //$mail->addAddress('pk.parshar91@gmail.com');
    $mail->addAddress('tconvoke@gmail.com');
    $mail->addReplyTo('noreply@theconvoke.com');

    $mail->isHTML(true);
    $mail->CharSet = 'UTF-8';
    $mail->Subject = 'New Contact Form Submission - The Convoke';

    $mail->Body = "
    <h2>New Contact Form Submission</h2>
    <table cellpadding='6'>
    <tr><td><strong>Name:</strong></td><td>$name</td></tr>
    <tr><td><strong>Email:</strong></td><td>$email</td></tr>
    <tr><td><strong>Phone:</strong></td><td>$phone</td></tr>
    <tr><td><strong>Company:</strong></td><td>$company</td></tr>
    <tr><td><strong>Reference Code:</strong></td><td>$refCode</td></tr>
    <tr><td><strong>Consultation:</strong></td><td>$consultation</td></tr>
    <tr><td><strong>Consent:</strong></td><td>" . ($consent ? 'Yes' : 'No') . "</td></tr>
    </table>
    ";

    $mail->send();

} catch (Exception $e) {
    // optional log
}

// ─────────────────────────────
// EMAIL TO USER (NEW)
// ─────────────────────────────
$mailUser = new PHPMailer(true);

try {
    // SAME SMTP config
    $mailUser->isSMTP();
    $mailUser->Host       = 'mail.theconvoke.com';
    $mailUser->SMTPAuth   = true;
    $mailUser->Username   = 'noreply@theconvoke.com';
    $mailUser->Password   = '+L5FsZfkP@k.ajz?';
    $mailUser->SMTPSecure = 'tls';
    $mailUser->Port       = 587;

    $mailUser->setFrom('noreply@theconvoke.com', 'The Convoke');
    $mailUser->addAddress($email);
    $mailUser->addReplyTo('noreply@theconvoke.com');

    $mailUser->isHTML(true);
    $mailUser->CharSet = 'UTF-8';
    $mailUser->Subject = 'Thank you for contacting The Convoke';

  $mailUser->Body = nl2br("Thank you for contacting The Convoke.

We have successfully received your request, and our team will review your details and get in touch with you shortly.

Your reference code is $refCode. Please keep this code for any future communication with us.

If you have any immediate queries, feel free to reply to this email. We'll be happy to assist you.

Warm regards,
Team The Convoke");

    $mailUser->send();

} catch (Exception $e) {
    // optional log
}

// ─────────────────────────────
// FINAL RESPONSE
// ─────────────────────────────
echo json_encode([
    'success' => true,
    'ref' => $refCode
]);
?>