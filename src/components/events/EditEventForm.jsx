import { EventForm } from "./EventForm"
import { useUpdateEvent } from "../../hooks/events/useUpdateEvent"

export function EditEventForm({ event, eventId, onCancel, onSaved }) {
  const updateEvent = useUpdateEvent()

  async function submitEvent(payload) {
    await updateEvent.mutateAsync({ id: eventId, payload })
    onSaved()
  }

  return (
    <EventForm
      key={eventId}
      event={event}
      isPending={updateEvent.isPending}
      onSubmit={submitEvent}
      onCancel={onCancel}
    />
  )
}
