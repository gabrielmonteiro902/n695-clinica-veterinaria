export type FieldErrors = Record<string, string>;

/** Erro esperado da regra de negócio, com mensagem que pode ser mostrada ao usuário. */
export class AppError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly campos: FieldErrors = {},
  ) {
    super(message);
  }
}

export class ValidationError extends AppError {
  constructor(campos: FieldErrors, message = "Corrija os campos destacados.") {
    super(message, 400, campos);
  }
}

export class NotFoundError extends AppError {
  constructor(recurso: string) {
    super(`${recurso} não encontrado.`, 404);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409);
  }
}
