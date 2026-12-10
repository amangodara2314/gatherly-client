import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { Alert, AlertDescription, AlertTitle } from "../../components/ui/alert"
import { Button } from "../../components/ui/button"
import { Skeleton } from "../../components/ui/skeleton"
import { EditEventForm } from "../../components/events/EditEventForm"
import { EventOverview } from "../../components/events/details/EventOverview"
import { ROUTES } from "../../constants/appConstants"
import { useEvent } from "../../hooks/events/useEvent"

export function EventDetailsPage() {
  const { eventId } = useParams()
  const eventQuery = useEvent(eventId)
  const [isEditing, setIsEditing] = useState(false)
  const event = eventQuery.data?.data?.event

  if (eventQuery.isLoading) {
    return (
      <div className="flex flex-col gap-5">
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-72 rounded-xl" />
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-56 rounded-xl" />
          <Skeleton className="h-56 rounded-xl" />
        </div>
      </div>
    )
  }

  if (eventQuery.isError || !event) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Event details are unavailable</AlertTitle>
        <AlertDescription className="flex flex-col gap-3">
          <span>
            {eventQuery.error?.message ||
              "This event may have been removed or is unavailable to your organization."}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            render={<Link to={ROUTES.DASHBOARD_EVENTS} />}
            nativeButton={false}
          >
            Back to events
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  if (isEditing) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 pb-8">
        <header>
          <p className="text-sm font-medium text-chart-2">Event management</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Edit event
          </h1>
          <p className="text-sm text-muted-foreground">{event.name}</p>
        </header>
        <EditEventForm
          event={event}
          eventId={eventId}
          onCancel={() => setIsEditing(false)}
          onSaved={() => setIsEditing(false)}
        />
      </div>
    )
  }

  return (
    <EventOverview
      event={event}
      eventId={eventId}
      onEdit={() => setIsEditing(true)}
    />
  )
}
