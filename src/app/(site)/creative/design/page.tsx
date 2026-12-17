import { pageMetadata } from "@/lib/seo/metadata";
import { CreativePage } from "@/components/sections/creative-page";

export const metadata = pageMetadata({
  title: "Graphic Design",
  description: "Branding, social media, presentations, and print design. TODO_REAL_CONTENT turnaround. Per-item or monthly retainer.",
  path: "/creative/design",
});

export default function DesignPage() {
  return (
    <CreativePage
      path="/creative/design"
      title="Graphic Design"
      subtitle="Branding, social media, presentations, and print. Turnaround: TODO_REAL_CONTENT"
      whoItsFor="For agencies, startups, and businesses that need consistent, high-quality design without hiring a full-time designer."
      formPreselect="design"
      process={[
        {
          title: "Brief",
          description:
            "Tell us what you need: format, brand guidelines, references.",
        },
        {
          title: "First draft",
          description:
            "First-version turnaround: TODO_REAL_CONTENT.",
        },
        {
          title: "Revisions",
          description:
            "Up to 2 rounds of revisions included in every deliverable.",
        },
        {
          title: "Final files",
          description:
            "All source files delivered in the formats you need.",
        },
      ]}
      faq={[
        {
          question: "What formats do you deliver?",
          answer:
            "Whatever you need: AI, PSD, Figma, PDF, PNG, SVG, JPG. Source files always included.",
        },
        {
          question: "Who owns the files?",
          answer:
            "You do. Full ownership of all designs and source files.",
        },
        {
          question: "What tools do you use?",
          answer:
            "Figma, Adobe Illustrator, Photoshop, InDesign, and Canva for quick turnarounds.",
        },
        {
          question: "Can you match our existing brand?",
          answer:
            "Yes. Send us your brand guidelines and we'll stay on-brand. If you don't have guidelines yet, we can help create them.",
        },
      ]}
      ctaTitle="Need design work?"
      ctaSubtitle="Book a call or get 2 free sample designs to test us out."
    />
  );
}
