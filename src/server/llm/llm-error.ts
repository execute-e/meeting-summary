export type LlmErrorReason =
  | "timeout"
  | "overloaded"
  | "unavailable"
  | "invalid-response";

export class LlmError extends Error {
  constructor(
    public readonly reason: LlmErrorReason,
    options?: ErrorOptions,
  ) {
    super(`LLM request failed: ${reason}`, options);
    this.name = "LlmError";
  }
}
