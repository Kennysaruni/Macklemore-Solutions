import { useState, useEffect, useMemo } from "react";
import { supabase } from "../../lib/supabase";
import { Loader2, Mail, Download, Search, RefreshCw } from "lucide-react";
import { cn } from "../../lib/utils";

type LeadSource = "demo_requests" | "messages";
type LeadFilter = "All" | "Demo Requests" | "Contact" | "Deal Room";
type LeadStatus = "New" | "Contacted" | "Qualified" | "Scheduled";

interface UnifiedLead {
  id: string;
  source: LeadSource;
  category: Exclude<LeadFilter, "All">;
  name: string;
  email: string;
  company: string;
  product?: string;
  industry?: string;
  country?: string;
  intent?: string;
  message: string;
  status: LeadStatus;
  created_at: string;
}

const STATUS_OPTIONS: LeadStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "Scheduled",
];

function classifyMessage(msg: string): Exclude<LeadFilter, "All"> {
  const upper = (msg || "").toUpperCase();
  if (
    upper.startsWith("DEMO REQUEST") ||
    upper.startsWith("WAITLIST REQUEST") ||
    upper.startsWith("PRODUCT INFORMATION REQUEST")
  ) {
    return "Demo Requests";
  }
  if (upper.includes("DEAL ROOM") || upper.includes("PARTNERSHIP")) {
    return "Deal Room";
  }
  return "Contact";
}

export default function ManageMessages() {
  const [leads, setLeads] = useState<UnifiedLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<LeadFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    setLoading(true);
    const combined: UnifiedLead[] = [];

    try {
      const { data: demoData, error: demoErr } = await supabase
        .from("demo_requests")
        .select("*")
        .order("created_at", { ascending: false });

      if (!demoErr && Array.isArray(demoData)) {
        for (const row of demoData) {
          combined.push({
            id: String(row.id),
            source: "demo_requests",
            category: "Demo Requests",
            name: row.name || "",
            email: row.email || "",
            company: row.company || "",
            product: row.product_name || row.product_slug || undefined,
            industry: row.industry || undefined,
            country: row.country || undefined,
            intent: row.intent || "demo",
            message: [
              row.product_name ? `Product: ${row.product_name}` : "",
              row.industry ? `Industry: ${row.industry}` : "",
              row.country ? `Country: ${row.country}` : "",
              row.phone ? `Phone: ${row.phone}` : "",
              row.utm_source ? `Source: ${row.utm_source}` : "",
              row.requirements ? `Notes: ${row.requirements}` : "",
            ]
              .filter(Boolean)
              .join("\n"),
            status: (row.status || "New") as LeadStatus,
            created_at: row.created_at,
          });
        }
      }
    } catch {
      // demo_requests table may not exist yet — ignore gracefully
    }

    try {
      const { data: msgData } = await supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (Array.isArray(msgData)) {
        for (const row of msgData) {
          combined.push({
            id: String(row.id),
            source: "messages",
            category: classifyMessage(row.message || ""),
            name: row.name || "",
            email: row.email || "",
            company: row.company || "",
            message: row.message || "",
            status: "New",
            created_at: row.created_at,
          });
        }
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    }

    combined.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    setLeads(combined);
    setLoading(false);
  };

  const handleStatusChange = async (lead: UnifiedLead, status: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === lead.id && l.source === lead.source ? { ...l, status } : l))
    );
    if (lead.source === "demo_requests") {
      try {
        await supabase
          .from("demo_requests")
          .update({ status })
          .eq("id", lead.id);
      } catch {
        // non-blocking
      }
    }
  };

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesTab =
        activeFilter === "All" || lead.category === activeFilter;
      const matchesSearch =
        !q ||
        lead.name.toLowerCase().includes(q) ||
        lead.company.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        (lead.product || "").toLowerCase().includes(q) ||
        (lead.industry || "").toLowerCase().includes(q) ||
        lead.message.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [leads, activeFilter, searchQuery]);

  const handleExportCsv = () => {
    const headers = [
      "Date",
      "Category",
      "Status",
      "Name",
      "Email",
      "Company",
      "Product",
      "Industry",
      "Country",
      "Details",
    ];
    const escape = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
    const rows = filteredLeads.map((l) =>
      [
        new Date(l.created_at).toISOString(),
        l.category,
        l.status,
        l.name,
        l.email,
        l.company,
        l.product || "",
        l.industry || "",
        l.country || "",
        l.message.replace(/\n/g, " | "),
      ]
        .map(escape)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `macklemore-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Leads &amp; Inquiries Inbox
          </h2>
          <p className="text-sm text-slate-600">
            Unified view of demo requests, contact messages, and deal room inquiries.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={fetchLeads}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-300 text-slate-700 hover:border-slate-900 text-sm font-medium"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredLeads.length === 0}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-6 border-b lg:border-b-0 border-slate-100">
          {(["All", "Demo Requests", "Contact", "Deal Room"] as LeadFilter[]).map(
            (tab) => {
              const count =
                tab === "All"
                  ? leads.length
                  : leads.filter((l) => l.category === tab).length;
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={cn(
                    "pb-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                    isActive
                      ? "border-brand-crimson text-slate-900"
                      : "border-transparent text-slate-500 hover:text-slate-900"
                  )}
                >
                  {tab} ({count})
                </button>
              );
            }
          )}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, company, product..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 text-sm focus:border-brand-crimson outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-brand-crimson" />
          </div>
        ) : (
          <ul className="divide-y divide-slate-200">
            {filteredLeads.map((lead) => (
              <li
                key={`${lead.source}-${lead.id}`}
                className="p-6 hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2.5 bg-red-50 rounded-full text-brand-crimson shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h3 className="text-base font-semibold text-slate-900">
                        {lead.name}{" "}
                        <span className="text-slate-500 font-normal text-sm">
                          · {lead.company || "Independent"}
                        </span>
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-brand-crimson">
                          {lead.category}
                        </span>
                        {lead.source === "demo_requests" && (
                          <select
                            aria-label={`Status for ${lead.name}`}
                            value={lead.status}
                            onChange={(e) =>
                              handleStatusChange(
                                lead,
                                e.target.value as LeadStatus
                              )
                            }
                            className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        )}
                        <span className="text-xs text-slate-500 whitespace-nowrap">
                          {new Date(lead.created_at).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs mb-3">
                      <a
                        href={`mailto:${lead.email}`}
                        className="text-brand-crimson hover:underline font-medium"
                      >
                        {lead.email}
                      </a>
                      {lead.product && (
                        <span className="text-slate-600">
                          Product: <strong>{lead.product}</strong>
                        </span>
                      )}
                      {lead.industry && (
                        <span className="text-slate-600">
                          Industry: <strong>{lead.industry}</strong>
                        </span>
                      )}
                    </div>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-slate-700 text-sm whitespace-pre-wrap">
                      {lead.message}
                    </div>
                  </div>
                </div>
              </li>
            ))}
            {filteredLeads.length === 0 && (
              <li className="p-12 text-center text-slate-500 text-sm">
                No matching inquiries found.
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
