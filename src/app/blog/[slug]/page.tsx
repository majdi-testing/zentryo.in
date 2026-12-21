import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, User, ArrowLeft, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { getBlogPostBySlug, getBlogPosts } from '@/lib/repository';
import { PageHero } from '@/components/layout/page-hero';
import { formatDate } from '@/lib/utils';

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: 'Post Not Found' };
  const postTitle = post.seoTitle.replace(/\s*\|\s*ZENTRYO.*$/i, '');
  return {
    title: postTitle,
    description: post.seoDescription,
    alternates: { canonical: `${siteConfig.url}/blog/${slug}` },
    openGraph: {
      title: postTitle,
      description: post.seoDescription,
      type: 'article',
      url: `${siteConfig.url}/blog/${slug}`,
      siteName: siteConfig.name,
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: postTitle,
      description: post.seoDescription,
      images: [siteConfig.ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getBlogPostBySlug(slug), getBlogPosts()]);
  if (!post) notFound();

  const related = allPosts
    .filter((p) => p.slug !== slug && (p.category === post.category || p.tags.some((t) => post.tags.includes(t))))
    .slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: { '@type': 'Person', name: post.author },
    datePublished: post.publishedAt,
    publisher: { '@type': 'Organization', name: siteConfig.name, logo: `${siteConfig.url}/images/og-image.jpg` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteConfig.url}/blog/${slug}` },
  };

  const shareUrl = `${siteConfig.url}/blog/${slug}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <PageHero
          eyebrow={post.category}
          title={post.title}
          description={post.excerpt}
          crumbs={[
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: post.title },
          ]}
          meta={
            <>
              <span className="hero-chip hero-chip-strong">
                <User className="h-3.5 w-3.5" /> {post.author}
              </span>
              <span className="hero-chip hero-chip-mono">
                <Calendar className="h-3.5 w-3.5" /> {formatDate(post.publishedAt)}
              </span>
              <span className="hero-chip hero-chip-mono">
                <Clock className="h-3.5 w-3.5" /> {post.readTime} min
              </span>
            </>
          }
        />

        <section className="section-shell">
          <div className="container-shell grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="border border-border bg-surface p-6 sm:p-10">
                <div className="mb-8 bg-surface-dark p-8 flex items-end justify-between border border-border-dark">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    Zentryo Engineering Note
                  </span>
                  <span className="font-mono text-6xl font-bold text-white/15 leading-none">
                    {post.title.charAt(0)}
                  </span>
                </div>

                <div className="prose-industrial text-[15px]">
                  <p>{post.content}</p>
                  <p>
                    At ZENTRYO, our team tracks component standards, OEM revisions, and maintenance practices across power, oil &amp; gas, marine, and manufacturing operations to share practical guidance for engineers and buyers.
                  </p>
                  <h2>Key Takeaways</h2>
                  <ul>
                    <li>Cross-checking exact part specifications avoids costly installation downtime</li>
                    <li>Proper selection directly improves equipment lifespan and total cost of ownership</li>
                    <li>Planned maintenance spares keep outage turnarounds predictable</li>
                    <li>Traceable sourcing ensures confidence during QA and commissioning</li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-border flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span key={tag} className="chip">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border border-border bg-surface px-6 py-4 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary hover:text-accent"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to Blog
                </Link>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground mr-1">
                    Share:
                  </span>
                  {[
                    { label: 'LinkedIn', href: `https://linkedin.com/sharing/share-offsite/?url=${shareUrl}` },
                    { label: 'X', href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${encodeURIComponent(post.title)}` },
                    { label: 'Facebook', href: `https://facebook.com/sharer/sharer.php?u=${shareUrl}` },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chip hover:border-primary hover:text-primary transition-colors"
                    >
                      {s.label} <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-32">
              <div className="data-panel">
                <div className="data-panel-head">
                  <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Author
                  </h3>
                </div>
                <div className="data-panel-body">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 bg-surface-dark text-accent flex items-center justify-center font-mono text-sm font-bold shrink-0">
                      {post.author.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-primary">{post.author}</p>
                      <p className="font-mono text-[10px] uppercase text-muted-foreground">
                        Zentryo Editorial
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-6">
                    Technical insights covering industrial components, automation, and procurement execution.
                  </p>
                </div>
              </div>

              {related.length > 0 && (
                <div className="data-panel">
                  <div className="data-panel-head">
                    <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                      Related Articles
                    </h3>
                  </div>
                  <div className="divide-y divide-border">
                    {related.map((rel, i) => (
                      <Link
                        key={rel.slug}
                        href={`/blog/${rel.slug}`}
                        className="group flex gap-3 px-5 py-4 hover:bg-surface-alt transition-colors"
                      >
                        <span className="font-mono text-[11px] font-semibold text-accent">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-primary group-hover:text-accent leading-5">
                            {rel.title}
                          </p>
                          <p className="font-mono text-[10px] text-muted-foreground mt-1">
                            {formatDate(rel.publishedAt)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </section>
      </article>
    </>
  );
}
