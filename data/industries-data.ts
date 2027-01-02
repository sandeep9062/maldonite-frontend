import {
  Building2,
  GraduationCap,
  HeartPulse,
  Plane,
  Rocket,
  ShoppingBag,
  Truck,
  WalletCards,
} from "lucide-react";

export const industries = [
  {
    name: "Healthcare",
    slug: "healthcare",
    number: "01",
    icon: HeartPulse,
    image: "/industries/healthcare.png",
    tagline: "Less friction between patients and care.",
    description:
      "Make the path through care easier to navigate—for patients, practitioners, and the teams behind every visit.",
    overview:
      "Patients want to book, prepare and follow up without repeated phone calls, and staff need accurate information without entering it twice. We design tools around both, with careful handling of sensitive health data.",
    focus: ["Patient portals", "Care operations", "Telehealth"],
    challenges: [
      "Appointments managed by phone and spreadsheet",
      "Patient information spread across several systems",
      "Missed visits and slow follow-ups",
    ],
    solutions: [
      "Online booking with automated reminders",
      "Patient portals for records, reports and payments",
      "Video consultations and digital prescriptions",
      "Role-based dashboards for doctors and front-desk staff",
    ],
    integrations: [
      "Payment gateways",
      "SMS and WhatsApp",
      "Video calling",
      "Lab and EHR systems",
    ],
    duration: "10–16 weeks",
    from: "$15,000",
    idealFor: ["Clinics", "Hospitals", "Diagnostic labs", "Health startups"],
  },
  {
    name: "Commerce",
    slug: "commerce",
    number: "02",
    icon: ShoppingBag,
    image: "/industries/commerce.png",
    tagline: "From first click to repeat order.",
    description:
      "Connect product discovery, checkout, fulfilment, and customer care in one experience built for repeat business.",
    overview:
      "A store has to be quick to browse and simple to buy from, while the team behind it needs stock and orders to stay in step. We connect the storefront to the daily work of running it.",
    focus: ["Digital storefronts", "Checkout flows", "Inventory"],
    challenges: [
      "Shoppers leaving during a long checkout",
      "Stock counts that differ between channels",
      "Order updates handled by hand",
    ],
    solutions: [
      "Fast, mobile-first storefronts with search and filters",
      "Short checkout with multiple payment options",
      "Inventory and order management panels",
      "Automated order and delivery notifications",
    ],
    integrations: [
      "Stripe or Razorpay",
      "Shipping partners",
      "Analytics",
      "Email and WhatsApp",
    ],
    duration: "8–12 weeks",
    from: "$10,000",
    idealFor: [
      "Retail brands",
      "Direct-to-consumer sellers",
      "Wholesalers",
      "Marketplaces",
    ],
  },
  {
    name: "Financial services",
    slug: "financial-services",
    number: "03",
    icon: WalletCards,
    image: "/images/invoice-bg.png",
    tagline: "Clarity for complex money workflows.",
    description:
      "Turn complex financial workflows into clear, dependable tools people can understand and use with confidence.",
    overview:
      "Clients expect to see where things stand, and teams need a traceable record of each step. We build interfaces that make forms, approvals and reports easy to follow, with access control planned from the start.",
    focus: ["Client onboarding", "Dashboards", "Workflow tools"],
    challenges: [
      "Paper-heavy onboarding and document collection",
      "Approvals tracked over email",
      "Reports assembled manually",
    ],
    solutions: [
      "Guided onboarding with secure document upload",
      "Client dashboards with live status",
      "Approval workflows with audit trails",
      "Scheduled and downloadable reports",
    ],
    integrations: [
      "Identity verification",
      "Payment gateways",
      "Accounting software",
      "E-signature",
    ],
    duration: "12–20 weeks",
    from: "$20,000",
    idealFor: [
      "Fintech startups",
      "Accounting firms",
      "Lenders",
      "Advisory practices",
    ],
  },
  {
    name: "Real estate",
    slug: "real-estate",
    number: "04",
    icon: Building2,
    image: "/images/real-estate-crm.png",
    tagline: "Move buyers from browsing to visiting.",
    description:
      "Help people move from browsing to decision with better property discovery and more connected operations.",
    overview:
      "Buyers compare many listings before they call, and agents lose deals when enquiries go unanswered. We build search that narrows choices quickly and tools that keep every lead visible.",
    focus: ["Property search", "Agent workspaces", "Lead journeys"],
    challenges: [
      "Outdated or incomplete listings",
      "Leads scattered across calls and chats",
      "No clear view of follow-ups",
    ],
    solutions: [
      "Property search with map, price and location filters",
      "Listing management for agents",
      "Lead tracking with follow-up reminders",
      "Site-visit scheduling",
    ],
    integrations: ["Maps", "WhatsApp", "CRM tools", "Virtual tours"],
    duration: "8–12 weeks",
    from: "$10,000",
    idealFor: [
      "Developers",
      "Brokerages",
      "Property managers",
      "Listing portals",
    ],
  },
  {
    name: "Education",
    slug: "education",
    number: "05",
    icon: GraduationCap,
    image: "/images/edusaas-lms.png",
    tagline: "One home for learning and administration.",
    description:
      "Give learners and educators a more useful digital home for courses, progress, and the work around learning.",
    overview:
      "Learners need to find lessons and see their progress, while educators need less paperwork. We bring courses, enrollment, fees and communication together.",
    focus: ["Learning platforms", "Enrollment", "Student systems"],
    challenges: [
      "Course material shared across many apps",
      "Manual admissions and fee tracking",
      "Little visibility into student progress",
    ],
    solutions: [
      "Learning platforms with video, quizzes and certificates",
      "Online admission and fee payment",
      "Attendance and progress dashboards",
      "Announcements for students and parents",
    ],
    integrations: [
      "Video hosting",
      "Live classes",
      "Payment gateways",
      "Email and SMS",
    ],
    duration: "10–16 weeks",
    from: "$12,000",
    idealFor: [
      "Schools",
      "Coaching institutes",
      "Training providers",
      "EdTech startups",
    ],
  },
  {
    name: "Travel & hospitality",
    slug: "travel-hospitality",
    number: "06",
    icon: Plane,
    image: "/images/service-bg.jpg",
    tagline: "Easier bookings, better-prepared teams.",
    description:
      "Make planning and booking feel effortless, while giving operators a clearer view of what happens next.",
    overview:
      "Guests want to check availability and confirm in minutes, and operators need to know who is arriving and what they asked for. We build for both sides of the booking.",
    focus: ["Booking journeys", "Guest services", "Itineraries"],
    challenges: [
      "Enquiries that wait hours for a reply",
      "Double bookings",
      "Heavy reliance on third-party platforms",
    ],
    solutions: [
      "Direct booking with live availability",
      "Itinerary builders and trip pages",
      "Guest request and service tracking",
      "Automated confirmations and reminders",
    ],
    integrations: ["Payment gateways", "Channel managers", "Maps", "WhatsApp"],
    duration: "8–14 weeks",
    from: "$12,000",
    idealFor: [
      "Hotels",
      "Tour operators",
      "Travel agencies",
      "Rental businesses",
    ],
  },
  {
    name: "Logistics",
    slug: "logistics",
    number: "07",
    icon: Truck,
    image: "/images/service-bg.jpg",
    tagline: "See what is moving and what needs action.",
    description:
      "Bring movement, inventory, and decisions into focus with tools that make day-to-day operations easier to act on.",
    overview:
      "Delays cost more when nobody notices them early. We build tools that put shipments, stock and drivers in one view, so teams can act instead of chasing updates.",
    focus: ["Shipment visibility", "Fleet tools", "Operations"],
    challenges: [
      "Status updates collected by phone",
      "Paper proof of delivery",
      "Warehouse and transport data kept apart",
    ],
    solutions: [
      "Shipment tracking for staff and customers",
      "Driver apps with digital proof of delivery",
      "Warehouse stock dashboards",
      "Delay alerts and performance reports",
    ],
    integrations: [
      "GPS devices",
      "Maps and routing",
      "ERP systems",
      "SMS notifications",
    ],
    duration: "10–16 weeks",
    from: "$15,000",
    idealFor: [
      "Courier companies",
      "Fleet operators",
      "Warehouses",
      "Distributors",
    ],
  },
  {
    name: "Startups & SaaS",
    slug: "startups-saas",
    number: "08",
    icon: Rocket,
    image: "/images/startup-bg.png",
    tagline: "Launch small, then grow on a solid base.",
    description:
      "Find the smallest useful version of your idea, then build a foundation that can grow with the product.",
    overview:
      "Early products need to reach real users before the budget runs out. We help you choose what to build first, release it, and improve it using feedback.",
    focus: ["MVPs", "SaaS products", "Product foundations"],
    challenges: [
      "Too many features planned for version one",
      "Prototypes that break as users grow",
      "Billing and user accounts built late",
    ],
    solutions: [
      "Scoping workshops and clickable prototypes",
      "MVP development with Next.js and the MERN stack",
      "Subscriptions, roles and multi-tenant setup",
      "Analytics to guide the next release",
    ],
    integrations: ["Stripe", "Auth0", "OpenAI", "Twilio"],
    duration: "6–12 weeks",
    from: "$8,000",
    idealFor: [
      "Founders",
      "Early-stage teams",
      "Businesses launching a product",
    ],
  },
];

export type Industry = (typeof industries)[number];
