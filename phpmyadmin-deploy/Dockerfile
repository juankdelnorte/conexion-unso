FROM phpmyadmin:apache

LABEL maintainer="Conexion UNSO - Ciberseguridad"
LABEL description="Contenedor phpMyAdmin optimizado para ser incrustado en iframe desde Vercel en Railway/Render/VPS"

# Activar módulo headers de Apache para manipular CSP y Frame-Options
RUN a2enmod headers

# Configurar PHP para admitir cookies SameSite=None y Secure (obligatorio para iframes de terceros)
RUN echo "session.cookie_samesite = None" > /usr/local/etc/php/conf.d/samesite-cookies.ini && \
    echo "session.cookie_secure = On" >> /usr/local/etc/php/conf.d/samesite-cookies.ini && \
    echo "session.cookie_httponly = On" >> /usr/local/etc/php/conf.d/samesite-cookies.ini && \
    echo "upload_max_filesize = 64M" >> /usr/local/etc/php/conf.d/samesite-cookies.ini && \
    echo "post_max_size = 64M" >> /usr/local/etc/php/conf.d/samesite-cookies.ini

# Configuración personalizada de Apache para permitir framing desde Vercel
RUN echo '<Directory "/var/www/html">' > /etc/apache2/conf-available/pma-iframe.conf && \
    echo '    Header unset X-Frame-Options' >> /etc/apache2/conf-available/pma-iframe.conf && \
    echo '    Header always unset X-Frame-Options' >> /etc/apache2/conf-available/pma-iframe.conf && \
    echo '    Header always set Content-Security-Policy "frame-ancestors '\''self'\'' https://*.vercel.app https://conexion-unso.vercel.app http://localhost:3000 http://localhost:8080;"' >> /etc/apache2/conf-available/pma-iframe.conf && \
    echo '</Directory>' >> /etc/apache2/conf-available/pma-iframe.conf && \
    a2enconf pma-iframe

# Copiar archivos de configuración de phpMyAdmin
COPY config.inc.php /etc/phpmyadmin/config.inc.php
COPY config.inc.php /var/www/html/config.inc.php
COPY config.user.inc.php /etc/phpmyadmin/config.user.inc.php
COPY config.user.inc.php /var/www/html/config.user.inc.php

# Railway y contenedores usan el puerto 80 por defecto para Apache
ENV PORT=80
EXPOSE 80
