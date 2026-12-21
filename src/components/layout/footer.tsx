import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, ArrowUpRight, MessageCircle } from 'lucide-react';
import { siteInfo, footerQuickLinks, footerProductLinks } from '@/constants/navigation';

const resourceLinks = [
  { name: 'Brands Directory', slug: '/brands' },
  { name: 'Categories', slug: '/categories' },
  { name: 'Certificates', slug: '/certificates' },
  { name: 'Downloads', slug: '/downloads' },
  { name: 'Resources', slug: '/resources' },
  { name: 'FAQ', slug: '/faq' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const waDigits = siteInfo.phone.replace(/[^0-9]/g, '').slice(-10);

  return (
    <footer className="bg-surface-dark text-[#d5d8dd] border-t border-border-dark">
      <div className="container-shell py-12 lg:py-14">
        {/* Structured architectural box grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-px bg-border-dark border border-border-dark">
          {/* Brand & address box */}
          <div className="lg:col-span-4 bg-surface-dark-alt p-7 flex flex-col justify-between gap-6">
            <div>
              <Link href="/" className="inline-block bg-white px-3.5 py-2.5 border border-[#2d323b]">
                <Image
                  src="/images/logo-main.png"
                  alt="ZENTRYO"
                  width={168}
                  height={46}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <p className="mt-5 text-sm leading-6 text-[#9ea3ac] max-w-sm">
                B2B sourcing partner for industrial automation, bearings, valves, turbine spares, and OEM replacement components — shipped globally with full documentation.
              </p>
            </div>
            <div className="space-y-2.5 pt-5 border-t border-border-dark text-xs text-[#c2c6cc]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-3.5 w-3.5 mt-0.5 text-accent shrink-0" />
                <span className="leading-5">{siteInfo.address}</span>
              </div>
              <a href={`tel:${siteInfo.phone}`} className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums">
                <Phone className="h-3.5 w-3.5 text-accent shrink-0" />
                <span>{siteInfo.phone}</span>
              </a>
              <a href={`mailto:${siteInfo.email}`} className="flex items-center gap-2.5 hover:text-white transition-colors">
                <Mail className="h-3.5 w-3.5 text-accent shrink-0" />
                <span>{siteInfo.email}</span>
              </a>
            </div>
          </div>

          {/* Company box */}
          <div className="lg:col-span-2 bg-surface-dark-alt p-7">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7c818a] mb-5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              Company
            </h3>
            <ul className="space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.slug + link.name}>
                  <Link href={link.slug} className="text-sm text-[#c8cbd0] hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/about" className="text-sm text-[#c8cbd0] hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products box */}
          <div className="lg:col-span-3 bg-surface-dark-alt p-7">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7c818a] mb-5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              Catalogue
            </h3>
            <ul className="space-y-2.5">
              {footerProductLinks.map((link) => (
                <li key={link.slug}>
                  <Link href={link.slug} className="text-sm text-[#c8cbd0] hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-4 border-t border-border-dark grid grid-cols-2 gap-y-2 gap-x-3">
              {resourceLinks.map((link) => (
                <Link key={link.slug} href={link.slug} className="text-xs text-[#8f949d] hover:text-white transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Procurement Desk box */}
          <div className="lg:col-span-3 bg-[#15181d] p-7 flex flex-col justify-between gap-6 border-t-2 border-t-accent lg:border-t-0 lg:border-l-2 lg:border-l-accent">
            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent mb-3">
                RFQ / Procurement Desk
              </h3>
              <p className="text-sm text-[#b2b7bf] leading-6">
                Send your part number, OEM brand, or complete BOM. Receive availability, pricing, and lead times clearly.
              </p>
              <div className="mt-4 space-y-1 font-mono text-xs">
                <a href={`mailto:${siteInfo.email}`} className="block text-white hover:text-accent transition-colors break-all">
                  {siteInfo.email}
                </a>
                <a href={`mailto:${siteInfo.contactEmail}`} className="block text-[#9ba0a8] hover:text-white transition-colors break-all">
                  {siteInfo.contactEmail}
                </a>
              </div>
            </div>
            <div className="space-y-2">
              <Link href="/rfq" className="btn-primary w-full justify-between">
                <span>Submit RFQ</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/91${waDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-dark w-full justify-between"
              >
                <span>WhatsApp Desk</span>
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom ledger bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[#7c818a]">
          <p>© {year} {siteInfo.name}. Industrial Engineering &amp; Supply.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
