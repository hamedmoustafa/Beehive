export type Expert = {
  id: string;
  name: string;
  title: string;
  office: string;
  capability: string;
  industries: string[];
  skills: string[];
  bio: string;
  initials: string;
  color: string;
  projects: string[];
};
export type Item = { name: string; percent: number };
export type Submission = {
  name: string;
  url: string;
  industry: string;
  capability: string;
};
export const experts: Expert[] = [
  {
    id: "sarah",
    name: "Sarah Johnson",
    title: "Principal",
    office: "Dubai",
    capability: "Pricing & growth",
    industries: ["Retail", "Consumer goods"],
    skills: ["Pricing strategy", "Commercial excellence", "Growth strategy"],
    bio: "Helps retail and consumer businesses unlock sustainable growth through pricing and commercial transformation.",
    initials: "SJ",
    color: "peach",
    projects: ["Retail Pricing Transformation", "Grocery Network Optimization"],
  },
  {
    id: "ahmed",
    name: "Ahmed Hassan",
    title: "Partner",
    office: "Riyadh",
    capability: "Retail pricing",
    industries: ["Retail", "Consumer goods"],
    skills: ["Grocery pricing", "Pricing strategy", "Revenue management"],
    bio: "Works with retailers across the Middle East on pricing, assortment and commercial strategy.",
    initials: "AH",
    color: "lavender",
    projects: ["Retail Pricing Transformation"],
  },
  {
    id: "jane",
    name: "Jane Smith",
    title: "Manager",
    office: "Dubai",
    capability: "Transformation",
    industries: ["Retail", "Private equity"],
    skills: ["Transformation", "Due diligence", "Operating model"],
    bio: "Supports teams on complex transformation and due diligence engagements across the region.",
    initials: "JS",
    color: "mint",
    projects: ["Grocery Network Optimization", "Consumer Due Diligence"],
  },
  {
    id: "omar",
    name: "Omar Khalil",
    title: "Principal",
    office: "Abu Dhabi",
    capability: "Operations",
    industries: ["Consumer goods", "Retail"],
    skills: ["Supply chain", "Network optimization", "Analytics"],
    bio: "Specializes in supply chain strategy and operational improvement for consumer businesses.",
    initials: "OK",
    color: "blue",
    projects: ["Grocery Network Optimization"],
  },
];
export const projects = [
  {
    name: "Retail Pricing Transformation",
    place: "Saudi Arabia",
    tag: "Retail",
    description: "A pricing strategy for a regional grocery retailer.",
    people: ["Sarah Johnson", "Ahmed Hassan"],
  },
  {
    name: "Grocery Network Optimization",
    place: "United Arab Emirates",
    tag: "Retail",
    description: "A distribution network redesign for a grocery business.",
    people: ["Sarah Johnson", "Jane Smith", "Omar Khalil"],
  },
  {
    name: "Consumer Due Diligence",
    place: "Middle East",
    tag: "Private equity",
    description: "Commercial assessment of a consumer goods business.",
    people: ["Jane Smith"],
  },
];
export const resources = [
  {
    name: "Pricing Toolkit",
    type: "Framework",
    description: "A practical starting point for pricing assessments.",
    tag: "Pricing",
  },
  {
    name: "Retail Transformation Playbook",
    type: "Presentation",
    description: "A collection of approaches for retail transformation.",
    tag: "Retail",
  },
  {
    name: "Due Diligence Checklist",
    type: "Document",
    description: "Questions to guide a commercial due diligence.",
    tag: "Private equity",
  },
];
export const initial: Item[] = [
  { name: "Retail", percent: 40 },
  { name: "Consumer goods", percent: 35 },
  { name: "Private equity", percent: 20 },
];
