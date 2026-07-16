export type ResourceCategory =
  | "Pitch Decks"
  | "Spreadsheets"
  | "Notion Systems"
  | "Canva Templates"
  | "Automation"
  | "Business Plans"
  | "Legal Docs";

export type License = "Original" | "Licensed" | "PLR";

export type Resource = {
  slug: string;
  title: string;
  category: ResourceCategory;
  price: number;
  license: License;
  badge?: "FREE" | "HOT" | "NEW" | null;
  summary: string;
  formats: string[];
  updated: string;
  downloads: number;
  rating: number;
  includes: string[];
};

export const resourceCategories: (ResourceCategory | "All")[] = [
  "All",
  "Pitch Decks",
  "Spreadsheets",
  "Notion Systems",
  "Canva Templates",
  "Automation",
  "Business Plans",
  "Legal Docs",
];

export const licenses: (License | "All")[] = ["All", "Original", "Licensed", "PLR"];

export const priceBuckets = ["All", "Free", "Under ₹99", "₹99–₹499", "₹500+"] as const;

export const resources: Resource[] = [
  { slug: "startup-pitch-deck-pro", title: "Startup Pitch Deck — Pro (Series-A)", category: "Pitch Decks", price: 199, license: "Original", badge: null, summary: "18-slide, investor-tested pitch deck with narrative flow, financials and appendix.", formats: ["PPTX", "Keynote", "Figma"], updated: "Jul 2026", downloads: 1240, rating: 4.8, includes: ["18 designed slides", "Editable financials", "Speaker notes", "Icon library"] },
  { slug: "founders-financial-model", title: "Founder's Financial Model", category: "Spreadsheets", price: 99, license: "Original", badge: null, summary: "5-year P&L, CAC/LTV, cohort retention and cap table in one spreadsheet.", formats: ["Google Sheets", "Excel"], updated: "Jun 2026", downloads: 890, rating: 4.7, includes: ["3-statement model", "Scenario planner", "Cap table", "Video walkthrough"] },
  { slug: "notion-startup-os", title: "Notion Startup OS", category: "Notion Systems", price: 49, license: "Original", badge: "HOT", summary: "Wiki, OKRs, sprints, hiring pipeline and investor CRM in one Notion workspace.", formats: ["Notion"], updated: "Jul 2026", downloads: 2100, rating: 4.9, includes: ["12 linked databases", "Weekly review template", "Async standup", "Onboarding wiki"] },
  { slug: "d2c-launch-kit", title: "D2C Launch Kit — Canva", category: "Canva Templates", price: 0, license: "Original", badge: "FREE", summary: "40 social + ad templates for a D2C launch — Instagram, WhatsApp, Meta ads.", formats: ["Canva"], updated: "Jul 2026", downloads: 3400, rating: 4.6, includes: ["40 templates", "Brand guidelines", "Reels covers", "Launch calendar"] },
  { slug: "n8n-lead-router", title: "n8n Lead Routing Workflow", category: "Automation", price: 199, license: "Original", badge: null, summary: "Capture leads from forms → enrich → score → route to sales in Slack + CRM.", formats: ["n8n JSON"], updated: "May 2026", downloads: 340, rating: 4.5, includes: ["Ready workflow", "5 integrations", "Setup video", "30-day support"] },
  { slug: "restaurant-business-plan", title: "Restaurant Business Plan", category: "Business Plans", price: 149, license: "Licensed", badge: null, summary: "60-page India-ready restaurant plan with unit economics, licenses and marketing plan.", formats: ["DOCX", "PDF"], updated: "Apr 2026", downloads: 560, rating: 4.4, includes: ["60-page plan", "License checklist", "P&L model", "Editable brand kit"] },
  { slug: "hr-policy-pack", title: "HR Policy Pack (India)", category: "Legal Docs", price: 99, license: "PLR", badge: null, summary: "12 policies — leave, POSH, code of conduct — reviewed by an employment lawyer.", formats: ["DOCX"], updated: "Feb 2026", downloads: 780, rating: 4.6, includes: ["12 policies", "Editable DOCX", "POSH addendum", "Update log"] },
  { slug: "brand-guidelines-template", title: "Brand Guidelines Template", category: "Canva Templates", price: 0, license: "Original", badge: "FREE", summary: "24-page brand book covering logo, colour, type, tone and social usage.", formats: ["Canva", "Figma"], updated: "Jun 2026", downloads: 2050, rating: 4.7, includes: ["24 pages", "Colour tokens", "Type scale", "Usage do/don't"] },
  { slug: "cap-table-simulator", title: "Cap Table & Dilution Simulator", category: "Spreadsheets", price: 49, license: "Original", badge: "NEW", summary: "Model rounds, ESOP pools and secondary sales with one clean dashboard.", formats: ["Google Sheets"], updated: "Jul 2026", downloads: 210, rating: 4.8, includes: ["Round modeller", "ESOP planner", "Exit waterfall", "Founder dilution chart"] },
  { slug: "cold-email-outbound", title: "Cold Email Outbound Playbook", category: "Notion Systems", price: 99, license: "Original", badge: null, summary: "ICPs, sequences, deliverability checklist and 20 subject-line templates.", formats: ["Notion", "PDF"], updated: "May 2026", downloads: 640, rating: 4.5, includes: ["ICP worksheet", "5 sequences", "Deliverability checklist", "20 subject lines"] },
  { slug: "gst-invoicing-pack", title: "GST Invoicing Pack (India)", category: "Legal Docs", price: 79, license: "Original", badge: null, summary: "GST-compliant invoice, credit note, PO and payment reminder templates.", formats: ["DOCX", "Sheets"], updated: "Mar 2026", downloads: 920, rating: 4.6, includes: ["6 templates", "GST cheat-sheet", "Reminder cadence", "State-wise HSN"] },
  { slug: "seed-deck-fintech", title: "Seed Deck for Fintech", category: "Pitch Decks", price: 249, license: "Original", badge: null, summary: "Fintech-specific narrative — RBI framing, unit economics and compliance slides.", formats: ["PPTX", "Figma"], updated: "Jun 2026", downloads: 190, rating: 4.7, includes: ["20 slides", "RBI framing", "Unit economics", "Data-room checklist"] },
];
