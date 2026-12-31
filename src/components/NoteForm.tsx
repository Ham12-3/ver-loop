"use client";

import { useState, type FormEvent } from "react";
import { checkNoteText, countNoteCharacters, MAX_NOTE_LENGTH } from "@/lib/notes";

type NoteFormProps = {
  onSave: (text: string) => Promise<void>;
};

export function NoteForm({ onSave }: NoteFormProps) {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const used = countNoteCharacters(text);
  const tooMany = Math.max(0, used - MAX_NOTE_LENGTH);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const check = checkNoteText(text);
    if (!check.ok) {
      setError(check.error);
      return;
    }

    setSaving(true);
    try {
      await onSave(check.text);
      setText("");
      setError(null);
    } catch {
      setError("Could not save your note. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="note-text">Your note</label>
      <textarea
        id="note-text"
        rows={4}
        value={text}
        onChange={(event) => setText(event.target.value)}
        aria-invalid={error !== null}
        aria-describedby={error ? "note-counter note-error" : "note-counter"}
      />
      <p id="note-counter" className={tooMany > 0 ? "error" : "muted"}>
        {used} of {MAX_NOTE_LENGTH} characters used
        {tooMany > 0 && `, ${tooMany} too many`}
      </p>
      {error && (
        <p id="note-error" className="error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={saving}>
        {saving ? "Saving" : "Save note"}
      </button>
    </form>
  );
}
