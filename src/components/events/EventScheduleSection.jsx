import { Clock3 } from "lucide-react"
import { useFormContext, useWatch } from "react-hook-form"
import { FieldGroup } from "../ui/field"
import {
  EventInputField,
  EventSelectField,
} from "./EventFormFields"
import { EventFormSection } from "./EventFormSection"

export function EventScheduleSection() {
  const { control } = useFormContext()
  const mode = useWatch({ control, name: "mode" })

  return (
    <EventFormSection
      icon={Clock3}
      title="Date, time, and location"
      description="Choose when it happens and how attendees will join."
    >
      <FieldGroup className="grid gap-5 md:grid-cols-2">
        <EventInputField
          name="date"
          id="event-date"
          label="Date *"
          type="date"
          description="Select the calendar date for your event."
        />
        <EventSelectField
          name="mode"
          id="event-mode"
          label="Event format *"
          placeholder="Choose a format"
          description="This determines the required location information below."
          options={[
            { value: "offline", label: "In person" },
            { value: "online", label: "Online" },
          ]}
        />
        <EventInputField
          name="startTime"
          id="event-start-time"
          label="Start time *"
          type="time"
          description="Set the start time using the event's local time."
        />
        <EventInputField
          name="endTime"
          id="event-end-time"
          label="End time *"
          type="time"
          description="Set when the scheduled event is expected to finish."
        />
        {mode === "offline" ? (
          <EventInputField
            name="venue"
            id="event-venue"
            label="Venue *"
            placeholder="Building, street address, city"
            maxLength={250}
            className="md:col-span-2"
            description="Add the venue attendees should travel to. Required for in-person events."
          />
        ) : (
          <EventInputField
            name="meetingLink"
            id="event-meeting-link"
            label="Meeting link *"
            type="text"
            inputMode="url"
            placeholder="https://meet.example.com/your-event"
            className="md:col-span-2"
            description="Paste the attendee join URL. Use a valid HTTP or HTTPS meeting link."
          />
        )}
      </FieldGroup>
    </EventFormSection>
  )
}
