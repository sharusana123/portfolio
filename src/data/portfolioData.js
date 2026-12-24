export const profile = {
  name: "SHARULEKHA G",
  initials: "SG",
  role: "Java Developer",
  roles: [
    "Java & Spring Boot Developer",
    "REST API & Backend Engineer",
    "Python & PDF Tooling Builder",
    "IoT & Embedded Prototyper",
  ],
  location: "Madurai, Tamil Nadu",
  phone: "+91 7200677406",
  email: "sharusana28@gmail.com",
  availability: "Open to Java & Backend Developer Roles",
  summary:
    "I am a B.Tech student interested in software development, especially Java and Full Stack Development. I enjoy learning new technologies, solving problems, and developing useful applications. I am a quick learner, hardworking, and responsible. I focus on completing my work on time, improving my skills, and giving my best in every task.",
  links: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    pdfwithus: "https://pdfwithus.com/",
  },
};

export const education = [
  {
    institution: "PSNACET",
    degree: "B.Tech — Computer Science and Business Systems",
    period: "2023 – 2027",
    score: "CGPA: 7.74",
    highlight: true,
    details: "Focused on Core Java, Backend Architecture, Database Management Systems, and Business-oriented Software Engineering.",
  },
  {
    institution: "Velammal Bodhi Campus, Madurai",
    degree: "Higher Secondary Certificate (HSC)",
    period: "2023",
    score: "62%",
    highlight: false,
    details: "Completed higher secondary education with a foundation in Mathematics and Computer Science.",
  },
  {
    institution: "Velammal Bodhi Campus, Madurai",
    degree: "Secondary School Leaving Certificate (SSLC)",
    period: "2021",
    score: "72%",
    highlight: false,
    details: "Completed secondary schooling in Madurai, Tamil Nadu.",
  },
];

export const skillCategories = [
  {
    id: "backend",
    label: "Java & Backend",
    accent: "cyan",
    items: [
      { name: "Core Java", level: "Core" },
      { name: "Spring Boot", level: "Framework" },
      { name: "JDBC", level: "Data Access" },
      { name: "REST APIs", level: "Architecture" },
      { name: "Java Collections", level: "Data Structures" },
      { name: "Exception Handling", level: "Reliability" },
    ],
  },
  {
    id: "web-db",
    label: "Web & Database",
    accent: "emerald",
    items: [
      { name: "PostgreSQL", level: "RDBMS" },
      { name: "SQL Queries", level: "Optimization" },
      { name: "HTML", level: "Markup" },
      { name: "CSS", level: "Styling" },
      { name: "JavaScript", level: "Interactivity" },
    ],
  },
  {
    id: "languages",
    label: "Programming Languages",
    accent: "violet",
    items: [
      { name: "Java", level: "Primary" },
      { name: "SQL", level: "Database" },
      { name: "Python", level: "Scripting & PDF" },
      { name: "JavaScript", level: "Web" },
    ],
  },
  {
    id: "concepts",
    label: "Concepts & Tools",
    accent: "amber",
    items: [
      { name: "OOP", level: "Paradigm" },
      { name: "CRUD", level: "Operations" },
      { name: "Authentication", level: "Security" },
      { name: "Backend Development", level: "Systems" },
      { name: "Git", level: "Version Control" },
      { name: "GitHub", level: "Collaboration" },
      { name: "VS Code", level: "IDE" },
    ],
  },
];

export const experiences = [
  {
    role: "Software Developer",
    company: "Simatrix Academy | PDFWithUs",
    location: "Product & Platform",
    period: "Oct 2026 – Dec 2026",
    type: "Software Development",
    highlights: [
      "Developed Python backend functions to support PDF processing features for the PDFWithUs platform.",
      "Designed and refined PDF tool user interfaces, improving usability and navigation workflows.",
    ],
    stack: ["Python", "PDF Processing", "UI/UX", "Backend Logic"],
    links: [
      { label: "Simatrix Academy", href: "https://simatrixacademy.com" },
      { label: "PDFWithUs", href: "https://pdfwithus.com" },
    ],
  },
  {
    role: "Project Management Intern",
    company: "Biztech Softsys (M) Sdn. Bhd.",
    location: "Remote",
    period: "Jun 2026 – Jul 2026",
    type: "Internship",
    highlights: [
      "Supported requirement gathering, task tracking, SDLC documentation and project coordination.",
    ],
    stack: ["SDLC", "Requirement Gathering", "Task Tracking", "Coordination"],
  },
  {
    role: "Java Development Intern",
    company: "Saiket Systems",
    location: "Chennai",
    period: "Jul 2025 – Aug 2025",
    type: "Internship",
    highlights: [
      "Developed and tested Java application logic using OOP, Collections Framework and exception handling.",
      "Debugged Java applications and supported backend testing and stability improvements.",
    ],
    stack: ["Core Java", "OOP", "Collections Framework", "Exception Handling"],
  },
];

