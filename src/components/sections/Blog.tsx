import Link from "next/link";
import { BlogExplorer } from "../blog/BlogExplorer";
import { SectionHeader } from "../ui/motion";

export function BlogSection() {
  return (
    <section id="blog" aria-labelledby="blog-title" className="relative py-28 sm:py-36">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeader
            index="10"
            eyebrow="Blog / Journal"
            title="The Serious Journal"
            titleId="blog-title"
            lead="Engineering notes, team stories and lessons from the road — the season, documented honestly."
          />
          <Link href="/blog/" className="btn-ghost">
            All articles <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="mt-12">
          <BlogExplorer limit={6} />
        </div>
      </div>
    </section>
  );
}
