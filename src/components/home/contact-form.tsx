'use client';

import { useState } from 'react';
import { Send, Mail, Phone, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { siteInfo } from '@/constants/navigation';

export function HomeContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.mailto) window.location.href = data.mailto;
      setSent(true);
    } catch {
      const subject = encodeURIComponent(`Website Enquiry: ${form.name}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}\n\nMessage:\n${form.message}`
      );
      window.location.href = `mailto:${siteInfo.email}?subject=${subject}&body=${body}`;
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-surface py-14 lg:py-20">
      <div className="container-shell">
        <div className="border border-border bg-border grid lg:grid-cols-12 gap-px">
          {/* Left Dark Contact Ledger */}
          <div className="lg:col-span-5 bg-surface-dark text-white p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="section-kicker-dark mb-4">Direct Desk · 12</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.06] text-white">
                Send us your part requirement.
              </h2>
              <p className="mt-4 text-sm text-[#a9aeb7] leading-7">
                Share a part number, brand, quantity, or plant location. We respond with availability and a commercial quote.
              </p>
            </div>

            <div className="border border-border-dark divide-y divide-border-dark">
              <a
                href={`mailto:${siteInfo.email}`}
                className="flex items-start gap-4 p-4 hover:bg-surface-dark-alt transition-colors"
              >
                <Mail className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c818a]">Email</p>
                  <p className="text-sm font-semibold text-white mt-0.5 break-all">{siteInfo.email}</p>
                </div>
              </a>
              <a
                href={`tel:${siteInfo.phone}`}
                className="flex items-start gap-4 p-4 hover:bg-surface-dark-alt transition-colors"
              >
                <Phone className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c818a]">Phone / WhatsApp</p>
                  <p className="text-sm font-semibold text-white mt-0.5 tabular-nums">{siteInfo.phone}</p>
                </div>
              </a>
              <div className="flex items-start gap-4 p-4">
                <MapPin className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c818a]">Head Office</p>
                  <p className="text-xs text-[#c2c6cc] mt-0.5 leading-5">{siteInfo.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4">
                <Clock className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c818a]">Response SLA</p>
                  <p className="text-xs text-[#c2c6cc] mt-0.5">Typically within 24 business hours.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Box */}
          <div className="lg:col-span-7 bg-surface p-7 sm:p-10">
            <div className="pb-5 mb-6 border-b border-border flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                Quick Sourcing Form
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                Fields marked * required
              </span>
            </div>

            {sent ? (
              <div className="py-12 px-6 border border-accent-border bg-accent-soft text-center">
                <CheckCircle2 className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="text-xl font-bold text-primary">Enquiry received</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
                  Thank you. Our sourcing desk will review your requirement and follow up promptly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', email: '', phone: '', message: '' });
                  }}
                  className="btn-outline mt-6"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="field-label" htmlFor="hc-name">Full name *</label>
                    <input
                      id="hc-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      className="field-control"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="hc-email">Work email *</label>
                    <input
                      id="hc-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      className="field-control"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="field-label" htmlFor="hc-phone">Phone / WhatsApp</label>
                  <input
                    id="hc-phone"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    className="field-control"
                    placeholder="+91 ..."
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="hc-msg">Part requirement / BOM details *</label>
                  <textarea
                    id="hc-msg"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    className="field-control"
                    placeholder="Part number, brand, quantity, delivery city/country..."
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-border">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary px-7 h-11 disabled:opacity-60"
                  >
                    {loading ? 'Sending...' : (
                      <>
                        <Send className="h-4 w-4" /> Send Enquiry
                      </>
                    )}
                  </button>
                  <p className="text-xs text-muted-foreground">
                    We only use these details to respond to your enquiry.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
