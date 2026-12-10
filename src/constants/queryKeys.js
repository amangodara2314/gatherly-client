export const QUERY_KEYS = {
  AUTH: {
    CURRENT_USER: ["auth", "current-user"],
  },
  DASHBOARD: ["dashboard"],
  EVENTS: {
    ALL: ["events"],
    LIST: (filters = {}) => ["events", "list", filters],
    DETAIL: (id) => ["events", "detail", id],
    PUBLIC: (slug) => ["events", "public", slug],
  },
  LANDING_PAGE: {
    DETAIL: (eventId) => ["landing-page", eventId],
  },
  REGISTRATIONS: {
    ALL: ["registrations"],
    BY_EVENT: (eventId, filters = {}) => [
      "registrations",
      "event",
      eventId,
      filters,
    ],
    DETAIL: (id) => ["registrations", "detail", id],
    PUBLIC_CONFIRMATION: (registrationId) => [
      "registrations",
      "public-confirmation",
      registrationId,
    ],
  },
}
