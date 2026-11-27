import type { Animal, AnimalInput } from "@/domain/types";
import { query } from "./db";

const SELECT_ANIMAIS = `
  SELECT id, tutor_id AS "tutorId", nome, especie, raca,
         to_char(data_nascimento, 'YYYY-MM-DD') AS "dataNascimento"
    FROM animais`;

export function findByTutor(tutorId: number): Promise<Animal[]> {
  return query<Animal>(`${SELECT_ANIMAIS} WHERE tutor_id = $1 ORDER BY nome`, [tutorId]);
}

export async function findById(id: number): Promise<Animal | undefined> {
  const [animal] = await query<Animal>(`${SELECT_ANIMAIS} WHERE id = $1`, [id]);
  return animal;
}

export async function insert(tutorId: number, input: AnimalInput): Promise<number> {
  const [row] = await query<{ id: number }>(
    `INSERT INTO animais (tutor_id, nome, especie, raca, data_nascimento)
     VALUES ($1, $2, $3, $4, $5) RETURNING id`,
    [tutorId, input.nome, input.especie, input.raca, input.dataNascimento],
  );
  return row.id;
}

export async function update(id: number, input: AnimalInput): Promise<void> {
  await query(
    `UPDATE animais SET nome = $1, especie = $2, raca = $3, data_nascimento = $4
      WHERE id = $5`,
    [input.nome, input.especie, input.raca, input.dataNascimento, id],
  );
}

export async function remove(id: number): Promise<void> {
  await query("DELETE FROM animais WHERE id = $1", [id]);
}
