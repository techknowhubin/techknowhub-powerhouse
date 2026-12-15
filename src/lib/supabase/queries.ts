import { getSupabaseBrowserClient } from "./client";
import type { Database } from "./database.types";
import { members as fallbackMembers, type Member } from "@/data/members";
import { resources as fallbackResources, type Resource, type ResourceCategory, type License } from "@/data/marketplace";
import { services as fallbackServices, type Service, type ServiceCategory, type ServiceTier, type ProviderType } from "@/data/services";
import { venues as fallbackVenues, type Venue } from "@/data/venues";
import { tools as fallbackTools, type Tool, type ToolCategory, type PricingModel } from "@/data/tools";
import { ideas as fallbackIdeas, type Idea, type IdeaType, type IdeaStage } from "@/data/network";

export type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
export type SiteSettingsRow = Database["public"]["Tables"]["site_settings"]["Row"];
export type ResourceWithId = Resource & { id?: string };
export type IdeaWithId = Idea & { id?: string; authorId?: string | null };

export async function fetchDirectoryMembers(): Promise<Member[]> {
  try {
    const supabase = getSupabaseBrowserClient();
    const [{ data: dirData }, { data: profileData }] = await Promise.all([
      supabase.from("directory_members").select("*").order("created_at", { ascending: true }),
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
    ]);

    const mappedProfiles: Member[] = (profileData ?? []).map((p) => ({
      memberId: p.member_id,
      name: p.full_name || "TechKnowHub Member",
      role: p.role,
      city: p.city,
      tier: p.tier as Member["tier"],
      skills: p.skills,
      openTo: p.open_to,
      online: p.online,
      bio: p.bio,
    }));

    const mappedDirectory: Member[] = (dirData ?? []).map((row) => ({
      memberId: row.member_id,
      name: row.name,
      role: row.role,
      city: row.city,
      tier: row.tier as Member["tier"],
      skills: row.skills,
      openTo: row.open_to,
      online: row.online,
      bio: row.bio,
    }));

    const merged = [...mappedProfiles, ...mappedDirectory];
    if (merged.length === 0) return fallbackMembers;

    const seen = new Set<string>();
    return merged.filter((m) => {
      if (seen.has(m.memberId)) return false;
      seen.add(m.memberId);
      return true;
    });
  } catch {
    return fallbackMembers;
  }
}

export async function fetchResources(): Promise<ResourceWithId[]> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .order("downloads", { ascending: false });

    if (error || !data || data.length === 0) return fallbackResources;

    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category as ResourceCategory,
      price: row.price,
      license: row.license as License,
      badge: (row.badge as Resource["badge"]) ?? null,
      summary: row.summary,
      formats: row.formats,
      updated: row.updated_label,
      downloads: row.downloads,
      rating: Number(row.rating),
      includes: row.includes,
    }));
  } catch {
    return fallbackResources;
  }
}

export async function fetchServices(): Promise<Service[]> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("created_at", { ascending: true });

    if (error || !data || data.length === 0) return fallbackServices;

    return data.map((row) => ({
      slug: row.slug,
      name: row.name,
      category: row.category as ServiceCategory,
      provider: row.provider as ProviderType,
      tier: row.tier as ServiceTier,
      price: row.price,
      priceUnit: row.price_unit as Service["priceUnit"],
      summary: row.summary,
      deliverables: row.deliverables,
      timeline: row.timeline,
      popular: row.popular,
    }));
  } catch {
    return fallbackServices;
  }
}

export async function fetchVenues(): Promise<Venue[]> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("venues")
      .select("*")
      .order("present", { ascending: false });

    if (error || !data || data.length === 0) return fallbackVenues;

    return data.map((row) => ({
      slug: row.slug,
      name: row.name,
      type: row.type as Venue["type"],
      city: row.city,
      neighborhood: row.neighborhood,
      address: row.address,
      perks: row.perks,
      hours: row.hours,
      present: row.present,
      capacity: row.capacity,
      wifiMbps: row.wifi_mbps,
      image: row.image,
    }));
  } catch {
    return fallbackVenues;
  }
}

