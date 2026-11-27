"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { EntityTable } from "@/components/EntityTable";
import { Resource } from "@/components/Resource";
import { animalApi, tutorApi } from "@/lib/apiClient";
import { useResource } from "@/lib/useResource";

/** "2020-05-31" -> "31/05/2020" */
function formatDate(date: string | null): string {
  return date ? date.split("-").reverse().join("/") : "—";
}

async function loadTutorWithAnimals(tutorId: string) {
  const [tutor, animals] = await Promise.all([tutorApi.get(tutorId), animalApi.list(tutorId)]);
  return { tutor, animals };
}

export default function AnimalListPage() {
  const { id } = useParams<{ id: string }>();
  const { data, error, reload } = useResource(() => loadTutorWithAnimals(id), `animais-${id}`);

  return (
    <Resource data={data} error={error}>
      {({ tutor, animals }) => (
        <>
          <p>
            <Link href="/tutores">← Voltar para tutores</Link>
          </p>
          <div className="page-title">
            <div>
              <h1>Animais de {tutor.nome}</h1>
              <p className="muted">{tutor.telefone}</p>
            </div>
            <Link href={`/tutores/${id}/animais/novo`} className="button">
              Novo animal
            </Link>
          </div>
          <EntityTable
            rows={animals}
            emptyMessage="Este tutor ainda não tem animais cadastrados."
            editPath={(animal) => `/tutores/${id}/animais/${animal.id}/editar`}
            remove={(animal) => animalApi.remove(animal.id)}
            onDeleted={reload}
            columns={[
              { title: "Nome", render: (animal) => animal.nome },
              { title: "Espécie", render: (animal) => animal.especie },
              { title: "Raça", render: (animal) => animal.raca ?? "—" },
              { title: "Nascimento", render: (animal) => formatDate(animal.dataNascimento) },
            ]}
          />
        </>
      )}
    </Resource>
  );
}
