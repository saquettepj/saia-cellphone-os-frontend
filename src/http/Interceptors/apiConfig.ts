import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { translate } from "@/i18n/translate";
import axios from "axios";
import { toast } from "react-toastify";
import Router from "next/router"; // Import para redirecionar

const BASE_URL = "http://localhost:3000";

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const errorMessage = error?.response?.data?.message || translate(TranslationKeysEnum.ERROR_UNKNOWN);

    if (status === 401 && errorMessage === "Invalid token!" || errorMessage === "Request not allowed!") {
      Router.push("/");
    } else {
      if (!status) {
        toast.error(`(500) - ${translate(TranslationKeysEnum.ERROR_CONNECTION)}`)
      } else toast.error(`(${status}) - ${errorMessage}`);
    }

    return Promise.reject(error);
  }
);

export default api;