export async function fetchTools(): Promise<Tool[]> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("tools")
      .select("*")
      .order("created_at", { ascending: true });

    if (error || !data || data.length === 0) return fallbackTools;

    return data.map((row) => ({
      slug: row.slug,
      name: row.name,
      category: row.category as ToolCategory,
      pricing: row.pricing as PricingModel,
      pricingDetail: row.pricing_detail,
      tagline: row.tagline,
      bestFor: row.best_for,
      features: row.features,
      rating: Number(row.rating),
      users: row.users_label,
      url: row.url,
      affiliate: row.affiliate,
    }));
  } catch {
    return fallbackTools;
  }
}

export async function fetchIdeas(): Promise<IdeaWithId[]> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("ideas")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return fallbackIdeas;

    return data.map((row) => ({
      id: row.id,
      authorId: row.author_id,
      slug: row.slug,
      type: row.type as IdeaType,
      stage: row.stage as IdeaStage,
      title: row.title,
      summary: row.summary,
      city: row.city,
      postedBy: {
        name: row.posted_by_name,
        role: row.posted_by_role,
        memberId: row.posted_by_member_id,
      },
      lookingFor: row.looking_for,
      interested: row.interested,
      hot: row.hot,
      postedDaysAgo: row.posted_days_ago,
    }));
  } catch {
    return fallbackIdeas;
  }
}

export async function createIdea(payload: {
  authorId: string;
  postedByName: string;
  postedByRole: string;
  postedByMemberId: string;
  type: IdeaType;
  stage: IdeaStage;
  title: string;
  summary: string;
  city: string;
  lookingFor: string[];
}) {
  const supabase = getSupabaseBrowserClient();
  const baseSlug = payload.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
  const slug = `${baseSlug || "idea"}-${Date.now().toString(36)}`;

  const { data, error } = await supabase
    .from("ideas")
    .insert({
      slug,
      type: payload.type,
      stage: payload.stage,
      title: payload.title.trim(),
      summary: payload.summary.trim(),
      city: payload.city,
      posted_by_name: payload.postedByName,
      posted_by_role: payload.postedByRole,
      posted_by_member_id: payload.postedByMemberId,
      author_id: payload.authorId,
      looking_for: payload.lookingFor,
      interested: 0,
      hot: false,
      posted_days_ago: 0,
    })
    .select("*")
    .single();

  if (error) throw error;
  return data;
}

export async function fetchUserIdeaInterests(userId: string): Promise<string[]> {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("idea_interests")
    .select("idea_id")
    .eq("user_id", userId);
  if (error || !data) return [];
  return data.map((r) => r.idea_id);
}

export async function toggleIdeaInterest(userId: string, ideaId: string, currentlyInterested: boolean) {
  const supabase = getSupabaseBrowserClient();
  if (currentlyInterested) {
    const { error } = await supabase
      .from("idea_interests")
      .delete()
      .eq("user_id", userId)
      .eq("idea_id", ideaId);
    if (error) throw error;
    return false;
  }
  const { error } = await supabase
    .from("idea_interests")
    .insert({ user_id: userId, idea_id: ideaId });
  if (error) throw error;
  return true;
}

export async function createIntroRequest(payload: {
  senderId: string;
  senderName: string;
  senderMemberId: string;
  recipientMemberId: string;
  recipientName: string;
  ideaId?: string | null;
  ideaTitle?: string | null;
  requestType: "intro" | "mentor" | "investor" | "cofounder";
  message: string;
}) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("intro_requests").insert({
    sender_id: payload.senderId,
    sender_name: payload.senderName,
    sender_member_id: payload.senderMemberId,
    recipient_member_id: payload.recipientMemberId,
    recipient_name: payload.recipientName,
    idea_id: payload.ideaId ?? null,
    idea_title: payload.ideaTitle ?? null,
    request_type: payload.requestType,
    message: payload.message.trim(),
  });
  if (error) throw error;
}

