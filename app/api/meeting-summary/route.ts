import {
  type MeetingSummary,
  transcriptSchema,
} from "@/src/entities/meeting-summary/model/schema";
import {
  completeJson,
  LlmError,
  type LlmErrorReason,
} from "@/src/server/llm";
import { summarizeMeeting } from "@/src/server/meeting-summary/summarize-meeting";
import type { ApiErrorShape } from "@/src/shared/api/lib/api-error";
import { NextResponse } from "next/server";

export const maxDuration = 90;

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

const errorResponse = (error: ApiErrorShape) =>
  NextResponse.json(error, { status: error.statusCode });

export async function POST(
  request: Request,
): Promise<NextResponse<MeetingSummary | ApiErrorShape>> {
  const body: unknown = await request.json().catch(() => null);
  const payload = transcriptSchema.safeParse(body);
  if (!payload.success) {
    return errorResponse({
      statusCode: 400,
      message: payload.error.issues[0].message,
    });
  }

  try {
    const summary = await summarizeMeeting(
      payload.data.transcript,
      completeJson,
    );
    return NextResponse.json(summary);
  } catch (error) {
    console.error("Failed to summarize a meeting:", error);
    return errorResponse(
      error instanceof LlmError ? LLM_ERRORS[error.reason] : UNEXPECTED_ERROR,
    );
  }
}
