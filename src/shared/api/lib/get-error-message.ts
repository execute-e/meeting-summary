import { ApiError } from "./api-error";

const NETWORK_ERROR_MESSAGE =
  "Не удалось связаться с сервером. Проверьте подключение к интернету и повторите.";

// * only ApiError texts are written for the user, the rest come from the browser
export function getErrorMessage(error: Error): string {
  return error instanceof ApiError ? error.message : NETWORK_ERROR_MESSAGE;
}
