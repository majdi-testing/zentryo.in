import Link from 'next/link';
import { ArrowUpRight, Phone, FileText } from 'lucide-react';

interface CTAButton {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary';
  icon?: React.ReactNode;
}

interface CTASectionProps {
  heading: string;
  description: string;
  buttons?: CTAButton[];
  variant?: 'gradient' | 'light';
}

const defaultButtons: CTAButton[] = [
  { label: 'Contact Us', href: '/contact', variant: 'primary', icon: <Phone className="h-4 w-4" /> },
  { label: 'Submit RFQ', href: '/rfq', variant: 'secondary', icon: <FileText className="h-4 w-4" /> },
];

export function CTASection({ heading, description, buttons = defaultButtons, variant = 'gradient' }: CTASectionProps) {
  if (variant === 'light') {
    return (
      <section className="py-12 lg:py-16 bg-background border-t border-border">
        <div className="container-shell">
          <div className="cta-band cta-band-light flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="section-kicker mb-3">Next step</p>
              <h2 className="text-2xl md:text-3xl">{heading}</h2>
              <p className="mt-3">{description}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              {buttons.map((btn, i) => (
                <Link key={i} href={btn.href} className={btn.variant === 'primary' ? 'btn-primary' : 'btn-outline'}>
                  {btn.icon}
                  {btn.label}
                  {!btn.icon && <ArrowUpRight className="h-4 w-4" />}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 lg:py-16 bg-background border-t border-border">
      <div className="container-shell">
        <div className="grid lg:grid-cols-12 border border-border-dark bg-surface-dark">
          <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-border-dark">
            <p className="section-kicker-dark mb-4">Ready to source</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.025em] leading-tight text-white">
              {heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#a9aeb7] leading-7 max-w-2xl">{description}</p>
          </div>
          <div className="lg:col-span-4 p-8 sm:p-10 bg-[#15181d] flex flex-col justify-center gap-3">
            {buttons.map((btn, i) => (
              <Link
                key={i}
                href={btn.href}
                className={btn.variant === 'primary' ? 'btn-primary w-full justify-between' : 'btn-outline-dark w-full justify-between'}
              >
                <span className="inline-flex items-center gap-2">
                  {btn.icon}
                  {btn.label}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
