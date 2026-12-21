'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Send, ArrowUpRight, MessageCircle, Building2, Globe, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { siteConfig } from '@/config/site';

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
};

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  message: '',
};

export function ContactPageContent() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormState>(initialForm);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) return;
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${formData.name}${formData.company ? ` (${formData.company})` : ''}`,
          email: formData.email,
          phone: formData.phone,
          message: `Subject: ${formData.subject}\n\n${formData.message}`,
        }),
      });
      const data = await res.json();
      if (data.mailto) window.location.href = data.mailto;
      setSubmitted(true);
    } catch {
      const subject = encodeURIComponent(formData.subject);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nCompany: ${formData.company || 'N/A'}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\n\n${formData.message}`
      );
      window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const whatsappNumber = siteConfig.contact.phone.replace(/[^\d]/g, '').slice(-10);
  const whatsappLink = `https://wa.me/91${whatsappNumber}?text=${encodeURIComponent(
    'Hello Zentryo, I would like to discuss an industrial sourcing requirement.'
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Contact Desk"
        title="Procurement & technical support"
        description="Reach our team for product sourcing, quotations, technical clarifications, and dispatch coordination."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              <Phone className="h-3.5 w-3.5" /> {siteConfig.contact.phone}
            </span>
            <span className="hero-chip">
              <Mail className="h-3.5 w-3.5" /> {siteConfig.contact.email}
            </span>
          </>
        }
      />

      <section className="section-shell border-b border-border">
        <div className="container-shell">
          <div className="border border-border bg-border grid gap-px lg:grid-cols-12">
            {/* Left Dark Contact Panel */}
            <div className="lg:col-span-5 bg-surface-dark text-white flex flex-col justify-between">
              <div className="p-7 border-b border-border-dark">
                <p className="section-kicker-dark mb-3">Direct Channels</p>
                <h2 className="text-2xl font-bold text-white">Zentryo Industrial Supply</h2>
                <p className="mt-2 text-sm text-[#a9aeb7] leading-6">
                  Direct contacts for RFQs, BOM reviews, and active order coordination.
                </p>
              </div>

              <div className="divide-y divide-border-dark flex-1">
                <div className="p-5 flex items-start gap-3.5">
                  <Building2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c818a]">
                      Office Address
                    </p>
                    <p className="text-sm text-[#e3e6eb] mt-1 leading-6">{siteConfig.contact.address}</p>
                  </div>
                </div>
                <div className="p-5 flex items-start gap-3.5">
                  <Phone className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c818a]">Phone</p>
                    <a href={`tel:${siteConfig.contact.phone}`} className="block text-sm font-semibold text-white mt-1 hover:text-accent tabular-nums">
                      {siteConfig.contact.phone}
                    </a>
                    <span className="block text-xs text-[#9ba0a8] tabular-nums mt-0.5">
                      {siteConfig.contact.secondaryPhone}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c818a]">Email</p>
                    <a href={`mailto:${siteConfig.contact.email}`} className="block text-sm font-semibold text-white mt-1 hover:text-accent break-all">
                      {siteConfig.contact.email}
                    </a>
                    <a href={`mailto:${siteConfig.contact.contactEmail}`} className="block text-xs text-[#9ba0a8] hover:text-white mt-0.5 break-all">
                      {siteConfig.contact.contactEmail}
                    </a>
                  </div>
                </div>
                <div className="p-5 flex items-start gap-3.5">
                  <Clock className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c818a]">Business Hours</p>
                    <p className="text-sm text-[#e3e6eb] mt-1">Mon – Fri · Response within 24 hrs</p>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-[#15181d] border-t border-border-dark grid grid-cols-2 gap-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary justify-center text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </a>
                <Link href="/rfq" className="btn-outline-dark justify-center text-xs">
                  Submit RFQ <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Form Box */}
            <div className="lg:col-span-7 bg-surface p-7 sm:p-10">
              <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-border">
                <div>
                  <p className="section-kicker mb-2">Enquiry Form</p>
                  <h2 className="text-2xl font-bold text-primary">Send a message</h2>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent" /> B2B Enquiries
                </span>
              </div>

              {submitted ? (
                <div className="border border-accent-border bg-accent-soft p-10 text-center">
                  <CheckCircle2 className="h-10 w-10 text-accent mx-auto mb-3" />
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                    Message Received
                  </p>
                  <h3 className="text-xl font-bold text-primary mt-2">Enquiry sent successfully</h3>
                  <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
                    Thank you for contacting Zentryo. Our sourcing desk will respond within 24 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData(initialForm);
                    }}
                    className="btn-outline mt-6"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="field-label">Full name *</label>
                      <input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Your name"
                        className="field-control"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="field-label">Email address *</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                        placeholder="you@company.com"
                        className="field-control"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="field-label">Phone number</label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="+91 ..."
                        className="field-control"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="field-label">Company</label>
                      <input
                        id="company"
                        value={formData.company}
                        onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                        placeholder="Company name"
                        className="field-control"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="field-label">Subject *</label>
                    <input
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
                      placeholder="Product enquiry, sourcing support, technical question..."
                      className="field-control"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="field-label">Message *</label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Include part numbers, brand, quantity, application, and delivery location."
                      className="field-control"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border">
                    <button type="submit" disabled={loading} className="btn-primary px-7 h-11 disabled:opacity-60">
                      <Send className="h-4 w-4" />
                      {loading ? 'Sending...' : 'Send Message'}
                    </button>
                    <p className="text-xs text-muted-foreground">
                      We reply with next steps via email or phone.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map + Checklist Box */}
      <section className="section-shell bg-surface">
        <div className="container-shell grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 data-panel flex flex-col">
            <div className="data-panel-head">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                Office Location
              </h2>
              <span className="chip chip-mono">
                <Globe className="h-3 w-3 text-accent" /> New Delhi, India
              </span>
            </div>
            <div className="relative w-full min-h-[320px] flex-1 bg-surface-alt">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3505.0491892946093!2d77.26905737549738!3d28.5382411757164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDMyJzE3LjciTiA3N8KwMTYnMTcuOSJF!5e0!3m2!1sen!2sin!4v1784546484695!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Zentryo office location"
                className="absolute inset-0"
              />
            </div>
            <div className="px-5 py-4 border-t border-border bg-background flex items-start gap-3">
              <MapPin className="h-4 w-4 text-accent mt-0.5 shrink-0" />
              <p className="text-xs text-primary font-medium">{siteConfig.contact.address}</p>
            </div>
          </div>

          <div className="lg:col-span-5 data-panel flex flex-col justify-between">
            <div>
              <div className="data-panel-head">
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  For Faster Quotes
                </h2>
              </div>
              <div className="divide-y divide-border">
                {[
                  { title: 'Part identification', text: 'Include OEM brand, SKU/MPN, and any nameplate photo.' },
                  { title: 'Quantity & timeline', text: 'Mention required quantity and target dispatch window.' },
                  { title: 'Application context', text: 'Briefly note equipment type to verify exact fit.' },
                  { title: 'Delivery terms', text: 'City, country, and preferred Incoterms (EXW/CIF/DDP).' },
                ].map((item, i) => (
                  <div key={item.title} className="p-5 flex gap-4">
                    <span className="font-mono text-xs font-bold text-accent">0{i + 1}</span>
                    <div>
                      <p className="text-sm font-bold text-primary">{item.title}</p>
                      <p className="text-xs text-muted-foreground mt-1 leading-5">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-5 border-t border-border bg-background">
              <Link href="/rfq" className="btn-primary w-full justify-between">
                <span>Open Full RFQ Form</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
