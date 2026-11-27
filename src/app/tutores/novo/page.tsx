"use client";

import { EntityForm } from "@/components/EntityForm";
import { TUTOR_FIELDS } from "@/components/formFields";
import { tutorApi } from "@/lib/apiClient";

export default function NewTutorPage() {
  return (
    <>
      <div className="page-title">
        <h1>Novo tutor</h1>
      </div>
      <EntityForm
        fields={TUTOR_FIELDS}
        save={tutorApi.create}
        returnTo="/tutores"
        successMessage="Tutor cadastrado com sucesso."
      />
    </>
  );
}
