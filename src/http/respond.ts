import { AppError, ValidationError } from "@/services/errors";

export interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new ValidationError({}, "O corpo da requisição precisa ser um JSON válido.");
  }
}

function errorResponse(error: unknown): Response {
  if (error instanceof AppError) {
    return Response.json({ mensagem: error.message, campos: error.campos }, { status: error.status });
  }
  console.error(error);
  return Response.json(
    { mensagem: "Erro interno. Tente novamente em instantes.", campos: {} },
    { status: 500 },
  );
}

/** Executa a operação e traduz o resultado (ou o erro) em uma resposta HTTP. */
export async function handle(operation: () => Promise<unknown>, status = 200): Promise<Response> {
  try {
    const body = await operation();
    if (body === undefined) return new Response(null, { status: 204 });
    return Response.json(body, { status });
  } catch (error) {
    return errorResponse(error);
  }
}
