import type { Note } from "@/lib/notes";

export async function fetchNotes(): Promise<Note[]> {
  const response = await fetch("/api/notes");
  if (!response.ok) {
    throw new Error(`Loading notes failed with status ${response.status}`);
  }
  const body: { notes: Note[] } = await response.json();
  return body.notes;
}

export async function saveNote(text: string): Promise<Note> {
  const response = await fetch("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!response.ok) {
    throw new Error(`Saving the note failed with status ${response.status}`);
  }
  const body: { note: Note } = await response.json();
  return body.note;
}
