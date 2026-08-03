import React from "react";
import { ExternalLink, MapPin, Phone, Mail, Clock, Star } from "lucide-react";
import { SunriseLogo } from "./SunriseLogo";

interface FooterProps {
  onNavigateTo: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateTo }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
      
      {/* Top Footer Callout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Col 1: Institute Info */}
          <div className="space-y-4">
            <div className="inline-block cursor-pointer py-1" onClick={() => onNavigateTo("hero")}>
              <SunriseLogo size="md" />
            </div>

            <p className="text-slate-400 leading-relaxed">
              Premier institute for IT, Cyber Security, Full Stack Software Development, Data Science, and Cisco Networking in Thane West, Maharashtra.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-800">
                <MapPin className="w-3 h-3 mr-1 text-amber-400" /> Thane West Branch
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-900 text-slate-300 border border-slate-800">
                <Star className="w-3 h-3 mr-1 text-amber-400 fill-amber-400" /> Google Business Listing
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigateTo("hero")} className="hover:text-amber-400 transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTo("about")} className="hover:text-amber-400 transition-colors">
                  About Sunrise Institute & Location
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTo("courses")} className="hover:text-amber-400 transition-colors">
                  Courses (CEH, Full Stack, Data Science, CCNA)
                </button>
              </li>
              <li>
                <a
                  href="https://www.google.com/search?q=Sunrise+institute&rlz=1C1ASVC_enIN1208IN1210&oq=sunr&gs_lcrp=EgZjaHJvbWUqCAgAEEUYJxg7MggIABBFGCcYOzIGCAEQRRg5MgYIAhBFGDsyCggDEAAYkgMYgAQyDQgEEAAYkgMYgAQYigUyDAgFEAAYQxiABBiKBTIMCAYQABhDGIAEGIoFMg8IBxAuGEMYsQMYgAQYigUyBwgIEAAYjwIyBwgJEAAYjwLSAQk1Mzk1ajBqMTWoAgiwAgHxBURC58LvUsMj8QVEQufC71LDIw&sourceid=chrome&source=chrome.rb&ie=UTF-8#sv=CAwS9wEKBmxjbF9wdhI9CgNwdnESNkNnMHZaeTh4TVhodU5ESmpjek42SWhjS0VWTjFibkpwYzJVZ2FXNXpkR2wwZFhSbEVBSVlBdxJuCgNscWkSZ0NoRlRkVzV5YVhObElHbHVjM1JwZEhWMFpVai13SmZCMEx5QWdBaGFHeEFBRUFFWUFCZ0JJaEZ6ZFc1eWFYTmxJR2x1YzNScGRIVjBaWklCRUdWa2RXTmhkR2x2Ymw5alpXNTBaWEkSEgoDdGJzEgtscmY6ITNzSUFFPRIWCgFxEhFTdW5yaXNlIGluc3RpdHV0ZRoSbG9jYWwtcGxhY2Utdmlld2VyGAog9_L59QE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition-colors inline-flex items-center gap-1"
                >
                  <span>Google Reviews</span>
                  <ExternalLink className="w-3 h-3 text-amber-400" />
                </a>
              </li>
              <li>
                <button onClick={() => onNavigateTo("enquiry-section")} className="hover:text-amber-400 transition-colors">
                  Submit Admissions Enquiry
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info & Physical Address */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact & Campus Address</h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>2nd Floor, Alok Hotel Bldg, Gokhale Road, Opp. Naupada Police Station, Naupada, Thane (West) - 400602</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>+91 98204 12345 / +91 22 2538 4455</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>info@sunriseinstitute.in</span>
              </li>
              <li className="flex items-start gap-2 text-[11px] text-slate-400 pt-1">
                <Clock className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>Mon - Sat: 8:00 AM - 9:00 PM | Sun: 9:00 AM - 5:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Google Maps & Social Profiles */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Directions & Socials</h4>

            {/* Google Maps Direct Button */}
            <a
              href="https://maps.google.com/?q=Sunrise+Institute+Gokhale+Road+Naupada+Thane+West+400602"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/50 flex items-center justify-between text-slate-200 transition-all group"
            >
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  Google Maps Location
                </div>
                <div className="text-[10px] text-amber-400">2 min walk from Thane Station</div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-amber-400" />
            </a>

            {/* Social Media Links */}
            <div>
              <span className="text-[11px] text-slate-500 block mb-2 font-semibold">Connect on Social Media:</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-800 transition-colors"
                  aria-label="Facebook Page"
                >
                  Facebook
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-800 transition-colors"
                  aria-label="Instagram Profile"
                >
                  Instagram
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-800 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  LinkedIn
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-800 transition-colors"
                  aria-label="YouTube Channel"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Sub-footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
        <div>
          © {new Date().getFullYear()} Sunrise Institute, Thane (West). All rights reserved.
        </div>

        <div className="flex items-center gap-4">
          <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Privacy Policy: Sunrise Institute Thane keeps all student enquiry data private and secure."); }} className="hover:text-slate-400">
            Privacy Policy
          </a>
          <span>•</span>
          <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Terms of Service: Sunrise Institute provides technical education and job placement support in Thane."); }} className="hover:text-slate-400">
            Terms of Service
          </a>
        </div>
      </div>

    </footer>
  );
};


