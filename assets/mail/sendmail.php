<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $message = $_POST['message'];

    $mail = new PHPMailer(true);

    try {

        // Configuración SMTP Gmail
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'tucorreo@gmail.com';
        $mail->Password   = 'TU_APP_PASSWORD';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        // Remitente
        $mail->setFrom('tucorreo@gmail.com', 'Portafolio Web');

        // Destinatario
        $mail->addAddress('tucorreo@gmail.com');

        // Contenido
        $mail->isHTML(true);
        $mail->Subject = 'Nuevo mensaje desde el portafolio';

        $mail->Body = "
            <h3>Nuevo mensaje recibido</h3>

            <p><strong>Nombre:</strong> {$name}</p>
            <p><strong>Correo:</strong> {$email}</p>
            <p><strong>Teléfono:</strong> {$phone}</p>
            <p><strong>Mensaje:</strong><br>{$message}</p>
        ";

        $mail->send();

        echo json_encode([
            "status" => "success",
            "message" => "Mensaje enviado correctamente"
        ]);

    } catch (Exception $e) {

        echo json_encode([
            "status" => "error",
            "message" => $mail->ErrorInfo
        ]);
    }
}