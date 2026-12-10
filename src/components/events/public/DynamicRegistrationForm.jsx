import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card"
import { Badge } from "../../ui/badge"
import { Button } from "../../ui/button"
import { Spinner } from "../../ui/spinner"
import { RegistrationField } from "./RegistrationField"

export function DynamicRegistrationForm({
  fields,
  categoryName,
  values,
  fieldErrors,
  isPending,
  canSubmit,
  onChange,
  onBlur,
  onSubmit,
}) {
  return (
    <Card
      id="registration-form"
      className="mt-6 gap-0 rounded-2xl border py-0 shadow-sm ring-0"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
        backgroundColor:
          "color-mix(in srgb, var(--event-background) 98%, var(--event-primary))",
        color: "var(--event-text)",
      }}
    >
      <CardHeader className="gap-2 border-b px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p
            className="text-xs font-semibold uppercase tracking-[0.14em]"
            style={{ color: "var(--event-primary)" }}
          >
            Registration
          </p>
          <Badge
            variant="outline"
            className="max-w-full truncate rounded-full"
            style={{
              borderColor:
                "color-mix(in srgb, var(--event-primary) 22%, transparent)",
              color: "var(--event-primary)",
            }}
          >
            {categoryName}
          </Badge>
        </div>
        <CardTitle className="text-lg tracking-tight">
          Complete your details
        </CardTitle>
        <CardDescription
          style={{
            color: "color-mix(in srgb, var(--event-text) 68%, transparent)",
          }}
        >
          Your information is shared with the event organizer to manage your
          registration.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-5 py-5 sm:px-6">
        {fields.length ? (
          <form className="flex flex-col gap-5" noValidate onSubmit={onSubmit}>
            {fields.map((field) => {
              const isIdentityField =
                field.mapsTo === "name" || field.mapsTo === "email"
              const configuredField = {
                ...field,
                isRequired: Boolean(field.isRequired || isIdentityField),
              }

              return (
                <RegistrationField
                  key={field.key}
                  field={configuredField}
                  value={values[field.key] ?? (field.type === "checkbox" ? [] : "")}
                  error={fieldErrors[field.key]}
                  onChange={(value) => onChange(field, value)}
                  onBlur={() => onBlur(field.key)}
                />
              )
            })}
            <div className="border-t pt-5">
              <Button
                type="submit"
                size="lg"
                className="h-11 w-full"
                style={{
                  backgroundColor: "var(--event-primary)",
                  color: "var(--event-primary-foreground)",
                }}
                disabled={!canSubmit || isPending}
              >
                {isPending && <Spinner data-icon="inline-start" />}
                {isPending
                  ? "Submitting registration..."
                  : "Complete registration"}
              </Button>
            </div>
          </form>
        ) : (
          <p className="text-sm opacity-70">
            Registration fields have not been configured for this event.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
