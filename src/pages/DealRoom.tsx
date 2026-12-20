/// <reference types="vite/client" />
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Zap, Settings, BookOpen, Loader2 } from "lucide-react";
import { supabase } from "../lib/supabase";
import emailjs from "@emailjs/browser";
import { usePageMeta } from "../lib/seo";

export default function DealRoom() {
  usePageMeta({
    title: "Macklemore Deal Room",
    description:
      "Partner opportunities, active procurement RFPs, and strategic technology collaboration deals.",
    canonicalPath: "/deal-room",
  });

  const packages = [
    {
      id: "01",
      title: "Active Opportunities",
      icon: Zap,
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80",
      description: "Procurement engagements seeking verified specialist partners.",
      includes: [
        "Active RFPs & open tenders",
        "Vendor pre-qualification",
        "Direct engagement with project leads",
      ],
    },
    {
      id: "02",
      title: "Strategic Partnerships",
      icon: Settings,
      image:
        "https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=700&q=80",
      description: "Co-market, co-sell, and co-deliver with Macklemore Solutions.",
      includes: [
        "Joint go-to-market resources",
        "Licensing & revenue-share models",
        "Dedicated partner success support",
      ],
    },
    {
      id: "03",
      title: "Joint Ventures & Deals",
      icon: BookOpen,
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80",
      description: "Co-investment and enterprise venture collaboration.",
      includes: [
        "Prospective joint ventures",
        "Executive board briefings",
        "Emerging enterprise IP alignment",
      ],
    },
  ];

  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    try {
      const { error: dbError } = await supabase.from("messages").insert([formData]);
      if (dbError) throw dbError;

      if (import.meta.env.VITE_EMAILJS_SERVICE_ID) {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
          {
            to_email: "info@macklemoresolutions.com",
            from_name: formData.name,
            from_email: formData.email,
            company: formData.company,
            message: formData.message,
          },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ""
        );
      }

      setStatus("success");
      setFormData({ name: "", email: "", company: "", message: "" });
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1500&q=80"
          alt="Executive deal room discussion"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Deal Room</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              Partnerships &amp; Procurement
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">
              Macklemore Deal Room
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-snug">
              Access active procurement tenders, strategic co-delivery partnerships, and joint venture pathways.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-6 space-y-12">
          {/* 3 Photo-Backed Engagement Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => {
              const Icon = pkg.icon;
              return (
                <div
                  key={pkg.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="h-40 bg-slate-100 relative overflow-hidden">
                    <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                      <span className="text-xs font-mono font-bold text-brand-blue">{pkg.id}</span>
                      <h2 className="font-display font-bold text-lg text-white">{pkg.title}</h2>
                    </div>
                  </div>
                  <div className="p-6 flex-1 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-brand-blue shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <p className="text-sm text-slate-600 leading-snug">{pkg.description}</p>
                    </div>
                    <ul className="space-y-2 pt-2 border-t border-slate-100">
                      {pkg.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Deal Inquiry Form */}
          <div className="max-w-2xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-display font-bold text-navy-800 mb-2 text-center">
              Start a Deal Room Conversation
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 text-center mb-6">
              Looking for a product demonstration instead?{" "}
              <Link to="/request-demo" className="text-brand-blue font-semibold hover:underline">
                Schedule a Demo →
              </Link>
            </p>

            {status === "success" && (
              <div className="mb-5 p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-sm text-center">
                Thank you! Your inquiry has been received. Our partnerships team will follow up shortly.
              </div>
            )}

            {status === "error" && (
              <div className="mb-5 p-4 bg-red-50 text-red-800 rounded-xl border border-red-200 text-sm text-center">
                Error sending your message. Please try again or email info@macklemoresolutions.com.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="deal-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                    Name *
                  </label>
                  <input
                    id="deal-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:ring-brand-blue focus:border-brand-blue"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="deal-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                    Email *
                  </label>
                  <input
                    id="deal-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:ring-brand-blue focus:border-brand-blue"
                    placeholder="john@company.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="deal-company" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  Company / Organization
                </label>
                <input
                  id="deal-company"
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:ring-brand-blue focus:border-brand-blue"
                  placeholder="Acme Corp"
                />
              </div>
              <div>
                <label htmlFor="deal-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  Message *
                </label>
                <textarea
                  id="deal-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:ring-brand-blue focus:border-brand-blue"
                  placeholder="Share your partnership or procurement goals..."
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-brand-blue text-white font-semibold hover:bg-brand-blue-hover transition-colors text-sm disabled:opacity-70"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Submit Inquiry <ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
