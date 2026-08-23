export type ToolCategory =
  | "Design & Creative"
  | "Marketing & Social"
  | "Sales & CRM"
  | "Finance & Accounting"
  | "Legal & Compliance"
  | "Productivity & Docs"
  | "Development & No-code"
  | "HR & Hiring"
  | "Operations & Logistics"
  | "AI Tools";

export type PricingModel = "Free" | "Freemium" | "Paid" | "Transaction-based" | "Open Source";

export type Tool = {
  slug: string;
  name: string;
  category: ToolCategory;
  pricing: PricingModel;
  pricingDetail: string;
  tagline: string;
  bestFor: string[];
  features: string[];
  rating: number;
  users: string;
  url: string;
  affiliate?: boolean;
};

export const toolCategories: (ToolCategory | "All")[] = [
  "All",
  "Design & Creative",
  "Marketing & Social",
  "Sales & CRM",
  "Finance & Accounting",
  "Legal & Compliance",
  "Productivity & Docs",
  "Development & No-code",
  "HR & Hiring",
  "Operations & Logistics",
  "AI Tools",
];

export const pricingModels: (PricingModel | "All")[] = [
  "All",
  "Free",
  "Freemium",
  "Paid",
  "Transaction-based",
  "Open Source",
];

export const bestForOptions = [
  "All",
  "Solo founders",
  "Small teams",
  "Growing startups",
  "Agencies",
  "D2C brands",
] as const;

