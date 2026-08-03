import React from "react";
import { Sun, Award, ArrowRight, CheckCircle2, ChevronDown, MapPin, Phone, Star, Sparkles } from "lucide-react";

interface HeroProps {
  onNavigateTo: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigateTo }) => {
  return (
    <section id="hero" className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-slate-950 scroll-mt-24">
      
      {/* Background Ambient Glows & Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Location & Rating Pill Header */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/80 border border-amber-800/80 text-amber-300 text-xs font-semibold shadow-lg shadow-amber-950/50 backdrop-blur-md">
            <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
            <span>Sunrise Institute • Thane (West) Branch</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-emerald-400 font-bold">Open for Admissions</span>
          </div>

          <a
            href="https://www.google.com/search?q=Sunrise+institute&rlz=1C1ASVC_enIN1208IN1210&oq=sunr&gs_lcrp=EgZjaHJvbWUqCAgAEEUYJxg7MggIABBFGCcYOzIGCAEQRRg5MgYIAhBFGDsyCggDEAAYkgMYgAQyDQgEEAAYkgMYgAQYigUyDAgFEAAYQxiABBiKBTIMCAYQABhDGIAEGIoFMg8IBxAuGEMYsQMYgAQYigUyBwgIEAAYjwIyBwgJEAAYjwLSAQk1Mzk1ajBqMTWoAgiwAgHxBURC58LvUsMj8QVEQufC71LDIw&sourceid=chrome&source=chrome.rb&ie=UTF-8#sv=CAwS9wEKBmxjbF9wdhI9CgNwdnESNkNnMHZaeTh4TVhodU5ESmpjek42SWhjS0VWTjFibkpwYzJVZ2FXNXpkR2wwZFhSbEVBSVlBdxJuCgNscWkSZ0NoRlRkVzV5YVhObElHbHVjM1JwZEhWMFpVai13SmZCMEx5QWdBaGFHeEFBRUFFWUFCZ0JJaEZ6ZFc1eWFYTmxJR2x1YzNScGRIVjBaWklCRUdWa2RXTmhkR2x2Ymw5alpXNTBaWEkSEgoDdGJzEgtscmY6ITNzSUFFPRIWCgFxEhFTdW5yaXNlIGluc3RpdHV0ZRoSbG9jYWwtcGxhY2Utdmlld2VyGAog9_L59QE"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500/50 text-xs transition-all"
          >
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400" />
              ))}
            </div>
            <span className="font-bold text-amber-300">Google Reviews</span>
          </a>
        </div>

        {/* Main Headline & Subtitle */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.2]">
            Welcome to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-cyan-300">
              Sunrise Institute
            </span>{" "}
            <span className="block text-xl sm:text-2xl lg:text-3xl font-bold text-slate-200 mt-2">
              Best Ethical Hacking, Cyber Security & Cloud, AI Security, DevSecOps & OSCP Training in Thane & Mumbai
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto">
            Thane's premier institute for Cyber Security, Ethical Hacking, Full Stack Python & Web Development, Data Science, and Cisco Networking. Conveniently located on Gokhale Road in Naupada, opposite Naupada Police Station.
          </p>

          {/* Location Banner */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span className="font-medium text-white">2nd Floor, Alok Hotel Bldg, Gokhale Road, Naupada, Thane West - 400602</span>
            <span className="text-amber-400 font-bold ml-1">(2 min walk from Thane Station)</span>
          </div>

          {/* Key Value Pillars */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs sm:text-sm font-medium text-slate-300">
            <div className="flex items-center gap-2 bg-slate-900/60 px-3.5 py-2 rounded-xl border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Alumni Trained & Placed</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/60 px-3.5 py-2 rounded-xl border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>Practical Computer Labs</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900/60 px-3.5 py-2 rounded-xl border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Dedicated Job Placement Cell</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigateTo("courses")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore All Courses</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigateTo("enquiry-section")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-semibold text-sm border border-amber-800/80 hover:border-amber-500/60 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Apply for Course Admission</span>
            </button>

            <a
              href="tel:+919820412345"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 font-semibold text-sm border border-slate-800 transition-all"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Call: +91 98204 12345</span>
            </a>
          </div>
        </div>

        {/* Hero Showcase Card */}
        <div className="mt-12 relative max-w-5xl mx-auto rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/80 shadow-2xl p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
              <Award className="w-8 h-8 text-amber-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-sm font-bold text-white">Recognized IT Certification</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Industry aligned course syllabi certified by lead tech experts and certified trainers in Thane West.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
              <Sun className="w-8 h-8 text-cyan-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-sm font-bold text-white">Thane Railway Station Proximity</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Located right in Naupada Gokhale Road, 2 mins from Thane Station West, easily reachable from Mulund, Dombivli, and Kalwa.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
              <Star className="w-8 h-8 text-emerald-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-sm font-bold text-white">Google Business Reviews</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Read authentic student reviews directly on Google Search & Maps.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 text-center">
          <button
            onClick={() => onNavigateTo("about")}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-amber-400 transition-colors"
          >
            <span>Learn About Sunrise Institute Facilities & Contact Information</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-amber-400" />
          </button>
        </div>

      </div>
    </section>
  );
};

