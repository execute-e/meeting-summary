export interface ApiErrorShape {
  statusCode: number;
  message: string;
}

const FALLBACK_MESSAGE =
  "Сервер не смог обработать запрос. Попробуйте ещё раз.";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }

  // * the platform itself (e.g. a Vercel timeout) answers with html, not our json
  static async from(response: Response): Promise<ApiError> {
    const data: Partial<ApiErrorShape> | null = await response
      .json()
      .catch(() => null);
    return new ApiError(response.status, data?.message ?? FALLBACK_MESSAGE);
  }
}
