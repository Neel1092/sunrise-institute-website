import React, { useState } from "react";
import { Sun, Phone, Menu, X, BookOpen, UserCheck, Star, MapPin, Sparkles } from "lucide-react";
import { SunriseLogo } from "./SunriseLogo";

interface NavbarProps {
  onNavigateTo: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateTo }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    onNavigateTo(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Sunrise Institute Branding */}
          <div className="flex items-center gap-3 cursor-pointer py-1" onClick={() => handleNavClick("hero")}>
            <SunriseLogo size="md" />
            <div className="hidden sm:block border-l border-slate-800 pl-3">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-950/80 text-amber-300 border border-amber-800/50">
                <MapPin className="w-3 h-3 text-amber-400" /> Thane West
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => handleNavClick("hero")}
              className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1.5"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick("about")}
              className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1.5"
            >
              <UserCheck className="w-4 h-4 text-slate-400" /> About Us
            </button>
            <button
              onClick={() => handleNavClick("courses")}
              className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4 text-slate-400" /> Courses
            </button>
            <a
              href="https://www.google.com/search?q=Sunrise+institute&rlz=1C1ASVC_enIN1208IN1210&oq=sunr&gs_lcrp=EgZjaHJvbWUqCAgAEEUYJxg7MggIABBFGCcYOzIGCAEQRRg5MgYIAhBFGDsyCggDEAAYkgMYgAQyDQgEEAAYkgMYgAQYigUyDAgFEAAYQxiABBiKBTIMCAYQABhDGIAEGIoFMg8IBxAuGEMYsQMYgAQYigUyBwgIEAAYjwIyBwgJEAAYjwLSAQk1Mzk1ajBqMTWoAgiwAgHxBURC58LvUsMj8QVEQufC71LDIw&sourceid=chrome&source=chrome.rb&ie=UTF-8#sv=CAwS9wEKBmxjbF9wdhI9CgNwdnESNkNnMHZaeTh4TVhodU5ESmpjek42SWhjS0VWTjFibkpwYzJVZ2FXNXpkR2wwZFhSbEVBSVlBdxJuCgNscWkSZ0NoRlRkVzV5YVhObElHbHVjM1JwZEhWMFpVai13SmZCMEx5QWdBaGFHeEFBRUFFWUFCZ0JJaEZ6ZFc1eWFYTmxJR2x1YzNScGRIVjBaWklCRUdWa2RXTmhkR2x2Ymw5alpXNTBaWEkSEgoDdGJzEgtscmY6ITNzSUFFPRIWCgFxEhFTdW5yaXNlIGluc3RpdHV0ZRoSbG9jYWwtcGxhY2Utdmlld2VyGAog9_L59QE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 hover:text-amber-300 border border-slate-800 text-xs font-bold transition-all"
            >
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>Google Reviews</span>
            </a>
          </nav>

          {/* Actions: Admissions Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => handleNavClick("enquiry-section")}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:shadow-amber-500/30 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Admissions Enquiry
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 border border-slate-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-4 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sunrise Institute Navigation</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-800">
              <MapPin className="w-3 h-3 text-amber-400" /> Naupada, Thane
            </span>
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            <button
              onClick={() => handleNavClick("hero")}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-amber-400 transition-colors text-left"
            >
              <Sun className="w-4 h-4 text-amber-400" /> Home Overview
            </button>
            <button
              onClick={() => handleNavClick("about")}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-amber-400 transition-colors text-left"
            >
              <UserCheck className="w-4 h-4 text-amber-400" /> About Institute & Location
            </button>
            <button
              onClick={() => handleNavClick("courses")}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-amber-400 transition-colors text-left"
            >
              <BookOpen className="w-4 h-4 text-amber-400" /> Course Catalog
            </button>
            <a
              href="https://www.google.com/search?q=Sunrise+institute&rlz=1C1ASVC_enIN1208IN1210&oq=sunr&gs_lcrp=EgZjaHJvbWUqCAgAEEUYJxg7MggIABBFGCcYOzIGCAEQRRg5MgYIAhBFGDsyCggDEAAYkgMYgAQyDQgEEAAYkgMYgAQYigUyDAgFEAAYQxiABBiKBTIMCAYQABhDGIAEGIoFMg8IBxAuGEMYsQMYgAQYigUyBwgIEAAYjwIyBwgJEAAYjwLSAQk1Mzk1ajBqMTWoAgiwAgHxBURC58LvUsMj8QVEQufC71LDIw&sourceid=chrome&source=chrome.rb&ie=UTF-8#sv=CAwS9wEKBmxjbF9wdhI9CgNwdnESNkNnMHZaeTh4TVhodU5ESmpjek42SWhjS0VWTjFibkpwYzJVZ2FXNXpkR2wwZFhSbEVBSVlBdxJuCgNscWkSZ0NoRlRkVzV5YVhObElHbHVjM1JwZEhWMFpVai13SmZCMEx5QWdBaGFHeEFBRUFFWUFCZ0JJaEZ6ZFc1eWFYTmxJR2x1YzNScGRIVjBaWklCRUdWa2RXTmhkR2x2Ymw5alpXNTBaWEkSEgoDdGJzEgtscmY6ITNzSUFFPRIWCgFxEhFTdW5yaXNlIGluc3RpdHV0ZRoSbG9jYWwtcGxhY2Utdmlld2VyGAog9_L59QE"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-amber-400 hover:bg-slate-900 transition-colors text-left"
            >
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Read Google Reviews
            </a>
            <button
              onClick={() => handleNavClick("enquiry-section")}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-amber-400 hover:bg-amber-950/40 transition-colors text-left"
            >
              <Sparkles className="w-4 h-4 text-amber-400" /> Course Admissions Enquiry
            </button>
          </div>
        </div>
      )}
    </header>
  );
};


