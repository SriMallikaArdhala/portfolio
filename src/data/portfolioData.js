export const personalInfo = {
  name: "Sri Mallika Ardhala",
  initials: "SMA",
  role: "Java Full Stack & Backend Developer | B.Tech IT (2026)",
  location: "Hyderabad, India",
  email: "ardhalamallika@gmail.com",
  phone: "+91-9505415413",
  githubUrl: "https://github.com/SriMallikaArdhala",
  linkedinUrl: "https://linkedin.com/in/mallika-b97027323",
  resumePdfUrl:
    "https://drive.google.com/file/d/1IOUDjoyblvikBqSYalnHG0SUxxrvA-NS/view?usp=drive_link",
  availability: "Open to 2026 Java Full Stack & Backend Developer Roles",
};

export const aboutContent = {
  paragraphs: [
    "I am a 2026 Information Technology graduate from Vasireddy Venkatadri Institute of Technology, focused on Java Full Stack and Backend Engineering.",
    "I enjoy designing how server-side systems work internally—structuring MVC layers, writing clean RESTful APIs in Spring Boot, modeling normalized MySQL schemas, and connecting them with responsive React.js interfaces.",
    "Through my Java Full Stack and AWS Data Engineering internships at EduSkills Academy and hands-on backend projects, I have built practical experience across Core Java, Spring Boot, Servlets, JSP, JDBC, Hibernate, Microservices, and SQL.",
    "I am looking for an entry-level Java Full Stack Developer or Backend Software Engineer role where I can write reliable, maintainable code and grow with an engineering team.",
  ],
  notes: [
    {
      label: "Primary Focus",
      value: "Java Full Stack & Backend Engineering (Spring Boot, REST APIs, Microservices, MySQL)",
    },
    {
      label: "Education",
      value: "B.Tech Information Technology, VVIT Guntur (2022–2026) • CGPA 8.67/10 • No active backlogs",
    },
    {
      label: "Core Strengths",
      value: "Object-Oriented Design, Data Structures & Algorithms in Java, JDBC/Hibernate, SQL Joins & Procedures",
    },
  ],
};

export const skillGroups = [
  {
    index: "01",
    category: "Java & Backend Core",
    tag: "Primary Stack",
    items: [
      "Core Java",
      "Spring Boot",
      "Spring JDBC",
      "Hibernate",
      "Servlets",
      "JSP",
      "JDBC",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    index: "02",
    category: "Databases & SQL",
    tag: "Persistence",
    items: ["MySQL", "SQL Queries", "Joins", "Stored Procedures", "Normalized Schema Design"],
  },
  {
    index: "03",
    category: "Frontend Development",
    tag: "UI Layer",
    items: ["React.js", "JavaScript", "HTML5", "CSS3"],
  },
  {
    index: "04",
    category: "Cloud & DevOps",
    tag: "Deployment",
    items: ["AWS S3", "AWS EC2", "Docker", "Git", "GitHub", "Maven"],
  },
  {
    index: "05",
    category: "Computer Science Fundamentals",
    tag: "Architecture",
    items: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Collections Framework",
      "Exception Handling",
      "DBMS",
      "MVC Architecture",
      "SDLC",
    ],
  },
  {
    index: "06",
    category: "Engineering Tools",
    tag: "Workflow",
    items: ["IntelliJ IDEA", "Eclipse", "VS Code", "Postman", "Jira", "MySQL Workbench"],
  },
];

export const internships = [
  {
    period: "Present",
    grade: "Ongoing Training",
    role: "Java Full Stack Trainee (JFS)",
    organization: "Codegnan IT Solutions",
    details: [
      "Currently undergoing intensive Java Full Stack training covering Core Java, OOP, Collections Framework, and SQL.",
      "Building REST APIs and database-driven web applications using Java, Spring Boot, and MySQL.",
      "Practicing full-stack integration with React.js, HTML, CSS, JavaScript, Git, and GitHub.",
    ],
  },
  {
    period: "Aug – Sep 2026",
    grade: "2 Months • Completed",
    role: "Java Developer Trainee",
    organization: "HulkHire Tech",
    details: [
      "Completed 2-month backend training building the PayPal Payment Integration System using Java, Spring Boot, and microservices.",
      "Integrated PayPal APIs over REST for handling payment requests and transaction processing.",
      "Managed payment and transaction records in MySQL and performed REST API testing and debugging.",
    ],
  },
  {
    period: "2025",
    grade: "Outstanding Grade",
    role: "AWS Data Engineering Intern",
    organization: "EduSkills Academy — AICTE Virtual Internship Program",
    details: [
      "Gained hands-on experience with AWS S3 and EC2 cloud infrastructure.",
      "Worked with cloud-based data engineering concepts and storage workflows.",
      "Explored data pipelines and scalable cloud deployment fundamentals.",
    ],
  },
  {
    period: "2024",
    grade: "Grade A",
    role: "Java Full Stack Developer Intern",
    organization: "EduSkills Academy — AICTE Virtual Internship Program",
    details: [
      "Developed full-stack web applications using Java, Spring Boot, and MySQL.",
      "Followed MVC architecture to separate controller, service, and persistence layers.",
      "Built and consumed RESTful APIs with JDBC connectivity and JSP/HTML/CSS integration.",
    ],
  },
];

