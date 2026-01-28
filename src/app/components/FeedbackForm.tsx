"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";

const submissionSchema = z
  .object({
    name: z.string().min(1, "Recipient name is required"),
    whatsapp: z.string().optional(),
    appreciation: z.string().min(1, "Appreciation is required"),
    constructive_feedback: z.string().optional(),
    encouragement: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.constructive_feedback && !data.encouragement) {
        return false;
      }
      return true;
    },
    {
      message: "Encouragement is required when constructive feedback is provided",
      path: ["encouragement"],
    }
  );

type SubmissionFormData = z.infer<typeof submissionSchema>;

interface FeedbackFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FeedbackForm({ isOpen, onClose }: FeedbackFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<SubmissionFormData>({
    resolver: zodResolver(submissionSchema),
    mode: "onChange",
  });

  // Watch form values for progressive reveal
  const appreciation = watch("appreciation");
  const constructive_feedback = watch("constructive_feedback");

  // Stage unlock logic
  const isStage2Unlocked = appreciation && appreciation.trim().length > 0;
  const isStage3Unlocked =
    constructive_feedback && constructive_feedback.trim().length > 0;

  const onSubmit = async (data: SubmissionFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to submit feedback");
      }

      setSubmitStatus("success");
      reset();
      setTimeout(() => {
        onClose();
        setSubmitStatus("idle");
      }, 2000);
    } catch (err) {
      setSubmitStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const themeClass = "bg-rw-purple";
  const themeLightClass = "bg-rw-lavender-1";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-2xl rounded-t-4xl bg-rw-white shadow-rw-soft"
          >
            <div className="flex items-center justify-between border-b border-rw-cloud px-6 py-4 sm:px-8">
              <h2 className="text-2xl font-bold text-rw-ink">Share Your Feedback</h2>
              <p className="text-sm text-rw-ink/60 hidden sm:block">Anonymous submission</p>
              <button
                onClick={onClose}
                className="text-rw-ink/60 hover:text-rw-ink"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {submitStatus === "success" ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`flex flex-col items-center justify-center gap-4 px-6 py-16 text-center sm:px-8 ${themeLightClass}`}
              >
                <div className={`text-5xl font-black ${themeClass} bg-clip-text text-transparent`}>
                  ✓
                </div>
                <p className="text-lg font-semibold text-rw-ink">
                  Thank you for sharing your feedback!
                </p>
                <p className="text-sm text-rw-ink/70">
                  Your submission has been received and will be reviewed.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 px-6 py-6 sm:px-8">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-medium text-rw-ink">Their Name *</label>
                  <p className="mt-1 text-xs text-rw-ink/60">Who is this feedback for?</p>
                  <input
                    {...register("name")}
                    type="text"
                    placeholder="e.g., John Doe"
                    className="mt-2 w-full rounded-rw border border-rw-lavender-1 bg-rw-white px-4 py-3 text-rw-ink placeholder:text-rw-ink/50 focus:border-rw-purple focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-rw-red">{errors.name.message}</p>
                  )}
                </div>

                {/* WhatsApp Field */}
                <div>
                  <label className="block text-sm font-medium text-rw-ink">Their WhatsApp (optional)</label>
                  <p className="mt-1 text-xs text-rw-ink/60">Recipient&apos;s contact number</p>
                  <input
                    {...register("whatsapp")}
                    type="text"
                    placeholder="+1234567890"
                    className="mt-2 w-full rounded-rw border border-rw-lavender-1 bg-rw-white px-4 py-3 text-rw-ink placeholder:text-rw-ink/50 focus:border-rw-blue focus:outline-none"
                  />
                </div>

                {/* STAGE 1: Appreciation (Always Visible) */}
                <div>
                  <label className="block text-sm font-medium text-rw-ink">
                    What do you appreciate? *
                  </label>
                  <p className="mt-1 text-xs text-rw-ink/60">
                    Share something positive or encouraging
                  </p>
                  <textarea
                    {...register("appreciation")}
                    rows={4}
                    placeholder="Share what you appreciate or value..."
                    className="mt-2 w-full rounded-rw border border-rw-lavender-1 bg-rw-white px-4 py-3 text-rw-ink placeholder:text-rw-ink/50 focus:border-rw-purple focus:outline-none resize-none"
                  />
                  {errors.appreciation && (
                    <p className="mt-1 text-sm text-rw-red">{errors.appreciation.message}</p>
                  )}
                </div>

                {/* STAGE 2: Constructive Feedback (Unlocks after appreciation filled) */}
                <AnimatePresence>
                  {isStage2Unlocked && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div>
                        <label className="block text-sm font-medium text-rw-ink">
                          Constructive feedback (optional)
                        </label>
                        <p className="mt-1 text-xs text-rw-ink/60">
                          Is there anything they could improve?
                        </p>
                        <textarea
                          {...register("constructive_feedback")}
                          rows={4}
                          placeholder="Share suggestions for growth..."
                          className="mt-2 w-full rounded-rw border border-rw-lavender-1 bg-rw-white px-4 py-3 text-rw-ink placeholder:text-rw-ink/50 focus:border-rw-blue focus:outline-none resize-none"
                        />
                        {errors.constructive_feedback && (
                          <p className="mt-1 text-sm text-rw-red">
                            {errors.constructive_feedback.message}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* STAGE 3: Encouragement (Unlocks only if constructive feedback is filled) */}
                <AnimatePresence>
                  {isStage3Unlocked && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div>
                        <label className="block text-sm font-medium text-rw-ink">
                          Encouragement *
                        </label>
                        <p className="mt-1 text-xs text-rw-ink/60">
                          End with something positive or encouraging
                        </p>
                        <textarea
                          {...register("encouragement")}
                          rows={4}
                          placeholder="Share an encouraging word..."
                          className="mt-2 w-full rounded-rw border border-rw-lavender-1 bg-rw-white px-4 py-3 text-rw-ink placeholder:text-rw-ink/50 focus:border-rw-purple focus:outline-none resize-none"
                        />
                        {errors.encouragement && (
                          <p className="mt-1 text-sm text-rw-red">
                            {errors.encouragement.message}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Progress Indicator */}
                {!isStage2Unlocked && (
                  <div className="rounded-rw bg-rw-cloud/50 px-4 py-3 text-sm text-rw-ink/70">
                    💡 Complete the appreciation above to continue
                  </div>
                )}
                {isStage2Unlocked && !isStage3Unlocked && constructive_feedback && (
                  <div className="rounded-rw bg-rw-cloud/50 px-4 py-3 text-sm text-rw-ink/70">
                    💡 Add an encouragement to wrap up your feedback
                  </div>
                )}

                {/* Error Message */}
                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="rounded-rw bg-rw-coral/10 px-4 py-3 text-sm text-rw-red"
                  >
                    {errorMessage}
                  </motion.div>
                )}

                {/* Submit Button */}
                <div className="flex gap-3 pt-2 sm:justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isSubmitting}
                    className="flex-1 rounded-rw border border-rw-cloud px-6 py-3 font-medium text-rw-ink hover:bg-rw-cloud disabled:opacity-50 sm:flex-none"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || !isStage2Unlocked || (!!constructive_feedback?.trim() && !isStage3Unlocked)}
                    className={`flex-1 rounded-rw px-6 py-3 font-medium text-rw-white shadow-rw-ui transition-opacity disabled:opacity-50 sm:flex-none ${themeClass}`}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
