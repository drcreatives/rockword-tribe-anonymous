"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FeedbackForm } from "./components/FeedbackForm";

export default function Home() {
  const [isFeedbackFormOpen, setIsFeedbackFormOpen] = useState(false);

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

        {/* How It Works Section */}
        <motion.div
          variants={itemVariants}
          className="w-full max-w-3xl rounded-[18px] bg-rw-white/50 p-8 backdrop-blur-sm"
        >
          <h2 className="text-xl font-semibold text-rw-ink">How to Share Feedback</h2>
          <div className="mt-6 space-y-4 text-left">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-rw-purple text-white font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-rw-ink">Share What You Appreciate</h3>
                <p className="mt-1 text-sm text-rw-ink/70">
                  Start by sharing something positive or encouraging about the person.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-rw-blue text-white font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-rw-ink">Add Constructive Feedback (Optional)</h3>
                <p className="mt-1 text-sm text-rw-ink/70">
                  If you&apos;d like, share suggestions for growth or improvement.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-rw-purple text-white font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-rw-ink">End with Encouragement (If Step 2)</h3>
                <p className="mt-1 text-sm text-rw-ink/70">
                  If you included constructive feedback, wrap up with something encouraging.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Unified Feedback Button */}
        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsFeedbackFormOpen(true)}
          className="rounded-rw bg-gradient-to-br from-rw-purple to-rw-blue px-12 py-4 text-lg font-semibold text-rw-white shadow-rw-ui transition-shadow hover:shadow-rw-soft"
        >
          Open Feedback Form
        </motion.button>
      </motion.section>

      {/* Feedback Form */}
      <FeedbackForm
        isOpen={isFeedbackFormOpen}
        onClose={() => setIsFeedbackFormOpen(false)}
      />
    </main>
  );
}
