import { Users } from "lucide-react"
import { FieldGroup } from "../ui/field"
import { EventInputField } from "./EventFormFields"
import { EventFormSection } from "./EventFormSection"

export function EventPeopleSection() {
  return (
    <EventFormSection
      icon={Users}
      title="Organizer and contact"
      description="Tell attendees who is hosting and where to send questions."
    >
      <FieldGroup className="grid gap-5 md:grid-cols-2">
        <EventInputField
          name="organizerName"
          id="organizer-name"
          label="Organizer name *"
          placeholder="Organization or host name"
          description="The host name shown on the event details page."
        />
        <EventInputField
          name="organizerEmail"
          id="organizer-email"
          label="Organizer email"
          type="email"
          placeholder="host@example.com"
          description="Optional email associated with the event organizer."
        />
        <EventInputField
          name="contactEmail"
          id="contact-email"
          label="Contact email *"
          type="email"
          placeholder="support@example.com"
          description="Attendees can use this address for event-related questions."
        />
        <EventInputField
          name="contactPhone"
          id="contact-phone"
          label="Contact phone"
          type="tel"
          placeholder="+1 555 123 4567"
          description="Optional phone number for time-sensitive attendee support."
        />
      </FieldGroup>
    </EventFormSection>
  )
}
