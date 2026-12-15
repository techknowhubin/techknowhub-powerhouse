export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  public: {
    Tables: {
      audit_log: {
        Row: {
          action: string;
          actor_id: string | null;
          created_at: string;
          details: Json;
          id: string;
          target_id: string;
          target_table: string;
        };
        Insert: {
          action: string;
          actor_id?: string | null;
          created_at?: string;
          details?: Json;
          id?: string;
          target_id: string;
          target_table: string;
        };
        Update: {
          action?: string;
          actor_id?: string | null;
          created_at?: string;
          details?: Json;
          id?: string;
          target_id?: string;
          target_table?: string;
        };
        Relationships: [];
      };
      cart_items: {
        Row: {
          created_at: string;
          id: string;
          quantity: number;
          resource_id: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          quantity?: number;
          resource_id: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          quantity?: number;
          resource_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cart_items_resource_id_fkey";
            columns: ["resource_id"];
            isOneToOne: false;
            referencedRelation: "resources";
            referencedColumns: ["id"];
          },
        ];
      };
      contact_submissions: {
        Row: {
          city: string | null;
          created_at: string;
          email: string;
          id: string;
          message: string;
          name: string;
          status: string;
          topic: string;
          user_id: string | null;
        };
        Insert: {
          city?: string | null;
          created_at?: string;
          email: string;
          id?: string;
          message: string;
          name: string;
          status?: string;
          topic?: string;
          user_id?: string | null;
        };
        Update: {
          city?: string | null;
          created_at?: string;
          email?: string;
          id?: string;
          message?: string;
          name?: string;
          status?: string;
          topic?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      directory_members: {
        Row: {
          bio: string;
          city: string;
          created_at: string;
          id: string;
          member_id: string;
          name: string;
          online: boolean;
          open_to: string[];
          role: string;
          skills: string[];
          tier: string;
        };
        Insert: {
          bio?: string;
          city: string;
          created_at?: string;
          id?: string;
          member_id: string;
          name: string;
          online?: boolean;
          open_to?: string[];
          role: string;
          skills?: string[];
          tier: string;
        };
        Update: {
          bio?: string;
          city?: string;
          created_at?: string;
          id?: string;
          member_id?: string;
          name?: string;
          online?: boolean;
          open_to?: string[];
          role?: string;
          skills?: string[];
          tier?: string;
        };
        Relationships: [];
      };
      idea_interests: {
        Row: {
          created_at: string;
          id: string;
          idea_id: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          idea_id: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          idea_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "idea_interests_idea_id_fkey";
            columns: ["idea_id"];
            isOneToOne: false;
            referencedRelation: "ideas";
            referencedColumns: ["id"];
          },
        ];
      };
      ideas: {
        Row: {
          author_id: string | null;
          city: string;
          created_at: string;
          hot: boolean;
          id: string;
          interested: number;
          looking_for: string[];
          posted_by_member_id: string;
          posted_by_name: string;
          posted_by_role: string;
          posted_days_ago: number;
          slug: string;
          stage: string;
          summary: string;
          title: string;
          type: string;
        };
        Insert: {
          author_id?: string | null;
          city: string;
          created_at?: string;
          hot?: boolean;
          id?: string;
          interested?: number;
          looking_for?: string[];
          posted_by_member_id: string;
          posted_by_name: string;
          posted_by_role: string;
          posted_days_ago?: number;
          slug: string;
          stage: string;
          summary: string;
          title: string;
          type: string;
        };
        Update: {
          author_id?: string | null;
          city?: string;
          created_at?: string;
          hot?: boolean;
          id?: string;
          interested?: number;
          looking_for?: string[];
          posted_by_member_id?: string;
          posted_by_name?: string;
          posted_by_role?: string;
          posted_days_ago?: number;
          slug?: string;
          stage?: string;
          summary?: string;
          title?: string;
          type?: string;
        };
        Relationships: [];
      };
      intro_requests: {
        Row: {
          created_at: string;
          id: string;
          idea_id: string | null;
          idea_title: string | null;
          message: string;
          recipient_member_id: string;
          recipient_name: string;
          request_type: string;
          sender_id: string;
          sender_member_id: string;
          sender_name: string;
          status: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          idea_id?: string | null;
          idea_title?: string | null;
          message: string;
          recipient_member_id: string;
          recipient_name: string;
          request_type?: string;
          sender_id: string;
          sender_member_id: string;
          sender_name: string;
          status?: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          idea_id?: string | null;
          idea_title?: string | null;
          message?: string;
          recipient_member_id?: string;
          recipient_name?: string;
          request_type?: string;
          sender_id?: string;
          sender_member_id?: string;
          sender_name?: string;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "intro_requests_idea_id_fkey";
            columns: ["idea_id"];
            isOneToOne: false;
            referencedRelation: "ideas";
            referencedColumns: ["id"];
          },
        ];
      };
      membership_requests: {
        Row: {
          amount: number;
          billing_cycle: string;
          created_at: string;
          id: string;
          invoice_url: string | null;
          payment_reference: string | null;
          requested_tier: string;
          status: string;
          user_id: string;
        };
        Insert: {
          amount: number;
          billing_cycle?: string;
          created_at?: string;
          id?: string;
          invoice_url?: string | null;
          payment_reference?: string | null;
          requested_tier: string;
          status?: string;
          user_id: string;
        };
        Update: {
          amount?: number;
          billing_cycle?: string;
          created_at?: string;
          id?: string;
          invoice_url?: string | null;
          payment_reference?: string | null;
          requested_tier?: string;
          status?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          quantity: number;
          resource_id: string;
          title: string;
          unit_price: number;
        };
        Insert: {
          id?: string;
          order_id: string;
          quantity?: number;
          resource_id: string;
          title: string;
          unit_price: number;
        };
        Update: {
          id?: string;
          order_id?: string;
          quantity?: number;
          resource_id?: string;
          title?: string;
          unit_price?: number;
        };
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "order_items_resource_id_fkey";
            columns: ["resource_id"];
            isOneToOne: false;
            referencedRelation: "resources";
            referencedColumns: ["id"];
          },
        ];
      };
      orders: {
        Row: {
          created_at: string;
          currency: string;
          id: string;
          invoice_url: string | null;
          payment_method: string;
          payment_reference: string | null;
          status: string;
          total_amount: number;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          currency?: string;
          id?: string;
          invoice_url?: string | null;
          payment_method?: string;
          payment_reference?: string | null;
          status?: string;
          total_amount: number;
          user_id: string;
        };
        Update: {
          created_at?: string;
          currency?: string;
          id?: string;
          invoice_url?: string | null;
          payment_method?: string;
          payment_reference?: string | null;
          status?: string;
          total_amount?: number;
          user_id?: string;
        };
        Relationships: [];
      };
      partners: {
        Row: {
          categories: string[];
          city: string;
          contact_email: string;
          contact_phone: string | null;
          created_at: string;
          id: string;
          name: string;
          verified: boolean;
        };
        Insert: {
          categories?: string[];
          city?: string;
          contact_email: string;
          contact_phone?: string | null;
          created_at?: string;
          id?: string;
          name: string;
          verified?: boolean;
        };
        Update: {
          categories?: string[];
          city?: string;
          contact_email?: string;
          contact_phone?: string | null;
          created_at?: string;
          id?: string;
          name?: string;
          verified?: boolean;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          bio: string;
          city: string;
          created_at: string;
          full_name: string;
          id: string;
          member_id: string;
          online: boolean;
          open_to: string[];
          role: string;
          skills: string[];
          tier: string;
          updated_at: string;
        };
        Insert: {
          bio?: string;
          city?: string;
          created_at?: string;
          full_name?: string;
          id: string;
          member_id: string;
          online?: boolean;
          open_to?: string[];
          role?: string;
          skills?: string[];
          tier?: string;
          updated_at?: string;
        };
        Update: {
          bio?: string;
          city?: string;
          created_at?: string;
          full_name?: string;
          id?: string;
          member_id?: string;
          online?: boolean;
          open_to?: string[];
          role?: string;
          skills?: string[];
          tier?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      resources: {
        Row: {
          badge: string | null;
          category: string;
          created_at: string;
          downloads: number;
          formats: string[];
          id: string;
          includes: string[];
          license: string;
          price: number;
          rating: number;
          slug: string;
          summary: string;
          title: string;
          updated_label: string;
        };
        Insert: {
          badge?: string | null;
          category: string;
          created_at?: string;
          downloads?: number;
          formats?: string[];
          id?: string;
          includes?: string[];
          license: string;
          price: number;
          rating?: number;
          slug: string;
          summary: string;
          title: string;
          updated_label: string;
        };
        Update: {
          badge?: string | null;
          category?: string;
          created_at?: string;
          downloads?: number;
          formats?: string[];
          id?: string;
          includes?: string[];
          license?: string;
          price?: number;
          rating?: number;
          slug?: string;
          summary?: string;
          title?: string;
          updated_label?: string;
        };
        Relationships: [];
      };
      saved_tools: {
        Row: {
          created_at: string;
          id: string;
          tool_slug: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          tool_slug: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          tool_slug?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      service_events: {
        Row: {
          actor_id: string | null;
          actor_label: string;
          created_at: string;
          id: string;
          note: string;
          service_request_id: string;
          status: string;
        };
        Insert: {
          actor_id?: string | null;
          actor_label?: string;
          created_at?: string;
          id?: string;
          note?: string;
          service_request_id: string;
          status: string;
        };
        Update: {
          actor_id?: string | null;
          actor_label?: string;
          created_at?: string;
          id?: string;
          note?: string;
          service_request_id?: string;
          status?: string;
        };
        Relationships: [];
      };
      service_requests: {
        Row: {
          company: string | null;
          created_at: string;
          email: string;
          id: string;
          internal_notes: string;
          name: string;
          notes: string;
          partner_id: string | null;
          partner_name: string | null;
          phone: string | null;
          quoted_amount: number | null;
          service_name: string;
          service_slug: string;
          status: string;
          user_id: string | null;
        };
        Insert: {
          company?: string | null;
          created_at?: string;
          email: string;
          id?: string;
          internal_notes?: string;
          name: string;
          notes?: string;
          partner_id?: string | null;
          partner_name?: string | null;
          phone?: string | null;
          quoted_amount?: number | null;
          service_name: string;
          service_slug: string;
          status?: string;
          user_id?: string | null;
        };
        Update: {
          company?: string | null;
          created_at?: string;
          email?: string;
          id?: string;
          internal_notes?: string;
          name?: string;
          notes?: string;
          partner_id?: string | null;
          partner_name?: string | null;
          phone?: string | null;
          quoted_amount?: number | null;
          service_name?: string;
          service_slug?: string;
          status?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      services: {
        Row: {
          category: string;
          created_at: string;
          deliverables: string[];
          id: string;
          name: string;
          popular: boolean;
          price: number;
          price_unit: string;
          provider: string;
          slug: string;
          summary: string;
          tier: string;
          timeline: string;
        };
        Insert: {
          category: string;
          created_at?: string;
          deliverables?: string[];
          id?: string;
          name: string;
          popular?: boolean;
          price: number;
          price_unit: string;
          provider: string;
          slug: string;
          summary: string;
          tier: string;
          timeline: string;
        };
        Update: {
          category?: string;
          created_at?: string;
          deliverables?: string[];
          id?: string;
          name?: string;
          popular?: boolean;
          price?: number;
          price_unit?: string;
          provider?: string;
          slug?: string;
          summary?: string;
          tier?: string;
          timeline?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          allow_theme_toggle: boolean;
          announcement_enabled: boolean;
          announcement_text: string;
          contact_email: string;
          default_theme: string;
          enable_marketplace: boolean;
          enable_membership: boolean;
          enable_network: boolean;
          enable_services: boolean;
          enable_tools: boolean;
          id: string;
          maintenance_mode: boolean;
          payment_instructions: string;
          site_name: string;
          support_city: string;
          tagline: string;
          updated_at: string;
          upi_id: string;
          upi_payee_name: string;
          whatsapp_number: string;
        };
        Insert: {
          allow_theme_toggle?: boolean;
          announcement_enabled?: boolean;
          announcement_text?: string;
          contact_email?: string;
          default_theme?: string;
          enable_marketplace?: boolean;
          enable_membership?: boolean;
          enable_network?: boolean;
          enable_services?: boolean;
          enable_tools?: boolean;
          id?: string;
          maintenance_mode?: boolean;
          payment_instructions?: string;
          site_name?: string;
          support_city?: string;
          tagline?: string;
          updated_at?: string;
          upi_id?: string;
          upi_payee_name?: string;
          whatsapp_number?: string;
        };
        Update: {
          allow_theme_toggle?: boolean;
          announcement_enabled?: boolean;
          announcement_text?: string;
          contact_email?: string;
          default_theme?: string;
          enable_marketplace?: boolean;
          enable_membership?: boolean;
          enable_network?: boolean;
          enable_services?: boolean;
          enable_tools?: boolean;
          id?: string;
          maintenance_mode?: boolean;
          payment_instructions?: string;
          site_name?: string;
          support_city?: string;
          tagline?: string;
          updated_at?: string;
          upi_id?: string;
          upi_payee_name?: string;
          whatsapp_number?: string;
        };
        Relationships: [];
      };
      tools: {
        Row: {
          affiliate: boolean;
          best_for: string[];
          category: string;
          created_at: string;
          features: string[];
          id: string;
          name: string;
          pricing: string;
          pricing_detail: string;
          rating: number;
          slug: string;
          tagline: string;
          url: string;
          users_label: string;
        };
        Insert: {
          affiliate?: boolean;
          best_for?: string[];
          category: string;
          created_at?: string;
          features?: string[];
          id?: string;
          name: string;
          pricing: string;
          pricing_detail: string;
          rating?: number;
          slug: string;
          tagline: string;
          url: string;
          users_label: string;
        };
        Update: {
          affiliate?: boolean;
          best_for?: string[];
          category?: string;
          created_at?: string;
          features?: string[];
          id?: string;
          name?: string;
          pricing?: string;
          pricing_detail?: string;
          rating?: number;
          slug?: string;
          tagline?: string;
          url?: string;
          users_label?: string;
        };
        Relationships: [];
      };
      venue_checkins: {
        Row: {
          active: boolean;
          checked_in_at: string;
          id: string;
          user_id: string;
          venue_slug: string;
        };
        Insert: {
          active?: boolean;
          checked_in_at?: string;
          id?: string;
          user_id: string;
          venue_slug: string;
        };
        Update: {
          active?: boolean;
          checked_in_at?: string;
          id?: string;
          user_id?: string;
          venue_slug?: string;
        };
        Relationships: [];
      };
      venues: {
        Row: {
          address: string;
          capacity: number;
          city: string;
          created_at: string;
          hours: string;
          id: string;
          image: string;
          name: string;
          neighborhood: string;
          perks: string[];
          present: number;
          slug: string;
          type: string;
          wifi_mbps: number;
        };
        Insert: {
          address: string;
          capacity: number;
          city: string;
          created_at?: string;
          hours: string;
          id?: string;
          image: string;
          name: string;
          neighborhood: string;
          perks?: string[];
          present?: number;
          slug: string;
          type: string;
          wifi_mbps?: number;
        };
        Update: {
          address?: string;
          capacity?: number;
          city?: string;
          created_at?: string;
          hours?: string;
          id?: string;
          image?: string;
          name?: string;
          neighborhood?: string;
          perks?: string[];
          present?: number;
          slug?: string;
          type?: string;
          wifi_mbps?: number;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      checkout_cart: {
        Args: Record<PropertyKey, never>;
        Returns: string;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
