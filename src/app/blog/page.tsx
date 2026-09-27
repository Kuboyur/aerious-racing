import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { TextReveal } from "@/components/ui/motion";

export const metadata: Metadata = {
  title: "The Serious Journal",
  description: "Engineering notes, team stories and lessons from the Serious Racing season.",
};

export default function BlogIndex() {
  return (
    <div className="relative pb-28 pt-36 sm:pt-44">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] grid-bg opacity-30 mask-radial" />
      <div className="container-x relative">
        <div className="mb-6 flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.2em] text-vn-bright">SR</span>
          <span className="h-px w-10 bg-white/25" />
          <span className="eyebrow">Blog / Journal</span>
        </div>
        <TextReveal
          as="h1"
          immediate
          text="The Serious Journal"
          className="text-[clamp(2.6rem,9vw,8rem)] font-bold uppercase leading-[0.9]"
        />
        <p className="mt-6 max-w-2xl text-lg text-silver">
          The season, documented honestly — engineering decisions, team stories, community work and everything we learn
          along the way.
        </p>
        <div className="mt-14">
          <BlogExplorer />
        </div>
      </div>
    </div>
  );
}
