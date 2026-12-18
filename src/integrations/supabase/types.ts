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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_audit_logs: {
        Row: {
          action: string
          admin_user_id: string | null
          after_value: Json | null
          before_value: Json | null
          created_at: string
          id: string
          ip_address: string | null
          metadata: Json | null
          target_id: string | null
          target_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_user_id?: string | null
          after_value?: Json | null
          before_value?: Json | null
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          admin_user_id?: string | null
          after_value?: Json | null
          before_value?: Json | null
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_audit_logs_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_broadcast_recipients: {
        Row: {
          broadcast_id: string
          channel: string
          created_at: string
          delivered_at: string | null
          error: string | null
          id: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          broadcast_id: string
          channel?: string
          created_at?: string
          delivered_at?: string | null
          error?: string | null
          id?: string
          status?: string
          user_id?: string | null
        }
        Update: {
          broadcast_id?: string
          channel?: string
          created_at?: string
          delivered_at?: string | null
          error?: string | null
          id?: string
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_broadcast_recipients_broadcast_id_fkey"
            columns: ["broadcast_id"]
            isOneToOne: false
            referencedRelation: "admin_broadcasts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_broadcast_recipients_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_broadcasts: {
        Row: {
          audience: string
          body: string
          channel: string
          created_at: string
          created_by: string | null
          id: string
          recipient_count: number
          scheduled_at: string | null
          sent_at: string | null
          sent_by_user_id: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string
          body: string
          channel?: string
          created_at?: string
          created_by?: string | null
          id?: string
          recipient_count?: number
          scheduled_at?: string | null
          sent_at?: string | null
          sent_by_user_id?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string
          body?: string
          channel?: string
          created_at?: string
          created_by?: string | null
          id?: string
          recipient_count?: number
          scheduled_at?: string | null
          sent_at?: string | null
          sent_by_user_id?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_broadcasts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_broadcasts_sent_by_user_id_fkey"
            columns: ["sent_by_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_integrations: {
        Row: {
          agent_id: string
          api_key: string | null
          connected_at: string | null
          created_at: string | null
          id: string
          last_error: string | null
          last_synced_at: string | null
          platform: string
          sync_status: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          api_key?: string | null
          connected_at?: string | null
          created_at?: string | null
          id?: string
          last_error?: string | null
          last_synced_at?: string | null
          platform: string
          sync_status?: string | null
        }
        Update: {
          agent_id?: string
          api_key?: string | null
          connected_at?: string | null
          created_at?: string | null
          id?: string
          last_error?: string | null
          last_synced_at?: string | null
          platform?: string
          sync_status?: string | null
        }
        Relationships: []
      }
      app_reviews: {
        Row: {
          comment: string
          created_at: string
          email: string | null
          id: string
          is_published: boolean
          name: string
          rating: number
          role: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          comment: string
          created_at?: string
          email?: string | null
          id?: string
          is_published?: boolean
          name: string
          rating: number
          role?: string | null
          title?: string | null
        }
        Update: {
          comment?: string
          created_at?: string
          email?: string | null
          id?: string
          is_published?: boolean
          name?: string
          rating?: number
          role?: string | null
          title?: string | null
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      appointments: {
        Row: {
          cancellation_fee_cents: number | null
          cancellation_fee_checkout_session_id: string | null
          cancellation_fee_payment_intent_id: string | null
          cancellation_fee_status: string | null
          cancelled_at: string | null
          completed_at: string | null
          created_at: string
          deposit_amount_cents: number | null
          deposit_checkout_session_id: string | null
          deposit_payment_intent_id: string | null
          deposit_status: string | null
          description: string | null
          estimated_price: number | null
          final_price: number | null
          home_id: string | null
          id: string
          is_recurring: boolean | null
          job_size: Database["public"]["Enums"]["job_size"] | null
          job_summary: string | null
          notes: string | null
          provider_diagnosis: string | null
          provider_id: string
          recurring_frequency: string | null
          reschedule_count: number
          scheduled_date: string
          scheduled_time: string | null
          service_id: string | null
          service_name: string
          status: Database["public"]["Enums"]["appointment_status"] | null
          status_history: string | null
          updated_at: string
          urgency: Database["public"]["Enums"]["urgency"] | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          cancellation_fee_cents?: number | null
          cancellation_fee_checkout_session_id?: string | null
          cancellation_fee_payment_intent_id?: string | null
          cancellation_fee_status?: string | null
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          deposit_amount_cents?: number | null
          deposit_checkout_session_id?: string | null
          deposit_payment_intent_id?: string | null
          deposit_status?: string | null
          description?: string | null
          estimated_price?: number | null
          final_price?: number | null
          home_id?: string | null
          id?: string
          is_recurring?: boolean | null
          job_size?: Database["public"]["Enums"]["job_size"] | null
          job_summary?: string | null
          notes?: string | null
          provider_diagnosis?: string | null
          provider_id: string
          recurring_frequency?: string | null
          reschedule_count?: number
          scheduled_date: string
          scheduled_time?: string | null
          service_id?: string | null
          service_name: string
          status?: Database["public"]["Enums"]["appointment_status"] | null
          status_history?: string | null
          updated_at?: string
          urgency?: Database["public"]["Enums"]["urgency"] | null
          user_id?: string | null
        }
        Update: {
          cancellation_fee_cents?: number | null
          cancellation_fee_checkout_session_id?: string | null
          cancellation_fee_payment_intent_id?: string | null
          cancellation_fee_status?: string | null
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          deposit_amount_cents?: number | null
          deposit_checkout_session_id?: string | null
          deposit_payment_intent_id?: string | null
          deposit_status?: string | null
          description?: string | null
          estimated_price?: number | null
          final_price?: number | null
          home_id?: string | null
          id?: string
          is_recurring?: boolean | null
          job_size?: Database["public"]["Enums"]["job_size"] | null
          job_summary?: string | null
          notes?: string | null
          provider_diagnosis?: string | null
          provider_id?: string
          recurring_frequency?: string | null
          reschedule_count?: number
          scheduled_date?: string
          scheduled_time?: string | null
          service_id?: string | null
          service_name?: string
          status?: Database["public"]["Enums"]["appointment_status"] | null
          status_history?: string | null
          updated_at?: string
          urgency?: Database["public"]["Enums"]["urgency"] | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointments_home_id_homes_id_fk"
            columns: ["home_id"]
            isOneToOne: false
            referencedRelation: "homes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_service_id_services_id_fk"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_user_id_users_id_fk"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_links: {
        Row: {
          availability_rules: string | null
          brand_color: string | null
          confirmation_message: string | null
          created_at: string
          custom_description: string | null
          custom_title: string | null
          deposit_amount: number | null
          deposit_percentage: number | null
          deposit_required: boolean | null
          id: string
          instant_booking: boolean | null
          intake_questions: string | null
          is_active: boolean | null
          logo_url: string | null
          provider_id: string
          service_catalog: string | null
          show_pricing: boolean | null
          slug: string
          status: Database["public"]["Enums"]["booking_link_status"] | null
          updated_at: string
          welcome_message: string | null
        }
        ComputedFields: never
        Insert: {
          availability_rules?: string | null
          brand_color?: string | null
          confirmation_message?: string | null
          created_at?: string
          custom_description?: string | null
          custom_title?: string | null
          deposit_amount?: number | null
          deposit_percentage?: number | null
          deposit_required?: boolean | null
          id?: string
          instant_booking?: boolean | null
          intake_questions?: string | null
          is_active?: boolean | null
          logo_url?: string | null
          provider_id: string
          service_catalog?: string | null
          show_pricing?: boolean | null
          slug: string
          status?: Database["public"]["Enums"]["booking_link_status"] | null
          updated_at?: string
          welcome_message?: string | null
        }
        Update: {
          availability_rules?: string | null
          brand_color?: string | null
          confirmation_message?: string | null
          created_at?: string
          custom_description?: string | null
          custom_title?: string | null
          deposit_amount?: number | null
          deposit_percentage?: number | null
          deposit_required?: boolean | null
          id?: string
          instant_booking?: boolean | null
          intake_questions?: string | null
          is_active?: boolean | null
          logo_url?: string | null
          provider_id?: string
          service_catalog?: string | null
          show_pricing?: boolean | null
          slug?: string
          status?: Database["public"]["Enums"]["booking_link_status"] | null
          updated_at?: string
          welcome_message?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_links_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: true
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_requests: {
        Row: {
          appointment_id: string | null
          created_at: string | null
          customer_address: string | null
          customer_email: string
          customer_name: string
          customer_phone: string
          id: string
          notes: string | null
          preferred_date: string | null
          preferred_time: string | null
          provider_category: string | null
          provider_id: string | null
          provider_name: string | null
          service_summary: string | null
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          created_at?: string | null
          customer_address?: string | null
          customer_email: string
          customer_name: string
          customer_phone: string
          id?: string
          notes?: string | null
          preferred_date?: string | null
          preferred_time?: string | null
          provider_category?: string | null
          provider_id?: string | null
          provider_name?: string | null
          service_summary?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          appointment_id?: string | null
          created_at?: string | null
          customer_address?: string | null
          customer_email?: string
          customer_name?: string
          customer_phone?: string
          id?: string
          notes?: string | null
          preferred_date?: string | null
          preferred_time?: string | null
          provider_category?: string | null
          provider_id?: string | null
          provider_name?: string | null
          service_summary?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      clients: {
        Row: {
          address: string | null
          city: string | null
          created_at: string
          email: string | null
          entry_instructions: string | null
          first_name: string
          gate_code: string | null
          home_data: string | null
          home_id: string | null
          homeowner_user_id: string | null
          id: string
          last_name: string | null
          notes: string | null
          parking_notes: string | null
          pets: string | null
          phone: string | null
          provider_id: string
          state: string | null
          stripe_connect_customer_id: string | null
          stripe_customer_id: string | null
          trash_day: string | null
          updated_at: string
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          entry_instructions?: string | null
          first_name: string
          gate_code?: string | null
          home_data?: string | null
          home_id?: string | null
          homeowner_user_id?: string | null
          id?: string
          last_name?: string | null
          notes?: string | null
          parking_notes?: string | null
          pets?: string | null
          phone?: string | null
          provider_id: string
          state?: string | null
          stripe_connect_customer_id?: string | null
          stripe_customer_id?: string | null
          trash_day?: string | null
          updated_at?: string
          zip?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          entry_instructions?: string | null
          first_name?: string
          gate_code?: string | null
          home_data?: string | null
          home_id?: string | null
          homeowner_user_id?: string | null
          id?: string
          last_name?: string | null
          notes?: string | null
          parking_notes?: string | null
          pets?: string | null
          phone?: string | null
          provider_id?: string
          state?: string | null
          stripe_connect_customer_id?: string | null
          stripe_customer_id?: string | null
          trash_day?: string | null
          updated_at?: string
          zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clients_home_id_fkey"
            columns: ["home_id"]
            isOneToOne: false
            referencedRelation: "homes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clients_homeowner_user_id_fkey"
            columns: ["homeowner_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clients_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_ledger: {
        Row: {
          created_at: string
          delta_cents: number
          id: string
          idempotency_key: string | null
          invoice_id: string | null
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delta_cents: number
          id?: string
          idempotency_key?: string | null
          invoice_id?: string | null
          reason: string
          user_id: string
        }
        Update: {
          created_at?: string
          delta_cents?: number
          id?: string
          idempotency_key?: string | null
          invoice_id?: string | null
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "credit_ledger_user_id_users_id_fk"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      crew_members: {
        Row: {
          color: string
          created_at: string
          email: string | null
          id: string
          invited_user_id: string | null
          is_active: boolean
          name: string
          phone: string | null
          provider_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          email?: string | null
          id?: string
          invited_user_id?: string | null
          is_active?: boolean
          name: string
          phone?: string | null
          provider_id: string
        }
        Update: {
          color?: string
          created_at?: string
          email?: string | null
          id?: string
          invited_user_id?: string | null
          is_active?: boolean
          name?: string
          phone?: string | null
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crew_members_invited_user_id_fkey"
            columns: ["invited_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crew_members_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      crew_time_entries: {
        Row: {
          clock_in_at: string
          clock_out_at: string | null
          created_at: string
          crew_member_id: string
          id: string
          job_id: string
          provider_id: string
        }
        ComputedFields: never
        Insert: {
          clock_in_at: string
          clock_out_at?: string | null
          created_at?: string
          crew_member_id: string
          id?: string
          job_id: string
          provider_id: string
        }
        Update: {
          clock_in_at?: string
          clock_out_at?: string | null
          created_at?: string
          crew_member_id?: string
          id?: string
          job_id?: string
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crew_time_entries_crew_member_id_fkey"
            columns: ["crew_member_id"]
            isOneToOne: false
            referencedRelation: "crew_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crew_time_entries_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crew_time_entries_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      estimate_line_items: {
        Row: {
          amount_cents: number
          created_at: string
          description: string | null
          estimate_id: string
          id: string
          metadata: string | null
          name: string
          quantity: number | null
          unit_price_cents: number
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          description?: string | null
          estimate_id: string
          id?: string
          metadata?: string | null
          name: string
          quantity?: number | null
          unit_price_cents: number
        }
        Update: {
          amount_cents?: number
          created_at?: string
          description?: string | null
          estimate_id?: string
          id?: string
          metadata?: string | null
          name?: string
          quantity?: number | null
          unit_price_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "estimate_line_items_estimate_id_fkey"
            columns: ["estimate_id"]
            isOneToOne: false
            referencedRelation: "estimates"
            referencedColumns: ["id"]
          },
        ]
      }
      estimates: {
        Row: {
          accepted_snapshot: string | null
          client_id: string | null
          converted_at: string | null
          converted_invoice_id: string | null
          created_at: string
          currency: string | null
          decided_at: string | null
          discount_cents: number | null
          estimate_number: string
          expires_at: string | null
          homeowner_user_id: string | null
          id: string
          job_id: string | null
          notes: string | null
          provider_id: string
          public_token: string
          sent_at: string | null
          status: Database["public"]["Enums"]["estimate_status"] | null
          subtotal_cents: number
          tax_cents: number | null
          total_cents: number
          updated_at: string
          viewed_at: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_snapshot?: string | null
          client_id?: string | null
          converted_at?: string | null
          converted_invoice_id?: string | null
          created_at?: string
          currency?: string | null
          decided_at?: string | null
          discount_cents?: number | null
          estimate_number: string
          expires_at?: string | null
          homeowner_user_id?: string | null
          id?: string
          job_id?: string | null
          notes?: string | null
          provider_id: string
          public_token: string
          sent_at?: string | null
          status?: Database["public"]["Enums"]["estimate_status"] | null
          subtotal_cents?: number
          tax_cents?: number | null
          total_cents?: number
          updated_at?: string
          viewed_at?: string | null
        }
        Update: {
          accepted_snapshot?: string | null
          client_id?: string | null
          converted_at?: string | null
          converted_invoice_id?: string | null
          created_at?: string
          currency?: string | null
          decided_at?: string | null
          discount_cents?: number | null
          estimate_number?: string
          expires_at?: string | null
          homeowner_user_id?: string | null
          id?: string
          job_id?: string | null
          notes?: string | null
          provider_id?: string
          public_token?: string
          sent_at?: string | null
          status?: Database["public"]["Enums"]["estimate_status"] | null
          subtotal_cents?: number
          tax_cents?: number | null
          total_cents?: number
          updated_at?: string
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "estimates_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estimates_converted_invoice_id_fkey"
            columns: ["converted_invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estimates_homeowner_user_id_fkey"
            columns: ["homeowner_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estimates_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estimates_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      homeowner_referrals: {
        Row: {
          created_at: string
          first_booking_at: string | null
          id: string
          referee_credited_at: string | null
          referral_code: string
          referred_user_id: string
          referrer_credited_at: string | null
          referrer_user_id: string
          signed_up_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_booking_at?: string | null
          id?: string
          referee_credited_at?: string | null
          referral_code: string
          referred_user_id: string
          referrer_credited_at?: string | null
          referrer_user_id: string
          signed_up_at?: string
        }
        Update: {
          created_at?: string
          first_booking_at?: string | null
          id?: string
          referee_credited_at?: string | null
          referral_code?: string
          referred_user_id?: string
          referrer_credited_at?: string | null
          referrer_user_id?: string
          signed_up_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "homeowner_referrals_referred_user_id_fkey"
            columns: ["referred_user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "homeowner_referrals_referrer_user_id_fkey"
            columns: ["referrer_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      homes: {
        Row: {
          amenities: Json | null
          bathrooms: number | null
          bedrooms: number | null
          city: string
          cooling_type: string | null
          county_name: string | null
          created_at: string
          details_updated_at: string | null
          details_updated_by: string | null
          electrical_panel_amps: number | null
          electrical_panel_type: string | null
          estimated_value: number | null
          formatted_address: string | null
          foundation_type: string | null
          has_basement: boolean | null
          has_deck: boolean | null
          has_garage: boolean | null
          has_pool: boolean | null
          has_sprinklers: boolean | null
          has_trees_near_roof: boolean | null
          housefax_data: string | null
          housefax_enriched_at: string | null
          housefax_score: number | null
          hvac_installed_year: number | null
          hvac_last_serviced_at: string | null
          hvac_type: string | null
          id: string
          is_default: boolean | null
          known_issues: string | null
          label: string
          last_sold_date: string | null
          last_sold_price: number | null
          latitude: number | null
          longitude: number | null
          lot_size: number | null
          neighborhood_name: string | null
          place_id: string | null
          plumbing_material: string | null
          property_type: Database["public"]["Enums"]["property_type"] | null
          roof_installed_year: number | null
          roof_material: string | null
          sewer_type: string | null
          siding_material: string | null
          square_feet: number | null
          state: string
          stories: number | null
          street: string
          tax_assessed_value: number | null
          updated_at: string
          user_id: string
          water_heater_installed_year: number | null
          water_heater_type: string | null
          yard_size_sqft: number | null
          year_built: number | null
          zillow_id: string | null
          zillow_url: string | null
          zip: string
        }
        ComputedFields: never
        Insert: {
          amenities?: Json | null
          bathrooms?: number | null
          bedrooms?: number | null
          city: string
          cooling_type?: string | null
          county_name?: string | null
          created_at?: string
          details_updated_at?: string | null
          details_updated_by?: string | null
          electrical_panel_amps?: number | null
          electrical_panel_type?: string | null
          estimated_value?: number | null
          formatted_address?: string | null
          foundation_type?: string | null
          has_basement?: boolean | null
          has_deck?: boolean | null
          has_garage?: boolean | null
          has_pool?: boolean | null
          has_sprinklers?: boolean | null
          has_trees_near_roof?: boolean | null
          housefax_data?: string | null
          housefax_enriched_at?: string | null
          housefax_score?: number | null
          hvac_installed_year?: number | null
          hvac_last_serviced_at?: string | null
          hvac_type?: string | null
          id?: string
          is_default?: boolean | null
          known_issues?: string | null
          label: string
          last_sold_date?: string | null
          last_sold_price?: number | null
          latitude?: number | null
          longitude?: number | null
          lot_size?: number | null
          neighborhood_name?: string | null
          place_id?: string | null
          plumbing_material?: string | null
          property_type?: Database["public"]["Enums"]["property_type"] | null
          roof_installed_year?: number | null
          roof_material?: string | null
          sewer_type?: string | null
          siding_material?: string | null
          square_feet?: number | null
          state: string
          stories?: number | null
          street: string
          tax_assessed_value?: number | null
          updated_at?: string
          user_id: string
          water_heater_installed_year?: number | null
          water_heater_type?: string | null
          yard_size_sqft?: number | null
          year_built?: number | null
          zillow_id?: string | null
          zillow_url?: string | null
          zip: string
        }
        Update: {
          amenities?: Json | null
          bathrooms?: number | null
          bedrooms?: number | null
          city?: string
          cooling_type?: string | null
          county_name?: string | null
          created_at?: string
          details_updated_at?: string | null
          details_updated_by?: string | null
          electrical_panel_amps?: number | null
          electrical_panel_type?: string | null
          estimated_value?: number | null
          formatted_address?: string | null
          foundation_type?: string | null
          has_basement?: boolean | null
          has_deck?: boolean | null
          has_garage?: boolean | null
          has_pool?: boolean | null
          has_sprinklers?: boolean | null
          has_trees_near_roof?: boolean | null
          housefax_data?: string | null
          housefax_enriched_at?: string | null
          housefax_score?: number | null
          hvac_installed_year?: number | null
          hvac_last_serviced_at?: string | null
          hvac_type?: string | null
          id?: string
          is_default?: boolean | null
          known_issues?: string | null
          label?: string
          last_sold_date?: string | null
          last_sold_price?: number | null
          latitude?: number | null
          longitude?: number | null
          lot_size?: number | null
          neighborhood_name?: string | null
          place_id?: string | null
          plumbing_material?: string | null
          property_type?: Database["public"]["Enums"]["property_type"] | null
          roof_installed_year?: number | null
          roof_material?: string | null
          sewer_type?: string | null
          siding_material?: string | null
          square_feet?: number | null
          state?: string
          stories?: number | null
          street?: string
          tax_assessed_value?: number | null
          updated_at?: string
          user_id?: string
          water_heater_installed_year?: number | null
          water_heater_type?: string | null
          yard_size_sqft?: number | null
          year_built?: number | null
          zillow_id?: string | null
          zillow_url?: string | null
          zip?: string
        }
        Relationships: [
          {
            foreignKeyName: "homes_user_id_users_id_fk"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      housefax_entries: {
        Row: {
          ai_summary: string | null
          appointment_id: string | null
          completed_at: string
          cost_cents: number | null
          created_at: string
          home_id: string
          id: string
          job_id: string | null
          notes: string | null
          photos: Json | null
          provider_id: string | null
          provider_name: string | null
          service_category: string
          service_name: string
          system_affected: string | null
        }
        ComputedFields: never
        Insert: {
          ai_summary?: string | null
          appointment_id?: string | null
          completed_at: string
          cost_cents?: number | null
          created_at?: string
          home_id: string
          id?: string
          job_id?: string | null
          notes?: string | null
          photos?: Json | null
          provider_id?: string | null
          provider_name?: string | null
          service_category?: string
          service_name: string
          system_affected?: string | null
        }
        Update: {
          ai_summary?: string | null
          appointment_id?: string | null
          completed_at?: string
          cost_cents?: number | null
          created_at?: string
          home_id?: string
          id?: string
          job_id?: string | null
          notes?: string | null
          photos?: Json | null
          provider_id?: string | null
          provider_name?: string | null
          service_category?: string
          service_name?: string
          system_affected?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "housefax_entries_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "housefax_entries_home_id_fkey"
            columns: ["home_id"]
            isOneToOne: false
            referencedRelation: "homes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "housefax_entries_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "housefax_entries_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      import_duplicates: {
        Row: {
          agent_id: string
          confidence: number
          created_at: string | null
          existing_client_id: string | null
          existing_policy_id: string | null
          id: string
          import_job_id: string | null
          incoming_data: NonNullable<Json>
          match_type: string
          resolution: string | null
          resolved_at: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          confidence: number
          created_at?: string | null
          existing_client_id?: string | null
          existing_policy_id?: string | null
          id?: string
          import_job_id?: string | null
          incoming_data: NonNullable<Json>
          match_type: string
          resolution?: string | null
          resolved_at?: string | null
        }
        Update: {
          agent_id?: string
          confidence?: number
          created_at?: string | null
          existing_client_id?: string | null
          existing_policy_id?: string | null
          id?: string
          import_job_id?: string | null
          incoming_data?: NonNullable<Json>
          match_type?: string
          resolution?: string | null
          resolved_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "import_duplicates_import_job_id_fkey"
            columns: ["import_job_id"]
            isOneToOne: false
            referencedRelation: "import_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      import_jobs: {
        Row: {
          agent_id: string
          completed_at: string | null
          created_at: string | null
          duplicates_found: number | null
          error_log: string | null
          id: string
          imported: number | null
          raw_data: Json | null
          skipped: number | null
          source: string
          started_at: string | null
          status: string
          total_found: number | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          completed_at?: string | null
          created_at?: string | null
          duplicates_found?: number | null
          error_log?: string | null
          id?: string
          imported?: number | null
          raw_data?: Json | null
          skipped?: number | null
          source: string
          started_at?: string | null
          status?: string
          total_found?: number | null
        }
        Update: {
          agent_id?: string
          completed_at?: string | null
          created_at?: string | null
          duplicates_found?: number | null
          error_log?: string | null
          id?: string
          imported?: number | null
          raw_data?: Json | null
          skipped?: number | null
          source?: string
          started_at?: string | null
          status?: string
          total_found?: number | null
        }
        Relationships: []
      }
      intake_submissions: {
        Row: {
          address: string | null
          answers_json: string | null
          booking_link_id: string
          category_id: string | null
          client_email: string | null
          client_name: string
          client_phone: string | null
          converted_at: string | null
          converted_client_id: string | null
          converted_job_id: string | null
          created_at: string
          deposit_amount: number | null
          deposit_paid: boolean | null
          deposit_payment_id: string | null
          homeowner_user_id: string | null
          id: string
          photos_json: string | null
          preferred_times_json: string | null
          problem_description: string
          provider_id: string
          quote_fixed: number | null
          quote_high: number | null
          quote_low: number | null
          quote_mode: Database["public"]["Enums"]["quote_mode"] | null
          reviewed_at: string | null
          status: Database["public"]["Enums"]["intake_status"] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          answers_json?: string | null
          booking_link_id: string
          category_id?: string | null
          client_email?: string | null
          client_name: string
          client_phone?: string | null
          converted_at?: string | null
          converted_client_id?: string | null
          converted_job_id?: string | null
          created_at?: string
          deposit_amount?: number | null
          deposit_paid?: boolean | null
          deposit_payment_id?: string | null
          homeowner_user_id?: string | null
          id?: string
          photos_json?: string | null
          preferred_times_json?: string | null
          problem_description: string
          provider_id: string
          quote_fixed?: number | null
          quote_high?: number | null
          quote_low?: number | null
          quote_mode?: Database["public"]["Enums"]["quote_mode"] | null
          reviewed_at?: string | null
          status?: Database["public"]["Enums"]["intake_status"] | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          answers_json?: string | null
          booking_link_id?: string
          category_id?: string | null
          client_email?: string | null
          client_name?: string
          client_phone?: string | null
          converted_at?: string | null
          converted_client_id?: string | null
          converted_job_id?: string | null
          created_at?: string
          deposit_amount?: number | null
          deposit_paid?: boolean | null
          deposit_payment_id?: string | null
          homeowner_user_id?: string | null
          id?: string
          photos_json?: string | null
          preferred_times_json?: string | null
          problem_description?: string
          provider_id?: string
          quote_fixed?: number | null
          quote_high?: number | null
          quote_low?: number | null
          quote_mode?: Database["public"]["Enums"]["quote_mode"] | null
          reviewed_at?: string | null
          status?: Database["public"]["Enums"]["intake_status"] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "intake_submissions_booking_link_id_booking_links_id_fk"
            columns: ["booking_link_id"]
            isOneToOne: false
            referencedRelation: "booking_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intake_submissions_category_id_service_categories_id_fk"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intake_submissions_converted_client_id_clients_id_fk"
            columns: ["converted_client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intake_submissions_converted_job_id_jobs_id_fk"
            columns: ["converted_job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intake_submissions_deposit_payment_id_fkey"
            columns: ["deposit_payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intake_submissions_homeowner_user_id_users_id_fk"
            columns: ["homeowner_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intake_submissions_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_line_items: {
        Row: {
          amount_cents: number
          created_at: string
          description: string | null
          id: string
          invoice_id: string
          metadata: string | null
          name: string
          quantity: number | null
          unit_price_cents: number
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          description?: string | null
          id?: string
          invoice_id: string
          metadata?: string | null
          name: string
          quantity?: number | null
          unit_price_cents: number
        }
        Update: {
          amount_cents?: number
          created_at?: string
          description?: string | null
          id?: string
          invoice_id?: string
          metadata?: string | null
          name?: string
          quantity?: number | null
          unit_price_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_line_items_invoice_id_invoices_id_fk"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          amount: number
          autopay_failure_reason: string | null
          charge_type: string
          client_id: string
          created_at: string
          currency: string | null
          deposit_amount: number | null
          deposit_paid: boolean | null
          discount_amount: number | null
          discount_cents: number | null
          due_date: string | null
          estimate_id: string | null
          homeowner_user_id: string | null
          hosted_invoice_url: string | null
          id: string
          invoice_number: string
          job_id: string | null
          line_items: string | null
          notes: string | null
          paid_at: string | null
          payment_methods_allowed: string | null
          platform_fee_cents: number | null
          provider_id: string
          sent_at: string | null
          status: Database["public"]["Enums"]["invoice_status"] | null
          stripe_checkout_session_id: string | null
          stripe_invoice_id: string | null
          stripe_payment_intent_id: string | null
          stripe_payment_link_id: string | null
          subtotal_cents: number
          tax: number | null
          tax_cents: number | null
          tax_rate: number | null
          tip_cents: number | null
          total: number
          total_cents: number
          updated_at: string
          viewed_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          autopay_failure_reason?: string | null
          charge_type?: string
          client_id: string
          created_at?: string
          currency?: string | null
          deposit_amount?: number | null
          deposit_paid?: boolean | null
          discount_amount?: number | null
          discount_cents?: number | null
          due_date?: string | null
          estimate_id?: string | null
          homeowner_user_id?: string | null
          hosted_invoice_url?: string | null
          id?: string
          invoice_number: string
          job_id?: string | null
          line_items?: string | null
          notes?: string | null
          paid_at?: string | null
          payment_methods_allowed?: string | null
          platform_fee_cents?: number | null
          provider_id: string
          sent_at?: string | null
          status?: Database["public"]["Enums"]["invoice_status"] | null
          stripe_checkout_session_id?: string | null
          stripe_invoice_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_payment_link_id?: string | null
          subtotal_cents?: number
          tax?: number | null
          tax_cents?: number | null
          tax_rate?: number | null
          tip_cents?: number | null
          total?: number
          total_cents?: number
          updated_at?: string
          viewed_at?: string | null
        }
        Update: {
          amount?: number
          autopay_failure_reason?: string | null
          charge_type?: string
          client_id?: string
          created_at?: string
          currency?: string | null
          deposit_amount?: number | null
          deposit_paid?: boolean | null
          discount_amount?: number | null
          discount_cents?: number | null
          due_date?: string | null
          estimate_id?: string | null
          homeowner_user_id?: string | null
          hosted_invoice_url?: string | null
          id?: string
          invoice_number?: string
          job_id?: string | null
          line_items?: string | null
          notes?: string | null
          paid_at?: string | null
          payment_methods_allowed?: string | null
          platform_fee_cents?: number | null
          provider_id?: string
          sent_at?: string | null
          status?: Database["public"]["Enums"]["invoice_status"] | null
          stripe_checkout_session_id?: string | null
          stripe_invoice_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_payment_link_id?: string | null
          subtotal_cents?: number
          tax?: number | null
          tax_cents?: number | null
          tax_rate?: number | null
          tip_cents?: number | null
          total?: number
          total_cents?: number
          updated_at?: string
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_client_id_clients_id_fk"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_estimate_id_fkey"
            columns: ["estimate_id"]
            isOneToOne: false
            referencedRelation: "estimates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_homeowner_user_id_fkey"
            columns: ["homeowner_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_job_id_jobs_id_fk"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      job_photo_pairs: {
        Row: {
          after_photo_url: string
          before_photo_url: string
          created_at: string
          id: string
          job_id: string
          label: string | null
          provider_id: string
        }
        ComputedFields: never
        Insert: {
          after_photo_url: string
          before_photo_url: string
          created_at?: string
          id?: string
          job_id: string
          label?: string | null
          provider_id: string
        }
        Update: {
          after_photo_url?: string
          before_photo_url?: string
          created_at?: string
          id?: string
          job_id?: string
          label?: string | null
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_photo_pairs_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_photo_pairs_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      job_series: {
        Row: {
          address: string | null
          anchor_date: string
          autopay_enabled: boolean
          cancelled_at: string | null
          client_id: string | null
          created_at: string
          custom_service_id: string | null
          description: string | null
          estimated_duration: number | null
          estimated_price: number | null
          frequency: string
          generated_through: string | null
          id: string
          notes: string | null
          paused_at: string | null
          provider_id: string
          scheduled_time: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          anchor_date: string
          autopay_enabled?: boolean
          cancelled_at?: string | null
          client_id?: string | null
          created_at?: string
          custom_service_id?: string | null
          description?: string | null
          estimated_duration?: number | null
          estimated_price?: number | null
          frequency: string
          generated_through?: string | null
          id?: string
          notes?: string | null
          paused_at?: string | null
          provider_id: string
          scheduled_time?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          anchor_date?: string
          autopay_enabled?: boolean
          cancelled_at?: string | null
          client_id?: string | null
          created_at?: string
          custom_service_id?: string | null
          description?: string | null
          estimated_duration?: number | null
          estimated_price?: number | null
          frequency?: string
          generated_through?: string | null
          id?: string
          notes?: string | null
          paused_at?: string | null
          provider_id?: string
          scheduled_time?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_series_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_series_custom_service_id_fkey"
            columns: ["custom_service_id"]
            isOneToOne: false
            referencedRelation: "provider_custom_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_series_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      job_tracking_sessions: {
        Row: {
          ended_at: string | null
          expires_at: string
          id: string
          job_id: string
          last_lat: number | null
          last_lng: number | null
          last_location_at: string | null
          provider_id: string
          started_at: string
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          ended_at?: string | null
          expires_at: string
          id?: string
          job_id: string
          last_lat?: number | null
          last_lng?: number | null
          last_location_at?: string | null
          provider_id: string
          started_at?: string
          status?: string
          token: string
        }
        Update: {
          ended_at?: string | null
          expires_at?: string
          id?: string
          job_id?: string
          last_lat?: number | null
          last_lng?: number | null
          last_location_at?: string | null
          provider_id?: string
          started_at?: string
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_tracking_sessions_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_tracking_sessions_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      jobs: {
        Row: {
          address: string | null
          appointment_id: string | null
          assigned_crew_member_id: string | null
          checklist: Json | null
          client_id: string | null
          completed_at: string | null
          created_at: string
          custom_service_id: string | null
          description: string | null
          estimated_duration: number | null
          estimated_price: number | null
          final_price: number | null
          id: string
          no_show_at: string | null
          no_show_fee_cents: number | null
          no_show_fee_payment_intent_id: string | null
          no_show_fee_status: string | null
          notes: string | null
          original_scheduled_at: string | null
          provider_id: string
          scheduled_date: string
          scheduled_time: string | null
          series_id: string | null
          service_id: string | null
          status: Database["public"]["Enums"]["job_status"] | null
          title: string
          updated_at: string
          weather_held_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          appointment_id?: string | null
          assigned_crew_member_id?: string | null
          checklist?: Json | null
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          custom_service_id?: string | null
          description?: string | null
          estimated_duration?: number | null
          estimated_price?: number | null
          final_price?: number | null
          id?: string
          no_show_at?: string | null
          no_show_fee_cents?: number | null
          no_show_fee_payment_intent_id?: string | null
          no_show_fee_status?: string | null
          notes?: string | null
          original_scheduled_at?: string | null
          provider_id: string
          scheduled_date: string
          scheduled_time?: string | null
          series_id?: string | null
          service_id?: string | null
          status?: Database["public"]["Enums"]["job_status"] | null
          title: string
          updated_at?: string
          weather_held_at?: string | null
        }
        Update: {
          address?: string | null
          appointment_id?: string | null
          assigned_crew_member_id?: string | null
          checklist?: Json | null
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          custom_service_id?: string | null
          description?: string | null
          estimated_duration?: number | null
          estimated_price?: number | null
          final_price?: number | null
          id?: string
          no_show_at?: string | null
          no_show_fee_cents?: number | null
          no_show_fee_payment_intent_id?: string | null
          no_show_fee_status?: string | null
          notes?: string | null
          original_scheduled_at?: string | null
          provider_id?: string
          scheduled_date?: string
          scheduled_time?: string | null
          series_id?: string | null
          service_id?: string | null
          status?: Database["public"]["Enums"]["job_status"] | null
          title?: string
          updated_at?: string
          weather_held_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "jobs_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_assigned_crew_member_id_fkey"
            columns: ["assigned_crew_member_id"]
            isOneToOne: false
            referencedRelation: "crew_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_client_id_clients_id_fk"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_custom_service_id_fkey"
            columns: ["custom_service_id"]
            isOneToOne: false
            referencedRelation: "provider_custom_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "job_series"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_service_id_services_id_fk"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          message: string | null
          name: string
          phone: string | null
          provider_id: string
          service: string | null
          source: string | null
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string
          message?: string | null
          name: string
          phone?: string | null
          provider_id: string
          service?: string | null
          source?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          message?: string | null
          name?: string
          phone?: string | null
          provider_id?: string
          service?: string | null
          source?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_reminders: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          frequency:
            | Database["public"]["Enums"]["maintenance_reminder_frequency"]
            | null
          home_id: string
          id: string
          is_active: boolean | null
          last_completed_at: string | null
          next_due_at: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          frequency?:
            | Database["public"]["Enums"]["maintenance_reminder_frequency"]
            | null
          home_id: string
          id?: string
          is_active?: boolean | null
          last_completed_at?: string | null
          next_due_at: string
          title: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          frequency?:
            | Database["public"]["Enums"]["maintenance_reminder_frequency"]
            | null
          home_id?: string
          id?: string
          is_active?: boolean | null
          last_completed_at?: string | null
          next_due_at?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_reminders_home_id_homes_id_fk"
            columns: ["home_id"]
            isOneToOne: false
            referencedRelation: "homes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_reminders_user_id_users_id_fk"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      message_templates: {
        Row: {
          body: string
          channel: Database["public"]["Enums"]["message_channel"]
          created_at: string
          id: string
          name: string
          provider_id: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          channel?: Database["public"]["Enums"]["message_channel"]
          created_at?: string
          id?: string
          name: string
          provider_id: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          body?: string
          channel?: Database["public"]["Enums"]["message_channel"]
          created_at?: string
          id?: string
          name?: string
          provider_id?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_templates_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      migration_roster: {
        Row: {
          contracts_ratio: string | null
          created_at: string | null
          date_joined: string | null
          depth: string | null
          email: string
          first_name: string | null
          full_name: string | null
          id: string
          import_job_id: string | null
          last_active: string | null
          last_name: string | null
          location: string | null
          raw: Json | null
          source: string
          status: string | null
          updated_at: string | null
          upline_name: string | null
        }
        ComputedFields: never
        Insert: {
          contracts_ratio?: string | null
          created_at?: string | null
          date_joined?: string | null
          depth?: string | null
          email: string
          first_name?: string | null
          full_name?: string | null
          id?: string
          import_job_id?: string | null
          last_active?: string | null
          last_name?: string | null
          location?: string | null
          raw?: Json | null
          source?: string
          status?: string | null
          updated_at?: string | null
          upline_name?: string | null
        }
        Update: {
          contracts_ratio?: string | null
          created_at?: string | null
          date_joined?: string | null
          depth?: string | null
          email?: string
          first_name?: string | null
          full_name?: string | null
          id?: string
          import_job_id?: string | null
          last_active?: string | null
          last_name?: string | null
          location?: string | null
          raw?: Json | null
          source?: string
          status?: string | null
          updated_at?: string | null
          upline_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "migration_roster_import_job_id_fkey"
            columns: ["import_job_id"]
            isOneToOne: false
            referencedRelation: "import_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_dedup_claims: {
        Row: {
          channel: string
          created_at: string
          dedup_key: string
          event_type: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          created_at?: string
          dedup_key: string
          event_type: string
        }
        Update: {
          channel?: string
          created_at?: string
          dedup_key?: string
          event_type?: string
        }
        Relationships: []
      }
      notification_deliveries: {
        Row: {
          channel: Database["public"]["Enums"]["notification_channel"]
          created_at: string
          error: string | null
          event_type: string
          external_message_id: string | null
          id: string
          metadata: string | null
          recipient_email: string | null
          recipient_user_id: string | null
          related_record_id: string | null
          related_record_type: string | null
          status:
            | Database["public"]["Enums"]["notification_delivery_status"]
            | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel: Database["public"]["Enums"]["notification_channel"]
          created_at?: string
          error?: string | null
          event_type: string
          external_message_id?: string | null
          id?: string
          metadata?: string | null
          recipient_email?: string | null
          recipient_user_id?: string | null
          related_record_id?: string | null
          related_record_type?: string | null
          status?:
            | Database["public"]["Enums"]["notification_delivery_status"]
            | null
          updated_at?: string
        }
        Update: {
          channel?: Database["public"]["Enums"]["notification_channel"]
          created_at?: string
          error?: string | null
          event_type?: string
          external_message_id?: string | null
          id?: string
          metadata?: string | null
          recipient_email?: string | null
          recipient_user_id?: string | null
          related_record_id?: string | null
          related_record_type?: string | null
          status?:
            | Database["public"]["Enums"]["notification_delivery_status"]
            | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_deliveries_recipient_user_id_fkey"
            columns: ["recipient_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          created_at: string
          email_booking_cancelled: boolean | null
          email_booking_confirmation: boolean | null
          email_booking_reminder: boolean | null
          email_invoice_created: boolean | null
          email_invoice_paid: boolean | null
          email_invoice_reminder: boolean | null
          email_payment_failed: boolean | null
          email_review_request: boolean | null
          id: string
          in_app_enabled: boolean | null
          push_enabled: boolean | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_booking_cancelled?: boolean | null
          email_booking_confirmation?: boolean | null
          email_booking_reminder?: boolean | null
          email_invoice_created?: boolean | null
          email_invoice_paid?: boolean | null
          email_invoice_reminder?: boolean | null
          email_payment_failed?: boolean | null
          email_review_request?: boolean | null
          id?: string
          in_app_enabled?: boolean | null
          push_enabled?: boolean | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email_booking_cancelled?: boolean | null
          email_booking_confirmation?: boolean | null
          email_booking_reminder?: boolean | null
          email_invoice_created?: boolean | null
          email_invoice_paid?: boolean | null
          email_invoice_reminder?: boolean | null
          email_payment_failed?: boolean | null
          email_review_request?: boolean | null
          id?: string
          in_app_enabled?: boolean | null
          push_enabled?: boolean | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          data: string | null
          id: string
          is_read: boolean | null
          message: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: string | null
          id?: string
          is_read?: boolean | null
          message: string
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: string | null
          id?: string
          is_read?: boolean | null
          message?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_users_id_fk"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          amount_cents: number
          auto_charged: boolean
          created_at: string
          created_by: string | null
          id: string
          invoice_id: string
          method: Database["public"]["Enums"]["payment_method"] | null
          notes: string | null
          photo_url: string | null
          provider_id: string
          received_at: string | null
          reference: string | null
          status: Database["public"]["Enums"]["payment_status"] | null
          stripe_charge_id: string | null
          stripe_payment_intent_id: string | null
          tip_cents: number | null
          voided_at: string | null
          voided_by: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          amount_cents?: number
          auto_charged?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_id: string
          method?: Database["public"]["Enums"]["payment_method"] | null
          notes?: string | null
          photo_url?: string | null
          provider_id: string
          received_at?: string | null
          reference?: string | null
          status?: Database["public"]["Enums"]["payment_status"] | null
          stripe_charge_id?: string | null
          stripe_payment_intent_id?: string | null
          tip_cents?: number | null
          voided_at?: string | null
          voided_by?: string | null
        }
        Update: {
          amount?: number
          amount_cents?: number
          auto_charged?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_id?: string
          method?: Database["public"]["Enums"]["payment_method"] | null
          notes?: string | null
          photo_url?: string | null
          provider_id?: string
          received_at?: string | null
          reference?: string | null
          status?: Database["public"]["Enums"]["payment_status"] | null
          stripe_charge_id?: string | null
          stripe_payment_intent_id?: string | null
          tip_cents?: number | null
          voided_at?: string | null
          voided_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_invoice_id_invoices_id_fk"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_voided_by_fkey"
            columns: ["voided_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      payouts: {
        Row: {
          amount_cents: number
          arrival_date: string | null
          created_at: string
          description: string | null
          id: string
          provider_id: string
          status: Database["public"]["Enums"]["payout_status"] | null
          stripe_payout_id: string | null
          stripe_transfer_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          arrival_date?: string | null
          created_at?: string
          description?: string | null
          id?: string
          provider_id: string
          status?: Database["public"]["Enums"]["payout_status"] | null
          stripe_payout_id?: string | null
          stripe_transfer_id?: string | null
        }
        Update: {
          amount_cents?: number
          arrival_date?: string | null
          created_at?: string
          description?: string | null
          id?: string
          provider_id?: string
          status?: Database["public"]["Enums"]["payout_status"] | null
          stripe_payout_id?: string | null
          stripe_transfer_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payouts_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_badges: {
        Row: {
          badge_type: Database["public"]["Enums"]["badge_type"]
          created_at: string
          earned_at: string
          id: string
          provider_id: string
        }
        ComputedFields: never
        Insert: {
          badge_type: Database["public"]["Enums"]["badge_type"]
          created_at?: string
          earned_at?: string
          id?: string
          provider_id: string
        }
        Update: {
          badge_type?: Database["public"]["Enums"]["badge_type"]
          created_at?: string
          earned_at?: string
          id?: string
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_badges_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_custom_services: {
        Row: {
          add_ons_json: string | null
          ai_pricing_insight: string | null
          base_price: number | null
          booking_mode: string | null
          category: string
          checklist_template_json: string | null
          created_at: string
          description: string | null
          duration: number | null
          id: string
          intake_questions_json: string | null
          is_addon: boolean
          is_published: boolean | null
          is_recurring: boolean
          name: string
          price_from: number | null
          price_tiers_json: string | null
          price_to: number | null
          pricing_type: Database["public"]["Enums"]["pricing_type"]
          provider_id: string
          recurring_frequency: string | null
          recurring_price: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          add_ons_json?: string | null
          ai_pricing_insight?: string | null
          base_price?: number | null
          booking_mode?: string | null
          category?: string
          checklist_template_json?: string | null
          created_at?: string
          description?: string | null
          duration?: number | null
          id?: string
          intake_questions_json?: string | null
          is_addon?: boolean
          is_published?: boolean | null
          is_recurring?: boolean
          name: string
          price_from?: number | null
          price_tiers_json?: string | null
          price_to?: number | null
          pricing_type?: Database["public"]["Enums"]["pricing_type"]
          provider_id: string
          recurring_frequency?: string | null
          recurring_price?: number | null
          updated_at?: string
        }
        Update: {
          add_ons_json?: string | null
          ai_pricing_insight?: string | null
          base_price?: number | null
          booking_mode?: string | null
          category?: string
          checklist_template_json?: string | null
          created_at?: string
          description?: string | null
          duration?: number | null
          id?: string
          intake_questions_json?: string | null
          is_addon?: boolean
          is_published?: boolean | null
          is_recurring?: boolean
          name?: string
          price_from?: number | null
          price_tiers_json?: string | null
          price_to?: number | null
          pricing_type?: Database["public"]["Enums"]["pricing_type"]
          provider_id?: string
          recurring_frequency?: string | null
          recurring_price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_custom_services_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_feed_state: {
        Row: {
          dismissed_cards: NonNullable<Json>
          id: string
          last_shown_types: NonNullable<Json>
          provider_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          dismissed_cards?: NonNullable<Json>
          id?: string
          last_shown_types?: NonNullable<Json>
          provider_id: string
          updated_at?: string
        }
        Update: {
          dismissed_cards?: NonNullable<Json>
          id?: string
          last_shown_types?: NonNullable<Json>
          provider_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_feed_state_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: true
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_messages: {
        Row: {
          body: string
          channel: Database["public"]["Enums"]["message_channel"]
          client_id: string
          created_at: string
          id: string
          invoice_id: string | null
          job_id: string | null
          provider_id: string
          resend_message_id: string | null
          status: Database["public"]["Enums"]["message_status"]
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          channel?: Database["public"]["Enums"]["message_channel"]
          client_id: string
          created_at?: string
          id?: string
          invoice_id?: string | null
          job_id?: string | null
          provider_id: string
          resend_message_id?: string | null
          status?: Database["public"]["Enums"]["message_status"]
          subject?: string | null
        }
        Update: {
          body?: string
          channel?: Database["public"]["Enums"]["message_channel"]
          client_id?: string
          created_at?: string
          id?: string
          invoice_id?: string | null
          job_id?: string | null
          provider_id?: string
          resend_message_id?: string | null
          status?: Database["public"]["Enums"]["message_status"]
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "provider_messages_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_messages_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_messages_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_messages_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_milestone_grants: {
        Row: {
          created_at: string
          granted_at: string
          id: string
          milestone_key: string
          provider_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_at?: string
          id?: string
          milestone_key: string
          provider_id: string
        }
        Update: {
          created_at?: string
          granted_at?: string
          id?: string
          milestone_key?: string
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_milestone_grants_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_plans: {
        Row: {
          created_at: string
          current_period_end: string | null
          first_paid_booking_at: string | null
          grace_period_ends_at: string | null
          has_featured_placement: boolean
          id: string
          is_partner: boolean
          is_subscribed: boolean
          partner_since: string | null
          permanent_discount_percent: number
          plan_tier: Database["public"]["Enums"]["provider_plan_tier"] | null
          platform_fee_fixed_cents: number | null
          platform_fee_percent: number | null
          provider_id: string
          referral_bonus_days: number
          revenuecat_product_id: string | null
          stripe_subscription_id: string | null
          subscription_ended_at: string | null
          subscription_source: string | null
          subscription_started_at: string | null
          subscription_status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end?: string | null
          first_paid_booking_at?: string | null
          grace_period_ends_at?: string | null
          has_featured_placement?: boolean
          id?: string
          is_partner?: boolean
          is_subscribed?: boolean
          partner_since?: string | null
          permanent_discount_percent?: number
          plan_tier?: Database["public"]["Enums"]["provider_plan_tier"] | null
          platform_fee_fixed_cents?: number | null
          platform_fee_percent?: number | null
          provider_id: string
          referral_bonus_days?: number
          revenuecat_product_id?: string | null
          stripe_subscription_id?: string | null
          subscription_ended_at?: string | null
          subscription_source?: string | null
          subscription_started_at?: string | null
          subscription_status?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_period_end?: string | null
          first_paid_booking_at?: string | null
          grace_period_ends_at?: string | null
          has_featured_placement?: boolean
          id?: string
          is_partner?: boolean
          is_subscribed?: boolean
          partner_since?: string | null
          permanent_discount_percent?: number
          plan_tier?: Database["public"]["Enums"]["provider_plan_tier"] | null
          platform_fee_fixed_cents?: number | null
          platform_fee_percent?: number | null
          provider_id?: string
          referral_bonus_days?: number
          revenuecat_product_id?: string | null
          stripe_subscription_id?: string | null
          subscription_ended_at?: string | null
          subscription_source?: string | null
          subscription_started_at?: string | null
          subscription_status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_plans_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_referrals: {
        Row: {
          created_at: string
          first_job_completed_at: string | null
          id: string
          referral_code: string
          referred_provider_id: string
          referrer_provider_id: string
          reward_granted_at: string | null
          signed_up_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_job_completed_at?: string | null
          id?: string
          referral_code: string
          referred_provider_id: string
          referrer_provider_id: string
          reward_granted_at?: string | null
          signed_up_at?: string
        }
        Update: {
          created_at?: string
          first_job_completed_at?: string | null
          id?: string
          referral_code?: string
          referred_provider_id?: string
          referrer_provider_id?: string
          reward_granted_at?: string | null
          signed_up_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_referrals_referred_provider_id_fkey"
            columns: ["referred_provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_referrals_referrer_provider_id_fkey"
            columns: ["referrer_provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_route_orders: {
        Row: {
          order_json: NonNullable<Json>
          provider_id: string
          route_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          order_json: NonNullable<Json>
          provider_id: string
          route_date: string
          updated_at?: string
        }
        Update: {
          order_json?: NonNullable<Json>
          provider_id?: string
          route_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_route_orders_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_services: {
        Row: {
          category_id: string
          id: string
          price: number | null
          provider_id: string
          service_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          id?: string
          price?: number | null
          provider_id: string
          service_id: string
        }
        Update: {
          category_id?: string
          id?: string
          price?: number | null
          provider_id?: string
          service_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_services_category_id_service_categories_id_fk"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_services_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_services_service_id_services_id_fk"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      providers: {
        Row: {
          avatar_url: string | null
          average_rating: number | null
          booking_policies: Json | null
          business_hours: Json | null
          business_name: string
          capability_tags: string[] | null
          created_at: string
          crew_origin_provider_id: string | null
          current_booking_streak: number
          description: string | null
          email: string | null
          first_payment_amount_cents: number | null
          first_payment_celebrated: boolean
          first_payment_received: boolean
          goal_notified_100_month: string | null
          goal_notified_50_month: string | null
          hourly_rate: number | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          is_verified: boolean | null
          last_streak_date: string | null
          license_number: string | null
          monthly_goal_cents: number | null
          phone: string | null
          rating: number | null
          referral_code: string | null
          review_count: number | null
          service_area: string | null
          service_cities: string[] | null
          service_radius: number | null
          service_zip_codes: string[] | null
          slug: string | null
          stripe_account_id: string | null
          stripe_onboarding_complete: boolean | null
          timezone: string
          user_id: string | null
          website: string | null
          widget_access_token: string | null
          years_experience: number | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          average_rating?: number | null
          booking_policies?: Json | null
          business_hours?: Json | null
          business_name: string
          capability_tags?: string[] | null
          created_at?: string
          crew_origin_provider_id?: string | null
          current_booking_streak?: number
          description?: string | null
          email?: string | null
          first_payment_amount_cents?: number | null
          first_payment_celebrated?: boolean
          first_payment_received?: boolean
          goal_notified_100_month?: string | null
          goal_notified_50_month?: string | null
          hourly_rate?: number | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          is_verified?: boolean | null
          last_streak_date?: string | null
          license_number?: string | null
          monthly_goal_cents?: number | null
          phone?: string | null
          rating?: number | null
          referral_code?: string | null
          review_count?: number | null
          service_area?: string | null
          service_cities?: string[] | null
          service_radius?: number | null
          service_zip_codes?: string[] | null
          slug?: string | null
          stripe_account_id?: string | null
          stripe_onboarding_complete?: boolean | null
          timezone?: string
          user_id?: string | null
          website?: string | null
          widget_access_token?: string | null
          years_experience?: number | null
        }
        Update: {
          avatar_url?: string | null
          average_rating?: number | null
          booking_policies?: Json | null
          business_hours?: Json | null
          business_name?: string
          capability_tags?: string[] | null
          created_at?: string
          crew_origin_provider_id?: string | null
          current_booking_streak?: number
          description?: string | null
          email?: string | null
          first_payment_amount_cents?: number | null
          first_payment_celebrated?: boolean
          first_payment_received?: boolean
          goal_notified_100_month?: string | null
          goal_notified_50_month?: string | null
          hourly_rate?: number | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          is_verified?: boolean | null
          last_streak_date?: string | null
          license_number?: string | null
          monthly_goal_cents?: number | null
          phone?: string | null
          rating?: number | null
          referral_code?: string | null
          review_count?: number | null
          service_area?: string | null
          service_cities?: string[] | null
          service_radius?: number | null
          service_zip_codes?: string[] | null
          slug?: string | null
          stripe_account_id?: string | null
          stripe_onboarding_complete?: boolean | null
          timezone?: string
          user_id?: string | null
          website?: string | null
          widget_access_token?: string | null
          years_experience?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "providers_crew_origin_provider_id_fkey"
            columns: ["crew_origin_provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "providers_user_id_users_id_fk"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      push_tokens: {
        Row: {
          created_at: string
          id: string
          is_active: boolean | null
          platform: string
          token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          platform: string
          token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      quick_quotes: {
        Row: {
          address: string
          ai_insight: string | null
          created_at: string
          custom_service_id: string | null
          final_price: number
          formatted_address: string | null
          high_price: number
          id: string
          latitude: number | null
          longitude: number | null
          lot_size: number | null
          low_price: number
          mid_price: number
          notes: string | null
          place_id: string | null
          pricing_basis: string | null
          provider_id: string
          sent_via: string | null
          service_name: string
          square_feet: number | null
          status: string
        }
        ComputedFields: never
        Insert: {
          address: string
          ai_insight?: string | null
          created_at?: string
          custom_service_id?: string | null
          final_price: number
          formatted_address?: string | null
          high_price: number
          id?: string
          latitude?: number | null
          longitude?: number | null
          lot_size?: number | null
          low_price: number
          mid_price: number
          notes?: string | null
          place_id?: string | null
          pricing_basis?: string | null
          provider_id: string
          sent_via?: string | null
          service_name: string
          square_feet?: number | null
          status?: string
        }
        Update: {
          address?: string
          ai_insight?: string | null
          created_at?: string
          custom_service_id?: string | null
          final_price?: number
          formatted_address?: string | null
          high_price?: number
          id?: string
          latitude?: number | null
          longitude?: number | null
          lot_size?: number | null
          low_price?: number
          mid_price?: number
          notes?: string | null
          place_id?: string | null
          pricing_basis?: string | null
          provider_id?: string
          sent_via?: string | null
          service_name?: string
          square_feet?: number | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "quick_quotes_custom_service_id_fkey"
            columns: ["custom_service_id"]
            isOneToOne: false
            referencedRelation: "provider_custom_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quick_quotes_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      recap_notifications_sent: {
        Row: {
          month: string
          provider_id: string
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          month: string
          provider_id: string
          sent_at?: string
        }
        Update: {
          month?: string
          provider_id?: string
          sent_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recap_notifications_sent_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      refunds: {
        Row: {
          amount_cents: number
          created_at: string
          id: string
          payment_id: string | null
          provider_id: string
          reason: string | null
          status: Database["public"]["Enums"]["refund_status"] | null
          stripe_charge_id: string | null
          stripe_refund_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          created_at?: string
          id?: string
          payment_id?: string | null
          provider_id: string
          reason?: string | null
          status?: Database["public"]["Enums"]["refund_status"] | null
          stripe_charge_id?: string | null
          stripe_refund_id?: string | null
        }
        Update: {
          amount_cents?: number
          created_at?: string
          id?: string
          payment_id?: string | null
          provider_id?: string
          reason?: string | null
          status?: Database["public"]["Enums"]["refund_status"] | null
          stripe_charge_id?: string | null
          stripe_refund_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "refunds_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "refunds_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      revenuecat_webhook_events: {
        Row: {
          event_type: string
          id: string
          payload: string | null
          processed_at: string | null
          revenuecat_event_id: string
        }
        ComputedFields: never
        Insert: {
          event_type: string
          id?: string
          payload?: string | null
          processed_at?: string | null
          revenuecat_event_id: string
        }
        Update: {
          event_type?: string
          id?: string
          payload?: string | null
          processed_at?: string | null
          revenuecat_event_id?: string
        }
        Relationships: []
      }
      review_reports: {
        Row: {
          created_at: string
          details: string | null
          id: string
          reason: string
          reporter_user_id: string
          review_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: string | null
          id?: string
          reason: string
          reporter_user_id: string
          review_id: string
          status?: string
        }
        Update: {
          created_at?: string
          details?: string | null
          id?: string
          reason?: string
          reporter_user_id?: string
          review_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "review_reports_reporter_user_id_fkey"
            columns: ["reporter_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "review_reports_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          appointment_id: string
          comment: string | null
          created_at: string
          id: string
          provider_id: string
          provider_reply: string | null
          provider_reply_at: string | null
          provider_reply_updated_at: string | null
          rating: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointment_id: string
          comment?: string | null
          created_at?: string
          id?: string
          provider_id: string
          provider_reply?: string | null
          provider_reply_at?: string | null
          provider_reply_updated_at?: string | null
          rating: number
          user_id: string
        }
        Update: {
          appointment_id?: string
          comment?: string | null
          created_at?: string
          id?: string
          provider_id?: string
          provider_reply?: string | null
          provider_reply_at?: string | null
          provider_reply_updated_at?: string | null
          rating?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_appointment_id_appointments_id_fk"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_user_id_users_id_fk"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_providers: {
        Row: {
          created_at: string
          id: string
          provider_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          provider_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          provider_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_providers_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_providers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      scrape_requests: {
        Row: {
          admin_notes: string | null
          agentlink_password_encrypted: string
          agentlink_username: string
          completed_at: string | null
          id: string
          import_job_id: string | null
          requesting_agent_id: string
          status: string
          submitted_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          agentlink_password_encrypted: string
          agentlink_username: string
          completed_at?: string | null
          id?: string
          import_job_id?: string | null
          requesting_agent_id: string
          status?: string
          submitted_at?: string | null
        }
        Update: {
          admin_notes?: string | null
          agentlink_password_encrypted?: string
          agentlink_username?: string
          completed_at?: string | null
          id?: string
          import_job_id?: string | null
          requesting_agent_id?: string
          status?: string
          submitted_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "scrape_requests_import_job_id_fkey"
            columns: ["import_job_id"]
            isOneToOne: false
            referencedRelation: "import_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      service_categories: {
        Row: {
          description: string | null
          icon: string | null
          id: string
          name: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          sort_order?: number | null
        }
        Update: {
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          sort_order?: number | null
        }
        Relationships: []
      }
      services: {
        Row: {
          base_price: number | null
          category_id: string
          description: string | null
          id: string
          is_public: boolean | null
          name: string
        }
        ComputedFields: never
        Insert: {
          base_price?: number | null
          category_id: string
          description?: string | null
          id?: string
          is_public?: boolean | null
          name: string
        }
        Update: {
          base_price?: number | null
          category_id?: string
          description?: string | null
          id?: string
          is_public?: boolean | null
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "services_category_id_service_categories_id_fk"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      state_licenses: {
        Row: {
          agent_id: string
          created_at: string
          expires_date: string | null
          id: string
          is_resident: boolean | null
          issued_date: string | null
          license_number: string | null
          license_type: string | null
          loa: string | null
          loa_status: string | null
          npn_number: string | null
          state_code: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          created_at?: string
          expires_date?: string | null
          id?: string
          is_resident?: boolean | null
          issued_date?: string | null
          license_number?: string | null
          license_type?: string | null
          loa?: string | null
          loa_status?: string | null
          npn_number?: string | null
          state_code: string
          updated_at?: string | null
        }
        Update: {
          agent_id?: string
          created_at?: string
          expires_date?: string | null
          id?: string
          is_resident?: boolean | null
          issued_date?: string | null
          license_number?: string | null
          license_type?: string | null
          loa?: string | null
          loa_status?: string | null
          npn_number?: string | null
          state_code?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      stripe_connect_accounts: {
        Row: {
          charges_enabled: boolean | null
          created_at: string
          details_submitted: boolean | null
          id: string
          livemode: boolean | null
          onboarding_status:
            | Database["public"]["Enums"]["connect_onboarding_status"]
            | null
          payouts_enabled: boolean | null
          provider_id: string
          stripe_account_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          charges_enabled?: boolean | null
          created_at?: string
          details_submitted?: boolean | null
          id?: string
          livemode?: boolean | null
          onboarding_status?:
            | Database["public"]["Enums"]["connect_onboarding_status"]
            | null
          payouts_enabled?: boolean | null
          provider_id: string
          stripe_account_id: string
          updated_at?: string
        }
        Update: {
          charges_enabled?: boolean | null
          created_at?: string
          details_submitted?: boolean | null
          id?: string
          livemode?: boolean | null
          onboarding_status?:
            | Database["public"]["Enums"]["connect_onboarding_status"]
            | null
          payouts_enabled?: boolean | null
          provider_id?: string
          stripe_account_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stripe_connect_accounts_provider_id_providers_id_fk"
            columns: ["provider_id"]
            isOneToOne: true
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
        ]
      }
      stripe_webhook_events: {
        Row: {
          endpoint: string | null
          event_type: string
          id: string
          payload: string | null
          processed_at: string | null
          stripe_account_id: string | null
          stripe_event_id: string
        }
        ComputedFields: never
        Insert: {
          endpoint?: string | null
          event_type: string
          id?: string
          payload?: string | null
          processed_at?: string | null
          stripe_account_id?: string | null
          stripe_event_id: string
        }
        Update: {
          endpoint?: string | null
          event_type?: string
          id?: string
          payload?: string | null
          processed_at?: string | null
          stripe_account_id?: string | null
          stripe_event_id?: string
        }
        Relationships: []
      }
      support_ticket_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          is_internal: boolean
          sender_id: string | null
          sender_type: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_internal?: boolean
          sender_id?: string | null
          sender_type?: string
          ticket_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_internal?: boolean
          sender_id?: string | null
          sender_type?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_ticket_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          assigned_to: string | null
          category: string
          created_at: string
          email: string
          id: string
          message: string
          name: string
          priority: string
          resolved_at: string | null
          status: string
          subject: string
          updated_at: string
          user_id: string | null
          user_type: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          category: string
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          priority?: string
          resolved_at?: string | null
          status?: string
          subject: string
          updated_at?: string
          user_id?: string | null
          user_type?: string | null
        }
        Update: {
          assigned_to?: string | null
          category?: string
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          priority?: string
          resolved_at?: string | null
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string | null
          user_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_credits: {
        Row: {
          balance_cents: number | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance_cents?: number | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          balance_cents?: number | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_credits_user_id_users_id_fk"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          avatar_url: string | null
          created_at: string
          default_payment_method_id: string | null
          email: string
          first_name: string | null
          id: string
          is_active: boolean
          is_admin: boolean
          is_provider: boolean | null
          last_active_at: string | null
          last_name: string | null
          password: string
          phone: string | null
          referral_code: string | null
          role: string | null
          stripe_customer_id: string | null
          token_version: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          default_payment_method_id?: string | null
          email: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          is_admin?: boolean
          is_provider?: boolean | null
          last_active_at?: string | null
          last_name?: string | null
          password: string
          phone?: string | null
          referral_code?: string | null
          role?: string | null
          stripe_customer_id?: string | null
          token_version?: number
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          default_payment_method_id?: string | null
          email?: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          is_admin?: boolean
          is_provider?: boolean | null
          last_active_at?: string | null
          last_name?: string | null
          password?: string
          phone?: string | null
          referral_code?: string | null
          role?: string | null
          stripe_customer_id?: string | null
          token_version?: number
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      lookup_migration_roster: {
        Args: { p_email: string }
        Returns: {
          contracts_ratio: string | null
          created_at: string | null
          date_joined: string | null
          depth: string | null
          email: string
          first_name: string | null
          full_name: string | null
          id: string
          import_job_id: string | null
          last_active: string | null
          last_name: string | null
          location: string | null
          raw: Json | null
          source: string
          status: string | null
          updated_at: string | null
          upline_name: string | null
        }
        SetofOptions: {
          from: "*"
          to: "migration_roster"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      appointment_status:
        | "pending"
        | "confirmed"
        | "in_progress"
        | "completed"
        | "cancelled"
      badge_type:
        | "verified_pro"
        | "top_provider"
        | "first_job"
        | "first_thousand"
        | "ten_clients"
        | "twenty_five_jobs"
        | "first_recurring"
        | "first_five_star"
      booking_link_status: "active" | "paused" | "disabled"
      connect_onboarding_status: "not_started" | "pending" | "complete"
      estimate_status:
        | "draft"
        | "sent"
        | "viewed"
        | "accepted"
        | "declined"
        | "expired"
        | "converted"
      feed_card_type:
        | "nearby_demand"
        | "profile_insight"
        | "milestone_approaching"
        | "optimization_tip"
        | "recent_activity"
      intake_status:
        | "submitted"
        | "confirmed"
        | "reviewed"
        | "converted"
        | "declined"
        | "expired"
      invoice_status:
        | "draft"
        | "sent"
        | "viewed"
        | "paid"
        | "partially_paid"
        | "overdue"
        | "void"
        | "refunded"
        | "cancelled"
      job_size: "small" | "medium" | "large"
      job_status:
        | "scheduled"
        | "in_progress"
        | "completed"
        | "cancelled"
        | "weather_held"
        | "confirmed"
        | "on_my_way"
        | "arrived"
        | "no_show"
      maintenance_reminder_frequency:
        | "monthly"
        | "quarterly"
        | "biannually"
        | "annually"
        | "custom"
      message_channel: "email" | "sms"
      message_status: "sent" | "failed" | "pending_sms"
      notification_channel: "email" | "push" | "in_app" | "sms"
      notification_delivery_status:
        | "queued"
        | "sent"
        | "delivered"
        | "failed"
        | "pending_sms"
      payment_method:
        | "cash"
        | "card"
        | "bank_transfer"
        | "check"
        | "other"
        | "stripe"
        | "credits"
      payment_status:
        | "requires_payment"
        | "processing"
        | "succeeded"
        | "failed"
        | "refunded"
      payout_status: "pending" | "in_transit" | "paid" | "failed"
      pricing_type: "fixed" | "variable" | "service_call" | "quote"
      property_type:
        | "single_family"
        | "condo"
        | "townhouse"
        | "apartment"
        | "multi_family"
      provider_plan_tier: "free" | "starter" | "professional" | "enterprise"
      quote_mode: "range" | "fixed" | "estimate_after_review"
      refund_status: "pending" | "succeeded" | "failed" | "canceled"
      urgency: "flexible" | "soon" | "urgent"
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
      appointment_status: [
        "pending",
        "confirmed",
        "in_progress",
        "completed",
        "cancelled",
      ],
      badge_type: [
        "verified_pro",
        "top_provider",
        "first_job",
        "first_thousand",
        "ten_clients",
        "twenty_five_jobs",
        "first_recurring",
        "first_five_star",
      ],
      booking_link_status: ["active", "paused", "disabled"],
      connect_onboarding_status: ["not_started", "pending", "complete"],
      estimate_status: [
        "draft",
        "sent",
        "viewed",
        "accepted",
        "declined",
        "expired",
        "converted",
      ],
      feed_card_type: [
        "nearby_demand",
        "profile_insight",
        "milestone_approaching",
        "optimization_tip",
        "recent_activity",
      ],
      intake_status: [
        "submitted",
        "confirmed",
        "reviewed",
        "converted",
        "declined",
        "expired",
      ],
      invoice_status: [
        "draft",
        "sent",
        "viewed",
        "paid",
        "partially_paid",
        "overdue",
        "void",
        "refunded",
        "cancelled",
      ],
      job_size: ["small", "medium", "large"],
      job_status: [
        "scheduled",
        "in_progress",
        "completed",
        "cancelled",
        "weather_held",
        "confirmed",
        "on_my_way",
        "arrived",
        "no_show",
      ],
      maintenance_reminder_frequency: [
        "monthly",
        "quarterly",
        "biannually",
        "annually",
        "custom",
      ],
      message_channel: ["email", "sms"],
      message_status: ["sent", "failed", "pending_sms"],
      notification_channel: ["email", "push", "in_app", "sms"],
      notification_delivery_status: [
        "queued",
        "sent",
        "delivered",
        "failed",
        "pending_sms",
      ],
      payment_method: [
        "cash",
        "card",
        "bank_transfer",
        "check",
        "other",
        "stripe",
        "credits",
      ],
      payment_status: [
        "requires_payment",
        "processing",
        "succeeded",
        "failed",
        "refunded",
      ],
      payout_status: ["pending", "in_transit", "paid", "failed"],
      pricing_type: ["fixed", "variable", "service_call", "quote"],
      property_type: [
        "single_family",
        "condo",
        "townhouse",
        "apartment",
        "multi_family",
      ],
      provider_plan_tier: ["free", "starter", "professional", "enterprise"],
      quote_mode: ["range", "fixed", "estimate_after_review"],
      refund_status: ["pending", "succeeded", "failed", "canceled"],
      urgency: ["flexible", "soon", "urgent"],
    },
  },
} as const
