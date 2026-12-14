import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "./supabase/client";
import type { ProfileRow } from "./supabase/queries";

type AuthContextValue = {
  user: User | null;
  profile: ProfileRow | null;
  loading: boolean;
  cartCount: number;
  refreshCartCount: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  profile: null,
  loading: true,
  cartCount: 0,
  refreshCartCount: async () => {},
  refreshProfile: async () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadUserMeta = useCallback(async (uid: string) => {
    const supabase = getSupabaseBrowserClient();
    const [{ data: profileData }, { data: cartData }] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", uid).maybeSingle(),
      supabase.from("cart_items").select("quantity").eq("user_id", uid),
    ]);

    setProfile(profileData ?? null);
    const total = (cartData ?? []).reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(total);
  }, []);

  const refreshCartCount = useCallback(async () => {
    if (!user) {
      setCartCount(0);
      return;
    }
    const supabase = getSupabaseBrowserClient();
    const { data } = await supabase.from("cart_items").select("quantity").eq("user_id", user.id);
    const total = (data ?? []).reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(total);
  }, [user]);

  const refreshProfile = useCallback(async () => {
    if (!user) {
      setProfile(null);
      return;
    }
    const supabase = getSupabaseBrowserClient();
    const { data } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
    setProfile(data ?? null);
  }, [user]);

  useEffect(() => {
    let mounted = true;
    let subscription: { unsubscribe: () => void } | null = null;

    try {
      const supabase = getSupabaseBrowserClient();

      supabase.auth.getSession().then(({ data: { session } }) => {
        if (!mounted) return;
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        if (currentUser) {
          loadUserMeta(currentUser.id).finally(() => {
            if (mounted) setLoading(false);
          });
        } else {
          setLoading(false);
        }
      });

      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        const nextUser = session?.user ?? null;
        setUser(nextUser);
        if (nextUser) {
          loadUserMeta(nextUser.id);
        } else {
          setProfile(null);
          setCartCount(0);
        }
      });
      subscription = data.subscription;
    } catch {
      setLoading(false);
    }

    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, [loadUserMeta]);

  const signOut = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    setCartCount(0);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, profile, loading, cartCount, refreshCartCount, refreshProfile, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
