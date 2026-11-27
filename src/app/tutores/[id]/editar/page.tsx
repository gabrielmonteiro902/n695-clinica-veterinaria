"use client";

import { useParams } from "next/navigation";
import { EntityForm } from "@/components/EntityForm";
import { TUTOR_FIELDS } from "@/components/formFields";
import { Resource } from "@/components/Resource";
import { tutorApi } from "@/lib/apiClient";
import { useResource } from "@/lib/useResource";

export default function EditTutorPage() {
  const { id } = useParams<{ id: string }>();
  const { data, error } = useResource(() => tutorApi.get(id), `tutor-${id}`);

  return (
    <>
      <div className="page-title">
        <h1>Editar tutor</h1>
      </div>
      <Resource data={data} error={error}>
        {(tutor) => (
          <EntityForm
            fields={TUTOR_FIELDS}
            initialValues={tutor}
            save={(values) => tutorApi.update(id, values)}
            returnTo="/tutores"
            successMessage="Tutor atualizado com sucesso."
          />
        )}
      </Resource>
    </>
  );
}
