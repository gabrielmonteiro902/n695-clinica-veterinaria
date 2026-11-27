import { isForeignKeyViolation } from "@/data/db";
import * as tutorRepository from "@/data/tutorRepository";
import type { Tutor } from "@/domain/types";
import { ConflictError, NotFoundError } from "./errors";
import { tutorSchema, validate } from "./validation";

const TUTOR_COM_ANIMAIS =
  "Não é possível excluir um tutor que ainda tem animais cadastrados. Exclua os animais primeiro.";

export const listTutors = () => tutorRepository.findAll();

export async function getTutor(id: number): Promise<Tutor> {
  const tutor = await tutorRepository.findById(id);
  if (!tutor) throw new NotFoundError("Tutor");
  return tutor;
}

export async function createTutor(input: unknown): Promise<Tutor> {
  const id = await tutorRepository.insert(validate(tutorSchema, input));
  return getTutor(id);
}

export async function updateTutor(id: number, input: unknown): Promise<Tutor> {
  await getTutor(id);
  await tutorRepository.update(id, validate(tutorSchema, input));
  return getTutor(id);
}

export async function deleteTutor(id: number): Promise<void> {
  const tutor = await getTutor(id);
  if (tutor.totalAnimais > 0) throw new ConflictError(TUTOR_COM_ANIMAIS);
  try {
    await tutorRepository.remove(id);
  } catch (error) {
    // Um animal pode ter sido cadastrado entre a verificação e a exclusão.
    if (isForeignKeyViolation(error)) throw new ConflictError(TUTOR_COM_ANIMAIS);
    throw error;
  }
}