export async function fetchUserIntroRequests(userId: string, memberId?: string) {
  const supabase = getSupabaseBrowserClient();
  let query = supabase
    .from("intro_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (memberId) {
    query = query.or(`sender_id.eq.${userId},recipient_member_id.eq.${memberId}`);
  } else {
    query = query.eq("sender_id", userId);
  }

  const { data, error } = await query;

  if (error || !data) return { sent: [], received: [] };

  return {
    sent: data.filter((r) => r.sender_id === userId),
    received: memberId ? data.filter((r) => r.recipient_member_id === memberId) : [],
  };
}

export async function updateIntroRequestStatus(id: string, status: "accepted" | "declined") {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("intro_requests").update({ status }).eq("id", id);
  if (error) throw error;
}

export async function createServiceRequest(payload: {
  userId?: string | null;
  serviceSlug: string;
  serviceName: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  notes: string;
}) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("service_requests").insert({
    user_id: payload.userId ?? null,
    service_slug: payload.serviceSlug,
    service_name: payload.serviceName,
    name: payload.name.trim(),
    email: payload.email.trim(),
    phone: payload.phone?.trim() || null,
    company: payload.company?.trim() || null,
    notes: payload.notes.trim(),
  });
  if (error) throw error;
}

export async function fetchUserServiceRequests(userId: string) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("service_requests")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data;
}

export async function fetchUserContactSubmissions(userId: string) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("contact_submissions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data;
}

export async function fetchUserVenueCheckins(userId: string): Promise<string[]> {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("venue_checkins")
    .select("venue_slug")
    .eq("user_id", userId)
    .eq("active", true);
  if (error || !data) return [];
  return data.map((r) => r.venue_slug);
}

export async function toggleVenueCheckin(userId: string, venueSlug: string, currentlyCheckedIn: boolean) {
  const supabase = getSupabaseBrowserClient();
  if (currentlyCheckedIn) {
    const { error } = await supabase
      .from("venue_checkins")
      .delete()
      .eq("user_id", userId)
      .eq("venue_slug", venueSlug);
    if (error) throw error;
    return false;
  }
  const { error } = await supabase.from("venue_checkins").upsert(
    {
      user_id: userId,
      venue_slug: venueSlug,
      active: true,
      checked_in_at: new Date().toISOString(),
    },
    { onConflict: "user_id,venue_slug" },
  );
  if (error) throw error;
  return true;
}

export async function fetchUserSavedTools(userId: string): Promise<string[]> {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("saved_tools")
    .select("tool_slug")
    .eq("user_id", userId);
  if (error || !data) return [];
  return data.map((r) => r.tool_slug);
}

export async function toggleSavedTool(userId: string, toolSlug: string, currentlySaved: boolean) {
  const supabase = getSupabaseBrowserClient();
  if (currentlySaved) {
    const { error } = await supabase
      .from("saved_tools")
      .delete()
      .eq("user_id", userId)
      .eq("tool_slug", toolSlug);
    if (error) throw error;
    return false;
  }
  const { error } = await supabase
    .from("saved_tools")
    .insert({ user_id: userId, tool_slug: toolSlug });
  if (error) throw error;
  return true;
}

export async function requestMembershipUpgrade(payload: {
  userId: string;
  requestedTier: "Community" | "Connect" | "Powerhouse";
  billingCycle: "monthly" | "yearly";
  amount: number;
}) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("membership_requests").insert({
    user_id: payload.userId,
    requested_tier: payload.requestedTier,
    billing_cycle: payload.billingCycle,
    amount: payload.amount,
    status: payload.amount === 0 ? "active" : "pending",
  });
  if (error) throw error;
}

export async function fetchUserMembershipRequests(userId: string) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("membership_requests")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data;
}

