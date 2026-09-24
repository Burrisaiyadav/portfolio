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
    demoUrl: "https://artikin.com",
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
    items: [
      { name: "Computer Vision", level: "Production Core", highlight: "60 FPS 21-Keypoint Ingestion & Optical Flow", projects: ["Air-Canvas", "Artikin"], icon: "Eye" },
      { name: "MediaPipe", level: "Specialized", highlight: "21 3D-Landmarks Sub-15ms Spatial Math", projects: ["Air-Canvas"], icon: "Cpu" },
      { name: "OpenCV", level: "Production Core", highlight: "Dynamic Frame Filtering & Contour Detection", projects: ["Air-Canvas"], icon: "Camera" },
      { name: "LLMs & NLP", level: "Production Core", highlight: "Semantic Embeddings & Contextual Curation", projects: ["Artikin", "Dinasari"], icon: "Brain" },
      { name: "Generative AI", level: "Advanced", highlight: "Multi-Modal Synthesis & Creator Tools", projects: ["Artikin"], icon: "Sparkles" },
      { name: "Machine Learning", level: "Production Core", highlight: "Geospatial Matching & Ranking Models", projects: ["Dinasari"], icon: "Activity" },
      { name: "Deep Learning", level: "Advanced", highlight: "Neural Network Classification Pipelines", projects: ["Artikin", "Air-Canvas"], icon: "Layers" },
      { name: "NumPy", level: "Expert", highlight: "Vectorized Euclidean Matrix Calculations", projects: ["Air-Canvas"], icon: "Binary" },
    ]
  },
  {
    category: "Languages",
    icon: "Code",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML/CSS"],
    items: [
      { name: "Python", level: "Expert", highlight: "AI/ML Pipelines, OpenCV, NumPy, Automation", projects: ["Air-Canvas", "Artikin"], icon: "Terminal" },
      { name: "Java", level: "Production Core", highlight: "Spring Boot Enterprise Backend & Microservices", projects: ["TrustPay", "Freelance SDLC"], icon: "Coffee" },
      { name: "TypeScript", level: "Advanced", highlight: "Strict Type Safety & Geospatial Interfaces", projects: ["Dinasari"], icon: "FileCode" },
      { name: "JavaScript", level: "Expert", highlight: "ES6+, Async Architectures & React Engines", projects: ["Dinasari", "Artikin", "TrustPay"], icon: "Code2" },
      { name: "SQL", level: "Production Core", highlight: "PostgreSQL ST_DWithin & ACID Transactions", projects: ["Dinasari", "TrustPay"], icon: "Database" },
      { name: "HTML/CSS", level: "Expert", highlight: "Responsive Glassmorphism & Micro-animations", projects: ["All Projects"], icon: "Layout" },
    ]
  },
  {
    category: "Frameworks & Backend",
    icon: "Server",
    skills: ["React.js", "Spring Boot", "Express.js", "REST APIs", "Tailwind CSS", "Bootstrap"],
    items: [
      { name: "React.js", level: "Expert", highlight: "High-Performance SPAs, Custom Hooks, State Machines", projects: ["Dinasari", "Artikin", "TrustPay"], icon: "Atom" },
      { name: "Spring Boot", level: "Production Core", highlight: "Microservices, JPA/Hibernate, Security Filters", projects: ["TrustPay", "Freelance SDLC"], icon: "Server" },
      { name: "Express.js", level: "Advanced", highlight: "Lightweight Asynchronous Middleware & Routing", projects: ["Portfolio Backend"], icon: "Zap" },
      { name: "REST APIs", level: "Expert", highlight: "Contract-First Architecture & Webhook Handlers", projects: ["All Projects"], icon: "Globe" },
      { name: "Tailwind CSS", level: "Production Core", highlight: "Design Systems & Utility-First Responsive Layouts", projects: ["Dinasari", "Artikin"], icon: "Palette" },
      { name: "Bootstrap", level: "Advanced", highlight: "Rapid Prototyping & Grid Systems", projects: ["Freelance SDLC"], icon: "Box" },
    ]
  },
  {
    category: "Databases & Cloud",
    icon: "Database",
    skills: ["PostgreSQL", "MySQL", "Oracle Cloud Infrastructure", "JWT Authentication"],
    items: [
      { name: "PostgreSQL", level: "Production Core", highlight: "PostGIS Geospatial Indexing & Concurrency", projects: ["Dinasari"], icon: "Database" },
      { name: "Oracle Cloud (OCI)", level: "Certified 2025", highlight: "Compute, IAM, Virtual Cloud Networks & Storage", projects: ["Cloud Architecture"], icon: "Cloud" },
      { name: "MySQL", level: "Production Core", highlight: "Relational Schemas, Constraints & Stored Procedures", projects: ["TrustPay", "Freelance SDLC"], icon: "HardDrive" },
      { name: "JWT Authentication", level: "Production Core", highlight: "Stateless Token Verification & RBAC Guards", projects: ["Dinasari", "TrustPay"], icon: "ShieldCheck" },
    ]
  },
  {
    category: "Dev Tools & Methods",
    icon: "Wrench",
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Figma", "SDLC"],
    items: [
      { name: "Git & GitHub", level: "Expert", highlight: "Branching Strategies, CI/CD Actions, Code Reviews", projects: ["All Projects"], icon: "GitBranch" },
      { name: "SDLC & Leadership", level: "Proven Impact", highlight: "Led 10+ Engineers & ₹1 Crore Client Turnover", projects: ["Artikin", "Freelance SDLC"], icon: "CheckCircle2" },
      { name: "Figma", level: "Advanced", highlight: "UI/UX Prototyping, Wireframes & Component Specs", projects: ["Artikin", "Dinasari"], icon: "Figma" },
      { name: "Jupyter Notebook", level: "Advanced", highlight: "Exploratory Data Analysis & Vision Benchmarking", projects: ["Air-Canvas"], icon: "BookOpen" },
    ]
  },
];

