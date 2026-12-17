import { pageMetadata } from "@/lib/seo/metadata";
import { ServicePage } from "@/components/sections/service-page";

export const metadata = pageMetadata({
  title: "Workflow Automation",
  description: "CRM, lead routing, and document automation for US businesses. Connect your tools into automated workflows. Starting at $1,500.",
  path: "/services/automation",
});

export default function AutomationPage() {
  return (
    <ServicePage
      path="/services/automation"
      title="Workflow Automation"
      whoItsFor="Businesses drowning in manual data entry, copy-pasting between tools, and repetitive tasks that eat up hours every week."
      problem="Your team wastes time on tasks that software should handle: updating spreadsheets, routing leads, sending follow-ups, generating reports. Every hour spent on busywork is an hour not spent on clients."
      deliverables={[
        "CRM automation (lead routing, follow-up sequences, deal stage updates)",
        "Document automation (invoice generation, contract workflows, approval chains)",
        "Data sync between tools (no more copy-pasting between apps)",
        "Email and notification automation",
        "Custom dashboards and reporting",
      ]}
      useCases={[
        {
          industry: "Agencies",
          description:
            "Auto-route new leads to the right team member, trigger onboarding sequences.",
        },
        {
          industry: "SaaS",
          description:
            "User signup → CRM entry → welcome email → Slack notification, all automated.",
        },
        {
          industry: "Service businesses",
          description:
            "Client intake form → proposal template → invoice, hands-free.",
        },
        {
          industry: "E-commerce",
          description:
            "Order → fulfillment → tracking → review request pipeline.",
        },
      ]}
      process={[
        {
          title: "Audit",
          description:
            "Map your current workflows, find automation opportunities.",
        },
        {
          title: "Proposal",
          description:
            "Prioritized list, timeline, fixed price.",
        },
        {
          title: "Build",
          description:
            "Implement automations with weekly check-ins.",
        },
        {
          title: "Launch & handoff",
          description:
            "Go live, documentation, training.",
        },
      ]}
      timeline="Typical timeline: 2–4 weeks. Simple automations in days."
      pricing="Starting at $1,500 for a workflow automation package."
      faq={[
        {
          question: "What tools do you work with?",
          answer:
            "We're tool-agnostic. n8n, Make, Zapier for no-code/low-code. Custom Node.js or Python scripts for complex logic. We pick what fits your stack.",
        },
        {
          question: "Will it break if something changes?",
          answer:
            "We build error handling and monitoring into every automation. You'll know immediately if something fails, and we design for graceful fallbacks.",
        },
        {
          question: "Can we modify the automations ourselves?",
          answer:
            "Yes. We document everything and use visual tools (like n8n) where possible so your team can maintain and extend.",
        },
      ]}
      ctaTitle="Stop doing manually what software can handle."
      ctaSubtitle="Book a free strategy call and we'll audit your workflows."
    />
  );
}
