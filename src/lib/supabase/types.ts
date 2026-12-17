export type UserRole = "admin" | "editor" | "team_lead" | "sales";
export type TeamName = "software_ai" | "design" | "video" | "marketing";
export type ServiceGroup = "software_ai" | "creative";
export type ProductStatus = "live" | "beta" | "coming_soon";
export type ServiceNeedType =
  | "ai_chatbot"
  | "automation"
  | "web_saas"
  | "design"
  | "video"
  | "marketing"
  | "other";
export type BudgetRange =
  | "under_2k"
  | "2k_5k"
  | "5k_15k"
  | "15k_plus"
  | "not_sure";
export type LeadStatus =
  | "new"
  | "contacted"
  | "call_booked"
  | "proposal"
  | "won"
  | "lost";

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          role: UserRole;
          team: TeamName | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name: string;
          role?: UserRole;
          team?: TeamName | null;
          avatar_url?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["users"]["Insert"]>;
        Relationships: [];
      };
      team_members: {
        Row: {
          id: string;
          name: string;
          role: string;
          bio: string | null;
          team: TeamName;
          avatar_url: string | null;
          avatar_alt: string | null;
          linkedin_url: string | null;
          display_order: number;
          is_visible: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          role: string;
          bio?: string | null;
          team: TeamName;
          avatar_url?: string | null;
          avatar_alt?: string | null;
          linkedin_url?: string | null;
          display_order?: number;
          is_visible?: boolean;
        };
        Update: Partial<
          Database["public"]["Tables"]["team_members"]["Insert"]
        >;
        Relationships: [];
      };
      services: {
        Row: {
          id: string;
          slug: string;
          title: string;
          description: string | null;
          group: ServiceGroup;
          icon: string | null;
          features: string[];
          deliverables: string[];
          use_cases: { industry: string; description: string }[];
          process: { step: number; title: string; description: string }[];
          tech_stack: string[];
          starting_price: string | null;
          faq: { question: string; answer: string }[];
          display_order: number;
          meta_title: string | null;
          meta_description: string | null;
          og_image_url: string | null;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          description?: string | null;
          group: ServiceGroup;
          icon?: string | null;
          features?: string[];
          deliverables?: string[];
          use_cases?: { industry: string; description: string }[];
          process?: { step: number; title: string; description: string }[];
          tech_stack?: string[];
          starting_price?: string | null;
          faq?: { question: string; answer: string }[];
          display_order?: number;
          meta_title?: string | null;
          meta_description?: string | null;
          og_image_url?: string | null;
          is_published?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["services"]["Insert"]>;
        Relationships: [];
      };
      case_studies: {
        Row: {
          id: string;
          slug: string;
          title: string;
          client_name: string | null;
          industry: string | null;
          team: TeamName;
          service_ids: string[];
          is_demo: boolean;
          challenge: string | null;
          solution: string | null;
          tech_stack: string[];
          results: { metric: string; value: string; change?: string }[];
          testimonial_id: string | null;
          cover_image_url: string | null;
          cover_image_alt: string | null;
          gallery: string[];
          featured: boolean;
          display_order: number;
          meta_title: string | null;
          meta_description: string | null;
          og_image_url: string | null;
          is_published: boolean;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          client_name?: string | null;
          industry?: string | null;
          team: TeamName;
          service_ids?: string[];
          is_demo?: boolean;
          challenge?: string | null;
          solution?: string | null;
          tech_stack?: string[];
          results?: { metric: string; value: string; change?: string }[];
          testimonial_id?: string | null;
          cover_image_url?: string | null;
          cover_image_alt?: string | null;
          gallery?: string[];
          featured?: boolean;
          display_order?: number;
          meta_title?: string | null;
          meta_description?: string | null;
          og_image_url?: string | null;
          is_published?: boolean;
          published_at?: string | null;
        };
        Update: Partial<
          Database["public"]["Tables"]["case_studies"]["Insert"]
        >;
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          slug: string;
          title: string;
          description: string | null;
          status: ProductStatus;
          price: string | null;
          demo_url: string | null;
          screenshots: string[];
          features: string[];
          display_order: number;
          meta_title: string | null;
          meta_description: string | null;
          og_image_url: string | null;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          description?: string | null;
          status?: ProductStatus;
          price?: string | null;
          demo_url?: string | null;
          screenshots?: string[];
          features?: string[];
          display_order?: number;
          meta_title?: string | null;
          meta_description?: string | null;
          og_image_url?: string | null;
          is_published?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
        Relationships: [];
      };
      testimonials: {
        Row: {
          id: string;
          author_name: string;
          author_title: string;
          company: string;
          avatar_url: string | null;
          has_written_permission: boolean;
          quote: string;
          rating: number | null;
          display_pages: string[];
          is_visible: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          author_name: string;
          author_title: string;
          company: string;
          avatar_url?: string | null;
          has_written_permission?: boolean;
          quote: string;
          rating?: number | null;
          display_pages?: string[];
          is_visible?: boolean;
          display_order?: number;
        };
        Update: Partial<
          Database["public"]["Tables"]["testimonials"]["Insert"]
        >;
        Relationships: [];
      };
      leads: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          company: string | null;
          website: string | null;
          service_need: ServiceNeedType;
          budget_range: BudgetRange | null;
          details: string;
          team: TeamName;
          status: LeadStatus;
          assigned_to: string | null;
          utm_source: string | null;
          utm_medium: string | null;
          utm_campaign: string | null;
          landing_page: string | null;
          referrer: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          email: string;
          company?: string | null;
          website?: string | null;
          service_need: ServiceNeedType;
          budget_range?: BudgetRange | null;
          details: string;
          team: TeamName;
          status?: LeadStatus;
          assigned_to?: string | null;
          utm_source?: string | null;
          utm_medium?: string | null;
          utm_campaign?: string | null;
          landing_page?: string | null;
          referrer?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["leads"]["Insert"]>;
        Relationships: [];
      };
      lead_notes: {
        Row: {
          id: string;
          lead_id: string;
          author_id: string;
          content: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          lead_id: string;
          author_id: string;
          content: string;
        };
        Update: Partial<Database["public"]["Tables"]["lead_notes"]["Insert"]>;
        Relationships: [];
      };
      site_settings: {
        Row: {
          id: string;
          key: string;
          value: string | null;
          updated_by: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          value?: string | null;
          updated_by?: string | null;
        };
        Update: Partial<
          Database["public"]["Tables"]["site_settings"]["Insert"]
        >;
        Relationships: [];
      };
      media: {
        Row: {
          id: string;
          url: string;
          filename: string;
          alt_text: string;
          mime_type: string;
          width: number | null;
          height: number | null;
          size_bytes: number | null;
          uploaded_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          url: string;
          filename: string;
          alt_text: string;
          mime_type: string;
          width?: number | null;
          height?: number | null;
          size_bytes?: number | null;
          uploaded_by?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["media"]["Insert"]>;
        Relationships: [];
      };
      activity_log: {
        Row: {
          id: string;
          user_id: string;
          action: string;
          entity_type: string;
          entity_id: string | null;
          details: Record<string, unknown> | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          action: string;
          entity_type: string;
          entity_id?: string | null;
          details?: Record<string, unknown> | null;
        };
        Update: Partial<
          Database["public"]["Tables"]["activity_log"]["Insert"]
        >;
        Relationships: [];
      };
      content_versions: {
        Row: {
          id: string;
          entity_type: string;
          entity_id: string;
          version_data: Record<string, unknown>;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          entity_type: string;
          entity_id: string;
          version_data: Record<string, unknown>;
          created_by?: string | null;
        };
        Update: Partial<
          Database["public"]["Tables"]["content_versions"]["Insert"]
        >;
        Relationships: [];
      };
      form_submissions: {
        Row: {
          id: string;
          ip_hash: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          ip_hash: string;
        };
        Update: Partial<Database["public"]["Tables"]["form_submissions"]["Insert"]>;
        Relationships: [];
      };
      redirects: {
        Row: {
          id: string;
          source_path: string;
          destination: string;
          status_code: number;
          is_active: boolean;
          note: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          source_path: string;
          destination: string;
          status_code?: number;
          is_active?: boolean;
          note?: string | null;
          created_by?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["redirects"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: {
      user_role: UserRole;
      team_name: TeamName;
      service_group: ServiceGroup;
      product_status: ProductStatus;
      service_need_type: ServiceNeedType;
      budget_range: BudgetRange;
      lead_status: LeadStatus;
    };
  };
}
