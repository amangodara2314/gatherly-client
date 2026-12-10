import { API_ENDPOINTS } from "../constants/apiEndpoints"
import httpClient from "../config/axios"

export const registrationFormService = {
  async updateFields({ eventId, fields }) {
    const response = await httpClient.put(
      API_ENDPOINTS.EVENTS.REGISTRATION_FORM(eventId),
      { fields },
    )
    return response?.data ?? response
  },
}
