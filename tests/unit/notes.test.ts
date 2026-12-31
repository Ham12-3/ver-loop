import { describe, expect, it } from "vitest";
import { checkNoteText, MAX_NOTE_LENGTH } from "@/lib/notes";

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
