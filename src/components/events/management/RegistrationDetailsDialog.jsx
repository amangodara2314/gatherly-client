import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog";
import { Separator } from "../../ui/separator";
import { RegistrationEmailStatusBadge } from "./RegistrationEmailStatusBadge";

function formatAnswer(value) {
  if (value === null || value === undefined || value === "") {
    return "Not provided";
  }
  if (Array.isArray(value)) {
    return value.map(formatAnswer).join(", ");
  }
  if (typeof value === "object") {
    return JSON.stringify(value);
  }
  return String(value);
}

function formatAnswerLabel(value) {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function RegistrationDetailsDialog({ registration, onClose }) {
  const answers = Object.entries(registration?.answers || {});

  return (
    <Dialog
      open={Boolean(registration)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <DialogTitle>Registration details</DialogTitle>
            {registration && (
              <RegistrationEmailStatusBadge
                status={registration.emailStatus}
                includeEmailLabel
              />
            )}
          </div>
          <DialogDescription>
            Review the attendee’s contact details and submitted form answers.
          </DialogDescription>
        </DialogHeader>

        {registration && (
          <div className="flex flex-col gap-5">
            <section className="grid gap-4 rounded-xl border bg-muted/20 p-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Attendee
                </span>
                <span className="font-medium">
                  {registration.name || "Unnamed attendee"}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Ticket category
                </span>
                <span className="font-medium">
                  {registration.ticketCategory || "—"}
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Email
                </span>
                {registration.email ? (
                  <a
                    className="truncate text-sm text-primary hover:underline"
                    href={`mailto:${registration.email}`}
                  >
                    {registration.email}
                  </a>
                ) : (
                  <span className="text-sm">—</span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  Phone
                </span>
                {registration.phone ? (
                  <a
                    className="text-sm text-primary hover:underline"
                    href={`tel:${registration.phone}`}
                  >
                    {registration.phone}
                  </a>
                ) : (
                  <span className="text-sm">Not provided</span>
                )}
              </div>
              <div className="flex min-w-0 flex-col gap-1 sm:col-span-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Registration ID
                </span>
                <span className="break-all font-mono text-sm">
                  {registration.registrationId || "—"}
                </span>
              </div>
            </section>

            <Separator />

            <section className="flex flex-col gap-3">
              <div>
                <h3 className="text-sm font-semibold">Form answers</h3>
                <p className="text-xs text-muted-foreground">
                  Answers submitted with this registration.
                </p>
              </div>
              {answers.length ? (
                <dl className="grid gap-3 sm:grid-cols-2">
                  {answers.map(([key, value]) => (
                    <div
                      key={key}
                      className="flex min-w-0 flex-col gap-1 rounded-lg border p-3"
                    >
                      <dt className="text-xs font-medium text-muted-foreground">
                        {formatAnswerLabel(key)}
                      </dt>
                      <dd className="break-words text-sm">
                        {formatAnswer(value)}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="rounded-lg border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
                  No form answers were included.
                </p>
              )}
            </section>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
