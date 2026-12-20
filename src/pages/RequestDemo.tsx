/// <reference types="vite/client" />
import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { supabase } from "../lib/supabase";
import { useProducts } from "../context/DataContext";
import { PRODUCT_CATEGORIES } from "../data/products";
import { INDUSTRIES_CATALOG } from "../data/industries";
import ProductLogo from "../components/ProductLogo";
import { usePageMeta } from "../lib/seo";
import { trackEvent } from "../lib/analytics";

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  country?: string;
  product?: string;
  consent?: string;
}

export default function RequestDemo() {
  const [searchParams] = useSearchParams();
  const { visibleProducts } = useProducts();

  const initialProduct = searchParams.get("product") || "";
  const initialIndustry = searchParams.get("industry") || "";
  const intentParam = searchParams.get("intent") || "demo";
  const utmSource = searchParams.get("utm_source") || "";
  const utmMedium = searchParams.get("utm_medium") || "";
  const utmCampaign = searchParams.get("utm_campaign") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [productInterest, setProductInterest] = useState(initialProduct || "enterprise-suite");
  const [industry, setIndustry] = useState(initialIndustry);
  const [phone, setPhone] = useState("");
  const [requirements, setRequirements] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submittedProductLabel, setSubmittedProductLabel] = useState("");

  useEffect(() => {
    if (initialProduct) {
      setProductInterest(initialProduct);
    }
    if (initialIndustry) {
      setIndustry(initialIndustry);
    }
  }, [initialProduct, initialIndustry]);

  const selectedProduct = visibleProducts.find((p) => p.slug === productInterest);

  const intentHeading =
    intentParam === "waitlist"
      ? "Join Early Access Waitlist"
      : intentParam === "info" || selectedProduct?.availability === "partner-delivered"
      ? "Request Product & Architecture Information"
      : "Schedule a Product Demonstration";

  const intentButtonLabel =
    intentParam === "waitlist"
      ? "Join Waitlist"
      : intentParam === "info" || selectedProduct?.availability === "partner-delivered"
      ? "Request Information"
      : "Schedule a Demo";

  usePageMeta({
    title: selectedProduct ? `${intentButtonLabel} — ${selectedProduct.name}` : "Schedule a Demo",
    description:
      "Request a tailored enterprise product demonstration or consultation with Macklemore Solutions.",
    canonicalPath: "/request-demo",
  });

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid work email address.";
    }
    if (!company.trim()) nextErrors.company = "Please enter your company or organization name.";
    if (!country) nextErrors.country = "Please select your country or operating region.";
    if (!productInterest) nextErrors.product = "Please select a product or solution interest.";
    if (!consent) {
      nextErrors.consent = "Please confirm you agree to our Privacy Policy before submitting.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check: silently ignore bots
    if (honeypot.trim() !== "") {
      setSubmitStatus("success");
      return;
    }

    if (!validate()) return;

    setSubmitting(true);
    setSubmitStatus("idle");

    const productLabel =
      selectedProduct?.name ||
      (productInterest === "enterprise-suite"
        ? "Multiple Products / Enterprise Suite"
        : "Advisory & Solutions");

    const attributionParts = [
      utmSource ? `utm_source=${utmSource}` : "",
      utmMedium ? `utm_medium=${utmMedium}` : "",
      utmCampaign ? `utm_campaign=${utmCampaign}` : "",
      document.referrer ? `referrer=${document.referrer}` : "",
    ].filter(Boolean);

    const routingSummary = [
      `[DEMO REQUEST | Intent: ${intentParam}]`,
      `Product: ${productLabel}`,
      `Industry: ${industry || "Not specified"}`,
      `Country: ${country}`,
      `Phone (Optional): ${phone.trim() || "Not provided"}`,
      attributionParts.length > 0 ? `Attribution: ${attributionParts.join(", ")}` : "",
      "",
      "Requirements / Notes:",
      requirements.trim() || "None provided",
    ]
      .filter((line) => line !== "")
      .join("\n");

    try {
      // 1. Save into existing Supabase messages table so it surfaces immediately in /admin/messages
      const { error: msgError } = await supabase.from("messages").insert([
        {
          name: name.trim(),
          email: email.trim(),
          company: `${company.trim()} (${country}) — ${productLabel}`,
          message: routingSummary,
        },
      ]);

      // 2. Also attempt optional demo_requests table if present in Supabase
      try {
        await supabase.from("demo_requests").insert([
          {
            name: name.trim(),
            email: email.trim(),
            company: company.trim(),
            country,
            product_slug: productInterest,
            industry: industry || null,
            phone: phone.trim() || null,
            intent: intentParam,
            requirements: requirements.trim() || null,
            attribution: attributionParts.join(", ") || null,
          },
        ]);
      } catch {
        // Optional extended table
      }

      if (msgError) {
        console.warn("Supabase messages insert warning:", msgError);
      }

      // 3. Send EmailJS notification if configured
      if (import.meta.env.VITE_EMAILJS_SERVICE_ID) {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
          {
            to_email: "info@macklemoresolutions.com",
            from_name: name.trim(),
            from_email: email.trim(),
            company: `${company.trim()} (${country})`,
            message: routingSummary,
          },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ""
        );
      }

      trackEvent("demo_submit", {
        product: productInterest,
        industry: industry || "unspecified",
        country,
        intent: intentParam,
      });

      setSubmittedProductLabel(productLabel);
      setSubmitStatus("success");
      setName("");
      setEmail("");
      setCompany("");
      setCountry("");
      setPhone("");
      setRequirements("");
      setConsent(false);
    } catch (err) {
      console.error("Error submitting demo request:", err);
      setSubmitStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen py-12 md:py-16">
      <div className="max-w-[1440px] mx-auto px-6 w-full">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-6 flex items-center gap-2">
          <Link to="/" className="hover:text-brand-blue">
            Home
          </Link>
          <span>/</span>
          <span className="text-navy-800 font-medium">Schedule a Demo</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Context & Visual Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative rounded-2xl overflow-hidden bg-navy-900 text-white p-7 space-y-4">
              <img
                src={
                  selectedProduct?.image ||
                  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80"
                }
                alt="Enterprise product consultation"
                className="absolute inset-0 w-full h-full object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-navy-900/95 via-navy-900/85 to-navy-800/75" />

              <div className="relative z-10 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
                  Product Consultation
                </span>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-white leading-tight">
                  {intentHeading}
                </h1>
                <p className="text-slate-300 text-sm sm:text-base leading-snug">
                  Tailored walkthroughs grounded in your workflows, integrations, and security posture.
                </p>

                {selectedProduct && (
                  <div className="pt-3 mt-3 border-t border-white/15 space-y-2">
                    <ProductLogo
                      slug={selectedProduct.slug}
                      name={selectedProduct.name}
                      customLogoUrl={selectedProduct.customLogoUrl}
                      size="md"
                      showWordmark
                      variant="dark"
                    />
                    <p className="text-xs text-slate-300 leading-snug">
                      {selectedProduct.shortDescription}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h2 className="text-sm font-display font-bold uppercase tracking-wider text-navy-800">
                What Happens Next
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span><strong className="text-navy-800">1. Fast Routing:</strong> Matched to your product &amp; regional team.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span><strong className="text-navy-800">2. Tailored Walkthrough:</strong> Focused on your actual processes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span><strong className="text-navy-800">3. Clear Roadmap:</strong> Scope, licensing &amp; rollout timeline.</span>
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-navy-800 text-white space-y-2 text-xs">
              <div className="font-display font-semibold text-sm">Direct Contact</div>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-brand-blue shrink-0" />
                <a href="mailto:info@macklemoresolutions.com" className="hover:text-white">
                  info@macklemoresolutions.com
                </a>
              </div>
              <div className="flex items-start gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div>USA: +1 (901) 608-2508 • Canada: +1 (437) 431-6340</div>
                  <div>Nigeria: +234 816 269 8778</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm">
              {submitStatus === "success" ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-navy-800">
                    Request Received
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you. Your inquiry regarding{" "}
                    <strong className="text-navy-800">{submittedProductLabel}</strong> has been
                    routed to our sales and solutions team. We will follow up via your work email shortly to coordinate scheduling.
                  </p>
                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <Link
                      to="/products"
                      className="px-6 py-2.5 rounded-lg bg-navy-800 text-white text-sm font-semibold hover:bg-navy-700 transition-colors"
                    >
                      Explore More Products
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSubmitStatus("idle")}
                      className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field hidden from users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website_url">Website</label>
                    <input
                      id="website_url"
                      name="website_url"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {submitStatus === "error" && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>
                        We encountered an issue submitting your request. Please try again or email{" "}
                        <a href="mailto:info@macklemoresolutions.com" className="underline font-semibold">
                          info@macklemoresolutions.com
                        </a>
                        .
                      </span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "err-name" : undefined}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                      />
                      {errors.name && (
                        <p id="err-name" role="alert" className="text-xs text-red-600 mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "err-email" : undefined}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                      />
                      {errors.email && (
                        <p id="err-email" role="alert" className="text-xs text-red-600 mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-company"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Company / Organization *
                      </label>
                      <input
                        id="demo-company"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? "err-company" : undefined}
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Acme Corporation"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                      />
                      {errors.company && (
                        <p id="err-company" role="alert" className="text-xs text-red-600 mt-1">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-country"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Country / Region *
                      </label>
                      <select
                        id="demo-country"
                        required
                        aria-invalid={Boolean(errors.country)}
                        aria-describedby={errors.country ? "err-country" : undefined}
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                      >
                        <option value="">Select country...</option>
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="Nigeria">Nigeria</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Ghana">Ghana</option>
                        <option value="Kenya">Kenya</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.country && (
                        <p id="err-country" role="alert" className="text-xs text-red-600 mt-1">
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-product"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Product Interest *
                      </label>
                      <select
                        id="demo-product"
                        required
                        aria-invalid={Boolean(errors.product)}
                        aria-describedby={errors.product ? "err-product" : undefined}
                        value={productInterest}
                        onChange={(e) => setProductInterest(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                      >
                        <option value="enterprise-suite">
                          Multiple Products / Enterprise Suite
                        </option>
                        <option value="advisory-solutions">
                          Advisory, Integration &amp; Managed Services
                        </option>
                        {PRODUCT_CATEGORIES.map((cat) => (
                          <optgroup key={cat.id} label={cat.label}>
                            {visibleProducts
                              .filter((p) => p.category === cat.id)
                              .map((p) => (
                                <option key={p.slug} value={p.slug}>
                                  {p.name} ({p.deliveryModel})
                                </option>
                              ))}
                          </optgroup>
                        ))}
                      </select>
                      {errors.product && (
                        <p id="err-product" role="alert" className="text-xs text-red-600 mt-1">
                          {errors.product}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-industry"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Industry (Optional)
                      </label>
                      <select
                        id="demo-industry"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                      >
                        <option value="">Select industry...</option>
                        {INDUSTRIES_CATALOG.map((ind) => (
                          <option key={ind.slug} value={ind.slug}>
                            {ind.name}
                          </option>
                        ))}
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-requirements"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Operational Goals or Requirements (Optional)
                    </label>
                    <textarea
                      id="demo-requirements"
                      rows={4}
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                      placeholder="Briefly describe your team size, current systems, or key challenges you would like us to cover..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue resize-none"
                    />
                  </div>

                  <div className="pt-1">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? "err-consent" : undefined}
                        className="mt-0.5 w-4 h-4 rounded border-slate-300 text-brand-blue focus:ring-brand-blue"
                      />
                      <span className="text-xs text-slate-600 leading-relaxed">
                        I agree that Macklemore Solutions may process my submitted details to respond to this inquiry in accordance with the{" "}
                        <Link
                          to="/privacy-policy"
                          target="_blank"
                          className="text-brand-blue font-semibold hover:underline"
                        >
                          Privacy Policy
                        </Link>
                        . *
                      </span>
                    </label>
                    {errors.consent && (
                      <p id="err-consent" role="alert" className="text-xs text-red-600 mt-1">
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <ShieldCheck className="w-4 h-4 text-slate-400" />
                      Protected inquiry submission
                    </span>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-colors shadow-xs shadow-brand-blue/20 disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                        </>
                      ) : (
                        <>
                          {intentButtonLabel} <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
