"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { allPosts, categories, type Category } from "@/data/blog";
import { EASE } from "../ui/motion";
import { BlogCard } from "./BlogCard";

/** Category filter + grid. `limit` caps the number of posts (used on the home page). */
export function BlogExplorer({ limit, showFeatured = true }: { limit?: number; showFeatured?: boolean }) {
  const [cat, setCat] = useState<Category | "All">("All");
  const used = new Set(allPosts.map((p) => p.category));
  const filtered = cat === "All" ? allPosts : allPosts.filter((p) => p.category === cat);
  const featured = showFeatured && cat === "All" ? (filtered.find((p) => p.featured) ?? filtered[0]) : null;
  const rest = filtered.filter((p) => p !== featured).slice(0, limit ?? Infinity);

  return (
    <div>
      <div role="group" aria-label="Filter articles by category" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {(["All", ...categories] as const).map((c) => {
          const disabled = c !== "All" && !used.has(c);
          return (
            <button
              key={c}
              type="button"
              disabled={disabled}
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`chip min-h-[40px] shrink-0 transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                cat === c ? "border-vn-bright bg-vn/15 text-white" : "hover:border-white/30 hover:text-white"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} articles shown
      </p>

      {featured && (
        <motion.div key={featured.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8">
          <BlogCard post={featured} featured />
        </motion.div>
      )}

      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {rest.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <BlogCard post={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {filtered.length === 0 && <p className="mt-8 text-silver-dim">No articles in this category yet.</p>}
    </div>
  );
}
