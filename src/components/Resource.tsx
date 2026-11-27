/** Mostra o erro ou o "carregando" até o dado chegar. */
export function Resource<Data>({
  data,
  error,
  children,
}: {
  data: Data | undefined;
  error: string;
  children: (data: Data) => React.ReactNode;
}) {
  if (error) return <p role="alert" className="alert alert-error">{error}</p>;
  if (data === undefined) return <p className="muted">Carregando…</p>;
  return children(data);
}
