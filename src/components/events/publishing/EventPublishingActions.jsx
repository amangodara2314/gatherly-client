import { useState } from "react"
import {
  Check,
  Copy,
  ExternalLink,
  Globe2,
  LockKeyhole,
  Radio,
  RotateCcw,
  Upload,
} from "lucide-react"
import { toast } from "sonner"
import { Badge } from "../../ui/badge"
import { Button } from "../../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../ui/alert-dialog"
import { Spinner } from "../../ui/spinner"
import { ROUTES } from "../../../constants/appConstants"
import { getEventStatusVariant } from "../../../lib/dashboardUtils"
import { usePublishEvent } from "../../../hooks/events/usePublishEvent"
import { useUnpublishEvent } from "../../../hooks/events/useUnpublishEvent"
import { useCloseRegistrations } from "../../../hooks/events/useCloseRegistrations"
import { useReopenRegistrations } from "../../../hooks/events/useReopenRegistrations"
import { PublishingReadiness } from "./PublishingReadiness"

const ACTION_DETAILS = {
  publish: {
    title: "Publish this event?",
    description:
      "Your event will become publicly accessible. Visitors will be able to view its landing page and register when registration is open.",
    confirmLabel: "Publish event",
    successMessage: "Event published.",
  },
  close: {
    title: "Close registrations?",
    description:
      "Visitors will still be able to view your event, but new registrations will no longer be accepted.",
    confirmLabel: "Close registrations",
    successMessage: "Registrations closed.",
  },
  unpublish: {
    title: "Unpublish this event?",
    description:
      "Your public event page will no longer be accessible to visitors.",
    confirmLabel: "Unpublish event",
    successMessage: "Event unpublished.",
  },
  reopen: {
    title: "Reopen registrations?",
    description:
      "Your event will become available for registration again, subject to its registration dates and remaining capacity.",
    confirmLabel: "Reopen registrations",
    successMessage: "Registrations reopened.",
  },
}

function publicPageUrl(event) {
  if (event.publicUrl) return event.publicUrl
  const path =
    event.publicPath ||
    (event.slug ? ROUTES.PUBLIC_EVENT(event.slug) : null)
  return path ? new URL(path, window.location.origin).toString() : null
}

