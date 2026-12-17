import { pageMetadata } from "@/lib/seo/metadata";
import { ServicePage } from "@/components/sections/service-page";

export const metadata = pageMetadata({
  title: "AI Agents & Chatbots",
  description: "Custom AI chatbots and agents for US businesses. Lead qualification, customer support, and internal assistants. Starting at $1,500.",
  path: "/services/ai-agents",
});

export default function AIAgentsPage() {
  return (
    <ServicePage
      path="/services/ai-agents"
      title="AI Agents & Chatbots"
      whoItsFor="US small agencies, SaaS startups, and service businesses that want to automate customer interactions without hiring more people."
      problem="Your team answers the same questions every day. Leads go cold because nobody replied fast enough. Support tickets pile up. You need help that scales — without scaling headcount."
      deliverables={[
        "Custom AI chatbots for your website (lead qualification, FAQ, support)",
        "AI agents that integrate with your CRM, calendar, and tools",
        "Internal AI assistants for your team (knowledge base Q&A, document search)",
        "Voice AI agents for phone support (coming soon)",
      ]}
      useCases={[
        {
          industry: "Agencies",
          description:
            "White-label AI chatbot for your clients' websites.",
        },
        {
          industry: "SaaS",
          description:
            "In-app AI assistant for user onboarding and support.",
        },
        {
          industry: "E-commerce",
          description:
            "Product recommendation bot + order status lookup.",
        },
        {
          industry: "Service businesses",
          description:
            "Lead qualification bot that books calls automatically.",
        },
      ]}
      process={[
        {
          title: "Discovery call",
          description:
            "Understand your use case, integrations, and goals.",
        },
        {
          title: "Scoped proposal",
          description:
            "Architecture, features, price, timeline.",
        },
        {
          title: "Build sprint",
          description:
            "Weekly demos, your feedback shapes the product.",
        },
        {
          title: "Launch & monitor",
          description:
            "Go live, monitor performance, iterate.",
        },
      ]}
      timeline="Typical timeline: 4–6 weeks for a custom chatbot. Simpler bots in 2 weeks."
      pricing="Starting at $1,500 for a basic chatbot. Complex AI agents scoped individually."
      faq={[
        {
          question: "How smart is the chatbot?",
          answer:
            "It depends on the use case. For FAQ and lead qualification, it's very reliable. For complex reasoning, we set clear boundaries and fall back to humans when needed. We're honest about AI limits.",
        },
        {
          question: "Can it connect to our CRM?",
          answer:
            "Yes. We integrate with HubSpot, Salesforce, Pipedrive, and most tools with an API. Custom integrations too.",
        },
        {
          question: "What if it gives wrong answers?",
          answer:
            "We build guardrails: approved knowledge bases, fallback to human handoff, and monitoring dashboards so you can spot and fix issues fast.",
        },
        {
          question: "Do we own the chatbot?",
          answer:
            "Yes. You own 100% of the code and data. We build in your environment.",
        },
      ]}
      ctaTitle="Ready to automate customer interactions?"
      ctaSubtitle="Book a free strategy call and we'll scope your AI chatbot project."
    />
  );
}
