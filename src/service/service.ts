import axios, { AxiosError } from "axios";

export interface ApiRequestParams<T = unknown> {
  url?: string;
  is_post?: boolean;
  data?: T;
}

export interface ApiResponse {
  success?: boolean;
  status?: string;
  message?: string;
  [key: string]: unknown;
}

export const apiRequest = async <T = unknown>({
  url = "",
  is_post = false,
  data,
}: ApiRequestParams<T>): Promise<ApiResponse> => {
  const API_URL = `${import.meta.env.VITE_APP_API_URL ?? ""}${url}`;

  try {
    if (is_post) {
      const response = await axios.post<ApiResponse>(API_URL, data, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      return response.data;
    }

    const response = await axios.get<ApiResponse>(API_URL, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    console.error("API ERROR:", error);

    const axiosError = error as AxiosError<ApiResponse>;

    if (axiosError.response?.data) {
      return axiosError.response.data;
    }

    return {
      success: false,
      message: "Network error",
    };
  }
};