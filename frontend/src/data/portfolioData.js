// Burri Vishnu Venkata Rama Sai — Portfolio Data (Analyzed from Resume & GitHub @Burrisaiyadav)

export const personalInfo = {
  name: "Burri Vishnu Venkata Rama Sai",
  shortName: "Vishnu Sai",
  title: "Software Engineer · AI & Data Science",
  tagline: "Specializing in NLP, Computer Vision, and Scalable Full-Stack Systems",
  phone: "+91-6301910135",
  email: "2300080221aids@gmail.com",
  linkedin: "https://linkedin.com/in/burri-vishnu",
  linkedinHandle: "burri-vishnu",
  github: "https://github.com/Burrisaiyadav",
  githubHandle: "Burrisaiyadav",
  location: "Hyderabad / Vijayawada, India",
  summary:
    "Final-year AI & Data Science student specializing in NLP and computer vision, focused on building products that create real-world impact. Co-founded Artikin, where I led a team of 10+ members to build a production-ready platform for the creative industry and contributed to generating funding for the venture. Experienced in full-stack development, AI/ML, and turning ideas into scalable products. Looking to bring the same ownership and problem-solving mindset to Software Engineering or ML Engineering roles.",
  status: "Available for Full-Time SWE & ML Roles",
};

// ONLY words in Tech Stack as requested:
export const techTicker = [
  "PYTHON",
  "JAVA",
  "JAVASCRIPT",
  "TYPESCRIPT",
  "REACT.JS",
  "SPRING BOOT",
  "EXPRESS.JS",
  "POSTGRESQL",
  "MYSQL",
  "OPENCV",
  "MEDIAPIPE",
  "NUMPY",
  "MACHINE LEARNING",
  "DEEP LEARNING",
  "LLMS & NLP",
  "COMPUTER VISION",
  "GENERATIVE AI",
  "TAILWIND CSS",
  "BOOTSTRAP",
  "REST APIS",
  "JWT AUTH",
  "GIT & GITHUB",
  "ORACLE CLOUD",
  "FIGMA",
];

export const educationList = [
  {
    institution: "KL University",
    location: "Vijayawada, India",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    period: "2023 – 2027",
    cgpa: "8.64 / 10.0",
    highlight: "Core focus: Deep Learning, Computer Vision, Distributed Microservices",
  },
  {
    institution: "Sri Sadhana JR College",
    location: "Markapur, India",
    degree: "Intermediate, APBIE – PCM",
    period: "2021 – 2023",
    highlight: "Physics, Chemistry, Mathematics",
  },
  {
    institution: "Vasavi Vidyanikethan",
    location: "Markapur, India",
    degree: "Secondary (Class X), BSEAP",
    period: "2021",
    highlight: "Distinction in Science & Mathematics",
  },
];

export const achievements = [
  {
    id: "artikin",
    title: "AI Product Innovation — Artikin",
    role: "Fullstack Developer & Co-Founder",
    location: "Hyderabad",
    period: "2025",
    points: [
      "Architected and integrated AI-powered features using LLMs, NLP, Computer Vision, and Generative AI, enhancing product innovation and user engagement.",
      "Contributed to attracting an international investment proposal (Ireland) by building scalable AI solutions that enhanced talent discovery, creator engagement, and the overall creative ecosystem.",
      "Led a team of 10+ engineers and designers to build a production-ready web platform with automated curation.",
    ],
    highlight: "Secured Ireland Investment Proposal & Led 10+ Engineers",
    category: "Venture & AI Leadership",
    bgGradient: "linear-gradient(135deg, #f06a38 0%, #ff9f43 100%)",
  },
  {
    id: "freelance-sdlc",
    title: "Business Impact Platform",
    role: "Freelance Full-Stack Software Developer",
    location: "Remote",
    period: "2025",
    points: [
      "Designed, developed, and deployed a scalable platform using React, Spring Boot, SQL, REST APIs, and Git.",
      "Delivered an end-to-end platform, managing the complete SDLC from requirements to deployment.",
      "Directly enabled the client to generate approximately 1 Crore in annual business turnover through automated processing.",
    ],
    highlight: "Enabled ₹1 Crore Annual Business Turnover for Client",
    category: "Enterprise Full-Stack",
    bgGradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
  },
  {
    id: "guidewire",
    title: "Guidewire Hackathon — TrustPay",
    role: "Lead Full-Stack Architect",
    location: "National Hackathon",
    period: "2025",
    points: [
      "Developed TrustPay, enabling secure online transactions with real-time payment verification and automated order management.",
      "Built resilient Spring Boot microservices and SQL schemas integrated with Razorpay for a seamless, scalable experience.",
    ],
    highlight: "Guidewire Hackathon Finalist & FinTech Architecture",
    category: "Fintech & Security",
    bgGradient: "linear-gradient(135deg, #7852ff 0%, #9b51e0 100%)",
  },
];

