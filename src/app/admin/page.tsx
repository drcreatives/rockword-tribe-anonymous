"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { StatusBadge } from "../components/StatusBadge";

type Submission = {
  id: string;
  feedback_type: "positive" | "negative";
  name: string;
  whatsapp: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
};

type ViewMode = "grid" | "list";

export default function AdminHome() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>("grid");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [feedbackTypeFilter, setFeedbackTypeFilter] = useState<"all" | "positive" | "negative">("all");
  const [exportError, setExportError] = useState<string | null>(null);

  const unreadCount = submissions.filter((s) => !s.is_read).length;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    setError(null);
    setExportError(null);

    let query = supabase
      .from("submissions")
      .select("id, feedback_type, name, whatsapp, message, is_read, created_at")
      .order("created_at", { ascending: false })
      .limit(100); // Add pagination limit

    if (startDate) {
      query = query.gte("created_at", `${startDate}T00:00:00Z`);
    }
    if (endDate) {
      query = query.lte("created_at", `${endDate}T23:59:59Z`);
    }
    if (feedbackTypeFilter !== "all") {
      query = query.eq("feedback_type", feedbackTypeFilter);
    }

    const { data, error } = await query;
    if (error) {
      setError(error.message);
    } else {
      setSubmissions(data || []);
    }
    setLoading(false);
  }, [supabase, startDate, endDate, feedbackTypeFilter]);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  useEffect(() => {
    const channel = supabase
      .channel("submissions-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "submissions" }, () => {
        fetchSubmissions();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, fetchSubmissions]);

  const handleExport = async () => {
    setExportError(null);
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    const url = `/api/submissions/export${params.toString() ? `?${params.toString()}` : ""}`;
    
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to export submissions");
      }
      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = `submissions-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      console.error("Error exporting submissions:", err);
      setExportError("Failed to export CSV. Please try again.");
    }
  };

  const formatDate = (iso: string) => new Date(iso).toLocaleString();

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-rw-lavender-1 bg-rw-white/90 p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rw-ink/60">Overview</p>
            <h2 className="text-2xl font-extrabold text-rw-ink">Feedback submissions</h2>
            <p className="text-sm text-rw-ink/70">Real-time updates with filters and export (latest 100).</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-rw border border-rw-lavender-1 bg-rw-white px-3 py-2 text-sm text-rw-ink">
              <span className="font-semibold">Total:</span>
              <span>{submissions.length}</span>
            </div>
            <div className="flex items-center gap-2 rounded-rw border border-rw-lavender-1 bg-rw-white px-3 py-2 text-sm text-rw-ink">
              <span className="font-semibold">Unread:</span>
              <span>{unreadCount}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-rw-ink">Start date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="rounded-rw border border-rw-lavender-1 bg-rw-white px-3 py-2 text-sm text-rw-ink focus:border-rw-blue focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-rw-ink">End date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="rounded-rw border border-rw-lavender-1 bg-rw-white px-3 py-2 text-sm text-rw-ink focus:border-rw-blue focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-rw-ink">Feedback type</label>
            <div className="grid grid-cols-3 rounded-rw border border-rw-cloud bg-rw-white p-1">
              <button
                onClick={() => setFeedbackTypeFilter("all")}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition ${
                  feedbackTypeFilter === "all" ? "bg-rw-blue text-rw-white" : "text-rw-ink"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFeedbackTypeFilter("positive")}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition ${
                  feedbackTypeFilter === "positive" ? "bg-rw-purple text-rw-white" : "text-rw-ink"
                }`}
              >
                Positive
              </button>
              <button
                onClick={() => setFeedbackTypeFilter("negative")}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition ${
                  feedbackTypeFilter === "negative" ? "bg-rw-blue text-rw-white" : "text-rw-ink"
                }`}
              >
                Negative
              </button>
            </div>
          </div>
          <div className="flex items-end gap-3">
            <div className="inline-flex rounded-rw border border-rw-cloud bg-rw-white p-1">
              <button
                onClick={() => setView("grid")}
                aria-pressed={view === "grid"}
                aria-label="Grid view"
                className={`rounded-md px-3 py-2 text-sm font-semibold ${
                  view === "grid" ? "bg-rw-blue text-rw-white" : "text-rw-ink"
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setView("list")}
                aria-pressed={view === "list"}
                aria-label="List view"
                className={`rounded-md px-3 py-2 text-sm font-semibold ${
                  view === "list" ? "bg-rw-blue text-rw-white" : "text-rw-ink"
                }`}
              >
                List
              </button>
            </div>
            <div className="flex flex-col items-start gap-2">
              <button
                onClick={handleExport}
                aria-label="Export submissions as CSV"
                className="rounded-rw bg-rw-blue px-4 py-2 text-sm font-semibold text-rw-white shadow-rw-ui transition hover:opacity-90"
              >
                Export CSV
              </button>
              {exportError && <p className="text-xs text-rw-red">{exportError}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-rw-lavender-1 bg-rw-white/90 p-5">
        {loading ? (
          <p className="text-sm text-rw-ink/70">Loading submissions...</p>
        ) : error ? (
          <p className="text-sm text-rw-red">{error}</p>
        ) : submissions.length === 0 ? (
          <p className="text-sm text-rw-ink/70">No submissions yet.</p>
        ) : view === "list" ? (
          <div className="overflow-hidden rounded-2xl border border-rw-lavender-1">
            <table className="min-w-full bg-white text-left text-sm text-rw-ink">
              <thead className="bg-rw-mist text-xs font-semibold uppercase tracking-wide text-rw-ink/70">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Subject</th>
                  <th className="px-4 py-3">WhatsApp</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((item) => (
                  <tr key={item.id} className="border-t border-rw-lavender-1/60">
                    <td className="px-4 py-3 text-rw-ink/80">{formatDate(item.created_at)}</td>
                    <td className="px-4 py-3">
                      <StatusBadge type="feedback_type" value={item.feedback_type} />
                    </td>
                    <td className="px-4 py-3 font-semibold">{item.name}</td>
                    <td className="px-4 py-3 text-rw-ink/70">{item.whatsapp || "—"}</td>
                    <td className="px-4 py-3">
                      <StatusBadge type="read_status" value={item.is_read} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/${item.id}`}
                        className="text-sm font-semibold text-rw-blue hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <motion.div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {submissions.map((item) => (
              <motion.div
                key={item.id}
                className="flex h-full flex-col rounded-2xl border border-rw-lavender-1 bg-white p-4"
                variants={itemVariants}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-wide text-rw-ink/60">
                      {formatDate(item.created_at)}
                    </span>
                    <h3 className="text-lg font-bold text-rw-ink">{item.name}</h3>
                    <p className="text-sm text-rw-ink/70">{item.whatsapp || "No WhatsApp"}</p>
                  </div>
                  <StatusBadge type="feedback_type" value={item.feedback_type} />
                </div>
                <p className="mt-3 line-clamp-4 text-sm text-rw-ink/80">{item.message}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <StatusBadge type="read_status" value={item.is_read} />
                  <Link
                    href={`/admin/${item.id}`}
                    className="text-sm font-semibold text-rw-blue hover:underline"
                  >
                    Open
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
}
