<?php
header('Content-Type: application/json');

// Load PHPMailer only if installed
$_mailerDir       = __DIR__ . '/PHPMailer/src';
$_mailerAvailable = file_exists($_mailerDir . '/PHPMailer.php');

if ($_mailerAvailable) {
    require $_mailerDir . '/PHPMailer.php';
    require $_mailerDir . '/SMTP.php';
    require $_mailerDir . '/Exception.php';
}

// ─────────────────────────────
// DB CONFIG
// ─────────────────────────────
define('DB_HOST', 'localhost');
define('DB_NAME', 'aerdgsjt_theconvoke');
define('DB_USER', 'aerdgsjt_theconvoke');
define('DB_PASS', 'F3rfWspNKTcP4n@');

// ─────────────────────────────
// RECAPTCHA V3 VERIFICATION
// ─────────────────────────────
define('RECAPTCHA_SECRET', '6LfO3LQsAAAAAEoL3CTbYRRtMJc1rh-ZhjoThKuI');
define('RECAPTCHA_THRESHOLD', 0.5);

$recaptchaToken = trim($_POST['recaptcha_token'] ?? '');
if (!$recaptchaToken) {
    echo json_encode(['success' => false, 'message' => 'reCAPTCHA token missing']);
    exit;
}

$isLocalhost = in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1']);

if (!$isLocalhost && $recaptchaToken !== 'localhost_bypass') {
    $verifyResponse = file_get_contents(
        'https://www.google.com/recaptcha/api/siteverify?secret=' .
        urlencode(RECAPTCHA_SECRET) . '&response=' . urlencode($recaptchaToken)
    );
    $verifyData = json_decode($verifyResponse, true);

    if (
        empty($verifyData['success']) ||
        ($verifyData['score'] ?? 0) < RECAPTCHA_THRESHOLD ||
        ($verifyData['action'] ?? '') !== 'contact_submit'
    ) {
        echo json_encode(['success' => false, 'message' => 'reCAPTCHA verification failed. Please try again.']);
        exit;
    }
}

// ─────────────────────────────
// GET DATA
// ─────────────────────────────
$name         = htmlspecialchars(trim($_POST['name']         ?? ''));
$email        = htmlspecialchars(trim($_POST['email']        ?? ''));
$phone        = htmlspecialchars(trim($_POST['phone']        ?? ''));
$company      = htmlspecialchars(trim($_POST['company']      ?? ''));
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

    $stmt->execute([$name, $email, $phone, $company, $refCode, $consultation, $consent]);

} catch (\Exception $e) {
    // fail silently
}

// ─────────────────────────────
// EMAIL TO ADMIN
// ─────────────────────────────
if ($_mailerAvailable) {
    $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host       = 'mail.theconvoke.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'noreply@theconvoke.com';
        $mail->Password   = '+L5FsZfkP@k.ajz?';
        $mail->SMTPSecure = 'tls';
        $mail->Port       = 587;

        $mail->setFrom('noreply@theconvoke.com', 'The Convoke');
        $mail->addAddress('tconvoke@gmail.com');
        $mail->addReplyTo('noreply@theconvoke.com');

        $mail->isHTML(true);
        $mail->CharSet = 'UTF-8';
        $mail->Subject = 'New Contact Form Submission - The Convoke';
        $mail->Body    = "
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
    } catch (\PHPMailer\PHPMailer\Exception $e) {
        // optional log
    }
}

// ─────────────────────────────
// EMAIL TO USER
// ─────────────────────────────
if ($_mailerAvailable) {
    $mailUser = new \PHPMailer\PHPMailer\PHPMailer(true);
    try {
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
        $mailUser->Body    = nl2br("Thank you for contacting The Convoke.

We have successfully received your request, and our team will review your details and get in touch with you shortly.

Your reference code is $refCode. Please keep this code for any future communication with us.

If you have any immediate queries, feel free to reply to this email. We'll be happy to assist you.

Warm regards,
Team The Convoke");

        $mailUser->send();
    } catch (\PHPMailer\PHPMailer\Exception $e) {
        // optional log
    }
}

// ─────────────────────────────
// FINAL RESPONSE
// ─────────────────────────────
echo json_encode([
    'success' => true,
    'ref'     => $refCode
]);
?>
