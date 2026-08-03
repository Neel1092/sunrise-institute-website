# Sunrise Institute Website

Official web platform for **Sunrise Institute** (Thane & Mumbai), specializing in Ethical Hacking, Cybersecurity, Full Stack Web Development, Python Data Science, and Cloud Security.

---

## 🚀 Deployment Options

- **Local / Node.js**: Run with `npm run dev` or build with `npm run build` and `npm start`.
- **XAMPP Server (Apache + MySQL / PHP)**: See the complete step-by-step guide in [XAMPP_DEPLOYMENT_GUIDE.md](./XAMPP_DEPLOYMENT_GUIDE.md).

---

## 🚀 Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide React Icons
- **Backend**: Express.js (Node.js) with Vite middleware (or optional PHP API for XAMPP)
- **Database**: SQLite (`data/sunrise_institute.sqlite`) or MySQL (`data/schema.sql` for XAMPP phpMyAdmin)
- **Build Tooling**: Vite & esbuild

---

## 📁 Clean Directory Structure

```text
├── data/                       # Database files & MySQL schema for phpMyAdmin
│   └── schema.sql              # Import script for XAMPP phpMyAdmin
├── php/                        # Optional PHP backend scripts for XAMPP
│   └── api/enquiries.php       # Native PHP enquiry endpoint
├── public/                     # Static public assets
│   └── .htaccess               # Apache SPA routing rules for XAMPP
├── src/                        # Clean React source code
│   ├── components/             # Production UI components
│   │   ├── AboutSection.tsx    # Institute background, faculty, facilities
│   │   ├── CoursesSection.tsx  # Course catalog with search & filtering
│   │   ├── EnquiryForm.tsx     # Admissions enquiry submission form
│   │   ├── Footer.tsx          # Page footer with contact details & quick links
│   │   ├── Hero.tsx            # Hero banner & key call-to-actions
│   │   ├── Navbar.tsx          # Sticky navigation bar with location tag
│   │   └── SunriseLogo.tsx     # Vector SVG brand logo component
│   ├── data/
│   │   ├── coursesData.ts      # Accredited course catalog & syllabi
│   │   └── placeholderImages.ts# High quality image assets
│   ├── App.tsx                 # Main application layout & smooth scrolling logic
│   ├── index.css               # Global Tailwind CSS imports
│   ├── main.tsx                # React entry point
│   └── types.ts                # TypeScript interfaces & types
├── .env.example                # Environment variable declarations
├── .gitignore                  # Git ignore rule file
├── package.json                # Project dependencies and build scripts
├── README.md                   # Main documentation
├── server.ts                   # Express server & API endpoints
├── tsconfig.json               # TypeScript compiler config
├── vite.config.ts              # Vite configuration
└── XAMPP_DEPLOYMENT_GUIDE.md  # Detailed step-by-step XAMPP hosting guide
```

---

## 🛠️ Local Development & GitHub Export

### 1. GitHub Export
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/sunrise-institute-website.git
git push -u origin main
```

### 2. Local Setup
```bash
npm install
npm run dev
```

### 3. Production Build
```bash
npm run build
npm start
```

For hosting inside **XAMPP (`C:\xampp\htdocs\`)**, follow [XAMPP_DEPLOYMENT_GUIDE.md](./XAMPP_DEPLOYMENT_GUIDE.md).

---

## 📜 License

MIT License. Designed for Sunrise Institute Thane.

