"use client";

import Link from "next/link";
import { EntityTable } from "@/components/EntityTable";
import { Resource } from "@/components/Resource";
import { tutorApi } from "@/lib/apiClient";
import { useResource } from "@/lib/useResource";

export default function TutorListPage() {
  const { data, error, reload } = useResource(tutorApi.list, "tutores");

  return (
    <>
      <div className="page-title">
        <h1>Tutores</h1>
        <Link href="/tutores/novo" className="button">
          Novo tutor
        </Link>
      </div>
      <Resource data={data} error={error}>
        {(tutors) => (
          <EntityTable
            rows={tutors}
            emptyMessage="Nenhum tutor cadastrado ainda."
            editPath={(tutor) => `/tutores/${tutor.id}/editar`}
            remove={(tutor) => tutorApi.remove(tutor.id)}
            onDeleted={reload}
            columns={[
              { title: "Nome", render: (tutor) => tutor.nome },
              { title: "Telefone", render: (tutor) => tutor.telefone },
              { title: "Endereço", render: (tutor) => tutor.endereco ?? "—" },
              {
                title: "Animais",
                render: (tutor) => (
                  <Link href={`/tutores/${tutor.id}/animais`}>Ver animais ({tutor.totalAnimais})</Link>
                ),
              },
            ]}
          />
        )}
      </Resource>
    </>
  );
}
