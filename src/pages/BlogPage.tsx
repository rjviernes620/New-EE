import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { blogPosts, getBlogPostBySlug, type BlogPost } from "../data/siteData";
import { Link } from "../router";
import Icon from "../components/Icons";
import {
  EASE_OUT_EXPO,
  Reveal,
  SPRING_SMOOTH,
  ScrollProgressBar,
} from "../components/Motion";

const categories = ["All", "Compliance", "Net Zero", "Procurement", "Culture & EnCo"] as const;

function ArticleVisualBanner({ theme, compact = false }: { theme: BlogPost["theme"]; compact?: boolean }) {
  const palette: Record<BlogPost["theme"], { bg: string; ring: string; accent: string }> = {
    emerald: { bg: "bg-[#17342b]", ring: "border-[#c9f66f]/25", accent: "bg-[#c9f66f]" },
    lime: { bg: "bg-[#21483b]", ring: "border-[#c9f66f]/35", accent: "bg-[#c9f66f]" },
    sage: { bg: "bg-[#2d6b55]", ring: "border-white/25", accent: "bg-[#eaf0e6]" },
    moss: { bg: "bg-[#102820]", ring: "border-[#c9f66f]/25", accent: "bg-[#c9f66f]" },
  };
  const style = palette[theme];

  return (
    <div
      className={`relative overflow-hidden ${style.bg} ${
        compact ? "h-40 rounded-2xl" : "h-64 rounded-[26px] md:h-full md:min-h-[300px]"
      }`}
    >
      <div className="bg-grid-dark absolute inset-0 opacity-75" />
      <div
        className={`absolute -bottom-16 -right-16 h-56 w-56 rounded-full border ${style.ring}`}
      />
      <div
        className={`absolute -bottom-6 -right-6 h-36 w-36 rounded-full border ${style.ring}`}
      />
      <div className={`absolute bottom-5 right-5 h-16 w-16 rounded-full ${style.accent} opacity-90`} />
      <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#c9f66f]" />
        Economic Energy Briefing
      </div>
    </div>
  );
}

