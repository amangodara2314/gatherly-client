import { useState } from "react"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Globe2,
  Info,
  MapPin,
  Plus,
  Save,
} from "lucide-react"
import { Link } from "react-router-dom"
import { Alert, AlertDescription, AlertTitle } from "../ui/alert"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { Spinner } from "../ui/spinner"
import { ROUTES } from "../../constants/appConstants"
import {
  eventFormSchema,
  getEventFormDefaults,
  getEventPayload,
} from "./eventFormSchema"
import { EventBasicsSection } from "./EventBasicsSection"
import { EventImagesSection } from "./EventImagesSection"
import { EventPeopleSection } from "./EventPeopleSection"
import { EventScheduleSection } from "./EventScheduleSection"

const API_FIELD_NAMES = {
  "body.name": "name",
  "body.description": "description",
  "body.category": "category",
  "body.date": "date",
  "body.startTime": "startTime",
  "body.endTime": "endTime",
  "body.mode": "mode",
  "body.venue": "venue",
  "body.meetingLink": "meetingLink",
  "body.organizer.name": "organizerName",
  "body.organizer.email": "organizerEmail",
  "body.contact.email": "contactEmail",
  "body.contact.phone": "contactPhone",
}

function getValidationDetails(error) {
  const details = error?.details?.details
  return Array.isArray(details) ? details : []
}

export function EventForm({
  event,
  user,
  isPending,
  onSubmit,
  onCancel,
}) {
  const isEditing = Boolean(event)
  const [submissionError, setSubmissionError] = useState(null)
  const [hasValidationError, setHasValidationError] = useState(false)
  const form = useForm({
    resolver: zodResolver(eventFormSchema),
    defaultValues: getEventFormDefaults(event, user),
    mode: "onBlur",
    reValidateMode: "onChange",
  })

  async function submitForm(values) {
    setSubmissionError(null)
    setHasValidationError(false)
    try {
      await onSubmit(getEventPayload(values, { isUpdate: isEditing }))
    } catch (error) {
      const details = getValidationDetails(error)
      details.forEach((detail) => {
        const fieldName = API_FIELD_NAMES[detail.path]
        if (fieldName && detail.message) {
          form.setError(fieldName, {
            type: "server",
            message: detail.message,
          })
        }
      })
      setSubmissionError({
        message:
          error?.message ||
          `The event could not be ${isEditing ? "updated" : "created"}.`,
        details,
      })
    }
  }

  function handleInvalidSubmit(errors) {
    setHasValidationError(true)
    const firstInvalidField = Object.keys(errors)[0]
    if (firstInvalidField) form.setFocus(firstInvalidField)
  }

  const mode = form.watch("mode")
  const ModeIcon = mode === "online" ? Globe2 : MapPin

  return (
    <FormProvider {...form}>
      <form
        id="event-form"
        className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]"
        noValidate
        onSubmit={form.handleSubmit(submitForm, handleInvalidSubmit)}
      >
        <div className="flex min-w-0 flex-col gap-5">
          {hasValidationError && (
            <Alert variant="destructive">
              <AlertTitle>Review the highlighted fields</AlertTitle>
              <AlertDescription>
                Correct the indicated values before saving the event.
              </AlertDescription>
            </Alert>
          )}
          {submissionError && (
            <Alert variant="destructive">
              <AlertTitle>
                {isEditing
                  ? "Changes could not be saved"
                  : "Event could not be created"}
              </AlertTitle>
              <AlertDescription className="flex flex-col gap-2">
                <span>{submissionError.message}</span>
                {submissionError.details.length > 0 && (
                  <ul className="list-disc pl-5">
                    {submissionError.details.map((detail, index) => (
                      <li key={`${detail.path || "error"}-${index}`}>
                        {detail.path ? `${detail.path}: ` : ""}
                        {detail.message}
                      </li>
                    ))}
                  </ul>
                )}
              </AlertDescription>
            </Alert>
          )}

          <EventBasicsSection />
          <EventScheduleSection />
          <EventPeopleSection />
          <EventImagesSection event={event} />
        </div>

        <aside className="flex flex-col gap-4 xl:sticky xl:top-6">
          <Card className="border-primary/20 bg-primary/[0.03]">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Info className="size-4 text-primary" />
                <CardTitle>
                  {isEditing ? "Update event" : "Draft workflow"}
                </CardTitle>
              </div>
              <CardDescription>
                {isEditing
                  ? "Review your changes before saving."
                  : "Your event is saved as a draft first."}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-start gap-3 rounded-lg border border-border/70 bg-background/80 p-3">
                <ModeIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {mode === "offline"
                    ? "In-person events need a venue before you can save."
                    : "Online events need an attendee meeting link before you can save."}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Required fields are marked with *. Check the details before
                {isEditing ? " saving your changes." : " creating your draft."}
              </p>
            </CardContent>
            <CardFooter className="flex flex-col gap-2 border-t border-border/70 pt-5">
              <Button
                type="submit"
                form="event-form"
                className="w-full"
                size="lg"
                disabled={isPending}
              >
                {isPending ? (
                  <Spinner data-icon="inline-start" />
                ) : isEditing ? (
                  <Save data-icon="inline-start" />
                ) : (
                  <Plus data-icon="inline-start" />
                )}
                {isPending
                  ? isEditing
                    ? "Saving changes..."
                    : "Creating draft..."
                  : isEditing
                    ? "Save changes"
                    : "Create draft"}
              </Button>
              {onCancel ? (
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full"
                  onClick={onCancel}
                >
                  Cancel
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full"
                  render={<Link to={ROUTES.DASHBOARD_EVENTS} />}
                  nativeButton={false}
                >
                  Cancel
                </Button>
              )}
            </CardFooter>
          </Card>
          {isEditing && event?.status && (
            <div className="flex justify-end">
              <Badge variant="secondary">{event.status}</Badge>
            </div>
          )}
        </aside>
      </form>
    </FormProvider>
  )
}
