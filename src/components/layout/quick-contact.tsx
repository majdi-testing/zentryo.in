'use client';

import { useState } from 'react';
import { X, Send, Mail } from 'lucide-react';
import { siteInfo } from '@/constants/navigation';

export function QuickContact() {
  const [open, setOpen] = useState(false);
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
      const subject = encodeURIComponent(`Quick Contact: ${form.name}`);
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
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex items-center gap-2 bg-primary text-white border-y border-r border-border-dark px-2 py-4 hover:bg-accent transition-colors"
        aria-label="Quick Contact"
      >
        <Mail className="h-3.5 w-3.5" />
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] [writing-mode:vertical-rl] rotate-180">
          Quick RFQ
        </span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:pr-6 sm:pb-6">
          <div className="fixed inset-0 bg-black/45" onClick={() => setOpen(false)} />
          <div className="relative z-10 bg-surface border border-primary shadow-2xl w-full sm:w-[390px] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-surface-dark text-white">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                  Direct Desk
                </p>
                <p className="text-sm font-bold mt-0.5">Quick sourcing enquiry</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 border border-[#323741] text-[#b4b7be] hover:text-white hover:border-white transition-colors"
                aria-label="Close quick contact"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {sent ? (
              <div className="p-8 text-center">
                <div className="w-12 h-12 border border-accent-border bg-accent-soft flex items-center justify-center mx-auto mb-3">
                  <Send className="h-5 w-5 text-accent" />
                </div>
                <p className="text-primary font-bold">Enquiry recorded</p>
                <p className="text-muted-foreground text-sm mt-1">Our team will revert with availability and quote details.</p>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setSent(false);
                  }}
                  className="btn-outline mt-5"
                >
                  Close window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
                <div>
                  <label className="field-label" htmlFor="qc-name">Name *</label>
                  <input
                    id="qc-name"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="field-control h-10"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="qc-email">Work email *</label>
                  <input
                    id="qc-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className="field-control h-10"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="qc-phone">Phone / WhatsApp</label>
                  <input
                    id="qc-phone"
                    placeholder="+91 ..."
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    className="field-control h-10"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="qc-msg">Requirement *</label>
                  <textarea
                    id="qc-msg"
                    required
                    rows={3}
                    placeholder="Part number, brand, quantity..."
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    className="field-control"
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-60">
                  {loading ? 'Sending...' : (
                    <>
                      <Send className="h-4 w-4" /> Send enquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
