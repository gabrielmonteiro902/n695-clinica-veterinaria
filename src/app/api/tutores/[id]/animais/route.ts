import { handle, readJson, type RouteContext } from "@/http/respond";
import { createAnimal, listAnimals } from "@/services/animalService";
import { toId } from "@/services/validation";

export function GET(_request: Request, { params }: RouteContext) {
  return handle(async () => listAnimals(toId((await params).id)));
}

export function POST(request: Request, { params }: RouteContext) {
  return handle(
    async () => createAnimal(toId((await params).id), await readJson(request)),
    201,
  );
}
