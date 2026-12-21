/// <reference types="vite/client" />
import React, { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  AlertCircle,
  Calendar,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { supabase } from "../lib/supabase";
import { useProducts } from "@/src/context/DataContext";
import { SOLUTIONS, getSolutionBySlug } from "@/src/data/solutions";
import { INDUSTRIES_DATA, getIndustryBySlug } from "@/src/data/industries";
import { ProductIcon } from "@/src/components/ProductIcon";
import { cn } from "@/src/lib/utils";
import SeoHead from "@/src/components/SeoHead";
import { trackEvent } from "@/src/lib/analytics";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const INDUSTRIES = [
  ...INDUSTRIES_DATA.map((i) => i.name),
  "Other",
];

const COUNTRIES = [
  "United States",
  "Canada",
  "Nigeria",
  "United Kingdom",
  "South Africa",
  "Kenya",
  "Ghana",
  "United Arab Emirates",
  "Other / Global",
];

const GENERAL_PRODUCT_VALUE = "general";

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  country?: string;
  industry?: string;
  consent?: string;
}

export default function RequestDemo() {
  const { products } = useProducts();
  const [searchParams] = useSearchParams();
  const formStartedRef = useRef(false);

  const rawProductSlug = searchParams.get("product") || "";
  const rawSolutionSlug = searchParams.get("solution") || "";
  const rawIndustrySlug = searchParams.get("industry") || "";
  const rawIntent = searchParams.get("intent");
  const intent: "demo" | "info" | "waitlist" =
    rawIntent === "info" || rawIntent === "waitlist" ? rawIntent : "demo";

  const matchedIndustry = getIndustryBySlug(rawIndustrySlug);
  const matchedSolution = getSolutionBySlug(rawSolutionSlug);
  const schedulingUrlRaw = (import.meta.env.VITE_SCHEDULING_URL || "").trim();
  const schedulingUrl = schedulingUrlRaw.startsWith("https://")
    ? schedulingUrlRaw
    : "";

  const validInitialProduct = products.some((p) => p.slug === rawProductSlug)
    ? rawProductSlug
    : GENERAL_PRODUCT_VALUE;

  const utmSource = searchParams.get("utm_source") || "";
  const utmMedium = searchParams.get("utm_medium") || "";
  const utmCampaign = searchParams.get("utm_campaign") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    country: "",
    product: validInitialProduct,
    solution: matchedSolution?.slug || "",
    industry: matchedIndustry?.name || "",
    phone: "",
    requirements: "",
    consent: false,
    website: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [submittedProductName, setSubmittedProductName] = useState("");

  useEffect(() => {
    const paramSlug = searchParams.get("product");
    const solSlug = searchParams.get("solution");
    const indSlug = searchParams.get("industry");
    setFormData((prev) => ({
      ...prev,
      product:
        paramSlug && products.some((p) => p.slug === paramSlug)
          ? paramSlug
          : prev.product,
      solution: solSlug && getSolutionBySlug(solSlug) ? solSlug : prev.solution,
      industry:
        indSlug && getIndustryBySlug(indSlug)
          ? getIndustryBySlug(indSlug)!.name
          : prev.industry,
    }));
  }, [searchParams, products]);

  const markFormStarted = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackEvent("demo_form_start", {
        intent,
        product_slug: formData.product,
      });
    }
  };

  const selectedProduct =
    formData.product !== GENERAL_PRODUCT_VALUE
      ? products.find((p) => p.slug === formData.product)
      : undefined;

  const selectedSolution = formData.solution
    ? getSolutionBySlug(formData.solution)
    : undefined;

  const pageHeading =
    intent === "waitlist"
      ? "Join the Priority Access List"
      : intent === "info"
        ? "Request Product Information"
        : "Schedule a Personalized Demo";

  const microLabel =
    intent === "waitlist"
      ? "Early Access & Updates"
      : intent === "info"
        ? "Executive Inquiry"
        : "Request a Walkthrough";

  const submitLabel =
    intent === "waitlist"
      ? "Join Waitlist"
      : intent === "info"
        ? "Request Information"
        : "Schedule Demo";

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.company.trim()) {
      nextErrors.company = "Please enter your company or organization.";
    }
    if (!formData.country) {
      nextErrors.country = "Please select your country or region.";
    }
    if (!formData.industry) {
      nextErrors.industry = "Please select your industry.";
    }
    if (!formData.consent) {
      nextErrors.consent =
        "Please confirm consent so our team can respond to your request.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");

    if (formData.website.trim()) {
      setStatus("success");
      setSubmittedProductName(
        selectedProduct?.name || "Macklemore Product Suite"
      );
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const productLabel = selectedProduct
      ? `${selectedProduct.name} (${selectedProduct.category})`
      : selectedSolution
        ? `Solution: ${selectedSolution.name}`
        : "General Platform Overview / Multiple Products";

    const attributionLine =
      utmSource || utmMedium || utmCampaign
        ? `Attribution: source=${utmSource || "direct"}, medium=${utmMedium || "none"}, campaign=${utmCampaign || "none"}`
        : "Attribution: direct / organic";

    const headerTag =
      intent === "waitlist"
        ? "WAITLIST REQUEST"
        : intent === "info"
          ? "PRODUCT INFORMATION REQUEST"
          : "DEMO REQUEST";

    const structuredMessage = [
      headerTag,
      `Product / Solution: ${productLabel}`,
      `Routing Pillar: ${selectedProduct?.category || selectedSolution?.name || "General"}`,
      `Industry: ${formData.industry}`,
      `Country: ${formData.country}`,
      `Phone: ${formData.phone.trim() || "Not provided"}`,
      attributionLine,
      `Requirements: ${formData.requirements.trim() || "Not provided"}`,
    ].join("\n");

    setSubmitting(true);
    try {
      // Primary: structured demo_requests table; Fallback: existing messages table
      const { error: demoErr } = await supabase.from("demo_requests").insert([
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          country: formData.country,
          industry: formData.industry,
          product_slug: selectedProduct?.slug || null,
          product_name: selectedProduct?.name || null,
          solution_slug: selectedSolution?.slug || null,
          intent,
          phone: formData.phone.trim() || null,
          requirements: formData.requirements.trim() || null,
          utm_source: utmSource || null,
          utm_medium: utmMedium || null,
          utm_campaign: utmCampaign || null,
          status: "New",
        },
      ]);

      if (demoErr) {
        const { error: dbError } = await supabase.from("messages").insert([
          {
            name: formData.name.trim(),
            email: formData.email.trim(),
            company: formData.company.trim(),
            message: structuredMessage,
          },
        ]);
        if (dbError) throw dbError;
      }

      if (import.meta.env.VITE_EMAILJS_SERVICE_ID) {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
          {
            to_email: "info@macklemoresolutions.com",
            from_name: formData.name.trim(),
            from_email: formData.email.trim(),
            company: formData.company.trim(),
            message: structuredMessage,
          },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ""
        );
      }

      trackEvent("demo_form_submit", {
        intent,
        product_slug: selectedProduct?.slug || "general",
        industry: formData.industry,
        country: formData.country,
      });

      setSubmittedProductName(
        selectedProduct?.name ||
          selectedSolution?.name ||
          "Macklemore Product Suite"
      );
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        country: "",
        product: GENERAL_PRODUCT_VALUE,
        solution: "",
        industry: "",
        phone: "",
        requirements: "",
        consent: false,
        website: "",
      });
      setErrors({});
    } catch (error) {
      console.error("Error submitting demo request:", error);
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full bg-surface-neutral/60 py-14 md:py-20">
      <SeoHead
        title={pageHeading}
        description="Schedule a tailored walkthrough of Macklemore Solutions enterprise products and technology solutions."
        path="/request-demo"
      />
      <div className="max-w-[1160px] mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Context Column */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <span className="text-xs font-medium text-brand-crimson block mb-3">
                {microLabel}
              </span>
              <h1 className="text-4xl md:text-[44px] font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em] mb-4">
                {pageHeading}
              </h1>
              <p className="text-base text-ink-500 leading-relaxed">
                Tell us about your team and workflows. Our specialists will prepare a focused walkthrough tailored to your goals.
              </p>
            </div>

            {selectedProduct && (
              <div className="bg-white rounded-[24px] border border-slate-200/80 overflow-hidden">
                <div className="aspect-[16/9] w-full overflow-hidden bg-surface-neutral">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex items-start gap-3.5">
                  <ProductIcon
                    name={selectedProduct.iconName}
                    className="w-5 h-5 text-brand-crimson shrink-0 mt-1"
                  />
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
                      Selected Product
                    </div>
                    <div className="text-lg font-display font-medium text-ink-900">
                      {selectedProduct.name}
                    </div>
                    <p className="text-xs text-ink-500 mt-0.5 leading-relaxed">
                      {selectedProduct.tagline}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* What to Expect */}
            <div className="bg-white rounded-[24px] border border-slate-200/80 p-6 sm:p-7 space-y-5">
              <h2 className="text-xs font-medium uppercase tracking-[0.12em] text-ink-900">
                What to expect
              </h2>
              <ol className="divide-y divide-slate-100">
                {[
                  {
                    step: "01",
                    title: "Needs review",
                    desc: "We review your product interest, industry, and goals.",
                  },
                  {
                    step: "02",
                    title: "Tailored walkthrough",
                    desc: "See the relevant product workflows live with our team.",
                  },
                  {
                    step: "03",
                    title: "Implementation roadmap",
                    desc: "Discuss integrations, rollout timeline, and next steps.",
                  },
                ].map((item) => (
                  <li
                    key={item.step}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-4"
                  >
                    <span className="text-xs font-medium text-brand-crimson tracking-wider shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <div className="text-sm font-medium text-ink-900">
                        {item.title}
                      </div>
                      <div className="text-xs text-ink-500 mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-2.5 text-sm text-ink-500 pt-1">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <a
                  href="mailto:info@macklemoresolutions.com"
                  className="hover:text-brand-crimson transition-colors"
                >
                  info@macklemoresolutions.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>+1 (901) 608-2508 (US) · +1 (437) 431-6340 (CA)</span>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-[28px] border border-slate-200/90 shadow-[0_20px_50px_-24px_rgba(11,18,32,0.12)] p-7 sm:p-10">
              {status === "success" ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display font-normal text-ink-900">
                    {intent === "waitlist"
                      ? "You're on the list"
                      : intent === "info"
                        ? "Information request received"
                        : "Demo request received"}
                  </h2>
                  <p className="text-ink-500 max-w-md mx-auto leading-relaxed">
                    Thank you for your interest in{" "}
                    <span className="font-medium text-ink-900">
                      {submittedProductName}
                    </span>
                    . Our solutions team will review your request and follow up promptly with next steps.
                  </p>
                  {schedulingUrl && (
                    <div className="max-w-sm mx-auto rounded-2xl bg-block-aqua/60 p-5 text-center space-y-3">
                      <p className="text-xs font-medium text-midnight">
                        Prefer to choose a time right away?
                      </p>
                      <a
                        href={schedulingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-midnight hover:bg-brand-crimson text-white text-sm font-medium transition-colors"
                      >
                        <Calendar className="w-4 h-4" />
                        Pick a Time Slot
                      </a>
                    </div>
                  )}
                  <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                      to="/products"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white font-medium text-sm transition-colors"
                    >
                      Explore More Products
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="px-7 py-3.5 rounded-full bg-surface-neutral hover:bg-surface-mist text-ink-900 font-medium text-sm transition-colors"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  onFocus={markFormStarted}
                  noValidate
                  className="space-y-5"
                >
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="demo-website">Website</label>
                    <input
                      id="demo-website"
                      type="text"
                      name="website"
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
                        htmlFor="demo-name"
                        className="block text-sm font-medium text-ink-900 mb-1.5"
                      >
                        Full Name <span className="text-brand-crimson">*</span>
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.name)}
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name)
                            setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Alex Morgan"
                        className={cn(
                          "w-full px-4 py-2.5 rounded-xl border text-sm text-ink-900 placeholder:text-slate-400 transition-colors",
                          errors.name
                            ? "border-red-500 bg-red-50/40"
                            : "border-slate-200 bg-white focus:border-brand-crimson"
                        )}
                      />
                      {errors.name && (
                        <p
                          role="alert"
                          className="text-xs text-red-600 mt-1.5 font-medium"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-email"
                        className="block text-sm font-medium text-ink-900 mb-1.5"
                      >
                        Work Email <span className="text-brand-crimson">*</span>
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email)
                            setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="alex@company.com"
                        className={cn(
                          "w-full px-4 py-2.5 rounded-xl border text-sm text-ink-900 placeholder:text-slate-400 transition-colors",
                          errors.email
                            ? "border-red-500 bg-red-50/40"
                            : "border-slate-200 bg-white focus:border-brand-crimson"
                        )}
                      />
                      {errors.email && (
                        <p
                          role="alert"
                          className="text-xs text-red-600 mt-1.5 font-medium"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="demo-company"
                        className="block text-sm font-medium text-ink-900 mb-1.5"
                      >
                        Company / Organization{" "}
                        <span className="text-brand-crimson">*</span>
                      </label>
                      <input
                        id="demo-company"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.company)}
                        value={formData.company}
                        onChange={(e) => {
                          setFormData({ ...formData, company: e.target.value });
                          if (errors.company)
                            setErrors({ ...errors, company: undefined });
                        }}
                        placeholder="Acme Enterprise Ltd."
                        className={cn(
                          "w-full px-4 py-2.5 rounded-xl border text-sm text-ink-900 placeholder:text-slate-400 transition-colors",
                          errors.company
                            ? "border-red-500 bg-red-50/40"
                            : "border-slate-200 bg-white focus:border-brand-crimson"
                        )}
                      />
                      {errors.company && (
                        <p
                          role="alert"
                          className="text-xs text-red-600 mt-1.5 font-medium"
                        >
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-country"
                        className="block text-sm font-medium text-ink-900 mb-1.5"
                      >
                        Country / Region{" "}
                        <span className="text-brand-crimson">*</span>
                      </label>
                      <select
                        id="demo-country"
                        required
                        aria-invalid={Boolean(errors.country)}
                        value={formData.country}
                        onChange={(e) => {
                          setFormData({ ...formData, country: e.target.value });
                          if (errors.country)
                            setErrors({ ...errors, country: undefined });
                        }}
                        className={cn(
                          "w-full px-4 py-2.5 rounded-xl border text-sm text-ink-900 transition-colors",
                          errors.country
                            ? "border-red-500 bg-red-50/40"
                            : "border-slate-200 bg-white focus:border-brand-crimson"
                        )}
                      >
                        <option value="">Select country</option>
                        {COUNTRIES.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>
                      {errors.country && (
                        <p
                          role="alert"
                          className="text-xs text-red-600 mt-1.5 font-medium"
                        >
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="demo-product"
                        className="block text-sm font-medium text-ink-900 mb-1.5"
                      >
                        Product of Interest
                      </label>
                      <select
                        id="demo-product"
                        value={formData.product}
                        onChange={(e) =>
                          setFormData({ ...formData, product: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-ink-900 focus:border-brand-crimson transition-colors"
                      >
                        <option value={GENERAL_PRODUCT_VALUE}>
                          General Platform Overview / Multiple Products
                        </option>
                        {products.map((p) => (
                          <option key={p.slug} value={p.slug}>
                            {p.name} — {p.category}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-industry"
                        className="block text-sm font-medium text-ink-900 mb-1.5"
                      >
                        Industry <span className="text-brand-crimson">*</span>
                      </label>
                      <select
                        id="demo-industry"
                        required
                        aria-invalid={Boolean(errors.industry)}
                        value={formData.industry}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            industry: e.target.value,
                          });
                          if (errors.industry)
                            setErrors({ ...errors, industry: undefined });
                        }}
                        className={cn(
                          "w-full px-4 py-2.5 rounded-xl border text-sm text-ink-900 transition-colors",
                          errors.industry
                            ? "border-red-500 bg-red-50/40"
                            : "border-slate-200 bg-white focus:border-brand-crimson"
                        )}
                      >
                        <option value="">Select industry</option>
                        {INDUSTRIES.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </select>
                      {errors.industry && (
                        <p
                          role="alert"
                          className="text-xs text-red-600 mt-1.5 font-medium"
                        >
                          {errors.industry}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-solution"
                      className="block text-sm font-medium text-ink-900 mb-1.5"
                    >
                      Solution Area{" "}
                      <span className="text-slate-400 font-normal">
                        (Optional)
                      </span>
                    </label>
                    <select
                      id="demo-solution"
                      value={formData.solution}
                      onChange={(e) =>
                        setFormData({ ...formData, solution: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-ink-900 focus:border-brand-crimson transition-colors"
                    >
                      <option value="">Select solution practice</option>
                      {SOLUTIONS.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-phone"
                      className="block text-sm font-medium text-ink-900 mb-1.5"
                    >
                      Phone Number{" "}
                      <span className="text-slate-400 font-normal">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-ink-900 placeholder:text-slate-400 focus:border-brand-crimson transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-requirements"
                      className="block text-sm font-medium text-ink-900 mb-1.5"
                    >
                      Goals or Requirements{" "}
                      <span className="text-slate-400 font-normal">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="demo-requirements"
                      rows={4}
                      value={formData.requirements}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          requirements: e.target.value,
                        })
                      }
                      placeholder="Briefly share the workflows you want to improve or integrations you need..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-ink-900 placeholder:text-slate-400 focus:border-brand-crimson transition-colors resize-y"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.consent}
                        aria-invalid={Boolean(errors.consent)}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            consent: e.target.checked,
                          });
                          if (errors.consent)
                            setErrors({ ...errors, consent: undefined });
                        }}
                        className="mt-1 w-4 h-4 rounded border-slate-300 text-brand-crimson focus:ring-brand-crimson"
                      />
                      <span className="text-xs text-ink-500 leading-relaxed">
                        I agree to allow Macklemore Solutions to process these
                        details to respond to my demo request in accordance with
                        the{" "}
                        <Link
                          to="/privacy-policy"
                          className="text-ink-900 font-medium underline hover:text-brand-crimson"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p
                        role="alert"
                        className="text-xs text-red-600 mt-1.5 font-medium"
                      >
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  {status === "error" && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        We couldn&apos;t submit your request right now. Please
                        try again or email{" "}
                        <a
                          href="mailto:info@macklemoresolutions.com"
                          className="underline font-medium"
                        >
                          info@macklemoresolutions.com
                        </a>
                        .
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover disabled:opacity-60 text-white font-medium text-sm transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting request...
                      </>
                    ) : (
                      <>
                        {submitLabel}
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
