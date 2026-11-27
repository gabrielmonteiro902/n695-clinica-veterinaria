"use client";

import { useCallback, useEffect, useState } from "react";

/** Carrega um dado do serviço Web e controla os estados de carregamento e erro. */
export function useResource<Data>(load: () => Promise<Data>, key: string) {
  const [data, setData] = useState<Data>();
  const [error, setError] = useState("");

  // `load` muda a cada renderização; quem identifica o recurso é `key`.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const reload = useCallback(() => {
    setError("");
    return load()
      .then(setData)
      .catch((cause: Error) => setError(cause.message));
  }, [key]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { data, error, reload };
}
