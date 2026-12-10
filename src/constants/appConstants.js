export const BRAND = {
  name: "Gatherly",
  domain: "gatherly.app",
  tagline: "Free event management, custom pages, and registration for organizations.",
  copyrightYear: 2026,
}

export const USER_ROLES = {
  ORG: "org",
  ADMIN: "admin",
}

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  SIGNUP: "/signup",
  DASHBOARD: "/dashboard",
  DASHBOARD_EVENTS: "/dashboard/events",
  DASHBOARD_CREATE_EVENT: "/dashboard/events/new",
  PUBLIC_EVENT: (slug) => `/event/${encodeURIComponent(slug)}`,
  REGISTRATION_CONFIRMATION: (registrationId) =>
    `/registration/confirmation/${encodeURIComponent(registrationId)}`,
  EVENT_TICKETS: (eventId) =>
    `/dashboard/events/${eventId}/manage/tickets`,
  EVENT_REGISTRATION_FORM: (eventId) =>
    `/dashboard/events/${eventId}/manage/registration-form`,
  EVENT_REGISTRATION_SETTINGS: (eventId) =>
    `/dashboard/events/${eventId}/manage/registration-settings`,
  EVENT_REGISTRATIONS: (eventId) =>
    `/dashboard/events/${eventId}/manage/registrations`,
  EVENT_LANDING_PAGE: (eventId) =>
    `/dashboard/events/${eventId}/manage/landing-page`,
  ADMIN: "/admin",
}

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "For organizers", href: "#for-organizers" },
]

export const AUTH_VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_ORG_NAME_LENGTH: 120,
  MAX_DESCRIPTION_LENGTH: 1000,
  MAX_LOGO_SIZE_BYTES: 2 * 1024 * 1024,
}
