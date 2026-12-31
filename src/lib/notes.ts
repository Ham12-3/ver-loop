export const MAX_NOTE_LENGTH = 280;

export type Note = {
  id: string;
  text: string;
};

export type NoteCheck = { ok: true; text: string } | { ok: false; error: string };

export function countNoteCharacters(text: string): number {
  return text.trim().length;
}

export function checkNoteText(input: unknown): NoteCheck {
  if (typeof input !== "string") {
    return { ok: false, error: "Write a note first." };
  }

  const text = input.trim();
  if (text.length === 0) {
    return { ok: false, error: "Write a note first." };
  }
  if (text.length > MAX_NOTE_LENGTH) {
    return { ok: false, error: `Keep your note to ${MAX_NOTE_LENGTH} characters or fewer.` };
  }
  return { ok: true, text };
}
