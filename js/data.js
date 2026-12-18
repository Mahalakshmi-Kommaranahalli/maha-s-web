/**
 * Verified project and repository data sourced directly from
 * https://github.com/Mahalakshmi-Kommaranahalli
 */
window.MK_DATA = {
  githubUsername: "Mahalakshmi-Kommaranahalli",
  profile: {
    name: "Kommaranahalli Mahalakshmi",
    email: "mahalakshmikommaranahalli9@gmail.com",
    phone: "+91 9148347604",
    location: "Davanagere, Karnataka, India",
    github: "https://github.com/Mahalakshmi-Kommaranahalli",
    linkedin: "https://www.linkedin.com/in/mahalakshmi-kommaranahalli-06aba0341/",
    twitter: "https://x.com/mahalakshmik225",
    instagram: "https://www.instagram.com/its_me_mahaaaa__/",
    portfolio: "https://mahalakshmi-kommaranahalli.github.io/"
  },

  projects: [
    {
      id: "vajra-kavach",
      title: "Vajra-Kavach",
      category: "IoT & Security",
      date: "Nov 2026",
      description:
        "Offline, CPU-only, deterministic cross-script clinical privacy firewall designed to sanitize heterogeneous hospital records across English, Devanagari Hindi, and Hinglish.",
      highlights: [
        "Protects physician names, clinical narratives, dosages, vitals, and ICD-10 diagnoses during scrubbing.",
        "Performs entity detection across text bodies, CSV headers, JSON keys, metadata paths, and filenames.",
        "Includes multi-tier disjoint-set linkage to reduce false merges on common names."
      ],
      stack: ["Python", "HTML", "Privacy Engineering", "Streamlit"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/Vajra-Kavach",
      live: "https://vajra-kavach-97ka2dqvxdz5sdmreeuwtw.streamlit.app/"
    },
    {
      id: "campushub-erp",
      title: "CampusHub ERP",
      category: "Full-Stack & Web",
      date: "Oct 2026",
      description:
        "Node.js, Express, EJS, and MySQL/MariaDB campus management platform covering student records, faculty, attendance, marks, fees, leave requests, and feedback.",
      highlights: [
        "Converted an earlier PHP CampusHub project into a Node.js and Express server architecture.",
        "Implements session-based admin login and routes for departments, courses, CIE/SEE marks, results, and fee billing.",
        "Includes a schema-only SQL dump (`college_management_system.sql`) with personal records removed."
      ],
      stack: ["Node.js", "Express", "EJS", "MySQL", "Vercel"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/CampusHub-ERP",
      live: "https://campus-hub-erp-xi.vercel.app"
    },
    {
      id: "dealpulse-ai",
      title: "DealPulse AI",
      category: "AI & ML",
      date: "Dec 2026",
      description:
        "Sales intelligence and objection-learning agent built for the 'AI Agents That Learn Using Hindsight' hackathon with persistent cross-call memory.",
      highlights: [
        "Uses a Retain, Recall, and Reflect workflow to structure facts, experiences, and observations across calls.",
        "Built with TypeScript and interactive visualizations including a memory graph and call comparison view."
      ],
      stack: ["TypeScript", "Hindsight Memory", "Groq"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/DealPulse-AI",
      live: ""
    },
    {
      id: "agrimitra-ai",
      title: "AgriMitra AI",
      category: "AI & ML",
      date: "Dec 2026",
      description:
        "Agricultural marketplace web application connecting farmers directly with buyers through live bidding, price insights, and multilingual voice assistance.",
      highlights: [
        "Designed to reduce intermediary price spreads and improve access to wholesale mandi pricing.",
        "Built with React, Vite, Tailwind CSS, Node.js/Express, Python FastAPI, and PostgreSQL."
      ],
      stack: ["React", "JavaScript", "Express", "FastAPI", "PostgreSQL"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/AgriMitra-AI",
      live: "https://agrimitra-ai.netlify.app/"
    },
    {
      id: "proof-of-skill",
      title: "CertiCrypt — Proof of Skill Verifier",
      category: "IoT & Security",
      date: "Oct 2026",
      description:
        "Software-based cryptographic credential verification portal designed to detect forged degrees, transcripts, and certificates.",
      highlights: [
        "Computes SHA-256 hashes of issued certificate JSON and signs them with ECDSA P-256 keys.",
        "Embeds QR verification codes and anchors records in a Merkle Tree for multi-stage validation."
      ],
      stack: ["JavaScript", "SHA-256", "ECDSA P-256", "Merkle Tree"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/Proof-of-Skill-Verifier",
      live: "https://proof-of-skill-verifier.onrender.com/"
    },
    {
      id: "battle-arena",
      title: "BATTLE ARENA",
      category: "Interactive & Games",
      date: "Dec 2026",
      description:
        "Real-time 2D top-down multiplayer browser game supporting up to 4 players per room with server-authoritative simulation and persistent leaderboards.",
      highlights: [
        "Built with Node.js, Express, Socket.IO, HTML5 Canvas, CSS3, JavaScript, and SQLite.",
        "Features matchmaking, 6-character room invite codes, lobby chat, 4 character classes, and touch controls."
      ],
      stack: ["Node.js", "Socket.IO", "HTML5 Canvas", "SQLite"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/BATTLE-ARENA",
      live: ""
    },
    {
      id: "vidyapath",
      title: "VidyaPath",
      category: "Full-Stack & Web",
      date: "Oct 2026",
      description:
        "Scholarship and government scheme matching portal covering educational assistance from Class 10th through undergraduate, postgraduate, and doctoral levels.",
      highlights: [
        "Structured around Central and State Government schemes plus AISHE/UDISE+ institution categories.",
        "Designed with high-contrast official government portal navigation and eligibility matching."
      ],
      stack: ["JavaScript", "Node.js", "Express", "CSS3"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/VidyaPath",
      live: "https://vidyapath-iffl.onrender.com/"
    },
    {
      id: "skillgraph-ai",
      title: "SkillGraph AI",
      category: "AI & ML",
      date: "Nov 2026",
      description:
        "Career intelligence and skill-gap analysis platform using resume parsing, job matching, and structured learning roadmaps.",
      highlights: [
        "Maps candidate resumes against role descriptions using a 300+ concept skill ontology.",
        "Generates skill-gap reports, visual topology views, and structured milestone roadmaps."
      ],
      stack: ["JavaScript", "NLP", "Data Visualization"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/SkillGraph-AI",
      live: "https://mahalakshmi-kommaranahalli.github.io/SkillGraph-AI/"
    },
    {
      id: "landslide-sentinel",
      title: "Landslide Sentinel AI",
      category: "AI & ML",
      date: "Sep 2026",
      description:
        "AI-based landslide risk monitoring and early-warning project listed in the featured section of the GitHub profile.",
      highlights: [
        "Uses environmental and terrain inputs to display landslide risk indicators.",
        "Published as a live web demonstration via GitHub Pages."
      ],
      stack: ["Python", "Machine Learning", "HTML5", "CSS3"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/Landslide-Sentinel-AI",
      live: "https://mahalakshmi-kommaranahalli.github.io/Landslide-Sentinel-AI/"
    },
    {
      id: "mj-hospital",
      title: "MJ Hospital Website",
      category: "Full-Stack & Web",
      date: "Aug 2026",
      description:
        "Responsive healthcare and hospital web portal prototype with doctor directory, department listings, appointment request form, and emergency guidance.",
      highlights: [
        "Includes searchable/filterable doctor listings and a rule-based appointment prioritizer demo.",
        "Mobile-responsive layout hosted live on Vercel."
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/MJ-Hospital",
      live: "https://mj-hospital.vercel.app"
    },
    {
      id: "beacon-edu",
      title: "BeaconEdu",
      category: "AI & ML",
      date: "Oct 2026",
      description:
        "Early student risk identification and intervention decision-support prototype tracking attendance, academic trends, and coursework timeliness.",
      highlights: [
        "Combines attendance velocity, quiz performance, and participation indicators.",
        "Deployed as an interactive web prototype on Netlify."
      ],
      stack: ["JavaScript", "Analytics", "Netlify"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/BeaconEdu",
      live: "https://extraordinary-tanuki-4887a8.netlify.app/"
    },
    {
      id: "lora-irrigation",
      title: "LoRa-Based Smart Irrigation System",
      category: "IoT & Security",
      date: "2025 – 2026",
      description:
        "IoT hardware prototype documented in the official resume using ESP32, LoRa wireless communication, soil sensors, and OLED display concepts.",
      highlights: [
        "Focused on low-power, long-range telemetry for monitoring field moisture.",
        "Supports automated irrigation decisions based on sensor thresholds."
      ],
      stack: ["ESP32", "LoRa", "Arduino IDE", "OLED", "Sensors"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli",
      live: ""
    },
    {
      id: "vtu-notes-5th",
      title: "VTU 5th Sem CSE Course Notes",
      category: "Academics & Notes",
      date: "Oct 2026",
      description:
        "Student-focused web repository organizing VTU 5th Semester Computer Science & Engineering study notes.",
      highlights: [
        "Hosted publicly on GitHub Pages for quick access during coursework preparation."
      ],
      stack: ["HTML", "CSS", "GitHub Pages"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/course-notes",
      live: "https://mahalakshmi-kommaranahalli.github.io/course-notes/"
    },
    {
      id: "vtu-notes-3rd",
      title: "VTU 2025 3rd Sem Notes",
      category: "Academics & Notes",
      date: "Oct 2026",
      description:
        "VTU-focused study portal providing syllabus, notes, and learning materials for 3rd semester students.",
      highlights: [
        "Featured under JITD & Student Projects on the GitHub profile README."
      ],
      stack: ["JavaScript", "HTML", "CSS"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/VTU-2025-3rd-Sem-Notes",
      live: "https://mahalakshmi-kommaranahalli.github.io/VTU-2025-3rd-Sem-Notes/"
    },
    {
      id: "web-tech-programs",
      title: "Web Technology Programs & Assignments",
      category: "Academics & Notes",
      date: "Oct – Nov 2026",
      description:
        "Academic lab programs and web technology assignments maintained publicly on GitHub Pages.",
      highlights: [
        "Covers laboratory implementations alongside AI, Computer Networks, R&M, and TOC coursework."
      ],
      stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/Web-Technology-Programs",
      live: "https://mahalakshmi-kommaranahalli.github.io/Web-Technology-Programs/"
    },
    {
      id: "arrowhead",
      title: "ARROWHEAD — Infinite Logic",
      category: "Interactive & Games",
      date: "Sep 2026",
      description:
        "Minimalist JavaScript browser logic game centered on dense arrow patterns, speed, accuracy, and observation.",
      highlights: [
        "Featured on the GitHub profile README and deployed on GitHub Pages."
      ],
      stack: ["JavaScript", "HTML", "CSS"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/arrowhead",
      live: "https://mahalakshmi-kommaranahalli.github.io/arrowhead/"
    },
    {
      id: "memory-master",
      title: "Memory Master Game",
      category: "Interactive & Games",
      date: "Nov 2026",
      description:
        "Interactive card-matching memory browser game featuring timers, move tracking, and animations.",
      highlights: [
        "Featured on the GitHub profile README and deployed on GitHub Pages."
      ],
      stack: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/Mahalakshmi-Kommaranahalli/memory-master-game",
      live: "https://mahalakshmi-kommaranahalli.github.io/memory-master-game/"
    }
  ],

  /* Fallback snapshot from GitHub API (Dec 2026) if live API is rate-limited or offline */
  fallbackRepos: [
    { name: "DealPulse-AI", description: "Sales Intelligence Powered by Hindsight Memory", language: "TypeScript", pushed_at: "2026-12-15", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/DealPulse-AI", homepage: "" },
    { name: "BATTLE-ARENA", description: "Real-Time Multiplayer Browser Game", language: "JavaScript", pushed_at: "2026-12-14", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/BATTLE-ARENA", homepage: "" },
    { name: "LifePilot-AI", description: "", language: "TypeScript", pushed_at: "2026-12-05", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/LifePilot-AI", homepage: "" },
    { name: "AgriMitra-AI", description: "AI-powered agricultural marketplace with live bidding and multilingual voice assistance", language: "JavaScript", pushed_at: "2026-12-05", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/AgriMitra-AI", homepage: "https://agrimitra-ai.netlify.app/" },
    { name: "Vajra-Kavach", description: "Deterministic Cross-Script Clinical Privacy Firewall", language: "HTML", pushed_at: "2026-11-26", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/Vajra-Kavach", homepage: "https://vajra-kavach-97ka2dqvxdz5sdmreeuwtw.streamlit.app/" },
    { name: "LIFE-MEMORY-AI", description: "", language: "JavaScript", pushed_at: "2026-11-25", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/LIFE-MEMORY-AI", homepage: "https://life-memory-ai.netlify.app/chat" },
    { name: "SkillGraph-AI", description: "Career Intelligence and Skill Gap Analysis Platform", language: "JavaScript", pushed_at: "2026-11-20", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/SkillGraph-AI", homepage: "https://mahalakshmi-kommaranahalli.github.io/SkillGraph-AI/" },
    { name: "ASSIGNMENTS", description: "Academic assignments and web technology coursework", language: "HTML", pushed_at: "2026-11-14", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/ASSIGNMENTS", homepage: "https://mahalakshmi-kommaranahalli.github.io/ASSIGNMENTS/" },
    { name: "memory-master-game", description: "Interactive card matching memory game", language: "HTML", pushed_at: "2026-11-13", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/memory-master-game", homepage: "https://mahalakshmi-kommaranahalli.github.io/memory-master-game/" },
    { name: "foodloop", description: "", language: "TypeScript", pushed_at: "2026-11-12", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/foodloop", homepage: "" },
    { name: "Placement_Quiz", description: "", language: "JavaScript", pushed_at: "2026-11-06", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/Placement_Quiz", homepage: "https://mahalakshmi-kommaranahalli.github.io/Placement_Quiz/" },
    { name: "BeaconEdu", description: "Early Student Risk Identification & Intervention Platform", language: "JavaScript", pushed_at: "2026-10-31", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/BeaconEdu", homepage: "https://extraordinary-tanuki-4887a8.netlify.app/" },
    { name: "Proof-of-Skill-Verifier", description: "Cryptographic Proof of Skill Verifier", language: "JavaScript", pushed_at: "2026-10-23", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/Proof-of-Skill-Verifier", homepage: "https://proof-of-skill-verifier.onrender.com/" },
    { name: "course-notes", description: "VTU NOTES FOR 5TH SEM CSE", language: "HTML", pushed_at: "2026-10-23", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/course-notes", homepage: "https://mahalakshmi-kommaranahalli.github.io/course-notes/" },
    { name: "VidyaPath", description: "National Scholarship & Government Scheme Matchmaker", language: "JavaScript", pushed_at: "2026-10-16", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/VidyaPath", homepage: "https://vidyapath-iffl.onrender.com/" },
    { name: "Web-Technology-Programs", description: "Web Technology laboratory programs", language: "HTML", pushed_at: "2026-10-13", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/Web-Technology-Programs", homepage: "https://mahalakshmi-kommaranahalli.github.io/Web-Technology-Programs/" },
    { name: "CampusHub-ERP", description: "Node.js / Express campus management platform", language: "EJS", pushed_at: "2026-10-12", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/CampusHub-ERP", homepage: "https://campus-hub-erp-xi.vercel.app" },
    { name: "VTU-2025-3rd-Sem-Notes", description: "VTU 3rd semester syllabus and study resources", language: "JavaScript", pushed_at: "2026-10-11", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/VTU-2025-3rd-Sem-Notes", homepage: "https://mahalakshmi-kommaranahalli.github.io/VTU-2025-3rd-Sem-Notes/" },
    { name: "arrowhead", description: "Minimalist infinite logic game", language: "JavaScript", pushed_at: "2026-09-20", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/arrowhead", homepage: "https://mahalakshmi-kommaranahalli.github.io/arrowhead/" },
    { name: "Landslide-Sentinel-AI", description: "AI-based landslide risk monitoring and early-warning project", language: "Python", pushed_at: "2026-09-11", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/Landslide-Sentinel-AI", homepage: "https://mahalakshmi-kommaranahalli.github.io/Landslide-Sentinel-AI/" },
    { name: "MJ-Hospital", description: "Hospital platform web prototype", language: "HTML", pushed_at: "2026-08-19", html_url: "https://github.com/Mahalakshmi-Kommaranahalli/MJ-Hospital", homepage: "https://mj-hospital.vercel.app" }
  ]
};
