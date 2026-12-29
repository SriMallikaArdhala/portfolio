export const personalInfo = {
  name: "Sri Mallika Ardhala",
  initials: "SMA",
  role: "Java Full Stack Developer | Software Engineer | B.Tech Information Technology Graduate (2026)",
  location: "Hyderabad, India",
  email: "ardhalamallika@gmail.com",
  phone: "+91-9505415413",
  githubUrl: "https://github.com/SriMallikaArdhala",
  linkedinUrl: "https://linkedin.com/in/mallika-b97027323",
  resumePdfUrl:
    "https://drive.google.com/file/d/1IOUDjoyblvikBqSYalnHG0SUxxrvA-NS/view?usp=drive_link",
  availability: "Available for 2026 Graduate Java Full Stack & Software Engineer Roles",
};

export const aboutContent = {
  paragraphs: [
    "I am a 2026 Information Technology graduate from Vasireddy Venkatadri Institute of Technology, passionate about Java Full Stack development and software engineering.",
    "I enjoy understanding how applications work internally, building backend functionality, designing database structures and connecting frontend interfaces with reliable backend services.",
    "Through academic projects, internships and independent learning, I have gained practical experience with Java, Spring Boot, REST APIs, MySQL, React.js, AWS and software development concepts.",
    "I believe in continuous learning, writing structured code and improving through practical implementation.",
  ],
  notes: [
    {
      label: "Education",
      value: "B.Tech IT, VVIT Guntur (2022–2026) • CGPA 8.67/10 • No active backlogs",
    },
    {
      label: "Engineering Interests",
      value: "Backend systems, MVC architecture, REST APIs, normalized SQL schemas, and cloud fundamentals",
    },
    {
      label: "Problem Solving & Research",
      value: "Data Structures & Algorithms in Java, plus Scopus-indexed IoT/Blockchain security research",
    },
  ],
};

