export const personalInfo = {
  name: "Sri Mallika Ardhala",
  initials: "SMA",
  logo: "Mallika.dev",
  title: "Full Stack Java Developer",
  location: "Hyderabad, India",
  email: "ardhalamallika@gmail.com",
  tagline: "Engineering resilient Java backends & expressive React interfaces.",
  heroDescription:
    "I design and build database-driven web applications, RESTful microservices with Java & Spring Boot, and responsive user experiences with React.js.",
  summary:
    "I'm an Information Technology graduate passionate about Full Stack Java Development. I have hands-on knowledge of Core Java, Spring Boot, Spring JDBC, Hibernate, SQL, React.js, and REST APIs. I enjoy building database-driven applications, developing scalable backend services, and creating responsive user interfaces.",
  githubUrl: "https://github.com/SriMallikaArdhala",
  linkedinUrl: "https://www.linkedin.com/in/sri-mallika-ardhala",
  instagramUrl: "", // Optional: add your Instagram profile URL if you want it linked
  resumePdfUrl:
    "https://drive.google.com/file/d/1IOUDjoyblvikBqSYalnHG0SUxxrvA-NS/view?usp=drive_link",
  contactFormEndpoint: "", // Configure Formspree or backend API endpoint to enable live submissions
};

export const aboutContent = {
  intro:
    "I'm a B.Tech graduate in Information Technology (CGPA 8.6/10) from Hyderabad with a strong focus on Full Stack Java Development.",
  interests:
    "My technical interests center on backend architecture, REST API integration, relational database design, and responsive frontend engineering.",
  journey:
    "Through practical training at Codegnan IT Solutions and hands-on project development, I have built full-stack and microservices-oriented applications using Java, Spring Boot, JDBC, Hibernate, React.js, and MySQL.",
  goal:
    "My career goal is to join an engineering team where I can contribute to production Java/Spring Boot backends and modern web interfaces while growing as a software engineer.",
  highlights: [
    { value: "8.6", suffix: "/10", label: "B.Tech IT CGPA" },
    { value: "2022–26", suffix: "", label: "Engineering Degree" },
    { value: "2", suffix: "+", label: "Core Java Projects" },
    { value: "3", suffix: "", label: "Credentials & ACM" },
  ],
};

export const skillCategories = [
  {
    category: "Programming",
    accent: "lime",
    items: ["Java", "JavaScript", "SQL"],
  },
  {
    category: "Backend",
    accent: "yellow",
    items: ["Spring Boot", "Spring JDBC", "Hibernate", "REST APIs", "Microservices"],
  },
  {
    category: "Frontend",
    accent: "lime",
    items: ["HTML", "CSS", "Bootstrap", "React.js"],
  },
  {
    category: "Database",
    accent: "yellow",
    items: ["MySQL", "MongoDB"],
  },
  {
    category: "Tools & Cloud",
    accent: "lime",
    items: ["Git", "GitHub", "AWS", "Docker", "Jira"],
  },
];

export const projects = [
  {
    id: "ecommerce-web-app",
    number: "01",
    variant: "lime",
    title: "E-Commerce Web Application",
    role: "Full Stack Developer",
    duration: "January 2026 – March 2026",
    description:
      "Developed a responsive e-commerce web application with frontend and backend integration to manage products, customers and orders.",
    overview:
      "A full-stack e-commerce platform built to connect a responsive React.js storefront with a Java and Spring Boot backend and MySQL persistence.",
    contributions: [
      "Developed responsive user interfaces for product listings, product details and shopping cart pages using React.js.",
      "Implemented backend functionalities using Java and Spring Boot.",
      "Integrated frontend and backend using REST APIs.",
      "Designed and managed MySQL database tables.",
      "Implemented user registration, login and basic order management functionalities.",
    ],
    keyFunctionalities: [
      "Product catalog listings & detailed product views",
      "Interactive shopping cart workflow",
      "User registration & login management",
      "Order creation & basic order management",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "React.js",
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL",
      "JDBC",
    ],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "payment-integration-system",
    number: "02",
    variant: "yellow",
    title: "Payment Integration System",
    role: "Backend Developer",
    duration: "August 2026 – October 2026",
    description:
      "Developed backend services for payment processing and integrated PayPal APIs to support payment operations using a microservices architecture.",
    overview:
      "A backend payment processing system designed around microservices to handle payment requests, communicate with PayPal APIs, and persist transaction records.",
    architectureExplanation:
      "Built on a microservices architecture where separate payment-related services communicate over REST APIs. Payment request handling, PayPal provider integration, and MySQL transaction persistence are decoupled for maintainability and independent testing.",
    contributions: [
      "Developed backend services for handling payment requests.",
      "Integrated PayPal APIs.",
      "Implemented REST APIs for communication between payment processing and payment provider services.",
      "Worked with microservices architecture.",
      "Used MySQL for payment and transaction records.",
      "Performed API testing and debugging.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Microservices",
      "REST APIs",
      "PayPal API",
      "MySQL",
      "Maven",
      "GitHub",
    ],
    githubUrl: "",
    liveUrl: "",
  },
];

export const timelineItems = [
  {
    kind: "Practical Training Experience",
    title: "Java Full Stack Trainee",
    organization: "Codegnan IT Solutions",
    period: "Practical Training",
    accent: "lime",
    details: [
      "Gained practical knowledge of Java, OOP, Collections and SQL.",
      "Practiced developing REST APIs and database-driven applications using Java, Spring Boot and MySQL.",
      "Worked on full-stack development concepts.",
      "Used Git and GitHub for project development.",
    ],
  },
  {
    kind: "Education",
    title: "Bachelor of Technology (B.Tech) — Information Technology",
    organization: "CGPA: 8.6 / 10",
    period: "October 2022 – June 2026",
    accent: "yellow",
    details: [
      "Focused on Core Java, Object-Oriented Programming, DBMS, Data Structures, and Software Development Life Cycle.",
      "Participated in organizing technical and non-technical college events as an ACM Student Member.",
    ],
  },
];

export const certifications = [
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    type: "Certification",
    description: "Completed coursework and assessment in Core Java programming fundamentals.",
    link: "",
  },
  {
    title: "SQL and Relational Databases",
    issuer: "IBM",
    type: "Certification",
    description: "Completed relational database concepts, SQL querying, and schema fundamentals.",
    link: "",
  },
  {
    title: "ACM Student Member",
    issuer: "Association for Computing Machinery",
    type: "Achievement & Membership",
    description: "Participated in organizing technical and non-technical college events.",
    link: "",
  },
];
