export interface JsonPrompt {
  system: string;
  user: string;
}

// * the rest of the server depends on this type, not on a specific provider
export type CompleteJson = (prompt: JsonPrompt) => Promise<unknown>;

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