export const skillGroups = [
  {
    index: "01",
    category: "Programming Languages",
    items: ["Java", "Python", "SQL"],
  },
  {
    index: "02",
    category: "Backend Development",
    items: [
      "Core Java",
      "Spring Boot",
      "Hibernate",
      "Servlets",
      "JSP",
      "JDBC",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    index: "03",
    category: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    index: "04",
    category: "Databases",
    items: ["MySQL", "SQL Queries", "Joins", "Stored Procedures", "Schema Design"],
  },
  {
    index: "05",
    category: "Cloud",
    items: ["AWS S3", "AWS EC2", "AWS Data Engineering"],
  },
  {
    index: "06",
    category: "Core Computer Science",
    items: [
      "Object-Oriented Programming",
      "Data Structures and Algorithms",
      "Collections Framework",
      "Exception Handling",
      "DBMS",
      "Computer Networks",
      "Operating Systems",
      "MVC",
      "SDLC",
    ],
  },
  {
    index: "07",
    category: "Developer Tools",
    items: [
      "Git",
      "GitHub",
      "Maven",
      "VS Code",
      "IntelliJ IDEA",
      "Eclipse",
      "Postman",
      "Jira",
    ],
  },
];

export const internships = [
  {
    period: "2024",
    grade: "Grade A",
    role: "Java Full Stack Developer Intern",
    organization: "EduSkills Academy — AICTE Virtual Internship Program",
    details: [
      "Developed full-stack web applications using Java, Spring Boot and MySQL.",
      "Followed MVC architecture.",
      "Built and consumed RESTful APIs.",
      "Implemented JDBC connectivity and database integration.",
      "Worked on frontend integration using HTML, CSS and JSP.",
      "Completed the internship with Grade A.",
    ],
  },
  {
    period: "2025",
    grade: "Outstanding Grade",
    role: "AWS Data Engineering Intern",
    organization: "EduSkills Academy — AICTE Virtual Internship Program",
    details: [
      "Gained hands-on experience with AWS S3 and EC2.",
      "Worked with cloud-based data engineering concepts.",
      "Learned about data pipelines and cloud storage solutions.",
      "Explored cloud infrastructure setup.",
      "Completed the internship with Outstanding grade.",
    ],
  },
];

export const projects = [
  {
    id: "blockchain-smart-nft",
    number: "01",
    featured: true,
    isResearch: true,
    category: "Research Publication • Security Framework",
    year: "ICACTEA 2026",
    title: "Lightweight Blockchain & Smart NFT Based Security Framework",
    problem:
      "IoT network traffic requires lightweight identity verification and tamper-resistant access control without heavy cryptographic overhead.",
    summary:
      "Developed a blockchain-based security framework for IoT network traffic protection using encryption, digital signatures, and Smart NFT authentication across network nodes. Published in a Scopus-indexed proceeding at ICACTEA 2026, Aditya University.",
    features: [
      "Network traffic cryptographic protection using encryption and digital signature concepts",
      "Smart NFT authentication for decentralized identity verification across network nodes",
      "Lightweight blockchain verification focused on network security and access control",
      "Scopus-indexed research paper presented at ICACTEA 2026, Aditya University",
    ],
    contribution:
      "Designed and implemented the Python security framework, cryptographic verification workflow, and co-authored the Scopus-indexed research manuscript.",
    technologies: ["Python", "Blockchain", "Cryptography", "Network Security", "Smart NFT"],
    repoUrl:
      "https://github.com/SriMallikaArdhala/A-lightweight-Blockchain-Smart-NFT-security-Framework-for-IoT-Network-Traffic.git",
    liveUrl: "",
  },
  {
    id: "vendorguard",
    number: "02",
    featured: true,
    category: "Enterprise Backend • Contract Lifecycle",
    year: "2025",
    title: "VendorGuard — Contract Management System",
    problem:
      "Organizations managing multiple vendors need structured contract tracking, version history, and proactive alerts before agreements expire.",
    summary:
      "A vendor contract lifecycle management system built with Spring Boot and MySQL supporting vendor onboarding, contract versioning, document management, role-based dashboards, and automated expiry alerts.",
    features: [
      "Vendor onboarding and multi-vendor contract version tracking",
      "Automated contract expiry alerts",
      "Role-based Admin and Vendor dashboards",
      "Document management and normalized relational MySQL schema",
    ],
    contribution:
      "Architected the normalized MySQL database, implemented Spring Boot REST APIs, role-based workflows, and automated expiry alert logic.",
    technologies: ["Java", "Spring Boot", "REST APIs", "MySQL", "HTML", "CSS"],
    repoUrl: "https://github.com/SriMallikaArdhala/vendor-contract-system.git",
    liveUrl: "",
  },
  {
    id: "bank-management-system",
    number: "03",
    category: "Backend Web Application • FinTech",
    year: "2024",
    title: "Bank Management System",
    problem:
      "Core banking workflows require strict session security, role separation, and atomic balance updates across customer accounts.",
    summary:
      "A web-based banking application built with Java Servlets, JSP, JDBC, and MySQL supporting account creation, fund transfers, transaction history, and Admin/Customer role management.",
    features: [
      "Secure login and session management for Admin and Customer roles",
      "Account creation, fund transfers, and complete transaction history",
      "Normalized MySQL tables with JDBC connectivity",
      "Structured exception handling and reliable data processing",
    ],
    contribution:
      "Developed the Servlet controllers, JSP views, JDBC persistence layer, and normalized MySQL schema.",
    technologies: ["Java", "Servlets", "JSP", "JDBC", "MySQL", "HTML", "CSS"],
    repoUrl: "https://github.com/SriMallikaArdhala/banking-system.git",
    liveUrl: "",
  },
  {
    id: "blood-parameter-analysis",
    number: "04",
    category: "Machine Learning • Predictive Healthcare",
    year: "2025",
    title: "Blood Parameter Analysis for Predictive Healthcare",
    problem:
      "Manual interpretation of multi-parameter blood reports can delay early identification of potential health conditions.",
    summary:
      "An intelligent healthcare analysis system using Python classification algorithms and MySQL to preprocess blood report parameters and assist in identifying potential health conditions.",
    features: [
      "Data preprocessing and feature preparation with Pandas and NumPy",
      "Supervised machine learning classification model training",
      "MySQL integration for structured patient data storage and retrieval",
      "Structured report-parameter analysis workflow",
    ],
    contribution:
      "Built the Python data preprocessing pipeline, trained classification models, and integrated MySQL patient record storage.",
    technologies: ["Python", "Machine Learning", "Pandas", "NumPy", "MySQL"],
    repoUrl: "",
    liveUrl: "",
  },
  {
    id: "payment-integration-system",
    number: "05",
    category: "Microservices • Payment Backend",
    year: "2026",
    title: "Payment Integration System",
    problem:
      "Decoupling payment request orchestration from external payment provider communication improves maintainability and fault isolation.",
    summary:
      "Backend payment processing services built with Spring Boot microservices architecture, integrating PayPal APIs over REST and persisting transaction records in MySQL.",
    features: [
      "Microservices architecture separating payment processing and provider services",
      "PayPal API integration for payment request handling",
      "REST APIs for inter-service communication",
      "MySQL transaction persistence and API testing/debugging",
    ],
    contribution:
      "Implemented the Spring Boot payment services, PayPal API integration, MySQL transaction schema, and REST API testing.",
    technologies: ["Java", "Spring Boot", "Microservices", "REST APIs", "MySQL", "Maven"],
    repoUrl: "https://bitbucket.org/sri_mallika/workspace/projects/AUG26CT",
    liveUrl: "",
  },
  {
    id: "ecommerce-web-application",
    number: "06",
    category: "Full Stack Web Application",
    year: "2026",
    title: "E-Commerce Web Application",
    problem:
      "Connecting a responsive storefront with relational inventory, customer authentication, and order management over clean REST contracts.",
    summary:
      "Full-stack e-commerce web application pairing a React.js product and cart interface with a Java and Spring Boot backend and MySQL database.",
    features: [
      "Responsive product listings, product details, and shopping cart UI in React.js",
      "Java and Spring Boot REST APIs for products, customers, and orders",
      "User registration, login, and basic order management",
      "MySQL database tables connected via JDBC",
    ],
    contribution:
      "Developed the React.js storefront components, Spring Boot REST endpoints, and MySQL database integration.",
    technologies: ["Java", "Spring Boot", "React.js", "HTML", "CSS", "JavaScript", "MySQL", "JDBC"],
    repoUrl: "",
    liveUrl: "",
  },
];

export const additionalRepositories = [
  {
    name: "vana-veda-MERN",
    url: "https://github.com/SriMallikaArdhala/vana-veda-MERN.git",
  },
  {
    name: "campus-placement-management-system",
    url: "https://github.com/SriMallikaArdhala/campus-placement-management-system.git",
  },
  {
    name: "taskmanager",
    url: "https://github.com/SriMallikaArdhala/taskmanager.git",
  },
];

export const educationList = [
  {
    period: "2022 – 2026",
    degree: "B.Tech — Information Technology",
    institution: "Vasireddy Venkatadri Institute of Technology (VVIT), Guntur",
    score: "CGPA: 8.67 / 10",
    note: "No active backlogs",
  },
  {
    period: "2022",
    degree: "Intermediate — MPC",
    institution: "Sri Chaitanya Junior College",
    score: "97.2%",
    note: "",
  },
  {
    period: "2020",
    degree: "SSC",
    institution: "Katuri Public School",
    score: "95.6%",
    note: "",
  },
];

export const certifications = [
  {
    title: "Programming in Java",
    badge: "Elite Grade • Top 5% Nationally",
    issuer: "NPTEL, IIT Kharagpur",
    year: "2024",
  },
  {
    title: "SQL and Relational Databases 101",
    badge: "Verified Credential",
    issuer: "IBM Cognitive Class",
    year: "2025",
  },
  {
    title: "Database Solutions",
    badge: "Digital Skills",
    issuer: "Wipro TalentNext",
    year: "2025",
  },
  {
    title: "Linux Commands and Shell Scripting",
    badge: "edX Verified",
    issuer: "IBM",
    year: "2024",
  },
  {
    title: "Artificial Intelligence Foundation",
    badge: "Certification",
    issuer: "Infosys Springboard",
    year: "2024",
  },
];

export const achievements = [
  {
    index: "01",
    title: "Scopus-Indexed Research Publication — ICACTEA 2026",
    detail:
      "Published research paper on \"Lightweight Blockchain and Smart NFT Based Security Framework for Network Traffic\" at ICACTEA 2026, Aditya University.",
    link: "https://github.com/SriMallikaArdhala/A-lightweight-Blockchain-Smart-NFT-security-Framework-for-IoT-Network-Traffic.git",
    linkLabel: "View Research Repository",
  },
  {
    index: "02",
    title: "NPTEL Java Programming — Elite Grade, Top 5% Nationally",
    detail:
      "Ranked in the top 5% nationally in the 12-week Programming in Java certification conducted by IIT Kharagpur.",
  },
  {
    index: "03",
    title: "AICTE Virtual Internships — Grade A & Outstanding",
    detail:
      "Completed Java Full Stack Developer (Grade A, 2024) and AWS Data Engineering (Outstanding Grade, 2025) programs via EduSkills Academy.",
  },
  {
    index: "04",
    title: "ACM Student Member",
    detail:
      "Active ACM Student Member at VVIT; contributed to organizing technical and non-technical campus events.",
  },
];
