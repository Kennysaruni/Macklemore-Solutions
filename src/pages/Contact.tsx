/// <reference types="vite/client" />
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  Loader2,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { supabase } from "../lib/supabase";
import emailjs from "@emailjs/browser";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    consent: false,
    website: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setErrorText("");

    if (formData.website.trim()) {
      setStatus("success");
      return;
    }

    if (!formData.consent) {
      setErrorText(
        "Please confirm consent so our team can respond to your message."
      );
      return;
    }

    setLoading(true);
    try {
      const { error: dbError } = await supabase.from("messages").insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          message: formData.message.trim(),
        },
      ]);

      if (dbError) throw dbError;

      if (import.meta.env.VITE_EMAILJS_SERVICE_ID) {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
          {
            to_email: "info@macklemoresolutions.com",
            from_name: formData.name.trim(),
            from_email: formData.email.trim(),
            company: formData.company.trim(),
            message: formData.message.trim(),
          },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ""
        );
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        message: "",
        consent: false,
        website: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-surface-neutral/60 py-14 md:py-20">
      <SeoHead
        title="Contact Us"
        description="Contact Macklemore Solutions offices in the United States, Canada, and Nigeria."
        path="/contact"
      />

      <div className="max-w-[1180px] mx-auto px-6 space-y-12">
        <motion.div
          initial={{ opacity: 0, filter: "blur(5px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="max-w-2xl space-y-4"
        >
          <span className="text-xs font-medium text-brand-crimson block">
            Contact Us
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
            Get in touch with our team
          </h1>
          <p className="text-base sm:text-lg text-ink-500 leading-relaxed">
            Reach our regional offices directly or send a message below. Looking for a live walkthrough?{" "}
            <Link
              to="/request-demo"
              className="text-brand-crimson font-medium underline underline-offset-4"
            >
              Schedule a demo
            </Link>
            .
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Contact Information */}
          <div className="lg:col-span-5 rounded-[32px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-10 space-y-8">
            <h2 className="text-2xl font-display font-normal text-white">
              Contact Information
            </h2>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400 mb-1">Email</div>
                  <a
                    href="mailto:info@macklemoresolutions.com"
                    className="text-white hover:text-red-300 transition-colors"
                  >
                    info@macklemoresolutions.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <div className="text-xs text-slate-400">Phone</div>
                  <a
                    href="tel:+19016082508"
                    className="block text-white hover:text-red-300"
                  >
                    +1 (901) 608-2508 <span className="text-slate-400 text-xs">(USA)</span>
                  </a>
                  <a
                    href="tel:+14374316340"
                    className="block text-white hover:text-red-300"
                  >
                    +1 (437) 431-6340 <span className="text-slate-400 text-xs">(Canada)</span>
                  </a>
                  <a
                    href="tel:+2348162698778"
                    className="block text-white hover:text-red-300"
                  >
                    +234 816 269 8778 <span className="text-slate-400 text-xs">(Nigeria)</span>
                  </a>
                  <div className="text-xs text-slate-400 pt-1">
                    <div>USA &amp; Canada: Mon–Fri, 9am–6pm EST</div>
                    <div>Nigeria: Mon–Fri, 9am–6pm WAT</div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-2 border-t border-white/10">
                <MapPin className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div className="space-y-4 text-xs">
                  <div>
                    <div className="font-medium text-white mb-0.5">USA Office</div>
                    <p className="text-slate-300">
                      3912 Claybrook Dr, Wesley Chapel, FL 33544, United States
                    </p>
                  </div>
                  <div>
                    <div className="font-medium text-white mb-0.5">Canada Office</div>
                    <p className="text-slate-300">
                      102 Bradstone Square, Scarborough, Ontario (ON), Canada
                    </p>
                  </div>
                  <div>
                    <div className="font-medium text-white mb-0.5">Nigeria Office</div>
                    <p className="text-slate-300">
                      Horizon II Estate, Meadow Hallway, Ikate, Lagos, Nigeria (Office by appointment only)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 rounded-[32px] bg-white border border-slate-200/80 p-8 sm:p-10">
            <h2 className="text-2xl font-display font-normal text-ink-900 mb-6">
              Send us a message
            </h2>

            {status === "success" && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Thank you! Your message has been received. Our team will follow up shortly.
                </span>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>
                  Something went wrong. Please try again or email info@macklemoresolutions.com.
                </span>
              </div>
            )}

            {errorText && (
              <div
                role="alert"
                className="mb-6 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium"
              >
                {errorText}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData({ ...formData, website: e.target.value })
                  }
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-ink-900 mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-brand-crimson outline-none"
                    placeholder="Alex Morgan"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-ink-900 mb-1.5"
                  >
                    Work Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-brand-crimson outline-none"
                    placeholder="alex@company.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-sm font-medium text-ink-900 mb-1.5"
                >
                  Company / Organization
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-brand-crimson outline-none"
                  placeholder="Acme Enterprise"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-ink-900 mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-brand-crimson outline-none resize-y"
                  placeholder="How can we help your organization?"
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) =>
                    setFormData({ ...formData, consent: e.target.checked })
                  }
                  className="mt-1 w-4 h-4 rounded border-slate-300 text-brand-crimson"
                />
                <span className="text-xs text-ink-500 leading-relaxed">
                  I agree to allow Macklemore Solutions to process this inquiry in accordance with the{" "}
                  <Link
                    to="/privacy-policy"
                    className="text-ink-900 font-medium underline hover:text-brand-crimson"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Send Message
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
