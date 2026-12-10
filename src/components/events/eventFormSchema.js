import { z } from "zod";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

export function getSelectedFile(value) {
  if (typeof FileList !== "undefined" && value instanceof FileList) {
    return value.item(0);
  }
  if (typeof File !== "undefined" && value instanceof File) {
    return value;
  }
  return null;
}

function isValidDate(value) {
  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

function validateImage(value, context, path) {
  const file = getSelectedFile(value);
  if (!file) return;

  if (!IMAGE_TYPES.has(file.type)) {
    context.addIssue({
      code: "custom",
      path: [path],
      message: "Choose a JPEG, PNG, or WebP image.",
    });
  } else if (file.size > MAX_IMAGE_SIZE) {
    context.addIssue({
      code: "custom",
      path: [path],
      message: "Image must be 2 MB or smaller.",
    });
  }
}

const optionalEmail = z
  .string()
  .trim()
  .refine((value) => !value || EMAIL_PATTERN.test(value), {
    message: "Enter a valid email address.",
  });

export const eventFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Event name must be at least 3 characters.")
      .max(150, "Event name must be 150 characters or fewer."),
    description: z
      .string()
      .trim()
      .max(2000, "Description must be 2,000 characters or fewer."),
    category: z
      .string()
      .trim()
      .max(60, "Category must be 60 characters or fewer."),
    date: z
      .string()
      .min(1, "Choose an event date.")
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date.")
      .refine(isValidDate, "Choose a valid date."),
    startTime: z
      .string()
      .min(1, "Choose a start time.")
      .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Enter a valid start time."),
    endTime: z
      .string()
      .min(1, "Choose an end time.")
      .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Enter a valid end time."),
    mode: z.enum(["online", "offline"], {
      error: "Choose an event format.",
    }),
    venue: z.string().trim().max(250, "Venue must be 250 characters or fewer."),
    meetingLink: z.string().trim(),
    organizerName: z.string().trim().min(1, "Organizer name is required."),
    organizerEmail: optionalEmail,
    contactEmail: z
      .string()
      .trim()
      .min(1, "Contact email is required.")
      .refine((value) => EMAIL_PATTERN.test(value), {
        message: "Enter a valid contact email address.",
      }),
    contactPhone: z.string().trim(),
    banner: z.any().optional(),
    logo: z.any().optional(),
    removeBanner: z.boolean(),
    removeLogo: z.boolean(),
  })
  .superRefine((values, context) => {
    if (values.mode === "offline" && !values.venue) {
      context.addIssue({
        code: "custom",
        path: ["venue"],
        message: "Enter the venue for this in-person event.",
      });
    }

    if (values.mode === "online") {
      if (!values.meetingLink) {
        context.addIssue({
          code: "custom",
          path: ["meetingLink"],
          message: "Enter a meeting link for this online event.",
        });
      } else {
        try {
          const url = new URL(values.meetingLink);
          if (url.protocol !== "http:" && url.protocol !== "https:") {
            throw new Error("Unsupported protocol");
          }
        } catch {
          context.addIssue({
            code: "custom",
            path: ["meetingLink"],
            message: "Enter a valid link starting with http:// or https://.",
          });
        }
      }
    }

    validateImage(values.banner, context, "banner");
    validateImage(values.logo, context, "logo");
  });

function dateInputValue(value) {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function timeInputValue(value) {
  return typeof value === "string" ? value.slice(0, 5) : "";
}

export function getEventFormDefaults(event, user) {
  return {
    name: event?.name || "",
    description: event?.description || "",
    category: event?.category || "",
    date: dateInputValue(event?.date),
    startTime: timeInputValue(event?.startTime),
    endTime: timeInputValue(event?.endTime),
    mode: event?.mode === "online" ? "online" : "offline",
    venue: event?.venue || "",
    meetingLink: event?.meetingLink || "",
    organizerName: event?.organizer?.name || user?.organization?.name || "",
    organizerEmail: event?.organizer?.email || user?.email || "",
    contactEmail: event?.contact?.email || user?.email || "",
    contactPhone: event?.contact?.phone || user?.organization?.phone || "",
    banner: null,
    logo: null,
    removeBanner: false,
    removeLogo: false,
  };
}

export function getEventPayload(values, { isUpdate = false } = {}) {
  const banner = getSelectedFile(values.banner);
  const logo = getSelectedFile(values.logo);
  const description = values.description.trim();
  const category = values.category.trim();

  return {
    name: values.name.trim(),
    ...(isUpdate || description ? { description } : {}),
    ...(isUpdate || category ? { category } : {}),
    date: values.date,
    startTime: values.startTime,
    endTime: values.endTime,
    mode: values.mode,
    ...(values.mode === "offline" ? { venue: values.venue.trim() } : {}),
    meetingLink: values.mode === "online" ? values.meetingLink.trim() : null,
    organizer: {
      name: values.organizerName.trim(),
      email: values.organizerEmail.trim() || null,
    },
    contact: {
      email: values.contactEmail.trim(),
      phone: values.contactPhone.trim() || null,
    },
    ...(banner ? { banner } : {}),
    ...(logo ? { logo } : {}),
    ...(isUpdate && values.removeBanner && !banner
      ? { removeBanner: true }
      : {}),
    ...(isUpdate && values.removeLogo && !logo ? { removeLogo: true } : {}),
  };
}
