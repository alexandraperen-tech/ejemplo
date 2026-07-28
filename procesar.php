<?php
// 1. Configuración de la conexión a la base de datos
$host     = "localhost";
$usuario  = "root";
$password = ""; // Contraseña de XAMPP (por defecto vacía)
$bd       = "logistica_express";

// Crear la conexión
$conexion = new mysqli($host, $usuario, $password, $bd);

// Verificar si hubo error al conectar
if ($conexion->connect_error) {
    die("Error de conexión a la base de datos: " . $conexion->connect_error);
}

// Configurar caracteres UTF-8
$conexion->set_charset("utf8");

// 2. Verificar que los datos vengan por POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // 3. Capturar campos desde el HTML
    $primer_nombre      = isset($_POST['primer_nombre']) ? trim($_POST['primer_nombre']) : '';
    $primer_apellido    = isset($_POST['primer_apellido']) ? trim($_POST['primer_apellido']) : '';
    $dpi_personal       = isset($_POST['dpi_personal']) ? trim($_POST['dpi_personal']) : (isset($_POST['dpi']) ? trim($_POST['dpi']) : '');
    $telefono_personal  = isset($_POST['telefono_personal']) ? trim($_POST['telefono_personal']) : '';
    $correo_personal    = isset($_POST['correo_personal']) ? trim($_POST['correo_personal']) : (isset($_POST['correo']) ? trim($_POST['correo']) : '');
    $modalidad_ruta     = isset($_POST['modalidad_ruta']) ? trim($_POST['modalidad_ruta']) : '';
    $modelo_vehiculo    = isset($_POST['modelo_vehiculo']) ? trim($_POST['modelo_vehiculo']) : (isset($_POST['vehiculo']) ? trim($_POST['vehiculo']) : '');
    $ruta_destino       = isset($_POST['ruta_destino']) ? trim($_POST['ruta_destino']) : '';
    $piloto_certificado = isset($_POST['piloto_certificado']) ? 1 : 0;

    // 4. Validación en el servidor
    if (!empty($primer_nombre) && !empty($primer_apellido) && !empty($dpi_personal) && 
        !empty($telefono_personal) && !empty($correo_personal) && !empty($modelo_vehiculo) && !empty($ruta_destino)) {

        // 5. Consulta SQL de inserción
        $sql = "INSERT INTO cotizaciones (primer_nombre, primer_apellido, dpi_personal, telefono_personal, correo_personal, modalidad_ruta, modelo_vehiculo, ruta_destino, piloto_certificado) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

        $stmt = $conexion->prepare($sql);

        if ($stmt) {
            $stmt->bind_param(
                "ssssssssi", 
                $primer_nombre, 
                $primer_apellido, 
                $dpi_personal, 
                $telefono_personal, 
                $correo_personal, 
                $modalidad_ruta, 
                $modelo_vehiculo, 
                $ruta_destino, 
                $piloto_certificado
            );

            // 6. Ejecutar inserción y desplegar mensaje de confirmación
            if ($stmt->execute()) {
                
                // Mensaje formateado
                $texto_confirmacion = "¡Muchas gracias, " . $primer_nombre . " " . $primer_apellido . "!\n\n"
                                    . "Tu solicitud para el vehículo [" . $modelo_vehiculo . "] "
                                    . "con destino a [" . $ruta_destino . "] ha sido registrada con éxito.\n\n"
                                    . "Nos pondremos en contacto al teléfono +502 " . $telefono_personal . " o al correo " . $correo_personal . ".";

                // Convertir a JSON seguro para JavaScript
                $mensaje_js = json_encode($texto_confirmacion, JSON_UNESCAPED_UNICODE);

                echo "<script>
                        alert($mensaje_js);
                        window.location.href = 'formulario.html';
                      </script>";
            } else {
                echo "Error al insertar el registro: " . $stmt->error;
            }

            $stmt->close();
        } else {
            echo "Error en la preparación de la consulta: " . $conexion->error;
        }

    } else {
        echo "<script>
                alert('Por favor completa todos los campos obligatorios.');
                window.history.back();
              </script>";
    }

    $conexion->close();

} else {
    header("Location: formulario.html");
    exit();
}
?>