export function EventPublishingActions({ event, eventId }) {
  const [confirmAction, setConfirmAction] = useState(null)
  const [actionError, setActionError] = useState(null)
  const publishMutation = usePublishEvent()
  const unpublishMutation = useUnpublishEvent()
  const closeMutation = useCloseRegistrations()
  const reopenMutation = useReopenRegistrations()
  const mutations = {
    publish: publishMutation,
    unpublish: unpublishMutation,
    close: closeMutation,
    reopen: reopenMutation,
  }
  const isPending = Object.values(mutations).some((mutation) => mutation.isPending)
  const status = String(event.status || "draft").toLowerCase()
  const canViewPublicPage = status === "published" || status === "closed"
  const shareUrl = canViewPublicPage ? publicPageUrl(event) : null
  const actionDetails = confirmAction ? ACTION_DETAILS[confirmAction] : null

  async function confirmStatusChange() {
    if (!confirmAction || isPending) return
    const action = confirmAction
    setActionError(null)
    try {
      const response = await mutations[action].mutateAsync({ id: eventId })
      toast.success(response?.message || ACTION_DETAILS[action].successMessage)
      setConfirmAction(null)
    } catch (error) {
      setActionError(error)
      setConfirmAction(null)
    }
  }

  async function copyPublicLink() {
    if (!shareUrl) return
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable in this browser.")
      }
      await navigator.clipboard.writeText(shareUrl)
      toast.success("Public event link copied.")
    } catch (error) {
      toast.error(error.message || "Could not copy the public event link.")
    }
  }

  const statusLabel = status.charAt(0).toUpperCase() + status.slice(1)

  return (
    <>
      <Card className="ring-1 ring-foreground/5 shadow-sm">
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <CardTitle className="flex items-center gap-2">
              <Globe2 className="size-4 text-chart-2" />
              Publication
            </CardTitle>
            <CardDescription>
              Control your event’s public availability and registration state.
            </CardDescription>
          </div>
          <Badge variant={getEventStatusVariant(status)}>{statusLabel}</Badge>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {status === "draft" && (
            <div className="flex flex-col gap-3 rounded-xl border border-border/70 bg-surface-subtle p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-chart-2/10 text-chart-2">
                  <Upload className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Ready to go live?</p>
                  <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                    Publishing makes your event page publicly accessible. You
                    can unpublish it at any time.
                  </p>
                </div>
              </div>
              <Button
                type="button"
                onClick={() => setConfirmAction("publish")}
                disabled={isPending}
              >
                {publishMutation.isPending ? (
                  <Spinner data-icon="inline-start" />
                ) : (
                  <Upload data-icon="inline-start" />
                )}
                {publishMutation.isPending ? "Publishing..." : "Publish event"}
              </Button>
            </div>
          )}

          {status === "published" && (
            <>
              <div className="flex flex-col gap-3 rounded-xl border border-border/70 bg-surface-subtle p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-chart-2/10 text-chart-2">
                    <Radio className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">Your event is public</p>
                    <p className="mt-1 break-all text-sm text-muted-foreground">
                      {shareUrl || "Public link is not available yet."}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  {shareUrl && (
                    <>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={copyPublicLink}
                      >
                        <Copy data-icon="inline-start" />
                        Copy link
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        render={
                          <a
                            href={shareUrl}
                            target="_blank"
                            rel="noreferrer"
                          />
                        }
                        nativeButton={false}
                      >
                        <ExternalLink data-icon="inline-start" />
                        Open public page
                      </Button>
                    </>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConfirmAction("close")}
                  disabled={isPending}
                >
                  {closeMutation.isPending && (
                    <Spinner data-icon="inline-start" />
                  )}
                  {closeMutation.isPending
                    ? "Closing registrations..."
                    : "Close registrations"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setConfirmAction("unpublish")}
                  disabled={isPending}
                >
                  {unpublishMutation.isPending && (
                    <Spinner data-icon="inline-start" />
                  )}
                  {unpublishMutation.isPending
                    ? "Unpublishing..."
                    : "Unpublish"}
                </Button>
              </div>
            </>
          )}

          {status === "closed" && (
            <>
              <div className="flex flex-col gap-3 rounded-xl border border-border/70 bg-surface-subtle p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <LockKeyhole className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">
                      The event page is still public
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Visitors can view the event, but registrations are closed.
                    </p>
                    {shareUrl && (
                      <p className="mt-2 break-all text-sm text-muted-foreground">
                        {shareUrl}
                      </p>
                    )}
                  </div>
                </div>
                {shareUrl && (
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={copyPublicLink}
                    >
                      <Copy data-icon="inline-start" />
                      Copy link
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      render={
                        <a
                          href={shareUrl}
                          target="_blank"
                          rel="noreferrer"
                        />
                      }
                      nativeButton={false}
                    >
                      <ExternalLink data-icon="inline-start" />
                      Open public page
                    </Button>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={() => setConfirmAction("reopen")}
                  disabled={isPending}
                >
                  {reopenMutation.isPending ? (
                    <Spinner data-icon="inline-start" />
                  ) : (
                    <RotateCcw data-icon="inline-start" />
                  )}
                  {reopenMutation.isPending
                    ? "Reopening registrations..."
                    : "Reopen registrations"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setConfirmAction("unpublish")}
                  disabled={isPending}
                >
                  {unpublishMutation.isPending && (
                    <Spinner data-icon="inline-start" />
                  )}
                  {unpublishMutation.isPending
                    ? "Unpublishing..."
                    : "Unpublish"}
                </Button>
              </div>
            </>
          )}

          {status === "cancelled" && (
            <div className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4">
              <LockKeyhole className="mt-0.5 size-4 shrink-0 text-destructive" />
              <p className="text-sm text-muted-foreground">
                Cancelled events cannot be changed through publishing actions.
              </p>
            </div>
          )}

          {actionError && (
            <PublishingReadiness error={actionError} eventId={eventId} />
          )}
        </CardContent>
      </Card>

      <AlertDialog
        open={Boolean(confirmAction)}
        onOpenChange={(open) => {
          if (!open && !isPending) setConfirmAction(null)
        }}
      >
        {actionDetails && (
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{actionDetails.title}</AlertDialogTitle>
              <AlertDialogDescription>
                {actionDetails.description}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isPending}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmStatusChange}
                disabled={isPending}
                variant={confirmAction === "unpublish" ? "destructive" : "default"}
              >
                {isPending && <Spinner data-icon="inline-start" />}
                {isPending ? "Updating..." : actionDetails.confirmLabel}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        )}
      </AlertDialog>
    </>
  )
}
