import { addNote, listNotes } from "@/lib/note-store";
import { checkNoteText } from "@/lib/notes";

export const dynamic = "force-dynamic";

export function GET(): Response {
  return Response.json({ notes: listNotes() });
}

export async function POST(request: Request): Promise<Response> {
  const body: unknown = await request.json().catch(() => null);
  const text = typeof body === "object" && body !== null && "text" in body ? body.text : undefined;

  const check = checkNoteText(text);
  if (!check.ok) {
    return Response.json({ error: check.error }, { status: 400 });
  }
  return Response.json({ note: addNote(check.text) }, { status: 201 });
}
