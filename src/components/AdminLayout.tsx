import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";
import {
  Users,
  Handshake,
  FileText,
  Briefcase,
  BookOpen,
  LayoutTemplate,
  MessageSquare,
  LogOut,
  LayoutDashboard,
  Layers,
  Menu,
  X,
  UserPlus,
  ExternalLink,
} from "lucide-react";
import { cn } from "../lib/utils";
import macklemoreLogo from "../assets/macklemorelogo.png";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [{ name: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    label: "Catalogue & Content",
    items: [
      { name: "Products", href: "/admin/products", icon: Layers },
      { name: "Blog", href: "/admin/blog", icon: FileText },
      { name: "Case Studies", href: "/admin/case-studies", icon: Briefcase },
      { name: "E-Guides", href: "/admin/eguides", icon: BookOpen },
      { name: "Playbooks", href: "/admin/playbooks", icon: LayoutTemplate },
    ],
  },
  {
    label: "Organization & Growth",
    items: [
      { name: "Team Members", href: "/admin/team", icon: Users },
      { name: "Partners", href: "/admin/partners", icon: Handshake },
      { name: "Job Openings", href: "/admin/jobs", icon: UserPlus },
      { name: "Leads & Inbox", href: "/admin/messages", icon: MessageSquare },
    ],
  },
];

const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items);

export default function AdminLayout() {
  const { signOut, user } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentPageTitle =
    ALL_NAV_ITEMS.find((n) =>
      n.href === "/admin"
        ? location.pathname === "/admin"
        : location.pathname.startsWith(n.href)
    )?.name || "Dashboard";

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-midnight/60 backdrop-blur-[2px] z-20 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Midnight Navy Sidebar */}
      <aside
        className={cn(
          "bg-midnight livera-crosshair-bg text-white flex flex-col fixed h-full z-30 transition-transform duration-300 w-64 border-r border-white/10",
          isMobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between gap-2 bg-white rounded-2xl px-3.5 py-2.5">
            <Link
              to="/admin"
              className="flex items-center gap-2.5 min-w-0"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <img
                src={macklemoreLogo}
                alt="Macklemore Solutions"
                className="h-7 w-auto shrink-0"
              />
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-700 truncate">
                Admin
              </span>
            </Link>
            <button
              type="button"
              className="lg:hidden text-ink-700 hover:text-brand-crimson p-1"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-5 px-3 space-y-6">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="px-3 mb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-300">
                {group.label}
              </div>
              <nav className="space-y-1">
                {group.items.map((item) => {
                  const isActive =
                    location.pathname === item.href ||
                    (item.href !== "/admin" &&
                      location.pathname.startsWith(item.href));
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "relative flex items-center px-3 py-2.5 text-[13px] font-medium rounded-xl transition-colors group",
                        isActive
                          ? "bg-white/10 text-white"
                          : "text-slate-200 hover:bg-white/[0.06] hover:text-white"
                      )}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-brand-crimson"
                        />
                      )}
                      <Icon
                        className={cn(
                          "mr-3 shrink-0 h-4 w-4 transition-colors",
                          isActive
                            ? "text-red-300"
                            : "text-slate-300 group-hover:text-white"
                        )}
                      />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="px-3 py-1.5 text-xs text-slate-300 truncate">
            {user?.email}
          </div>
          <button
            type="button"
            onClick={signOut}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-xs font-medium rounded-full bg-white/10 hover:bg-brand-crimson text-white transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-64 w-full min-w-0">
        <header className="h-[68px] bg-white border-b border-slate-200/80 flex items-center px-4 sm:px-6 lg:px-8 justify-between sticky top-0 z-10 w-full">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              className="lg:hidden text-ink-900 hover:text-brand-crimson p-2 -ml-2 rounded-full"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg lg:text-xl font-display font-medium text-ink-900 truncate">
                {currentPageTitle}
              </h1>
            </div>
          </div>

          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-neutral hover:bg-surface-mist text-ink-900 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline">View Live Site</span>
            <span className="sm:hidden">Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, scale: 0.992 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.996 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="max-w-[1360px] mx-auto"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
