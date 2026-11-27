"use client";

import { useParams } from "next/navigation";
import { EntityForm } from "@/components/EntityForm";
import { ANIMAL_FIELDS } from "@/components/formFields";
import { animalApi } from "@/lib/apiClient";

export default function NewAnimalPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <>
      <div className="page-title">
        <h1>Novo animal</h1>
      </div>
      <EntityForm
        fields={ANIMAL_FIELDS}
        save={(values) => animalApi.create(id, values)}
        returnTo={`/tutores/${id}/animais`}
        successMessage="Animal cadastrado com sucesso."
      />
    </>
  );
}
