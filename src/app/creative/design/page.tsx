import type { Metadata } from "next";
import { CreativePage } from "@/components/sections/creative-page";

export const metadata: Metadata = {
  title: "Graphic Design",
  description:
    "Branding, social media, presentations, and print design. 24–48 hour turnaround. Per-item or monthly retainer.",
};

export default function DesignPage() {
  return (
    <CreativePage
      title="Graphic Design"
      subtitle="Branding, social media, presentations, and print — delivered in 24–48 hours."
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
            "We deliver the first version in 24–48 hours.",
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
