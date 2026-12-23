export const personalInfo = {
  name: "Sri Mallika Ardhala",
  initials: "SMA",
  logo: "Mallika.dev",
  title: "Full Stack Java Developer | Problem Solver | Continuous Learner",
  location: "Hyderabad, India",
  email: "ardhalamallika@gmail.com",
  heroIntro:
    "I'm an Information Technology graduate passionate about Java backend development, Spring Boot microservices, and modern React web interfaces. I enjoy turning real-world requirements into clean, database-driven applications.",
  githubUrl: "https://github.com/SriMallikaArdhala",
  linkedinUrl: "https://www.linkedin.com/in/sri-mallika-ardhala",
  instagramUrl: "", // Optional: configure your Instagram URL if you'd like it linked
  resumePdfUrl:
    "https://drive.google.com/file/d/1IOUDjoyblvikBqSYalnHG0SUxxrvA-NS/view?usp=drive_link",
  contactFormEndpoint: "", // Configure Formspree or backend API endpoint for live submissions
};

export const aboutContent = {
  paragraphs: [
    "I'm a B.Tech graduate in Information Technology (CGPA: 8.6/10) from Hyderabad with a strong focus on Full Stack Java Development.",
    "My core interests include Java backend engineering, REST API design, relational database management with SQL and MySQL, and building responsive user interfaces in React.js.",
    "Through practical training at Codegnan IT Solutions and hands-on project development, I have worked across the stack with Java, Spring Boot, Spring JDBC, Hibernate, React.js, and cloud/DevOps tools.",
  ],
  highlights: [
    { label: "Degree", value: "B.Tech IT" },
    { label: "CGPA", value: "8.6 / 10" },
    { label: "Focus", value: "Java & Spring Boot" },
    { label: "Location", value: "Hyderabad, IN" },
  ],
};

export const skillCategories = [
  {
    category: "Languages",
    color: "#FF4D4D",
    items: ["Java", "JavaScript", "Python", "SQL"],
  },
  {
    category: "Backend & AI",
    color: "#FF9233",
    items: ["Spring Boot", "Spring JDBC", "Hibernate", "Spring AI"],
  },
  {
    category: "Frontend",
    color: "#36CFC9",
    items: ["React.js", "HTML", "CSS"],
  },
  {
    category: "Database",
    color: "#52D273",
    items: ["MySQL"],
  },
  {
    category: "Cloud, DevOps & Tools",
    color: "#A66BFF",
    items: ["AWS", "Docker", "Git", "GitHub", "Jenkins", "Jira"],
  },
];

export const projects = [
  {
    id: "ecommerce-web-app",
    number: "01",
    accentGradient: "linear-gradient(135deg, #FF4D4D, #FF9233, #FFE14D)",
    title: "E-Commerce Web Application",
    role: "Full Stack Developer",
    duration: "January 2026 – March 2026",
    description:
      "Developed a responsive e-commerce web application with frontend and backend integration to manage products, customers and orders.",
    overview:
      "A full-stack e-commerce platform connecting a responsive React.js storefront with a Java and Spring Boot backend and MySQL persistence.",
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
      "Spring JDBC",
    ],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "payment-integration-system",
    number: "02",
    accentGradient: "linear-gradient(135deg, #36CFC9, #438BFF, #A66BFF, #F05BCB)",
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
      "GitHub",
    ],
    githubUrl: "",
    liveUrl: "",
  },
];

export const experience = [
  {
    company: "Codegnan IT Solutions",
    type: "Practical Training Experience",
    role: "Java Full Stack Trainee",
    details: [
      "Gained practical knowledge of Java, OOP, Collections and SQL.",
      "Practiced developing REST APIs and database-driven applications using Java, Spring Boot and MySQL.",
      "Worked on full-stack development concepts.",
      "Used Git and GitHub for project development.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Information Technology",
    cgpa: "8.6 / 10",
    duration: "October 2022 – June 2026",
  },
];

export const certifications = [
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    type: "Certification",
    color: "#FF9233",
    description: "Completed coursework and assessment in Core Java programming fundamentals.",
    link: "",
  },
  {
    title: "SQL and Relational Databases",
    issuer: "IBM",
    type: "Certification",
    color: "#36CFC9",
    description: "Completed relational database concepts, SQL querying, and schema fundamentals.",
    link: "",
  },
  {
    title: "ACM Student Member",
    issuer: "Association for Computing Machinery",
    type: "Achievement & Membership",
    color: "#A66BFF",
    description: "Participated in organizing technical and non-technical college events.",
    link: "",
  },
];
