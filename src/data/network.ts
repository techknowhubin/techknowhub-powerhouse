export type IdeaType = "proven-concept" | "startup" | "business";
export type IdeaStage = "Idea" | "MVP in progress" | "Ready to Execute" | "Live";

export type Idea = {
  slug: string;
  type: IdeaType;
  stage: IdeaStage;
  title: string;
  summary: string;
  city: string;
  postedBy: { name: string; role: string; memberId: string };
  lookingFor: string[];
  interested: number;
  hot?: boolean;
  postedDaysAgo: number;
};

export const cities = ["All cities", "Hyderabad", "Bangalore", "Vijayawada", "Visakhapatnam", "Chennai", "Mumbai"] as const;
export const ideaTypes = ["All types", "proven-concept", "startup", "business"] as const;
export const ideaStages = ["All stages", "Idea", "MVP in progress", "Ready to Execute", "Live"] as const;
export const lookingForTags = ["Co-founder", "Investor", "Developer", "Designer", "Operator", "Marketing lead", "Field pilots", "F&B operator", "Kitchen partner"] as const;

export const ideas: Idea[] = [
  {
    slug: "rameshwaram-vijayawada",
    type: "proven-concept",
    stage: "Ready to Execute",
    title: "A Rameshwaram Cafe-style pure-veg QSR for Vijayawada",
    summary: "High-throughput vegetarian QSR playbook adapted for AP — proven demand, tight menu, local sourcing.",
    city: "Vijayawada",
    postedBy: { name: "TechKnowHub", role: "Curated", memberId: "TKH-TG-HYD-00001" },
    lookingFor: ["Co-founder", "Investor ₹40L–₹80L", "F&B operator"],
    interested: 34,
    hot: true,
    postedDaysAgo: 2,
  },
  {
    slug: "whatsapp-kirana-billing",
    type: "startup",
    stage: "MVP in progress",
    title: "WhatsApp-first billing SaaS for neighbourhood kiranas",
    summary: "Bill, credit-book and re-order via WhatsApp — zero learning curve for shopkeepers.",
    city: "Hyderabad",
    postedBy: { name: "Aditi Rao", role: "Founder", memberId: "TKH-TG-HYD-00127" },
    lookingFor: ["Full-stack dev", "Field pilots"],
    interested: 21,
    postedDaysAgo: 5,
  },
  {
    slug: "cloud-kitchen-collective",
    type: "business",
    stage: "Idea",
    title: "Cloud kitchen collective for tier-2 cities",
    summary: "Shared kitchens, shared delivery ops, three brands per city under one roof.",
    city: "Visakhapatnam",
    postedBy: { name: "Rahul Menon", role: "Operator", memberId: "TKH-AP-VIZ-00042" },
    lookingFor: ["Kitchen partner", "Marketing lead"],
    interested: 12,
    postedDaysAgo: 8,
  },
  {
    slug: "d2c-millet-snacks",
    type: "startup",
    stage: "Live",
    title: "D2C millet snacks brand for gyms & offices",
    summary: "Clean-label millet bars and namkeens — B2B recurring channel via corporate pantries.",
    city: "Bangalore",
    postedBy: { name: "Priya Suresh", role: "Founder", memberId: "TKH-KA-BLR-00088" },
    lookingFor: ["Investor ₹1Cr", "Distribution"],
    interested: 46,
    hot: true,
    postedDaysAgo: 1,
  },
  {
    slug: "ai-tutor-telugu",
    type: "startup",
    stage: "MVP in progress",
    title: "AI tutor for Class 8–10 students in Telugu-medium schools",
    summary: "Voice-first tutoring in Telugu with textbook-aligned syllabus and offline mode.",
    city: "Hyderabad",
    postedBy: { name: "Kiran Kumar", role: "Ed-tech founder", memberId: "TKH-TG-HYD-00302" },
    lookingFor: ["Co-founder", "Content lead", "Investor"],
    interested: 28,
    postedDaysAgo: 3,
  },
  {
    slug: "premium-tiffin-service",
    type: "proven-concept",
    stage: "Ready to Execute",
    title: "Premium home-style tiffin service for IT professionals",
    summary: "Hyper-local, subscription-based lunch delivery — ₹4,500/month, proven in Gachibowli micro-market.",
    city: "Hyderabad",
    postedBy: { name: "TechKnowHub", role: "Curated", memberId: "TKH-TG-HYD-00001" },
    lookingFor: ["Operator", "Kitchen partner"],
    interested: 19,
    postedDaysAgo: 6,
  },
  {
    slug: "coworking-tier2",
    type: "business",
    stage: "Idea",
    title: "Boutique 40-seat coworking for Vizag CBD",
    summary: "Design-forward workspace + café. Membership + day-pass model, targeting remote workers.",
    city: "Visakhapatnam",
    postedBy: { name: "Sneha Kapoor", role: "Real estate", memberId: "TKH-AP-VIZ-00061" },
    lookingFor: ["Investor ₹60L", "Interior partner"],
    interested: 9,
    postedDaysAgo: 12,
  },
  {
    slug: "cloudops-agency",
    type: "startup",
    stage: "Live",
    title: "Fractional CloudOps agency for Indian SaaS startups",
    summary: "Cost optimisation and DevOps-on-tap for pre-Series-A SaaS teams. Retainer model.",
    city: "Bangalore",
    postedBy: { name: "Arjun Nair", role: "Engineer", memberId: "TKH-KA-BLR-00234" },
    lookingFor: ["Sales lead", "DevOps engineer"],
    interested: 15,
    postedDaysAgo: 9,
  },
  {
    slug: "handloom-marketplace",
    type: "business",
    stage: "MVP in progress",
    title: "Direct-from-weaver handloom marketplace",
    summary: "Uppada, Pochampally, Mangalagiri weavers — direct to premium urban buyers with provenance.",
    city: "Vijayawada",
    postedBy: { name: "Lakshmi Devi", role: "Founder", memberId: "TKH-AP-VJA-00019" },
    lookingFor: ["Tech co-founder", "Photography partner"],
    interested: 17,
    postedDaysAgo: 4,
  },
];
