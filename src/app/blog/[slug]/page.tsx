import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/blog/BlogCard";
import { MediaFrame, PlaceholderHint } from "@/components/ui/Media";
import { allPosts, formatDate, getPost, readingTime, type Block } from "@/data/blog";

export function generateStaticParams() {
  return allPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date },
  };
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "p":
      return (
        <p key={i} className="text-lg leading-[1.8] text-silver-light">
          {b.text}
        </p>
      );
    case "h2":
      return (
        <h2 key={i} className="!mt-14 text-2xl font-bold uppercase sm:text-3xl">
          {b.text}
        </h2>
      );
    case "quote":
      return (
        <blockquote key={i} className="!my-12 border-l-2 border-vn pl-6 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
          “{b.text}”{b.cite && <cite className="mt-3 block font-mono text-xs not-italic text-silver-dim">— {b.cite}</cite>}
        </blockquote>
      );
    case "list":
      return (
        <ul key={i} className="space-y-3">
          {b.items.map((it) => (
            <li key={it} className="flex gap-4 text-lg leading-relaxed text-silver-light">
              <span className="mt-3 h-px w-4 shrink-0 bg-vn-bright" aria-hidden />
              {it}
            </li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure key={i} className="!my-12">
          <MediaFrame src={b.src} expected={b.expected} alt={b.alt} />
          {b.caption && <figcaption className="mt-3 hud">{b.caption}</figcaption>}
        </figure>
      );
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const idx = allPosts.indexOf(post);
  const newer = allPosts[idx - 1];
  const older = allPosts[idx + 1];
  const related = [
    ...allPosts.filter((p) => p !== post && p.category === post.category),
    ...allPosts.filter((p) => p !== post && p.category !== post.category),
  ].slice(0, 3);

  return (
    <article className="relative pb-24">
      {/* Hero */}
      <header className="relative overflow-hidden pt-32 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 mask-radial" />
        <div className="container-x relative max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-8 hud">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/blog/" className="hover:text-white">
              Journal
            </Link>{" "}
            / <span className="text-vn-bright">{post.category}</span>
          </nav>
          <h1 className="text-[clamp(2.1rem,6vw,4.8rem)] font-bold uppercase leading-[0.95]">{post.title}</h1>
          <p className="mt-6 max-w-3xl text-lg text-silver">{post.excerpt}</p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-y border-white/[0.08] py-5">
            <div>
              <dt className="hud">Author</dt>
              <dd className="mt-1 text-sm text-white">{post.author}</dd>
            </div>
            <div>
              <dt className="hud">Published</dt>
              <dd className="mt-1 text-sm text-white">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </dd>
            </div>
            <div>
              <dt className="hud">Reading time</dt>
              <dd className="mt-1 text-sm text-white">{readingTime(post)} min</dd>
            </div>
            <div>
              <dt className="hud">Category</dt>
              <dd className="mt-1 text-sm text-white">{post.category}</dd>
            </div>
          </dl>
        </div>
        <div className="container-x relative mt-10 max-w-6xl">
          <MediaFrame src={post.cover} expected={post.expectedCover} alt={post.title} ratio="aspect-[21/9]" priority tone="red" label="COVER" />
        </div>
      </header>

      {/* Body */}
      <div className="container-x mt-16 max-w-3xl space-y-7">
        {post.sample && <PlaceholderHint>Sample article — rewrite or delete in src/data/blog.ts</PlaceholderHint>}
        {post.body.map(renderBlock)}
      </div>

      {/* Prev / next */}
      <nav aria-label="More articles" className="container-x mt-24 grid max-w-6xl gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
        {older ? (
          <Link href={`/blog/${older.slug}/`} className="group bg-ink p-6 transition-colors hover:bg-ink-800 sm:p-8">
            <span className="hud">← Previous article</span>
            <span className="mt-3 block font-display text-lg font-semibold uppercase text-white">{older.title}</span>
          </Link>
        ) : (
          <span className="bg-ink p-6 hud sm:p-8">First article</span>
        )}
        {newer ? (
          <Link href={`/blog/${newer.slug}/`} className="group bg-ink p-6 text-right transition-colors hover:bg-ink-800 sm:p-8">
            <span className="hud">Next article →</span>
            <span className="mt-3 block font-display text-lg font-semibold uppercase text-white">{newer.title}</span>
          </Link>
        ) : (
          <span className="bg-ink p-6 text-right hud sm:p-8">Latest article</span>
        )}
      </nav>

      {/* Related */}
      <section aria-labelledby="related-title" className="container-x mt-24 max-w-6xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 id="related-title" className="text-2xl font-bold uppercase sm:text-3xl">
            Related articles
          </h2>
          <Link href="/blog/" className="hud hover:text-white">
            All articles →
          </Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
