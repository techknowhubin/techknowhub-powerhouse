export const heroTrust = [
  "Idea-to-execution support",
  "Member ID with venue access",
  "In-house + partner services",
];

export const ecosystemSteps = [
  { n: "01", title: "Share or Spot an Idea", desc: "Post your idea or discover proven concepts curated by TechKnowHub." },
  { n: "02", title: "Connect Online & at Venues", desc: "Reach members in your city — request intros, check in at partner spaces." },
  { n: "03", title: "Form the Team", desc: "Find co-founders, operators, investors and service providers." },
  { n: "04", title: "Build with Services & Resources", desc: "Use our in-house team, partners, tools and templates to build." },
  { n: "05", title: "Launch & Grow Locally", desc: "Go to market with distribution and community support in your city." },
];

export const featuredIdeas = [
  {
    slug: "rameshwaram-vijayawada",
    type: "proven-concept" as const,
    title: "A Rameshwaram Cafe-style pure-veg QSR for Vijayawada",
    city: "Vijayawada",
    stage: "Ready to Execute",
    postedBy: { name: "TechKnowHub", role: "Curated", memberId: "TKH-TG-HYD-00001" },
    lookingFor: ["Co-founder", "Investor ₹40L–₹80L", "F&B operator"],
    interested: 34,
    hot: true,
    summary: "High-throughput vegetarian QSR playbook adapted for AP — proven demand, tight menu, local sourcing.",
  },
  {
    slug: "whatsapp-kirana-billing",
    type: "startup" as const,
    title: "WhatsApp-first billing SaaS for neighbourhood kiranas",
    city: "Hyderabad",
    stage: "MVP in progress",
    postedBy: { name: "Aditi Rao", role: "Founder", memberId: "TKH-TG-HYD-00127" },
    lookingFor: ["Full-stack dev", "Field pilots"],
    interested: 21,
    hot: false,
    summary: "Bill, credit-book and re-order via WhatsApp — zero learning curve for shopkeepers.",
  },
  {
    slug: "cloud-kitchen-collective",
    type: "business" as const,
    title: "Cloud kitchen collective for tier-2 cities",
    city: "Visakhapatnam",
    stage: "Idea",
    postedBy: { name: "Rahul Menon", role: "Operator", memberId: "TKH-AP-VIZ-00042" },
    lookingFor: ["Kitchen partner", "Marketing lead"],
    interested: 12,
    hot: false,
  },
];

export const popularResources = [
  { slug: "startup-pitch-deck-pro", title: "Startup Pitch Deck — Pro", category: "Pitch Decks", price: 199, license: "Original" as const, badge: null as null | "FREE" | "HOT" },
  { slug: "founders-financial-model", title: "Founder's Financial Model", category: "Spreadsheets", price: 99, license: "Original" as const, badge: null },
  { slug: "notion-startup-os", title: "Notion Startup OS", category: "Notion Systems", price: 49, license: "Original" as const, badge: "HOT" as const },
  { slug: "d2c-launch-kit", title: "D2C Launch Kit — Canva", category: "Canva Templates", price: 0, license: "Original" as const, badge: "FREE" as const },
  { slug: "n8n-lead-router", title: "n8n Lead Routing Workflow", category: "Automation", price: 199, license: "Original" as const, badge: null },
  { slug: "restaurant-business-plan", title: "Restaurant Business Plan", category: "Business Plans", price: 149, license: "Licensed" as const, badge: null },
  { slug: "hr-policy-pack", title: "HR Policy Pack (India)", category: "Legal Docs", price: 99, license: "PLR" as const, badge: null },
  { slug: "brand-guidelines-template", title: "Brand Guidelines Template", category: "Canva Templates", price: 0, license: "Original" as const, badge: "FREE" as const },
];

export const serviceCategoriesStrip = [
  "Launch & Compliance",
  "Legal & Documentation",
  "Branding & Design",
  "Website & Digital Presence",
  "Marketing & Growth",
  "Automation & CRM",
  "Content & Creative",
  "Printing & Packaging",
  "Interiors & Fit-outs",
];

export const featuredTools = [
  { slug: "notion", name: "Notion", category: "Productivity", pricing: "Freemium", best: "Docs & wikis" },
  { slug: "figma", name: "Figma", category: "Design", pricing: "Freemium", best: "Product design" },
  { slug: "razorpay", name: "Razorpay", category: "Finance", pricing: "Transaction", best: "Payments (India)" },
  { slug: "zoho-books", name: "Zoho Books", category: "Finance", pricing: "Paid", best: "GST accounting" },
  { slug: "n8n", name: "n8n", category: "Automation", pricing: "Freemium", best: "Workflow automation" },
  { slug: "canva", name: "Canva", category: "Design", pricing: "Freemium", best: "Fast marketing creatives" },
];

export const stats = [
  { label: "Members", value: "2,400+" },
  { label: "Ideas shared", value: "180+" },
  { label: "Connections made", value: "1,100+" },
  { label: "Partner venues", value: "24" },
  { label: "Resources downloaded", value: "9,600+" },
];

export const testimonials = [
  {
    quote: "I posted an idea on Friday. By Wednesday I'd met two potential co-founders at a partner café in Madhapur. That's the whole pitch.",
    name: "Priya Suresh",
    role: "Founder, D2C beauty",
    memberId: "TKH-TG-HYD-00088",
  },
  {
    quote: "The financial model template saved me a week. The follow-up service call sorted my GST filing without a back-and-forth.",
    name: "Vikram Iyer",
    role: "Operator, cloud kitchen",
    memberId: "TKH-KA-BLR-00201",
  },
  {
    quote: "As an angel, the curated ideas hub is genuinely useful. Everyone here is serious — the member ID keeps it that way.",
    name: "Anjali Reddy",
    role: "Angel investor",
    memberId: "TKH-TG-HYD-00019",
  },
];
