import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { ILocale, translate } from "@/i18n/translate";
import axios from "axios";
import { toast } from "react-toastify";
import Router from "next/router";
import { updateEmailConfirmationStatus } from "@/utils/contextManager";
import { sendEmailConfirmation } from "../routes/email.routes";

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL_INTERNAL;

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");

  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }

  const locale = localStorage.getItem("locale") || "pt";
  config.headers["Accept-Language"] = locale;

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const locale: ILocale = localStorage.getItem("locale") as ILocale || 'pt';
    const status = error?.response?.status;
    const errorName = error?.response?.data?.name || TranslationKeysEnum.ERROR_UNKNOWN;
    const errorMessage =
      error?.response?.data?.message || translate(locale, TranslationKeysEnum.ERROR_UNKNOWN);

    if (errorName === TranslationKeysEnum.ERROR_PREREQUISITE_EMAIL_CONFIRMATION) {
      sendEmailConfirmation().then(() => toast.success(translate(locale, TranslationKeysEnum.CONFIRMATION_CODE_EMAIL_SUCCESS))).catch()
      if (!!updateEmailConfirmationStatus) {        
        updateEmailConfirmationStatus(TranslationKeysEnum.TRUE_LABEL);
      }
    }

    if (status === 401 && (errorName === TranslationKeysEnum.ERROR_INVALID_TOKEN || errorName === TranslationKeysEnum.ERROR_REQUEST_NOT_ALLOWED || errorName === TranslationKeysEnum.ERROR_TOKEN_MISSING)) {
      Router.push("/");
    } else {
      if (!status) {
        toast.error(`(500) - ${translate(locale, TranslationKeysEnum.ERROR_CONNECTION)}`);
      } else {
        toast.error(`(${status}) - ${errorMessage}`);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
