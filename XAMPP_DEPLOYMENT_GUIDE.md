# Sunrise Institute - XAMPP & Local Server Deployment Guide

This guide provides step-by-step instructions to export this repository to **GitHub** and deploy it on your local or remote **XAMPP Server** (Apache + MySQL/PHP).

---

## 🛠️ Prerequisites

Before starting, ensure you have installed:
1. **Node.js** (v18 or higher): [https://nodejs.org](https://nodejs.org)
2. **Git**: [https://git-scm.com](https://git-scm.com)
3. **XAMPP**: [https://www.apachefriends.org](https://www.apachefriends.org) (with Apache and MySQL enabled)

---

## 📦 Step 1: Export & Push to GitHub

1. Download or clone this repository to your local computer.
2. Initialize Git and commit all clean files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Sunrise Institute Website"
   ```
3. Create a new repository on **GitHub** (e.g., `sunrise-institute-website`).
4. Link your local repo and push:
   ```bash
   git remote add origin https://github.com/Neel1092/sunrise-institute-website.git
   git branch -M main
   git push -u origin main
   ```

---

## 🚀 Step 2: Build the Production Frontend

Open your terminal in the project directory and run:

```bash
# 1. Install dependencies
npm install

# 2. Build production static files
npm run build
```

This creates a `dist/` directory containing all optimized static HTML, JavaScript, CSS, and `.htaccess` assets.

---

## 🌐 Step 3: Deploy on XAMPP

You can deploy using **Option A (Node.js Backend)** or **Option B (PHP + MySQL Backend)**.

---

### Option A: Using Node.js Backend alongside XAMPP Apache (Recommended)

1. **Copy Static Files**:
   - Copy the contents of the `dist/` directory into your XAMPP `htdocs` folder:
     `C:\xampp\htdocs\sunrise-institute\`

2. **Start Node.js Backend**:
   - In your project root folder, start the production Express server:
     ```bash
     npm start
     ```
   - The Express backend runs on `http://localhost:3000`.

3. **Configure Apache Proxy in XAMPP** (Optional for `/api` requests):
   - In `C:\xampp\apache\conf\httpd.conf`, uncomment these lines to enable proxying:
     ```apache
     LoadModule proxy_module modules/mod_proxy.so
     LoadModule proxy_http_module modules/mod_proxy_http.so
     ```
   - In your `C:\xampp\htdocs\sunrise-institute\.htaccess`, enable proxy forwarding for API routes:
     ```apache
     RewriteRule ^api/(.*)$ http://localhost:3000/api/$1 [P,L]
     ```

4. **Access Website**:
   Open `http://localhost/sunrise-institute/` in your browser.

---

### Option B: Using XAMPP Native PHP & MySQL (phpMyAdmin)

If you prefer using XAMPP's built-in **MySQL** database instead of Node.js:

1. **Set Up Database in phpMyAdmin**:
   - Open XAMPP Control Panel and start **Apache** and **MySQL**.
   - Navigate to `http://localhost/phpmyadmin/`.
   - Click **Import** and upload the file `data/schema.sql` provided in this repo.
   - This creates the `sunrise_institute` database and `enquiries` table automatically.

2. **Deploy Website & PHP API**:
   - Copy all contents from `dist/` into `C:\xampp\htdocs\sunrise-institute\`.
   - Create a folder `api` inside `C:\xampp\htdocs\sunrise-institute\api\`.
   - Copy `php/api/enquiries.php` to `C:\xampp\htdocs\sunrise-institute\api\enquiries.php`.

3. **Verify Connection**:
   - Test submitting an enquiry on `http://localhost/sunrise-institute/`.
   - View submitted enquiries directly inside phpMyAdmin in the `enquiries` table!

---

## 📁 Key File Map

| Path | Purpose |
| :--- | :--- |
| `dist/` | Production compiled React application |
| `public/.htaccess` | Apache URL rewriting rule for SPA navigation & routing |
| `server.ts` | Express.js server & SQLite REST API |
| `php/api/enquiries.php` | Native PHP REST API script for XAMPP MySQL |
| `data/schema.sql` | MySQL database schema import script for phpMyAdmin |
| `src/` | TypeScript React source code |

---

## ❓ Troubleshooting & FAQs

- **Q: Page 404 when refreshing inner pages in XAMPP?**
  - **Fix**: Ensure `mod_rewrite` is enabled in `C:\xampp\apache\conf\httpd.conf` (`LoadModule rewrite_module modules/mod_rewrite.so`) and that `.htaccess` is present in `htdocs/sunrise-institute/`.

- **Q: CORS errors during API requests?**
  - **Fix**: Both `server.ts` and `php/api/enquiries.php` include `Access-Control-Allow-Origin: *` headers to permit requests from any local origin.

---

## 📄 License & Credits

Sunrise Institute Thane - All Rights Reserved.
