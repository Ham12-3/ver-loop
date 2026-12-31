import { describe, expect, it } from "vitest";
import { GET, POST } from "@/app/api/notes/route";

function post(body: string): Promise<Response> {
  return POST(new Request("http://localhost/api/notes", { method: "POST", body }));
}

describe("/api/notes", () => {
  it("saves a note and lists it first", async () => {
    await post(JSON.stringify({ text: "first" }));
    const response = await post(JSON.stringify({ text: " second " }));
    expect(response.status).toBe(201);

    const { notes } = await GET().json();
    expect(notes.map((note: { text: string }) => note.text)).toEqual(["second", "first"]);
  });

  it.each([["broken JSON", "{"], ["null", "null"], ["no text", "{}"], ["blank text", '{"text":" "}']])(
    "answers 400 for %s",
    async (_name, body) => {
      const response = await post(body);
      expect(response.status).toBe(400);
      expect(await response.json()).toEqual({ error: "Write a note first." });
    },
  );
});
