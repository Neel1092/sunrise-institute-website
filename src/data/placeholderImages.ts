/**
 * CyberShield Institute - Developer Image Asset Catalog
 * ---------------------------------------------------
 * Developers can replace these image paths with local assets (e.g. /public/images/...)
 * or custom CDN URLs. All image placeholders include fallback SVG data URLs so the UI
 * renders cleanly even without internet access.
 */

export interface ImageAsset {
  id: string;
  label: string;
  url: string;
  fallbackSvg: string;
  altText: string;
  usageNotes: string;
}

// Helper to generate a clean SVG data URI for offline/testing developer fallbacks
export const generatePlaceholderSvg = (title: string, subtitle: string, bgColor = "#1e293b", textColor = "#38bdf8") => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
    <rect width="800" height="450" fill="${bgColor}"/>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#334155" stroke-width="1"/>
    </pattern>
    <rect width="800" height="450" fill="url(#grid)"/>
    <circle cx="400" cy="180" r="60" fill="#0f172a" stroke="${textColor}" stroke-width="2"/>
    <path d="M 385 180 L 395 190 L 415 170" fill="none" stroke="${textColor}" stroke-width="3" stroke-linecap="round"/>
    <text x="400" y="280" font-family="system-ui, sans-serif" font-size="24" font-weight="bold" fill="#f8fafc" text-anchor="middle">${title}</text>
    <text x="400" y="315" font-family="system-ui, sans-serif" font-size="16" fill="#94a3b8" text-anchor="middle">${subtitle}</text>
    <text x="400" y="420" font-family="monospace" font-size="12" fill="#64748b" text-anchor="middle">[ Developer Placeholder - Replace in src/data/placeholderImages.ts ]</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const PLACEHOLDER_IMAGES = {
  heroBanner: {
    id: "hero_cyber_range",
    label: "Cyber Range Operations Center",
    url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    fallbackSvg: generatePlaceholderSvg("Cyber Range Command Center", "EC-Council Accredited Training Facility"),
    altText: "Engineers working at CyberShield Cyber Range security operations center",
    usageNotes: "Primary hero banner image showcasing live threat monitoring display."
  },
  cehCourse: {
    id: "course_ceh",
    label: "CEH Ethical Hacking Terminal",
    url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    fallbackSvg: generatePlaceholderSvg("CEH v12 Ethical Hacking", "EC-Council Official Course"),
    altText: "Ethical hacker terminal showing active vulnerability scan output",
    usageNotes: "Thumbnail for Certified Ethical Hacker course."
  },
  socCourse: {
    id: "course_soc",
    label: "SOC Operations & Threat Hunting",
    url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    fallbackSvg: generatePlaceholderSvg("SOC & Threat Intelligence", "CND v2 Course"),
    altText: "Security Operations Center multi-monitor dashboard",
    usageNotes: "Thumbnail for Certified Network Defender course."
  },
  forensicsCourse: {
    id: "course_chfi",
    label: "Forensics & Incident Response",
    url: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=800&q=80",
    fallbackSvg: generatePlaceholderSvg("CHFI Digital Forensics", "EC-Council Forensic Investigator"),
    altText: "Digital forensics evidence analysis workstation",
    usageNotes: "Thumbnail for CHFI forensics course."
  },
  cismCourse: {
    id: "course_cism",
    label: "Information Security Leadership",
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    fallbackSvg: generatePlaceholderSvg("CISM Executive Security", "Risk & Governance Certification"),
    altText: "Global network visualization showing cyber risk governance dashboard",
    usageNotes: "Thumbnail for CISM executive leadership course."
  },
  labFacility: {
    id: "facility_labs",
    label: "24/7 Virtual Cyber Range Sandbox",
    url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
    fallbackSvg: generatePlaceholderSvg("100Gbps Cyber Range Facility", "High Performance Cloud Racks"),
    altText: "Enterprise server racks in CyberShield private cloud facility",
    usageNotes: "Image for About section virtual cyber range facility tour."
  },
  ecCouncilPartnerBadge: {
    id: "badge_eccouncil",
    label: "EC-Council Authorized Academic Partner",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    fallbackSvg: generatePlaceholderSvg("EC-Council Official Partner", "Circle of Excellence Accredited"),
    altText: "EC-Council Official Academic Partner Accredited Seal",
    usageNotes: "Accreditation seal displayed in header and footer."
  }
};
