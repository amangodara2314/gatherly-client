import { API_ENDPOINTS } from "../constants/apiEndpoints";
import httpClient from "../config/axios";

export const registrationService = {
  async getEventRegistrations(eventId, filters = {}, { signal } = {}) {
    const params = Object.fromEntries(
      Object.entries(filters).filter(
        ([, value]) => value !== undefined && value !== null && value !== "",
      ),
    );
    const response = await httpClient.get(
      API_ENDPOINTS.REGISTRATIONS.BY_EVENT(eventId),
      { params, signal },
    );
    return response?.data ?? response;
  },

  async registerForEvent({ eventId, payload }) {
    const response = await httpClient.post(
      API_ENDPOINTS.REGISTRATIONS.REGISTER_FOR_EVENT(eventId),
      payload,
    );
    return response?.data ?? response;
  },

  async registerGuest({ slug, payload }) {
    const response = await httpClient.post(
      API_ENDPOINTS.REGISTRATIONS.GUEST_REGISTER(slug),
      payload,
      { skipAuth: true, withCredentials: false },
    );
    return response?.data ?? response;
  },

  async getGuestConfirmation(registrationId) {
    const response = await httpClient.get(
      API_ENDPOINTS.REGISTRATIONS.PUBLIC_CONFIRMATION(registrationId),
      { skipAuth: true, withCredentials: false },
    );
    return response?.data ?? response;
  },

  async exportRegistrations(eventId) {
    const response = await httpClient.get(
      API_ENDPOINTS.REGISTRATIONS.EXPORT_BY_EVENT(eventId),
    );
    return response?.data ?? response;
  },
};
