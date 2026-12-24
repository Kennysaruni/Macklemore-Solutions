/// <reference types="vite/client" />
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { supabase } from "../lib/supabase";
import emailjs from "@emailjs/browser";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const TRACKS = [
  {
    num: "01",
    title: "Active Business Opportunities",
    desc: "Current procurement needs seeking qualified vendor or consultant involvement across automation and security deployments.",
    items: [
      "Active RFPs and open project briefs",
      "Vendor pre-qualification submissions",
      "Direct engagement with project leads",
    ],
  },
  {
    num: "02",
    title: "Strategic Partnerships",
    desc: "Co-market, co-sell, or co-deliver with Macklemore Solutions as an integration, advisory, or managed services partner.",
    items: [
      "Joint go-to-market frameworks",
      "Licensing and revenue-share structures",
      "Co-branded briefings and enablement",
    ],
  },
  {
    num: "03",
    title: "Collaboration & Ventures",
    desc: "Explore structured joint ventures, project finance, or strategic collaboration across emerging enterprise software initiatives.",
    items: [
      "Joint venture scoping discussions",
      "Executive board briefings",
      "Structured confidentiality & NDAs",
    ],
  },
];

export default function DealRoom() {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    if (formData.website.trim()) {
      setStatus("success");
      return;
    }
    if (!formData.consent) return;

    setLoading(true);
    const taggedMessage = `DEAL ROOM INQUIRY\n${formData.message.trim()}`;
    try {
      const { error } = await supabase.from("messages").insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          message: taggedMessage,
        },
      ]);
      if (error) throw error;

      if (import.meta.env.VITE_EMAILJS_SERVICE_ID) {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
          {
            to_email: "info@macklemoresolutions.com",
            from_name: formData.name.trim(),
            from_email: formData.email.trim(),
            company: formData.company.trim(),
            message: taggedMessage,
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
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white">
      <SeoHead
        title="Deal Room — Partnerships & Procurement"
        description="Explore active business opportunities, strategic partnerships, and collaboration tracks with Macklemore Solutions."
        path="/deal-room"
      />

      <section className="bg-surface-neutral/70 border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="max-w-3xl space-y-4"
          >
            <span className="text-xs font-medium text-brand-crimson block">
              Deal Room
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
              Partnerships, procurement, and strategic collaboration
            </h1>
            <p className="text-base sm:text-lg text-ink-500 leading-relaxed">
              Engage directly with our commercial leadership on vendor onboarding, co-sell alliances, and joint initiatives.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-16">
        <section className="grid md:grid-cols-3 gap-6">
          {TRACKS.map((track) => (
            <div
              key={track.num}
              className="rounded-[28px] bg-surface-neutral p-8 flex flex-col gap-5"
            >
              <span className="text-xs font-medium text-brand-crimson">
                {track.num}
              </span>
              <h2 className="text-xl font-display font-medium text-ink-900">
                {track.title}
              </h2>
              <p className="text-sm text-ink-500 leading-relaxed">
                {track.desc}
              </p>
              <ul className="border-t border-slate-200 pt-4 space-y-2 text-sm text-ink-700 mt-auto">
                {track.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-brand-crimson shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="rounded-[40px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-12 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-medium text-red-400 block">
              Direct Inquiry
            </span>
            <h2 className="text-3xl font-display font-normal text-white">
              Submit a Deal Room brief
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Share your organization&apos;s capabilities, target track, or opportunity overview. Our leadership team reviews submissions confidentially.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white text-ink-900 rounded-[28px] p-7 sm:p-9">
            {status === "success" && (
              <div className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Deal Room inquiry received. We will follow up shortly.</span>
              </div>
            )}
            {status === "error" && (
              <div className="mb-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Unable to submit right now. Please try again.</span>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="sr-only" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData({ ...formData, website: e.target.value })
                  }
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  type="email"
                  placeholder="Work Email *"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <input
                required
                placeholder="Organization *"
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <textarea
                required
                rows={4}
                placeholder="Outline the partnership, tender, or opportunity *"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <label className="flex items-start gap-2.5 text-xs text-ink-500">
                <input
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={(e) =>
                    setFormData({ ...formData, consent: e.target.checked })
                  }
                  className="mt-0.5 rounded border-slate-300"
                />
                <span>
                  I agree to the{" "}
                  <Link to="/privacy-policy" className="underline text-ink-900">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Submit Inquiry
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
