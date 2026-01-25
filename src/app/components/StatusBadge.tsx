type FeedbackBadgeProps = {
  type: "feedback_type";
  value: "positive" | "negative";
};

type ReadBadgeProps = {
  type: "read_status";
  value: boolean;
};

type StatusBadgeProps = FeedbackBadgeProps | ReadBadgeProps;

export function StatusBadge(props: StatusBadgeProps) {
  if (props.type === "feedback_type") {
    return (
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          props.value === "positive"
            ? "bg-rw-lavender-1 text-rw-purple"
            : "bg-rw-mist text-rw-blue"
        }`}
      >
        {props.value}
      </span>
    );
  }

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        props.value ? "bg-rw-cloud text-rw-ink/80" : "bg-rw-coral/10 text-rw-red"
      }`}
    >
      {props.value ? "Read" : "New"}
    </span>
  );
}
