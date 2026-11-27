import { z } from "zod";
import { ValidationError, type FieldErrors } from "./errors";

/** DDD + número fixo (8 dígitos) ou celular (9 dígitos começando com 9). */
const TELEFONE = /^\(?([1-9][1-9])\)?\s?(9\d{4}|[2-5]\d{3})-?(\d{4})$/;

function requiredText(label: string, max: number) {
  return z
    .string({ error: `Informe ${label}.` })
    .trim()
    .min(1, `Informe ${label}.`)
    .max(max, `Use no máximo ${max} caracteres.`);
}

function optionalText(max: number) {
  return z
    .string({ error: "Valor inválido." })
    .trim()
    .max(max, `Use no máximo ${max} caracteres.`)
    .nullish()
    .transform((value) => value || null);
}

function isRealDate(value: string): boolean {
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function today(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Fortaleza" }).format(new Date());
}

const birthDate = optionalText(10)
  .refine((value) => value === null || isRealDate(value), "Informe uma data válida.")
  .refine((value) => value === null || value <= today(), "A data não pode estar no futuro.");

export const tutorSchema = z.object({
  nome: requiredText("o nome", 100),
  telefone: requiredText("o telefone", 20)
    .regex(TELEFONE, "Telefone inválido. Use o formato (85) 99999-9999.")
    .transform((value) => value.replace(TELEFONE, "($1) $2-$3")),
  endereco: optionalText(160),
});

export const animalSchema = z.object({
  nome: requiredText("o nome", 60),
  especie: requiredText("a espécie", 40),
  raca: optionalText(60),
  dataNascimento: birthDate,
});

/** Valida a entrada e devolve os dados limpos, ou lança um erro com uma mensagem por campo. */
export function validate<Schema extends z.ZodType>(
  schema: Schema,
  input: unknown,
): z.output<Schema> {
  const result = schema.safeParse(input ?? {});
  if (result.success) return result.data;

  const campos: FieldErrors = {};
  for (const issue of result.error.issues) {
    campos[String(issue.path[0] ?? "dados")] ??= issue.message;
  }
  throw new ValidationError(campos);
}

/** Converte o identificador recebido na URL; um valor inválido equivale a "não encontrado". */
export function toId(value: string): number {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : 0;
}
