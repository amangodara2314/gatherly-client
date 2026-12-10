import { Check, Clock3, LockKeyhole, Ticket } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "../../ui/alert";
import { formatRegistrationTime } from "../../../lib/publicEventUtils";

function getAvailabilityMessage(registration, allSoldOut, hasCategories) {
  if (registration?.open === true && !hasCategories) {
    return {
      icon: Ticket,
      title: "Tickets are not available",
      description: "The event organizer has not added ticket categories yet.",
    };
  }
  if (registration?.open === true && !allSoldOut) {
    const remaining = Number(registration.seatsRemaining);
    return {
      icon: Check,
      title: "Registration is open",
      description:
        registration.seatsRemaining == null || !Number.isFinite(remaining)
          ? "Choose an available ticket category to continue."
          : `${remaining.toLocaleString()} seats remaining across this event.`,
    };
  }
  if (allSoldOut || registration?.reason === "sold_out") {
    return {
      icon: Ticket,
      title: "This event is sold out",
      description:
        "All ticket categories have reached their available capacity.",
    };
  }
  if (registration?.reason === "closed") {
    return {
      icon: LockKeyhole,
      title: "Registrations are closed",
      description:
        "The event page is still available to view, but new registrations are not being accepted.",
    };
  }
  if (registration?.reason === "not_started") {
    const opensAt = formatRegistrationTime(registration.opensAt);
    return {
      icon: Clock3,
      title: "Registration has not opened yet",
      description: opensAt
        ? `Registration opens ${opensAt}.`
        : "Check back when registration opens.",
    };
  }
  if (registration?.reason === "ended") {
    return {
      icon: LockKeyhole,
      title: "The registration period has ended",
      description:
        "The event page remains available, but registration is no longer open.",
    };
  }
  return {
    icon: LockKeyhole,
    title: "Registration is unavailable",
    description: "Registration is not currently available for this event.",
  };
}

export function RegistrationAvailability({
  registration,
  allSoldOut,
  hasCategories,
}) {
  const message = getAvailabilityMessage(
    registration,
    allSoldOut,
    hasCategories,
  );
  const Icon = message.icon;

  return (
    <Alert
      className="rounded-xl border p-4"
      style={{
        borderColor:
          "color-mix(in srgb, var(--event-primary) 20%, transparent)",
        backgroundColor:
          "color-mix(in srgb, var(--event-primary) 5%, var(--event-background))",
        color: "var(--event-text)",
      }}
    >
      <Icon aria-hidden="true" style={{ color: "var(--event-primary)" }} />
      <AlertTitle>{message.title}</AlertTitle>
      <AlertDescription>{message.description}</AlertDescription>
    </Alert>
  );
}
