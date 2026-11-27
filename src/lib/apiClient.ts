import type { Animal, Tutor } from "@/domain/types";
import type { FieldErrors } from "@/services/errors";

export type FormValues = Record<string, string>;

/** Erro devolvido pelo serviço Web, com a mensagem geral e as mensagens por campo. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly campos: FieldErrors = {},
  ) {
    super(message);
  }
}

async function request<Result>(url: string, method = "GET", body?: unknown): Promise<Result> {
  const response = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  }).catch(() => {
    throw new ApiError("Sem conexão com o servidor. Verifique sua internet.");
  });

  if (response.status === 204) return undefined as Result;

  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    throw new ApiError(data?.mensagem ?? "Não foi possível concluir a operação.", data?.campos);
  }
  return data as Result;
}

export const tutorApi = {
  list: () => request<Tutor[]>("/api/tutores"),
  get: (id: string) => request<Tutor>(`/api/tutores/${id}`),
  create: (values: FormValues) => request<Tutor>("/api/tutores", "POST", values),
  update: (id: string, values: FormValues) => request<Tutor>(`/api/tutores/${id}`, "PUT", values),
  remove: (id: number) => request<void>(`/api/tutores/${id}`, "DELETE"),
};

export const animalApi = {
  list: (tutorId: string) => request<Animal[]>(`/api/tutores/${tutorId}/animais`),
  get: (id: string) => request<Animal>(`/api/animais/${id}`),
  create: (tutorId: string, values: FormValues) =>
    request<Animal>(`/api/tutores/${tutorId}/animais`, "POST", values),
  update: (id: string, values: FormValues) => request<Animal>(`/api/animais/${id}`, "PUT", values),
  remove: (id: number) => request<void>(`/api/animais/${id}`, "DELETE"),
};
