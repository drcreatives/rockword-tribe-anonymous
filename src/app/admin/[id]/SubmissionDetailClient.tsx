"use client";

import { motion } from "framer-motion";
import { StatusBadge } from "@/app/components/StatusBadge";

export default function SubmissionDetailClient({
  data,
  toggleReadAction,
}: {
  data: {
    id: string;
    name: string;
    whatsapp: string | null;
    appreciation: string;
    constructive_feedback: string | null;
    encouragement: string | null;
    is_read: boolean;
    created_at: string;
  };
  toggleReadAction: () => Promise<void>;
}) {
  return (
    <motion.div
      className="space-y-5 rounded-2xl border border-rw-lavender-1 bg-rw-white/90 p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="flex flex-col gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rw-ink/60">Submission</p>
        <h1 className="text-3xl font-extrabold text-rw-ink">{data.name}</h1>
        <p className="text-sm text-rw-ink/70">{new Date(data.created_at).toLocaleString()}</p>
        <div className="flex items-center gap-2">
          <StatusBadge type="read_status" value={data.is_read} />
        </div>
      </motion.div>

      {data.whatsapp && (
        <motion.div
          className="space-y-2 rounded-xl border border-rw-lavender-1 bg-white p-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm font-semibold text-rw-ink">WhatsApp</p>
          <p className="text-sm text-rw-ink/80">{data.whatsapp}</p>
        </motion.div>
      )}

      {/* Appreciation */}
      <motion.div
        className="space-y-2 rounded-xl border border-rw-lavender-1 bg-white p-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-sm font-semibold text-rw-purple uppercase tracking-wide">Appreciation</p>
        <p className="text-sm text-rw-ink/90 leading-relaxed">{data.appreciation}</p>
      </motion.div>

      {/* Constructive Feedback */}
      {data.constructive_feedback && (
        <motion.div
          className="space-y-2 rounded-xl border border-rw-lavender-1 bg-white p-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-sm font-semibold text-rw-blue uppercase tracking-wide">Constructive Feedback</p>
          <p className="text-sm text-rw-ink/90 leading-relaxed">{data.constructive_feedback}</p>
        </motion.div>
      )}

      {/* Encouragement */}
      {data.encouragement && (
        <motion.div
          className="space-y-2 rounded-xl border border-rw-lavender-1 bg-white p-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-sm font-semibold text-rw-purple uppercase tracking-wide">Encouragement</p>
          <p className="text-sm text-rw-ink/90 leading-relaxed">{data.encouragement}</p>
        </motion.div>
      )}

      <motion.div
        className="flex flex-wrap items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <form action={toggleReadAction}>
          <motion.button
            type="submit"
            className="rounded-rw bg-rw-blue px-4 py-2 text-sm font-semibold text-rw-white hover:opacity-90"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {data.is_read ? "Mark as unread" : "Mark as read"}
          </motion.button>
        </form>
        <motion.a
          href="/admin"
          className="rounded-rw border border-rw-lavender-1 px-4 py-2 text-sm font-semibold text-rw-ink hover:bg-rw-cloud"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Back to dashboard
        </motion.a>
      </motion.div>
    </motion.div>
  );
}
