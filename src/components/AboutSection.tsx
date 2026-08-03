import React from "react";
import {
  Sun,
  Shield,
  Code,
  Terminal,
  Cpu,
  CheckCircle2,
  Award,
  Users,
  Target,
  BookOpen,
  Briefcase,
  ExternalLink,
  Sparkles,
  Lock,
  Layers,
  MapPin
} from "lucide-react";

interface AboutSectionProps {
  onNavigateTo: (sectionId: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigateTo }) => {
  return (
    <section id="about" className="py-20 bg-slate-900/60 border-y border-slate-800/80 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-800 text-xs font-semibold">
            <Sun className="w-4 h-4 text-amber-400" />
            <span>About Sunrise Institute</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Leading the Future of Cyber Security, AI & Software Engineering
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Sunrise Institute is a premier technical training academy dedicated to building industry-ready cybersecurity professionals, ethical hackers, DevSecOps engineers, and full-stack software developers across Thane and Mumbai.
          </p>
        </div>

        {/* 2-Column Main Narrative: Mission & Core Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          
          {/* Left Column: Mission & What We Do */}
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Target className="w-4 h-4" />
                Our Core Purpose & Expertise
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Empowering Next-Generation Tech Leaders Through Practical Mastery
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                At Sunrise Institute, we eliminate theoretical fluff. We deliver intensive, hands-on training engineered around real-world threat vectors, live enterprise networks, and production-grade software architectures.
              </p>
            </div>

            {/* Core Training Pillars */}
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-amber-950 text-amber-400 border border-amber-800/60 flex-shrink-0 mt-1">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Ethical Hacking & OSCP Preparation</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Offensive security methodology covering network penetration testing, Active Directory exploitation, privilege escalation, web vulnerability assessment, and OSCP-style challenge labs.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-800/60 flex-shrink-0 mt-1">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Cloud Security & DevSecOps Engineering</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Automating security in CI/CD pipelines, container orchestration defense (Docker & Kubernetes), cloud infrastructure hardening (AWS/Azure), and infrastructure as code auditing.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800/60 flex-shrink-0 mt-1">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Full Stack & AI Security Integration</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Modern full-stack web engineering (MERN & Python) combined with LLM security, prompt injection defenses, AI-assisted threat hunting, and secure coding practices.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigateTo("enquiry-section")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-amber-500/20 active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book a Demo Class</span>
              </button>

              <a
                href="https://maps.google.com/?q=Sunrise+Institute+Gokhale+Road+Naupada+Thane+West+400602"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-amber-500/40 text-xs font-semibold transition-all"
              >
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Column: Training Methodology & Infrastructure Stats */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h4 className="text-lg font-bold text-white flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-amber-400" />
                    <span>How We Train Students</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">Four-stage immersive learning framework</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-800 text-[10px] font-bold">
                  Practical Focus
                </span>
              </div>

              {/* Methodology Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                    <Layers className="w-4 h-4" />
                    <span>1. Foundation & Concepts</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Comprehensive theory grounded in real protocols, networking, and security frameworks.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs">
                    <Terminal className="w-4 h-4" />
                    <span>2. Individual PC Terminals</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Dedicated workstation for every student with pre-configured attack/defense tools.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                    <Lock className="w-4 h-4" />
                    <span>3. Live Range Attack Labs</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Simulated CTF challenges, exploits, and real-time defense against vulnerabilities.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-1">
                  <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
                    <Briefcase className="w-4 h-4" />
                    <span>4. Placement & Resume</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    1-on-1 interview preparation, project portfolios, and direct hiring referrals.
                  </p>
                </div>
              </div>

              {/* Highlight Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-cyan-950/40 border border-amber-500/30 text-xs space-y-1">
                <div className="font-bold text-amber-300 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Industry Recognized Certifications</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Preparation aligned with globally accepted certification standards including CEH, OSCP, CISSP, CCNA, and AWS Certified Security Specialty.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Key Value Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-slate-800/80">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
            <div className="text-xl font-extrabold text-amber-400">Hands-On</div>
            <div className="text-xs text-slate-300 font-semibold">Practical Lab Training</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
            <div className="text-xl font-extrabold text-cyan-400">Expert</div>
            <div className="text-xs text-slate-300 font-semibold">Certified Faculty</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
            <div className="text-xl font-extrabold text-emerald-400">Verified</div>
            <div className="text-xs text-slate-300 font-semibold">Google Reviews</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
            <div className="text-xl font-extrabold text-amber-400">Dedicated</div>
            <div className="text-xs text-slate-300 font-semibold">Placement Cell</div>
          </div>
        </div>

      </div>
    </section>
  );
};
