import { ApiError } from "./api-error";

export function createApi(baseUrl: string) {
  return {
    async post<T>(path: string, json: unknown): Promise<T> {
      const response = await fetch(`${baseUrl}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(json),
      });

      if (!response.ok) throw await ApiError.from(response);

      return response.json();
    },
  };
}
