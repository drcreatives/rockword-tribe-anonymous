"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FeedbackForm } from "./components/FeedbackForm";

export default function Home() {
  const [activeForm, setActiveForm] = useState<"positive" | "negative" | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <main className="bg-rw-purple-gradient min-h-screen text-rw-ink">
      <motion.section
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-8 px-6 py-20 text-center"
      >
        {/* Hero Header */}
        <motion.div
          variants={itemVariants}
          className="rounded-[18px] bg-rw-white p-10 shadow-rw-ui"
        >
          {/* Rockword Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-6 flex justify-center"
          >
            <Image
              src="/rockword-logo-arc-orientation.svg"
              alt="Rockword Logo"
              width={120}
              height={80}
              priority
              className="h-16 w-auto drop-shadow-rw-soft md:h-20"
            />
          </motion.div>
          
          <p className="text-[12px] font-medium uppercase tracking-rw-wide text-rw-purple">
            Tribe Anonymous
          </p>
          <h1 className="mt-4 text-5xl font-black leading-tight md:text-6xl">
            Share Your Feedback
          </h1>
          <p className="mt-4 text-lg text-rw-ink/80">
            Send encouragement or constructive notes anonymously. Your voice matters.
          </p>
        </motion.div>

        {/* Feedback Cards */}
        <motion.div
          variants={itemVariants}
          className="grid w-full max-w-4xl gap-4 sm:grid-cols-2"
        >
          {/* Positive Feedback Card */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveForm("positive")}
            className="rounded-[18px] bg-rw-white p-6 text-left shadow-rw-ui transition-shadow hover:shadow-rw-soft"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-rw bg-rw-lavender-1 p-3">
                <span className="text-2xl">✨</span>
              </div>
              <div className="flex-1">
                <p className="text-[12px] font-medium uppercase tracking-rw-wide text-rw-purple">
                  Encouragement
                </p>
                <h2 className="mt-2 text-2xl font-semibold">Positive Feedback</h2>
                <p className="mt-2 text-sm text-rw-ink/70">
                  Share affirmations and appreciation.
                </p>
              </div>
            </div>
          </motion.button>

          {/* Constructive Feedback Card */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveForm("negative")}
            className="rounded-[18px] bg-rw-white p-6 text-left shadow-rw-ui transition-shadow hover:shadow-rw-soft"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-rw bg-rw-mist p-3">
                <span className="text-2xl">💡</span>
              </div>
              <div className="flex-1">
                <p className="text-[12px] font-medium uppercase tracking-rw-wide text-rw-blue">
                  Growth
                </p>
                <h2 className="mt-2 text-2xl font-semibold">Constructive Feedback</h2>
                <p className="mt-2 text-sm text-rw-ink/70">
                  Share ideas for improvement.
                </p>
              </div>
            </div>
          </motion.button>
        </motion.div>
      </motion.section>

      {/* Feedback Forms */}
      <FeedbackForm
        feedbackType="positive"
        isOpen={activeForm === "positive"}
        onClose={() => setActiveForm(null)}
      />
      <FeedbackForm
        feedbackType="negative"
        isOpen={activeForm === "negative"}
        onClose={() => setActiveForm(null)}
      />
    </main>
  );
}
