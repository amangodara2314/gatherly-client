import { useEffect, useState } from "react"
import { CalendarClock, Save, UsersRound } from "lucide-react"
import { toast } from "sonner"
import { useOutletContext } from "react-router-dom"
import { Alert, AlertDescription, AlertTitle } from "../../components/ui/alert"
import { Button } from "../../components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "../../components/ui/field"
import { Input } from "../../components/ui/input"
import { Spinner } from "../../components/ui/spinner"
import { useUpdateRegistrationSettings } from "../../hooks/tickets/useTicketMutations"

function toLocalDateTime(value) {
  if (!value) return ""
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 16)
}

function toIsoDateTime(value) {
  return value ? new Date(value).toISOString() : null
}

export function RegistrationSettingsPage() {
  const { event, eventId } = useOutletContext()
  const mutation = useUpdateRegistrationSettings(eventId)
  const [values, setValues] = useState({
    registrationStart: toLocalDateTime(event.registrationStart),
    registrationEnd: toLocalDateTime(event.registrationEnd),
    maxRegistrations: event.maxRegistrations ?? "",
  })
  const [validationError, setValidationError] = useState("")

  useEffect(() => {
    setValues({
      registrationStart: toLocalDateTime(event.registrationStart),
      registrationEnd: toLocalDateTime(event.registrationEnd),
      maxRegistrations: event.maxRegistrations ?? "",
    })
  }, [
    event.registrationEnd,
    event.registrationStart,
    event.maxRegistrations,
  ])

  function updateValue(key, value) {
    setValidationError("")
    setValues((current) => ({ ...current, [key]: value }))
  }

  async function submit(eventObject) {
    eventObject.preventDefault()
    setValidationError("")

    const start = values.registrationStart
      ? new Date(values.registrationStart)
      : null
    const end = values.registrationEnd ? new Date(values.registrationEnd) : null
    const limit =
      values.maxRegistrations === "" ? null : Number(values.maxRegistrations)

    if (start && Number.isNaN(start.getTime())) {
      setValidationError("Enter a valid registration start date and time.")
      return
    }
    if (end && Number.isNaN(end.getTime())) {
      setValidationError("Enter a valid registration end date and time.")
      return
    }
    if (start && end && end <= start) {
      setValidationError("Registration must end after it starts.")
      return
    }
    if (
      limit !== null &&
      (!Number.isInteger(limit) || limit < 1 || limit > 1000000)
    ) {
      setValidationError(
        "Maximum registrations must be a whole number between 1 and 1,000,000.",
      )
      return
    }
    if (limit !== null && limit < (Number(event.registeredCount) || 0)) {
      setValidationError(
        `${event.registeredCount} people have already registered. The limit cannot be lower.`,
      )
      return
    }

    try {
      await mutation.mutateAsync({
        registrationStart: toIsoDateTime(values.registrationStart),
        registrationEnd: toIsoDateTime(values.registrationEnd),
        maxRegistrations: limit,
      })
      toast.success("Registration settings updated.")
    } catch (error) {
      setValidationError(error.message || "Settings could not be saved.")
    }
  }

  const isDisabled = event.status === "cancelled" || mutation.isPending

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
      <Card>
        <CardHeader>
          <CardTitle>Registration settings</CardTitle>
          <CardDescription>
            Control when attendees can register and set an overall event
            capacity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {event.status === "cancelled" && (
            <Alert variant="destructive" className="mb-5">
              <AlertTitle>Settings are read-only</AlertTitle>
              <AlertDescription>
                Registration settings cannot be changed for cancelled events.
              </AlertDescription>
            </Alert>
          )}
          {validationError && (
            <Alert variant="destructive" className="mb-5">
              <AlertTitle>Review registration settings</AlertTitle>
              <AlertDescription>{validationError}</AlertDescription>
            </Alert>
          )}
          <form
            id="registration-settings-form"
            className="flex flex-col gap-6"
            noValidate
            onSubmit={submit}
          >
            <FieldGroup className="grid gap-5 md:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="registration-start">
                  Registration opens
                </FieldLabel>
                <Input
                  id="registration-start"
                  type="datetime-local"
                  value={values.registrationStart}
                  onChange={(event) =>
                    updateValue("registrationStart", event.target.value)
                  }
                  disabled={isDisabled}
                />
                <FieldDescription>
                  Leave empty to allow registration to start at any time.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="registration-end">
                  Registration closes
                </FieldLabel>
                <Input
                  id="registration-end"
                  type="datetime-local"
                  value={values.registrationEnd}
                  onChange={(event) =>
                    updateValue("registrationEnd", event.target.value)
                  }
                  disabled={isDisabled}
                />
                <FieldDescription>
                  Leave empty to keep registration open until capacity is
                  reached.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="registration-limit">
                  Maximum registrations
                </FieldLabel>
                <Input
                  id="registration-limit"
                  type="number"
                  min="1"
                  max="1000000"
                  step="1"
                  placeholder="No overall limit"
                  value={values.maxRegistrations}
                  onChange={(event) =>
                    updateValue("maxRegistrations", event.target.value)
                  }
                  disabled={isDisabled}
                />
                <FieldDescription>
                  Optional event-wide cap. It cannot be lower than the number
                  already registered.
                </FieldDescription>
              </Field>
            </FieldGroup>
            <div className="flex justify-end border-t pt-4">
              <Button type="submit" disabled={isDisabled}>
                {mutation.isPending ? (
                  <Spinner data-icon="inline-start" />
                ) : (
                  <Save data-icon="inline-start" />
                )}
                {mutation.isPending ? "Saving..." : "Save settings"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-primary/20 bg-primary/[0.03]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CalendarClock className="size-4 text-primary" />
            Current capacity
          </CardTitle>
          <CardDescription>
            Event-wide registration count and limit.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <UsersRound className="size-4 text-muted-foreground" />
            <p className="text-sm">
              <span className="font-semibold tabular-nums">
                {event.registeredCount ?? 0}
              </span>{" "}
              registered
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            {event.maxRegistrations
              ? `${event.maxRegistrations} total registrations allowed`
              : "No event-wide registration limit"}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
