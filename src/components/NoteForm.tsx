"use client";

import { useState, type FormEvent } from "react";
import { checkNoteText } from "@/lib/notes";

type NoteFormProps = {
  onSave: (text: string) => Promise<void>;
};

export function NoteForm({ onSave }: NoteFormProps) {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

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
        onChange={(event) => {
          setText(event.target.value);
          setError(null);
        }}
        aria-invalid={error !== null}
        aria-describedby={error ? "note-error" : undefined}
      />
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
