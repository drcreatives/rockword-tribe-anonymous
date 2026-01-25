type StatusBadgeProps = {
  type: "feedback_type" | "read_status";
  value: "positive" | "negative" | boolean;
};

export function StatusBadge({ type, value }: StatusBadgeProps) {
  if (type === "feedback_type") {
    const feedbackType = value as "positive" | "negative";
    return (
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          feedbackType === "positive"
            ? "bg-rw-lavender-1 text-rw-purple"
            : "bg-rw-mist text-rw-blue"
        }`}
      >
        {feedbackType}
      </span>
    );
  }

  // read_status
  const isRead = value as boolean;
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        isRead ? "bg-rw-cloud text-rw-ink/80" : "bg-rw-coral/10 text-rw-red"
      }`}
    >
      {isRead ? "Read" : "New"}
    </span>
  );
}
