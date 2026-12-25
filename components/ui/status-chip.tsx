const tones: Record<string, string> = {
  draft: "bg-canvas text-muted",
  open: "bg-leaf/40 text-forest",
  paused: "bg-clay/15 text-clay",
  fulfilled: "bg-forest/10 text-forest",
  closed: "bg-canvas text-muted",
  pending: "bg-clay/15 text-clay",
  accepted: "bg-leaf/40 text-forest",
  preparing: "bg-forest/10 text-forest",
  dispatched: "bg-forest/10 text-forest",
  delivered: "bg-leaf/40 text-forest",
  completed: "bg-forest text-white",
  cancelled: "bg-danger/10 text-danger",
  submitted: "bg-leaf/40 text-forest",
  declined: "bg-canvas text-muted",
  unverified: "bg-canvas text-muted",
};

export function StatusChip({
  label,
  tone,
}: {
  label: string;
  tone: string;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone] ?? "bg-canvas text-muted"}`}
    >
      {label}
    </span>
  );
}
