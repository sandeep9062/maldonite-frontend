import {
  ArrowDownRight,
  ArrowRight,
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
    number: "01",
    icon: HeartPulse,
    description:
      "Make the path through care easier to navigate—for patients, practitioners, and the teams behind every visit.",
    focus: ["Patient portals", "Care operations", "Telehealth"],
  },
  {
    name: "Commerce",
    number: "02",
    icon: ShoppingBag,
    description:
      "Connect product discovery, checkout, fulfilment, and customer care in one experience built for repeat business.",
    focus: ["Digital storefronts", "Checkout flows", "Inventory"],
  },
  {
    name: "Financial services",
    number: "03",
    icon: WalletCards,
    description:
      "Turn complex financial workflows into clear, dependable tools people can understand and use with confidence.",
    focus: ["Client onboarding", "Dashboards", "Workflow tools"],
  },
  {
    name: "Real estate",
    number: "04",
    icon: Building2,
    description:
      "Help people move from browsing to decision with better property discovery and more connected operations.",
    focus: ["Property search", "Agent workspaces", "Lead journeys"],
  },
  {
    name: "Education",
    number: "05",
    icon: GraduationCap,
    description:
      "Give learners and educators a more useful digital home for courses, progress, and the work around learning.",
    focus: ["Learning platforms", "Enrollment", "Student systems"],
  },
  {
    name: "Travel & hospitality",
    number: "06",
    icon: Plane,
    description:
      "Make planning and booking feel effortless, while giving operators a clearer view of what happens next.",
    focus: ["Booking journeys", "Guest services", "Itineraries"],
  },
  {
    name: "Logistics",
    number: "07",
    icon: Truck,
    description:
      "Bring movement, inventory, and decisions into focus with tools that make day-to-day operations easier to act on.",
    focus: ["Shipment visibility", "Fleet tools", "Operations"],
  },
  {
    name: "Startups & SaaS",
    number: "08",
    icon: Rocket,
    description:
      "Find the smallest useful version of your idea, then build a foundation that can grow with the product.",
    focus: ["MVPs", "SaaS products", "Product foundations"],
  },
];
