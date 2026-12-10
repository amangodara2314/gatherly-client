const DEFAULT_THEME = {
  primaryColor: "#4f46e5",
  backgroundColor: "#ffffff",
  textColor: "#111827",
  fontFamily: "Inter",
}

const ALLOWED_FONTS = new Set([
  "Inter",
  "Poppins",
  "Playfair Display",
  "Roboto Slab",
])

function isColor(value) {
  if (typeof value !== "string") return false
  if (typeof CSS !== "undefined" && CSS.supports("color", value)) return true
  return /^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(value)
}

function contrastingText(color) {
  const hex = color.slice(1)
  const expanded =
    hex.length === 3
      ? hex
          .split("")
          .map((value) => `${value}${value}`)
          .join("")
      : hex
  const channels = expanded.match(/.{2}/g)?.map((value) => parseInt(value, 16))
  if (!channels || channels.length !== 3 || channels.some(Number.isNaN)) {
    return "#ffffff"
  }
  const [red, green, blue] = channels.map((channel) => {
    const value = channel / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue
  return luminance > 0.179 ? "#111827" : "#ffffff"
}

export function getPublicThemeStyle(theme = {}) {
  const primaryColor = isColor(theme.primaryColor)
    ? theme.primaryColor
    : DEFAULT_THEME.primaryColor
  const backgroundColor = isColor(theme.backgroundColor)
    ? theme.backgroundColor
    : DEFAULT_THEME.backgroundColor
  const textColor = isColor(theme.textColor)
    ? theme.textColor
    : DEFAULT_THEME.textColor
  const fontFamily = ALLOWED_FONTS.has(theme.fontFamily)
    ? theme.fontFamily
    : DEFAULT_THEME.fontFamily

  return {
    "--event-primary": primaryColor,
    "--event-primary-foreground": contrastingText(primaryColor),
    "--event-background": backgroundColor,
    "--event-text": textColor,
    backgroundColor: "var(--event-background)",
    color: "var(--event-text)",
    fontFamily: `"${fontFamily}", ui-sans-serif, system-ui, sans-serif`,
  }
}

export function formatEventDate(value, options = {}) {
  if (!value) return ""
  const dateOnly =
    typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
  const date = dateOnly ? new Date(`${value}T00:00:00.000Z`) : new Date(value)
  if (Number.isNaN(date.getTime())) return ""

  return new Intl.DateTimeFormat("en", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    ...options,
  }).format(date)
}

export function formatRegistrationTime(value) {
  if (!value) return ""
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date)
}

export function canRegisterForEvent(event) {
  const categories = Array.isArray(event?.ticketCategories)
    ? event.ticketCategories
    : []
  return (
    event?.registration?.open === true &&
    categories.some(
      (category) =>
        !category.soldOut && (Number(category.remaining) || 0) > 0,
    )
  )
}

export function isHttpUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

export function getOrganizationInitials(value) {
  return String(value || "Gatherly")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase()
}