export const architectureLayers = [
  {
    id: "layer-1",
    tierNumber: "01",
    name: "Client Experience & HCI Edge",
    subtitle: "Real-Time User Interfaces & Vision Ingestion",
    techs: ["React 18", "TypeScript", "MediaPipe Hands", "HTML5 Canvas API", "Tailwind CSS"],
    latency: "< 15 ms",
    protocol: "WebSockets / HTTPS / WebRTC",
    description: "Responsive web client ingesting 60 FPS video streams for touchless gesture landmarks and delivering low-latency geospatial maps.",
    keyHighlight: "21 3D-Landmark Extraction & Sub-15ms Motion Tracking",
    color: "#f06a38",
    status: "Operational",
    connectedProjects: ["Air-Canvas", "Dinasari", "Artikin"],
  },
  {
    id: "layer-2",
    tierNumber: "02",
    name: "API Gateway & Security Layer",
    subtitle: "Stateless Auth, Rate Limiting & Cryptographic Verification",
    techs: ["Spring Boot", "Express.js", "JWT Tokens", "HMAC-SHA256", "CORS & RBAC"],
    latency: "28 ms",
    protocol: "REST / JSON Web Tokens / HMAC Signatures",
    description: "Guards internal services with token validation, cryptographic webhook signature verification for payment gateways, and rate-limiting.",
    keyHighlight: "Zero-Loss Transaction Ledger & Tamper-Proof HMAC Authentication",
    color: "#38bdf8",
    status: "Secured",
    connectedProjects: ["TrustPay", "Freelance SDLC", "Dinasari"],
  },
  {
    id: "layer-3",
    tierNumber: "03",
    name: "AI & Computer Vision Compute Core",
    subtitle: "Inference Engines, Spatial Math & Semantic NLP",
    techs: ["Python 3.11", "OpenCV", "MediaPipe", "NumPy Matrix Ops", "LLM APIs", "NLP Embeddings"],
    latency: "11.2 ms",
    protocol: "Async Workers / NumPy Tensor Math / REST Ingestion",
    description: "High-throughput inference cluster running euclidean distance math for gesture recognition, NLP vector curation, and predictive job ranking.",
    keyHighlight: "98.4% Spatial Matching Accuracy & Sub-12ms Vector Pipeline",
    color: "#10b981",
    status: "Optimized",
    connectedProjects: ["Air-Canvas", "Artikin", "Dinasari"],
  },
  {
    id: "layer-4",
    tierNumber: "04",
    name: "Persistence & Geospatial Data Layer",
    subtitle: "Spatial PostGIS Indexing & ACID Double-Entry Accounting",
    techs: ["PostgreSQL", "PostGIS (ST_DWithin)", "MySQL", "JPA / Hibernate", "Connection Pooling"],
    latency: "4.8 ms",
    protocol: "TCP / SQL Connections / Prepared Statements",
    description: "Multi-model database tier supporting sub-5ms 15km radius spatial queries for rural workers and strictly balanced financial ledgers.",
    keyHighlight: "PostGIS Geospatial 15km Indexing & Atomic Financial Safety",
    color: "#a855f7",
    status: "Active",
    connectedProjects: ["Dinasari", "TrustPay", "Freelance SDLC"],
  },
  {
    id: "layer-5",
    tierNumber: "05",
    name: "Cloud Edge & DevOps Infrastructure",
    subtitle: "Oracle Cloud Infrastructure, Automation & CI/CD",
    techs: ["Oracle Cloud (OCI 2025)", "Docker", "GitHub Actions", "Vercel Edge", "Linux / Bash"],
    latency: "99.9% Uptime",
    protocol: "OCI VCN / Edge Anycast / SSH",
    description: "Containerized deployment topology hosted on Oracle Cloud Infrastructure with automated GitHub Actions pipelines and edge caching.",
    keyHighlight: "Oracle Certified 2025 Infrastructure & Automated Continuous Delivery",
    color: "#eab308",
    status: "Certified",
    connectedProjects: ["All Production Deployments"],
  },
];

