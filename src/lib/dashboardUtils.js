export function formatDashboardDate(value, options = {}) {
  if (!value) return "—";
  const dateOnly =
    typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = dateOnly ? new Date(`${value}T00:00:00`) : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...options,
  }).format(date);
}

export function getEventId(event) {
  const id = event?.id || event?._id;
  return id ? String(id) : null;
}

export function getEventImage(event) {
  const image = event?.bannerUrl || event?.banner;
  if (typeof image === "string") return image;
  return image?.url || image?.secure_url || null;
}

export function getEventRegistrationCount(event) {
  const value =
    event?.registrationCount ??
    event?.registrationsCount ??
    event?.totalRegistrations;
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

export function getEventStatusVariant(status) {
  switch (String(status || "").toLowerCase()) {
    case "published":
      return "default";
    case "cancelled":
      return "destructive";
    case "closed":
      return "outline";
    default:
      return "secondary";
  }
}

export function getInitials(value) {
  return String(value || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}
