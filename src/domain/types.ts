/** Dados de um tutor informados pelo usuário. */
export interface TutorInput {
  nome: string;
  telefone: string;
  endereco: string | null;
}

export interface Tutor extends TutorInput {
  id: number;
  totalAnimais: number;
}

/** Dados de um animal informados pelo usuário. */
export interface AnimalInput {
  nome: string;
  especie: string;
  raca: string | null;
  /** Formato AAAA-MM-DD. */
  dataNascimento: string | null;
}

export interface Animal extends AnimalInput {
  id: number;
  tutorId: number;
}
