"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ApiError, FormValues } from "@/lib/apiClient";
import { withNotice } from "./Notice";

export interface FieldConfig {
  name: string;
  label: string;
  type?: "text" | "tel" | "date";
  placeholder?: string;
  required?: boolean;
  options?: string[];
}

interface EntityFormProps {
  fields: FieldConfig[];
  initialValues?: object;
  save: (values: FormValues) => Promise<unknown>;
  /** Tela para onde voltar depois de salvar ou cancelar. */
  returnTo: string;
  successMessage: string;
}

function toFormValues(fields: FieldConfig[], initial: object): FormValues {
  const source = initial as Record<string, unknown>;
  return Object.fromEntries(fields.map(({ name }) => [name, String(source[name] ?? "")]));
}

function Field({
  config,
  value,
  error,
  onChange,
}: {
  config: FieldConfig;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const { name, label, type = "text", placeholder, required, options } = config;
  const inputProps = {
    id: name,
    name,
    value,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${name}-erro` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      onChange(event.target.value),
  };

  return (
    <div className="field">
      <label htmlFor={name}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {options ? (
        <select {...inputProps}>
          <option value="">Selecione…</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input {...inputProps} type={type} placeholder={placeholder} />
      )}
      {error && (
        <span id={`${name}-erro`} className="field-error">
          {error}
        </span>
      )}
    </div>
  );
}

/** Formulário de cadastro e edição usado pelas duas entidades. */
export function EntityForm(props: EntityFormProps) {
  const { fields, initialValues = {}, save, returnTo, successMessage } = props;
  const router = useRouter();
  const [values, setValues] = useState(() => toFormValues(fields, initialValues));
  const [failure, setFailure] = useState<ApiError>();
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setFailure(undefined);
    try {
      await save(values);
      router.push(withNotice(returnTo, successMessage));
    } catch (error) {
      setFailure(error as ApiError);
      setSaving(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      {failure && (
        <p role="alert" className="alert alert-error">
          {failure.message}
        </p>
      )}
      {fields.map((config) => (
        <Field
          key={config.name}
          config={config}
          value={values[config.name]}
          error={failure?.campos[config.name]}
          onChange={(value) => setValues((current) => ({ ...current, [config.name]: value }))}
        />
      ))}
      <p className="muted">* campos obrigatórios</p>
      <div className="actions">
        <button type="submit" className="button" disabled={saving}>
          {saving ? "Salvando…" : "Salvar"}
        </button>
        <Link href={returnTo} className="button button-secondary">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
