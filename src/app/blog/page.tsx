import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Calendar, Clock, Tag, User } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { siteConfig } from '@/config/site';
import { getBlogPosts } from '@/lib/repository';
import { formatDate } from '@/lib/utils';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Blog — Industrial Insights & Technical Guides',
    description: `Industry insights and technical guides from ${siteConfig.name} on automation, component selection, and power generation best practices.`,
    alternates: { canonical: `${siteConfig.url}/blog` },
  };
}

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const [featured, ...rest] = posts;
  const listPosts = rest.length > 0 ? rest : posts;
  const allTags = [...new Set(posts.flatMap((p) => p.tags))];
  const categories = [...new Set(posts.map((p) => p.category))];
  const recentPosts = posts.slice(0, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${siteConfig.name} Blog`,
    description: 'Industry insights and technical resources',
    url: `${siteConfig.url}/blog`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Knowledge Base"
        title="Industrial insights & technical guides"
        description="Practical engineering notes, component selection guidance, and sourcing analysis for procurement and maintenance teams."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">{posts.length} articles</span>
            <span className="hero-chip">{categories.length} topics</span>
          </>
        }
      />

      <section className="section-shell">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
            <div className="space-y-8 min-w-0">
              {featured && (
                <Link
                  href={`/blog/${featured.slug}`}
                  className="group border border-border bg-surface grid lg:grid-cols-[240px_minmax(0,1fr)] hover:border-primary transition-colors"
                >
                  <div className="bg-surface-dark text-white p-7 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-border-dark">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                      Featured · Issue 01
                    </span>
                    <div>
                      <p className="font-mono text-5xl font-bold tracking-tight tabular-nums text-white">
                        {String(featured.readTime).padStart(2, '0')}
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9ba0a8] mt-1">
                        minute read
                      </p>
                    </div>
                    <span className="inline-block self-start bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                      {featured.category}
                    </span>
                  </div>
                  <div className="p-7 flex flex-col justify-between gap-6">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                        {formatDate(featured.publishedAt)}
                      </p>
                      <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-tight text-primary group-hover:text-accent transition-colors">
                        {featured.title}
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">{featured.excerpt}</p>
                    </div>
                    <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                        <User className="h-3.5 w-3.5 text-accent" />
                        {featured.author}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary group-hover:text-accent">
                        Read article <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              <div>
                <div className="mb-5 pb-3 border-b border-border flex items-center justify-between">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    All Technical Articles
                  </h2>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {listPosts.length} records
                  </span>
                </div>

                <div className="grid gap-px bg-border border border-border md:grid-cols-2">
                  {listPosts.map((post, index) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group bg-surface flex flex-col justify-between hover:bg-surface-alt transition-colors"
                    >
                      <div className="p-6 flex-1">
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-2">
                            <span className="chip chip-mono">{String(index + 2).padStart(2, '0')}</span>
                            <span className="chip">{post.category}</span>
                          </div>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {post.readTime} min
                          </span>
                        </div>
                        <h3 className="text-lg font-bold leading-snug tracking-[-0.015em] text-primary group-hover:text-accent transition-colors">
                          {post.title}
                        </h3>
                        <p className="mt-2.5 text-xs leading-6 text-muted-foreground line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="px-6 py-3.5 border-t border-border bg-background group-hover:bg-primary group-hover:text-white flex items-center justify-between transition-colors">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em]">
                          <Calendar className="h-3 w-3" /> {formatDate(post.publishedAt)}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-32">
              <div className="data-panel">
                <div className="data-panel-head">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Categories
                  </h3>
                </div>
                <div className="divide-y divide-border">
                  {categories.map((cat) => (
                    <div key={cat} className="px-5 py-3 flex items-center justify-between text-sm text-primary">
                      <span className="flex items-center gap-2 font-medium">
                        <span className="h-1.5 w-1.5 bg-accent" />
                        {cat}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {posts.filter((p) => p.category === cat).length}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="data-panel">
                <div className="data-panel-head">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Recent Reads
                  </h3>
                  <Clock className="h-3.5 w-3.5 text-accent" />
                </div>
                <div className="divide-y divide-border">
                  {recentPosts.map((post, i) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group flex gap-3 px-5 py-4 hover:bg-surface-alt transition-colors"
                    >
                      <span className="font-mono text-[11px] font-semibold text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold leading-5 text-primary group-hover:text-accent line-clamp-2">
                          {post.title}
                        </p>
                        <p className="font-mono text-[10px] text-muted-foreground mt-1">
                          {formatDate(post.publishedAt)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="data-panel">
                <div className="data-panel-head">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Tags
                  </h3>
                  <Tag className="h-3.5 w-3.5 text-muted" />
                </div>
                <div className="data-panel-body flex flex-wrap gap-1.5">
                  {allTags.map((tag) => (
                    <span key={tag} className="chip">{tag}</span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
