import { z } from "zod";

const TEXT_MAX_LENGTH = 500;
const TEXTAREA_MAX_LENGTH = 5000;
const SUPPORTED_FIELD_TYPES = new Set([
  "text",
  "textarea",
  "email",
  "phone",
  "number",
  "dropdown",
  "radio",
  "checkbox",
  "date",
]);
const REQUIRED_MAPPINGS = new Set(["email"]);

function isEmpty(value) {
  return (
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.trim() === "") ||
    (Array.isArray(value) && value.length === 0)
  );
}

function isRealDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

function schemaForField(field) {
  const options = Array.isArray(field.options) ? field.options : [];

  switch (field.type) {
    case "text":
    case "textarea": {
      const ceiling =
        field.type === "text" ? TEXT_MAX_LENGTH : TEXTAREA_MAX_LENGTH;
      const limit = Math.min(field.max ?? ceiling, ceiling);
      let schema = z.string().trim();
      if (field.min != null) {
        schema = schema.min(
          field.min,
          `Enter at least ${field.min} characters.`,
        );
      }
      return schema.max(limit, `Enter no more than ${limit} characters.`);
    }
    case "email":
      return z
        .email("Enter a valid email address.")
        .trim()
        .toLowerCase()
        .max(254, "Email address must be 254 characters or fewer.");
    case "phone":
      return z
        .string()
        .trim()
        .transform((value) => value.replace(/[\s()-]/g, ""))
        .pipe(z.string().regex(/^\+?\d{7,15}$/, "Enter a valid phone number."));
    case "number": {
      let schema = z.number({ error: "Enter a valid number." }).finite();
      if (field.min != null) {
        schema = schema.min(
          field.min,
          `Enter a number greater than or equal to ${field.min}.`,
        );
      }
      if (field.max != null) {
        schema = schema.max(
          field.max,
          `Enter a number less than or equal to ${field.max}.`,
        );
      }
      return schema;
    }
    case "dropdown":
    case "radio":
      return z
        .string()
        .refine(
          (value) => options.includes(value),
          "Choose one of the available options.",
        );
    case "checkbox":
      return z
        .array(z.string())
        .refine(
          (values) => values.every((value) => options.includes(value)),
          "Choose only from the available options.",
        )
        .transform((values) => [...new Set(values)]);
    case "date":
      return z
        .string()
        .refine(isRealDate, "Enter a valid date in YYYY-MM-DD format.");
    default:
      return z.never();
  }
}

export function getRegistrationConfigurationErrors(fields) {
  const availableFields = Array.isArray(fields) ? fields : [];
  console.log("availableFields", availableFields);
  const issues = [];
  const missingMappings = [...REQUIRED_MAPPINGS].filter(
    (mapping) => !availableFields.some((field) => field.key === mapping),
  );

  console.log("missingMappings", missingMappings);
  if (missingMappings.length) {
    issues.push(
      `The organizer must configure fields mapped to ${missingMappings.join(" and ")} before registrations can be accepted.`,
    );
  }
  if (availableFields.length > 50) {
    issues.push("This registration form has too many fields to submit.");
  }
  if (availableFields.some((field) => !SUPPORTED_FIELD_TYPES.has(field.type))) {
    issues.push(
      "This event contains a registration field type that is not supported.",
    );
  }

  return issues;
}

export function validateRegistrationAnswers(fields, values) {
  const answers = {};
  const errors = {};
  const availableFields = Array.isArray(fields) ? fields : [];
  const fieldValues = values || {};

  for (const field of availableFields) {
    const value = fieldValues[field.key];
    const isIdentityField = REQUIRED_MAPPINGS.has(field.mapsTo);

    if (isEmpty(value)) {
      if (field.isRequired || isIdentityField) {
        errors[field.key] = `${field.label} is required.`;
      } else if (field.type === "checkbox") {
        answers[field.key] = [];
      }
      continue;
    }

    const parsedValue =
      field.type === "number" && typeof value === "string"
        ? Number(value)
        : value;
    const result = schemaForField(field).safeParse(parsedValue);
    if (result.success) {
      answers[field.key] = result.data;
    } else {
      errors[field.key] =
        result.error.issues[0]?.message ||
        `Enter a valid ${field.label.toLowerCase()}.`;
    }
  }

  return { answers, errors };
}
