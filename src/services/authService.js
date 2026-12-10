import { API_ENDPOINTS } from "../constants/apiEndpoints";
import { AUTH_VALIDATION, USER_ROLES } from "../constants/appConstants";
import httpClient, { getAccessToken, setAccessToken } from "../config/axios";
import { decodeJwtPayload } from "../lib/jwt";
import { toFormData } from "../lib/formData";

export function sanitizeUser(rawUser) {
  if (!rawUser || typeof rawUser !== "object") return null;
  const safeUser = { ...rawUser };
  delete safeUser.passwordHash;
  delete safeUser.password;
  delete safeUser.__v;
  return safeUser;
}

async function getCurrentUser() {
  const response = await httpClient.get(API_ENDPOINTS.AUTH.CURRENT_USER);
  const payload = response?.data;
  const data = payload?.data;
  const rawUser = sanitizeUser(data?.user);
  const accessToken = getAccessToken();

  if (!rawUser || !accessToken) {
    throw new Error("Invalid current user response.");
  }

  return {
    accessToken,
    user: {
      ...rawUser,
      organization: data.organization ?? null,
    },
    message: payload?.message || "Current user retrieved successfully",
  };
}

export const authService = {
  async register({
    name,
    email,
    password,
    orgName,
    phone,
    logo = null,
    description = "",
  }) {
    if (
      logo &&
      (typeof Blob === "undefined" ||
        !(logo instanceof Blob) ||
        !logo.type.startsWith("image/"))
    ) {
      throw new Error("Logo must be an image file.");
    }

    if (logo && logo.size >= AUTH_VALIDATION.MAX_LOGO_SIZE_BYTES) {
      throw new Error("Logo must be smaller than 2 MB.");
    }

    const requestBody = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      orgName: orgName.trim(),
      phone: phone.trim(),
      ...(description.trim() ? { description: description.trim() } : {}),
      ...(logo ? { logo } : {}),
    };

    const response = await httpClient.post(
      API_ENDPOINTS.AUTH.REGISTER,
      toFormData(requestBody),
    );

    const safeResult = sanitizeUser(response?.data?.data?.result);

    return {
      message:
        response?.data?.message ||
        "Account successfully created. Please login to continue.",
      user: safeResult,
    };
  },

  async login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();

    const response = await httpClient.post(API_ENDPOINTS.AUTH.LOGIN, {
      email: normalizedEmail,
      password,
    });

    const payload = response?.data;
    const accessToken = payload?.data?.accessToken ?? null;
    const sessionId = payload?.data?.sessionId ?? null;

    const tokenPayload = decodeJwtPayload(accessToken);
    if (
      !accessToken ||
      !tokenPayload?.userId ||
      !Object.values(USER_ROLES).includes(tokenPayload.role)
    ) {
      throw new Error("Login response contains an invalid access token.");
    }

    setAccessToken(accessToken);

    return {
      accessToken,
      sessionId,
      role: tokenPayload.role,
      message: payload?.message || "Login successful",
    };
  },

  getCurrentUser,

  async logout() {
    const response = await httpClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    return response?.data;
  },
};
