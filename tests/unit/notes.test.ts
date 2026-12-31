import { describe, expect, it } from "vitest";
import { checkNoteText, countNoteCharacters, MAX_NOTE_LENGTH } from "@/lib/notes";

describe("checkNoteText", () => {
  it("trims and accepts a normal note", () => {
    expect(checkNoteText("  Buy string  ")).toEqual({ ok: true, text: "Buy string" });
  });

  it.each([["empty", ""], ["spaces only", "   \n"], ["missing", undefined], ["a number", 7]])(
    "rejects a note that is %s",
    (_name, input) => {
      expect(checkNoteText(input)).toEqual({ ok: false, error: "Write a note first." });
    },
  );

  it("accepts a note at the limit and rejects one over it", () => {
    expect(checkNoteText("a".repeat(MAX_NOTE_LENGTH)).ok).toBe(true);
    expect(checkNoteText("a".repeat(MAX_NOTE_LENGTH + 1))).toEqual({
      ok: false,
      error: "Keep your note to 280 characters or fewer.",
    });
  });
});

describe("countNoteCharacters", () => {
  it.each([["", 0], ["   \n", 0], ["  Buy string  ", 10], ["two\nlines", 9]])(
    "counts %j as %i",
    (text, expected) => {
      expect(countNoteCharacters(text)).toBe(expected);
    },
  );

  it.each([MAX_NOTE_LENGTH, MAX_NOTE_LENGTH + 1])("agrees with the limit check at %i", (length) => {
    const text = ` ${"a".repeat(length)} `;
    expect(countNoteCharacters(text) <= MAX_NOTE_LENGTH).toBe(checkNoteText(text).ok);
  });
});
