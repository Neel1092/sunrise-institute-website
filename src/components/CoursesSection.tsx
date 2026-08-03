import React, { useState } from "react";
import { Course } from "../types";
import { COURSES_DATA } from "../data/coursesData";
import { Search, BookOpen, Clock, Award, Shield, ArrowRight, X, Check, FileText, Download } from "lucide-react";

interface CoursesSectionProps {
  onSelectCourseForEnquiry: (courseTitle: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onSelectCourseForEnquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [onlyEcCouncil, setOnlyEcCouncil] = useState<boolean>(false);
  const [activeCourseModal, setActiveCourseModal] = useState<Course | null>(null);
  const [downloadedBrochure, setDownloadedBrochure] = useState<boolean>(false);

  const categories = ["All", "Ethical Hacking", "SOC & Defense", "Forensics & Incident", "Leadership & CISSP"];

  // Filter courses based on user selection
  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEcCouncil = !onlyEcCouncil || course.isOfficialEcCouncil;

    return matchesCategory && matchesSearch && matchesEcCouncil;
  });

  const handleEnquireClick = (courseTitle: string) => {
    onSelectCourseForEnquiry(courseTitle);
    setActiveCourseModal(null);
  };

  const handleSimulatedBrochureDownload = (courseTitle: string) => {
    setDownloadedBrochure(true);
    setTimeout(() => setDownloadedBrochure(false), 4000);
  };

  return (
    <section id="courses" className="py-20 bg-slate-950 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span>Curriculum & Certification Pathways</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Explore Accredited Cybersecurity Courses
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Master tactical cybersecurity skills through official EC-Council training, executive security management, and hands-on cyber range labs.
          </p>
        </div>

        {/* Filter Controls: Search Bar & Category Buttons */}
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl mb-10 space-y-4 shadow-xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search courses (e.g., CEH v12, CND, CHFI, CISM, CISSP)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 text-slate-100 placeholder-slate-500 text-xs sm:text-sm border border-slate-800 focus:outline-none focus:border-cyan-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20"
                      : "bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {/* Additional Filter Checkbox */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
            <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyEcCouncil}
                onChange={(e) => setOnlyEcCouncil(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-cyan-500 focus:ring-cyan-500"
              />
              <span>Show Official EC-Council Accredited Courses Only</span>
            </label>

            <span className="text-slate-400">
              Showing <strong className="text-cyan-400">{filteredCourses.length}</strong> of {COURSES_DATA.length} Courses
            </span>
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group flex flex-col rounded-2xl bg-slate-900 border border-slate-800/90 hover:border-cyan-500/60 transition-all duration-300 overflow-hidden shadow-xl hover:shadow-cyan-950/40 relative"
            >
              {/* Card Thumbnail Image */}
              <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  onError={(e) => {
                    // Fallback to SVG placeholder
                    (e.target as HTMLImageElement).src = `data:image/svg+xml;utf8,${encodeURIComponent(
                      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="337" fill="#0f172a"><rect width="100%" height="100%" fill="#0f172a"/><text x="50%" y="50%" fill="#38bdf8" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">${course.title}</text></svg>`
                    )}`;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>

                {/* Badge Overlay */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/90 backdrop-blur-md border border-cyan-800 text-cyan-300 text-[11px] font-bold">
                  {course.isOfficialEcCouncil && <Award className="w-3.5 h-3.5 text-cyan-400" />}
                  <span>{course.badgeText}</span>
                </div>

                {/* Level indicator */}
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-slate-950/80 text-slate-300 text-[10px] font-semibold border border-slate-800">
                  {course.level}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="text-cyan-400 font-bold">{course.code}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {course.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                    {course.shortDescription}
                  </p>
                </div>

                {/* Learning Modes & Voucher Info */}
                <div className="pt-3 border-t border-slate-800/80 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {course.learningModes.map((mode, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-slate-950 text-slate-400 text-[10px] font-medium border border-slate-800">
                        {mode}
                      </span>
                    ))}
                  </div>

                  <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1.5 bg-emerald-950/30 p-2 rounded-lg border border-emerald-900/50">
                    <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span className="truncate">{course.certificationVoucher}</span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => setActiveCourseModal(course)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span>View Syllabus</span>
                  </button>

                  <button
                    onClick={() => handleEnquireClick(course.title)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors shadow-md shadow-cyan-500/10"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800">
            <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No courses match your query</h3>
            <p className="text-slate-400 text-xs mt-1">Try adjusting your search query or selecting "All" categories.</p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
                setOnlyEcCouncil(false);
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Detailed Course Syllabus Modal */}
      {activeCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl max-h-[90vh] bg-slate-900 border border-cyan-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            
            {/* Modal Header */}
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {activeCourseModal.code}
                  </span>
                  {activeCourseModal.isOfficialEcCouncil && (
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                      EC-Council Official Curriculum
                    </span>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  {activeCourseModal.title}
                </h3>
              </div>

              <button
                onClick={() => setActiveCourseModal(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-slate-300">
              
              {/* Overview */}
              <div>
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">Course Overview</h4>
                <p className="leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs sm:text-sm">
                  {activeCourseModal.detailedOverview}
                </p>
              </div>

              {/* Course Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Level</div>
                  <div className="font-bold text-white mt-0.5">{activeCourseModal.level}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Duration</div>
                  <div className="font-bold text-white mt-0.5">{activeCourseModal.duration}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Total Hours</div>
                  <div className="font-bold text-white mt-0.5">{activeCourseModal.hours} Hours</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Prerequisites</div>
                  <div className="font-bold text-white mt-0.5 truncate">{activeCourseModal.prerequisites}</div>
                </div>
              </div>

              {/* Module Syllabus Breakdown */}
              <div>
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3">Module Curriculum & Topics</h4>
                <div className="space-y-3">
                  {activeCourseModal.syllabusModules.map((mod) => (
                    <div key={mod.moduleNumber} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                      <div className="flex items-center gap-2 font-bold text-white text-xs sm:text-sm">
                        <span className="w-6 h-6 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 flex items-center justify-center text-xs flex-shrink-0">
                          {mod.moduleNumber}
                        </span>
                        <span>{mod.title}</span>
                      </div>
                      <ul className="pl-8 list-disc space-y-1 text-xs text-slate-400">
                        {mod.topics.map((topic, i) => (
                          <li key={i}>{topic}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lab Requirements */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>Lab Environment & Exam Voucher</span>
                </div>
                <p className="text-slate-300">{activeCourseModal.labRequirements}</p>
                <p className="text-slate-400 pt-1 font-medium">{activeCourseModal.certificationVoucher}</p>
              </div>

            </div>

            {/* Modal Footer Actions */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={() => handleSimulatedBrochureDownload(activeCourseModal.title)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>{downloadedBrochure ? "Brochure PDF Downloaded!" : "Download Official Brochure"}</span>
              </button>

              <button
                onClick={() => handleEnquireClick(activeCourseModal.title)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all"
              >
                <span>Enquire & Reserve Batch Slot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
