export interface Product {
  _id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  link: string;
  tagline: string;
  features: string[];
  technologies: string[];
  pricingModel: string;
  license: string;
  status: string;
  support: string;
  launchDate?: string;
  createdAt: string;
  updatedAt: string;
  version: string;
  __v: number;
}

export const products: Product[] = [
  {
    _id: "68ae085218a5e24134acc085",
    slug: "healthtech-portal",
    name: "HealthTech Portal",
    category: "Health",
    description:
      "Our HealthTech Portal provides a comprehensive solution that streamlines patient record management, intelligent appointment scheduling, and secure communication channels between medical practitioners and patients. Designed with a robust, HIPAA-compliant, and highly scalable architecture, the platform offers seamless integrations with diagnostic laboratory systems, pharmacy networks, and advanced telemedicine tools to enhance overall healthcare delivery and patient outcomes.",
    image: "/images/healthtech-portal.jpg",
    link: "https://www.health.maldonite.com",
    tagline: "Connecting doctors, patients, and healthcare providers.",
    features: [
      "End-to-end encrypted secure patient record management",
      "High-definition telemedicine & private video consultations",
      "Seamless integration with diagnostic labs & pharmacy networks",
      "Intelligent appointment scheduling with automated reminders",
      "Advanced HIPAA-compliant data security & access controls",
    ],
    technologies: [
      "Next.js",
      "Express.js",
      "PostgreSQL",
      "Docker",
      "Socket.io",
      "AWS S3",
      "WebRTC",
    ],
    pricingModel: "Subscription",
    license: "Proprietary",
    status: "Active",
    support: "Email & Chat Support",
    launchDate: "2025-05-09T00:00:00.000Z",
    createdAt: "2025-08-27T03:40:00.000Z",
    updatedAt: "2025-08-28T10:37:00.000Z",
    version: "1.0",
    __v: 0,
  },
  {
    _id: "68ae0a7918a5e24134acc08e",
    slug: "retail-saas-pos",
    name: "Retail SaaS POS",
    category: "Retail",
    description:
      "Our modern Point of Sale (POS) ecosystem empowers retail businesses of all sizes to gain complete, centralized control over their inventory, billing processes, and complex sales analytics. Whether managing a single boutique shop or scaling a large multi-location retail chain, the Retail SaaS POS solution ensures a frictionless checkout experience, optimized inventory accuracy, and actionable, real-time reporting to drive growth and operational efficiency.",
    image: "/images/retail-saas-pos.jpg",
    link: "https://www.retail.maldonite.com",
    tagline: "Smart POS for smart retailing.",
    features: [
      "High-speed barcode scanning & rapid checkout interface",
      "Real-time, automated stock & inventory management",
      "Centralized multi-store inventory synchronization",
      "Deep sales performance & revenue analytics dashboard",
      "Robust offline-first architecture with automatic sync",
    ],
    technologies: [
      "Vue.js",
      "Firebase",
      "Cloud Functions",
      "TailwindCSS",
      "Stripe",
      "Pinia",
    ],
    pricingModel: "Subscription",
    license: "Proprietary",
    status: "Active",
    launchDate: "2024-12-31T00:00:00.000Z",
    createdAt: "2025-08-26T19:26:49.370Z",
    updatedAt: "2025-08-28T10:37:58.486Z",
    support: "Email & Chat Support",
    version: "1.0",
    __v: 0,
  },
  {
    _id: "68ae7e69c0e496907819a097",
    slug: "real-estate-crm",
    name: "Real Estate CRM",
    category: "CRM",
    description:
      "The Real Estate CRM is a specialized management platform meticulously engineered to help realtors and agencies efficiently organize property listings, manage buyer-seller communications, and optimize deal flow. By utilizing custom workflow automation, AI-powered lead follow-ups, and comprehensive performance reporting, this CRM significantly enhances agent productivity, accelerates property closing times, and improves overall client satisfaction.",
    image: "/images/real-estate-crm.jpg",
    link: "https://www.realestatecrm.maldonite.com",
    tagline: "Automate your real estate workflow.",
    features: [
      "AI-powered lead nurturing & automated follow-up sequences",
      "Customizable, intuitive property listing management interface",
      "Interactive visual deal pipeline & stage tracking",
      "Granular role-based access & team permissions",
      "Advanced performance reporting & commission analytics",
    ],
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "TailwindCSS",
      "GraphQL",
      "Redis",
      "Elasticsearch",
    ],
    pricingModel: "Subscription",
    license: "Proprietary",
    status: "Active",
    launchDate: "2025-01-01T00:00:00.000Z",
    createdAt: "2025-08-27T03:41:29.198Z",
    support: "Email & Chat Support",
    updatedAt: "2025-08-28T10:38:02.101Z",
    version: "1.0",
    __v: 0,
  },
  {
    _id: "68ae7f0bc0e496907819a09b",
    slug: "ai-assistant-bot",
    name: "AI Assistant Bot",
    category: "AI",
    description:
      "Integrate highly intelligent, customizable conversational agents into your business operations to automate customer support, proactively handle common inquiries, and significantly boost user engagement. The AI Assistant Bot is designed to rapidly adapt to your specific business domain and intelligently learn from ongoing interactions, ensuring continuously improved customer experiences across multiple platforms, including WhatsApp, corporate websites, and mobile applications.",
    image: "/images/ai-assistant-bot.jpg",
    link: "https://www.aiassistant.maldonite.com",
    tagline: "Your 24/7 AI-powered virtual assistant.",
    features: [
      "Omni-channel support integration (WhatsApp, Web, Mobile Apps)",
      "Advanced natural language understanding for accurate intent detection",
      "Self-learning AI engine that evolves with conversation data",
      "Customizable conversational workflows & FAQ automation",
      "Real-time customer interaction analytics & performance dashboard",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "FastAPI",
      "Redis",
      "LangChain",
      "Pinecone",
      "OpenAI",
    ],
    pricingModel: "Subscription",
    license: "Proprietary",
    status: "Active",
    support: "Email & Chat Support",
    createdAt: "2025-08-27T03:44:11.605Z",
    updatedAt: "2025-08-28T10:38:06.926Z",
    version: "1.0",
    __v: 0,
  },
  {
    _id: "68ae7faac0e496907819a09f",
    slug: "edusaas-lms",
    name: "EduSaaS LMS",
    category: "EdTech",
    description:
      "EduSaaS LMS is a high-performance, modern learning management system purposely designed for educational institutions, including schools, colleges, and coaching centers. This all-in-one, user-friendly platform enables administrators and educators to effectively manage diverse course curricula, track student progress with precision, conduct interactive tests, and facilitate real-time live learning sessions, creating a seamless and engaging digital educational experience.",
    image: "/images/edusaas-lms.jpg",
    link: "https://www.edutech.maldonite.com",
    tagline: "Empowering education with technology.",
    features: [
      "Comprehensive course & complex curriculum management",
      "Integrated high-quality live classes & recorded lecture hosting",
      "Precise student learning progress & performance tracking",
      "Dynamic assignment distribution & automated grading systems",
      "Secure, integrated multi-method payment gateway processing",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "GraphQL",
      "AWS",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    pricingModel: "Subscription",
    license: "Proprietary",
    status: "Active",
    launchDate: "2024-02-07T00:00:00.000Z",
    support: "Email & Chat Support",
    createdAt: "2025-08-27T03:46:50.211Z",
    updatedAt: "2025-08-28T10:37:25.761Z",
    version: "1.0",
    __v: 0,
  },
];