export const projects = [
  {
    id: "vendorguard",
    number: "01",
    featured: true,
    category: "Java Full Stack • Contract Lifecycle",
    year: "2025",
    title: "VendorGuard — Contract Management System",
    problem:
      "Organizations managing multiple vendors need structured contract tracking, version history, and proactive alerts before agreements expire.",
    summary:
      "A vendor contract lifecycle management system built with Java, Spring Boot, and MySQL supporting vendor onboarding, contract versioning, document management, role-based dashboards, and automated expiry alerts.",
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
    id: "payment-integration-system",
    number: "02",
    featured: true,
    category: "Backend Microservices • FinTech",
    year: "2026",
    title: "Payment Integration System",
    problem:
      "Decoupling payment request orchestration from external payment provider communication improves maintainability and fault isolation.",
    summary:
      "Backend payment processing services built with Spring Boot microservices architecture, integrating PayPal APIs over REST and persisting transaction records in MySQL.",
    features: [
      "Microservices architecture separating payment processing and provider services",
      "PayPal API integration for secure payment request handling",
      "REST APIs for inter-service communication",
      "MySQL transaction persistence and API testing/debugging",
    ],
    contribution:
      "Implemented the Spring Boot payment services, PayPal API integration, MySQL transaction schema, and REST API testing.",
    technologies: ["Java", "Spring Boot", "Microservices", "REST APIs", "PayPal API", "MySQL", "Maven"],
    repoUrl: "https://bitbucket.org/sri_mallika/workspace/projects/AUG26CT",
    liveUrl: "",
  },
  {
    id: "bank-management-system",
    number: "03",
    category: "Java Backend Web App • Banking",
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
    id: "ecommerce-web-application",
    number: "04",
    category: "Full Stack • Spring Boot + React",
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

export const githubRepositories = [
  {
    id: "repo-vendor-contract",
    number: "05",
    category: "Spring Boot • MySQL",
    year: "2025",
    name: "vendor-contract-system",
    title: "Vendor Contract Management System",
    stack: "Java • Spring Boot • MySQL",
    description:
      "Vendor contract lifecycle management with automated expiry alerts and role-based dashboards.",
    problem:
      "Organizations need centralized vendor onboarding, contract versioning, and proactive expiry tracking.",
    features: [
      "Vendor onboarding and multi-vendor contract lifecycle tracking",
      "Automated contract expiry alerts and document management",
      "Role-based Admin and Vendor dashboards backed by MySQL",
    ],
    contribution:
      "Built the Spring Boot REST APIs, normalized relational MySQL tables, and role-based workflows.",
    technologies: ["Java", "Spring Boot", "REST APIs", "MySQL", "HTML", "CSS"],
    url: "https://github.com/SriMallikaArdhala/vendor-contract-system.git",
    repoUrl: "https://github.com/SriMallikaArdhala/vendor-contract-system.git",
  },
  {
    id: "repo-banking-system",
    number: "06",
    category: "Java Servlets • JSP • JDBC",
    year: "2024",
    name: "banking-system",
    title: "Bank Management System",
    stack: "Java • Servlets • JSP • JDBC",
    description:
      "Role-based banking web application supporting fund transfers and transaction history.",
    problem:
      "Banking operations require secure session handling, role separation, and reliable SQL transaction updates.",
    features: [
      "Admin and Customer role-based login and session management",
      "Account creation, fund transfers, and transaction history",
      "Normalized MySQL database connected via JDBC",
    ],
    contribution:
      "Implemented Servlet controllers, JSP views, JDBC persistence, and exception handling.",
    technologies: ["Java", "Servlets", "JSP", "JDBC", "MySQL", "HTML", "CSS"],
    url: "https://github.com/SriMallikaArdhala/banking-system.git",
    repoUrl: "https://github.com/SriMallikaArdhala/banking-system.git",
  },
  {
    id: "repo-campus-placement",
    number: "07",
    category: "Full Stack Web",
    year: "2025",
    name: "campus-placement-management-system",
    title: "Campus Placement Management System",
    stack: "Full Stack Web",
    description:
      "Campus placement coordination and student recruitment tracking system.",
    problem:
      "Coordinating student eligibility, company drives, and application statuses manually is error-prone.",
    features: [
      "Student profile and placement drive tracking",
      "Application status management for campus recruitment",
      "Structured backend and database-driven workflows",
    ],
    contribution:
      "Developed core application modules and database-backed recruitment tracking features.",
    technologies: ["Java", "Web Technologies", "SQL", "GitHub"],
    url: "https://github.com/SriMallikaArdhala/campus-placement-management-system.git",
    repoUrl: "https://github.com/SriMallikaArdhala/campus-placement-management-system.git",
  },
  {
    id: "repo-taskmanager",
    number: "08",
    category: "Web Application",
    year: "2025",
    name: "taskmanager",
    title: "Task Manager Application",
    stack: "Web Application",
    description: "Task organization and workflow tracking application.",
    problem:
      "Keeping track of daily engineering tasks, priorities, and completion states in one clean interface.",
    features: [
      "Create, update, and organize tasks by status",
      "Clean, responsive workflow tracking interface",
      "Structured CRUD operations",
    ],
    contribution:
      "Designed and implemented the task management logic and responsive UI.",
    technologies: ["JavaScript", "HTML", "CSS", "GitHub"],
    url: "https://github.com/SriMallikaArdhala/taskmanager.git",
    repoUrl: "https://github.com/SriMallikaArdhala/taskmanager.git",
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
];

export const achievements = [
  {
    index: "01",
    title: "NPTEL Java Programming — Elite Grade, Top 5% Nationally",
    detail:
      "Ranked in the top 5% nationally in the 12-week Programming in Java certification conducted by IIT Kharagpur (2024).",
  },
  {
    index: "02",
    title: "AICTE Virtual Internships — Grade A & Outstanding",
    detail:
      "Completed Java Full Stack Developer (Grade A, 2024) and AWS Data Engineering (Outstanding Grade, 2025) programs via EduSkills Academy.",
  },
  {
    index: "03",
    title: "ACM Student Member",
    detail:
      "Active ACM Student Member at VVIT; contributed to organizing technical and non-technical campus events.",
  },
];
