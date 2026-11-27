import * as animalRepository from "@/data/animalRepository";
import type { Animal } from "@/domain/types";
import { NotFoundError } from "./errors";
import { getTutor } from "./tutorService";
import { animalSchema, validate } from "./validation";

export async function listAnimals(tutorId: number): Promise<Animal[]> {
  await getTutor(tutorId);
  return animalRepository.findByTutor(tutorId);
}

export async function getAnimal(id: number): Promise<Animal> {
  const animal = await animalRepository.findById(id);
  if (!animal) throw new NotFoundError("Animal");
  return animal;
}

export async function createAnimal(tutorId: number, input: unknown): Promise<Animal> {
  await getTutor(tutorId);
  const id = await animalRepository.insert(tutorId, validate(animalSchema, input));
  return getAnimal(id);
}

export async function updateAnimal(id: number, input: unknown): Promise<Animal> {
  await getAnimal(id);
  await animalRepository.update(id, validate(animalSchema, input));
  return getAnimal(id);
}

export async function deleteAnimal(id: number): Promise<void> {
  await getAnimal(id);
  await animalRepository.remove(id);
}