export async function updateUserProfile(
  userId: string,
  patch: {
    full_name?: string;
    role?: string;
    city?: string;
    bio?: string;
    skills?: string[];
    open_to?: string[];
  },
) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from("profiles")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("id", userId);
  if (error) throw error;
}

export type CartItemWithResource = {
  id: string;
  quantity: number;
  resource: {
    id: string;
    slug: string;
    title: string;
    category: string;
    price: number;
    license: string;
    formats: string[];
  };
};

export async function fetchCartItems(userId: string): Promise<CartItemWithResource[]> {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("cart_items")
    .select("id, quantity, resources(id, slug, title, category, price, license, formats)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return data
    .filter((row) => row.resources !== null)
    .map((row) => ({
      id: row.id,
      quantity: row.quantity,
      resource: row.resources as CartItemWithResource["resource"],
    }));
}

export async function addResourceToCart(userId: string, resourceSlug: string) {
  const supabase = getSupabaseBrowserClient();

  const { data: res, error: resErr } = await supabase
    .from("resources")
    .select("id")
    .eq("slug", resourceSlug)
    .single();

  if (resErr || !res) throw new Error("Resource not found in database.");

  const { data: existing } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("user_id", userId)
    .eq("resource_id", res.id)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("cart_items")
      .update({ quantity: existing.quantity + 1 })
      .eq("id", existing.id);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("cart_items")
      .insert({ user_id: userId, resource_id: res.id, quantity: 1 });
    if (error) throw error;
  }
}

export async function updateCartItemQuantity(cartItemId: string, quantity: number) {
  const supabase = getSupabaseBrowserClient();
  if (quantity <= 0) {
    const { error } = await supabase.from("cart_items").delete().eq("id", cartItemId);
    if (error) throw error;
    return;
  }
  const { error } = await supabase.from("cart_items").update({ quantity }).eq("id", cartItemId);
  if (error) throw error;
}

export async function removeCartItem(cartItemId: string) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("cart_items").delete().eq("id", cartItemId);
  if (error) throw error;
}

export async function placeOrderFromCart(_userId: string, _items: CartItemWithResource[]) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase.rpc("checkout_cart");
  if (error || !data) throw error ?? new Error("Failed to place order.");
  return data;
}

export async function fetchUserOrders(userId: string) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("orders")
    .select("id, status, total_amount, currency, payment_method, payment_reference, invoice_url, created_at, order_items(id, title, unit_price, quantity)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data;
}

export async function submitOrderPaymentRef(orderId: string, paymentReference: string) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from("orders")
    .update({ payment_reference: paymentReference.trim() })
    .eq("id", orderId);
  if (error) throw error;
}

export async function submitMembershipPaymentRef(requestId: string, paymentReference: string) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from("membership_requests")
    .update({ payment_reference: paymentReference.trim() })
    .eq("id", requestId);
  if (error) throw error;
}

export async function fetchServiceEvents(serviceRequestId: string) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("service_events")
    .select("*")
    .eq("service_request_id", serviceRequestId)
    .order("created_at", { ascending: true });
  if (error || !data) return [];
  return data;
}

export async function submitContactForm(payload: {
  userId?: string | null;
  name: string;
  email: string;
  city?: string;
  topic: string;
  message: string;
}) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("contact_submissions").insert({
    user_id: payload.userId ?? null,
    name: payload.name.trim(),
    email: payload.email.trim(),
    city: payload.city?.trim() || null,
    topic: payload.topic,
    message: payload.message.trim(),
  });
  if (error) throw error;
}

// Admin / Operator queries (protected by RLS app_metadata.role = 'admin')
export async function fetchAdminOverview() {
  const supabase = getSupabaseBrowserClient();
  const [contacts, serviceReqs, membershipReqs, orders] = await Promise.all([
    supabase.from("contact_submissions").select("*").order("created_at", { ascending: false }).limit(50),
    supabase.from("service_requests").select("*").order("created_at", { ascending: false }).limit(50),
    supabase.from("membership_requests").select("*").order("created_at", { ascending: false }).limit(50),
    supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(50),
  ]);

  return {
    contacts: contacts.data ?? [],
    serviceRequests: serviceReqs.data ?? [],
    membershipRequests: membershipReqs.data ?? [],
    orders: orders.data ?? [],
  };
}

