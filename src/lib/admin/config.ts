import type { UserRole, TeamName } from "@/lib/supabase/types";

export const TEAM_OPTIONS: readonly TeamName[] = [
  "software_ai",
  "design",
  "video",
  "marketing",
];

export type FieldDef =
  | {
      name: string;
      label: string;
      type: "text" | "textarea" | "email" | "url";
      required?: boolean;
      help?: string;
      altFor?: string;
    }
  | {
      name: string;
      label: string;
      type: "number";
      required?: boolean;
      min: number;
      max: number;
      help?: string;
    }
  | { name: string; label: string; type: "checkbox"; help?: string }
  | {
      name: string;
      label: string;
      type: "select";
      options: readonly string[];
      required?: boolean;
      help?: string;
    }
  | { name: string; label: string; type: "lines"; help?: string }
  | { name: string; label: string; type: "json"; help?: string }
  | { name: string; label: string; type: "image"; help?: string };

export interface EntityConfig {
  slug: string;
  table: "services" | "case_studies" | "products" | "testimonials" | "team_members" | "redirects";
  label: string;
  singular: string;
  nameField: string;
  statusField: "is_published" | "is_visible" | "is_active";
  orderColumn?: string;
  writeRoles: readonly UserRole[];
  teamScoped: boolean;
  publicPaths: readonly string[];
  fields: readonly FieldDef[];
  validate?: (row: Record<string, unknown>) => string | null;
}

const ENTITIES: readonly EntityConfig[] = [
  {
    slug: "services",
    table: "services",
    label: "Services",
    singular: "service",
    nameField: "title",
    statusField: "is_published",
    writeRoles: ["admin", "editor"],
    teamScoped: false,
    publicPaths: ["/", "/services"],
    fields: [
      { name: "slug", label: "Slug", type: "text", required: true, help: "Lowercase letters, numbers and hyphens. Used in the URL." },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "group", label: "Group", type: "select", options: ["software_ai", "creative"], required: true },
      { name: "starting_price", label: "Starting price", type: "text", help: "Example: Starting at $1,500" },
      { name: "features", label: "Features", type: "lines", help: "One per line." },
      { name: "deliverables", label: "Deliverables", type: "lines", help: "One per line." },
      { name: "tech_stack", label: "Tech stack", type: "lines", help: "Only tools we actually use." },
      { name: "use_cases", label: "Use cases", type: "json", help: 'JSON array: [{"industry": "...", "description": "..."}]' },
      { name: "process", label: "Process", type: "json", help: 'JSON array: [{"step": 1, "title": "...", "description": "..."}]' },
      { name: "faq", label: "FAQ", type: "json", help: 'JSON array: [{"question": "...", "answer": "..."}]' },
      { name: "display_order", label: "Display order", type: "number", required: true, min: 0, max: 999 },
      { name: "meta_title", label: "SEO title", type: "text" },
      { name: "meta_description", label: "SEO description", type: "textarea" },
      { name: "is_published", label: "Published", type: "checkbox", help: "Unchecked saves as a draft." },
    ],
  },
  {
    slug: "case-studies",
    table: "case_studies",
    label: "Work",
    singular: "work item",
    nameField: "title",
    statusField: "is_published",
    writeRoles: ["admin", "editor", "team_lead"],
    teamScoped: true,
    publicPaths: ["/work"],
    fields: [
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "team", label: "Team", type: "select", options: TEAM_OPTIONS, required: true },
      { name: "client_name", label: "Client name", type: "text", help: "Leave empty for demo builds." },
      { name: "industry", label: "Industry", type: "text" },
      { name: "is_demo", label: "Demo build", type: "checkbox", help: "Labels this as a demo build, not client work." },
      { name: "featured", label: "Featured", type: "checkbox" },
      { name: "challenge", label: "Challenge", type: "textarea" },
      { name: "solution", label: "Solution", type: "textarea" },
      { name: "tech_stack", label: "Tech stack", type: "lines", help: "One per line." },
      { name: "cover_image_url", label: "Cover image", type: "image", help: "Upload a JPEG, PNG or WebP up to 5 MB. Saved as WebP." },
      { name: "cover_image_alt", label: "Cover image alt text", type: "text", altFor: "cover_image_url" },
      { name: "display_order", label: "Display order", type: "number", required: true, min: 0, max: 999 },
      { name: "meta_title", label: "SEO title", type: "text" },
      { name: "meta_description", label: "SEO description", type: "textarea" },
      { name: "is_published", label: "Published", type: "checkbox" },
    ],
  },
  {
    slug: "products",
    table: "products",
    label: "Products",
    singular: "product",
    nameField: "title",
    statusField: "is_published",
    writeRoles: ["admin", "editor"],
    teamScoped: false,
    publicPaths: ["/products"],
    fields: [
      { name: "slug", label: "Slug", type: "text", required: true },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "status", label: "Status", type: "select", options: ["live", "beta", "coming_soon"], required: true },
      { name: "price", label: "Price", type: "text" },
      { name: "demo_url", label: "Demo URL", type: "url" },
      { name: "features", label: "Features", type: "lines", help: "One per line." },
      { name: "display_order", label: "Display order", type: "number", required: true, min: 0, max: 999 },
      { name: "meta_title", label: "SEO title", type: "text" },
      { name: "meta_description", label: "SEO description", type: "textarea" },
      { name: "is_published", label: "Published", type: "checkbox" },
    ],
  },
  {
    slug: "testimonials",
    table: "testimonials",
    label: "Testimonials",
    singular: "testimonial",
    nameField: "author_name",
    statusField: "is_visible",
    writeRoles: ["admin", "editor"],
    teamScoped: false,
    publicPaths: ["/"],
    fields: [
      { name: "author_name", label: "Name", type: "text", required: true },
      { name: "author_title", label: "Job title", type: "text", required: true },
      { name: "company", label: "Company", type: "text", required: true },
      { name: "quote", label: "Quote", type: "textarea", required: true, help: "Use the client's exact words. Do not edit the meaning." },
      { name: "rating", label: "Rating (1–5)", type: "number", min: 1, max: 5 },
      { name: "display_pages", label: "Show on pages", type: "lines", help: "One path per line, for example: / or /services/ai-agents" },
      { name: "has_written_permission", label: "Client gave written permission", type: "checkbox", help: "Required before the testimonial can be visible." },
      { name: "is_visible", label: "Visible", type: "checkbox" },
      { name: "display_order", label: "Display order", type: "number", required: true, min: 0, max: 999 },
    ],
    validate: (row) =>
      row.is_visible && !row.has_written_permission
        ? "Written permission is required before a testimonial can be visible."
        : null,
  },
  {
    slug: "redirects",
    table: "redirects",
    label: "Redirects",
    singular: "redirect",
    nameField: "source_path",
    statusField: "is_active",
    orderColumn: "created_at",
    writeRoles: ["admin"],
    teamScoped: false,
    publicPaths: [],
    fields: [
      { name: "source_path", label: "From path", type: "text", required: true, help: "Starts with /. Example: /old-page" },
      { name: "destination", label: "To", type: "url", required: true, help: "A path on this site (/services) or a full https:// URL." },
      { name: "status_code", label: "Status code", type: "number", required: true, min: 301, max: 308, help: "Use 301 for permanent moves, 302 or 307 for temporary." },
      { name: "note", label: "Note", type: "textarea", help: "Why this redirect exists. Internal only." },
      { name: "is_active", label: "Active", type: "checkbox", help: "Turn off to disable without deleting." },
    ],
    validate: (row) => {
      const source = String(row.source_path ?? "");
      const destination = String(row.destination ?? "");
      if (![301, 302, 307, 308].includes(Number(row.status_code))) {
        return "Status code must be 301, 302, 307 or 308.";
      }
      if (source === destination) return "A redirect cannot point to itself.";
      if (!source.startsWith("/")) return "From path must start with /.";
      return null;
    },
  },
  {
    slug: "team",
    table: "team_members",
    label: "Team",
    singular: "team member",
    nameField: "name",
    statusField: "is_visible",
    writeRoles: ["admin", "editor", "team_lead"],
    teamScoped: true,
    publicPaths: ["/about"],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "role", label: "Job title", type: "text", required: true },
      { name: "team", label: "Team", type: "select", options: TEAM_OPTIONS, required: true },
      { name: "bio", label: "Bio", type: "textarea" },
      { name: "avatar_url", label: "Photo", type: "image", help: "Upload a JPEG, PNG or WebP up to 5 MB. Saved as WebP." },
      { name: "avatar_alt", label: "Photo alt text", type: "text", altFor: "avatar_url" },
      { name: "linkedin_url", label: "LinkedIn URL", type: "url" },
      { name: "display_order", label: "Display order", type: "number", required: true, min: 0, max: 999 },
      { name: "is_visible", label: "Visible", type: "checkbox" },
    ],
  },
];