export const projectsData = [
  {
    id: "project-1",
    title: "Dinasari: AI Rural Workforce & AgTech Platform",
    category: "AI & Full Stack",
    shortDesc: "End-to-end AI platform connecting daily wage workers, farmers, and machinery providers with geospatial matching.",
    description:
      "A full-stack AI application addressing agricultural workforce fragmentation. Features intelligent job matching based on worker skills and availability, real-time Google Maps geolocation radius querying, JWT-secured authentication, REST APIs, and PostgreSQL database schemas.",
    stack: ["React.js", "TypeScript", "PostgreSQL", "JWT", "Google Maps API", "REST APIs", "Git"],
    githubUrl: "https://github.com/Burrisaiyadav/Dinasari-landingpage",
    demoUrl: "https://dinasari.vercel.app",
    impact: "Democratizing agricultural labor and machinery discovery",
    featured: true,
    visualGradient: "linear-gradient(135deg, #093028 0%, #237a57 100%)",
    accentColor: "#10b981",
  },
  {
    id: "project-2",
    title: "Hand Gesture Music Controller & Air-Canvas",
    category: "Computer Vision",
    shortDesc: "Real-time computer vision application enabling touchless music control and air-drawing via MediaPipe and OpenCV.",
    description:
      "Engineered an interactive Human-Computer Interaction (HCI) system utilizing MediaPipe Hands for 21-keypoint 3D landmark detection and OpenCV for video frame processing. Implemented custom spatial geometric distance algorithms for dynamic gesture recognition with sub-15ms latency.",
    stack: ["Python", "OpenCV", "MediaPipe", "NumPy", "JavaScript", "HCI"],
    githubUrl: "https://github.com/Burrisaiyadav/Hand-Gesture-Music",
    demoUrl: "https://hand-gesture-music.vercel.app",
    impact: "< 15ms latency real-time gesture recognition & 98% tracking accuracy",
    featured: true,
    visualGradient: "linear-gradient(135deg, #4b1248 0%, #f0c27b 100%)",
    accentColor: "#f06a38",
  },
  {
    id: "project-3",
    title: "Artikin: AI Creative Industry Ecosystem",
    category: "AI Product Innovation",
    shortDesc: "Creative platform connecting talent and enterprises with LLM curation, computer vision, and generative tools.",
    description:
      "Co-founded and architected the AI capabilities for Artikin. Integrated LLM pipelines for portfolio summarization, computer vision aesthetic analysis, and generative workflows for creator engagement. Successfully led the pitch that attracted an international investment proposal from Ireland.",
    stack: ["LLMs", "NLP", "Generative AI", "Computer Vision", "React", "JavaScript"],
    githubUrl: "https://github.com/Burrisaiyadav/Artikin-launch",
    demoUrl: "https://artikin-blog.vercel.app",
    impact: "Attracted Ireland Investment Proposal & scaled to 10+ team members",
    featured: true,
    visualGradient: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    accentColor: "#38bdf8",
  },
  {
    id: "project-4",
    title: "TrustPay: Guidewire Hackathon Payment Gateway",
    category: "Fintech & Security",
    shortDesc: "High-security payment gateway application with real-time verification and automated order management.",
    description:
      "Developed for the Guidewire Hackathon to deliver a fault-tolerant payment experience. Features automated double-entry ledger state machine, Razorpay checkout hooks, cryptographic payment signature validation, and scalable Spring Boot REST microservices with robust SQL data integrity.",
    stack: ["React.js", "Spring Boot", "SQL", "Razorpay", "REST APIs", "Git"],
    githubUrl: "https://github.com/Burrisaiyadav/portfolio",
    demoUrl: "https://github.com/Burrisaiyadav",
    impact: "Real-time payment verification & automated order management",
    featured: true,
    visualGradient: "linear-gradient(135deg, #141e30 0%, #243b55 100%)",
    accentColor: "#a855f7",
  },
];

export const skillsData = [
  {
    category: "AI & Machine Learning",
    icon: "Brain",
    skills: ["Machine Learning", "Deep Learning", "LLMs", "NLP", "Computer Vision", "Generative AI", "MediaPipe", "OpenCV", "NumPy"],
  },
  {
    category: "Languages",
    icon: "Code",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML/CSS"],
  },
  {
    category: "Frameworks & Backend",
    icon: "Server",
    skills: ["React.js", "Spring Boot", "Express.js", "REST APIs", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Databases & Cloud",
    icon: "Database",
    skills: ["PostgreSQL", "MySQL", "Oracle Cloud Infrastructure", "JWT Authentication"],
  },
  {
    category: "Dev Tools & Methods",
    icon: "Wrench",
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Figma", "SDLC"],
  },
];

export const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025",
    issuer: "Oracle Corporation",
    year: "2025",
  },
  {
    title: "Cambridge English Certificate",
    issuer: "Cambridge Assessment",
    year: "2024",
  },
];
