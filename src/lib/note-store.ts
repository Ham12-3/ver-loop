import type { Note } from "@/lib/notes";

// Notes are kept in memory and are lost when the server restarts.
const notes: Note[] = [];

export function listNotes(): readonly Note[] {
  return notes;
}

export function addNote(text: string): Note {
  const note = { id: crypto.randomUUID(), text };
  notes.unshift(note);
  return note;
}
