"use client";

import { useParams } from "next/navigation";
import { EntityForm } from "@/components/EntityForm";
import { ANIMAL_FIELDS } from "@/components/formFields";
import { Resource } from "@/components/Resource";
import { animalApi } from "@/lib/apiClient";
import { useResource } from "@/lib/useResource";

export default function EditAnimalPage() {
  const { id, animalId } = useParams<{ id: string; animalId: string }>();
  const { data, error } = useResource(() => animalApi.get(animalId), `animal-${animalId}`);

  return (
    <>
      <div className="page-title">
        <h1>Editar animal</h1>
      </div>
      <Resource data={data} error={error}>
        {(animal) => (
          <EntityForm
            fields={ANIMAL_FIELDS}
            initialValues={animal}
            save={(values) => animalApi.update(animalId, values)}
            returnTo={`/tutores/${id}/animais`}
            successMessage="Animal atualizado com sucesso."
          />
        )}
      </Resource>
    </>
  );
}
