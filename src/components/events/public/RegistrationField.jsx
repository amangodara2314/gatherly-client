import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "../../ui/field"
import { Checkbox } from "../../ui/checkbox"
import { Input } from "../../ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select"
import { Textarea } from "../../ui/textarea"

function RequiredLabel({ children, required, htmlFor }) {
  return (
    <FieldLabel htmlFor={htmlFor}>
      {children}
      {required && (
        <>
          <span aria-hidden="true" className="text-destructive">*</span>
          <span className="sr-only"> (required)</span>
        </>
      )}
    </FieldLabel>
  )
}

export function RegistrationField({
  field,
  value,
  error,
  onChange,
  onBlur,
}) {
  const id = `registration-field-${field.key}`
  const errorId = `${id}-error`
  const isInvalid = Boolean(error)
  const required = Boolean(field.isRequired)

  if (field.type === "radio") {
    return (
      <FieldSet
        data-invalid={isInvalid || undefined}
        aria-describedby={error ? errorId : undefined}
      >
        <FieldLegend variant="label">
          {field.label}
          {required && (
            <>
              {" "}
              <span aria-hidden="true" className="text-destructive">*</span>
              <span className="sr-only"> (required)</span>
            </>
          )}
        </FieldLegend>
        <FieldDescription>Select one option.</FieldDescription>
        <div className="flex flex-col gap-2">
          {(field.options || []).map((option, optionIndex) => (
            <label
              key={`${field.key}-${option}`}
              className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition-colors"
              style={{
                borderColor:
                  value === option
                    ? "var(--event-primary)"
                    : "color-mix(in srgb, var(--event-text) 14%, transparent)",
              }}
            >
              <input
                type="radio"
                name={field.key}
                value={option}
                checked={value === option}
                onChange={() => onChange(option)}
                onBlur={onBlur}
                required={required && optionIndex === 0}
                aria-invalid={isInvalid}
                aria-describedby={error ? errorId : undefined}
                className="size-4 accent-[color:var(--event-primary)]"
              />
              {option}
            </label>
          ))}
        </div>
        {error && <FieldError id={errorId}>{error}</FieldError>}
      </FieldSet>
    )
  }

  if (field.type === "checkbox") {
    const checkedValues = Array.isArray(value) ? value : []

    return (
      <FieldSet
        data-invalid={isInvalid || undefined}
        aria-describedby={error ? errorId : undefined}
      >
        <FieldLegend variant="label">
          {field.label}
          {required && (
            <>
              {" "}
              <span aria-hidden="true" className="text-destructive">*</span>
              <span className="sr-only"> (required)</span>
            </>
          )}
        </FieldLegend>
        <FieldDescription>Select all options that apply.</FieldDescription>
        <FieldGroup>
          {(field.options || []).map((option, optionIndex) => {
            const optionId = `${id}-option-${optionIndex}`

            return (
              <Field
                key={`${field.key}-${option}`}
                orientation="horizontal"
                data-invalid={isInvalid || undefined}
                className="rounded-lg border p-3"
                style={{
                  borderColor:
                    "color-mix(in srgb, var(--event-text) 14%, transparent)",
                }}
              >
                <Checkbox
                  id={optionId}
                  checked={checkedValues.includes(option)}
                  aria-invalid={isInvalid}
                  aria-describedby={error ? errorId : undefined}
                  onCheckedChange={(checked) => {
                    onChange(
                      checked
                        ? [...checkedValues, option]
                        : checkedValues.filter((item) => item !== option),
                    )
                  }}
                  onBlur={onBlur}
                />
                <FieldLabel htmlFor={optionId}>{option}</FieldLabel>
              </Field>
            )
          })}
        </FieldGroup>
        {error && <FieldError id={errorId}>{error}</FieldError>}
      </FieldSet>
    )
  }

  if (field.type === "dropdown") {
    return (
      <Field data-invalid={isInvalid || undefined}>
        <RequiredLabel htmlFor={id} required={required}>
          {field.label}
        </RequiredLabel>
        <Select
          value={value || ""}
          onValueChange={onChange}
          onOpenChange={(open) => {
            if (!open) onBlur()
          }}
        >
          <SelectTrigger
            id={id}
            className="w-full"
            aria-invalid={isInvalid}
            aria-required={required}
            aria-describedby={error ? errorId : undefined}
          >
            <SelectValue placeholder={field.placeholder || "Choose an option"} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {(field.options || []).map((option) => (
                <SelectItem key={`${field.key}-${option}`} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        {error && <FieldError id={errorId}>{error}</FieldError>}
      </Field>
    )
  }

  const commonProps = {
    id,
    value: value ?? "",
    placeholder: field.placeholder || undefined,
    required,
    "aria-required": required,
    "aria-invalid": isInvalid,
    "aria-describedby": error ? errorId : undefined,
    minLength: ["text", "textarea"].includes(field.type)
      ? field.min ?? undefined
      : undefined,
    maxLength: ["text", "textarea"].includes(field.type)
      ? Math.min(field.max ?? (field.type === "text" ? 500 : 5000), field.type === "text" ? 500 : 5000)
      : undefined,
    min: field.type === "number" ? field.min ?? undefined : undefined,
    max: field.type === "number" ? field.max ?? undefined : undefined,
    onChange: (event) => onChange(event.target.value),
    onBlur,
  }

  const inputType =
    field.type === "email"
      ? "email"
      : field.type === "phone"
        ? "tel"
        : field.type === "number"
          ? "number"
          : field.type === "date"
            ? "date"
            : "text"
  const control =
    field.type === "textarea" ? (
      <Textarea {...commonProps} />
    ) : (
      <Input
        {...commonProps}
        type={inputType}
        step={inputType === "number" ? "any" : undefined}
      />
    )

  return (
    <Field data-invalid={isInvalid || undefined}>
      <RequiredLabel htmlFor={id} required={required}>
        {field.label}
      </RequiredLabel>
      {control}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  )
}
