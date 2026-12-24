import { NETWORK_ERROR_MESSAGE } from "../const/error-messages";
import { ApiError } from "./api-error";

// * only ApiError texts are written for the user, the rest come from the browser
export function getErrorMessage(error: Error): string {
  return error instanceof ApiError ? error.message : NETWORK_ERROR_MESSAGE;
}
