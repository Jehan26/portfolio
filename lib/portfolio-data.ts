export type InterestItem = {
  title: string;
  detail: string;
};

export type EducationEntry = {
  institution: string;
  degree: string;
  period: string;
  cgpa: string;
  coursework: string[];
};

export type ExperienceEntry = {
  title: string;
  organization: string;
  period: string;
  bullets: string[];
};

export type SkillCategory = {
  title: string;
  items: string[];
};

export type ProjectEntry = {
  title: string;
  stack: string[];
  summary: string;
  highlights: string[];
  github: string;
};

export type PublicationEntry = {
  title: string;
  venue: string;
  status: string;
};

export type ResearchEntry = {
  title: string;
  period: string;
  bullets: string[];
};

export type CertificationEntry = {
  title: string;
  issuer: string;
  period: string;
  detail: string;
};

export const portfolioData = {
  name: "Jehan B",
  initials: "JB",
  role: "AI / ML • Full Stack Systems",
  title: "AI/ML Engineer & Full Stack Developer",
  tagline: "Building intelligent systems that solve real-world problems.",
  intro:
    "AI/ML engineer building usable products across NLP, computer vision, and full-stack systems with a focus on real-world deployment.",
  bio:
    "AI/ML engineer with hands-on experience in NLP, computer vision, and full-stack systems. Built multiple AI-driven applications including career intelligence platforms, LLM-based interview systems, and medical vision models. Focused on turning machine learning models into usable, real-world products.",
  location: "Tiruchirappalli, Tamil Nadu, India",
  resumeHref: "/Jehan_CV.pdf",
  email: "jehan2628@gmail.com",
  phone: "+91-9790180872",
  github: "https://github.com/Jehan26",
  linkedin: "https://www.linkedin.com/in/jehan-b-5842a02a6",
  profileImage: "/jehan-profile.jpeg",
  stats: [
    { value: "8+", label: "Internships" },
    { value: "4", label: "Publications" },
    { value: "7+", label: "Projects" },
    { value: "8.45", label: "CGPA" },
  ],
  interests: [
    {
      title: "Applied NLP",
      detail:
        "Building language systems for interview intelligence, job matching, retrieval, and explainable decision support.",
    },
    {
      title: "Computer Vision",
      detail:
        "Designing real-world vision pipelines for dermatology AI, OCR, plant recognition, and multimodal fraud analysis.",
    },
    {
      title: "Deep Learning",
      detail:
        "Working with EfficientNet, ResNet, Transformers, and on-device inference pipelines for practical accuracy and efficiency.",
    },
    {
      title: "Full-Stack AI Products",
      detail:
        "Turning ML ideas into usable systems with APIs, interfaces, evaluation layers, and deployment-aware application design.",
    },
    {
      title: "Research Engineering",
      detail:
        "Bridging experimentation and publication work across Springer, IEEE, and academic research environments.",
    },
    {
      title: "Intelligent Automation",
      detail:
        "Exploring AI systems that reduce manual review time, surface insights, and support better decisions in production workflows.",
    },
  ] satisfies readonly InterestItem[],
  education: {
    institution: "SRM Institute of Science and Technology, Tiruchirappalli",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2023 - 2027",
    cgpa: "8.45 / 10",
    coursework: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "NLP",
    ],
  } satisfies EducationEntry,
  experiences: [
    {
      title: "OCR-Based Handwritten Text Recognition Intern",
      organization: "National Institute of Technology, Trichy",
      period: "May 2024 - July 2024",
      bullets: [
        "Developed OCR system for handwritten text recognition using computer vision and deep learning.",
        "Implemented preprocessing (binarization, denoising, segmentation) to improve extraction accuracy.",
        "Built character-level recognition models for multilingual handwritten data.",
        "Designed end-to-end image-to-text pipeline under academic supervision.",
      ],
    },
    {
      title: "Data Science Intern",
      organization: "EI Systems",
      period: "March 2025 - May 2025",
      bullets: [
        "Performed EDA, feature engineering, and model development on structured datasets.",
        "Built regression and classification models for predictive tasks.",
        "Improved model performance through validation and optimization techniques.",
      ],
    },
    {
      title: "Generative AI Intern",
      organization: "NullClass",
      period: "March 2025 - May 2025",
      bullets: [
        "Developed AI chatbot using OpenAI API, Flask, and MongoDB.",
        "Implemented backend logic for conversational workflows and response handling.",
        "Integrated LLM-based responses with database-driven context.",
      ],
    },
    {
      title: "AI Azure Intern",
      organization: "Microsoft via Edunet Foundation",
      period: "May 2025 - June 2025",
      bullets: [
        "Built and deployed machine learning models using Azure AI services and pipelines.",
        "Worked with cloud-based ML workflows for training and inference.",
      ],
    },
    {
      title: "Data Analyst Intern",
      organization: "Elevate Labs",
      period: "November 2025 - December 2025",
      bullets: [
        "Developed dashboards for data visualization and business insights.",
        "Designed analytics pipelines to transform raw data into actionable metrics.",
      ],
    },
    {
      title: "SQL Developer Intern",
      organization: "Elevate Labs",
      period: "June 2025 - July 2025",
      bullets: [
        "Designed and optimized SQL queries for efficient data extraction and reporting.",
        "Improved query performance and supported backend data workflows.",
      ],
    },
    {
      title: "AI & Data Analytics Intern",
      organization: "Edunet Foundation (AICTE & Shell India)",
      period: "April 2025 - May 2025",
      bullets: [
        "Completed internship on AI and data analytics focused on green skills.",
        "Worked on real-world datasets and applied machine learning techniques.",
      ],
    },
    {
      title: "Cyber Security Intern",
      organization: "DevSkillHub Training & Consultancy",
      period: "April 2024 - June 2024",
      bullets: [
        "Learned fundamentals of cybersecurity including network security and threat analysis.",
        "Worked on basic security assessment tasks and vulnerability concepts.",
      ],
    },
  ] satisfies readonly ExperienceEntry[],
  skillIcons: [
    "Python",
    "AI / ML",
    "Computer Vision",
    "NLP",
    "Deep Learning",
    "SQL",
    "Full Stack",
    "PyTorch / TF",
  ],
  skills: [
    {
      title: "Languages",
      items: ["Python", "C", "Java", "SQL"],
    },
    {
      title: "AI / ML",
      items: ["TensorFlow", "PyTorch", "OpenCV", "Transformers", "LLMs", "RAG"],
    },
    {
      title: "Tools",
      items: ["Pandas", "NumPy", "Flask", "React", "Git"],
    },
    {
      title: "Domains",
      items: [
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "NLP",
        "Multimodal AI",
      ],
    },
  ] satisfies readonly SkillCategory[],
  projects: [
    {
      title: "THOL (Skynetic)",
      stack: ["Deep Learning", "TensorFlow Lite", "OpenCV", "React", "Node.js"],
      summary:
        "Mobile skin disease detection system built for practical clinical screening in low-resource settings.",
      highlights: [
        "Developed a dermatology AI system using EfficientNet optimized for on-device inference.",
        "Achieved 91.3% clinical accuracy and 87.6% real-world accuracy.",
        "Applied CLAHE, normalization, and Grad-CAM explainability for model trust.",
      ],
      github: "https://github.com/Jehan26",
    },
    {
      title: "AdaptIQ",
      stack: ["NLP", "LLMs", "RAG", "FastAPI", "React"],
      summary:
        "LLM-based interview simulation platform that adapts questions and scoring based on role and candidate responses.",
      highlights: [
        "Built role-specific adaptive question generation workflows.",
        "Implemented a RAG pipeline and ML-based evaluation with 85% alignment to human scoring.",
        "Designed competency-based scoring across more than 50 skills.",
      ],
      github: "https://github.com/Jehan26",
    },
    {
      title: "Smart Incident Auditor (SIA)",
      stack: ["YOLOv8", "NLP", "Computer Vision", "FastAPI"],
      summary:
        "Multimodal fraud detection system combining video and textual analysis for faster anomaly review.",
      highlights: [
        "Built a multimodal fraud detection system combining visual and text signals.",
        "Implemented YOLOv8 for real-time anomaly detection.",
        "Designed fusion logic to correlate visual and textual evidence.",
      ],
      github: "https://github.com/Jehan26",
    },
    {
      title: "JOE - Job Opportunity Engine",
      stack: ["NLP", "PPO", "Recommendation Systems", "Python"],
      summary:
        "Job recommendation system using semantic matching, interaction-aware ranking, and skill gap analysis.",
      highlights: [
        "Built job recommendations using sentence-transformer embeddings.",
        "Implemented PPO-based ranking using user interaction feedback.",
        "Developed personalized skill gap analysis for better job targeting.",
      ],
      github: "https://github.com/Jehan26",
    },
    {
      title: "Bharati Pro",
      stack: ["Deep Learning", "OCR", "Computer Vision"],
      summary:
        "Handwritten notes to digital text converter supporting English and Tamil recognition workflows.",
      highlights: [
        "Developed OCR models for handwritten text recognition in English and Tamil.",
        "Built CNN and Transformer-based extraction models.",
        "Applied binarization, segmentation, and denoising for cleaner extraction.",
      ],
      github: "https://github.com/Jehan26",
    },
    {
      title: "FloraAI",
      stack: ["Deep Learning", "Computer Vision", "EfficientNet", "ResNet"],
      summary:
        "Medicinal plant recognition system with publication-backed validation results and presentation output.",
      highlights: [
        "Developed classification workflows using EfficientNet and ResNet.",
        "Trained with augmentation and achieved 93% validation accuracy.",
        "Presented the work at ICSSCC 2026.",
      ],
      github: "https://github.com/Jehan26",
    },
    {
      title: "IoT-Based Air Quality Monitoring System",
      stack: ["ESP8266", "Arduino", "Sensors", "ThingSpeak"],
      summary:
        "Real-time air quality monitoring system connected to cloud dashboards for live environmental visibility.",
      highlights: [
        "Built a live monitoring system using gas sensors and ESP8266.",
        "Collected and transmitted environmental data to a cloud platform.",
        "Integrated ThingSpeak for visualization and remote monitoring.",
      ],
      github: "https://github.com/Jehan26",
    },
  ] satisfies readonly ProjectEntry[],
  publications: [
    {
      title: "FloraAI: Medicinal Plant Recognition via Deep Learning",
      venue: "ICSSCC 2026 (Springer Nature)",
      status: "Accepted Publication",
    },
    {
      title: "Self-Evolving AI for Explainable Stock Market Forecasting",
      venue: "ICCIT 2025 (IEEE)",
      status: "Published",
    },
    {
      title: "Health Tech: Enhancing Wellness and Empowering Individuals through Technology",
      venue: "Book Chapter",
      status: "Published",
    },
    {
      title: "THOL: Mobile Classifier for Skin Disease Detection in Low-Resource Settings",
      venue: "Under Review",
      status: "Submission in Progress",
    },
  ] satisfies readonly PublicationEntry[],
  researchExperiences: [
    {
      title: "Research Intern, NIT Trichy",
      period: "2024",
      bullets: [
        "Developed a handwritten OCR system with preprocessing, segmentation, and denoising stages.",
        "Built an end-to-end image-to-text pipeline for multilingual handwritten data.",
      ],
    },
    {
      title: "AI-Based Hierarchical Memory Storage System",
      period: "2025 - Ongoing",
      bullets: [
        "Designed a layered memory architecture that predicts access patterns using machine learning.",
        "Reduced latency through adaptive data migration strategies.",
      ],
    },
  ] satisfies readonly ResearchEntry[],
  certifications: [
    {
      title: "Cyber Security Job Simulation",
      issuer: "Forage (ANZ)",
      period: "June 2025",
      detail:
        "Completed simulated tasks in social engineering and digital investigation.",
    },
    {
      title: "Data Science Job Simulation",
      issuer: "Forage (BCG X)",
      period: "June 2025",
      detail:
        "Completed simulated tasks in data analysis, feature engineering, and model development.",
    },
    {
      title: "AI Azure Internship Program",
      issuer: "Microsoft via Edunet Foundation",
      period: "May 2025 - June 2025",
      detail:
        "Worked on Azure AI services, ML pipelines, and cloud-based inference workflows.",
    },
    {
      title: "AI & Data Analytics Program",
      issuer: "Edunet Foundation / AICTE & Shell India",
      period: "April 2025 - May 2025",
      detail:
        "Applied machine learning and analytics techniques to real-world datasets focused on green skills.",
    },
  ] satisfies readonly CertificationEntry[],
} as const;
