import { API_ENDPOINTS } from "../constants/apiEndpoints";
import httpClient from "../config/axios";
import { toFormData } from "../lib/formData";

const EVENT_IMAGE_FIELDS = ["banner", "logo"];
const ALLOWED_EVENT_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const MAX_EVENT_IMAGE_SIZE_BYTES = 2 * 1024 * 1024;

function getImage(payload, field) {
  return payload instanceof FormData ? payload.get(field) : payload?.[field];
}

function validateEventImages(payload) {
  for (const field of EVENT_IMAGE_FIELDS) {
    const image = getImage(payload, field);
    if (image === null || image === undefined || image === "") continue;
    if (
      typeof Blob === "undefined" ||
      !(image instanceof Blob) ||
      !ALLOWED_EVENT_IMAGE_TYPES.has(image.type)
    ) {
      throw new Error(`${field} must be a JPEG, PNG, or WebP image.`);
    }
    if (image.size > MAX_EVENT_IMAGE_SIZE_BYTES) {
      throw new Error(`${field} must be 2 MB or smaller.`);
    }
  }
}

function hasEventImage(payload) {
  return EVENT_IMAGE_FIELDS.some((field) => {
    const image = getImage(payload, field);
    return typeof Blob !== "undefined" && image instanceof Blob;
  });
}

function getEventRequestBody(payload) {
  validateEventImages(payload);
  return hasEventImage(payload) ? toFormData(payload) : payload;
}

export const eventService = {
  async getEvents(params = {}) {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        search.set(key, String(value));
      }
    });
    const query = search.toString();
    const url = query
      ? `${API_ENDPOINTS.EVENTS.LIST}?${query}`
      : API_ENDPOINTS.EVENTS.LIST;

    const response = await httpClient.get(url);
    return response?.data ?? response;
  },

  async getEventById(id) {
    const response = await httpClient.get(API_ENDPOINTS.EVENTS.DETAIL(id));
    return response?.data ?? response;
  },

  async getPublicEvent(slug) {
    const response = await httpClient.get(
      API_ENDPOINTS.EVENTS.PUBLIC_DETAIL(slug),
      { skipAuth: true, withCredentials: false },
    );
    return response?.data ?? response;
  },

  async transitionEvent({ id, action }) {
    const endpoints = {
      publish: API_ENDPOINTS.EVENTS.PUBLISH(id),
      unpublish: API_ENDPOINTS.EVENTS.UNPUBLISH(id),
      close: API_ENDPOINTS.EVENTS.CLOSE_REGISTRATIONS(id),
      reopen: API_ENDPOINTS.EVENTS.REOPEN_REGISTRATIONS(id),
    };
    const endpoint = endpoints[action];
    if (!endpoint) throw new Error("Unsupported event publishing action.");

    const response = await httpClient.post(endpoint);
    return response?.data ?? response;
  },

  async createEvent(payload) {
    const response = await httpClient.post(
      API_ENDPOINTS.EVENTS.CREATE,
      getEventRequestBody(payload),
    );
    return response?.data ?? response;
  },

  async updateEvent({ id, payload }) {
    const response = await httpClient.put(
      API_ENDPOINTS.EVENTS.UPDATE(id),
      getEventRequestBody(payload),
    );
    return response?.data ?? response;
  },
};
