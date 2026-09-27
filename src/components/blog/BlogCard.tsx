import Link from "next/link";
import { formatDate, readingTime, type Post } from "@/data/blog";
import { MediaFrame } from "../ui/Media";

export function BlogCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className={`group relative h-full ${featured ? "lg:grid lg:grid-cols-[1.4fr_1fr]" : "flex flex-col"} border border-white/[0.08] bg-ink-800/50 transition-colors duration-500 hover:border-white/25`}>
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]">
          <MediaFrame
            src={post.cover}
            expected={post.expectedCover}
            alt={post.title}
            ratio={featured ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]" : "aspect-[16/10]"}
            label="JOURNAL // COVER"
            tone={featured ? "red" : "neutral"}
          />
        </div>
        <span className="absolute left-4 top-4 chip !border-white/20 !bg-black/50 !py-1 text-white backdrop-blur">{post.category}</span>
      </div>
      <div className={`flex flex-1 flex-col ${featured ? "p-7 sm:p-10" : "p-6"}`}>
        <div className="flex items-center gap-3 hud">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="h-px w-4 bg-white/20" />
          <span>{readingTime(post)} min read</span>
        </div>
        <h3 className={`mt-4 font-bold uppercase leading-tight ${featured ? "text-3xl sm:text-4xl" : "text-xl"}`}>
          <Link href={`/blog/${post.slug}/`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {post.title}
          </Link>
        </h3>
        <p className={`mt-3 text-sm leading-relaxed text-silver ${featured ? "sm:text-base" : "line-clamp-3"}`}>{post.excerpt}</p>
        <span className="mt-auto flex items-center gap-2 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white">
          Read article
          <span aria-hidden className="text-vn-bright transition-transform duration-300 group-hover:translate-x-1.5">
            →
          </span>
        </span>
      </div>
      <span className="pointer-events-none absolute inset-0 ring-0 ring-vn-bright transition group-focus-within:ring-2" />
    </article>
  );
}