export const tools: Tool[] = [
  // Design & Creative
  { slug: "canva", name: "Canva", category: "Design & Creative", pricing: "Freemium", pricingDetail: "Free · Pro from ₹499/mo", tagline: "Design posts, decks and ads without a designer.", bestFor: ["Solo founders", "Small teams", "D2C brands"], features: ["Drag-and-drop editor", "Brand kit & templates", "One-click resize", "Background remover"], rating: 4.7, users: "170M+ users", url: "https://www.canva.com", affiliate: true },
  { slug: "figma", name: "Figma", category: "Design & Creative", pricing: "Freemium", pricingDetail: "Free · Pro from $12/editor/mo", tagline: "Product design and prototyping in the browser.", bestFor: ["Growing startups", "Agencies"], features: ["Real-time collaboration", "Prototyping", "Design systems", "Dev mode handoff"], rating: 4.8, users: "4M+ designers", url: "https://www.figma.com" },
  { slug: "adobe-express", name: "Adobe Express", category: "Design & Creative", pricing: "Freemium", pricingDetail: "Free · Premium from ₹799/mo", tagline: "Quick social creatives with Adobe stock built in.", bestFor: ["Solo founders", "D2C brands"], features: ["Template library", "Adobe Stock access", "Quick video edits", "Brand consistency tools"], rating: 4.4, users: "50M+ users", url: "https://www.adobe.com/express" },

  // Marketing & Social
  { slug: "buffer", name: "Buffer", category: "Marketing & Social", pricing: "Freemium", pricingDetail: "Free · Essentials from $6/mo per channel", tagline: "Schedule and analyse posts across every channel.", bestFor: ["Small teams", "Agencies"], features: ["Multi-channel scheduling", "Analytics dashboard", "AI caption assistant", "Link-in-bio page"], rating: 4.5, users: "140k+ businesses", url: "https://buffer.com", affiliate: true },
  { slug: "zoho-social", name: "Zoho Social", category: "Marketing & Social", pricing: "Paid", pricingDetail: "From ₹1,250/mo", tagline: "Social media management built for Indian SMBs.", bestFor: ["Small teams", "Agencies"], features: ["Publishing calendar", "Monitoring streams", "Lead gen from social", "Client reports"], rating: 4.4, users: "50k+ brands", url: "https://www.zoho.com/social" },
  { slug: "meta-business-suite", name: "Meta Business Suite", category: "Marketing & Social", pricing: "Free", pricingDetail: "Free", tagline: "Manage Instagram, Facebook and WhatsApp in one inbox.", bestFor: ["Solo founders", "D2C brands"], features: ["Unified inbox", "Post scheduling", "Basic insights", "Ad account access"], rating: 4.2, users: "200M+ businesses", url: "https://business.facebook.com" },

  // Sales & CRM
  { slug: "hubspot-crm", name: "HubSpot CRM", category: "Sales & CRM", pricing: "Freemium", pricingDetail: "Free · Starter from ₹1,580/mo", tagline: "A free CRM that scales into a full sales hub.", bestFor: ["Growing startups", "Small teams"], features: ["Contact & deal pipelines", "Email tracking", "Meeting scheduler", "Reporting dashboards"], rating: 4.6, users: "200k+ companies", url: "https://www.hubspot.com", affiliate: true },
  { slug: "zoho-crm", name: "Zoho CRM", category: "Sales & CRM", pricing: "Paid", pricingDetail: "From ₹1,000/user/mo", tagline: "India-friendly CRM with deep customisation.", bestFor: ["Small teams", "Growing startups"], features: ["Workflow automation", "Zia AI assistant", "Telephony integration", "GST-ready invoicing"], rating: 4.4, users: "250k+ businesses", url: "https://www.zoho.com/crm" },
  { slug: "freshsales", name: "Freshsales", category: "Sales & CRM", pricing: "Freemium", pricingDetail: "Free · Growth from ₹999/user/mo", tagline: "CRM with built-in phone, email and AI lead scoring.", bestFor: ["Small teams"], features: ["Built-in phone & email", "Freddy AI scoring", "Visual pipelines", "WhatsApp integration"], rating: 4.5, users: "60k+ businesses", url: "https://www.freshworks.com/crm" },

  // Finance & Accounting
  { slug: "zoho-books", name: "Zoho Books", category: "Finance & Accounting", pricing: "Paid", pricingDetail: "From ₹899/mo · 14-day trial", tagline: "GST-compliant accounting for Indian businesses.", bestFor: ["Small teams", "Growing startups"], features: ["GST invoicing & returns", "Bank reconciliation", "Expense tracking", "Client portal"], rating: 4.6, users: "100k+ businesses", url: "https://www.zoho.com/books" },
  { slug: "razorpay", name: "Razorpay", category: "Finance & Accounting", pricing: "Transaction-based", pricingDetail: "2% per transaction · no setup fee", tagline: "Payments, subscriptions and payouts built for India.", bestFor: ["D2C brands", "Growing startups", "Solo founders"], features: ["100+ payment modes", "Subscriptions & UPI autopay", "Instant settlements", "Payment pages & links"], rating: 4.7, users: "8M+ businesses", url: "https://razorpay.com" },
  { slug: "tally-prime", name: "TallyPrime", category: "Finance & Accounting", pricing: "Paid", pricingDetail: "₹18,000 one-time (single user)", tagline: "The desktop accounting standard for Indian SMEs.", bestFor: ["Small teams"], features: ["Complete bookkeeping", "GST & TDS compliance", "Inventory management", "CA-friendly reports"], rating: 4.3, users: "2M+ businesses", url: "https://tallysolutions.com" },

  // Legal & Compliance
  { slug: "vakilsearch", name: "Vakilsearch", category: "Legal & Compliance", pricing: "Paid", pricingDetail: "Services from ₹1,999", tagline: "Company registration, trademarks and filings online.", bestFor: ["Solo founders", "Growing startups"], features: ["Company incorporation", "Trademark filing", "Annual compliance", "Legal document library"], rating: 4.2, users: "500k+ businesses", url: "https://vakilsearch.com" },
  { slug: "cleartax", name: "ClearTax", category: "Legal & Compliance", pricing: "Freemium", pricingDetail: "Free ITR · GST suite from ₹10,000/yr", tagline: "GST filing, ITR and compliance in one dashboard.", bestFor: ["Small teams", "Growing startups"], features: ["GST return filing", "E-invoicing", "ITR filing", "TDS compliance"], rating: 4.4, users: "6M+ users", url: "https://cleartax.in" },
  { slug: "indiafilings", name: "IndiaFilings", category: "Legal & Compliance", pricing: "Paid", pricingDetail: "Services from ₹2,499", tagline: "End-to-end business registration and compliance.", bestFor: ["Solo founders"], features: ["Business registration", "Licenses & permits", "Accounting add-ons", "Compliance calendar"], rating: 4.1, users: "1M+ businesses", url: "https://www.indiafilings.com" },

  // Productivity & Docs
  { slug: "notion", name: "Notion", category: "Productivity & Docs", pricing: "Freemium", pricingDetail: "Free · Plus from ₹800/user/mo", tagline: "Docs, wikis and projects in one workspace.", bestFor: ["Solo founders", "Small teams", "Growing startups"], features: ["Linked databases", "Team wiki", "Project tracking", "Notion AI"], rating: 4.8, users: "100M+ users", url: "https://www.notion.so", affiliate: true },
  { slug: "google-workspace", name: "Google Workspace", category: "Productivity & Docs", pricing: "Paid", pricingDetail: "From ₹136/user/mo", tagline: "Business email, Drive and Meet for your whole team.", bestFor: ["Small teams", "Growing startups"], features: ["Custom-domain email", "Shared drives", "Meet & Calendar", "Admin controls"], rating: 4.6, users: "3B+ users", url: "https://workspace.google.com" },
  { slug: "slack", name: "Slack", category: "Productivity & Docs", pricing: "Freemium", pricingDetail: "Free · Pro from ₹655/user/mo", tagline: "Channel-based messaging and huddles for fast teams.", bestFor: ["Growing startups"], features: ["Channels & threads", "Huddles", "2,600+ integrations", "Workflow builder"], rating: 4.5, users: "40M+ users", url: "https://slack.com" },

  // Development & No-code
  { slug: "n8n", name: "n8n", category: "Development & No-code", pricing: "Open Source", pricingDetail: "Free self-hosted · Cloud from €20/mo", tagline: "Self-hostable workflow automation with 400+ nodes.", bestFor: ["Growing startups", "Agencies"], features: ["400+ integrations", "Self-host option", "Code when you need it", "AI agent workflows"], rating: 4.8, users: "200k+ builders", url: "https://n8n.io" },
  { slug: "webflow", name: "Webflow", category: "Development & No-code", pricing: "Paid", pricingDetail: "From $14/mo", tagline: "Design and publish production websites visually.", bestFor: ["Agencies", "Solo founders"], features: ["Visual CMS", "Responsive design", "Hosting included", "Animations without code"], rating: 4.5, users: "3.5M+ designers", url: "https://webflow.com" },
  { slug: "glide", name: "Glide", category: "Development & No-code", pricing: "Freemium", pricingDetail: "Free · Maker from ₹4,200/mo", tagline: "Turn spreadsheets into working apps in minutes.", bestFor: ["Solo founders", "Small teams"], features: ["Sheet-to-app builder", "Mobile-ready output", "User auth & roles", "Integrations & actions"], rating: 4.4, users: "500k+ makers", url: "https://www.glideapps.com" },

  // HR & Hiring
  { slug: "keka", name: "Keka", category: "HR & Hiring", pricing: "Paid", pricingDetail: "From ₹6,999/mo (up to 50 employees)", tagline: "Payroll and HRMS made for Indian companies.", bestFor: ["Growing startups", "Small teams"], features: ["Payroll & compliance", "Attendance tracking", "Performance reviews", "Hiring pipeline"], rating: 4.5, users: "10k+ companies", url: "https://www.keka.com" },
  { slug: "wellfound", name: "Wellfound", category: "HR & Hiring", pricing: "Free", pricingDetail: "Free · Recruiter tiers paid", tagline: "Hire startup-ready talent and get discovered.", bestFor: ["Growing startups", "Solo founders"], features: ["Startup talent pool", "Direct candidate chat", "Salary transparency", "Founder-led hiring"], rating: 4.3, users: "10M+ candidates", url: "https://wellfound.com" },
  { slug: "zoho-people", name: "Zoho People", category: "HR & Hiring", pricing: "Paid", pricingDetail: "From ₹42/employee/mo", tagline: "Affordable HR for attendance, leave and performance.", bestFor: ["Small teams"], features: ["Leave & attendance", "Employee database", "Shift scheduling", "Performance appraisals"], rating: 4.3, users: "30k+ companies", url: "https://www.zoho.com/people" },

  // Operations & Logistics
  { slug: "shiprocket", name: "Shiprocket", category: "Operations & Logistics", pricing: "Transaction-based", pricingDetail: "Rates from ₹27 / 500g", tagline: "D2C shipping across 24,000+ Indian pin codes.", bestFor: ["D2C brands"], features: ["17+ courier partners", "COD & returns", "Branded tracking pages", "NDR management"], rating: 4.4, users: "250k+ sellers", url: "https://www.shiprocket.in", affiliate: true },
  { slug: "whatsapp-business", name: "WhatsApp Business", category: "Operations & Logistics", pricing: "Free", pricingDetail: "Free · API via partners", tagline: "Catalogues, quick replies and labels for customer chats.", bestFor: ["Solo founders", "D2C brands"], features: ["Product catalogue", "Quick replies & labels", "Away messages", "Click-to-chat links"], rating: 4.5, users: "50M+ businesses", url: "https://business.whatsapp.com" },
  { slug: "google-business-profile", name: "Google Business Profile", category: "Operations & Logistics", pricing: "Free", pricingDetail: "Free", tagline: "Get discovered on Search and Maps in your locality.", bestFor: ["Solo founders", "D2C brands"], features: ["Maps & Search listing", "Reviews management", "Posts & offers", "Call & direction insights"], rating: 4.6, users: "200M+ listings", url: "https://business.google.com" },

  // AI Tools
  { slug: "chatgpt", name: "ChatGPT", category: "AI Tools", pricing: "Freemium", pricingDetail: "Free · Plus ₹1,999/mo", tagline: "Draft, analyse and brainstorm with frontier models.", bestFor: ["Solo founders", "Small teams", "Agencies"], features: ["Writing & analysis", "File & image uploads", "Custom GPTs", "Deep research"], rating: 4.7, users: "800M+ users", url: "https://chatgpt.com" },
  { slug: "claude", name: "Claude", category: "AI Tools", pricing: "Freemium", pricingDetail: "Free · Pro ₹1,700/mo", tagline: "Long-document analysis and careful writing help.", bestFor: ["Growing startups", "Agencies"], features: ["200k-token context", "Artifacts workspace", "Projects & knowledge", "Code assistance"], rating: 4.7, users: "100M+ users", url: "https://claude.ai" },
  { slug: "midjourney", name: "Midjourney", category: "AI Tools", pricing: "Paid", pricingDetail: "From $10/mo", tagline: "Studio-grade AI visuals for campaigns and packaging.", bestFor: ["Agencies", "D2C brands"], features: ["Photorealistic renders", "Style references", "Product mockups", "Commercial licence"], rating: 4.6, users: "20M+ users", url: "https://www.midjourney.com" },
];
