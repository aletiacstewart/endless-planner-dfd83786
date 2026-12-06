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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_events: {
        Row: {
          created_at: string
          detail: NonNullable<Json>
          email: string | null
          id: string
          kind: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: NonNullable<Json>
          email?: string | null
          id?: string
          kind: string
          user_id: string
        }
        Update: {
          created_at?: string
          detail?: NonNullable<Json>
          email?: string | null
          id?: string
          kind?: string
          user_id?: string
        }
        Relationships: []
      }
      app_user_connections: {
        Row: {
          connection_key_ciphertext: string
          connector_id: string
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          connection_key_ciphertext: string
          connector_id: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          connection_key_ciphertext?: string
          connector_id?: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      booth_items: {
        Row: {
          created_at: string
          id: string
          org_id: string
          price_cents: number
          sku: string
          stock_qty: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          org_id: string
          price_cents: number
          sku: string
          stock_qty?: number
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          org_id?: string
          price_cents?: number
          sku?: string
          stock_qty?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "booth_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      booth_sales: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          items: NonNullable<Json>
          org_id: string
          payment_method: string
          stripe_session_id: string | null
          total_cents: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          items?: NonNullable<Json>
          org_id: string
          payment_method?: string
          stripe_session_id?: string | null
          total_cents?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          items?: NonNullable<Json>
          org_id?: string
          payment_method?: string
          stripe_session_id?: string | null
          total_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "booth_sales_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_kits: {
        Row: {
          accent_color: string
          id: string
          logo_url: string | null
          org_id: string
          primary_color: string
          surface_color: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          id?: string
          logo_url?: string | null
          org_id: string
          primary_color?: string
          surface_color?: string
          updated_at?: string
        }
        Update: {
          accent_color?: string
          id?: string
          logo_url?: string | null
          org_id?: string
          primary_color?: string
          surface_color?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "brand_kits_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_feed_tokens: {
        Row: {
          created_at: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          token: string
          user_id: string
        }
        Update: {
          created_at?: string
          token?: string
          user_id?: string
        }
        Relationships: []
      }
      care_onboarding_tasks: {
        Row: {
          client_name: string
          created_at: string
          done: boolean
          id: string
          org_id: string
          task: string
        }
        ComputedFields: never
        Insert: {
          client_name: string
          created_at?: string
          done?: boolean
          id?: string
          org_id: string
          task: string
        }
        Update: {
          client_name?: string
          created_at?: string
          done?: boolean
          id?: string
          org_id?: string
          task?: string
        }
        Relationships: [
          {
            foreignKeyName: "care_onboarding_tasks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      care_tickets: {
        Row: {
          client_email: string | null
          client_name: string | null
          created_at: string
          details: string | null
          id: string
          org_id: string
          priority: string
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_email?: string | null
          client_name?: string | null
          created_at?: string
          details?: string | null
          id?: string
          org_id: string
          priority?: string
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          client_email?: string | null
          client_name?: string | null
          created_at?: string
          details?: string | null
          id?: string
          org_id?: string
          priority?: string
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "care_tickets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      device_activations: {
        Row: {
          created_at: string
          device_id: string
          id: string
          unlock_code: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: string
          id?: string
          unlock_code: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          device_id?: string
          id?: string
          unlock_code?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      google_sync_state: {
        Row: {
          google_email: string | null
          last_result: Json | null
          last_sync_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          google_email?: string | null
          last_result?: Json | null
          last_sync_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          google_email?: string | null
          last_result?: Json | null
          last_sync_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      organization_members: {
        Row: {
          created_at: string
          id: string
          org_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          org_id: string
          role?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          org_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          name: string
          plan_tier: string
          promo_code: string | null
          slug: string
          stripe_account_id: string | null
          stripe_charges_enabled: boolean
          stripe_connected_at: string | null
          stripe_customer_id: string | null
          stripe_details_submitted: boolean
          stripe_payouts_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          plan_tier?: string
          promo_code?: string | null
          slug: string
          stripe_account_id?: string | null
          stripe_charges_enabled?: boolean
          stripe_connected_at?: string | null
          stripe_customer_id?: string | null
          stripe_details_submitted?: boolean
          stripe_payouts_enabled?: boolean
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          plan_tier?: string
          promo_code?: string | null
          slug?: string
          stripe_account_id?: string | null
          stripe_charges_enabled?: boolean
          stripe_connected_at?: string | null
          stripe_customer_id?: string | null
          stripe_details_submitted?: boolean
          stripe_payouts_enabled?: boolean
        }
        Relationships: []
      }
      pack_purchases: {
        Row: {
          created_at: string
          email: string
          environment: string
          id: string
          pack_id: string
          stripe_session_id: string | null
          unlock_code: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          environment?: string
          id?: string
          pack_id: string
          stripe_session_id?: string | null
          unlock_code: string
        }
        Update: {
          created_at?: string
          email?: string
          environment?: string
          id?: string
          pack_id?: string
          stripe_session_id?: string | null
          unlock_code?: string
        }
        Relationships: []
      }
      planner_entries: {
        Row: {
          client_created_at: number
          client_updated_at: number
          created_at: string
          deleted_at: string | null
          id: string
          page_type: string
          title: string | null
          updated_at: string
          user_id: string
          values: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          client_created_at: number
          client_updated_at: number
          created_at?: string
          deleted_at?: string | null
          id: string
          page_type: string
          title?: string | null
          updated_at?: string
          user_id: string
          values?: NonNullable<Json>
        }
        Update: {
          client_created_at?: number
          client_updated_at?: number
          created_at?: string
          deleted_at?: string | null
          id?: string
          page_type?: string
          title?: string | null
          updated_at?: string
          user_id?: string
          values?: NonNullable<Json>
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          timezone: string | null
          updated_at: string
          user_id: string
          welcomed_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          timezone?: string | null
          updated_at?: string
          user_id: string
          welcomed_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          timezone?: string | null
          updated_at?: string
          user_id?: string
          welcomed_at?: string | null
        }
        Relationships: []
      }
      purchases: {
        Row: {
          created_at: string
          email: string
          environment: string
          id: string
          planner_id: string
          stripe_session_id: string | null
          unlock_code: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          environment?: string
          id?: string
          planner_id: string
          stripe_session_id?: string | null
          unlock_code: string
        }
        Update: {
          created_at?: string
          email?: string
          environment?: string
          id?: string
          planner_id?: string
          stripe_session_id?: string | null
          unlock_code?: string
        }
        Relationships: []
      }
      reminder_preferences: {
        Row: {
          last_digest_date: string | null
          morning_digest: boolean
          timezone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          last_digest_date?: string | null
          morning_digest?: boolean
          timezone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          last_digest_date?: string | null
          morning_digest?: boolean
          timezone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      signal_campaigns: {
        Row: {
          channel: string
          created_at: string
          email_body: string | null
          id: string
          name: string
          org_id: string
          sms_body: string | null
          status: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          email_body?: string | null
          id?: string
          name: string
          org_id: string
          sms_body?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          channel?: string
          created_at?: string
          email_body?: string | null
          id?: string
          name?: string
          org_id?: string
          sms_body?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "signal_campaigns_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      signal_contacts: {
        Row: {
          created_at: string
          email: string | null
          email_opt_in: boolean
          id: string
          name: string | null
          org_id: string
          phone: string | null
          sms_opt_in: boolean
          source: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          email_opt_in?: boolean
          id?: string
          name?: string | null
          org_id: string
          phone?: string | null
          sms_opt_in?: boolean
          source?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          email_opt_in?: boolean
          id?: string
          name?: string | null
          org_id?: string
          phone?: string | null
          sms_opt_in?: boolean
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "signal_contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      stash_assets: {
        Row: {
          category: string
          created_at: string
          file_url: string
          id: string
          org_id: string
          size_bytes: number
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          file_url: string
          id?: string
          org_id: string
          size_bytes?: number
          title: string
        }
        Update: {
          category?: string
          created_at?: string
          file_url?: string
          id?: string
          org_id?: string
          size_bytes?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "stash_assets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          email: string | null
          environment: string
          id: string
          price_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          email?: string | null
          environment?: string
          id?: string
          price_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          email?: string | null
          environment?: string
          id?: string
          price_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_packs: {
        Row: {
          pack_id: string
          unlock_code: string | null
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          pack_id: string
          unlock_code?: string | null
          unlocked_at?: string
          user_id: string
        }
        Update: {
          pack_id?: string
          unlock_code?: string | null
          unlocked_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_planner_unlocks: {
        Row: {
          planner_id: string
          unlock_code: string
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          planner_id: string
          unlock_code: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          planner_id?: string
          unlock_code?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_settings: {
        Row: {
          client_updated_at: number
          cover_id: string
          created_at: string
          data: NonNullable<Json>
          onboarded: boolean
          owner_name: string
          planner_name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_updated_at?: number
          cover_id?: string
          created_at?: string
          data?: NonNullable<Json>
          onboarded?: boolean
          owner_name?: string
          planner_name?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          client_updated_at?: number
          cover_id?: string
          created_at?: string
          data?: NonNullable<Json>
          onboarded?: boolean
          owner_name?: string
          planner_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_org_member_by_email: {
        Args: { _email: string; _org_id: string; _role: string }
        Returns: string
      }
      create_organization: {
        Args: { _name: string; _slug: string }
        Returns: string
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_org_manager: { Args: { _org_id: string }; Returns: boolean }
      is_org_member: { Args: { _org_id: string }; Returns: boolean }
      link_user_purchases: { Args: Record<PropertyKey, never>; Returns: Json }
      list_org_members: {
        Args: { _org_id: string }
        Returns: {
          created_at: string
          email: string
          id: string
          role: string
          user_id: string
        }[]
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      record_booth_card_sale: {
        Args: {
          _created_by: string
          _items: Json
          _org_id: string
          _session_id: string
        }
        Returns: string
      }
      record_booth_sale: {
        Args: { _items: Json; _org_id: string; _payment_method: string }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "tester"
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
    Enums: {
      app_role: ["admin", "moderator", "user", "tester"],
    },
  },
} as const
