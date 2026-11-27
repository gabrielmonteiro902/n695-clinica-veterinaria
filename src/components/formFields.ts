import type { FieldConfig } from "./EntityForm";

export const TUTOR_FIELDS: FieldConfig[] = [
  { name: "nome", label: "Nome", required: true },
  {
    name: "telefone",
    label: "Telefone",
    type: "tel",
    required: true,
    placeholder: "(85) 99999-9999",
  },
  { name: "endereco", label: "Endereço" },
];

export const ANIMAL_FIELDS: FieldConfig[] = [
  { name: "nome", label: "Nome", required: true },
  {
    name: "especie",
    label: "Espécie",
    required: true,
    options: ["Cachorro", "Gato", "Ave", "Roedor", "Réptil", "Outro"],
  },
  { name: "raca", label: "Raça" },
  { name: "dataNascimento", label: "Data de nascimento", type: "date" },
];