export function BlogListPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const featured = blogPosts.find((p) => p.featured) ?? blogPosts[0];

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <div>
      {/* Dark Emerald Header */}
      <section className="relative overflow-hidden bg-[#122e26] px-6 pb-20 pt-36 text-white lg:px-10 lg:pb-24 lg:pt-44">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-75" />
        <div className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#c9f66f]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px]">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
              <span className="h-2 w-2 rounded-full bg-[#c9f66f]" />
              Blog & insights
            </div>
            <h1 className="font-display mt-6 max-w-4xl text-[clamp(2.8rem,5.8vw,5.2rem)] leading-[0.98] tracking-[-0.045em]">
              Practical intelligence on{" "}
              <span className="text-[#c9f66f]">energy, carbon & compliance.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Field notes from real site surveys, ESOS/SECR regulatory briefings, and strategies
              for cutting organisational waste without commercial compromise.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Featured Briefing */}
      <section className="bg-[#f7f8f2] px-6 pt-16 lg:px-10 lg:pt-20">
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <Link
              to={`/blog/${featured.slug}`}
              className="group grid items-center gap-8 rounded-[32px] border border-[#17342b]/10 bg-[#f8faf5] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(16,40,32,0.1)] md:grid-cols-[0.95fr_1.05fr] md:p-8"
            >
              <ArticleVisualBanner theme={featured.theme} />
              <div className="p-2 md:p-4">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-full bg-[#c9f66f] px-3 py-1 font-bold text-[#17342b]">
                    Featured Briefing
                  </span>
                  <span className="font-semibold text-[#2d6b55]">{featured.category}</span>
                  <span className="text-[#7e9589]">•</span>
                  <span className="text-[#52685f]">{featured.readTime}</span>
                </div>
                <h2 className="font-display mt-5 text-3xl leading-[1.08] tracking-[-0.03em] transition-colors group-hover:text-[#2d6b55] md:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 leading-7 text-[#52685f]">{featured.excerpt}</p>
                <div className="mt-7 flex items-center justify-between border-t border-[#17342b]/10 pt-5">
                  <span className="text-xs font-medium text-[#52685f]">
                    By {featured.author} • {featured.date}
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#17342b]">
                    Read full briefing
                    <Icon
                      name="arrow"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Filter & Article Grid */}
      <section className="bg-[#f7f8f2] px-6 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors md:text-sm ${
                      active ? "text-[#17342b]" : "text-[#52685f] hover:text-[#17342b]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="blog-category-pill"
                        transition={SPRING_SMOOTH}
                        className="absolute inset-0 rounded-full bg-[#c9f66f]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs font-medium text-[#7e9589]">
              Showing {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </p>
          </div>

          <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post) => (
                <motion.div
                  layout
                  key={post.slug}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group flex h-full flex-col rounded-[28px] border border-[#17342b]/10 bg-[#f8faf5] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(16,40,32,0.1)]"
                  >
                    <ArticleVisualBanner theme={post.theme} compact />
                    <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="rounded-full bg-[#eaf0e6] px-3 py-1 font-semibold text-[#2d6b55]">
                          {post.category}
                        </span>
                        <span className="text-[#7e9589]">{post.readTime}</span>
                      </div>
                      <h3 className="font-display mt-4 text-2xl leading-snug tracking-[-0.025em] transition-colors group-hover:text-[#2d6b55]">
                        {post.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-[#52685f]">{post.excerpt}</p>
                      <div className="mt-auto flex items-center justify-between border-t border-[#17342b]/10 pt-5 text-xs text-[#7e9589]">
                        <span>{post.date}</span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#17342b]">
                          Read
                          <Icon
                            name="arrow"
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export function BlogPostPage({ slug }: { slug: string }) {
  const post = getBlogPostBySlug(slug) ?? blogPosts[0];
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div>
      <ScrollProgressBar />

      <article className="bg-[#f7f8f2] px-6 pb-20 pt-32 lg:px-10 lg:pt-40">
        <div className="mx-auto max-w-[860px]">
          <Link
            to="/blog"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2d6b55]"
          >
            <Icon
              name="arrowLeft"
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
            />
            <span>Back to all insights</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-[#c9f66f] px-3.5 py-1 font-bold text-[#17342b]">
              {post.category}
            </span>
            <span className="text-[#52685f]">{post.date}</span>
            <span className="text-[#7e9589]">•</span>
            <span className="text-[#52685f]">{post.readTime}</span>
          </div>

          <h1 className="font-display mt-5 text-[clamp(2.3rem,4.5vw,3.8rem)] leading-[1.06] tracking-[-0.04em] text-[#17342b]">
            {post.title}
          </h1>

          <p className="mt-5 text-lg leading-8 text-[#52685f]">{post.excerpt}</p>

          <div className="mt-8 flex items-center gap-3.5 border-y border-[#17342b]/12 py-4">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#17342b] text-xs font-bold text-[#c9f66f]">
              JC
            </span>
            <div>
              <p className="text-sm font-semibold text-[#17342b]">{post.author}</p>
              <p className="text-xs text-[#52685f]">{post.authorRole}</p>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="mt-10 rounded-[24px] bg-[#eaf0e6] p-7 md:p-8">
            <p className="eyebrow">Key takeaways</p>
            <ul className="mt-4 space-y-3">
              {post.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-6 text-[#17342b]">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#17342b] text-[#c9f66f]">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body */}
          <div className="mt-12 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl tracking-[-0.025em] text-[#17342b] md:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className="text-base leading-8 text-[#355147]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* CTA Card inside article */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#17342b] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c9f66f]">
                Discuss this topic
              </p>
              <h3 className="font-display mt-2 text-2xl">
                Need practical advice for your organisation?
              </h3>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#c9f66f] px-6 py-3.5 text-sm font-semibold text-[#17342b] transition-transform hover:-translate-y-0.5"
            >
              <Icon name="calendar" className="h-4 w-4" />
              <span>Book a call</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Related Briefings */}
      <section className="bg-[#eaf0e6] px-6 py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1320px]">
          <p className="eyebrow">More insights</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group rounded-[24px] bg-[#f8faf5] p-7 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="rounded-full bg-[#eaf0e6] px-3 py-1 text-xs font-semibold text-[#2d6b55]">
                  {item.category}
                </span>
                <h3 className="font-display mt-4 text-2xl tracking-[-0.025em] group-hover:text-[#2d6b55]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#52685f]">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default BlogListPage;
