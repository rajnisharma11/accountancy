<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request']);
    exit;
}

// ════════════════════════════════════════════════════
//  DETAILS
// ════════════════════════════════════════════════════
define('SMTP_USER', 'info@theconvoke.com');
define('SMTP_PASS', 'YOUR_APP_PASSWORD_HERE');
define('MAIL_TO',   'info@theconvoke.com');
// ════════════════════════════════════════════════════

// ── Gmail SMTP via SSL (no php.ini changes needed) ──
function smtp_send($to, $subject, $body) {
    $host = 'ssl://smtp.gmail.com';
    $port = 465;

    $socket = @fsockopen($host, $port, $errno, $errstr, 15);
    if (!$socket) {
        return ['ok' => false, 'err' => "Connection failed: $errstr ($errno)"];
    }

    $read = function() use ($socket) { return fgets($socket, 512); };
    $send = function($cmd) use ($socket) { fputs($socket, $cmd . "\r\n"); };

    $read(); // greeting

    $send('EHLO localhost');
    while ($line = $read()) {
        if ($line[3] === ' ') break;
    }

    $send('AUTH LOGIN');
    $read();
    $send(base64_encode(SMTP_USER));
    $read();
    $send(base64_encode(SMTP_PASS));
    $auth = $read();

    if (substr($auth, 0, 3) !== '235') {
        fclose($socket);
        return ['ok' => false, 'err' => 'Auth failed – check App Password'];
    }

    $send('MAIL FROM: <' . SMTP_USER . '>');
    $read();
    $send("RCPT TO: <$to>");
    $read();
    $send('DATA');
    $read();

    $send("From: The Convoke <" . SMTP_USER . ">");
    $send("To: <$to>");
    $send("Subject: $subject");
    $send("MIME-Version: 1.0");
    $send("Content-Type: text/plain; charset=UTF-8");
    $send("");
    $send($body);
    $send(".");
    $resp = $read();

    $send('QUIT');
    fclose($socket);

    return substr($resp, 0, 3) === '250'
        ? ['ok' => true]
        : ['ok' => false, 'err' => "Send failed: $resp"];
}

// ── Form data ──
$name    = htmlspecialchars(trim($_POST['name']    ?? ''));
$email   = htmlspecialchars(trim($_POST['email']   ?? ''));
$phone   = htmlspecialchars(trim($_POST['phone']   ?? ''));
$company = htmlspecialchars(trim($_POST['company'] ?? ''));

if (!$name || !$email) {
    echo json_encode(['success' => false, 'message' => 'Required fields missing']);
    exit;
}

// ── Generate 6-digit reference code ──
$refCode = str_pad(random_int(100000, 999999), 6, '0', STR_PAD_LEFT);

// ── Admin notification email ──
$adminSubject = 'New Contact Form Submission – The Convoke';
$adminBody  = "You have a new contact form submission:\r\n\r\n";
$adminBody .= "Name:           $name\r\n";
$adminBody .= "Email:          $email\r\n";
$adminBody .= "Phone:          " . ($phone ?: '-') . "\r\n";
$adminBody .= "Company:        " . ($company ?: '-') . "\r\n";
$adminBody .= "Reference Code: $refCode\r\n";

// ── User confirmation email ──
$userSubject = 'Thank you for contacting The Convoke';
$userBody  = "Thank you for contacting The Convoke.\r\n\r\n";
$userBody .= "We have successfully received your request, and our team will review your details and\r\n";
$userBody .= "get in touch with you shortly.\r\n\r\n";
$userBody .= "Your reference code is $refCode. Please keep this code for any future communication with us.\r\n\r\n";
$userBody .= "If you have any immediate queries, feel free to reply to this email. We'll be happy to assist.\r\n\r\n";
$userBody .= "Warm regards,\r\n";
$userBody .= "Team The Convoke";

// ── Save submission to file as fallback ──
function save_submission($name, $email, $phone, $company, $refCode) {
    $dir  = __DIR__ . '/submissions';
    if (!is_dir($dir)) mkdir($dir, 0755, true);
    $file = $dir . '/contacts.txt';
    $line = date('Y-m-d H:i:s') . " | $name | $email | $phone | $company | REF:$refCode\n";
    file_put_contents($file, $line, FILE_APPEND | LOCK_EX);
}

// ── Send admin notification ──
$adminResult = smtp_send(MAIL_TO, $adminSubject, $adminBody);

// ── Send user confirmation ──
$userResult = smtp_send($email, $userSubject, $userBody);

if ($adminResult['ok'] || $userResult['ok']) {
    echo json_encode(['success' => true, 'ref' => $refCode]);
} else {
    save_submission($name, $email, $phone, $company, $refCode);
    echo json_encode(['success' => true, 'ref' => $refCode]);
}
?>
