export interface NavItem {
  label: string;
  href: string;
}

export interface TeamMember {
  name: string;
  role: string;
  team: "software_ai" | "design" | "video" | "marketing";
  bio: string;
  avatar: string | null;
  linkedin: string | null;
  display_order: number;
}

export interface Testimonial {
  quote: string;
  author_name: string;
  author_title: string;
  company: string;
  avatar: string | null;
  rating: number;
  display_pages: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  client_name: string | null;
  industry: string;
  team: "software_ai" | "design" | "video" | "marketing";
  is_demo: boolean;
  challenge: string;
  solution: string;
  tech_stack: string[];
  results: { metric: string; value: string; change: string }[];
  cover_image_url: string | null;
  featured: boolean;
}

export interface Service {
  slug: string;
  title: string;
  description: string;
  group: "software_ai" | "creative";
  icon: string;
  features: string[];
  starting_price: string;
}

export interface Product {
  slug: string;
  title: string;
  description: string;
  status: "live" | "beta" | "coming_soon";
  price: string | null;
  demo_url: string | null;
}

export interface Lead {
  id: string;
  full_name: string;
  email: string;
  company: string | null;
  service_need:
    | "ai_chatbot"
    | "automation"
    | "web_saas"
    | "design"
    | "video"
    | "marketing"
    | "other";
  budget_range:
    | "under_2k"
    | "2k_5k"
    | "5k_15k"
    | "15k_plus"
    | "not_sure"
    | null;
  details: string;
  team: "software_ai" | "design" | "video" | "marketing";
  status:
    | "new"
    | "contacted"
    | "call_booked"
    | "proposal"
    | "won"
    | "lost";
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  created_at: string;
}
