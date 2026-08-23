export type ServiceCategory =
  | "Launch & Compliance"
  | "Legal & Documentation"
  | "Branding & Design"
  | "Website & Digital Presence"
  | "Marketing & Growth"
  | "Automation & CRM"
  | "Content & Creative"
  | "Printing & Packaging"
  | "Interiors & Fit-outs";

export type ServiceTier = "Starter" | "Growth" | "Pro";
export type ProviderType = "In-house Team" | "Verified Partner";

export type Service = {
  slug: string;
  name: string;
  category: ServiceCategory;
  provider: ProviderType;
  tier: ServiceTier;
  price: number;
  priceUnit: "one-time" | "/mo" | "/day" | "onwards";
  summary: string;
  deliverables: string[];
  timeline: string;
  popular?: boolean;
};

export const serviceCategories: (ServiceCategory | "All")[] = [
  "All",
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

export const serviceProviders: (ProviderType | "All")[] = ["All", "In-house Team", "Verified Partner"];
export const serviceTiers: (ServiceTier | "All")[] = ["All", "Starter", "Growth", "Pro"];

export const services: Service[] = [
  // Launch & Compliance
  { slug: "company-registration", name: "Company & LLP Registration", category: "Launch & Compliance", provider: "Verified Partner", tier: "Starter", price: 9999, priceUnit: "one-time", timeline: "7–10 days", summary: "Private Limited or LLP registration with DIN, PAN, TAN and bank-account support.", deliverables: ["Name reservation & incorporation", "DIN, PAN & TAN", "MOA / AOA drafting", "Bank account introduction", "Year-1 compliance calendar"] },
  { slug: "gst-registration-setup", name: "GST Registration & Setup", category: "Launch & Compliance", provider: "Verified Partner", tier: "Starter", price: 4999, priceUnit: "one-time", timeline: "3–5 days", summary: "GSTIN registration plus invoice formats and a first-return walkthrough.", deliverables: ["GSTIN application & follow-up", "Invoice template with HSN mapping", "First GSTR filing walkthrough", "Composition vs regular advisory"] },
  { slug: "startup-india-dpiit", name: "Startup India (DPIIT) Recognition", category: "Launch & Compliance", provider: "Verified Partner", tier: "Growth", price: 14999, priceUnit: "one-time", timeline: "2–3 weeks", summary: "DPIIT recognition application with pitch-note support and tax-exemption guidance.", deliverables: ["Eligibility audit", "Application drafting & filing", "Pitch note polish", "80-IAC exemption guidance"] },

  // Legal & Documentation
  { slug: "founders-agreement", name: "Founders' Agreement Drafting", category: "Legal & Documentation", provider: "In-house Team", tier: "Starter", price: 11999, priceUnit: "one-time", timeline: "5–7 days", summary: "Vesting, roles, IP assignment and exit clauses — lawyer-reviewed.", deliverables: ["90-min discovery call", "Draft with vesting schedule", "IP assignment clauses", "One revision round", "Lawyer review sign-off"] },
  { slug: "trademark-filing", name: "Trademark Filing (1 class)", category: "Legal & Documentation", provider: "Verified Partner", tier: "Starter", price: 6999, priceUnit: "one-time", timeline: "2–4 days to file", summary: "Search, application and follow-up for your brand name or logo in one class.", deliverables: ["Public search report", "TM-A application filing", "Objection-response guidance", "Status tracking for 12 months"] },
  { slug: "legal-retainer", name: "Monthly Legal Retainer", category: "Legal & Documentation", provider: "Verified Partner", tier: "Pro", price: 9999, priceUnit: "/mo", timeline: "Ongoing", summary: "On-call legal help — contracts, notices and HR docs, up to 10 hours a month.", deliverables: ["Up to 10 lawyer-hours / month", "Contract review & drafting", "Legal notices", "Priority 24h turnaround"] },

  // Branding & Design
  { slug: "logo-brand-kit", name: "Logo + Brand Kit", category: "Branding & Design", provider: "In-house Team", tier: "Starter", price: 14999, priceUnit: "one-time", timeline: "10–14 days", popular: true, summary: "Logo, colour system, typography and a 20-page mini brand book.", deliverables: ["3 logo concepts", "Colour & type system", "Social avatar + cover pack", "20-page brand book", "Source files (AI, Figma, SVG)"] },
  { slug: "brand-identity-system", name: "Full Brand Identity System", category: "Branding & Design", provider: "In-house Team", tier: "Growth", price: 49999, priceUnit: "one-time", timeline: "4–6 weeks", summary: "Strategy workshop to full identity — naming, voice, design system and launch assets.", deliverables: ["Brand strategy workshop", "Naming & messaging", "Complete visual identity", "Design system in Figma", "Launch asset pack"] },
  { slug: "packaging-design", name: "Product Packaging Design", category: "Branding & Design", provider: "Verified Partner", tier: "Growth", price: 24999, priceUnit: "one-time", timeline: "2–3 weeks", summary: "Shelf-ready packaging design with dielines and print-ready artwork.", deliverables: ["2 design directions", "Dieline-ready artwork", "Print supervision notes", "Mockup renders for listings"] },

  // Website & Digital Presence
  { slug: "landing-page-7-days", name: "Landing Page in 7 Days", category: "Website & Digital Presence", provider: "In-house Team", tier: "Starter", price: 19999, priceUnit: "one-time", timeline: "7 days", popular: true, summary: "A conversion-focused, mobile-first landing page with analytics — live in a week.", deliverables: ["Copy + design + build", "Mobile-first responsive build", "Lead capture form", "Analytics & pixel setup", "2 revision rounds"] },
  { slug: "business-website", name: "Business Website (5–8 pages)", category: "Website & Digital Presence", provider: "In-house Team", tier: "Growth", price: 39999, priceUnit: "one-time", timeline: "3–4 weeks", summary: "A full company site with CMS, blog and SEO foundations.", deliverables: ["5–8 designed pages", "CMS for easy edits", "Blog setup", "On-page SEO", "30-day post-launch support"] },
  { slug: "ecommerce-store-setup", name: "E-commerce Store Setup", category: "Website & Digital Presence", provider: "Verified Partner", tier: "Pro", price: 59999, priceUnit: "one-time", timeline: "4–6 weeks", summary: "D2C store with payments, shipping integration and 50 product uploads.", deliverables: ["Storefront design & build", "Payment gateway integration", "Shipping aggregator setup", "50 product uploads", "Staff training session"] },

  // Marketing & Growth
  { slug: "social-media-starter", name: "Social Media Starter Pack", category: "Marketing & Growth", provider: "Verified Partner", tier: "Starter", price: 12999, priceUnit: "/mo", timeline: "Monthly", summary: "12 posts + 4 reels a month with calendar, captions and hashtags.", deliverables: ["12 static posts", "4 reels", "Monthly content calendar", "Caption & hashtag research", "Monthly performance report"] },
  { slug: "performance-marketing-sprint", name: "Performance Marketing Sprint", category: "Marketing & Growth", provider: "Verified Partner", tier: "Growth", price: 24999, priceUnit: "/mo", timeline: "Monthly", summary: "Meta + Google ads management with weekly optimisation and CAC reporting.", deliverables: ["Campaign strategy", "Ad creative coordination", "Weekly optimisation", "CAC / ROAS dashboard", "Landing page feedback"] },
  { slug: "seo-foundations", name: "SEO Foundations", category: "Marketing & Growth", provider: "Verified Partner", tier: "Growth", price: 18999, priceUnit: "/mo", timeline: "Monthly", summary: "Technical audit, keyword map and 4 optimised pages every month.", deliverables: ["Technical SEO audit", "Keyword & content map", "4 pages optimised / month", "Google Business Profile setup", "Monthly ranking report"] },

  // Automation & CRM
  { slug: "crm-setup-migration", name: "CRM Setup & Migration", category: "Automation & CRM", provider: "In-house Team", tier: "Growth", price: 21999, priceUnit: "one-time", timeline: "2 weeks", summary: "Zoho / HubSpot setup, data migration and pipeline automation.", deliverables: ["CRM selection advisory", "Pipeline & fields setup", "Data migration (up to 10k records)", "3 automation workflows", "Team training (2 sessions)"] },
  { slug: "whatsapp-automation", name: "WhatsApp + n8n Automation", category: "Automation & CRM", provider: "In-house Team", tier: "Growth", price: 16999, priceUnit: "one-time", timeline: "10 days", popular: true, summary: "Auto-replies, lead capture and CRM sync on WhatsApp Business API.", deliverables: ["WhatsApp Business API setup", "Lead capture bot", "CRM sync workflow", "Template message pack", "30-day support"] },
  { slug: "custom-workflow-automation", name: "Custom Workflow Automation", category: "Automation & CRM", provider: "In-house Team", tier: "Pro", price: 34999, priceUnit: "onwards", timeline: "2–4 weeks", summary: "Bespoke n8n workflows across your stack — invoicing, hiring, support and more.", deliverables: ["Process audit workshop", "Up to 5 custom workflows", "Error handling & alerts", "Full documentation", "60-day support"] },

  // Content & Creative
  { slug: "pitch-deck-design", name: "Investor Pitch Deck", category: "Content & Creative", provider: "In-house Team", tier: "Starter", price: 15999, priceUnit: "one-time", timeline: "7–10 days", popular: true, summary: "Narrative + design for a 12–15 slide deck that gets meetings.", deliverables: ["Narrative workshop", "12–15 designed slides", "Financials visualisation", "2 revision rounds", "Editable source files"] },
  { slug: "product-photography", name: "Product Photography Day", category: "Content & Creative", provider: "Verified Partner", tier: "Starter", price: 9999, priceUnit: "/day", timeline: "1 day + 3-day edits", summary: "Studio shoot for up to 25 SKUs with marketplace-ready edits.", deliverables: ["Up to 25 SKUs", "White-bg + lifestyle shots", "Marketplace-spec exports", "Edited delivery in 3 days"] },
  { slug: "reels-video-pack", name: "Reels & Video Editing Pack", category: "Content & Creative", provider: "Verified Partner", tier: "Growth", price: 14999, priceUnit: "/mo", timeline: "Monthly", summary: "8 edited reels a month with hooks, captions and trending audio.", deliverables: ["8 edited reels", "Hook & caption writing", "Trending audio research", "Thumbnail covers"] },

  // Printing & Packaging
  { slug: "business-stationery-kit", name: "Business Stationery Kit", category: "Printing & Packaging", provider: "Verified Partner", tier: "Starter", price: 4999, priceUnit: "one-time", timeline: "5–7 days", summary: "Cards, letterheads and envelopes — designed, printed and delivered.", deliverables: ["500 visiting cards", "100 letterheads", "100 envelopes", "Design included", "Pan-India delivery"] },
  { slug: "packaging-print-run", name: "Packaging Print Run", category: "Printing & Packaging", provider: "Verified Partner", tier: "Growth", price: 19999, priceUnit: "onwards", timeline: "2–3 weeks", summary: "First production run of boxes, pouches or labels with press-side QC.", deliverables: ["Print vendor matching", "Sample proof before run", "Quality check at press", "Doorstep delivery"] },
  { slug: "event-expo-collateral", name: "Event & Expo Collateral", category: "Printing & Packaging", provider: "Verified Partner", tier: "Starter", price: 12999, priceUnit: "one-time", timeline: "7–10 days", summary: "Booth backdrop, standees, flyers and merch for your next expo.", deliverables: ["Booth backdrop print", "2 standees", "500 flyers", "Badge & lanyard design", "Venue delivery coordination"] },

  // Interiors & Fit-outs
  { slug: "office-space-planning", name: "Office Space Planning", category: "Interiors & Fit-outs", provider: "Verified Partner", tier: "Growth", price: 29999, priceUnit: "one-time", timeline: "2–3 weeks", summary: "Layout, 3D views and vendor-ready BOQ for offices up to 3,000 sq ft.", deliverables: ["Space audit & layout", "3D visualisations", "Vendor-ready BOQ", "2 design revisions"] },
  { slug: "cafe-retail-fitout", name: "Café / Retail Fit-out", category: "Interiors & Fit-outs", provider: "Verified Partner", tier: "Pro", price: 99999, priceUnit: "onwards", timeline: "6–10 weeks", summary: "Design-to-handover fit-out for cafés and retail — civil, electrical, furniture.", deliverables: ["Concept & 3D design", "Civil + electrical execution", "Furniture & fixtures", "Branded signage", "Handover snag-list closure"] },
  { slug: "wfh-studio-setup", name: "Work-from-Home Studio Setup", category: "Interiors & Fit-outs", provider: "Verified Partner", tier: "Starter", price: 14999, priceUnit: "one-time", timeline: "1–2 weeks", summary: "Ergonomic desk setup, lighting and backdrop for creators and operators.", deliverables: ["Ergonomic layout plan", "Lighting & backdrop setup", "Cable management", "Acoustic treatment basics"] },
];
