import { cn } from "@/lib/utils";

type StatusType = "pending" | "approved" | "rejected" | "in-review";

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusStyles: Record<StatusType, { bg: string; text: string; label: string }> = {
  pending: {
    bg: "bg-warning/10",
    text: "text-warning",
    label: "Pending",
  },
  approved: {
    bg: "bg-success/10",
    text: "text-success",
    label: "Approved",
  },
  rejected: {
    bg: "bg-destructive/10",
    text: "text-destructive",
    label: "Rejected",
  },
  "in-review": {
    bg: "bg-primary/10",
    text: "text-primary",
    label: "In Review",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const style = statusStyles[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium",
        style.bg,
        style.text,
        className
      )}
    >
      <span className={cn("w-2 h-2 rounded-full", status === "pending" ? "bg-warning" : status === "approved" ? "bg-success" : status === "rejected" ? "bg-destructive" : "bg-primary")} />
      {style.label}
    </span>
  );
}
