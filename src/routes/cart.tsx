import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { FEATURES } from "@/config/features";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useAuth } from "@/lib/auth-context";
import { useTheme } from "@/components/theme-provider";
import {
  fetchCartItems,
  fetchMyEntitlements,
  fetchUserOrders,
  placeOrderFromCart,
  removeCartItem,
  submitOrderPaymentRef,
  updateCartItemQuantity,
} from "@/lib/supabase/queries";

export const Route = createFileRoute("/cart")({
  beforeLoad: () => {
    if (!FEATURES.cart) {
      throw redirect({ to: "/services" });
    }
  },
  head: () => ({
    meta: [
      ...(!FEATURES.cart ? [{ name: "robots", content: "noindex, nofollow" }] : []),
      { title: "Cart — TechKnowHub" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { user, loading: authLoading, refreshCartCount } = useAuth();
  const { settings } = useTheme();
  const queryClient = useQueryClient();
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);
  const [utrDrafts, setUtrDrafts] = useState<Record<string, string>>({});

  const utrMutation = useMutation({
    mutationFn: ({ orderId, ref }: { orderId: string; ref: string }) =>
      submitOrderPaymentRef(orderId, ref),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["orders", user?.id] });
    },
  });

  const { data: items = [], isLoading: cartLoading } = useQuery({
    queryKey: ["cart", user?.id],
    queryFn: () => fetchCartItems(user!.id),
    enabled: Boolean(user?.id),
  });

  const { data: orders = [] } = useQuery({
    queryKey: ["orders", user?.id],
    queryFn: () => fetchUserOrders(user!.id),
    enabled: Boolean(user?.id),
  });

  const { data: entitlementsData } = useQuery({
    queryKey: ["my_entitlements", user?.id],
    queryFn: fetchMyEntitlements,
    enabled: Boolean(user?.id),
  });

  const qtyMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      updateCartItemQuantity(id, quantity),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
      await refreshCartCount();
    },
  });

  const removeMutation = useMutation({
    mutationFn: (id: string) => removeCartItem(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
      await refreshCartCount();
    },
  });

  const checkoutMutation = useMutation({
    mutationFn: () => placeOrderFromCart(user!.id, items),
    onSuccess: async (orderId) => {
      setOrderPlacedId(orderId);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["cart", user?.id] }),
        queryClient.invalidateQueries({ queryKey: ["orders", user?.id] }),
        refreshCartCount(),
      ]);
    },
  });

  const rawTotal = items.reduce((sum, item) => sum + item.resource.price * item.quantity, 0);
  const discountPct = entitlementsData?.entitlements?.marketplace_discount_pct ?? 0;
  const total = Math.max(0, Math.round((rawTotal * (100 - discountPct)) / 100));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto min-h-[70vh] max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <span className="label-mono text-primary">Cart & Orders</span>
        <h1 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
          Your Marketplace Cart
        </h1>

        {authLoading ? (
          <div className="mt-8 rounded-2xl border border-border bg-surface p-8 text-sm text-muted-foreground">
            Loading your session...
          </div>
        ) : !user ? (
          <div className="mt-8 rounded-3xl border border-border bg-surface p-8 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-muted-foreground" />
            <h2 className="mt-4 font-display text-xl font-semibold">Sign in to use your cart</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Your cart and downloaded resources sync directly to your TechKnowHub Member account.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
              >
                Log in <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-accent"
              >
                Join Now
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {orderPlacedId && (
              <div className="flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-5 text-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">Order placed successfully</p>
                  <p className="mt-1 text-muted-foreground">
                    Order reference: <span className="font-mono text-foreground">{orderPlacedId}</span>
                  </p>
                </div>
              </div>
            )}

            {cartLoading ? (
              <div className="rounded-2xl border border-border bg-surface p-8 text-sm text-muted-foreground">
                Loading cart items...
              </div>
            ) : items.length === 0 ? (
              <div className="rounded-3xl border border-border bg-surface p-8 text-center">
                <p className="text-base font-medium text-foreground">Your cart is empty.</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Browse templates, financial models, and automation workflows in the marketplace.
                </p>
                <Link
                  to="/marketplace"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-electric px-5 py-2.5 text-sm font-semibold text-white shadow-glow-soft"
                >
                  Browse Marketplace <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <span className="label-mono text-primary">{item.resource.category}</span>
                        <h3 className="mt-1 font-display text-lg font-semibold text-foreground">
                          {item.resource.title}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.resource.license} · {item.resource.formats.join(", ")}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center rounded-full border border-border bg-background">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              qtyMutation.mutate({ id: item.id, quantity: item.quantity - 1 })
                            }
                            className="p-2 text-muted-foreground hover:text-foreground"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              qtyMutation.mutate({ id: item.id, quantity: item.quantity + 1 })
                            }
                            className="p-2 text-muted-foreground hover:text-foreground"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="w-20 text-right font-display text-base font-semibold">
                          {item.resource.price === 0
                            ? "Free"
                            : `₹${item.resource.price * item.quantity}`}
                        </div>

                        <button
                          type="button"
                          aria-label="Remove item"
                          onClick={() => removeMutation.mutate(item.id)}
                          className="rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="h-fit rounded-3xl border border-border bg-surface p-6">
                  <h2 className="font-display text-lg font-semibold">Order Summary</h2>
                  <div className="mt-4 flex items-center justify-between border-b border-border pb-4 text-sm">
                    <span className="text-muted-foreground">Items ({items.length})</span>
                    <span className="font-semibold">₹{rawTotal}</span>
                  </div>
                  {discountPct > 0 && (
                    <div className="mt-3 flex items-center justify-between text-xs text-growth">
                      <span>{entitlementsData?.tier} Tier Benefit ({discountPct}% off)</span>
                      <span className="font-semibold">-₹{rawTotal - total}</span>
                    </div>
                  )}
                  <div className="mt-4 flex items-center justify-between text-base font-semibold">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                  <button
                    type="button"
                    disabled={checkoutMutation.isPending}
                    onClick={() => checkoutMutation.mutate()}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-electric px-5 py-3 text-sm font-semibold text-white shadow-glow-soft transition-transform hover:scale-[1.01] disabled:opacity-60"
                  >
                    {checkoutMutation.isPending ? "Placing order..." : "Place Order"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {orders.length > 0 && (
              <section>
                <h2 className="font-display text-xl font-semibold text-foreground">Past Orders</h2>
                <div className="mt-4 space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-2xl border border-border bg-surface p-5 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-muted-foreground">{order.id}</span>
                        <div className="flex items-center gap-3">
                          <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium capitalize">
                            {order.status}
                          </span>
                          <span className="font-display font-semibold">₹{order.total_amount}</span>
                        </div>
                      </div>
                      <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
                        {order.order_items.map((oi) => (
                          <li key={oi.id}>
                            {oi.title} × {oi.quantity} — ₹{oi.unit_price * oi.quantity}
                          </li>
                        ))}
                      </ul>

                      {order.status === "pending" && order.total_amount > 0 && (
                        <div className="mt-4 rounded-xl border border-border bg-background p-4 text-xs">
                          <p className="text-muted-foreground">{settings.payment_instructions}</p>
                          {settings.upi_id && (
                            <div className="mt-2 flex flex-wrap items-center gap-3">
                              <span>
                                UPI ID: <strong className="font-mono text-foreground">{settings.upi_id}</strong>
                              </span>
                              <a
                                href={`upi://pay?pa=${encodeURIComponent(settings.upi_id)}&pn=${encodeURIComponent(settings.upi_payee_name)}&am=${order.total_amount}&cu=INR&tn=${encodeURIComponent(`TKH-${order.id.slice(0, 8)}`)}`}
                                className="rounded-full bg-gradient-electric px-3 py-1 font-semibold text-white"
                              >
                                Pay ₹{order.total_amount} via UPI
                              </a>
                            </div>
                          )}
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              const ref = utrDrafts[order.id] ?? order.payment_reference ?? "";
                              if (ref.trim()) utrMutation.mutate({ orderId: order.id, ref });
                            }}
                            className="mt-3 flex gap-2"
                          >
                            <input
                              value={utrDrafts[order.id] ?? order.payment_reference ?? ""}
                              onChange={(e) =>
                                setUtrDrafts((d) => ({ ...d, [order.id]: e.target.value }))
                              }
                              placeholder="Enter UPI UTR / transaction reference"
                              className="flex-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs outline-none focus:border-primary"
                            />
                            <button
                              type="submit"
                              disabled={utrMutation.isPending}
                              className="rounded-lg bg-foreground px-3 py-1.5 text-xs font-semibold text-background"
                            >
                              {order.payment_reference ? "Update UTR" : "Submit UTR"}
                            </button>
                          </form>
                        </div>
                      )}

                      {order.invoice_url && (
                        <div className="mt-3">
                          <a
                            href={order.invoice_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-semibold text-primary hover:underline"
                          >
                            View Invoice →
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
