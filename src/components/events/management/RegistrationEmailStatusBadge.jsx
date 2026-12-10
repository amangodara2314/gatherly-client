import { Badge } from "../../ui/badge";

const EMAIL_STATUS = {
  pending: { label: "Pending", variant: "outline" },
  sent: { label: "Sent", variant: "secondary" },
  failed: { label: "Failed", variant: "destructive" },
};

export function RegistrationEmailStatusBadge({
  status,
  includeEmailLabel = false,
}) {
  const statusConfig = EMAIL_STATUS[status];
  const label = statusConfig?.label || "Unknown";

  return (
    <Badge variant={statusConfig?.variant || "outline"}>
      {includeEmailLabel && statusConfig ? `Email ${label.toLowerCase()}` : label}
    </Badge>
  );
}