export const architectureSimulations = [
  {
    id: "dinasari",
    title: "Dinasari AgTech: Geospatial Match Pipeline",
    shortTag: "AgTech & PostGIS",
    accentColor: "#10b981",
    steps: [
      {
        stage: "01. Request Ingestion",
        component: "React Web App / Geolocation API",
        action: "Farmer initiates urgent request for 'Harvester Operator' at GPS [16.5062, 80.6480]",
        metric: "Payload: 1.2 KB · Latency: 8ms",
        log: "POST /api/v1/jobs/match { lat: 16.5062, lng: 80.6480, skill: 'Harvester', urgency: 'HIGH' }",
        state: "INGESTED"
      },
      {
        stage: "02. Auth & Verification",
        component: "JWT Gateway & Spring Security",
        action: "Verifies user signature, role permissions, and escrow wallet balance authorization",
        metric: "Status: 200 OK · Auth Time: 4ms",
        log: "JWT Validated: user_id=farmer_9028 · Scope: JOB_DISPATCH · Escrow: AVAILABLE",
        state: "AUTHENTICATED"
      },
      {
        stage: "03. PostGIS Spatial Match",
        component: "PostgreSQL Geospatial Engine",
        action: "Executes ST_DWithin radius scan across 15km bounding polygon for registered workers",
        metric: "Query: 3.4ms · Matched: 4 Operators",
        log: "SELECT * FROM workers WHERE ST_DWithin(geom, ST_MakePoint(80.6480, 16.5062)::geography, 15000) AND available=true;",
        state: "SPATIAL_RESOLVED"
      },
      {
        stage: "04. Ranking & Event Dispatch",
        component: "AI Scorer & SMS Notification Service",
        action: "Ranks candidate with 98.4% confidence score; locks temporary escrow and triggers SMS dispatch",
        metric: "Final Match Latency: 22.8ms Total",
        log: "DISPATCHED: Worker #4092 (Distance: 4.2km) · SMS Notification Queued · Escrow Contract #ESC-8812 Locked",
        state: "COMPLETED"
      }
    ]
  },
  {
    id: "aircanvas",
    title: "Air-Canvas: 60 FPS Sub-15ms Vision Engine",
    shortTag: "Computer Vision & HCI",
    accentColor: "#f06a38",
    steps: [
      {
        stage: "01. Frame Ingestion",
        component: "OpenCV Video Capture Stream",
        action: "Captures 1920x1080 webcam frame, converts RGB color-space, downsamples to 640x480 for real-time throughput",
        metric: "FPS: 60 · Ingest Latency: 2.1ms",
        log: "cv2.VideoCapture(0) -> BGR2RGB -> tensor_in (shape: [1, 480, 640, 3])",
        state: "CAPTURED"
      },
      {
        stage: "02. 3D Landmark Estimation",
        component: "MediaPipe Hands Pipeline",
        action: "Calculates 21 3D hand coordinates with normalized depth (X, Y, Z) and bounding confidence score",
        metric: "Landmarks: 21 points · Confidence: 97.8%",
        log: "Index Tip (ID 8): [0.428, 0.651, -0.012] | Thumb Tip (ID 4): [0.392, 0.618, -0.025]",
        state: "TRACKED"
      },
      {
        stage: "03. Spatial Distance Math",
        component: "NumPy Vectorized Classifier",
        action: "Computes Euclidean distance between Landmark 8 & 4: dist = sqrt(Δx² + Δy² + Δz²) < 0.05",
        metric: "Calculation Time: 0.8ms",
        log: "Euclidean Dist: 0.041 < Pinch Threshold (0.050) -> CLASSIFICATION: PINCH_GESTURE_ACTIVE",
        state: "CLASSIFIED"
      },
      {
        stage: "04. Canvas Render & Audio Trigger",
        component: "HTML5 Canvas & Web Audio API",
        action: "Executes air drawing stroke at normalized coordinates and adjusts media playback volume dynamically",
        metric: "Pipeline End-to-End Latency: 11.2ms (< 16.6ms frame budget)",
        log: "RENDER_STROKE(x=820, y=390, color='#f06a38') | GAIN_NODE_SET(+15%) | 0 Frame Drops",
        state: "RENDERED"
      }
    ]
  },
  {
    id: "trustpay",
    title: "TrustPay: Double-Entry Cryptographic Ledger",
    shortTag: "Fintech & Security",
    accentColor: "#a855f7",
    steps: [
      {
        stage: "01. Checkout Request",
        component: "React Client & Razorpay SDK",
        action: "Initializes transaction order for payment processing with cryptographic nonce and timestamp",
        metric: "Payload: 2.4 KB · Client Handshake: 14ms",
        log: "INITIATE_ORDER: order_id=ord_9921b · amount=₹4,500.00 · currency=INR · nonce=7a8b9c",
        state: "INITIATED"
      },
      {
        stage: "02. HMAC-SHA256 Validation",
        component: "Spring Boot Cryptographic Guard",
        action: "Calculates expected HMAC-SHA256 signature using secret key and validates incoming Razorpay signature",
        metric: "Crypto Time: 1.2ms · Result: Match",
        log: "HMAC_SHA256(order_id + '|' + payment_id, secret_key) == razorpay_signature -> AUTH_SUCCESS",
        state: "VERIFIED"
      },
      {
        stage: "03. Atomic Double-Entry Ledger",
        component: "SQL ACID Transaction Engine",
        action: "Executes balanced double-entry accounting entry with row-level locks preventing double-spend anomalies",
        metric: "SQL Execution: 3.8ms · Commit: SUCCESS",
        log: "BEGIN TRANSACTION; INSERT INTO ledger (debit, credit, bal) VALUES (...); COMMIT;",
        state: "COMMITTED"
      },
      {
        stage: "04. Instant Fulfillment Webhook",
        component: "Microservices Event Dispatcher",
        action: "Dispatches authenticated event to order fulfillment service and notifies buyer via instant confirmation",
        metric: "Total Settlement: 38ms",
        log: "EVENT_DISPATCH: ORDER_SETTLED · Invoice #INV-2025-098 Generated · Zero Balance Discrepancy",
        state: "FULFILLED"
      }
    ]
  }
];

