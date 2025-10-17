import { Badge } from "@/components/ui/badge";

export type LoadStatus = "available" | "pending" | "booked" | "expired";

interface StatusBadgeProps {
  status: LoadStatus;
}

const statusConfig = {
  available: {
    label: "Available",
    className: "bg-chart-2/20 text-chart-2 border-chart-2/30",
  },
  pending: {
    label: "Pending",
    className: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  },
  booked: {
    label: "Booked",
    className: "bg-primary/20 text-primary border-primary/30",
  },
  expired: {
    label: "Expired",
    className: "bg-muted/50 text-muted-foreground border-muted",
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <Badge 
      variant="outline" 
      className={`${config.className} font-medium`}
      data-testid={`badge-status-${status}`}
    >
      <span className="inline-block w-2 h-2 rounded-full mr-1.5 bg-current" />
      {config.label}
    </Badge>
  );
}
