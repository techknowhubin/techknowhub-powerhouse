import {
  Briefcase,
  Building2,
  Gift,
  Layers,
  Megaphone,
  Palette,
  Printer,
  Rocket,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { services as existingServices, type Service } from "./services";

export type MarketplaceCategoryId =
  | "print-production"
  | "branding-design"
  | "websites-technology"
  | "digital-marketing"
  | "business-automation"
  | "corporate-gifting"
  | "startup-enablement"
  | "custom-solutions";

export type ConfigField = {
  id: string;
  label: string;
  options: string[];
  defaultValue: string;
};

export type MarketplaceCategory = {
  id: MarketplaceCategoryId;
  name: string;
  shortDesc: string;
  pricingNote: string;
  icon: LucideIcon;
  tint: string;
  configFields: ConfigField[];
};

export type SolutionOffering = {
  id: string;
  slug: string;
  categoryId: MarketplaceCategoryId;
  name: string;
  description: string;
  price: number | null; // null => "Custom pricing — Request a Quote"
  priceUnit?: string; // e.g. "project", "month", "day", "onwards", "unit"
  moq?: string;
  timeline?: string;
  provider?: "In-house Team" | "Verified Partner";
  inclusions: string[];
  separateCostNote?: string;
  faqs?: { q: string; a: string }[];
};

function findExisting(slug: string): Service | undefined {
  return existingServices.find((s) => s.slug === slug);
}

function fromExisting(
  slug: string,
  categoryId: MarketplaceCategoryId,
  overrides: Partial<SolutionOffering> = {},
): SolutionOffering {
  const s = findExisting(slug);
  if (!s) {
    return {
      id: slug,
      slug,
      categoryId,
      name: overrides.name ?? slug,
      description: overrides.description ?? "",
      price: null,
      inclusions: overrides.inclusions ?? [],
      ...overrides,
    };
  }
  const unitMap: Record<Service["priceUnit"], string> = {
    "one-time": "project",
    "/mo": "month",
    "/day": "day",
    onwards: "onwards",
  };
  return {
    id: s.slug,
    slug: s.slug,
    categoryId,
    name: s.name,
    description: s.summary,
    price: s.price,
    priceUnit: unitMap[s.priceUnit],
    timeline: s.timeline,
    provider: s.provider,
    inclusions: s.deliverables,
    ...overrides,
  };
}

export const marketplaceCategories: MarketplaceCategory[] = [
  {
    id: "print-production",
    name: "Print & Production",
    shortDesc: "Business cards, flyers, banners, packaging, standees, and custom print runs.",
    pricingNote: "Per piece, quantity, or sq.ft · MOQ & bulk tiers apply",
    icon: Printer,
    tint: "bg-pastel-peach",
    configFields: [
      { id: "size", label: "Size / Format", options: ["Standard", "A4 / A5", "Custom Dimension"], defaultValue: "Standard" },
      { id: "material", label: "Material / Paper", options: ["350 GSM Matte", "300 GSM Gloss", "Vinyl / Sunboard", "Kraft / Rigid Box"], defaultValue: "350 GSM Matte" },
      { id: "finish", label: "Finish", options: ["Matte Lamination", "Gloss Lamination", "Spot UV / Foil", "Uncoated"], defaultValue: "Matte Lamination" },
      { id: "quantity", label: "Quantity", options: ["100 units", "250 units", "500 units", "1,000+ units"], defaultValue: "250 units" },
    ],
  },
  {
    id: "branding-design",
    name: "Branding & Creative Design",
    shortDesc: "Logos, brand identity systems, pitch decks, social creatives, and motion graphics.",
    pricingNote: "Per project, deliverable, or monthly creative retainer",
    icon: Palette,
    tint: "bg-pastel-coral",
    configFields: [
      { id: "scope", label: "Deliverable Scope", options: ["Starter Package", "Full Identity System", "Monthly Retainer"], defaultValue: "Starter Package" },
      { id: "revisions", label: "Revision Preference", options: ["Standard (2 rounds)", "Extended (3+ rounds)"], defaultValue: "Standard (2 rounds)" },
      { id: "timeline", label: "Delivery Window", options: ["Standard (7–14 days)", "Fast-track"], defaultValue: "Standard (7–14 days)" },
    ],
  },
  {
    id: "websites-technology",
    name: "Websites & Technology",
    shortDesc: "Startup websites, landing pages, e-commerce, web apps, CRMs, and admin dashboards.",
    pricingNote: "Per project or package · Hosting & maintenance quoted separately",
    icon: Zap,
    tint: "bg-pastel-mint",
    configFields: [
      { id: "type", label: "Website / App Type", options: ["Landing Page", "Business Website (5–8 pages)", "E-commerce Store", "Custom Web App / CRM"], defaultValue: "Business Website (5–8 pages)" },
      { id: "pages", label: "Estimated Pages / Modules", options: ["1–3 sections", "5–8 pages", "10+ pages / Custom modules"], defaultValue: "5–8 pages" },
      { id: "integrations", label: "Key Integrations", options: ["Lead Form + Analytics", "Payments + Shipping", "CRM + WhatsApp API", "Custom APIs"], defaultValue: "Lead Form + Analytics" },
    ],
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing & Growth",
    shortDesc: "Social media, Instagram & LinkedIn, Meta & Google Ads, SEO, and lead generation.",
    pricingNote: "Monthly retainer or per campaign · Ad spend billed separately",
    icon: Megaphone,
    tint: "bg-pastel-yellow",
    configFields: [
      { id: "platforms", label: "Primary Platforms", options: ["Instagram + LinkedIn", "Meta + Google Ads", "SEO + Content", "Full-funnel Growth"], defaultValue: "Instagram + LinkedIn" },
      { id: "deliverables", label: "Monthly Cadence", options: ["Starter (12 posts + 4 reels)", "Growth Sprint (Weekly optimisation)", "Custom Campaign"], defaultValue: "Starter (12 posts + 4 reels)" },
      { id: "adBudget", label: "Monthly Ad Spend (Separate)", options: ["Organic only (₹0)", "₹15,000 – ₹35,000", "₹35,000 – ₹1,00,000", "₹1,00,000+"], defaultValue: "Organic only (₹0)" },
    ],
  },
  {
    id: "business-automation",
    name: "Business Automation & AI",
    shortDesc: "Workflow automation, WhatsApp API, CRM sync, AI chatbots, and custom reporting.",
    pricingNote: "Implementation fee · Recurring platform/API costs separate",
    icon: Workflow,
    tint: "bg-pastel-lavender",
    configFields: [
      { id: "workflows", label: "Workflow Count", options: ["1–2 core workflows", "3–5 workflows", "5+ enterprise workflows"], defaultValue: "1–2 core workflows" },
      { id: "integrations", label: "Stack / Channels", options: ["WhatsApp + Sheets/CRM", "Zoho / HubSpot CRM", "AI Chatbot + Knowledge Base", "Custom APIs & Webhooks"], defaultValue: "WhatsApp + Sheets/CRM" },
      { id: "complexity", label: "Complexity", options: ["Standard Setup", "Multi-step Logic + Alerts", "Custom AI Agent"], defaultValue: "Standard Setup" },
    ],
  },
  {
    id: "corporate-gifting",
    name: "Corporate Gifting & Merchandise",
    shortDesc: "Employee welcome kits, festive hampers, custom boxes, and branded merchandise.",
    pricingNote: "Per unit & bulk quantity tiers · MOQ applies",
    icon: Gift,
    tint: "bg-pastel-peach",
    configFields: [
      { id: "product", label: "Kit / Merchandise Type", options: ["Employee Welcome Kit", "Festive Gift Hamper", "Apparel (T-shirts / Hoodies)", "Drinkware & Desk (Mugs / Bottles / Notebooks)"], defaultValue: "Employee Welcome Kit" },
      { id: "quantity", label: "Order Quantity (MOQ 25)", options: ["25–50 units", "50–100 units", "100–250 units", "250+ units"], defaultValue: "50–100 units" },
      { id: "branding", label: "Branding & Packaging", options: ["Screen / UV Print + Standard Box", "Embroidery / Engraving + Custom Box", "Full Custom Sleeve & Insert"], defaultValue: "Screen / UV Print + Standard Box" },
    ],
  },
  {
    id: "startup-enablement",
    name: "Startup & Business Enablement",
    shortDesc: "Incorporation, DPIIT, legal docs, GTM strategy, pitch decks, and founder support.",
    pricingNote: "Per service, session, or milestone package",
    icon: Rocket,
    tint: "bg-pastel-mint",
    configFields: [
      { id: "stage", label: "Business Stage", options: ["Idea / Pre-incorporation", "Early-stage Startup", "Growing MSME / SMB"], defaultValue: "Early-stage Startup" },
      { id: "engagement", label: "Engagement Format", options: ["Single Service Package", "Compliance + Legal Bundle", "Monthly Advisory Retainer"], defaultValue: "Single Service Package" },
      { id: "timeline", label: "Target Timeline", options: ["Immediate (1–2 weeks)", "This month", "Flexible"], defaultValue: "Immediate (1–2 weeks)" },
    ],
  },
  {
    id: "custom-solutions",
    name: "Custom Business Solutions",
    shortDesc: "Multi-service bundles: startup launch packs, web + brand + growth, and enterprise.",
    pricingNote: "Scope-based custom quotation",
    icon: Layers,
    tint: "bg-pastel-lavender",
    configFields: [
      { id: "bundle", label: "Solution Combination", options: ["Complete Startup Launch Pack", "Website + Branding + Marketing", "Corporate Branding + Merchandise", "Tech + Automation Integration", "Custom Enterprise Scope"], defaultValue: "Complete Startup Launch Pack" },
      { id: "timeline", label: "Rollout Window", options: ["2–4 weeks", "1–2 months", "Phased Quarterly"], defaultValue: "2–4 weeks" },
    ],
  },
];

export const solutionOfferings: SolutionOffering[] = [
  // 1. PRINT & PRODUCTION
  fromExisting("business-stationery-kit", "print-production", {
    moq: "Minimum order: 100 cards / 100 letterheads",
  }),
  fromExisting("packaging-print-run", "print-production", {
    moq: "Minimum order: 250 units",
  }),
  fromExisting("event-expo-collateral", "print-production", {
    moq: "Minimum order: 1 booth kit (500 flyers)",
  }),
  {
    id: "flyers-brochures-print",
    slug: "flyers-brochures-print",
    categoryId: "print-production",
    name: "Flyers, Brochures & Posters",
    description: "High-resolution marketing flyers, tri-fold brochures, and A3/A2 posters with matte or gloss finish.",
    price: null,
    moq: "Minimum order: 100 pieces",
    timeline: "3–5 days",
    provider: "Verified Partner",
    inclusions: ["170–300 GSM paper options", "Single or double-sided print", "Matte/gloss lamination", "Doorstep delivery"],
  },
  {
    id: "flex-sunboard-standees",
    slug: "flex-sunboard-standees",
    categoryId: "print-production",
    name: "Flex, Sunboard & Roll-up Standees",
    description: "Retail signage, sunpack boards, vinyl stickers, and portable roll-up standees for events & stores.",
    price: null,
    moq: "Minimum order: 1 standee / 50 sq.ft",
    timeline: "3–5 days",
    provider: "Verified Partner",
    inclusions: ["Weather-resistant eco-solvent print", "3mm/5mm sunboard mounting", "Aluminium roll-up stand", "Installation guidance"],
  },

  // 2. BRANDING & CREATIVE DESIGN
  fromExisting("logo-brand-kit", "branding-design"),
  fromExisting("brand-identity-system", "branding-design"),
  fromExisting("packaging-design", "branding-design"),
  fromExisting("reels-video-pack", "branding-design"),
  {
    id: "company-profile-collateral",
    slug: "company-profile-collateral",
    categoryId: "branding-design",
    name: "Company Profile & Marketing Collateral",
    description: "Sales-ready company profile PDF, social media templates, and branded brochure design.",
    price: null,
    timeline: "7–10 days",
    provider: "In-house Team",
    inclusions: ["10–16 page designed profile", "Editable Figma/Canva source", "2 revision rounds", "Print & digital exports"],
  },

  // 3. WEBSITES & TECHNOLOGY
  fromExisting("landing-page-7-days", "websites-technology", {
    separateCostNote: "Domain & hosting billed separately at actuals.",
  }),
  fromExisting("business-website", "websites-technology", {
    separateCostNote: "Domain, hosting & ongoing maintenance billed separately.",
  }),
  fromExisting("ecommerce-store-setup", "websites-technology", {
    separateCostNote: "Payment gateway & platform/hosting fees billed separately.",
  }),
  {
    id: "custom-webapp-crm-dashboard",
    slug: "custom-webapp-crm-dashboard",
    categoryId: "websites-technology",
    name: "Web Apps, Booking Systems & Admin Dashboards",
    description: "Custom web applications, marketplace portals, booking flows, and internal operations dashboards.",
    price: null,
    timeline: "4–8 weeks",
    provider: "In-house Team",
    inclusions: ["Architecture & UI/UX design", "Role-based auth & database", "API & payment integrations", "Deployment & documentation"],
    separateCostNote: "Cloud hosting & third-party API subscriptions billed separately.",
  },

  // 4. DIGITAL MARKETING & GROWTH
  fromExisting("social-media-starter", "digital-marketing", {
    separateCostNote: "Paid boost/ad spend is separate from the monthly management fee.",
  }),
  fromExisting("performance-marketing-sprint", "digital-marketing", {
    separateCostNote: "Meta & Google Ads media spend is billed directly to your ad account, separate from management fee.",
  }),
  fromExisting("seo-foundations", "digital-marketing"),
  {
    id: "email-leadgen-campaigns",
    slug: "email-leadgen-campaigns",
    categoryId: "digital-marketing",
    name: "Lead Generation & Email Marketing",
    description: "B2B/B2C lead funnels, automated email sequences, and campaign landing copy.",
    price: null,
    timeline: "2–3 weeks",
    provider: "Verified Partner",
    inclusions: ["Audience & funnel mapping", "Email sequence copy & templates", "Lead magnet integration", "Conversion tracking"],
    separateCostNote: "ESP tool subscription & ad spend billed separately.",
  },

  // 5. BUSINESS AUTOMATION & AI
  fromExisting("whatsapp-automation", "business-automation", {
    separateCostNote: "WhatsApp Business API & n8n hosting costs are separate from implementation.",
  }),
  fromExisting("crm-setup-migration", "business-automation", {
    separateCostNote: "CRM SaaS seat licenses billed separately by provider.",
  }),
  fromExisting("custom-workflow-automation", "business-automation", {
    separateCostNote: "Recurring automation platform & API usage costs billed separately.",
  }),
  {
    id: "ai-chatbots-reporting",
    slug: "ai-chatbots-reporting",
    categoryId: "business-automation",
    name: "Custom AI Agents & Automated Reporting",
    description: "AI customer support assistants trained on your docs plus automated MIS & KPI dashboards.",
    price: null,
    timeline: "2–4 weeks",
    provider: "In-house Team",
    inclusions: ["Knowledge-base ingestion", "Guardrails & human handoff", "Scheduled MIS/Slack/WhatsApp reports", "30-day tuning support"],
    separateCostNote: "LLM token usage & cloud hosting billed separately at actuals.",
  },

  // 6. CORPORATE GIFTING & MERCHANDISE
  {
    id: "employee-welcome-kits",
    slug: "employee-welcome-kits",
    categoryId: "corporate-gifting",
    name: "Employee Welcome & Onboarding Kits",
    description: "Curated onboarding boxes with branded notebook, bottle, pen, and custom apparel.",
    price: null,
    moq: "Minimum order: 25 kits",
    timeline: "10–14 days",
    provider: "Verified Partner",
    inclusions: ["Custom-branded outer box", "Logo printing/embroidery", "Welcome card insert", "Pan-India individual or office dispatch"],
  },
  {
    id: "festive-corporate-hampers",
    slug: "festive-corporate-hampers",
    categoryId: "corporate-gifting",
    name: "Festive & Client Gift Hampers",
    description: "Customised corporate hampers for Diwali, client milestones, and partner appreciation.",
    price: null,
    moq: "Minimum order: 25 hampers",
    timeline: "10–14 days",
    provider: "Verified Partner",
    inclusions: ["Curated gourmet & utility items", "Custom sleeve & ribbon branding", "Pre-dispatch sample approval", "Multi-address shipping option"],
  },
  {
    id: "branded-merchandise-apparel",
    slug: "branded-merchandise-apparel",
    categoryId: "corporate-gifting",
    name: "Branded T-Shirts, Mugs, Bottles & Totes",
    description: "Bulk custom merchandise for teams, events, and campus/community campaigns.",
    price: null,
    moq: "Minimum order: 30 units per item",
    timeline: "7–12 days",
    provider: "Verified Partner",
    inclusions: ["Screen print, DTF, or embroidery", "Size-assorted apparel runs", "Quality check before dispatch", "Bulk tier pricing"],
  },

  // 7. STARTUP & BUSINESS ENABLEMENT
  fromExisting("company-registration", "startup-enablement"),
  fromExisting("gst-registration-setup", "startup-enablement"),
  fromExisting("startup-india-dpiit", "startup-enablement"),
  fromExisting("founders-agreement", "startup-enablement"),
  fromExisting("trademark-filing", "startup-enablement"),
  fromExisting("pitch-deck-design", "startup-enablement"),
  {
    id: "gtm-founder-enablement",
    slug: "gtm-founder-enablement",
    categoryId: "startup-enablement",
    name: "GTM Strategy & Startup Launch Enablement",
    description: "Go-to-market planning, marketing system setup, business processes, and ecosystem access.",
    price: null,
    timeline: "2–4 weeks",
    provider: "In-house Team",
    inclusions: ["ICP & positioning workshop", "90-day GTM & channel roadmap", "Sales & CRM process blueprint", "Founder ecosystem introductions"],
  },

  // 8. CUSTOM BUSINESS SOLUTIONS
  {
    id: "complete-startup-launch-bundle",
    slug: "complete-startup-launch-bundle",
    categoryId: "custom-solutions",
    name: "Complete Startup Launch Bundle",
    description: "Incorporation, brand identity, 7-day landing page, and pitch deck scoped under one roof.",
    price: null,
    timeline: "3–4 weeks",
    provider: "In-house Team",
    inclusions: ["Company/GST registration", "Logo + Brand Kit", "Landing page + lead capture", "Investor pitch deck"],
  },
  {
    id: "web-brand-marketing-bundle",
    slug: "web-brand-marketing-bundle",
    categoryId: "custom-solutions",
    name: "Website + Branding + Growth System",
    description: "End-to-end digital presence with brand identity, website build, and 90-day growth setup.",
    price: null,
    timeline: "4–6 weeks",
    provider: "In-house Team",
    inclusions: ["Full brand identity", "5–8 page website + SEO", "Social & ad funnel setup", "Single project manager"],
  },
  {
    id: "tech-automation-enterprise",
    slug: "tech-automation-enterprise",
    categoryId: "custom-solutions",
    name: "Tech + Automation & Enterprise Scope",
    description: "Bespoke web application, CRM, WhatsApp/AI automation, and custom operational workflows.",
    price: null,
    timeline: "Custom milestone plan",
    provider: "In-house Team",
    inclusions: ["Discovery & architecture audit", "Custom web/CRM build", "n8n & AI integrations", "Dedicated SLA & handover"],
  },
];

export const categoryIconsByName: Record<string, LucideIcon> = {
  "print-production": Printer,
  "branding-design": Palette,
  "websites-technology": Zap,
  "digital-marketing": Megaphone,
  "business-automation": Workflow,
  "corporate-gifting": Gift,
  "startup-enablement": Rocket,
  "custom-solutions": Layers,
  fallback: Briefcase,
  office: Building2,
};
