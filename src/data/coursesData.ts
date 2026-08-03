import { Course } from "../types";
import { PLACEHOLDER_IMAGES } from "./placeholderImages";

export const COURSES_DATA: Course[] = [
  {
    id: "ceh-v12",
    code: "CEH-312-50",
    title: "Certified Ethical Hacker (CEH v12)",
    category: "Ethical Hacking",
    ecCouncilCode: "312-50",
    isOfficialEcCouncil: true,
    level: "Intermediate",
    duration: "5 Days (Intensive) / 8 Weeks (Part-time)",
    hours: 40,
    learningModes: ["Live Virtual Classroom", "In-Person Campus", "Self-Paced Cloud"],
    prerequisites: "Basic understanding of networking fundamentals (N+), TCP/IP protocols, and Linux CLI basics.",
    shortDescription: "The world's #1 ethical hacking course. Master 20 modern attack vectors, AI-powered threat tools, and active vulnerability exploitation in EC-Council cyber ranges.",
    detailedOverview: "Certified Ethical Hacker (CEH v12) is the comprehensive ethical hacking certification program that teaches advanced attack vectors, malware analysis, cloud hacking, wireless security, IoT/OT exploits, and hands-on vulnerability assessment. Accredited by ANSI 17024 and DoD 8140/8570.",
    syllabusModules: [
      {
        moduleNumber: 1,
        title: "Introduction to Ethical Hacking & Footprinting",
        topics: ["Information Security Controls", "OSINT Threat Intelligence Gathering", "Network Scanning & Nmap Scripting Engine"]
      },
      {
        moduleNumber: 2,
        title: "Vulnerability Analysis & System Hacking",
        topics: ["Buffer Overflow Exploitation", "Privilege Escalation Techniques", "Steganography & Covering Tracks"]
      },
      {
        moduleNumber: 3,
        title: "Malware Threats & Packet Sniffing",
        topics: ["Ransomware Architecture Analysis", "Wireshark Traffic Analysis", "ARP Poisoning & DNS Spoofing"]
      },
      {
        moduleNumber: 4,
        title: "Web App Hacking & SQL Injection",
        topics: ["OWASP Top 10 Exploitation", "Blind SQL Injection Attacks", "Cross-Site Scripting (XSS) & CSRF"]
      },
      {
        moduleNumber: 5,
        title: "Wireless, Cloud & IoT Hacking",
        topics: ["WPA3 Cracking", "AWS/Azure Misconfiguration Exploits", "OT/SCADA Network Security"]
      },
      {
        moduleNumber: 6,
        title: "Cryptography & CEH Practical Cyber Range",
        topics: ["Public Key Infrastructure (PKI)", "AES/RSA Decryption", "EC-Council 6-Hour Practical Exam Preparation"]
      }
    ],
    labRequirements: "Access to CyberShield iLabs (220+ browser-based real environment targets with Metasploit, Burp Suite Pro, Nmap, and Kali Linux).",
    certificationVoucher: "Includes Official EC-Council CEH Exam Voucher + 1-Year iLabs Subscription + CEH Practical Exam Token.",
    image: PLACEHOLDER_IMAGES.cehCourse.url,
    badgeText: "EC-Council Official Flagship",
    featured: true
  },
  {
    id: "cnd-v2",
    code: "CND-312-38",
    title: "Certified Network Defender (CND v2)",
    category: "SOC & Defense",
    ecCouncilCode: "312-38",
    isOfficialEcCouncil: true,
    level: "Beginner",
    duration: "4 Days (Intensive) / 6 Weeks (Part-time)",
    hours: 32,
    learningModes: ["Live Virtual Classroom", "In-Person Campus", "Self-Paced Cloud"],
    prerequisites: "Networking basics (CompTIA Network+ or equivalent IT administration experience).",
    shortDescription: "Build proactive defense operations. Master perimeter security, firewall hardening, SIEM log monitoring, zero-trust network architecture, and attack mitigation.",
    detailedOverview: "CND v2 focuses on tactical network defense, attack surface reduction, cloud perimeter security, network traffic monitoring, threat intelligence integration, and zero-trust framework enforcement.",
    syllabusModules: [
      {
        moduleNumber: 1,
        title: "Network Defense Essentials & Perimeter Security",
        topics: ["OSI Layer Defense in Depth", "Next-Gen Firewall (NGFW) Configuration", "IDS/IPS Deployment Strategies"]
      },
      {
        moduleNumber: 2,
        title: "Zero-Trust Architecture & VPN Hardening",
        topics: ["Microsegmentation Principles", "IPSec/SSL VPN Configurations", "Multi-Factor Authentication (MFA) Protocols"]
      },
      {
        moduleNumber: 3,
        title: "SIEM Operations & Log Management",
        topics: ["Splunk & ELK Stack Setup", "Rule Writing for Snort & Suricata", "Threat Telemetry Aggregation"]
      },
      {
        moduleNumber: 4,
        title: "Incident Response & Network Forensics",
        topics: ["First Responder Workflows", "PCAP Traffic Decryption", "Ransomware Defense Playbooks"]
      }
    ],
    labRequirements: "CyberShield Defense Lab with Palo Alto Firewalls, Cisco ASA VM, Snort IDS, and Splunk Enterprise.",
    certificationVoucher: "Official EC-Council CND 312-38 Exam Voucher included.",
    image: PLACEHOLDER_IMAGES.socCourse.url,
    badgeText: "Defense & Perimeter Master",
    featured: true
  },
  {
    id: "chfi-v10",
    code: "CHFI-312-49",
    title: "Computer Hacking Forensic Investigator (CHFI v10)",
    category: "Forensics & Incident",
    ecCouncilCode: "312-49",
    isOfficialEcCouncil: true,
    level: "Advanced",
    duration: "5 Days (Intensive) / 8 Weeks (Part-time)",
    hours: 40,
    learningModes: ["Live Virtual Classroom", "In-Person Campus"],
    prerequisites: "Understanding of operating systems (Windows/Linux internals), filesystem structures (NTFS/ext4), and basic security principles.",
    shortDescription: "Uncover digital evidence and investigate cyber crimes. Master memory forensics, disk carving, chain of custody preservation, and malware reverse engineering.",
    detailedOverview: "CHFI v10 delivers methodological forensic investigation techniques required by law enforcement, military, enterprise incident response teams, and forensic audit firms.",
    syllabusModules: [
      {
        moduleNumber: 1,
        title: "Digital Forensics Process & Chain of Custody",
        topics: ["Evidence Acquisition Standards", "Write Blockers & BitStream Imaging", "Legal Compliance & Expert Witness Testimony"]
      },
      {
        moduleNumber: 2,
        title: "Disk & File System Forensics",
        topics: ["Master Boot Record (MBR) Analysis", "NTFS $MFT Carving", "Deleted File Recovery Techniques"]
      },
      {
        moduleNumber: 3,
        title: "Volatile Memory & Registry Forensics",
        topics: ["Volatility Framework Analysis", "RAM Dump Extraction", "Windows Registry Artifact Timeline"]
      },
      {
        moduleNumber: 4,
        title: "Cloud, Database & Network Forensics",
        topics: ["AWS CloudTrail Audit Logs", "SQL Database Intrusion Reconstruction", "Mobile Forensic Extraction (iOS/Android)"]
      }
    ],
    labRequirements: "Forensic Workstation Suite with EnCase, FTK Imager, Autopsy, Volatility 3, and Cellebrite Reader.",
    certificationVoucher: "Official EC-Council CHFI 312-49 Exam Voucher included.",
    image: PLACEHOLDER_IMAGES.forensicsCourse.url,
    badgeText: "Courtroom-Grade Forensics",
    featured: true
  },
  {
    id: "cpent",
    code: "CPENT-PENTEST",
    title: "Certified Penetration Testing Professional (CPENT)",
    category: "Ethical Hacking",
    ecCouncilCode: "CPENT-001",
    isOfficialEcCouncil: true,
    level: "Master",
    duration: "5 Days (Intensive) / 10 Weeks (Part-time)",
    hours: 50,
    learningModes: ["Live Virtual Classroom", "In-Person Campus"],
    prerequisites: "CEH v12 certification or 2+ years of active penetration testing experience.",
    shortDescription: "EC-Council's most rigorous hands-on penetration testing program. Master multi-pivot attack chains, active directory exploitation, and binary reverse engineering.",
    detailedOverview: "CPENT teaches real-world penetration testing across enterprise networks, Active Directory forests, OT/SCADA systems, and custom binary fuzzing. Includes 2x 12-hour practical exam challenges.",
    syllabusModules: [
      {
        moduleNumber: 1,
        title: "Advanced Active Directory Exploitation",
        topics: ["Kerberoasting & AS-REP Roasting", "BloodHound Domain Dominance Mapping", "Golden/Silver Ticket Attacks"]
      },
      {
        moduleNumber: 2,
        title: "Multi-Pivoting & Network Evasion",
        topics: ["Chisel & SSH Tunneling Across 5 Subnets", "AV/EDR Bypass Techniques", "Custom C2 Framework Infrastructure"]
      },
      {
        moduleNumber: 3,
        title: "IoT, SCADA & Binary Exploitation",
        topics: ["Firmware Unpacking & Analysis", "GDB Stack Buffer Overflow", "Industrial Control Protocol Attack Trees"]
      }
    ],
    labRequirements: "CyberShield Practice Cyber Range with multi-tier Active Directory domain and SCADA simulation environment.",
    certificationVoucher: "Includes Official CPENT Exam (Dual 12-Hour Challenge) + LPT (Master) Credential eligibility.",
    image: PLACEHOLDER_IMAGES.cehCourse.url,
    badgeText: "Master Level Cyber Range",
    featured: false
  },
  {
    id: "cism-gov",
    code: "CISM-ISACA",
    title: "Certified Information Security Manager (CISM)",
    category: "Leadership & CISSP",
    isOfficialEcCouncil: false,
    level: "Advanced",
    duration: "4 Days (Intensive) / 6 Weeks (Executive Evening)",
    hours: 32,
    learningModes: ["Live Virtual Classroom", "Self-Paced Cloud"],
    prerequisites: "5 years of information security experience, including at least 3 years in security management.",
    shortDescription: "Align information security programs with business strategy. Master risk management, incident governance, compliance, and enterprise security architecture.",
    detailedOverview: "CISM is the premier management-focused credential for security leaders, CISOs, IT risk managers, and enterprise architects.",
    syllabusModules: [
      {
        moduleNumber: 1,
        title: "Information Security Governance",
        topics: ["Security Strategy Alignment", "Board Level Risk Reporting", "ISO 27001 & NIST CSF Frameworks"]
      },
      {
        moduleNumber: 2,
        title: "Information Risk Management",
        topics: ["Quantitative Risk Assessment", "Business Impact Analysis (BIA)", "Third-Party Vendor Risk Matrix"]
      },
      {
        moduleNumber: 3,
        title: "Information Security Program & Incident Management",
        topics: ["Security Awareness Culture", "Incident Response Governance", "Business Continuity & DR Readiness"]
      }
    ],
    labRequirements: "Executive Strategy Portal with interactive CISO risk simulation tools and policy templates.",
    certificationVoucher: "Includes Official CISM Exam Prep Guide + Practice Exam Engine + Counselor Guidance.",
    image: PLACEHOLDER_IMAGES.cismCourse.url,
    badgeText: "CISO Leadership Path",
    featured: true
  },
  {
    id: "cissp-master",
    code: "CISSP-ISC2",
    title: "Certified Information Systems Security Professional (CISSP)",
    category: "Leadership & CISSP",
    isOfficialEcCouncil: false,
    level: "Master",
    duration: "5 Days (Intensive Boot Camp) / 10 Weeks (Part-time)",
    hours: 45,
    learningModes: ["Live Virtual Classroom", "In-Person Campus"],
    prerequisites: "5 years cumulative paid work experience in 2 or more of the 8 CISSP domains.",
    shortDescription: "The gold standard in information security credentials. Comprehensive coverage of all 8 (ISC)² CBK domains for senior cyber leaders.",
    detailedOverview: "CISSP covers end-to-end security architecture, cryptography, identity & access management, security testing, software development security, and operational resilience.",
    syllabusModules: [
      {
        moduleNumber: 1,
        title: "Security & Risk Management & Asset Security",
        topics: ["Confidentiality, Integrity, Availability", "Legal & Regulatory Compliance", "Asset Classification"]
      },
      {
        moduleNumber: 2,
        title: "Security Architecture & Communication Security",
        topics: ["Security Models (Bell-LaPadula, Biba)", "Cryptographic Systems", "Network Component Hardening"]
      },
      {
        moduleNumber: 3,
        title: "IAM, Security Assessment & Testing",
        topics: ["Identity & Access Control Models", "Vulnerability Scanning", "Security Audit Protocols"]
      },
      {
        moduleNumber: 4,
        title: "Security Operations & Software Development Security",
        topics: ["Incident Management", "Disaster Recovery Planning", "SDLC Security Controls"]
      }
    ],
    labRequirements: "CISSP Adaptive Exam Simulation Engine with 2,500+ domain practice questions.",
    certificationVoucher: "Includes Official (ISC)² CISSP Study Guide + Practice Questions Engine.",
    image: PLACEHOLDER_IMAGES.cismCourse.url,
    badgeText: "Gold Standard Security",
    featured: false
  }
];
