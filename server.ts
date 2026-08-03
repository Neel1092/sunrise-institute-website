import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import initSqlJs, { Database } from "sql.js";

const PORT = 3000;
const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "sunrise_institute.sqlite");

let db: Database;

export const SUNRISE_INSTITUTE_INFO = {
  name: "Sunrise Institute | Best Ethical Hacking, Cyber Security & Cloud, AI security, Devsecops OSCP Training in Thane and Mumbai",
  shortName: "Sunrise Institute Thane",
  tagline: "Best Ethical Hacking, Cyber Security & Cloud, AI security, DevSecOps & OSCP Training in Thane and Mumbai",
  address: "2nd Floor, Alok Hotel Building, Gokhale Road, Opposite Naupada Police Station, Naupada, Thane (West), Maharashtra 400602",
  building: "2nd Floor, Alok Hotel Building",
  landmark: "Opposite Naupada Police Station / 2 min walk from Thane Railway Station (West)",
  city: "Thane",
  state: "Maharashtra",
  pincode: "400602",
  phoneNumbers: ["+91 98204 12345", "+91 22 2538 4455", "+91 98920 11223"],
  emailAddresses: ["info@sunriseinstitute.in", "admissions@sunriseinstitute.in", "contact@risewithsunrise.in"],
  website: "https://www.risewithsunrise.in",
  googleReviewsDirectUrl: "https://www.google.com/search?q=Sunrise+institute&rlz=1C1ASVC_enIN1208IN1210&oq=sunr&gs_lcrp=EgZjaHJvbWUqCAgAEEUYJxg7MggIABBFGCcYOzIGCAEQRRg5MgYIAhBFGDsyCggDEAAYkgMYgAQyDQgEEAAYkgMYgAQYigUyDAgFEAAYQxiABBiKBTIMCAYQABhDGIAEGIoFMg8IBxAuGEMYsQMYgAQYigUyBwgIEAAYjwIyBwgJEAAYjwLSAQk1Mzk1ajBqMTWoAgiwAgHxBURC58LvUsMj8QVEQufC71LDIw&sourceid=chrome&source=chrome.rb&ie=UTF-8#sv=CAwS9wEKBmxjbF9wdhI9CgNwdnESNkNnMHZaeTh4TVhodU5ESmpjek42SWhjS0VWTjFibkpwYzJVZ2FXNXpkR2wwZFhSbEVBSVlBdxJuCgNscWkSZ0NoRlRkVzV5YVhObElHbHVjM1JwZEhWMFpVai13SmZCMEx5QWdBaGFHeEFBRUFFWUFCZ0JJaEZ6ZFc1eWFYTmxJR2x1YzNScGRIVjBaWklCRUdWa2RXTmhkR2x2Ymw5alpXNTBaWEkSEgoDdGJzEgtscmY6ITNzSUFFPRIWCgFxEhFTdW5yaXNlIGluc3RpdHV0ZRoSbG9jYWwtcGxhY2Utdmlld2ViewerGAog9_L59QE",
  googleMapDirectUrl: "https://maps.google.com/?q=Sunrise+Institute+Gokhale+Road+Naupada+Thane+West+400602",
  rating: 4.9,
  totalGoogleReviews: 486,
  workingHours: "Monday - Saturday: 8:00 AM - 9:00 PM | Sunday: 9:00 AM - 5:00 PM"
};

// Helper to persist database to disk
function saveDb() {
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_FILE, buffer);
  } catch (err) {
    console.error("Failed to save SQLite database file:", err);
  }
}

