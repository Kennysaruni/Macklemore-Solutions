import { Link } from "react-router-dom";
import { ArrowRight, CreditCard, Ticket, Building2, CheckCircle2 } from "lucide-react";
import { usePageMeta } from "../lib/seo";

export default function PaymentHub() {
  usePageMeta({
    title: "Payment Hub",
    description:
      "Billing options for Macklemore Solutions service invoices, subscriptions, and institutional training discounts.",
    canonicalPath: "/payment-hub",
  });

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1500&q=80"
          alt="Enterprise billing and financial operations"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Payment Hub</span>
          </nav>

          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              Client Billing
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">
              Payment &amp; Billing Hub
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-snug">
              Streamlined billing support for project milestones, managed subscriptions, and institutional training grants.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-brand-blue mb-5">
                <CreditCard className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-display font-bold text-navy-800 mb-2">Service Invoices</h2>
              <p className="text-sm text-slate-600 mb-6">
                Settle project milestones and consulting invoices via card or commercial wire transfer.
              </p>
            </div>
            <Link
              to="/contact"
              className="w-full py-3 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-sm font-semibold text-center transition-colors"
            >
              Request Payment Link
            </Link>
          </div>

          <div className="bg-navy-800 border border-navy-700 rounded-2xl p-7 flex flex-col justify-between text-white">
            <div>
              <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-brand-blue mb-5">
                <Building2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-display font-bold text-white mb-2">Managed Subscriptions</h2>
              <p className="text-sm text-slate-300 mb-6">
                Manage ongoing platform licenses, managed operations retainers, and seat expansions.
              </p>
            </div>
            <Link
              to="/request-demo"
              className="w-full py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold text-center transition-colors"
            >
              Manage Plan With Account Team
            </Link>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-navy-800 mb-5">
                <Ticket className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-display font-bold text-navy-800 mb-2">Academic &amp; NGO Grants</h2>
              <p className="text-sm text-slate-600 mb-6">
                Verify student, university, or non-profit eligibility for AI Education program discounts.
              </p>
            </div>
            <Link
              to="/contact"
              className="w-full py-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-navy-800 text-sm font-semibold text-center transition-colors inline-flex items-center justify-center gap-1.5"
            >
              Verify Academic Status <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 mt-8">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-navy-800 shrink-0" />
            <span>
              All payment card processing is handled directly by PCI-DSS compliant partners. Questions? Email <a href="mailto:info@macklemoresolutions.com" className="text-brand-blue font-semibold hover:underline">info@macklemoresolutions.com</a>.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
