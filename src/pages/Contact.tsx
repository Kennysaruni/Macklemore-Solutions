/// <reference types="vite/client" />
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2, Mail, MapPin, Phone, Clock } from "lucide-react";
import { supabase } from "../lib/supabase";
import emailjs from "@emailjs/browser";
import { usePageMeta } from "../lib/seo";

export default function Contact() {
  usePageMeta({
    title: "Contact Macklemore Solutions",
    description:
      "Reach Macklemore Solutions across our USA, Canada, and Nigeria offices.",
    canonicalPath: "/contact",
  });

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

  const offices = [
    {
      country: "United States",
      address: "3912 Claybrook Dr, Wesley Chapel, FL 33544",
      phoneDisplay: "+1 (901) 608-2508",
      phoneHref: "tel:+19016082508",
      hours: "Mon–Fri, 9am–6pm EST",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80",
    },
    {
      country: "Canada",
      address: "102 Bradstone Square, Scarborough, ON",
      phoneDisplay: "+1 (437) 431-6340",
      phoneHref: "tel:+14374316340",
      hours: "Mon–Fri, 9am–6pm EST",
      image:
        "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=700&q=80",
    },
    {
      country: "Nigeria",
      address: "Horizon II Estate, Meadow Hallway, Ikate, Lagos (By appointment)",
      phoneDisplay: "+234 816 269 8778",
      phoneHref: "tel:+2348162698778",
      hours: "Mon–Fri, 9am–6pm WAT",
      image:
        "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1500&q=80"
          alt="Macklemore Solutions global offices"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Contact</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
                Global Support &amp; Inquiries
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">
                Get in Touch
              </h1>
              <p className="text-base md:text-lg text-slate-300 leading-snug">
                Connect directly with our regional teams in the United States, Canada, and Nigeria.
              </p>
            </div>
            <Link
              to="/request-demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors shrink-0"
            >
              Schedule a Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 py-12 w-full space-y-10">
        {/* 3 Photo-Backed Office Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {offices.map((office) => (
            <div key={office.country} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
              <div className="h-32 relative bg-slate-100 overflow-hidden">
                <img src={office.image} alt={office.country} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent" />
                <div className="absolute bottom-2.5 left-4 font-display font-bold text-white text-lg">
                  {office.country}
                </div>
              </div>
              <div className="p-5 space-y-2.5 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span>{office.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-blue shrink-0" />
                  <a href={office.phoneHref} className="font-semibold text-navy-800 hover:text-brand-blue">
                    {office.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{office.hours}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Direct Email + Message Form */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 bg-navy-800 text-white rounded-2xl p-7 space-y-5">
            <h2 className="text-xl font-display font-bold text-white">Direct Email</h2>
            <p className="text-sm text-slate-300 leading-snug">
              For general support, press, or vendor questions, reach our inbox directly:
            </p>
            <a
              href="mailto:info@macklemoresolutions.com"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-blue transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-brand-blue shrink-0" />
              info@macklemoresolutions.com
            </a>
            <div className="pt-4 border-t border-white/10 text-xs text-slate-300 space-y-1">
              <div>USA &amp; Canada: Mon–Fri, 9am–6pm EST</div>
              <div>Nigeria: Mon–Fri, 9am–6pm WAT</div>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-2xl font-display font-bold text-navy-800 mb-5">Send a Message</h2>

            {status === "success" && (
              <div className="mb-5 p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-sm text-center">
                Thank you! Your message has been sent successfully. We will be in touch soon.
              </div>
            )}

            {status === "error" && (
              <div className="mb-5 p-4 bg-red-50 text-red-800 rounded-xl border border-red-200 text-sm text-center">
                There was an error sending your message. Please try again later.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue bg-slate-50 focus:bg-white text-sm"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue bg-slate-50 focus:bg-white text-sm"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Company / Organization
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue bg-slate-50 focus:bg-white text-sm"
                  placeholder="Acme Corp"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue bg-slate-50 focus:bg-white text-sm"
                  placeholder="How can we help?"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-brand-blue text-white font-semibold hover:bg-brand-blue-hover transition-colors text-sm disabled:opacity-70"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Send Message <ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
