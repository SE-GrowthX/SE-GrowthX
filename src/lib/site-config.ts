export const siteConfig = {
  name: "SE GrowthX",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://segrowthx.com",
  description:
    "We design and build AI chatbots, workflow automations and SaaS products for US businesses. Fixed-scope projects from $1,500. Weekly demos. You own the code.",
  location: "Chattogram, Bangladesh",
  email: "hello@segrowthx.com",
  phone: "+880 1577-720805",
  address:
    "6/G, South Khulshi, Zakir Hossain Society Road 4, Khulshi-4225, Chattogram, Bangladesh",

  nav: [
    { label: "Services", href: "/services" },
    { label: "Creative", href: "/creative" },
    { label: "Work", href: "/work" },
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ] as const,

  social: {
    linkedin: "", // TODO_REAL_CONTENT
  },

  cal: {
    softwareAi: process.env.NEXT_PUBLIC_CAL_LINK_SOFTWARE_AI ?? "",
    design: process.env.NEXT_PUBLIC_CAL_LINK_DESIGN ?? "",
    video: process.env.NEXT_PUBLIC_CAL_LINK_VIDEO ?? "",
    marketing: process.env.NEXT_PUBLIC_CAL_LINK_MARKETING ?? "",
  },
} as const;
