'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Menu, X, Phone, Mail, ChevronDown, ArrowUpRight, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteInfo } from '@/constants/navigation';
import { LiveSearch } from '@/components/search/live-search';
import { ColorPicker } from '@/components/ui/color-picker';
import type { CatalogMenuData, CatalogMenuSection } from '@/lib/catalog/menu';

type MegaKey = 'products' | 'brands';

const navLinks: { label: string; href: string; mega?: MegaKey }[] = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', mega: 'products' },
  { label: 'Categories', href: '/categories' },
  { label: 'Brands', href: '/brands', mega: 'brands' },
  { label: 'Industries', href: '/industries' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

function MegaSection({
  section,
  onNavigate,
}: {
  section: CatalogMenuSection;
  onNavigate: () => void;
}) {
  return (
    <div className="bg-surface p-5">
      <p className="mb-3 pb-2 border-b border-border font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent flex items-center gap-2">
        <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
        {section.title}
      </p>
      <ul className="space-y-0.5">
        {section.links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className="group flex items-center justify-between gap-3 px-2 py-1.5 text-[12px] font-semibold text-primary hover:bg-surface-alt hover:text-accent transition-colors"
            >
              <span className="truncate">{link.label}</span>
              {link.meta && (
                <span className="shrink-0 font-mono text-[10px] font-normal text-muted-foreground tabular-nums">
                  {link.meta}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Header({ catalogMenu }: { catalogMenu: CatalogMenuData }) {
  const pathname = usePathname() || '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMega, setOpenMega] = useState<MegaKey | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleOpen = (key: MegaKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMega(key);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMega(null), 150);
  };

  useEffect(() => {
    setMobileOpen(false);
    setOpenMega(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenMega(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-border">
      {/* Top utility bar */}
      <div className="bg-surface-dark text-[#c8cbd0] border-b border-border-dark">
        <div className="container-shell flex items-center justify-between gap-4 h-9 font-mono text-[11px] tracking-[0.04em]">
          <div className="flex items-center gap-5 min-w-0">
            <a
              href={`mailto:${siteInfo.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors truncate"
            >
              <Mail className="h-3 w-3 text-accent shrink-0" />
              <span className="truncate">{siteInfo.email}</span>
            </a>
            <a
              href={`tel:${siteInfo.phone}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums shrink-0"
            >
              <Phone className="h-3 w-3 text-accent shrink-0" />
              <span>{siteInfo.phone}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/part-numbers"
              className="hidden md:inline-flex items-center gap-1.5 text-[#c8cbd0] hover:text-white uppercase"
            >
              A–Z Part Index
            </Link>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[#9ba0a8] uppercase">
              <MapPin className="h-3 w-3 text-accent" />
              New Delhi · Global Export
            </span>
            <span className="inline-flex items-center gap-1.5 text-white uppercase tabular-nums">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              {catalogMenu.productCount.toLocaleString('en-US')}+ Parts
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="container-shell relative">
        <div className="flex items-stretch justify-between h-[72px] gap-3">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center pr-4 xl:pr-6 xl:border-r border-border shrink-0"
            aria-label="Zentryo home"
          >
            <Image
              src="/logo.png"
              alt="ZENTRYO"
              width={178}
              height={48}
              className="h-9 sm:h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav with exact AGO-style Products & Brands mega menus */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-stretch shrink-0">
            {navLinks.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              if (!item.mega) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'relative inline-flex items-center px-3 text-[13px] font-semibold tracking-[-0.005em] transition-colors whitespace-nowrap',
                      active ? 'text-accent' : 'text-primary hover:text-accent'
                    )}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-accent" aria-hidden="true" />
                    )}
                  </Link>
                );
              }

              const isOpen = openMega === item.mega;
              return (
                <div
                  key={item.href}
                  className="flex items-stretch"
                  onMouseEnter={() => handleOpen(item.mega!)}
                  onMouseLeave={scheduleClose}
                >
                  <Link
                    href={item.href}
                    onFocus={() => handleOpen(item.mega!)}
                    className={cn(
                      'relative inline-flex items-center gap-1 px-3 text-[13px] font-semibold tracking-[-0.005em] transition-colors whitespace-nowrap',
                      active || isOpen ? 'text-accent' : 'text-primary hover:text-accent'
                    )}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      className={cn('h-3.5 w-3.5 transition-transform duration-150', isOpen && 'rotate-180')}
                    />
                    {active && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-accent" aria-hidden="true" />
                    )}
                  </Link>

                  {isOpen && (
                    <div
                      onMouseEnter={() => handleOpen(item.mega!)}
                      onMouseLeave={scheduleClose}
                      className="absolute left-0 right-0 top-full z-[1100] pt-0"
                    >
                      <div className="mx-auto max-w-[1120px] border border-primary border-t-2 border-t-accent bg-surface shadow-[0_24px_60px_rgba(17,19,22,0.18)]">
                        {item.mega === 'products' ? (
                          <>
                            <div className="grid grid-cols-3 gap-px bg-border">
                              {catalogMenu.products.map((section) => (
                                <MegaSection
                                  key={section.title}
                                  section={section}
                                  onNavigate={() => setOpenMega(null)}
                                />
                              ))}
                            </div>
                            <div className="px-5 py-3.5 bg-surface-alt border-t border-border flex flex-wrap items-center justify-between gap-3">
                              <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
                                <span className="font-bold text-primary">
                                  {catalogMenu.productCount.toLocaleString('en-US')}
                                </span>{' '}
                                products across {catalogMenu.categoryCount} categories &amp;{' '}
                                {catalogMenu.brandCount.toLocaleString('en-US')} brands
                              </p>
                              <div className="flex items-center gap-4">
                                <Link
                                  href="/part-numbers"
                                  onClick={() => setOpenMega(null)}
                                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary hover:text-accent"
                                >
                                  A–Z Part Index →
                                </Link>
                                <Link
                                  href="/products"
                                  onClick={() => setOpenMega(null)}
                                  className="btn-dark py-2 px-4 text-xs"
                                >
                                  View All Products <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="grid grid-cols-3 gap-px bg-border">
                              {catalogMenu.brandGroups.map((group) => (
                                <MegaSection
                                  key={group.title}
                                  section={group}
                                  onNavigate={() => setOpenMega(null)}
                                />
                              ))}
                            </div>
                            <div className="px-5 py-3.5 bg-surface-alt border-t border-border flex flex-wrap items-center justify-between gap-3">
                              <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
                                <span className="font-bold text-primary">
                                  {catalogMenu.brandCount.toLocaleString('en-US')}
                                </span>{' '}
                                manufacturers across gas turbines, rotating equipment, automation &amp; electrical
                              </p>
                              <Link
                                href="/brands"
                                onClick={() => setOpenMega(null)}
                                className="btn-dark py-2 px-4 text-xs"
                              >
                                View All Brands <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Live Search + Color Picker + RFQ Button */}
          <div className="hidden lg:flex items-center gap-2 flex-1 max-w-[460px] xl:pl-4 xl:border-l border-border">
            <LiveSearch variant="header" placeholder="Search part number or brand..." />
            <ColorPicker />
            <Link href="/rfq" className="btn-primary h-10 px-4 text-xs shrink-0 whitespace-nowrap">
              RFQ <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Color Picker + Hamburger */}
          <div className="xl:hidden flex items-center gap-2 self-center shrink-0">
            <ColorPicker className="lg:hidden" />
            <button
              type="button"
              className="h-10 w-10 inline-flex items-center justify-center border border-border bg-surface text-primary shrink-0"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-border bg-surface">
          <div className="container-shell py-4 max-h-[78vh] overflow-y-auto space-y-4">
            <LiveSearch variant="header" placeholder="Search part number or brand..." />

            <div className="border border-border divide-y divide-border">
              {navLinks.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center justify-between px-4 py-3 text-sm font-semibold',
                      pathname === item.href ? 'bg-accent-soft text-accent' : 'bg-surface text-primary'
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                  {item.mega === 'products' && (
                    <div className="grid grid-cols-2 gap-px bg-border border-t border-border">
                      {catalogMenu.products[0]?.links.slice(0, 6).map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="bg-background px-3 py-2 text-[11px] font-medium text-muted-foreground hover:text-primary truncate"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/part-numbers"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-4 py-3 text-sm font-semibold bg-background text-primary"
              >
                <span>A–Z Part Number Index</span>
                <ArrowUpRight className="h-4 w-4 text-accent" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="btn-outline justify-center">
                Contact
              </Link>
              <Link href="/rfq" onClick={() => setMobileOpen(false)} className="btn-primary justify-center">
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
