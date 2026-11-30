FROM php:8.3-apache

WORKDIR /var/www/html

COPY --chown=www-data:www-data . /var/www/html/

RUN mkdir -p /var/www/html/game-saves \
    && chown www-data:www-data /var/www/html/game-saves \
    && chmod 750 /var/www/html/game-saves

EXPOSE 80
