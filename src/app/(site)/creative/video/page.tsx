import { pageMetadata } from "@/lib/seo/metadata";
import { CreativePage } from "@/components/sections/creative-page";

export const metadata = pageMetadata({
  title: "Video Editing",
  description: "Social reels, YouTube edits, motion graphics, and brand videos. turnaround TODO_REAL_CONTENT.",
  path: "/creative/video",
});

export default function VideoPage() {
  return (
    <CreativePage
      path="/creative/video"
      title="Video Editing"
      subtitle="Social reels, YouTube edits, motion graphics, and brand videos — turnaround TODO_REAL_CONTENT."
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
            "First-cut turnaround: TODO_REAL_CONTENT.",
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
      ctaSubtitle="Send us your footage and we'll turn it around in TODO_REAL_CONTENT."
    />
  );
}