export const projects = [
  {
    id: "rapl-learning",
    title: "RAPL Learning App",
    image: "/images/project-library.jpg",
    category: "Java & Backend",
    tagline: "Interactive developer tutorials, live browser playground & structured learning docs.",
    stack: ["Java", "Web App", "Interactive Docs", "Playground UI"],
    summary:
      "Designed an interactive learning platform featuring structured tutorials, a live browser coding playground, and quick reference documentation for clean developer onboarding.",
    highlights: [
      "Organized Docs, Tutorials, Playground, and Reference navigation in a clean sidebar layout.",
      "Built interactive tutorial cards with hands-on browser coding workflows.",
      "Streamlined developer learning with quick keyboard search and clear lesson tracks.",
    ],
    accent: "from-blue-500/20 to-indigo-500/20",
    borderAccent: "hover:border-blue-500/45",
  },
  {
    id: "library-management",
    title: "Library Management System",
    image: "/images/project-library.jpg",
    category: "Java & Backend",
    tagline: "RESTful backend for 100+ library records with authentication & optimized SQL.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "JDBC", "SQL"],
    summary:
      "Built REST APIs, authentication and CRUD operations for 100+ records using JDBC and SQL. Optimized SQL queries and backend data operations for efficient record management.",
    highlights: [
      "Designed RESTful API endpoints with Spring Boot for seamless record management.",
      "Implemented user authentication and full CRUD workflows across 100+ library records.",
      "Optimized PostgreSQL & JDBC queries to reduce latency and improve data integrity.",
    ],
    accent: "from-blue-500/20 to-sky-500/20",
    borderAccent: "hover:border-blue-500/45",
  },
  {
    id: "cake-shop",
    title: "Cake Shop Application",
    image: "/images/project-cakeshop.jpg",
    category: "Java & Backend",
    tagline: "OOP-driven retail & billing system with dynamic pricing and order processing.",
    stack: ["Core Java", "JDBC", "SQL", "OOP"],
    summary:
      "Developed product management, dynamic pricing, billing and order processing using OOP and JDBC.",
    highlights: [
      "Architected modular Core Java classes using Object-Oriented Programming principles.",
      "Implemented dynamic pricing logic, automated billing, and persistent order processing via JDBC.",
      "Connected application state cleanly to relational SQL storage.",
    ],
    accent: "from-sky-500/20 to-indigo-500/20",
    borderAccent: "hover:border-blue-500/45",
  },
  {
    id: "smart-hospital-drive",
    title: "Smart Hospital Drive",
    image: "/images/project-hospital.jpg",
    category: "IoT & Hardware",
    tagline: "Real-time vehicle monitoring with smart parking and pothole detection.",
    stack: ["ESP32", "GPS", "IoT", "Embedded"],
    summary:
      "Created smart parking and pothole detection with GPS-based real-time vehicle monitoring.",
    highlights: [
      "Built on ESP32 microcontroller integrated with GPS for live location tracking.",
      "Implemented automated pothole detection and smart parking availability alerts.",
      "Engineered real-time telemetry tailored for safer hospital campus navigation.",
    ],
    accent: "from-blue-500/20 to-indigo-500/20",
    borderAccent: "hover:border-blue-500/45",
  },
  {
    id: "milk-quality",
    title: "Milk Quality Detection System",
    image: "/images/project-milk.jpg",
    category: "IoT & Hardware",
    tagline: "Multi-sensor IoT pipeline for real-time dairy quality analysis.",
    stack: ["ESP32", "IoT", "Sensors", "pH / TDS / Gas"],
    summary:
      "Integrated pH, gas, TDS and temperature sensors for real-time milk quality monitoring.",
    highlights: [
      "Calibrated and fused readings from pH, gas, TDS, and temperature sensors on ESP32.",
      "Enabled real-time adulteration and spoilage detection through continuous monitoring.",
      "Designed a practical hardware-software bridge for rapid quality checks.",
    ],
    accent: "from-indigo-500/20 to-blue-500/20",
    borderAccent: "hover:border-blue-500/45",
  },
];

export const certifications = [
  {
    title: "Full Stack Development and Database Management",
    issuer: "Magizhchi Software",
    tag: "Full Stack & DB",
  },
  {
    title: "Python Basics",
    issuer: "Infosys Springboard",
    tag: "Programming",
  },
];

export const hackathons = [
  {
    title: "Tech Spectrum 2024",
    venue: "SRM Institute",
    year: "2024",
  },
  {
    title: "Tech Tatva 2025",
    venue: "Maharaja Institute of Technology, Mysore",
    year: "2025",
  },
];
