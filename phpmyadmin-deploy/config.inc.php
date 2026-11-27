<?php
/**
 * Configuración de phpMyAdmin para Conexión UNSO
 * Optimizada para ser incrustada de forma segura en iframe desde Vercel
 */

// 1. Clave secreta Blowfish para encriptar cookies de sesión (mínimo 32 caracteres)
$cfg['blowfish_secret'] = getenv('PMA_BLOWFISH_SECRET') ?: 'unso_ciberseguridad_pma_secret_key_32bytes_long!';

// 2. Permitir ser incrustado en iframe desde sitios autorizados
$cfg['AllowThirdPartyFraming'] = true;

// 3. Configuración estricta de cookies para iframes Cross-Origin (HTTPS obligatorio)
// Para que Chrome, Safari, Firefox y Edge mantengan la sesión dentro del iframe en Vercel
ini_set('session.cookie_samesite', 'None');
ini_set('session.cookie_secure', '1');
ini_set('session.cookie_httponly', '1');

// En versiones modernas de phpMyAdmin (5.x+)
$cfg['CookieSameSite'] = 'None';

// 4. Encabezados de Seguridad (CSP y Frame Ancestors)
$allowedDomains = getenv('ALLOWED_DOMAINS') ?: 'https://*.vercel.app https://conexion-unso.vercel.app http://localhost:3000 http://localhost:8080';
header("Content-Security-Policy: frame-ancestors 'self' $allowedDomains;");
header_remove("X-Frame-Options"); // Asegurar que no se envíe SAMEORIGIN

// 5. Configuración del Servidor MySQL / MariaDB
$i = 1;

// Autenticación por cookie (solicita usuario y contraseña de MySQL)
$cfg['Servers'][$i]['auth_type'] = 'cookie';

// Host y puerto de la base de datos MySQL/MariaDB (leído desde variable de entorno)
$cfg['Servers'][$i]['host'] = getenv('PMA_HOST') ?: 'mysql';
$cfg['Servers'][$i]['port'] = getenv('PMA_PORT') ?: '3306';

// Opcional: Soporte SSL para bases de datos en la nube (Aiven, Supabase, AWS RDS, etc.)
if (getenv('MYSQL_SSL') === 'true') {
    $cfg['Servers'][$i]['ssl'] = true;
    $cfg['Servers'][$i]['ssl_verify'] = false;
}

// Configuración de interfaz
$cfg['Servers'][$i]['compress'] = false;
$cfg['Servers'][$i]['AllowNoPassword'] = false;

// 6. Opciones generales de phpMyAdmin
$cfg['UploadDir'] = '';
$cfg['SaveDir'] = '';
$cfg['ShowPhpInfo'] = false;
$cfg['ShowServerInfo'] = true;
$cfg['SendErrorReports'] = 'never';
