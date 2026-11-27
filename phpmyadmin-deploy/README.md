# 🗄️ Despliegue de phpMyAdmin Externo para Vercel

Este paquete permite desplegar **phpMyAdmin** en un servicio compatible con contenedores Docker (Railway, Render, Fly.io o VPS) configurado específicamente para ser **incrustado de forma segura en un `<iframe>` dentro de tu web de Vercel**, sin bloqueos de cookies ni de seguridad.

---

## 🛠️ ¿Por qué se requiere esta configuración especial?
1. **Directiva `$cfg['AllowThirdPartyFraming'] = true;`**: phpMyAdmin por defecto bloquea la carga en marcos (`X-Frame-Options: SAMEORIGIN`). Esta configuración lo habilita.
2. **Encabezados CSP `frame-ancestors`**: Limita el embebido **únicamente** a tu dominio de Vercel (`https://*.vercel.app`), protegiéndolo de ataques de Clickjacking.
3. **Cookies con `SameSite=None; Secure`**: Los navegadores modernos bloquean cookies en iframes cross-domain si no tienen `SameSite=None` y se transmiten por HTTPS. Este contenedor las configura automáticamente.

---

## 🚀 Opción 1: Despliegue en Railway (Recomendada - 3 Minutos)

1. Creá una cuenta en [Railway.app](https://railway.app/).
2. Hacé clic en **"New Project"** > **"Provision MySQL"** (si aún no tenés base de datos).
3. Hacé clic en **"New Service"** > **"GitHub Repo"** y seleccioná la carpeta `phpmyadmin-deploy` (o conectá tu repositorio).
4. En **Variables de entorno** del servicio phpMyAdmin agregá:
   - `PMA_HOST`: La variable `${{MySQL.MYSQLHOST}}` o el host de tu base de datos.
   - `PMA_PORT`: `${{MySQL.MYSQLPORT}}` o `3306`.
   - `PMA_BLOWFISH_SECRET`: `unso_ciberseguridad_pma_secret_key_32bytes_long!`
   - `ALLOWED_DOMAINS`: `https://*.vercel.app https://conexion-unso.vercel.app`
5. En **Settings** > **Networking**, hacé clic en **"Generate Domain"** para obtener tu URL HTTPS pública (ej: `https://unso-pma.up.railway.app`).
6. Copiá esa URL y ponela en tu web de Vercel en la página `/gestion-db`.

---

## 🚀 Opción 2: Despliegue en Render / Fly.io / VPS Docker

### Con Docker Compose en un VPS:
```bash
cd phpmyadmin-deploy
docker compose up -d
```

### Con Docker directamente:
```bash
docker build -t unso-phpmyadmin .
docker run -d -p 8080:80 \
  -e PMA_HOST=tu_host_mysql \
  -e PMA_PORT=3306 \
  -e PMA_BLOWFISH_SECRET=unso_ciberseguridad_pma_secret_key_32bytes_long! \
  -e ALLOWED_DOMAINS="https://*.vercel.app https://conexion-unso.vercel.app" \
  --name unso-pma unso-phpmyadmin
```

---

## 🔗 Conexión con tu Web en Vercel
Una vez que tengas tu URL de phpMyAdmin (ej: `https://unso-pma.up.railway.app`), ingresala en la página protegida `/gestion-db` de tu web en Vercel.
