"use client";

import Link from "next/link";
import { useState } from "react";
import { DeleteButton } from "./DeleteButton";

export interface Column<Row> {
  title: string;
  render: (row: Row) => React.ReactNode;
}

interface EntityTableProps<Row> {
  rows: Row[];
  columns: Column<Row>[];
  emptyMessage: string;
  editPath: (row: Row) => string;
  remove: (row: Row) => Promise<void>;
  onDeleted: () => void;
}

/** Tabela com as ações de editar e excluir, usada pelas duas listas. */
export function EntityTable<Row extends { id: number; nome: string }>(props: EntityTableProps<Row>) {
  const { rows, columns, emptyMessage, editPath, remove, onDeleted } = props;
  const [error, setError] = useState("");

  return (
    <>
      {error && (
        <p role="alert" className="alert alert-error">
          {error}
        </p>
      )}
      {rows.length === 0 ? (
        <p className="card muted">{emptyMessage}</p>
      ) : (
        <div className="card table-wrapper">
          <table>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column.title}>{column.title}</th>
                ))}
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  {columns.map((column) => (
                    <td key={column.title}>{column.render(row)}</td>
                  ))}
                  <td>
                    <div className="actions">
                      <Link href={editPath(row)} className="button button-secondary">
                        Editar
                      </Link>
                      <DeleteButton
                        name={row.nome}
                        remove={() => remove(row)}
                        onDeleted={onDeleted}
                        onError={setError}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
