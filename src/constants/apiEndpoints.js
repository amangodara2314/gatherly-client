export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    ROTATE_TOKENS: "/api/auth/rotate-tokens",
    CURRENT_USER: "/api/auth/me",
    LOGOUT: "/api/auth/logout",
  },
  DASHBOARD: {
    GET: "/api/dashboard",
  },
  EVENTS: {
    LIST: "/api/event",
    CREATE: "/api/event",
    DETAIL: (id) => `/api/event/${id}`,
    UPDATE: (id) => `/api/event/${id}`,
    PUBLIC_DETAIL: (slug) => `/api/public/event/${encodeURIComponent(slug)}`,
    PUBLISH: (id) => `/api/event/${id}/publish`,
    UNPUBLISH: (id) => `/api/event/${id}/unpublish`,
    CLOSE_REGISTRATIONS: (id) => `/api/event/${id}/close-registrations`,
    REOPEN_REGISTRATIONS: (id) => `/api/event/${id}/reopen-registrations`,
    TICKET_CATEGORIES: (eventId) => `/api/event/${eventId}/ticket-categories`,
    TICKET_CATEGORY: (eventId, categoryId) =>
      `/api/event/${eventId}/ticket-categories/${categoryId}`,
    REGISTRATION_SETTINGS: (eventId) =>
      `/api/event/${eventId}/registration-settings`,
    REGISTRATION_FORM: (eventId) => `/api/event/${eventId}/form-fields`,
  },
  REGISTRATIONS: {
    BY_EVENT: (eventId) => `/api/event/${eventId}/registrations`,
    REGISTER_FOR_EVENT: (eventId) => `/api/event/${eventId}/registrations`,
    EXPORT_BY_EVENT: (eventId) => `/api/event/${eventId}/registrations/export`,
    GUEST_REGISTER: (slug) =>
      `/api/event/registration/events/${encodeURIComponent(slug)}/register`,
    PUBLIC_CONFIRMATION: (registrationId) =>
      `/api/event/registration/registrations/${encodeURIComponent(registrationId)}`,
  },
};
