import { handle, readJson } from "@/http/respond";
import { createTutor, listTutors } from "@/services/tutorService";

export const dynamic = "force-dynamic";

export function GET() {
  return handle(listTutors);
}

export function POST(request: Request) {
  return handle(async () => createTutor(await readJson(request)), 201);
}
