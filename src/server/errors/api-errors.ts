import type { ApiErrorShape } from "@/src/shared/api/lib/api-error";
import { LlmError, type LlmErrorReason } from "../llm/llm-error";

const LLM_ERRORS: Record<LlmErrorReason, ApiErrorShape> = {
  timeout: {
    statusCode: 504,
    message: "Обработка заняла слишком много времени. Попробуйте ещё раз.",
  },
  overloaded: {
    statusCode: 503,
    message: "Сервис сейчас перегружен. Повторите через минуту.",
  },
  unavailable: {
    statusCode: 502,
    message: "Языковая модель сейчас недоступна. Попробуйте позже.",
  },
  "invalid-response": {
    statusCode: 502,
    message: "Модель вернула некорректный ответ. Попробуйте ещё раз.",
  },
};

const UNEXPECTED_ERROR: ApiErrorShape = {
  statusCode: 500,
  message: "На сервере произошла ошибка. Попробуйте позже.",
};

export const invalidRequest = (message: string): ApiErrorShape => ({
  statusCode: 400,
  message,
});

// * what the user sees, the details of the error stay in the server log
export const toApiError = (error: unknown): ApiErrorShape =>
  error instanceof LlmError ? LLM_ERRORS[error.reason] : UNEXPECTED_ERROR;
