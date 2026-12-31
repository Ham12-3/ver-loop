"use client";

import { useEffect, useState } from "react";
import { NoteForm } from "@/components/NoteForm";
import type { Note } from "@/lib/notes";
import { fetchNotes, saveNote } from "@/lib/notes-client";

export function NoteBoard() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    fetchNotes().then(
      (loaded) => {
        setNotes(loaded);
        setStatus("ready");
      },
      () => setStatus("failed"),
    );
  }, []);

  async function handleSave(text: string) {
    const note = await saveNote(text);
    setNotes((current) => [note, ...current]);
  }

  return (
    <>
      <NoteForm onSave={handleSave} />
      <section aria-labelledby="saved-heading">
        <h2 id="saved-heading">Saved notes</h2>
        {status === "loading" && <p className="muted">Loading your notes</p>}
        {status === "failed" && (
          <p className="error" role="alert">
            Could not load your notes. Refresh the page to try again.
          </p>
        )}
        {status === "ready" && notes.length === 0 && <p className="muted">No notes yet.</p>}
        <ul className="note-list">
          {notes.map((note) => (
            <li key={note.id}>{note.text}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
