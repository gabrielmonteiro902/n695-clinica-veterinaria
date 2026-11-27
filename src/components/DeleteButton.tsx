"use client";

import { useState } from "react";

/** Pede confirmação, exclui o registro e mostra o motivo quando a exclusão é recusada. */
export function DeleteButton({
  name,
  remove,
  onDeleted,
  onError,
}: {
  name: string;
  remove: () => Promise<void>;
  onDeleted: () => void;
  onError: (message: string) => void;
}) {
  const [deleting, setDeleting] = useState(false);

  async function handleClick() {
    if (!window.confirm(`Excluir ${name}? Essa ação não pode ser desfeita.`)) return;
    setDeleting(true);
    onError("");
    try {
      await remove();
      onDeleted();
    } catch (error) {
      onError((error as Error).message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <button type="button" className="button button-danger" disabled={deleting} onClick={handleClick}>
      Excluir
    </button>
  );
}
