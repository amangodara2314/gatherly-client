import { API_ENDPOINTS } from "../constants/apiEndpoints";
import httpClient from "../config/axios";

export const dashboardService = {
  async getDashboard() {
    const response = await httpClient.get(API_ENDPOINTS.DASHBOARD.GET);
    return response?.data ?? response;
  },
};
