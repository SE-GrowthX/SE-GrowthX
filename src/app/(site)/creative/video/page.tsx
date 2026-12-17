import type { Metadata } from "next";
import { CreativePage } from "@/components/sections/creative-page";

export const metadata: Metadata = {
  title: "Video Editing",
  description:
    "Social reels, YouTube edits, motion graphics, and brand videos. 48–72 hour turnaround.",
};

export default function VideoPage() {
  return (
    <CreativePage
      title="Video Editing"
      subtitle="Social reels, YouTube edits, motion graphics, and brand videos — 48–72 hour turnaround."
      whoItsFor="For creators, agencies, and businesses that need polished video content without hiring an in-house editor."
      formPreselect="video"
      process={[
        {
          title: "Brief",
          description:
            "Share your footage, references, and what you want the final video to look like.",
        },
        {
          title: "First draft",
          description:
            "We deliver the first cut in 48–72 hours.",
        },
        {
          title: "Revisions",
          description:
            "Up to 2 rounds of revisions. We adjust pacing, text, music, transitions.",
        },
        {
          title: "Final files",
          description:
            "Exported in the formats and resolutions you need.",
        },
      ]}
      faq={[
        {
          question: "What formats can you deliver?",
          answer:
            "MP4, MOV, GIF, and platform-specific formats (Instagram reels, YouTube, TikTok). Any resolution from 720p to 4K.",
        },
        {
          question: "Do you provide stock footage or music?",
          answer:
            "We can source royalty-free stock footage and music. Premium stock costs are passed through at cost.",
        },
        {
          question: "What tools do you use?",
          answer:
            "Adobe Premiere Pro, After Effects, DaVinci Resolve, and CapCut for quick social edits.",
        },
        {
          question: "Can you add subtitles and captions?",
          answer:
            "Yes. We provide burned-in captions and separate SRT files for accessibility.",
        },
      ]}
      ctaTitle="Need video content?"
      ctaSubtitle="Send us your footage and we'll turn it around in 48–72 hours."
    />
  );
}
