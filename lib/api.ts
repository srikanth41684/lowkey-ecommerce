export async function readJsonObject(
  request: Request,
): Promise<{ data: Record<string, unknown> } | { response: Response }> {
  let value: unknown;
  try {
    value = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError || error instanceof TypeError) {
      return {
        response: Response.json({ error: "Request body must be valid JSON." }, { status: 400 }),
      };
    }
    throw error;
  }

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {
      response: Response.json({ error: "Request body must be a JSON object." }, { status: 400 }),
    };
  }

  return { data: value as Record<string, unknown> };
}

export function errorResponse(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
