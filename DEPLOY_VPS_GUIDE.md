# 🚀 Panduan Lengkap Deployment Kotak Buku ke VPS (Ubuntu / Debian / CentOS)

Panduan langkah demi langkah untuk men-deploy website **Kotak Buku** ke VPS Anda menggunakan **Nginx + PHP 8.x + MariaDB / MySQL**.

---

## 📋 Prasyarat di VPS
Pastikan VPS Anda sudah terpasang:
- **Web Server**: Nginx (atau Apache)
- **PHP**: PHP 8.0 / 8.1 / 8.2 / 8.3 dengan ekstensi `php-fpm`, `php-mysql`, `php-pdo`, `php-mbstring`
- **Database**: MariaDB 10.x atau MySQL 8.x

---

## 🛠️ Langkah 1: Upload Berkas ke VPS

Upload seluruh folder proyek `kotak-buku` ke direktori web VPS Anda (misalnya `/var/www/kotakbuku`):

```bash
# Dari komputer lokal Anda (menggunakan rsync atau scp):
rsync -avz /Users/asrianti/.gemini/antigravity/scratch/kotak-buku/ user@IP_VPS_ANDA:/var/www/kotakbuku/

# Set permission pemilik web server:
sudo chown -R www-data:www-data /var/www/kotakbuku
sudo chmod -R 755 /var/www/kotakbuku
```

---

## 🗄️ Langkah 2: Setup Database MariaDB / MySQL & Import Data

Masuk ke terminal VPS Anda dan jalankan perintah berikut:

1. **Masuk ke MySQL / MariaDB**:
   ```bash
   sudo mysql -u root -p
   ```

2. **Buat Database dan User Khusus**:
   ```sql
   CREATE DATABASE IF NOT EXISTS kotakbuku CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER IF NOT EXISTS 'kotakbuku_user'@'localhost' IDENTIFIED BY 'PasswordKuatAnda123!';
   GRANT ALL PRIVILEGES ON kotakbuku.* TO 'kotakbuku_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

3. **Import Data Asli (124+ Buku & Kategori)**:
   ```bash
   mysql -u kotakbuku_user -p kotakbuku < /var/www/kotakbuku/database/kotakbuku.sql
   ```

---

## ⚙️ Langkah 3: Konfigurasi File Koneksi Database (`api/config.php`)

Sesuaikan kredensial database di `/var/www/kotakbuku/api/config.php` atau atur via environment variable:

```php
// /var/www/kotakbuku/api/config.php
$DB_HOST = getenv('DB_HOST') ?: '127.0.0.1';
$DB_PORT = getenv('DB_PORT') ?: '3306';
$DB_NAME = getenv('DB_NAME') ?: 'kotakbuku';
$DB_USER = getenv('DB_USER') ?: 'kotakbuku_user';
$DB_PASS = getenv('DB_PASS') !== false ? getenv('DB_PASS') : 'PasswordKuatAnda123!';
```

---

## 🌐 Langkah 4: Konfigurasi Nginx Web Server

Buat file konfigurasi virtual host baru di `/etc/nginx/sites-available/kotakbuku`:

```bash
sudo nano /etc/nginx/sites-available/kotakbuku
```

Tempel konfigurasi berikut (ganti `domainanda.com` dengan domain atau IP VPS Anda):

```nginx
server {
    listen 80;
    server_name domainanda.com www.domainanda.com;
    root /var/www/kotakbuku;
    index index.html index.php;

    # Gzip Compression untuk Performa Cepat
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Handle PHP API Requests
    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock; # Sesuaikan dengan versi PHP VPS Anda (misal php8.1-fpm.sock)
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        include fastcgi_params;
    }

    # Static caching untuk CSS, JS & Fonts
    location ~* \.(css|js|jpg|jpeg|png|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }

    location ~ /\.ht {
        deny all;
    }
}
```

Aktifkan konfigurasi Nginx dan restart service:

```bash
sudo ln -s /etc/nginx/sites-available/kotakbuku /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## 🔒 Langkah 5: Pasang SSL Gratis (HTTPS) dengan Certbot

Amankan domain website dengan sertifikat SSL gratis dari Let's Encrypt:

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d domainanda.com -d www.domainanda.com
```

---

## ✅ Langkah 6: Verifikasi & Selesai

Buka website Anda di browser:
- `https://domainanda.com`
- Buka etalase untuk melihat 124+ buku dari tabel `BUKU`.
- Coba login dengan akun admin `asrianti@gmail.com` atau anggota terdaftar.
- Lakukan penambahan buku baru di Admin Studio untuk memastikan data tersimpan langsung ke tabel `BUKU` di database MySQL!
