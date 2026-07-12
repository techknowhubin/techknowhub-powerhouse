import { Store, Wrench, LayoutGrid, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Pillar = {
  eyebrow: string;
  title: string;
  href: string;
  icon: LucideIcon;
  tagline: string;
  bullets: string[];
};

export const pillars: Pillar[] = [
  {
    eyebrow: "01 · MARKETPLACE",
    title: "Resources Marketplace",
    href: "/marketplace",
    icon: Store,
    tagline: "Ready-to-use templates, systems and workflows to move faster.",
    bullets: [
      "Canva, Notion, spreadsheets & pitch decks",
      "n8n automation workflows & business plans",
      "Free, under ₹99, and full paid licenses",
    ],
  },
  {
    eyebrow: "02 · SERVICES",
    title: "Eco Solutions",
    href: "/services",
    icon: Wrench,
    tagline: "End-to-end services — from legal to interiors — delivered by us or vetted partners.",
    bullets: [
      "9 categories across launch, brand, ops",
      "In-house team + verified partners",
      "One point of accountability: TechKnowHub",
    ],
  },
  {
    eyebrow: "03 · TOOLS",
    title: "Tools Directory",
    href: "/tools",
    icon: LayoutGrid,
    tagline: "Hand-picked tools for every part of running a business.",
    bullets: [
      "Design, marketing, finance, dev, HR, AI",
      "Filter by pricing model and best-for",
      "Honest reviews and affiliate disclosure",
    ],
  },
  {
    eyebrow: "04 · NETWORK",
    title: "Ideas Hub",
    href: "/network",
    icon: Users,
    tagline: "Share startup and business ideas. Find your people — online and in your city.",
    bullets: [
      "Post original or proven-concept ideas",
      "Express interest, request intros",
      "Meet at partner venues near you",
    ],
  },
];