export async function adminUpdateStatus(
  table: "contact_submissions" | "service_requests" | "membership_requests" | "orders",
  id: string,
  status: string,
) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from(table).update({ status }).eq("id", id);
  if (error) throw error;
}

export const DEFAULT_SITE_SETTINGS: SiteSettingsRow = {
  id: "default",
  site_name: "TechKnowHub",
  tagline: "Digital. Build. Automate. Scale. — Empowering startups and small businesses across India.",
  default_theme: "system",
  allow_theme_toggle: true,
  maintenance_mode: false,
  announcement_enabled: false,
  announcement_text: "Welcome to TechKnowHub — Connect with founders, mentors & investors across India.",
  contact_email: "hello@techknowhub.in",
  support_city: "Bengaluru",
  enable_network: true,
  enable_marketplace: true,
  enable_services: true,
  enable_tools: true,
  enable_membership: true,
  upi_id: "",
  upi_payee_name: "TechKnowHub",
  payment_instructions: "Pay via UPI and submit your UTR / transaction reference. Our team verifies and activates within a few hours.",
  whatsapp_number: "",
  updated_at: new Date().toISOString(),
};

export async function fetchSiteSettings(): Promise<SiteSettingsRow> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    if (error || !data) return DEFAULT_SITE_SETTINGS;
    return data;
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function updateSiteSettings(patch: Partial<SiteSettingsRow>) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from("site_settings")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("id", "default");
  if (error) throw error;
}

export async function fetchAllProfilesAdmin() {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error || !data) return [];
  return data;
}

export async function adminUpdateProfileTier(
  profileId: string,
  tier: "Community" | "Connect" | "Powerhouse",
) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("profiles").update({ tier }).eq("id", profileId);
  if (error) throw error;
}

export async function adminToggleIdeaHot(ideaId: string, hot: boolean) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("ideas").update({ hot }).eq("id", ideaId);
  if (error) throw error;
}

export async function adminDeleteIdea(ideaId: string) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("ideas").delete().eq("id", ideaId);
  if (error) throw error;
}

export async function fetchPartnersAdmin() {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("partners")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data;
}

export async function adminCreatePartner(payload: {
  name: string;
  city: string;
  categories: string[];
  contactEmail: string;
  contactPhone?: string;
  verified?: boolean;
}) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("partners").insert({
    name: payload.name.trim(),
    city: payload.city.trim() || "Bengaluru",
    categories: payload.categories,
    contact_email: payload.contactEmail.trim(),
    contact_phone: payload.contactPhone?.trim() || null,
    verified: payload.verified ?? true,
  });
  if (error) throw error;
}

export async function adminTogglePartnerVerified(partnerId: string, verified: boolean) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("partners").update({ verified }).eq("id", partnerId);
  if (error) throw error;
}

export async function adminUpdateServiceRequest(payload: {
  id: string;
  status: string;
  partnerId?: string | null;
  partnerName?: string | null;
  quotedAmount?: number | null;
  internalNotes?: string;
  timelineNote?: string;
  actorId?: string | null;
  actorLabel?: string;
}) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from("service_requests")
    .update({
      status: payload.status,
      partner_id: payload.partnerId ?? null,
      partner_name: payload.partnerName ?? null,
      quoted_amount: payload.quotedAmount ?? null,
      internal_notes: payload.internalNotes ?? "",
    })
    .eq("id", payload.id);
  if (error) throw error;

  await supabase.from("service_events").insert({
    service_request_id: payload.id,
    actor_id: payload.actorId ?? null,
    actor_label: payload.actorLabel || "Admin",
    status: payload.status,
    note: payload.timelineNote?.trim() || `Status updated to ${payload.status}`,
  });

  await supabase.from("audit_log").insert({
    actor_id: payload.actorId ?? null,
    action: `service_request:${payload.status}`,
    target_table: "service_requests",
    target_id: payload.id,
    details: {
      partner_name: payload.partnerName ?? null,
      quoted_amount: payload.quotedAmount ?? null,
    },
  });
}

