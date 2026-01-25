"use client";

import { motion } from "framer-motion";

export default function SubmissionDetailClient({
  data,
  toggleReadAction,
}: {
  data: {
    id: string;
    feedback_type: "positive" | "negative";
    name: string;
    whatsapp: string | null;
    message: string;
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
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              data.feedback_type === "positive"
                ? "bg-rw-lavender-1 text-rw-purple"
                : "bg-rw-mist text-rw-blue"
            }`}
          >
            {data.feedback_type}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              data.is_read ? "bg-rw-cloud text-rw-ink/80" : "bg-rw-coral/10 text-rw-red"
            }`}
          >
            {data.is_read ? "Read" : "New"}
          </span>
        </div>
      </motion.div>

      <motion.div
        className="space-y-2 rounded-xl border border-rw-lavender-1 bg-white p-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-sm font-semibold text-rw-ink">Recipient WhatsApp</p>
        <p className="text-sm text-rw-ink/80">{data.whatsapp || "Not provided"}</p>
      </motion.div>

      <motion.div
        className="space-y-2 rounded-xl border border-rw-lavender-1 bg-white p-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-sm font-semibold text-rw-ink">Message</p>
        <p className="text-sm text-rw-ink/90 leading-relaxed">{data.message}</p>
      </motion.div>

      <motion.div
        className="flex flex-wrap items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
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
