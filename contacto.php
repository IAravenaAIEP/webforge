<?php
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['estado' => 'error', 'mensaje' => 'Método no permitido.']);
    exit;
}
$nombre  = trim($_POST['nombre']  ?? '');
$email   = trim($_POST['email']   ?? '');
$mensaje = trim($_POST['mensaje'] ?? '');

if (empty($nombre) || empty($email) || empty($mensaje)) {
    http_response_code(400);
    echo json_encode(['estado' => 'error', 'mensaje' => 'Todos los campos son obligatorios.']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['estado' => 'error', 'mensaje' => 'El correo electrónico no es válido.']);
    exit;
}
$datos = [
    'nombre'  => htmlspecialchars($nombre),
    'email'   => htmlspecialchars($email),
    'mensaje' => htmlspecialchars($mensaje),
    'fecha'   => date('d/m/Y H:i'),
];
http_response_code(200);
echo json_encode([
    'estado'  => 'ok',
    'mensaje' => "Gracias, {$datos['nombre']}. Tu mensaje fue recibido el {$datos['fecha']}.",
]);
?>