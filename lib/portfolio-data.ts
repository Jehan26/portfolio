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

export type FreelanceService = {
  title: string;
  detail: string;
};

const contactEmail = "jehan2628@gmail.com";

export const portfolioData = {
  name: "Jehan B",
  initials: "JB",
  role: "AI / ML • Full Stack Systems",
  title: "AI/ML Engineer & Full Stack Developer",
  tagline: "Building intelligent systems that solve real-world problems.",
  intro:
    "AI/ML engineer building usable products across NLP, computer vision, and full-stack systems with a focus on real-world deployment.",
  bio:
    "AI/ML engineer with hands-on experience in NLP, computer vision, and full-stack systems. Built multiple AI-driven applications including career intelligence platforms, LLM-based interview systems, and medical vision models. Focused on turning machine learning models into usable, real-world products. Class Representative and Tech Lead of the NTT AI Club.",
  location: "Tiruchirappalli, Tamil Nadu, India",
  email: contactEmail,
  phone: "+91-9790180872",
  github: "https://github.com/Jehan26",
  linkedin: "https://www.linkedin.com/in/jehanb26/",
  scholar:
    "https://scholar.google.com/citations?user=__JFe3sAAAAJ&hl=en",
  profileImage: "/jehan-profile.jpeg",
  stats: [
    { value: "8+", label: "Internships" },
    { value: "3", label: "Papers & Chapters" },
    { value: "10", label: "Projects" },
    { value: "8.5", label: "CGPA" },
  ],
  heroAvailability: "Available for freelance projects and internships",
  contactIntro:
    "Open to AI/ML opportunities, product engineering work, collaborations, and research conversations. Open to small fixes and full projects, fixed-price or hourly, for clients in India and worldwide.",
  freelance: {
    heading: "Freelance Services",
    intro:
      "Have an idea, a manual task or an unfinished app? I build practical AI tools, web apps and automations, from first prototype to working software.",
    services: [
      {
        title: "AI Chatbots & Document Assistants",
        detail:
          "Chatbots that answer questions from your own PDFs, documents and business data.",
      },
      {
        title: "Computer Vision & OCR",
        detail:
          "Image classification, object detection, and text extraction from scans and photos.",
      },
      {
        title: "Web Apps & Dashboards",
        detail:
          "Responsive websites, admin panels and full-stack apps with React, Next.js and FastAPI.",
      },
      {
        title: "Python Automation & Data",
        detail:
          "Scripts that clean data, generate reports and remove repetitive manual work.",
      },
    ] satisfies readonly FreelanceService[],
    process:
      "Share your requirement > Get a clear scope and quote > Review progress > Receive the code and setup guide",
    primaryCta: {
      label: "Discuss Your Project",
      href: `mailto:${contactEmail}?subject=Freelance%20Project%20Inquiry`,
    },
    secondaryCta: {
      label: "Hire Me on Freelancer",
      href: "https://www.freelancer.in/u/jehan2006",
    },
  },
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
        "Bridging experimentation and publication work across conferences, book chapters, and academic research environments.",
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
    cgpa: "8.5 / 10",
    coursework: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "NLP",
    ],
  } satisfies EducationEntry,
  experiences: [
    {
      title: "Research Intern (Remote)",
      organization: "CCRI, Asia University, Taiwan",
      period: "December 2026 - February 2027",
      bullets: [
        "Winter International Research Internship at CCRI, Asia University, Taiwan.",
        "Research on data-poisoning detection in medical image classifiers.",
      ],
    },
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
      title: "Data Science Intern",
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
        "Built an offline screening flow for low-resource mobile devices.",
        "Applied CLAHE, normalization, and Grad-CAM explainability for model trust.",
        "Copyright application filed, December 2026.",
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
        "Implemented a RAG pipeline and structured evaluation for role-aware feedback.",
        "Designed competency-based scoring across more than 50 skills.",
      ],
      github: "https://github.com/Jehan26",
    },
    {
      title: "Smart Incident Auditor (SIA)",
      stack: ["YOLOv8", "NLP", "Computer Vision", "FastAPI"],
      summary:
        "Multimodal fraud detection system, in development, combining video and textual analysis for faster anomaly review.",
      highlights: [
        "Built a multimodal fraud detection system combining visual and text signals.",
        "Implemented YOLOv8 for real-time anomaly detection.",
        "Designed fusion logic to correlate visual and textual evidence.",
      ],
      github: "https://github.com/Jehan26",
    },
    {
      title: "JEO - Job Opportunity Explore",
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
        "Handwritten notes to digital text converter, in development, supporting English and Tamil recognition workflows.",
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
        "Trained with image augmentation for robust plant leaf recognition.",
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
    {
      title: "ResQ",
      stack: ["ESP32-C6", "ADXL345", "GPS", "GSM", "ESP32-CAM"],
      summary:
        "Smart ambulance and intelligent emergency response system.",
      highlights: [
        "Co-developed accident detection and emergency alert system.",
        "Implemented SOS, GPS location, and GSM fallback features.",
        "Added image capture using the ESP32-CAM module.",
      ],
      github: "https://github.com/Jehan26",
    },
    {
      title: "Veritas AI",
      stack: ["Python", "OCR", "RAG"],
      summary:
        "Research prototype for document question answering that diagnoses OCR, retrieval and numerical errors, repairs the failing stage, and abstains when evidence is insufficient.",
      highlights: [
        "Diagnoses OCR, retrieval, and numerical errors in answers.",
        "Repairs the failing pipeline stage before answering.",
        "Abstains when evidence is insufficient. Submitted to SAIQ 2026.",
      ],
      github: "https://github.com/Jehan26",
    },
    {
      title: "NXT STOP",
      stack: ["JavaScript", "Chrome Extension APIs", "Geolocation API"],
      summary:
        "Solo-built Chrome extension that alerts travellers about 150 m before their stop, with optional location sharing.",
      highlights: [
        "Solo-built Chrome extension for commute stop alerts.",
        "Alerts travellers 150 m before their stop.",
        "Includes optional location sharing.",
      ],
      github: "https://github.com/Jehan26",
    },
  ] satisfies readonly ProjectEntry[],
  publications: [
    {
      title: "FloraAI: Medicinal Plant Recognition via Deep Learning",
      venue: "ICSSCC 2026, MIT-WPU Pune, 13-14 March 2026",
      status: "Presented",
    },
    {
      title: "Self-Evolving AI for Adaptive, Explainable Stock Market Forecasting and Trading in Volatile Environments: A Meta-Reinforcement Learning Approach",
      venue: "ICCIT 2025, British University Vietnam",
      status: "Presented",
    },
    {
      title: "Healthcare Tech: Enhancing Wellness and Empowering Individuals through Technology",
      venue:
        "Better Living: Holistic Health in the Digital Age, The Dawn Publishers, 2025. ISBN 978-81-946418-9-6",
      status: "Published",
    },
    {
      title: "A System for Emergency Response Management to Mediate Road Traffic Accidents",
      venue: "Indian Patent Application No. 202541006290, Co-inventor, SRM Institute of Science and Technology, Tiruchirappalli. Filed 25 January 2025, published 31 July 2026.",
      status: "Application published",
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
      period: "March 2025 - June 2025",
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
    {
      title: "Fortinet Certified Associate in Cybersecurity",
      issuer: "Fortinet",
      period: "2024",
      detail:
        "Associate-level certification in cybersecurity.",
    },
    {
      title: "Introduction to IoT",
      issuer: "NPTEL",
      period: "2025",
      detail:
        "Completed the NPTEL course on Internet of Things.",
    },
    {
      title: "Ethical Hacking",
      issuer: "NPTEL",
      period: "2025",
      detail:
        "Completed the NPTEL course on ethical hacking.",
    },
    {
      title: "Google Cloud Computing Foundations",
      issuer: "NPTEL",
      period: "2024",
      detail:
        "Completed the NPTEL course on Google Cloud computing foundations.",
    },
    {
      title: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy",
      period: "2025",
      detail:
        "Completed the AWS Academy Cloud Foundations course.",
    },
  ] satisfies readonly CertificationEntry[],
} as const;
