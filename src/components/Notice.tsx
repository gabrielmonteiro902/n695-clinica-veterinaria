"use client";

import { useSearchParams } from "next/navigation";

const PARAM = "aviso";

/** Acrescenta ao endereço a mensagem de sucesso que a próxima tela deve mostrar. */
export function withNotice(path: string, message: string): string {
  return `${path}?${PARAM}=${encodeURIComponent(message)}`;
}

export function Notice() {
  const message = useSearchParams().get(PARAM);
  if (!message) return null;
  return (
    <p role="status" className="alert alert-success">
      {message}
    </p>
  );
}
