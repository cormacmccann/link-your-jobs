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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          activity_description: string | null
          activity_metadata: Json | null
          activity_title: string
          activity_type: string
          company_id: string | null
          contact_id: string | null
          created_at: string | null
          entity_id: string
          entity_type: string
          id: string
          organization_id: string
          performed_by: string | null
        }
        ComputedFields: never
        Insert: {
          activity_description?: string | null
          activity_metadata?: Json | null
          activity_title: string
          activity_type: string
          company_id?: string | null
          contact_id?: string | null
          created_at?: string | null
          entity_id: string
          entity_type: string
          id?: string
          organization_id: string
          performed_by?: string | null
        }
        Update: {
          activity_description?: string | null
          activity_metadata?: Json | null
          activity_title?: string
          activity_type?: string
          company_id?: string | null
          contact_id?: string | null
          created_at?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          organization_id?: string
          performed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_log_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_log_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_logs: {
        Row: {
          actions_executed: Json | null
          created_at: string | null
          error_message: string | null
          execution_time_ms: number | null
          id: string
          status: string
          trigger_data: Json | null
          workflow_id: string
        }
        ComputedFields: never
        Insert: {
          actions_executed?: Json | null
          created_at?: string | null
          error_message?: string | null
          execution_time_ms?: number | null
          id?: string
          status: string
          trigger_data?: Json | null
          workflow_id: string
        }
        Update: {
          actions_executed?: Json | null
          created_at?: string | null
          error_message?: string | null
          execution_time_ms?: number | null
          id?: string
          status?: string
          trigger_data?: Json | null
          workflow_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_logs_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "automation_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_workflows: {
        Row: {
          actions: NonNullable<Json>
          conditions: Json | null
          created_at: string | null
          created_by: string
          description: string | null
          enabled: boolean | null
          id: string
          last_run_at: string | null
          name: string
          organization_id: string
          run_count: number | null
          trigger_config: NonNullable<Json>
          trigger_type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          actions?: NonNullable<Json>
          conditions?: Json | null
          created_at?: string | null
          created_by: string
          description?: string | null
          enabled?: boolean | null
          id?: string
          last_run_at?: string | null
          name: string
          organization_id: string
          run_count?: number | null
          trigger_config?: NonNullable<Json>
          trigger_type: string
          updated_at?: string | null
        }
        Update: {
          actions?: NonNullable<Json>
          conditions?: Json | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          enabled?: boolean | null
          id?: string
          last_run_at?: string | null
          name?: string
          organization_id?: string
          run_count?: number | null
          trigger_config?: NonNullable<Json>
          trigger_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "automation_workflows_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_slots: {
        Row: {
          advance_booking_days: number | null
          availability: NonNullable<Json>
          buffer_after_minutes: number | null
          buffer_before_minutes: number | null
          created_at: string | null
          duration_minutes: number
          id: string
          is_active: boolean | null
          max_bookings_per_day: number | null
          organization_id: string
          slug: string | null
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          advance_booking_days?: number | null
          availability?: NonNullable<Json>
          buffer_after_minutes?: number | null
          buffer_before_minutes?: number | null
          created_at?: string | null
          duration_minutes?: number
          id?: string
          is_active?: boolean | null
          max_bookings_per_day?: number | null
          organization_id: string
          slug?: string | null
          title?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          advance_booking_days?: number | null
          availability?: NonNullable<Json>
          buffer_after_minutes?: number | null
          buffer_before_minutes?: number | null
          created_at?: string | null
          duration_minutes?: number
          id?: string
          is_active?: boolean | null
          max_bookings_per_day?: number | null
          organization_id?: string
          slug?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_slots_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_events: {
        Row: {
          all_day: boolean | null
          attendees: Json | null
          created_at: string | null
          created_by: string
          description: string | null
          ends_at: string
          event_type: string | null
          external_calendar_id: string | null
          external_event_id: string | null
          id: string
          is_recurring: boolean | null
          location: string | null
          organization_id: string
          recurrence_rule: string | null
          related_card_id: string | null
          related_company_id: string | null
          related_contact_id: string | null
          related_deal_id: string | null
          reminders: Json | null
          starts_at: string
          status: string | null
          timezone: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          all_day?: boolean | null
          attendees?: Json | null
          created_at?: string | null
          created_by: string
          description?: string | null
          ends_at: string
          event_type?: string | null
          external_calendar_id?: string | null
          external_event_id?: string | null
          id?: string
          is_recurring?: boolean | null
          location?: string | null
          organization_id: string
          recurrence_rule?: string | null
          related_card_id?: string | null
          related_company_id?: string | null
          related_contact_id?: string | null
          related_deal_id?: string | null
          reminders?: Json | null
          starts_at: string
          status?: string | null
          timezone?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          all_day?: boolean | null
          attendees?: Json | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          ends_at?: string
          event_type?: string | null
          external_calendar_id?: string | null
          external_event_id?: string | null
          id?: string
          is_recurring?: boolean | null
          location?: string | null
          organization_id?: string
          recurrence_rule?: string | null
          related_card_id?: string | null
          related_company_id?: string | null
          related_contact_id?: string | null
          related_deal_id?: string | null
          reminders?: Json | null
          starts_at?: string
          status?: string | null
          timezone?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calendar_events_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_related_card_id_fkey"
            columns: ["related_card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_related_company_id_fkey"
            columns: ["related_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_related_contact_id_fkey"
            columns: ["related_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_related_deal_id_fkey"
            columns: ["related_deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_recipients: {
        Row: {
          campaign_id: string
          clicked_at: string | null
          contact_id: string
          created_at: string
          id: string
          opened_at: string | null
          replied_at: string | null
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          clicked_at?: string | null
          contact_id: string
          created_at?: string
          id?: string
          opened_at?: string | null
          replied_at?: string | null
          sent_at?: string | null
          status?: string
        }
        Update: {
          campaign_id?: string
          clicked_at?: string | null
          contact_id?: string
          created_at?: string
          id?: string
          opened_at?: string | null
          replied_at?: string | null
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_recipients_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_recipients_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      card_activities: {
        Row: {
          activity_data: Json | null
          activity_type: string
          card_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_data?: Json | null
          activity_type: string
          card_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          activity_data?: Json | null
          activity_type?: string
          card_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "card_activities_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
        ]
      }
      card_attachments: {
        Row: {
          card_id: string
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          card_id: string
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          uploaded_by: string
        }
        Update: {
          card_id?: string
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "card_attachments_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
        ]
      }
      card_comments: {
        Row: {
          card_id: string
          comment_text: string
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          card_id: string
          comment_text: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          card_id?: string
          comment_text?: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "card_comments_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
        ]
      }
      cards: {
        Row: {
          assigned_to: string | null
          card_type: Database["public"]["Enums"]["card_type_enum"]
          completed_at: string | null
          created_at: string
          created_by: string
          description: string | null
          due_date: string | null
          id: string
          metadata: Json | null
          organization_id: string
          parent_card_id: string | null
          position: number
          priority: Database["public"]["Enums"]["card_priority_enum"]
          related_company_id: string | null
          related_contact_id: string | null
          status: Database["public"]["Enums"]["card_status_enum"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          card_type: Database["public"]["Enums"]["card_type_enum"]
          completed_at?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          due_date?: string | null
          id?: string
          metadata?: Json | null
          organization_id: string
          parent_card_id?: string | null
          position?: number
          priority?: Database["public"]["Enums"]["card_priority_enum"]
          related_company_id?: string | null
          related_contact_id?: string | null
          status?: Database["public"]["Enums"]["card_status_enum"]
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          card_type?: Database["public"]["Enums"]["card_type_enum"]
          completed_at?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          due_date?: string | null
          id?: string
          metadata?: Json | null
          organization_id?: string
          parent_card_id?: string | null
          position?: number
          priority?: Database["public"]["Enums"]["card_priority_enum"]
          related_company_id?: string | null
          related_contact_id?: string | null
          status?: Database["public"]["Enums"]["card_status_enum"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cards_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cards_parent_card_id_fkey"
            columns: ["parent_card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cards_related_company_id_fkey"
            columns: ["related_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cards_related_contact_id_fkey"
            columns: ["related_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_conversations: {
        Row: {
          assigned_to: string | null
          contact_id: string | null
          created_at: string | null
          first_message_at: string | null
          id: string
          last_message_at: string | null
          organization_id: string
          status: string
          updated_at: string | null
          visitor_email: string | null
          visitor_id: string
          visitor_metadata: Json | null
          visitor_name: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          contact_id?: string | null
          created_at?: string | null
          first_message_at?: string | null
          id?: string
          last_message_at?: string | null
          organization_id: string
          status?: string
          updated_at?: string | null
          visitor_email?: string | null
          visitor_id: string
          visitor_metadata?: Json | null
          visitor_name?: string | null
        }
        Update: {
          assigned_to?: string | null
          contact_id?: string | null
          created_at?: string | null
          first_message_at?: string | null
          id?: string
          last_message_at?: string | null
          organization_id?: string
          status?: string
          updated_at?: string | null
          visitor_email?: string | null
          visitor_id?: string
          visitor_metadata?: Json | null
          visitor_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_conversations_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_conversations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_conversations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          conversation_id: string
          created_at: string | null
          file_url: string | null
          id: string
          message_content: string
          message_type: string
          metadata: Json | null
          sender_id: string | null
          sender_type: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          created_at?: string | null
          file_url?: string | null
          id?: string
          message_content: string
          message_type?: string
          metadata?: Json | null
          sender_id?: string | null
          sender_type: string
        }
        Update: {
          conversation_id?: string
          created_at?: string | null
          file_url?: string | null
          id?: string
          message_content?: string
          message_type?: string
          metadata?: Json | null
          sender_id?: string | null
          sender_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_portals: {
        Row: {
          allow_support_tickets: boolean | null
          client_company_id: string | null
          client_contact_id: string | null
          created_at: string
          created_by: string
          custom_domain: string | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          organization_id: string
          portal_name: string
          primary_color: string | null
          secondary_color: string | null
          show_products: boolean | null
          show_services: boolean | null
          support_ticket_limit: number | null
          support_tickets_used: number | null
          updated_at: string
          welcome_message: string | null
        }
        ComputedFields: never
        Insert: {
          allow_support_tickets?: boolean | null
          client_company_id?: string | null
          client_contact_id?: string | null
          created_at?: string
          created_by: string
          custom_domain?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          organization_id: string
          portal_name: string
          primary_color?: string | null
          secondary_color?: string | null
          show_products?: boolean | null
          show_services?: boolean | null
          support_ticket_limit?: number | null
          support_tickets_used?: number | null
          updated_at?: string
          welcome_message?: string | null
        }
        Update: {
          allow_support_tickets?: boolean | null
          client_company_id?: string | null
          client_contact_id?: string | null
          created_at?: string
          created_by?: string
          custom_domain?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          organization_id?: string
          portal_name?: string
          primary_color?: string | null
          secondary_color?: string | null
          show_products?: boolean | null
          show_services?: boolean | null
          support_ticket_limit?: number | null
          support_tickets_used?: number | null
          updated_at?: string
          welcome_message?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_portals_client_company_id_fkey"
            columns: ["client_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_portals_client_contact_id_fkey"
            columns: ["client_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_portals_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          created_at: string
          id: string
          industry: string | null
          name: string
          organization_id: string
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          industry?: string | null
          name: string
          organization_id: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          industry?: string | null
          name?: string
          organization_id?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "companies_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      company_enrichment: {
        Row: {
          company_id: string
          created_at: string
          description: string | null
          domain: string | null
          employee_count: string | null
          enriched_at: string
          facebook_url: string | null
          founded_year: number | null
          id: string
          linkedin_url: string | null
          revenue: string | null
          technologies: string[] | null
          twitter_url: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          description?: string | null
          domain?: string | null
          employee_count?: string | null
          enriched_at?: string
          facebook_url?: string | null
          founded_year?: number | null
          id?: string
          linkedin_url?: string | null
          revenue?: string | null
          technologies?: string[] | null
          twitter_url?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string
          description?: string | null
          domain?: string | null
          employee_count?: string | null
          enriched_at?: string
          facebook_url?: string | null
          founded_year?: number | null
          id?: string
          linkedin_url?: string | null
          revenue?: string | null
          technologies?: string[] | null
          twitter_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_enrichment_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_scores: {
        Row: {
          activity_score: number | null
          contact_id: string
          created_at: string
          engagement_score: number | null
          fit_score: number | null
          id: string
          last_calculated_at: string
          organization_id: string
          total_score: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_score?: number | null
          contact_id: string
          created_at?: string
          engagement_score?: number | null
          fit_score?: number | null
          id?: string
          last_calculated_at?: string
          organization_id: string
          total_score?: number
          updated_at?: string
        }
        Update: {
          activity_score?: number | null
          contact_id?: string
          created_at?: string
          engagement_score?: number | null
          fit_score?: number | null
          id?: string
          last_calculated_at?: string
          organization_id?: string
          total_score?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_scores_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_scores_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_submissions: {
        Row: {
          assigned_to: string | null
          company: string | null
          created_at: string | null
          email: string
          id: string
          ip_address: string | null
          message: string
          name: string
          notes: string | null
          phone: string | null
          source_page: string | null
          status: string | null
          updated_at: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          company?: string | null
          created_at?: string | null
          email: string
          id?: string
          ip_address?: string | null
          message: string
          name: string
          notes?: string | null
          phone?: string | null
          source_page?: string | null
          status?: string | null
          updated_at?: string | null
          user_agent?: string | null
        }
        Update: {
          assigned_to?: string | null
          company?: string | null
          created_at?: string | null
          email?: string
          id?: string
          ip_address?: string | null
          message?: string
          name?: string
          notes?: string | null
          phone?: string | null
          source_page?: string | null
          status?: string | null
          updated_at?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      contacts: {
        Row: {
          company_id: string | null
          created_at: string
          email: string | null
          first_name: string
          id: string
          last_name: string
          organization_id: string
          phone: string | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          email?: string | null
          first_name: string
          id?: string
          last_name: string
          organization_id: string
          phone?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          company_id?: string | null
          created_at?: string
          email?: string | null
          first_name?: string
          id?: string
          last_name?: string
          organization_id?: string
          phone?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contacts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          content: string
          contract_number: string
          created_at: string | null
          created_by: string
          expires_at: string | null
          id: string
          organization_id: string
          pdf_url: string | null
          related_company_id: string | null
          related_contact_id: string | null
          related_deal_id: string | null
          related_quote_id: string | null
          requires_signature: boolean | null
          sent_at: string | null
          signature_data: string | null
          signature_type: string | null
          signed_at: string | null
          signed_pdf_url: string | null
          signer_email: string | null
          signer_ip: string | null
          signer_name: string | null
          status: string
          title: string
          updated_at: string | null
          viewed_at: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          contract_number: string
          created_at?: string | null
          created_by: string
          expires_at?: string | null
          id?: string
          organization_id: string
          pdf_url?: string | null
          related_company_id?: string | null
          related_contact_id?: string | null
          related_deal_id?: string | null
          related_quote_id?: string | null
          requires_signature?: boolean | null
          sent_at?: string | null
          signature_data?: string | null
          signature_type?: string | null
          signed_at?: string | null
          signed_pdf_url?: string | null
          signer_email?: string | null
          signer_ip?: string | null
          signer_name?: string | null
          status?: string
          title: string
          updated_at?: string | null
          viewed_at?: string | null
        }
        Update: {
          content?: string
          contract_number?: string
          created_at?: string | null
          created_by?: string
          expires_at?: string | null
          id?: string
          organization_id?: string
          pdf_url?: string | null
          related_company_id?: string | null
          related_contact_id?: string | null
          related_deal_id?: string | null
          related_quote_id?: string | null
          requires_signature?: boolean | null
          sent_at?: string | null
          signature_data?: string | null
          signature_type?: string | null
          signed_at?: string | null
          signed_pdf_url?: string | null
          signer_email?: string | null
          signer_ip?: string | null
          signer_name?: string | null
          status?: string
          title?: string
          updated_at?: string | null
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_related_company_id_fkey"
            columns: ["related_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_related_contact_id_fkey"
            columns: ["related_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_related_deal_id_fkey"
            columns: ["related_deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_related_quote_id_fkey"
            columns: ["related_quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      deals: {
        Row: {
          company_id: string | null
          contact_id: string | null
          created_at: string
          created_by: string
          expected_close_date: string | null
          id: string
          lost_reason: string | null
          organization_id: string
          position: number | null
          probability: number | null
          stage: Database["public"]["Enums"]["deal_stage"]
          title: string
          updated_at: string
          value: number | null
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          contact_id?: string | null
          created_at?: string
          created_by: string
          expected_close_date?: string | null
          id?: string
          lost_reason?: string | null
          organization_id: string
          position?: number | null
          probability?: number | null
          stage?: Database["public"]["Enums"]["deal_stage"]
          title: string
          updated_at?: string
          value?: number | null
        }
        Update: {
          company_id?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string
          expected_close_date?: string | null
          id?: string
          lost_reason?: string | null
          organization_id?: string
          position?: number | null
          probability?: number | null
          stage?: Database["public"]["Enums"]["deal_stage"]
          title?: string
          updated_at?: string
          value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "deals_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      detected_cookies: {
        Row: {
          cookie_name: string
          cookie_type: string | null
          detected_at: string
          domain: string | null
          duration: string | null
          id: string
          policy_id: string
          purpose: string | null
        }
        ComputedFields: never
        Insert: {
          cookie_name: string
          cookie_type?: string | null
          detected_at?: string
          domain?: string | null
          duration?: string | null
          id?: string
          policy_id: string
          purpose?: string | null
        }
        Update: {
          cookie_name?: string
          cookie_type?: string | null
          detected_at?: string
          domain?: string | null
          duration?: string | null
          id?: string
          policy_id?: string
          purpose?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "detected_cookies_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "policies"
            referencedColumns: ["id"]
          },
        ]
      }
      email_accounts: {
        Row: {
          access_token: string | null
          created_at: string
          email_address: string
          id: string
          is_active: boolean | null
          last_synced_at: string | null
          organization_id: string
          provider: string
          refresh_token: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          created_at?: string
          email_address: string
          id?: string
          is_active?: boolean | null
          last_synced_at?: string | null
          organization_id: string
          provider: string
          refresh_token?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string | null
          created_at?: string
          email_address?: string
          id?: string
          is_active?: boolean | null
          last_synced_at?: string | null
          organization_id?: string
          provider?: string
          refresh_token?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_accounts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      email_campaigns: {
        Row: {
          body: string
          clicked_count: number | null
          created_at: string
          created_by: string
          id: string
          name: string
          opened_count: number | null
          organization_id: string
          recipient_count: number | null
          replied_count: number | null
          scheduled_at: string | null
          sent_at: string | null
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          clicked_count?: number | null
          created_at?: string
          created_by: string
          id?: string
          name: string
          opened_count?: number | null
          organization_id: string
          recipient_count?: number | null
          replied_count?: number | null
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          body?: string
          clicked_count?: number | null
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          opened_count?: number | null
          organization_id?: string
          recipient_count?: number | null
          replied_count?: number | null
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_campaigns_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      email_messages: {
        Row: {
          body_html: string | null
          body_text: string | null
          cc_emails: string[] | null
          clicked_at: string | null
          created_at: string
          from_email: string
          id: string
          is_outbound: boolean | null
          message_id: string
          opened_at: string | null
          organization_id: string
          replied_at: string | null
          sent_at: string
          subject: string
          thread_id: string
          to_emails: string[]
        }
        ComputedFields: never
        Insert: {
          body_html?: string | null
          body_text?: string | null
          cc_emails?: string[] | null
          clicked_at?: string | null
          created_at?: string
          from_email: string
          id?: string
          is_outbound?: boolean | null
          message_id: string
          opened_at?: string | null
          organization_id: string
          replied_at?: string | null
          sent_at: string
          subject: string
          thread_id: string
          to_emails: string[]
        }
        Update: {
          body_html?: string | null
          body_text?: string | null
          cc_emails?: string[] | null
          clicked_at?: string | null
          created_at?: string
          from_email?: string
          id?: string
          is_outbound?: boolean | null
          message_id?: string
          opened_at?: string | null
          organization_id?: string
          replied_at?: string | null
          sent_at?: string
          subject?: string
          thread_id?: string
          to_emails?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "email_messages_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "email_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      email_templates: {
        Row: {
          body: string
          category: string | null
          created_at: string
          created_by: string
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
          subject: string
          updated_at: string
          usage_count: number | null
        }
        ComputedFields: never
        Insert: {
          body: string
          category?: string | null
          created_at?: string
          created_by: string
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
          subject: string
          updated_at?: string
          usage_count?: number | null
        }
        Update: {
          body?: string
          category?: string | null
          created_at?: string
          created_by?: string
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
          subject?: string
          updated_at?: string
          usage_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "email_templates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      email_threads: {
        Row: {
          company_id: string | null
          contact_id: string | null
          created_at: string
          deal_id: string | null
          email_account_id: string
          id: string
          last_message_at: string
          organization_id: string
          subject: string
          thread_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          email_account_id: string
          id?: string
          last_message_at: string
          organization_id: string
          subject: string
          thread_id: string
          updated_at?: string
        }
        Update: {
          company_id?: string | null
          contact_id?: string | null
          created_at?: string
          deal_id?: string | null
          email_account_id?: string
          id?: string
          last_message_at?: string
          organization_id?: string
          subject?: string
          thread_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_threads_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_threads_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_threads_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_threads_email_account_id_fkey"
            columns: ["email_account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_threads_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          amount: number
          created_at: string | null
          description: string
          id: string
          invoice_id: string
          quantity: number
          tax_rate: number | null
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          description: string
          id?: string
          invoice_id: string
          quantity?: number
          tax_rate?: number | null
          unit_price: number
        }
        Update: {
          amount?: number
          created_at?: string | null
          description?: string
          id?: string
          invoice_id?: string
          quantity?: number
          tax_rate?: number | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          created_at: string | null
          created_by: string
          currency: string | null
          customer_email: string
          customer_name: string
          discount_amount: number | null
          due_date: string | null
          id: string
          invoice_number: string
          issue_date: string | null
          metadata: Json | null
          notes: string | null
          organization_id: string
          paid_at: string | null
          payment_link: string | null
          related_company_id: string | null
          related_contact_id: string | null
          related_deal_id: string | null
          status: string
          stripe_invoice_id: string | null
          stripe_payment_intent_id: string | null
          tax_amount: number | null
          total_amount: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by: string
          currency?: string | null
          customer_email: string
          customer_name: string
          discount_amount?: number | null
          due_date?: string | null
          id?: string
          invoice_number: string
          issue_date?: string | null
          metadata?: Json | null
          notes?: string | null
          organization_id: string
          paid_at?: string | null
          payment_link?: string | null
          related_company_id?: string | null
          related_contact_id?: string | null
          related_deal_id?: string | null
          status?: string
          stripe_invoice_id?: string | null
          stripe_payment_intent_id?: string | null
          tax_amount?: number | null
          total_amount: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string
          currency?: string | null
          customer_email?: string
          customer_name?: string
          discount_amount?: number | null
          due_date?: string | null
          id?: string
          invoice_number?: string
          issue_date?: string | null
          metadata?: Json | null
          notes?: string | null
          organization_id?: string
          paid_at?: string | null
          payment_link?: string | null
          related_company_id?: string | null
          related_contact_id?: string | null
          related_deal_id?: string | null
          status?: string
          stripe_invoice_id?: string | null
          stripe_payment_intent_id?: string | null
          tax_amount?: number | null
          total_amount?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_related_company_id_fkey"
            columns: ["related_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_related_contact_id_fkey"
            columns: ["related_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_related_deal_id_fkey"
            columns: ["related_deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
        ]
      }
      job_sources: {
        Row: {
          created_at: string
          embed_config: Json | null
          id: string
          is_active: boolean
          last_synced_at: string | null
          name: string
          source_url: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          embed_config?: Json | null
          id?: string
          is_active?: boolean
          last_synced_at?: string | null
          name: string
          source_url: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          embed_config?: Json | null
          id?: string
          is_active?: boolean
          last_synced_at?: string | null
          name?: string
          source_url?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      jobs: {
        Row: {
          company_name: string
          created_at: string
          description: string | null
          id: string
          job_source_id: string | null
          job_title: string
          job_type: string | null
          job_url: string
          last_synced_at: string
          linkedin_url: string
          location: string | null
          posted_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_name: string
          created_at?: string
          description?: string | null
          id?: string
          job_source_id?: string | null
          job_title: string
          job_type?: string | null
          job_url: string
          last_synced_at?: string
          linkedin_url: string
          location?: string | null
          posted_date?: string | null
          updated_at?: string
        }
        Update: {
          company_name?: string
          created_at?: string
          description?: string | null
          id?: string
          job_source_id?: string | null
          job_title?: string
          job_type?: string | null
          job_url?: string
          last_synced_at?: string
          linkedin_url?: string
          location?: string | null
          posted_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "jobs_job_source_id_fkey"
            columns: ["job_source_id"]
            isOneToOne: false
            referencedRelation: "job_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      message_boards: {
        Row: {
          created_at: string
          created_by: string
          id: string
          organization_id: string
          project_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          organization_id: string
          project_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          organization_id?: string
          project_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_boards_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_boards_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string
          created_at: string
          created_by: string
          id: string
          message_board_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by: string
          id?: string
          message_board_id: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          message_board_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_message_board_id_fkey"
            columns: ["message_board_id"]
            isOneToOne: false
            referencedRelation: "message_boards"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          company_description: string | null
          created_at: string
          id: string
          logo_url: string | null
          name: string
          primary_color: string | null
          secondary_color: string | null
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          company_description?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          name: string
          primary_color?: string | null
          secondary_color?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          company_description?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          name?: string
          primary_color?: string | null
          secondary_color?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      policies: {
        Row: {
          content: string | null
          created_at: string
          id: string
          policy_type: Database["public"]["Enums"]["policy_type"]
          status: Database["public"]["Enums"]["policy_status"]
          updated_at: string
          user_id: string
          version: number
          website_name: string | null
          website_url: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          id?: string
          policy_type: Database["public"]["Enums"]["policy_type"]
          status?: Database["public"]["Enums"]["policy_status"]
          updated_at?: string
          user_id: string
          version?: number
          website_name?: string | null
          website_url: string
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: string
          policy_type?: Database["public"]["Enums"]["policy_type"]
          status?: Database["public"]["Enums"]["policy_status"]
          updated_at?: string
          user_id?: string
          version?: number
          website_name?: string | null
          website_url?: string
        }
        Relationships: []
      }
      policy_conversations: {
        Row: {
          answers: NonNullable<Json>
          completed: boolean
          created_at: string
          current_step: string | null
          id: string
          messages: NonNullable<Json>
          policy_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          completed?: boolean
          created_at?: string
          current_step?: string | null
          id?: string
          messages?: NonNullable<Json>
          policy_id: string
          updated_at?: string
        }
        Update: {
          answers?: NonNullable<Json>
          completed?: boolean
          created_at?: string
          current_step?: string | null
          id?: string
          messages?: NonNullable<Json>
          policy_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "policy_conversations_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "policies"
            referencedColumns: ["id"]
          },
        ]
      }
      policy_versions: {
        Row: {
          changes_summary: string | null
          content: string
          created_at: string
          id: string
          policy_id: string
          version: number
        }
        ComputedFields: never
        Insert: {
          changes_summary?: string | null
          content: string
          created_at?: string
          id?: string
          policy_id: string
          version: number
        }
        Update: {
          changes_summary?: string | null
          content?: string
          created_at?: string
          id?: string
          policy_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "policy_versions_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "policies"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_products: {
        Row: {
          created_at: string | null
          currency: string | null
          display_order: number | null
          id: string
          image_url: string | null
          is_active: boolean | null
          organization_id: string
          portal_id: string
          price: number | null
          product_description: string | null
          product_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          currency?: string | null
          display_order?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          organization_id: string
          portal_id: string
          price?: number | null
          product_description?: string | null
          product_name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          currency?: string | null
          display_order?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          organization_id?: string
          portal_id?: string
          price?: number | null
          product_description?: string | null
          product_name?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_products_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_products_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_portals"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_questionnaire_responses: {
        Row: {
          client_contact_id: string | null
          completed_at: string | null
          created_at: string | null
          id: string
          portal_id: string
          questionnaire_id: string
          responses: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_contact_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          portal_id: string
          questionnaire_id: string
          responses?: Json | null
          updated_at?: string | null
        }
        Update: {
          client_contact_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          portal_id?: string
          questionnaire_id?: string
          responses?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_questionnaire_responses_client_contact_id_fkey"
            columns: ["client_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_questionnaire_responses_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_portals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_questionnaire_responses_questionnaire_id_fkey"
            columns: ["questionnaire_id"]
            isOneToOne: false
            referencedRelation: "portal_questionnaires"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_questionnaires: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          id: string
          is_required: boolean | null
          organization_id: string
          portal_id: string
          questions: Json | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_required?: boolean | null
          organization_id: string
          portal_id: string
          questions?: Json | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          is_required?: boolean | null
          organization_id?: string
          portal_id?: string
          questions?: Json | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_questionnaires_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_questionnaires_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_portals"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_responses: {
        Row: {
          completed_at: string | null
          contact_id: string | null
          created_at: string
          id: string
          portal_id: string
          response_data: Json | null
          section_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string
          id?: string
          portal_id: string
          response_data?: Json | null
          section_id: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string
          id?: string
          portal_id?: string
          response_data?: Json | null
          section_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_responses_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_responses_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_portals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_responses_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "portal_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_sections: {
        Row: {
          content: Json | null
          created_at: string
          description: string | null
          id: string
          is_required: boolean | null
          portal_id: string
          position: number | null
          section_type: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: Json | null
          created_at?: string
          description?: string | null
          id?: string
          is_required?: boolean | null
          portal_id: string
          position?: number | null
          section_type: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: Json | null
          created_at?: string
          description?: string | null
          id?: string
          is_required?: boolean | null
          portal_id?: string
          position?: number | null
          section_type?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_sections_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_portals"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_services: {
        Row: {
          created_at: string | null
          currency: string | null
          display_order: number | null
          duration: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          organization_id: string
          portal_id: string
          price: number | null
          service_description: string | null
          service_name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          currency?: string | null
          display_order?: number | null
          duration?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          organization_id: string
          portal_id: string
          price?: number | null
          service_description?: string | null
          service_name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          currency?: string | null
          display_order?: number | null
          duration?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          organization_id?: string
          portal_id?: string
          price?: number | null
          service_description?: string | null
          service_name?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portal_services_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_services_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "client_portals"
            referencedColumns: ["id"]
          },
        ]
      }
      portfolio_items: {
        Row: {
          case_study: Json | null
          client_name: string
          client_url: string | null
          completion_date: string | null
          created_at: string | null
          created_by: string
          description: string | null
          display_order: number | null
          id: string
          industry: string | null
          is_featured: boolean | null
          is_published: boolean | null
          logo_url: string | null
          organization_id: string
          preliminary_gallery: string[] | null
          project_type: string | null
          screenshot_url: string | null
          screenshots: string[] | null
          services: string[] | null
          technologies: string[] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          case_study?: Json | null
          client_name: string
          client_url?: string | null
          completion_date?: string | null
          created_at?: string | null
          created_by: string
          description?: string | null
          display_order?: number | null
          id?: string
          industry?: string | null
          is_featured?: boolean | null
          is_published?: boolean | null
          logo_url?: string | null
          organization_id: string
          preliminary_gallery?: string[] | null
          project_type?: string | null
          screenshot_url?: string | null
          screenshots?: string[] | null
          services?: string[] | null
          technologies?: string[] | null
          updated_at?: string | null
        }
        Update: {
          case_study?: Json | null
          client_name?: string
          client_url?: string | null
          completion_date?: string | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          display_order?: number | null
          id?: string
          industry?: string | null
          is_featured?: boolean | null
          is_published?: boolean | null
          logo_url?: string | null
          organization_id?: string
          preliminary_gallery?: string[] | null
          project_type?: string | null
          screenshot_url?: string | null
          screenshots?: string[] | null
          services?: string[] | null
          technologies?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "portfolio_items_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      project_documents: {
        Row: {
          content: string | null
          created_at: string
          created_by: string
          doc_type: string | null
          id: string
          project_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          created_by: string
          doc_type?: string | null
          id?: string
          project_id: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string | null
          created_at?: string
          created_by?: string
          doc_type?: string | null
          id?: string
          project_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_members: {
        Row: {
          created_at: string
          id: string
          project_id: string
          role: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          project_id: string
          role?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          project_id?: string
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_milestones: {
        Row: {
          completed: boolean | null
          created_at: string
          created_by: string
          description: string | null
          due_date: string | null
          id: string
          project_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          created_at?: string
          created_by: string
          description?: string | null
          due_date?: string | null
          id?: string
          project_id: string
          title: string
          updated_at?: string
        }
        Update: {
          completed?: boolean | null
          created_at?: string
          created_by?: string
          description?: string | null
          due_date?: string | null
          id?: string
          project_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_milestones_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_posts: {
        Row: {
          assigned_to: string | null
          attachments: Json | null
          content: string
          created_at: string
          created_by: string
          id: string
          organization_id: string
          parent_post_id: string | null
          post_type: string | null
          project_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          attachments?: Json | null
          content: string
          created_at?: string
          created_by: string
          id?: string
          organization_id: string
          parent_post_id?: string | null
          post_type?: string | null
          project_id: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          attachments?: Json | null
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          organization_id?: string
          parent_post_id?: string | null
          post_type?: string | null
          project_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_posts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_posts_parent_post_id_fkey"
            columns: ["parent_post_id"]
            isOneToOne: false
            referencedRelation: "project_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_posts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          id: string
          name: string
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          name: string
          organization_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          name?: string
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_items: {
        Row: {
          amount: number
          created_at: string | null
          description: string
          display_order: number | null
          id: string
          quantity: number
          quote_id: string
          tax_rate: number | null
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          description: string
          display_order?: number | null
          id?: string
          quantity?: number
          quote_id: string
          tax_rate?: number | null
          unit_price: number
        }
        Update: {
          amount?: number
          created_at?: string | null
          description?: string
          display_order?: number | null
          id?: string
          quantity?: number
          quote_id?: string
          tax_rate?: number | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "quote_items_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      quotes: {
        Row: {
          accepted_at: string | null
          client_notes: string | null
          client_signature: string | null
          converted_to_invoice_id: string | null
          converted_to_project_id: string | null
          created_at: string | null
          created_by: string
          currency: string | null
          description: string | null
          discount_amount: number | null
          id: string
          organization_id: string
          quote_number: string
          rejected_at: string | null
          related_company_id: string | null
          related_contact_id: string | null
          related_deal_id: string | null
          sent_at: string | null
          status: string
          subtotal: number
          tax_amount: number | null
          title: string
          total_amount: number
          updated_at: string | null
          valid_until: string | null
          viewed_at: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          client_notes?: string | null
          client_signature?: string | null
          converted_to_invoice_id?: string | null
          converted_to_project_id?: string | null
          created_at?: string | null
          created_by: string
          currency?: string | null
          description?: string | null
          discount_amount?: number | null
          id?: string
          organization_id: string
          quote_number: string
          rejected_at?: string | null
          related_company_id?: string | null
          related_contact_id?: string | null
          related_deal_id?: string | null
          sent_at?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number | null
          title: string
          total_amount?: number
          updated_at?: string | null
          valid_until?: string | null
          viewed_at?: string | null
        }
        Update: {
          accepted_at?: string | null
          client_notes?: string | null
          client_signature?: string | null
          converted_to_invoice_id?: string | null
          converted_to_project_id?: string | null
          created_at?: string | null
          created_by?: string
          currency?: string | null
          description?: string | null
          discount_amount?: number | null
          id?: string
          organization_id?: string
          quote_number?: string
          rejected_at?: string | null
          related_company_id?: string | null
          related_contact_id?: string | null
          related_deal_id?: string | null
          sent_at?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number | null
          title?: string
          total_amount?: number
          updated_at?: string | null
          valid_until?: string | null
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotes_converted_to_invoice_id_fkey"
            columns: ["converted_to_invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_converted_to_project_id_fkey"
            columns: ["converted_to_project_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_related_company_id_fkey"
            columns: ["related_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_related_contact_id_fkey"
            columns: ["related_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_related_deal_id_fkey"
            columns: ["related_deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          content: string
          created_at: string
          helpful_count: number | null
          id: string
          organization_id: string | null
          rating: number
          review_date: string
          reviewer_avatar: string | null
          reviewer_name: string
          source: string
          source_url: string | null
          title: string | null
          updated_at: string
          verified: boolean | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          helpful_count?: number | null
          id?: string
          organization_id?: string | null
          rating: number
          review_date?: string
          reviewer_avatar?: string | null
          reviewer_name: string
          source?: string
          source_url?: string | null
          title?: string | null
          updated_at?: string
          verified?: boolean | null
        }
        Update: {
          content?: string
          created_at?: string
          helpful_count?: number | null
          id?: string
          organization_id?: string | null
          rating?: number
          review_date?: string
          reviewer_avatar?: string | null
          reviewer_name?: string
          source?: string
          source_url?: string | null
          title?: string | null
          updated_at?: string
          verified?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      support_email_addresses: {
        Row: {
          address_type: string
          created_at: string | null
          email_address: string
          id: string
          is_active: boolean | null
          last_used_at: string | null
          organization_id: string
          thread_id: string | null
        }
        ComputedFields: never
        Insert: {
          address_type: string
          created_at?: string | null
          email_address: string
          id?: string
          is_active?: boolean | null
          last_used_at?: string | null
          organization_id: string
          thread_id?: string | null
        }
        Update: {
          address_type?: string
          created_at?: string | null
          email_address?: string
          id?: string
          is_active?: boolean | null
          last_used_at?: string | null
          organization_id?: string
          thread_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_email_addresses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_email_addresses_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "email_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          assigned_to: string | null
          created_at: string
          created_by: string
          description: string | null
          due_date: string | null
          id: string
          organization_id: string
          priority: Database["public"]["Enums"]["task_priority"]
          project_id: string | null
          status: Database["public"]["Enums"]["task_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          due_date?: string | null
          id?: string
          organization_id: string
          priority?: Database["public"]["Enums"]["task_priority"]
          project_id?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          due_date?: string | null
          id?: string
          organization_id?: string
          priority?: Database["public"]["Enums"]["task_priority"]
          project_id?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      time_entries: {
        Row: {
          created_at: string | null
          description: string
          duration_minutes: number | null
          ended_at: string | null
          hourly_rate: number | null
          id: string
          is_billable: boolean | null
          is_invoiced: boolean | null
          organization_id: string
          related_card_id: string | null
          related_company_id: string | null
          related_contact_id: string | null
          related_deal_id: string | null
          related_invoice_id: string | null
          started_at: string
          total_amount: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description: string
          duration_minutes?: number | null
          ended_at?: string | null
          hourly_rate?: number | null
          id?: string
          is_billable?: boolean | null
          is_invoiced?: boolean | null
          organization_id: string
          related_card_id?: string | null
          related_company_id?: string | null
          related_contact_id?: string | null
          related_deal_id?: string | null
          related_invoice_id?: string | null
          started_at: string
          total_amount?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string
          duration_minutes?: number | null
          ended_at?: string | null
          hourly_rate?: number | null
          id?: string
          is_billable?: boolean | null
          is_invoiced?: boolean | null
          organization_id?: string
          related_card_id?: string | null
          related_company_id?: string | null
          related_contact_id?: string | null
          related_deal_id?: string | null
          related_invoice_id?: string | null
          started_at?: string
          total_amount?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_entries_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_related_card_id_fkey"
            columns: ["related_card_id"]
            isOneToOne: false
            referencedRelation: "cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_related_company_id_fkey"
            columns: ["related_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_related_contact_id_fkey"
            columns: ["related_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_related_deal_id_fkey"
            columns: ["related_deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_related_invoice_id_fkey"
            columns: ["related_invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      todo_items: {
        Row: {
          assigned_to: string | null
          completed: boolean | null
          created_at: string
          created_by: string
          description: string | null
          due_date: string | null
          id: string
          position: number | null
          title: string
          todo_list_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          completed?: boolean | null
          created_at?: string
          created_by: string
          description?: string | null
          due_date?: string | null
          id?: string
          position?: number | null
          title: string
          todo_list_id: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          completed?: boolean | null
          created_at?: string
          created_by?: string
          description?: string | null
          due_date?: string | null
          id?: string
          position?: number | null
          title?: string
          todo_list_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "todo_items_todo_list_id_fkey"
            columns: ["todo_list_id"]
            isOneToOne: false
            referencedRelation: "todo_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      todo_lists: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          id: string
          project_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          project_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          project_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "todo_lists_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          organization_id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organization_id: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_invoice_number: { Args: { org_id: string }; Returns: string }
      generate_thread_email: {
        Args: { base_domain: string; org_id: string; thread_uuid: string }
        Returns: string
      }
      get_user_organizations: {
        Args: { _user_id: string }
        Returns: {
          created_at: string
          id: string
          name: string
          role: Database["public"]["Enums"]["app_role"]
        }[]
      }
      has_role_in_org: {
        Args: {
          _organization_id: string
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_org_member: {
        Args: { _organization_id: string; _user_id: string }
        Returns: boolean
      }
      sync_all_linkedin_jobs: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "owner" | "admin" | "member" | "guest" | "super_admin"
      card_priority_enum: "urgent" | "high" | "normal" | "low"
      card_status_enum: "active" | "completed" | "archived" | "cancelled"
      card_type_enum:
        | "project"
        | "deal"
        | "task"
        | "support"
        | "milestone"
        | "note"
      deal_stage:
        | "lead"
        | "qualified"
        | "proposal"
        | "negotiation"
        | "won"
        | "lost"
      policy_status: "draft" | "in_progress" | "completed" | "published"
      policy_type:
        | "privacy_policy"
        | "cookie_policy"
        | "terms_of_service"
        | "gdpr_compliance"
        | "ccpa_compliance"
      task_priority: "low" | "medium" | "high" | "urgent"
      task_status: "todo" | "in_progress" | "review" | "done"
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
      app_role: ["owner", "admin", "member", "guest", "super_admin"],
      card_priority_enum: ["urgent", "high", "normal", "low"],
      card_status_enum: ["active", "completed", "archived", "cancelled"],
      card_type_enum: [
        "project",
        "deal",
        "task",
        "support",
        "milestone",
        "note",
      ],
      deal_stage: [
        "lead",
        "qualified",
        "proposal",
        "negotiation",
        "won",
        "lost",
      ],
      policy_status: ["draft", "in_progress", "completed", "published"],
      policy_type: [
        "privacy_policy",
        "cookie_policy",
        "terms_of_service",
        "gdpr_compliance",
        "ccpa_compliance",
      ],
      task_priority: ["low", "medium", "high", "urgent"],
      task_status: ["todo", "in_progress", "review", "done"],
    },
  },
} as const
