export async function requestJson<T>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(input, init);
  let result: unknown;
  try {
    result = await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("The server returned an invalid response.");
    }
    throw error;
  }

  if (!result || typeof result !== "object" || Array.isArray(result)) {
    throw new Error("The server returned an invalid response.");
  }
  const data = result as Record<string, unknown>;
  if (!response.ok) {
    throw new Error(
      typeof data.error === "string"
        ? data.error
        : "The request could not be completed.",
    );
  }
  return result as T;
}