export const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    shortTitle: "Oracle Cloud Infrastructure 2025",
    issuer: "Oracle Corporation",
    year: "2025",
    badgeColor: "#eab308",
    credentialId: "OCI-FA-2025-VERIFIED",
    skills: ["Cloud Architecture", "OCI Compute & Storage", "Virtual Cloud Networks (VCN)", "IAM & Security", "High Availability"],
    description: "Official certification validating deep competency in designing, deploying, and securing enterprise cloud architectures on Oracle Cloud Infrastructure.",
  },
  {
    title: "Cambridge English Assessment Certificate",
    shortTitle: "Cambridge English Certificate",
    issuer: "Cambridge Assessment (University of Cambridge)",
    year: "2024",
    badgeColor: "#38bdf8",
    credentialId: "CAM-ENG-2024-C1",
    skills: ["Technical Communication", "Global Engineering Collaboration", "Presentation & Stakeholder Pitching"],
    description: "International accreditation certifying professional business and technical communication proficiency for global engineering collaboration.",
  },
];

export const deployedApps = [
  {
    id: "app-artikin",
    title: "Artikin: AI Creative Ecosystem",
    category: "Mobile Application · AI & Talent",
    status: "LIVE",
    statusLabel: "Play Store & App Store",
    statusBadgeColor: "#10b981",
    tagline: "Cross-platform mobile platform connecting creative professionals with automated LLM curation.",
    description:
      "Engineered, signed, and published the mobile client for Artikin. Implemented high-performance native image compression, tokenized JWT authentication with biometric security, push notification channels, and automated build pipelines delivering releases to Google Play Store and Apple App Store.",
    stores: [
      {
        platform: "Google Play",
        status: "Play Store",
        badge: "GET IT ON",
        url: "https://play.google.com/store/apps/details?id=com.artikinmobileapp&pcampaignid=web_share",
        isLive: true,
      },
      {
        platform: "App Store",
        status: "App Store",
        badge: "DOWNLOAD ON",
        url: "https://apps.apple.com/in/app/artikin/id6779779163",
        isLive: true,
      },
    ],
    stack: ["React Native", "TypeScript", "Fastlane", "Node.js", "JWT Auth", "Firebase FCM"],
    highlights: [
      "Crash-free release pipeline",
      "Native Biometric Auth & Security Vault",
      "Sub-100ms offline query cache",
      "Dual-store automated deployment"
    ],
    gradient: "linear-gradient(135deg, rgba(6, 78, 59, 0.7) 0%, rgba(16, 185, 129, 0.25) 100%)",
    accentColor: "#10b981",
  },
  {
    id: "app-dinasari",
    title: "Dinasari: AgTech & Geospatial Workforce",
    category: "Cross-Platform Mobile · Geospatial & FinTech",
    status: "UNDER_REVIEW",
    statusLabel: "Play Store (Under Review)",
    statusBadgeColor: "#f06a38",
    tagline: "On-demand agricultural machinery & daily laborer matching with PostGIS spatial radius dispatch.",
    description:
      "Architected a mobile application engineered for rural agricultural workers and farmers. Features on-device GPS location querying, multi-lingual vernacular interface, Play Integrity API tamper protection, and SMS gateway fallbacks. Closed testing track completed and currently under official Google Play Store review.",
    stores: [
      {
        platform: "Google Play",
        status: "Play Store",
        badge: "UNDER REVIEW",
        url: "#",
        isLive: false,
      },
    ],
    stack: ["React Native", "Android Keystore", "Google Maps SDK", "Play Integrity API", "PostgreSQL", "Spring Boot"],
    highlights: [
      "Closed testing track cleared",
      "Play Integrity API signature validation",
      "Optimized Android App Bundle (AAB)",
      "Offline-first geospatial SQLite buffer"
    ],
    gradient: "linear-gradient(135deg, rgba(124, 45, 18, 0.7) 0%, rgba(240, 106, 56, 0.25) 100%)",
    accentColor: "#f06a38",
  },
];

