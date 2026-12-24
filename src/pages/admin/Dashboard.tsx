import { Link } from "react-router-dom";
import {
  useJobs,
  useTeam,
  useBlogs,
  useCaseStudies,
  useEGuides,
  usePlaybooks,
  usePartners,
  useProducts,
} from "../../context/DataContext";
import {
  UserPlus,
  Users,
  FileText,
  Briefcase,
  Layers,
  BookOpen,
  LayoutTemplate,
  Handshake,
  MessageSquare,
  ArrowRight,
  ExternalLink,
  Plus,
} from "lucide-react";

export default function AdminDashboard() {
  const { jobs } = useJobs();
  const { team } = useTeam();
  const { blogs } = useBlogs();
  const { caseStudies } = useCaseStudies();
  const { eguides } = useEGuides();
  const { playbooks } = usePlaybooks();
  const { partners } = usePartners();
  const { products, productsSource } = useProducts();

  const activeJobs = jobs.filter((j) => j.is_active).length;

  const cards = [
    {
      label: "Product Suite",
      value: `${products.length}`,
      caption:
        productsSource === "supabase"
          ? "Synced with Supabase CMS"
          : "Using built-in fallback catalogue",
      href: "/admin/products",
      linkText: "Manage Products",
      icon: Layers,
      surface: "bg-block-aqua/65",
    },
    {
      label: "Blog & Insights",
      value: `${blogs.length}`,
      caption: "Live articles & thought leadership",
      href: "/admin/blog",
      linkText: "Manage Blog",
      icon: FileText,
      surface: "bg-white border border-slate-200/80",
    },
    {
      label: "Case Studies",
      value: `${caseStudies.length}`,
      caption: "Approved transformation stories",
      href: "/admin/case-studies",
      linkText: "Manage Case Studies",
      icon: Briefcase,
      surface: "bg-white border border-slate-200/80",
    },
    {
      label: "E-Guides",
      value: `${eguides.length}`,
      caption: "Reference whitepapers & guides",
      href: "/admin/eguides",
      linkText: "Manage E-Guides",
      icon: BookOpen,
      surface: "bg-block-apricot/65",
    },
    {
      label: "AI Playbooks",
      value: `${playbooks.length}`,
      caption: "Rollout frameworks by team",
      href: "/admin/playbooks",
      linkText: "Manage Playbooks",
      icon: LayoutTemplate,
      surface: "bg-block-champagne/65",
    },
    {
      label: "Leadership & Team",
      value: `${team.length}`,
      caption: "Profiles published on About page",
      href: "/admin/team",
      linkText: "Manage Team",
      icon: Users,
      surface: "bg-white border border-slate-200/80",
    },
    {
      label: "Ecosystem Partners",
      value: `${partners.length}`,
      caption: "Approved technology partner logos",
      href: "/admin/partners",
      linkText: "Manage Partners",
      icon: Handshake,
      surface: "bg-white border border-slate-200/80",
    },
    {
      label: "Job Openings",
      value: `${jobs.length}`,
      caption: `${activeJobs} currently active on Careers`,
      href: "/admin/jobs",
      linkText: "Manage Openings",
      icon: UserPlus,
      surface: "bg-block-sky/65",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Executive Welcome Hero Card */}
      <div className="rounded-[32px] bg-midnight livera-crosshair-bg text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-xs font-medium text-red-300 block">
            Executive CMS Overview
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-normal text-white leading-tight">
            Macklemore Solutions Admin Workspace
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            Author content with live previews, verify uploaded media automatically, manage product CTAs, and track demo leads from one place.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/admin/blog"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-xs font-medium transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            New Blog Post
          </Link>
          <Link
            to="/admin/case-studies"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-midnight hover:bg-surface-mist text-xs font-medium transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            New Case Study
          </Link>
          <Link
            to="/admin/messages"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Leads Inbox
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`rounded-[24px] p-6 flex flex-col justify-between min-h-[184px] ${card.surface}`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-5">
                  <span className="font-display text-4xl font-normal text-ink-900 leading-none tracking-[-0.03em]">
                    {card.value}
                  </span>
                  <Icon className="w-5 h-5 text-brand-crimson stroke-[1.75] shrink-0" />
                </div>
                <h3 className="text-sm font-medium text-ink-900">
                  {card.label}
                </h3>
                <p className="text-xs text-ink-700/80 mt-0.5">{card.caption}</p>
              </div>
              <div className="pt-4 mt-4 border-t border-ink-900/10">
                <Link
                  to={card.href}
                  className="text-xs font-medium text-ink-900 hover:text-brand-crimson inline-flex items-center gap-1 transition-colors"
                >
                  {card.linkText} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Public Links */}
      <div className="rounded-[24px] bg-white border border-slate-200/80 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-medium text-ink-900">
            Quick live-site verification
          </h3>
          <p className="text-xs text-ink-500">
            Open redesigned public sections in a new tab after publishing updates.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { to: "/products", label: "Products" },
            { to: "/solutions", label: "Solutions" },
            { to: "/industries", label: "Industries" },
            { to: "/resources", label: "Resources Hub" },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-neutral hover:bg-surface-mist text-xs font-medium text-ink-900 transition-colors"
            >
              <span>{item.label}</span>
              <ExternalLink className="w-3 h-3 text-ink-500" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