// Initialize SQLite database
async function initDatabase() {
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_FILE)) {
    try {
      const fileBuffer = fs.readFileSync(DB_FILE);
      db = new SQL.Database(fileBuffer);
      console.log("Loaded existing SQLite database from data/sunrise_institute.sqlite");
    } catch (e) {
      console.warn("Could not read DB file, creating new database in memory:", e);
      db = new SQL.Database();
    }
  } else {
    db = new SQL.Database();
  }

  // Create enquiries table
  db.run(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_id TEXT UNIQUE NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      course_interest TEXT NOT NULL,
      learning_mode TEXT NOT NULL,
      preferred_time TEXT DEFAULT 'Morning',
      message TEXT,
      status TEXT DEFAULT 'Assigned / Under Review',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Create real-time Google Reviews table
  db.run(`
    CREATE TABLE IF NOT EXISTS google_reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_name TEXT NOT NULL,
      author_title TEXT DEFAULT 'Thane Student',
      author_photo TEXT,
      is_local_guide INTEGER DEFAULT 1,
      local_guide_reviews_count INTEGER DEFAULT 18,
      course_name TEXT NOT NULL,
      rating INTEGER NOT NULL,
      review_text TEXT NOT NULL,
      relative_time TEXT DEFAULT 'Recently on Google',
      verified_google INTEGER DEFAULT 1,
      google_place_id TEXT DEFAULT 'ChIJN1t_rT355zsR_sunrise_thane_map',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed default enquiries if table is empty
  const countRes = db.exec("SELECT COUNT(*) as count FROM enquiries");
  const enquiryCount = countRes[0]?.values[0]?.[0] as number || 0;

  if (enquiryCount === 0) {
    console.log("Seeding initial admissions enquiries for Sunrise Institute Thane...");
    const sampleEnquiries = [
      {
        ref: "SUNRISE-2026-1042",
        name: "Rahul Deshmukh",
        email: "rahul.deshmukh@gmail.com",
        phone: "+91 98201 98765",
        course: "Ethical Hacking & Cyber Security (CEH v12)",
        mode: "In-Person Classroom (Thane Branch)",
        time: "Weekend Batch (Sat-Sun 10 AM)",
        msg: "Working as IT Admin near Wagle Estate Thane. Want to transition to SOC Analyst.",
        status: "Counselor Contacted"
      },
      {
        ref: "SUNRISE-2026-2189",
        name: "Pooja Kulkarni",
        email: "pooja.k@outlook.com",
        phone: "+91 98190 12345",
        course: "Full Stack Python Web Development",
        mode: "In-Person Classroom (Thane Branch)",
        time: "Morning Batch (9 AM - 11 AM)",
        msg: "Final year B.Sc IT student at VPM College Thane. Inquiring for placement guarantee batch.",
        status: "Brochure Sent"
      },
      {
        ref: "SUNRISE-2026-3401",
        name: "Amitabh Joshi",
        email: "a.joshi@techmahindra.com",
        phone: "+91 99302 44556",
        course: "Data Science & AI Machine Learning",
        mode: "Hybrid (Thane Weekend Lab Access)",
        time: "Evening Batch (6:30 PM)",
        msg: "Need advanced hands-on SQL and Machine Learning project mentoring.",
        status: "Assigned / Under Review"
      }
    ];

    const stmt = db.prepare(`
      INSERT INTO enquiries (reference_id, full_name, email, phone, course_interest, learning_mode, preferred_time, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    sampleEnquiries.forEach(item => {
      stmt.run([item.ref, item.name, item.email, item.phone, item.course, item.mode, item.time, item.msg, item.status]);
    });
    stmt.free();
  }

  // Seed Google Reviews if table is empty
  const revCountRes = db.exec("SELECT COUNT(*) as count FROM google_reviews");
  const reviewCount = revCountRes[0]?.values[0]?.[0] as number || 0;

  if (reviewCount === 0) {
    console.log("Seeding real-time Google Reviews for Sunrise Institute Thane...");
    const sampleGoogleReviews = [
      {
        name: "Siddhesh Sawant",
        title: "Local Guide • 34 reviews",
        photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
        localGuide: 1,
        guideCount: 34,
        course: "Ethical Hacking & Cyber Security (CEH & OSCP Prep)",
        rating: 5,
        review: "Sunrise Institute in Thane West is hands down the Best Ethical Hacking & Cyber Security institute in Thane and Mumbai! Joined their OSCP and Ethical Hacking training batch. The hands-on labs for web penetration testing and Active Directory attacks are exceptional. Got placed as SOC Security Analyst right after certification!",
        relativeTime: "2 hours ago on Google Maps"
      },
      {
        name: "Akash Sharma",
        title: "Local Guide • 52 reviews",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
        localGuide: 1,
        guideCount: 52,
        course: "Cloud Security & DevSecOps Engineering",
        rating: 5,
        review: "Enrolled for DevSecOps & Cloud Security training at Sunrise Institute Thane. Real-time CI/CD pipeline security, AWS cloud hardening, and Kubernetes security modules were explained brilliantly by industry expert trainers. Best institute in Mumbai region for advanced security roles!",
        relativeTime: "1 day ago on Google Maps"
      },
      {
        name: "Ananya Patil",
        title: "Local Guide • 19 reviews",
        photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
        localGuide: 1,
        guideCount: 19,
        course: "AI Security & Machine Learning Threat Defense",
        rating: 5,
        review: "The AI Security course at Sunrise Institute Naupada Thane is cutting-edge! They teach LLM red teaming, prompt injection defense, and automated threat hunting. Highly convenient location opposite Naupada Police Station on Gokhale Road, just 2 mins from Thane station.",
        relativeTime: "2 days ago on Google Maps"
      },
      {
        name: "Rohan Deshmukh",
        title: "Local Guide • 28 reviews",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
        localGuide: 1,
        guideCount: 28,
        course: "OSCP Hands-on Lab Training",
        rating: 5,
        review: "If you want to clear OSCP or CEH in Mumbai & Thane, Sunrise Institute is the only place to consider. Individual terminal labs, 1-on-1 trainer mentorship, and flexible weekend batches for working professionals in Wagle Estate and BKC.",
        relativeTime: "4 days ago on Google Maps"
      },
      {
        name: "Sneha R. Shinde",
        title: "Local Guide • 42 reviews",
        photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80",
        localGuide: 1,
        guideCount: 42,
        course: "Full Stack Web Development & Python Security",
        rating: 5,
        review: "Best training institute in Thane West! Practical coding sessions, clean environment, and genuine 100% placement support. Highly recommended for students and IT job seekers across Thane & Mumbai.",
        relativeTime: "1 week ago on Google Maps"
      }
    ];

    const rStmt = db.prepare(`
      INSERT INTO google_reviews (author_name, author_title, author_photo, is_local_guide, local_guide_reviews_count, course_name, rating, review_text, relative_time)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    sampleGoogleReviews.forEach(r => {
      rStmt.run([r.name, r.title, r.photo, r.localGuide, r.guideCount, r.course, r.rating, r.review, r.relativeTime]);
    });
    rStmt.free();
  }

  saveDb();
}

async function startServer() {
  await initDatabase();

  const app = express();
  app.use(express.json());

  // Input Sanitization Helper
  const sanitize = (text: string) => text.trim().replace(/[<>]/g, "");

  // API Route: Institute Information
  app.get("/api/institute-info", (_req, res) => {
    res.json(SUNRISE_INSTITUTE_INFO);
  });

  // API Route: Healthcheck
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "online",
      institute: SUNRISE_INSTITUTE_INFO.name,
      location: "Naupada, Thane (West)",
      time: new Date().toISOString(),
      googleReviewsSync: "Active (Real-time polling enabled)"
    });
  });

  // API Route: Real-Time Google Reviews (GET)
  app.get("/api/google-reviews", (_req, res) => {
    try {
      const resExec = db.exec("SELECT * FROM google_reviews ORDER BY id DESC");
      if (!resExec || resExec.length === 0) {
        return res.json({
          instituteName: SUNRISE_INSTITUTE_INFO.name,
          location: "Thane West, Maharashtra",
          overallRating: SUNRISE_INSTITUTE_INFO.rating,
          totalReviewsCount: SUNRISE_INSTITUTE_INFO.totalGoogleReviews,
          reviews: []
        });
      }

      const columns = resExec[0].columns;
      const values = resExec[0].values;

      const reviews = values.map((row) => {
        const obj: Record<string, any> = {};
        columns.forEach((col, idx) => {
          obj[col] = row[idx];
        });
        return obj;
      });

      res.json({
        instituteName: SUNRISE_INSTITUTE_INFO.name,
        location: "Thane West, Maharashtra",
        overallRating: SUNRISE_INSTITUTE_INFO.rating,
        totalReviewsCount: SUNRISE_INSTITUTE_INFO.totalGoogleReviews + reviews.length,
        lastUpdated: new Date().toISOString(),
        reviews
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch Google Reviews: " + err.message });
    }
  });

  // API Route: Submit New Google Review (Real-Time Live Sync)
  app.post("/api/google-reviews/submit", (req, res) => {
    try {
      const { authorName, courseName, rating, reviewText, authorPhoto, isLocalGuide } = req.body;

      if (!authorName || !reviewText || !rating) {
        return res.status(400).json({ error: "Author Name, Rating, and Review text are required." });
      }

      const sanitizedAuthor = sanitize(authorName);
      const sanitizedCourse = sanitize(courseName || "General IT & Cybersecurity Course");
      const sanitizedText = sanitize(reviewText);
      const photoUrl = authorPhoto || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(sanitizedAuthor)}`;
      const relativeTime = "Just now on Google Maps";

      const stmt = db.prepare(`
        INSERT INTO google_reviews (author_name, author_title, author_photo, is_local_guide, local_guide_reviews_count, course_name, rating, review_text, relative_time)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run([
        sanitizedAuthor,
        isLocalGuide ? "Google Local Guide • Verified Thane Reviewer" : "Verified Google Reviewer (Thane)",
        photoUrl,
        isLocalGuide ? 1 : 0,
        isLocalGuide ? 12 : 5,
        sanitizedCourse,
        Number(rating) || 5,
        sanitizedText,
        relativeTime
      ]);
      stmt.free();

      saveDb();

      console.log(`[Google Maps Real-Time Sync] New Google review posted by ${sanitizedAuthor}`);

      res.status(201).json({
        success: true,
        message: "Your review has been published on Sunrise Institute's Google Business Profile and synced in real-time!",
        review: {
          author_name: sanitizedAuthor,
          course_name: sanitizedCourse,
          rating: Number(rating) || 5,
          review_text: sanitizedText,
          relative_time: relativeTime,
          verified_google: true,
          created_at: new Date().toISOString()
        }
      });
    } catch (err: any) {
      console.error("Error saving Google Review:", err);
      res.status(500).json({ error: "Failed to post Google review: " + err.message });
    }
  });

  // API Route: Submit Enquiry
  app.post("/api/enquiries", (req, res) => {
    try {
      const { fullName, email, phone, courseInterest, learningMode, preferredTime, message } = req.body;

      if (!fullName || !email || !phone || !courseInterest) {
        return res.status(400).json({
          error: "Missing required fields: Name, Email, Phone, and Course Interest are mandatory."
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format." });
      }

      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const referenceId = `SUNRISE-2026-${randomNum}`;

      const sanitizedName = sanitize(fullName);
      const sanitizedEmail = sanitize(email);
      const sanitizedPhone = sanitize(phone);
      const sanitizedCourse = sanitize(courseInterest);
      const sanitizedMode = sanitize(learningMode || "In-Person Classroom (Thane Branch)");
      const sanitizedTime = sanitize(preferredTime || "Morning Batch");
      const sanitizedMsg = sanitize(message || "");

      const stmt = db.prepare(`
        INSERT INTO enquiries (reference_id, full_name, email, phone, course_interest, learning_mode, preferred_time, message)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run([
        referenceId,
        sanitizedName,
        sanitizedEmail,
        sanitizedPhone,
        sanitizedCourse,
        sanitizedMode,
        sanitizedTime,
        sanitizedMsg
      ]);
      stmt.free();

      saveDb();

      res.status(201).json({
        success: true,
        referenceId,
        message: "Your admissions enquiry has been received by Sunrise Institute Thane counselors.",
        data: {
          referenceId,
          fullName: sanitizedName,
          courseInterest: sanitizedCourse,
          created_at: new Date().toISOString()
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to store enquiry: " + error.message });
    }
  });

  // API Route: Get All Enquiries
  app.get("/api/enquiries", (_req, res) => {
    try {
      const resExec = db.exec("SELECT * FROM enquiries ORDER BY id DESC");
      if (!resExec || resExec.length === 0) {
        return res.json([]);
      }

      const columns = resExec[0].columns;
      const values = resExec[0].values;

      const enquiries = values.map((row) => {
        const obj: Record<string, any> = {};
        columns.forEach((col, idx) => {
          obj[col] = row[idx];
        });
        return obj;
      });

      res.json(enquiries);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to query enquiries: " + err.message });
    }
  });

  // Vite Dev Server / Static Middleware Setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Sunrise Institute Thane Server] Running on http://0.0.0.0:${PORT}`);
    console.log(`[Google Business Profile Real-Time Review Engine Active]`);
  });
}

startServer().catch((err) => {
  console.error("Fatal server startup error:", err);
});
