'use client';

const testimonials = [
  {
    ref: 'REF-01 · UAE',
    quote: 'They helped us identify the correct replacement quickly and shared a clear quotation. Communication was direct and professional throughout.',
    name: 'Maintenance Manager',
    company: 'Process Plant, UAE',
  },
  {
    ref: 'REF-02 · INDIA',
    quote: 'Solid support for hard-to-find automation spares. The team understood the part specifications and responded with practical options.',
    name: 'Procurement Lead',
    company: 'Manufacturing Unit, India',
  },
  {
    ref: 'REF-03 · EXPORT',
    quote: 'Dependable sourcing partner for our routine MRO needs. Export documentation and dispatch coordination were handled cleanly.',
    name: 'Purchase Engineer',
    company: 'Engineering Contractor',
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-surface border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-border">
          <div>
            <p className="section-kicker mb-3">Buyer Feedback · 10</p>
            <h2 className="section-title">Trusted by maintenance &amp; purchase teams.</h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
            Verified Enquiries
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
          {testimonials.map((t) => (
            <figure key={t.ref} className="bg-surface flex flex-col justify-between">
              <div className="px-6 py-3 border-b border-border bg-background flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {t.ref}
                </span>
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              </div>
              <blockquote className="p-6 sm:p-7 text-[15px] text-primary leading-7 flex-1 font-medium">
                “{t.quote}”
              </blockquote>
              <figcaption className="px-6 py-4 border-t border-border bg-surface-alt/60">
                <p className="text-sm font-bold text-primary">{t.name}</p>
                <p className="font-mono text-[11px] text-muted-foreground mt-0.5">{t.company}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
