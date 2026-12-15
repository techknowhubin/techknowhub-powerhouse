export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          id: string
          target_id: string
          target_table: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_id: string
          target_table: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_id?: string
          target_table?: string
        }
        Relationships: []
      }
      cart_items: {
        Row: {
          created_at: string
          id: string
          quantity: number
          resource_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          quantity?: number
          resource_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          quantity?: number
          resource_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cart_items_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      cities: {
        Row: {
          active: boolean
          city_code: string
          created_at: string
          id: string
          launch_date: string | null
          name: string
          sort_order: number
          state: string
          state_code: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          city_code: string
          created_at?: string
          id: string
          launch_date?: string | null
          name: string
          sort_order?: number
          state: string
          state_code: string
        }
        Update: {
          active?: boolean
          city_code?: string
          created_at?: string
          id?: string
          launch_date?: string | null
          name?: string
          sort_order?: number
          state?: string
          state_code?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          city: string | null
          created_at: string
          email: string
          id: string
          message: string
          name: string
          status: string
          topic: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          status?: string
          topic?: string
          user_id?: string | null
        }
        Update: {
          city?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          status?: string
          topic?: string
          user_id?: string | null
        }
        Relationships: []
      }
      directory_members: {
        Row: {
          bio: string
          city: string
          created_at: string
          id: string
          member_id: string
          name: string
          online: boolean
          open_to: string[]
          role: string
          skills: string[]
          tier: string
        }
        ComputedFields: never
        Insert: {
          bio?: string
          city: string
          created_at?: string
          id?: string
          member_id: string
          name: string
          online?: boolean
          open_to?: string[]
          role: string
          skills?: string[]
          tier: string
        }
        Update: {
          bio?: string
          city?: string
          created_at?: string
          id?: string
          member_id?: string
          name?: string
          online?: boolean
          open_to?: string[]
          role?: string
          skills?: string[]
          tier?: string
        }
        Relationships: []
      }
      idea_interests: {
        Row: {
          created_at: string
          id: string
          idea_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          idea_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          idea_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "idea_interests_idea_id_fkey"
            columns: ["idea_id"]
            isOneToOne: false
            referencedRelation: "ideas"
            referencedColumns: ["id"]
          },
        ]
      }
      ideas: {
        Row: {
          author_id: string | null
          city: string
          created_at: string
          hot: boolean
          id: string
          interested: number
          looking_for: string[]
          posted_by_member_id: string
          posted_by_name: string
          posted_by_role: string
          posted_days_ago: number
          slug: string
          stage: string
          summary: string
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          city: string
          created_at?: string
          hot?: boolean
          id?: string
          interested?: number
          looking_for?: string[]
          posted_by_member_id: string
          posted_by_name: string
          posted_by_role: string
          posted_days_ago?: number
          slug: string
          stage: string
          summary: string
          title: string
          type: string
        }
        Update: {
          author_id?: string | null
          city?: string
          created_at?: string
          hot?: boolean
          id?: string
          interested?: number
          looking_for?: string[]
          posted_by_member_id?: string
          posted_by_name?: string
          posted_by_role?: string
          posted_days_ago?: number
          slug?: string
          stage?: string
          summary?: string
          title?: string
          type?: string
        }
        Relationships: []
      }
      intro_requests: {
        Row: {
          created_at: string
          id: string
          idea_id: string | null
          idea_title: string | null
          message: string
          recipient_member_id: string
          recipient_name: string
          request_type: string
          sender_id: string
          sender_member_id: string
          sender_name: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          idea_id?: string | null
          idea_title?: string | null
          message: string
          recipient_member_id: string
          recipient_name: string
          request_type?: string
          sender_id: string
          sender_member_id: string
          sender_name: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          idea_id?: string | null
          idea_title?: string | null
          message?: string
          recipient_member_id?: string
          recipient_name?: string
          request_type?: string
          sender_id?: string
          sender_member_id?: string
          sender_name?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "intro_requests_idea_id_fkey"
            columns: ["idea_id"]
            isOneToOne: false
            referencedRelation: "ideas"
            referencedColumns: ["id"]
          },
        ]
      }
      membership_requests: {
        Row: {
          amount: number
          billing_cycle: string
          created_at: string
          id: string
          invoice_url: string | null
          payment_reference: string | null
          requested_tier: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          billing_cycle?: string
          created_at?: string
          id?: string
          invoice_url?: string | null
          payment_reference?: string | null
          requested_tier: string
          status?: string
          user_id: string
        }
        Update: {
          amount?: number
          billing_cycle?: string
          created_at?: string
          id?: string
          invoice_url?: string | null
          payment_reference?: string | null
          requested_tier?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          quantity: number
          resource_id: string
          title: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          order_id: string
          quantity?: number
          resource_id: string
          title: string
          unit_price: number
        }
        Update: {
          id?: string
          order_id?: string
          quantity?: number
          resource_id?: string
          title?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string
          currency: string
          id: string
          invoice_url: string | null
          payment_method: string
          payment_reference: string | null
          status: string
          total_amount: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          id?: string
          invoice_url?: string | null
          payment_method?: string
          payment_reference?: string | null
          status?: string
          total_amount: number
          user_id: string
        }
        Update: {
          created_at?: string
          currency?: string
          id?: string
          invoice_url?: string | null
          payment_method?: string
          payment_reference?: string | null
          status?: string
          total_amount?: number
          user_id?: string
        }
        Relationships: []
      }
      partner_users: {
        Row: {
          created_at: string
          id: string
          partner_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          partner_id: string
          role?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          partner_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_users_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partners: {
        Row: {
          categories: string[]
          city: string
          contact_email: string
          contact_phone: string | null
          created_at: string
          id: string
          name: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          categories?: string[]
          city?: string
          contact_email: string
          contact_phone?: string | null
          created_at?: string
          id?: string
          name: string
          verified?: boolean
        }
        Update: {
          categories?: string[]
          city?: string
          contact_email?: string
          contact_phone?: string | null
          created_at?: string
          id?: string
          name?: string
          verified?: boolean
        }
        Relationships: []
      }
      plan_entitlements: {
        Row: {
          entitlement_key: string
          plan_code: string
          value_json: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          entitlement_key: string
          plan_code: string
          value_json: NonNullable<Json>
        }
        Update: {
          entitlement_key?: string
          plan_code?: string
          value_json?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "plan_entitlements_plan_code_fkey"
            columns: ["plan_code"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["code"]
          },
        ]
      }
      plans: {
        Row: {
          active: boolean
          code: string
          monthly_price_inr: number
          yearly_price_inr: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          monthly_price_inr: number
          yearly_price_inr: number
        }
        Update: {
          active?: boolean
          code?: string
          monthly_price_inr?: number
          yearly_price_inr?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          bio: string
          city: string
          created_at: string
          full_name: string
          id: string
          member_id: string
          online: boolean
          open_to: string[]
          profile_visibility: string
          role: string
          skills: string[]
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string
          city?: string
          created_at?: string
          full_name?: string
          id: string
          member_id: string
          online?: boolean
          open_to?: string[]
          profile_visibility?: string
          role?: string
          skills?: string[]
          tier?: string
          updated_at?: string
        }
        Update: {
          bio?: string
          city?: string
          created_at?: string
          full_name?: string
          id?: string
          member_id?: string
          online?: boolean
          open_to?: string[]
          profile_visibility?: string
          role?: string
          skills?: string[]
          tier?: string
          updated_at?: string
        }
        Relationships: []
      }
      resources: {
        Row: {
          badge: string | null
          category: string
          created_at: string
          downloads: number
          formats: string[]
          id: string
          includes: string[]
          license: string
          price: number
          rating: number
          slug: string
          summary: string
          title: string
          updated_label: string
        }
        ComputedFields: never
        Insert: {
          badge?: string | null
          category: string
          created_at?: string
          downloads?: number
          formats?: string[]
          id?: string
          includes?: string[]
          license: string
          price: number
          rating?: number
          slug: string
          summary: string
          title: string
          updated_label: string
        }
        Update: {
          badge?: string | null
          category?: string
          created_at?: string
          downloads?: number
          formats?: string[]
          id?: string
          includes?: string[]
          license?: string
          price?: number
          rating?: number
          slug?: string
          summary?: string
          title?: string
          updated_label?: string
        }
        Relationships: []
      }
      saved_tools: {
        Row: {
          created_at: string
          id: string
          tool_slug: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          tool_slug: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          tool_slug?: string
          user_id?: string
        }
        Relationships: []
      }
      service_events: {
        Row: {
          actor_id: string | null
          actor_label: string
          created_at: string
          id: string
          note: string
          service_request_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          actor_label?: string
          created_at?: string
          id?: string
          note?: string
          service_request_id: string
          status: string
        }
        Update: {
          actor_id?: string | null
          actor_label?: string
          created_at?: string
          id?: string
          note?: string
          service_request_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_events_service_request_id_fkey"
            columns: ["service_request_id"]
            isOneToOne: false
            referencedRelation: "service_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      service_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          sender_id: string
          sender_name: string
          sender_role: string
          service_request_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          sender_id: string
          sender_name: string
          sender_role: string
          service_request_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          sender_id?: string
          sender_name?: string
          sender_role?: string
          service_request_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_messages_service_request_id_fkey"
            columns: ["service_request_id"]
            isOneToOne: false
            referencedRelation: "service_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      service_requests: {
        Row: {
          company: string | null
          created_at: string
          email: string
          id: string
          internal_notes: string
          name: string
          notes: string
          partner_id: string | null
          partner_name: string | null
          phone: string | null
          quoted_amount: number | null
          service_name: string
          service_slug: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          id?: string
          internal_notes?: string
          name: string
          notes?: string
          partner_id?: string | null
          partner_name?: string | null
          phone?: string | null
          quoted_amount?: number | null
          service_name: string
          service_slug: string
          status?: string
          user_id?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          internal_notes?: string
          name?: string
          notes?: string
          partner_id?: string | null
          partner_name?: string | null
          phone?: string | null
          quoted_amount?: number | null
          service_name?: string
          service_slug?: string
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_requests_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          category: string
          created_at: string
          deliverables: string[]
          id: string
          name: string
          popular: boolean
          price: number
          price_unit: string
          provider: string
          slug: string
          summary: string
          tier: string
          timeline: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          deliverables?: string[]
          id?: string
          name: string
          popular?: boolean
          price: number
          price_unit: string
          provider: string
          slug: string
          summary: string
          tier: string
          timeline: string
        }
        Update: {
          category?: string
          created_at?: string
          deliverables?: string[]
          id?: string
          name?: string
          popular?: boolean
          price?: number
          price_unit?: string
          provider?: string
          slug?: string
          summary?: string
          tier?: string
          timeline?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          allow_theme_toggle: boolean
          announcement_enabled: boolean
          announcement_text: string
          contact_email: string
          default_theme: string
          enable_marketplace: boolean
          enable_membership: boolean
          enable_network: boolean
          enable_services: boolean
          enable_tools: boolean
          id: string
          maintenance_mode: boolean
          payment_instructions: string
          site_name: string
          support_city: string
          tagline: string
          updated_at: string
          upi_id: string
          upi_payee_name: string
          whatsapp_number: string
        }
        ComputedFields: never
        Insert: {
          allow_theme_toggle?: boolean
          announcement_enabled?: boolean
          announcement_text?: string
          contact_email?: string
          default_theme?: string
          enable_marketplace?: boolean
          enable_membership?: boolean
          enable_network?: boolean
          enable_services?: boolean
          enable_tools?: boolean
          id?: string
          maintenance_mode?: boolean
          payment_instructions?: string
          site_name?: string
          support_city?: string
          tagline?: string
          updated_at?: string
          upi_id?: string
          upi_payee_name?: string
          whatsapp_number?: string
        }
        Update: {
          allow_theme_toggle?: boolean
          announcement_enabled?: boolean
          announcement_text?: string
          contact_email?: string
          default_theme?: string
          enable_marketplace?: boolean
          enable_membership?: boolean
          enable_network?: boolean
          enable_services?: boolean
          enable_tools?: boolean
          id?: string
          maintenance_mode?: boolean
          payment_instructions?: string
          site_name?: string
          support_city?: string
          tagline?: string
          updated_at?: string
          upi_id?: string
          upi_payee_name?: string
          whatsapp_number?: string
        }
        Relationships: []
      }
      tools: {
        Row: {
          affiliate: boolean
          best_for: string[]
          category: string
          created_at: string
          features: string[]
          id: string
          name: string
          pricing: string
          pricing_detail: string
          rating: number
          slug: string
          tagline: string
          url: string
          users_label: string
        }
        ComputedFields: never
        Insert: {
          affiliate?: boolean
          best_for?: string[]
          category: string
          created_at?: string
          features?: string[]
          id?: string
          name: string
          pricing: string
          pricing_detail: string
          rating?: number
          slug: string
          tagline: string
          url: string
          users_label: string
        }
        Update: {
          affiliate?: boolean
          best_for?: string[]
          category?: string
          created_at?: string
          features?: string[]
          id?: string
          name?: string
          pricing?: string
          pricing_detail?: string
          rating?: number
          slug?: string
          tagline?: string
          url?: string
          users_label?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: string
          scope: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: string
          scope?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: string
          scope?: string
          user_id?: string
        }
        Relationships: []
      }
      venue_checkins: {
        Row: {
          active: boolean
          checked_in_at: string
          id: string
          user_id: string
          venue_slug: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          checked_in_at?: string
          id?: string
          user_id: string
          venue_slug: string
        }
        Update: {
          active?: boolean
          checked_in_at?: string
          id?: string
          user_id?: string
          venue_slug?: string
        }
        Relationships: []
      }
      venues: {
        Row: {
          address: string
          capacity: number
          city: string
          created_at: string
          hours: string
          id: string
          image: string
          name: string
          neighborhood: string
          perks: string[]
          present: number
          slug: string
          type: string
          wifi_mbps: number
        }
        ComputedFields: never
        Insert: {
          address: string
          capacity: number
          city: string
          created_at?: string
          hours: string
          id?: string
          image: string
          name: string
          neighborhood: string
          perks?: string[]
          present?: number
          slug: string
          type: string
          wifi_mbps?: number
        }
        Update: {
          address?: string
          capacity?: number
          city?: string
          created_at?: string
          hours?: string
          id?: string
          image?: string
          name?: string
          neighborhood?: string
          perks?: string[]
          present?: number
          slug?: string
          type?: string
          wifi_mbps?: number
        }
        Relationships: []
      }
    }
    Views: {
      public_profiles: {
        Row: {
          bio: string | null
          city: string | null
          created_at: string | null
          full_name: string | null
          id: string | null
          member_id: string | null
          online: boolean | null
          open_to: string[] | null
          profile_visibility: string | null
          role: string | null
          skills: string[] | null
          tier: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          city?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string | null
          member_id?: string | null
          online?: boolean | null
          open_to?: string[] | null
          profile_visibility?: string | null
          role?: string | null
          skills?: string[] | null
          tier?: string | null
        }
        Update: {
          bio?: string | null
          city?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string | null
          member_id?: string | null
          online?: boolean | null
          open_to?: string[] | null
          profile_visibility?: string | null
          role?: string | null
          skills?: string[] | null
          tier?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      checkout_cart: { Args: Record<PropertyKey, never>; Returns: string }
      founder_respond_service_request: {
        Args: { p_action: string; p_note?: string; p_request_id: string }
        Returns: undefined
      }
      get_my_entitlements: { Args: Record<PropertyKey, never>; Returns: Json }
      has_role: { Args: { target_role: string }; Returns: boolean }
      is_partner_member: { Args: { p_partner_id: string }; Returns: boolean }
      is_staff: { Args: Record<PropertyKey, never>; Returns: boolean }
      partner_update_service_request: {
        Args: {
          p_note?: string
          p_quoted_amount?: number
          p_request_id: string
          p_status: string
        }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

