export type Member = {
  memberId: string;
  name: string;
  role: string;
  city: string;
  tier: "Community" | "Connect" | "Powerhouse";
  skills: string[];
  openTo: string[];
  online: boolean;
  bio: string;
};

export const memberCities = ["All cities", "Hyderabad", "Bangalore", "Vijayawada", "Visakhapatnam"] as const;
export const memberTiers = ["All tiers", "Community", "Connect", "Powerhouse"] as const;
export const memberOpenTo = ["All", "Co-founder", "Investing", "Mentoring", "Hiring", "Open to work"] as const;

export const members: Member[] = [
  { memberId: "TKH-TG-HYD-00127", name: "Aditi Rao", role: "Founder — Kirana SaaS", city: "Hyderabad", tier: "Powerhouse", skills: ["Product", "SaaS", "GTM"], openTo: ["Co-founder", "Hiring"], online: true, bio: "Building WhatsApp-first billing for kiranas. Prev PM at a Series-B fintech." },
  { memberId: "TKH-KA-BLR-00088", name: "Priya Suresh", role: "Founder — D2C millet", city: "Bangalore", tier: "Powerhouse", skills: ["D2C", "Brand", "Ops"], openTo: ["Investing"], online: false, bio: "Live D2C brand doing 40L/mo. Angel-active in food/beverage." },
  { memberId: "TKH-TG-HYD-00019", name: "Anjali Reddy", role: "Angel Investor", city: "Hyderabad", tier: "Powerhouse", skills: ["Investing", "Fintech", "SaaS"], openTo: ["Investing", "Mentoring"], online: true, bio: "12 seed cheques so far. Prefers pre-seed India SaaS and fintech." },
  { memberId: "TKH-AP-VIZ-00042", name: "Rahul Menon", role: "Cloud Kitchen Operator", city: "Visakhapatnam", tier: "Connect", skills: ["F&B", "Ops", "Team building"], openTo: ["Co-founder"], online: false, bio: "Two cloud kitchens running. Looking to scale via collectives." },
  { memberId: "TKH-KA-BLR-00201", name: "Vikram Iyer", role: "Cloud Kitchen Founder", city: "Bangalore", tier: "Connect", skills: ["Food-tech", "Finance"], openTo: ["Hiring"], online: true, bio: "Ex-engineer turned operator. Hiring for marketing lead role." },
  { memberId: "TKH-TG-HYD-00302", name: "Kiran Kumar", role: "Ed-tech Founder", city: "Hyderabad", tier: "Connect", skills: ["Ed-tech", "AI", "Content"], openTo: ["Co-founder", "Hiring"], online: true, bio: "Building Telugu-medium AI tutor. Looking for a technical co-founder." },
  { memberId: "TKH-AP-VJA-00019", name: "Lakshmi Devi", role: "Handloom Founder", city: "Vijayawada", tier: "Community", skills: ["Retail", "Sourcing"], openTo: ["Co-founder"], online: false, bio: "Direct-from-weaver marketplace. Need a tech co-founder." },
  { memberId: "TKH-KA-BLR-00234", name: "Arjun Nair", role: "DevOps Engineer", city: "Bangalore", tier: "Community", skills: ["AWS", "DevOps", "Node"], openTo: ["Open to work"], online: true, bio: "Fractional CloudOps for SaaS. Open to full-time senior roles." },
  { memberId: "TKH-TG-HYD-00088", name: "Sana Parveen", role: "Product Designer", city: "Hyderabad", tier: "Connect", skills: ["UX", "Figma", "Design systems"], openTo: ["Open to work"], online: true, bio: "10 years in product design. Available for lead roles." },
  { memberId: "TKH-AP-VIZ-00061", name: "Sneha Kapoor", role: "Real Estate", city: "Visakhapatnam", tier: "Connect", skills: ["Real estate", "Interiors"], openTo: ["Co-founder"], online: false, bio: "Boutique coworking project in Vizag CBD, seeking capital + interiors." },
  { memberId: "TKH-TG-HYD-00201", name: "Rahul Kapoor", role: "Growth Lead", city: "Hyderabad", tier: "Community", skills: ["Performance", "SEO", "Content"], openTo: ["Open to work", "Mentoring"], online: true, bio: "10-year growth marketer. Advises 3 D2C startups." },
  { memberId: "TKH-KA-BLR-00312", name: "Meera Iyengar", role: "Investor & Mentor", city: "Bangalore", tier: "Powerhouse", skills: ["SaaS", "Fintech", "GTM"], openTo: ["Investing", "Mentoring"], online: false, bio: "Ex-VC partner. Angel + mentor for early-stage founders." },
];
