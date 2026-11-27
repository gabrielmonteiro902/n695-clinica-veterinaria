import { handle, readJson, type RouteContext } from "@/http/respond";
import { deleteAnimal, getAnimal, updateAnimal } from "@/services/animalService";
import { toId } from "@/services/validation";

export function GET(_request: Request, { params }: RouteContext) {
  return handle(async () => getAnimal(toId((await params).id)));
}

export function PUT(request: Request, { params }: RouteContext) {
  return handle(async () => updateAnimal(toId((await params).id), await readJson(request)));
}

export function DELETE(_request: Request, { params }: RouteContext) {
  return handle(async () => deleteAnimal(toId((await params).id)));
}
