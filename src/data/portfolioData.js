export const personalInfo = {
  name: "Sri Mallika Ardhala",
  logo: "Mallika.dev",
  title: "Java Full Stack Developer",
  location: "Hyderabad, India",
  email: "ardhalamallika@gmail.com",
  phone: "+91 9505415413",
  tagline: "Building Modern Web Experiences with Java, Spring Boot & React.",
  heroDescription:
    "I build responsive web applications and scalable backend solutions using modern Java technologies.",
  summary:
    "I'm an Information Technology graduate passionate about Java Full Stack Development. I have hands-on knowledge of Core Java, Spring Boot, JDBC, SQL, React.js and REST APIs. I enjoy building database-driven applications, developing backend services and creating responsive user interfaces. I'm continuously improving my technical skills through practical projects and collaborative development.",
  // Configure your actual URLs below before publishing:
  githubUrl: "https://github.com/SriMallikaArdhala", // e.g. "https://github.com/your-username"
  linkedinUrl: "www.linkedin.com/in/sri-mallika-ardhala", // e.g. "https://linkedin.com/in/your-profile"
  resumePdfUrl: "https://drive.google.com/file/d/1IOUDjoyblvikBqSYalnHG0SUxxrvA-NS/view?usp=drive_link", // e.g. "/resume.pdf" after placing your PDF in public/resume.pdf
  contactFormEndpoint: "", // e.g. Formspree or backend API endpoint
};

export const aboutContent = {
  paragraphs: [
    "I'm a B.Tech graduate in Information Technology with a strong interest in Java Full Stack Development.",
    "My technical interests include backend development, REST API integration, database management and responsive frontend development.",
    "Through practical training and project development, I have gained experience working with Java, Spring Boot, React.js, JDBC and MySQL.",
    "I enjoy learning new technologies, solving programming problems and building practical software applications.",
  ],
  highlight: "B.Tech in Information Technology | CGPA: 8.6/10",
  pillars: [
    {
      title: "Java Full Stack Development",
      description:
        "End-to-end application development combining Core Java, Spring Boot services, and responsive React.js interfaces.",
      icon: "layers",
    },
    {
      title: "Backend & REST API Development",
      description:
        "Designing clean RESTful endpoints, service layers, and third-party API integrations with reliable error handling.",
      icon: "server",
    },
    {
      title: "Database-Driven Applications",
      description:
        "Structuring relational schemas, writing SQL queries, and connecting Java backends with MySQL via JDBC and Spring.",
      icon: "database",
    },
  ],
};

export const skillCategories = [
  {
    category: "Programming",
    icon: "code",
    items: ["Core Java"],
  },
  {
    category: "Java Technologies",
    icon: "cpu",
    items: ["JDBC", "Spring Boot"],
  },
  {
    category: "Frontend",
    icon: "layout",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    category: "Databases",
    icon: "database",
    items: ["SQL", "MySQL", "MongoDB"],
  },
  {
    category: "Tools",
    icon: "wrench",
    items: [
      "Eclipse",
      "IntelliJ IDEA",
      "VS Code",
      "Git",
      "GitHub",
      "Jira",
      "MySQL Workbench",
      "Maven",
    ],
  },
  {
    category: "Core Concepts",
    icon: "book",
    items: [
      "Object-Oriented Programming",
      "DBMS",
      "Java Collections",
      "Exception Handling",
      "REST APIs",
      "Software Development Life Cycle",
    ],
  },
];

export const projects = [
  {
    id: "ecommerce-web-app",
    number: "01",
    title: "E-Commerce Web Application",
    role: "Full Stack Developer",
    duration: "January 2026 – March 2026",
    category: "Full Stack",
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
    githubUrl: "", // Placeholder: add repository URL
    liveUrl: "", // Placeholder: add live demo URL if available
  },
  {
    id: "payment-integration-system",
    number: "02",
    title: "Payment Integration System",
    role: "Backend Developer",
    duration: "August 2026 – October 2026",
    category: "Backend",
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
    githubUrl: "", // Placeholder: add repository URL
    liveUrl: "", // Placeholder: add live demo URL if available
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
    cgpa: "8.6/10",
    duration: "October 2022 – June 2026",
  },
];

export const certifications = [
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    type: "Certification",
    description: "Completed coursework and assessment in Core Java programming fundamentals.",
  },
  {
    title: "SQL and Relational Databases",
    issuer: "IBM",
    type: "Certification",
    description: "Completed relational database concepts, SQL querying, and schema fundamentals.",
  },
  {
    title: "ACM Student Member",
    issuer: "Association for Computing Machinery",
    type: "Achievement & Membership",
    description: "Participated in organizing technical and non-technical college events.",
  },
];
