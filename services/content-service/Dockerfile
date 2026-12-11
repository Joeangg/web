FROM php:8.3-cli-alpine

RUN apk add --no-cache git unzip libzip-dev oniguruma-dev \
    && docker-php-ext-install pdo_mysql mbstring zip

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html
COPY composer.json ./
RUN composer install --no-dev --no-scripts --no-autoloader --prefer-dist

COPY . .
RUN mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views bootstrap/cache \
    && composer dump-autoload --optimize

EXPOSE 8001
CMD ["sh", "-c", "until php artisan migrate --seed --force; do echo 'Waiting for db_content...'; sleep 3; done; php artisan serve --host=0.0.0.0 --port=8001"]
