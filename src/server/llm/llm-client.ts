export interface JsonPrompt {
  system: string;
  user: string;
}

// * the rest of the server depends on this type, not on a specific provider
export type CompleteJson = (prompt: JsonPrompt) => Promise<unknown>;
