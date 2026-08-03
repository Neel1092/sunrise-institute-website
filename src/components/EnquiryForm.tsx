import React, { useState, useEffect } from "react";
import { Send, CheckCircle2, AlertCircle, Shield, Database, Lock, Clock, User, Mail, Phone, BookOpen, Sparkles, MessageSquare } from "lucide-react";
import { COURSES_DATA } from "../data/coursesData";

interface EnquiryFormProps {
  preselectedCourse?: string;
  onEnquirySubmitted: () => void;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ preselectedCourse, onEnquirySubmitted }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    courseInterest: preselectedCourse || COURSES_DATA[0].title,
    learningMode: "Live Virtual Classroom",
    preferredTime: "Morning (9 AM - 1 PM EST)",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    fullName: string;
    courseInterest: string;
    created_at: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedCourse) {
      setFormData((prev) => ({ ...prev, courseInterest: preselectedCourse }));
    }
  }, [preselectedCourse]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    // Client-side Validation
    if (!formData.fullName.trim()) {
      setErrorMsg("Full Name is required.");
      setLoading(false);
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMsg("A valid Email address is required.");
      setLoading(false);
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg("Phone Number is required.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to record enquiry.");
      }

      setSubmittedResult(data.data);
      onEnquirySubmitted();

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        courseInterest: COURSES_DATA[0].title,
        learningMode: "Live Virtual Classroom",
        preferredTime: "Morning (9 AM - 1 PM EST)",
        message: ""
      });
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred while submitting your enquiry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="enquiry-section" className="py-20 bg-slate-950 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form Information & Value Props */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>Admissions & Counseling</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Start Your Cybersecurity Career
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed">
              Submit an enquiry to connect with a senior EC-Council certified master counselor. Get personalized guidance on 
              course prerequisites, scholarship options, and batch timings.
            </p>

            {/* Security Guarantee Cards */}
            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                <Shield className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Dedicated Academic Counseling</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Our certified advisors help map out your certification pathway from entry-level to executive roles.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                <Lock className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Privacy & Data Security Assurance</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Your personal information is strictly protected under ISO 27001 data privacy guidelines.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                <Clock className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Fast Response Guarantee</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Admissions advisors contact you within business hours with official course brochures and lab access passes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form or Success State */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
            
            {submittedResult ? (
              <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-950/50">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-mono font-bold">
                    OFFICIAL ENQUIRY RECORDED
                  </span>
                  <h3 className="text-2xl font-bold text-white">Enquiry Submitted Successfully!</h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                    Thank you, <strong className="text-cyan-400">{submittedResult.fullName}</strong>. Your enquiry for{" "}
                    <strong className="text-cyan-400">{submittedResult.courseInterest}</strong> has been received.
                  </p>
                </div>

                {/* Reference Ticket */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 max-w-md mx-auto space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Admissions Reference Code:</span>
                    <span className="text-emerald-400 font-bold text-sm">{submittedResult.referenceId}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Timestamp:</span>
                    <span className="text-slate-300">{new Date(submittedResult.created_at).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Counselor Status:</span>
                    <span className="text-cyan-400 font-bold">Assigned / Under Review</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => setSubmittedResult(null)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                    <span>Admissions Enquiry Form</span>
                  </h3>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800/80 font-bold">
                    Authorized Intake Open
                  </span>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-950/80 border border-red-800 text-red-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Row 1: Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Sarah Connor"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 text-white placeholder-slate-500 border border-slate-800 focus:outline-none focus:border-cyan-500 text-xs sm:text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Email Address *</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. sarah@cybercorp.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 text-white placeholder-slate-500 border border-slate-800 focus:outline-none focus:border-cyan-500 text-xs sm:text-sm"
                    />
                  </div>
                </div>

                {/* Row 2: Phone & Course Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Phone / Mobile *</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +1 (555) 019-2834"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 text-white placeholder-slate-500 border border-slate-800 focus:outline-none focus:border-cyan-500 text-xs sm:text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Course / Specialization *</span>
                    </label>
                    <select
                      name="courseInterest"
                      value={formData.courseInterest}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 text-white border border-slate-800 focus:outline-none focus:border-cyan-500 text-xs sm:text-sm"
                    >
                      {COURSES_DATA.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title} ({c.code})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Learning Mode & Preferred Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Preferred Learning Mode</label>
                    <select
                      name="learningMode"
                      value={formData.learningMode}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 text-white border border-slate-800 focus:outline-none focus:border-cyan-500 text-xs sm:text-sm"
                    >
                      <option value="Live Virtual Classroom">Live Virtual Classroom (Interactive Zoom/Teams)</option>
                      <option value="In-Person Campus">In-Person Campus Classroom (NY Tech Tower)</option>
                      <option value="Self-Paced Cloud">Self-Paced Cloud iLabs Sandbox</option>
                      <option value="Corporate Executive Hybrid">Corporate Executive Hybrid</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Preferred Contact Window</label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 text-white border border-slate-800 focus:outline-none focus:border-cyan-500 text-xs sm:text-sm"
                    >
                      <option value="Morning (9 AM - 1 PM EST)">Morning (9 AM - 1 PM EST)</option>
                      <option value="Afternoon (1 PM - 5 PM EST)">Afternoon (1 PM - 5 PM EST)</option>
                      <option value="Evening (6 PM - 9 PM EST)">Evening (6 PM - 9 PM EST)</option>
                      <option value="Weekend Flexible">Weekend Flexible</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Message / Specific Questions (Optional)</span>
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Ask about scholarship availability, corporate group discounts, or lab setup requirements..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 text-white placeholder-slate-500 border border-slate-800 focus:outline-none focus:border-cyan-500 text-xs sm:text-sm"
                  ></textarea>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-extrabold text-sm shadow-xl shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                      <span>Recording in SQL Database...</span>
                    </span>
                  ) : (
                    <>
                      <span>Submit Official Enquiry</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
