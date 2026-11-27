<?php
/**
 * Configuración personalizada de phpMyAdmin para Conexión UNSO
 * Montada en /etc/phpmyadmin/config.user.inc.php
 */

// 1. Permitir incrustación en <iframe> desde Vercel
$cfg['AllowThirdPartyFraming'] = true;

// 2. Soporte para cookies Cross-Origin (SameSite=None; Secure)
$cfg['CookieSameSite'] = 'None';
$cfg['CookieSecure'] = true;

ini_set('session.cookie_samesite', 'None');
ini_set('session.cookie_secure', '1');
ini_set('session.cookie_httponly', '1');

// 3. Encabezados Content-Security-Policy y descarte de X-Frame-Options
$allowedDomains = getenv('ALLOWED_DOMAINS') ?: 'https://*.vercel.app https://conexion-unso.vercel.app http://localhost:3000';
header("Content-Security-Policy: frame-ancestors 'self' $allowedDomains;");
header_remove("X-Frame-Options");

// 4. Configuración de servidor y autenticación
$i = 1;
$cfg['Servers'][$i]['auth_type'] = 'cookie';
$cfg['Servers'][$i]['AllowNoPassword'] = true;

if (getenv('PMA_HOST')) {
    $cfg['Servers'][$i]['host'] = getenv('PMA_HOST');
}
if (getenv('PMA_PORT')) {
    $cfg['Servers'][$i]['port'] = getenv('PMA_PORT');
}
if (getenv('PMA_ARBITRARY') === '1' || getenv('PMA_ARBITRARY') === 'true') {
    $cfg['AllowArbitraryServer'] = true;
}