export function getEntityConfig(slug: string): EntityConfig | undefined {
  return ENTITIES.find((entity) => entity.slug === slug);
}

export const CONTENT_ENTITIES = ENTITIES.map(({ slug, label }) => ({ slug, label }));

export const SETTING_FIELDS: readonly { key: string; label: string; type: "text" | "email" | "url" }[] = [
  { key: "contact_email", label: "Contact email", type: "email" },
  { key: "phone", label: "Phone", type: "text" },
  { key: "address", label: "Address", type: "text" },
  { key: "social_linkedin", label: "LinkedIn URL", type: "url" },
  { key: "header_cta_text", label: "Header button text", type: "text" },
  { key: "announcement_bar", label: "Announcement bar text", type: "text" },
];

export const LEAD_STATUSES = [
  "new",
  "contacted",
  "call_booked",
  "proposal",
  "won",
  "lost",
] as const;

export const LEAD_WRITE_ROLES: readonly UserRole[] = ["admin", "team_lead", "sales"];

export const MEDIA_WRITE_ROLES: readonly UserRole[] = ["admin", "editor", "team_lead"];

export const SETTINGS_WRITE_ROLES: readonly UserRole[] = ["admin"];

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Admin",
  editor: "Editor",
  team_lead: "Team lead",
  sales: "Sales",
};

export interface NavItem {
  href: string;
  label: string;
  roles: readonly UserRole[];
}

const ALL_ROLES: readonly UserRole[] = ["admin", "editor", "team_lead", "sales"];

export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/admin", label: "Overview", roles: ALL_ROLES },
  { href: "/admin/leads", label: "Leads", roles: ALL_ROLES },
  { href: "/admin/case-studies", label: "Work", roles: ALL_ROLES },
  { href: "/admin/services", label: "Services", roles: ALL_ROLES },
  { href: "/admin/products", label: "Products", roles: ALL_ROLES },
  { href: "/admin/testimonials", label: "Testimonials", roles: ALL_ROLES },
  { href: "/admin/team", label: "Team", roles: ALL_ROLES },
  { href: "/admin/media", label: "Media", roles: MEDIA_WRITE_ROLES },
  { href: "/admin/redirects", label: "Redirects", roles: ["admin"] },
  { href: "/admin/settings", label: "Site settings", roles: ["admin", "editor"] },
];
