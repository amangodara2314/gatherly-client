import { API_ENDPOINTS } from "../constants/apiEndpoints"
import httpClient from "../config/axios"

export const ticketService = {
  async createCategory({ eventId, payload }) {
    const response = await httpClient.post(
      API_ENDPOINTS.EVENTS.TICKET_CATEGORIES(eventId),
      payload,
    )
    return response?.data ?? response
  },

  async updateCategory({ eventId, categoryId, payload }) {
    const response = await httpClient.patch(
      API_ENDPOINTS.EVENTS.TICKET_CATEGORY(eventId, categoryId),
      payload,
    )
    return response?.data ?? response
  },

  async deleteCategory({ eventId, categoryId }) {
    const response = await httpClient.delete(
      API_ENDPOINTS.EVENTS.TICKET_CATEGORY(eventId, categoryId),
    )
    return response?.data ?? response
  },

  async updateRegistrationSettings({ eventId, payload }) {
    const response = await httpClient.patch(
      API_ENDPOINTS.EVENTS.REGISTRATION_SETTINGS(eventId),
      payload,
    )
    return response?.data ?? response
  },
}
