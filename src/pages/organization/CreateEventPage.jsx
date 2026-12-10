import { ArrowLeft, CalendarDays } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { Badge } from "../../components/ui/badge"
import { Button } from "../../components/ui/button"
import { EventForm } from "../../components/events/EventForm"
import { ROUTES } from "../../constants/appConstants"
import { useAuth } from "../../hooks/auth/useAuth"
import { useCreateEvent } from "../../hooks/events/useCreateEvent"

export function CreateEventPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const createEvent = useCreateEvent()

  async function submitEvent(payload) {
    await createEvent.mutateAsync(payload)
    navigate(ROUTES.DASHBOARD_EVENTS)
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 pb-10">
      <div className="flex flex-col gap-3">
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2 w-fit text-muted-foreground"
          render={<Link to={ROUTES.DASHBOARD_EVENTS} />}
          nativeButton={false}
        >
          <ArrowLeft data-icon="inline-start" />
          Back to events
        </Button>
        <div className="flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <CalendarDays className="size-5" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Create an event
              </h1>
              <Badge variant="secondary">Draft</Badge>
            </div>
            <p className="max-w-2xl text-sm text-muted-foreground">
              Add the essentials now. You can refine the event page after
              saving.
            </p>
          </div>
        </div>
      </div>

      <EventForm
        user={user}
        isPending={createEvent.isPending}
        onSubmit={submitEvent}
      />
    </div>
  )
}
