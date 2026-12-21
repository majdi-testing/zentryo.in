'use client';

import { useState, useEffect } from 'react';
import { Download, FileText, Search } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { getDownloads } from '@/lib/repository';
import { formatDate } from '@/lib/utils';
import type { DownloadResource } from '@/types';

export function DownloadsContent() {
  const [resources, setResources] = useState<DownloadResource[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    getDownloads().then(setResources);
  }, []);

  const categories = ['All', ...new Set(resources.map((r) => r.category))];
  const filtered = resources.filter((r) => {
    const matchesSearch =
      !search ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || r.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <PageHero
        eyebrow="Document Library"
        title="Downloads & technical manuals"
        description="Access product catalogues, engineering datasheets, brochures, and reference manuals."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Downloads' }]}
        meta={
          <span className="hero-chip hero-chip-strong hero-chip-mono">
            {resources.length} files
          </span>
        }
      />

      <section className="section-shell">
        <div className="container-shell space-y-6">
          {/* Boxed Filter Bar */}
          <div className="border border-border bg-surface p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-accent" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search catalogues, manuals, datasheets..."
                className="field-control h-10 pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] border transition-colors ${
                    activeCategory === cat
                      ? 'bg-primary border-primary text-white'
                      : 'bg-background border-border text-primary hover:border-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
              {filtered.map((resource, idx) => (
                <article key={resource.id} className="bg-surface flex flex-col justify-between">
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className="w-10 h-10 border border-border bg-background flex items-center justify-center text-accent shrink-0">
                        <FileText className="h-4.5 w-4.5" />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="chip chip-accent">{resource.type}</span>
                        <span className="font-mono text-[10px] text-muted-foreground">
                          DOC-{String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-primary">{resource.title}</h3>
                    <p className="mt-1.5 text-xs text-muted-foreground leading-6">{resource.description}</p>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] text-muted-foreground">
                      <span>{resource.size}</span>
                      <span>{resource.downloadCount} downloads</span>
                      <span>{formatDate(resource.createdAt)}</span>
                    </div>
                  </div>
                  <a
                    href={resource.file}
                    download
                    className="px-6 py-3.5 border-t border-border bg-background hover:bg-primary hover:text-white flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary transition-colors"
                  >
                    <span>Download File</span>
                    <Download className="h-3.5 w-3.5" />
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <FileText className="h-10 w-10 text-muted mx-auto" />
              <h3>No matching resources</h3>
              <p>Try adjusting your search keywords or switching category filter.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
