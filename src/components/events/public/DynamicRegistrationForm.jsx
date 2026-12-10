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
    <div
      id="registration-form"
      className="mt-8 rounded-2xl border p-5 sm:p-7"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 14%, transparent)",
        backgroundColor:
          "color-mix(in srgb, var(--event-primary) 4%, var(--event-background))",
      }}
    >
      <div className="mb-6">
        <p
          className="text-xs font-semibold uppercase tracking-[0.16em]"
          style={{ color: "var(--event-primary)" }}
        >
          Registration details
        </p>
        <h3 className="mt-2 text-xl font-semibold">Your ticket</h3>
        <p className="mt-1 text-sm opacity-70">{categoryName}</p>
      </div>

      {fields.length ? (
        <form
          className="mt-6 flex flex-col gap-5"
          noValidate
          onSubmit={onSubmit}
        >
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
              className="w-full"
              disabled={!canSubmit || isPending}
            >
              {isPending && <Spinner data-icon="inline-start" />}
              {isPending ? "Submitting registration..." : "Complete registration"}
            </Button>
            <p className="mt-3 text-center text-xs opacity-65">
              Your details are shared with the event organizer to manage your
              registration.
            </p>
          </div>
        </form>
      ) : (
        <p className="mt-6 text-sm opacity-70">
          Registration fields have not been configured for this event.
        </p>
      )}
    </div>
  )
}
