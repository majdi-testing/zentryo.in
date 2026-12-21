import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, FileText, Award, HelpCircle, BookOpen, Download, Calendar } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { siteConfig } from '@/config/site';
import { getBlogPosts, getDownloads } from '@/lib/repository';
import { formatDate } from '@/lib/utils';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Technical Resources — Guides & Catalogs',
    description: `Technical resources from ${siteConfig.name}: blog articles, product downloads, quality certificates, and frequently asked questions for industrial component selection.`,
    alternates: { canonical: `${siteConfig.url}/resources` },
  };
}

export default async function ResourcesPage() {
  const [blogPosts, downloads] = await Promise.all([getBlogPosts(), getDownloads()]);
  const latestPosts = blogPosts.slice(0, 3);
  const featuredDownloads = downloads.slice(0, 4);

  const resourceLinks = [
    { icon: <BookOpen className="h-5 w-5" />, title: 'Industry Blog', description: 'Technical guides and sourcing notes from our desk.', href: '/blog', count: `${blogPosts.length} Articles` },
    { icon: <Download className="h-5 w-5" />, title: 'Downloads', description: 'Catalogues, technical manuals, and datasheets.', href: '/downloads', count: `${downloads.length} Files` },
    { icon: <Award className="h-5 w-5" />, title: 'Certifications', description: 'Quality standards and compliance documentation.', href: '/certificates', count: '6 Certificates' },
    { icon: <HelpCircle className="h-5 w-5" />, title: 'FAQ', description: 'Answers on sourcing, ordering, and shipping.', href: '/faq', count: '10 FAQs' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Resource Hub"
        title="Technical resource center"
        description="Central access to product catalogues, compliance certificates, technical guides, and procurement FAQs."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Resources' }]}
        meta={
          <span className="hero-chip hero-chip-strong hero-chip-mono">
            4 libraries
          </span>
        }
      />

      <section className="section-shell">
        <div className="container-shell space-y-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {resourceLinks.map((resource, index) => (
              <Link
                key={resource.title}
                href={resource.href}
                className="group bg-surface flex flex-col justify-between hover:bg-surface-alt transition-colors"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 border border-border bg-background flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                      {resource.icon}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-primary group-hover:text-accent transition-colors">
                    {resource.title}
                  </h2>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {resource.description}
                  </p>
                </div>
                <div className="px-6 py-3.5 border-t border-border bg-background group-hover:bg-primary group-hover:text-white flex items-center justify-between transition-colors">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em]">
                    {resource.count}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="data-panel">
              <div className="data-panel-head">
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Featured Downloads
                </h2>
                <Link href="/downloads" className="font-mono text-[10px] font-semibold uppercase text-accent hover:underline">
                  View all →
                </Link>
              </div>
              <div className="divide-y divide-border">
                {featuredDownloads.map((dl) => (
                  <a
                    key={dl.id}
                    href={dl.file}
                    download
                    className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-surface-alt transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 border border-border bg-background flex items-center justify-center text-accent shrink-0">
                        <FileText className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-primary group-hover:text-accent truncate">
                          {dl.title}
                        </p>
                        <p className="font-mono text-[10px] text-muted-foreground">
                          {dl.size} · {dl.downloadCount} downloads
                        </p>
                      </div>
                    </div>
                    <Download className="h-4 w-4 text-muted group-hover:text-primary shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            <div className="data-panel">
              <div className="data-panel-head">
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Latest Articles
                </h2>
                <Link href="/blog" className="font-mono text-[10px] font-semibold uppercase text-accent hover:underline">
                  View all →
                </Link>
              </div>
              <div className="divide-y divide-border">
                {latestPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="block px-5 py-4 hover:bg-surface-alt transition-colors group"
                  >
                    <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground mb-1.5">
                      <span className="chip">{post.category}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {formatDate(post.publishedAt)}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-primary group-hover:text-accent">
                      {post.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