export async function adminUpdatePaymentRecord(payload: {
  table: "orders" | "membership_requests";
  id: string;
  status: string;
  invoiceUrl?: string | null;
  actorId?: string | null;
}) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from(payload.table)
    .update({
      status: payload.status,
      invoice_url: payload.invoiceUrl?.trim() || null,
    })
    .eq("id", payload.id);
  if (error) throw error;

  await supabase.from("audit_log").insert({
    actor_id: payload.actorId ?? null,
    action: `${payload.table}:${payload.status}`,
    target_table: payload.table,
    target_id: payload.id,
    details: { invoice_url: payload.invoiceUrl?.trim() || null },
  });
}

export async function fetchAuditLogAdmin() {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("audit_log")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);
  if (error || !data) return [];
  return data;
}


export type EntitlementsPayload = {
  tier: "Community" | "Connect" | "Powerhouse";
  entitlements: {
    marketplace_discount_pct?: number;
    can_post_ideas?: boolean;
    can_request_intros?: boolean;
    can_checkin?: boolean;
    consultation_calls_per_month?: number;
  };
};

export async function fetchMyEntitlements(): Promise<EntitlementsPayload> {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase.rpc("get_my_entitlements");
  if (error || !data || typeof data !== "object") {
    return {
      tier: "Community",
      entitlements: {
        marketplace_discount_pct: 0,
        can_post_ideas: false,
        can_request_intros: false,
        can_checkin: false,
        consultation_calls_per_month: 0,
      },
    };
  }
  return data as EntitlementsPayload;
}

export async function fetchMyPartnerRecord(userId: string) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("partner_users")
    .select("partner_id, role, partners(*)")
    .eq("user_id", userId)
    .limit(1)
    .maybeSingle();
  if (error || !data) return null;
  return data;
}

export async function fetchPartnerServiceRequests(partnerId: string) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("service_requests")
    .select("*")
    .eq("partner_id", partnerId)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data;
}

export async function partnerUpdateServiceRequest(payload: {
  requestId: string;
  status: "quoted" | "in_progress" | "in_review" | "delivered";
  quotedAmount?: number | null;
  note?: string;
}) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.rpc("partner_update_service_request", {
    p_request_id: payload.requestId,
    p_status: payload.status,
    p_quoted_amount: payload.quotedAmount ?? undefined,
    p_note: payload.note ?? "",
  });
  if (error) throw error;
}

export async function founderRespondServiceRequest(payload: {
  requestId: string;
  action: "accept_quote" | "approve_delivery" | "request_revision";
  note?: string;
}) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.rpc("founder_respond_service_request", {
    p_request_id: payload.requestId,
    p_action: payload.action,
    p_note: payload.note ?? "",
  });
  if (error) throw error;
}

export async function fetchServiceMessages(serviceRequestId: string) {
  const supabase = getSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("service_messages")
    .select("*")
    .eq("service_request_id", serviceRequestId)
    .order("created_at", { ascending: true });
  if (error || !data) return [];
  return data;
}

export async function sendServiceMessage(payload: {
  serviceRequestId: string;
  senderId: string;
  senderRole: "founder" | "partner" | "admin";
  senderName: string;
  body: string;
}) {
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from("service_messages").insert({
    service_request_id: payload.serviceRequestId,
    sender_id: payload.senderId,
    sender_role: payload.senderRole,
    sender_name: payload.senderName,
    body: payload.body.trim(),
  });
  if (error) throw error;
}
