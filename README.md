# 🛡️ CONEXIÓN UNSO | Ciberseguridad

> **Portal exclusivo y espacio de apoyo para estudiantes de la Licenciatura en Ciberseguridad de la Universidad Nacional Raúl Scalabrini Ortiz (UNSO).**

---

## 🚀 Características Principales

- **🎬 Presentación Oficial:** Video en formato panorámico 16:9 optimizado para computadoras y dispositivos móviles.
- **🐬 Laboratorio MySQL / Base de Datos:** Consola SQL interactiva en el navegador para practicar consultas `SELECT`, `INSERT`, `UPDATE` y filtros sin instalar XAMPP ni servidores locales.
- **🐉 Terminal Kali Linux:** Consola interactiva con comandos reales simulados (`nmap`, `ifconfig`, `ping`, `whois`, `ls`, etc.) y acceso al escritorio gráfico en la nube.
- **🌐 Calculadora de Subneteo IPv4:** Cálculo en tiempo real de máscaras de subred, wildcard, dirección de red, broadcast y rango de hosts utilizables por prefijo CIDR.
- **📈 Herramientas Integradas:**
  - phpMyAdmin
  - MySQL (DB-Fiddle)
  - Linux Terminal Web (JSLinux Alpine)
  - Scilab
  - GeoGebra (ideal para funciones y curvas elípticas de criptografía)
  - Excalidraw (pizarra virtual para diagramas de topología de red y firewalls)
- **📱 PWA & Mobile First:** Barra de navegación inferior táctil para celulares y soporte de instalación directa en la pantalla de inicio.

---

## 📂 Estructura del Proyecto

```text
conexion-unso/
├── index.html        # Estructura principal y laboratorios interactivos
├── manifest.json     # Manifiesto para Progressive Web App (PWA)
├── vercel.json       # Configuración optimizada para despliegue en Vercel
├── fotos/            # Video de presentación e imágenes institucionales
├── css/              # Estilos complementarios
└── js/               # Scripts y motores de interacción
```

---

## ⚡ Despliegue en Vercel (1 Clic)

Este proyecto está preparado para desplegarse instantáneamente en **[Vercel](https://vercel.com/)**:

1. Subí este repositorio a tu cuenta de **GitHub**.
2. Entrá a [Vercel Dashboard](https://vercel.com/dashboard) e iniciá sesión con GitHub.
3. Hacé clic en **"Add New..."** > **"Project"**.
4. Seleccioná el repositorio `conexion-unso` y hacé clic en **"Deploy"**.
5. ¡Listo! Vercel te dará una URL pública gratuita (por ejemplo: `conexion-unso.vercel.app`) con HTTPS y CDN global.

---

## 💻 Ejecución Local

Podés abrir directamente el archivo `index.html` en cualquier navegador web, o servirlo con Python:

```bash
python3 -m http.server 8080
```

Luego abrí [http://localhost:8080](http://localhost:8080) en tu navegador.
