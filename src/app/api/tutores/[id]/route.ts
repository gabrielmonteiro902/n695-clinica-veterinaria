import { handle, readJson, type RouteContext } from "@/http/respond";
import { deleteTutor, getTutor, updateTutor } from "@/services/tutorService";
import { toId } from "@/services/validation";

export function GET(_request: Request, { params }: RouteContext) {
  return handle(async () => getTutor(toId((await params).id)));
}

export function PUT(request: Request, { params }: RouteContext) {
  return handle(async () => updateTutor(toId((await params).id), await readJson(request)));
}

export function DELETE(_request: Request, { params }: RouteContext) {
  return handle(async () => deleteTutor(toId((await params).id)));
}
