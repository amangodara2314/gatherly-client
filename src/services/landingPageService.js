import { API_ENDPOINTS } from "../constants/apiEndpoints";
import httpClient from "../config/axios";
import { validateImageFile } from "../lib/imageValidation";

export const landingPageService = {
  async getLandingPage(eventId) {
    const response = await httpClient.get(
      API_ENDPOINTS.EVENTS.LANDING_PAGE(eventId),
    );
    return response?.data ?? response;
  },

  async updateTheme({ eventId, payload }) {
    const response = await httpClient.patch(
      API_ENDPOINTS.EVENTS.LANDING_PAGE_THEME(eventId),
      payload,
    );
    return response?.data ?? response;
  },

  async replaceSections({ eventId, sections }) {
    const response = await httpClient.put(
      API_ENDPOINTS.EVENTS.LANDING_PAGE_SECTIONS(eventId),
      { sections },
    );
    return response?.data ?? response;
  },

  async updateSection({ eventId, sectionId, payload }) {
    const response = await httpClient.patch(
      API_ENDPOINTS.EVENTS.LANDING_PAGE_SECTION(eventId, sectionId),
      payload,
    );
    return response?.data ?? response;
  },

  async uploadImage({ eventId, file, onUploadProgress }) {
    validateImageFile(file, "Image");
    const formData = new FormData();
    formData.append("image", file);

    const response = await httpClient.post(
      API_ENDPOINTS.EVENTS.LANDING_PAGE_IMAGES(eventId),
      formData,
      { onUploadProgress },
    );
    return response?.data ?? response;
  },
};
