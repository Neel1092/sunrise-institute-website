/**
 * Sunrise Institute - Best Ethical Hacking, Cyber Security & Cloud, AI security, Devsecops OSCP Training in Thane and Mumbai
 */

import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { CoursesSection } from "./components/CoursesSection";
import { EnquiryForm } from "./components/EnquiryForm";
import { Footer } from "./components/Footer";

export default function App() {
  const [enquiryCount, setEnquiryCount] = useState(0);
  const [preselectedCourse, setPreselectedCourse] = useState<string | undefined>(undefined);

  // Fetch total count of stored enquiries
  const fetchEnquiryCount = async () => {
    try {
      const res = await fetch("/api/enquiries");
      if (res.ok) {
        const data = await res.json();
        setEnquiryCount(data.length || 0);
      }
    } catch (e) {
      console.error("Failed to fetch enquiry count:", e);
    }
  };

  useEffect(() => {
    fetchEnquiryCount();
  }, []);

  // Precise Smooth Navigation Handler that prevents sticky navbar overlap
  const handleNavigateTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const navbarOffset = 84; // Account for fixed 80px navbar height + margin
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectCourseForEnquiry = (courseTitle: string) => {
    setPreselectedCourse(courseTitle);
    handleNavigateTo("enquiry-section");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Top Header Navbar */}
      <Navbar onNavigateTo={handleNavigateTo} />

      {/* Main Content Area */}
      <main>
        {/* Hero Section */}
        <Hero onNavigateTo={handleNavigateTo} />

        {/* About Institute Section */}
        <AboutSection onNavigateTo={handleNavigateTo} />

        {/* Courses & Syllabi Section */}
        <CoursesSection onSelectCourseForEnquiry={handleSelectCourseForEnquiry} />

        {/* Admissions Enquiry Form */}
        <EnquiryForm
          preselectedCourse={preselectedCourse}
          onEnquirySubmitted={fetchEnquiryCount}
        />
      </main>

      {/* Footer */}
      <Footer onNavigateTo={handleNavigateTo} />

    </div>
  );
}

