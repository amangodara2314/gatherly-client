import { Sparkles } from "lucide-react"
import { FieldGroup } from "../ui/field"
import {
  EventInputField,
  EventTextareaField,
} from "./EventFormFields"
import { EventFormSection } from "./EventFormSection"

export function EventBasicsSection() {
  return (
    <EventFormSection
      icon={Sparkles}
      title="Event basics"
      description="Give your event a clear name and help attendees understand what it is."
    >
      <FieldGroup className="grid gap-5 md:grid-cols-2">
        <EventInputField
          name="name"
          id="event-name"
          label="Event name *"
          placeholder="e.g. Community design meetup"
          minLength={3}
          maxLength={150}
          className="md:col-span-2"
          description="Use 3–150 characters. This appears as the main title on your event page."
        />
        <EventTextareaField
          name="description"
          id="event-description"
          label="Description"
          placeholder="What will attendees do, learn, or experience?"
          maxLength={2000}
          rows={4}
          className="md:col-span-2"
          description="Share the key details attendees need before registering. Keep it under 2,000 characters."
        />
        <EventInputField
          name="category"
          id="event-category"
          label="Category"
          placeholder="e.g. Community, Workshop, Networking"
          maxLength={60}
          className="md:col-span-2"
          description="A short label that helps attendees understand the kind of event. Maximum 60 characters."
        />
      </FieldGroup>
    </EventFormSection>
  )
}
