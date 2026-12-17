import { pageMetadata } from "@/lib/seo/metadata";
import { ServicePage } from "@/components/sections/service-page";

export const metadata = pageMetadata({
  title: "Web & SaaS Development",
  description: "Custom web apps, MVPs, and dashboards for US businesses. From idea to production in weeks. Starting at $3,000.",
  path: "/services/web-saas",
});

export default function WebSaasPage() {
  return (
    <ServicePage
      path="/services/web-saas"
      title="Web & SaaS Development"
      whoItsFor="Startups that need an MVP fast. Agencies that need a white-label dashboard. Businesses that have outgrown spreadsheets and need a custom tool."
      problem="Off-the-shelf tools don't fit your workflow. You need something custom, but hiring a full dev team is expensive and slow. You need a partner who can go from idea to production in weeks."
      deliverables={[
        "MVP development (web apps, SaaS products)",
        "Custom dashboards and admin panels",
        "API development and integrations",
        "White-label solutions for agencies",
        "Legacy system modernization",
      ]}
      useCases={[
        {
          industry: "SaaS startups",
          description:
            "MVP to validate your idea, then iterate based on user feedback.",
        },
        {
          industry: "Agencies",
          description:
            "White-label client portals, reporting dashboards, internal tools.",
        },
        {
          industry: "Service businesses",
          description:
            "Custom CRM, booking systems, client management tools.",
        },
        {
          industry: "E-commerce",
          description:
            "Custom admin tools, inventory management, analytics dashboards.",
        },
      ]}
      process={[
        {
          title: "Discovery",
          description:
            "Requirements, wireframes, architecture decisions.",
        },
        {
          title: "Design & build",
          description:
            "UI/UX design, agile sprints with weekly demos.",
        },
        {
          title: "QA & launch",
          description:
            "Testing, deployment, training.",
        },
        {
          title: "Support",
          description:
            "Bug fixes, feature additions, maintenance.",
        },
      ]}
      timeline="Typical timeline: 6–10 weeks for an MVP. Simpler tools in 3–4 weeks."
      pricing="Starting at $3,000 for simple web apps. MVPs and SaaS products scoped individually."
      faq={[
        {
          question: "How long does it take to build an MVP?",
          answer:
            "Typically 6–10 weeks from kickoff to launch. We scope aggressively to get you to market fast, then iterate.",
        },
        {
          question: "Can you work with our existing codebase?",
          answer:
            "Yes. We can extend, refactor, or modernize what you already have. We'll audit it first and give you an honest assessment.",
        },
        {
          question: "What happens after launch?",
          answer:
            "We offer ongoing support and maintenance. Monthly retainers for continued development, or ad-hoc support as needed.",
        },
        {
          question: "Do we own the code?",
          answer:
            "Yes. 100% IP ownership. We work in your GitHub repo from day one.",
        },
      ]}
      ctaTitle="Let's build your product."
      ctaSubtitle="Book a free strategy call and we'll scope your project."
    />
  );
}
