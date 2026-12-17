/**
 * Central feature-flag configuration for TechKnowHub.
 *
 * Flags defined here take priority over `site_settings.enable_*` switches
 * in Supabase so pillars can be hidden or re-enabled cleanly from one place.
 */
export const FEATURES = {
  services: true,
  contact: true,
  about: true,
  legal: true,
  auth: true,
  dashboard: true,
  guidebook: true,
  marketplace: false,
  tools: false,
  network: false,
  members: false,
  venues: false,
  membership: false,
  cart: false,
  blog: false,
} as const;

export type FeatureKey = keyof typeof FEATURES;

export function isFeatureEnabled(key: FeatureKey): boolean {
  return FEATURES[key];
}
