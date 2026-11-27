import type { Tutor, TutorInput } from "@/domain/types";
import { query } from "./db";

const SELECT_TUTORES = `
  SELECT t.id, t.nome, t.telefone, t.endereco,
         COUNT(a.id)::int AS "totalAnimais"
    FROM tutores t
    LEFT JOIN animais a ON a.tutor_id = t.id`;

export function findAll(): Promise<Tutor[]> {
  return query<Tutor>(`${SELECT_TUTORES} GROUP BY t.id ORDER BY t.nome`);
}

export async function findById(id: number): Promise<Tutor | undefined> {
  const [tutor] = await query<Tutor>(`${SELECT_TUTORES} WHERE t.id = $1 GROUP BY t.id`, [id]);
  return tutor;
}

export async function insert(input: TutorInput): Promise<number> {
  const [row] = await query<{ id: number }>(
    "INSERT INTO tutores (nome, telefone, endereco) VALUES ($1, $2, $3) RETURNING id",
    [input.nome, input.telefone, input.endereco],
  );
  return row.id;
}

export async function update(id: number, input: TutorInput): Promise<void> {
  await query("UPDATE tutores SET nome = $1, telefone = $2, endereco = $3 WHERE id = $4", [
    input.nome,
    input.telefone,
    input.endereco,
    id,
  ]);
}

export async function remove(id: number): Promise<void> {
  await query("DELETE FROM tutores WHERE id = $1", [id]);
}
