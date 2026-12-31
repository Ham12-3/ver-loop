import { expect, test } from "@playwright/test";

test("saves a note and still shows it after a refresh", async ({ page }, testInfo) => {
  const text = `Test note ${testInfo.project.name} ${testInfo.testId}`;
  await page.goto("/");
  await page.getByLabel("Your note").fill(text);
  await page.getByRole("button", { name: "Save note" }).click();

  await expect(page.getByRole("listitem").filter({ hasText: text })).toHaveCount(1);
  await expect(page.getByLabel("Your note")).toHaveValue("");

  await page.reload();
  await expect(page.getByRole("listitem").filter({ hasText: text })).toHaveCount(1);
});

test("shows an error when the note is empty", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Save note" }).click();

  await expect(page.locator("#note-error")).toHaveText("Write a note first.");
});

test("clears the error when the note is changed, and checks again on the next save", async ({ page }) => {
  await page.goto("/");
  const note = page.getByLabel("Your note");
  const save = page.getByRole("button", { name: "Save note" });
  const error = page.locator("#note-error");

  await note.fill("a".repeat(281));
  await save.click();
  await expect(error).toHaveText("Keep your note to 280 characters or fewer.");

  await note.fill("a".repeat(282));
  await expect(error).toHaveCount(0);
  await save.click();
  await expect(error).toHaveText("Keep your note to 280 characters or fewer.");

  await note.fill("Short enough");
  await expect(error).toHaveCount(0);
});

test("clears a failed save error when the note is changed", async ({ page }) => {
  await page.goto("/");
  await page.route("**/api/notes", (route) => route.fulfill({ status: 500, body: "{}" }));
  const note = page.getByLabel("Your note");
  await note.fill("Try this");
  await page.getByRole("button", { name: "Save note" }).click();
  await expect(page.locator("#note-error")).toHaveText("Could not save your note. Try again.");
  await expect(note).toHaveAttribute("aria-invalid", "true");

  await note.press("End");
  await note.pressSequentially("!");
  await expect(page.locator("#note-error")).toHaveCount(0);
  await expect(note).toHaveAttribute("aria-invalid", "false");
  await expect(note).toHaveValue("Try this!");
});

test("keeps the text when saving fails", async ({ page }) => {
  await page.goto("/");
  await page.route("**/api/notes", (route) => route.fulfill({ status: 500, body: "{}" }));
  await page.getByLabel("Your note").fill("Keep me");
  await page.getByRole("button", { name: "Save note" }).click();

  await expect(page.locator("#note-error")).toHaveText("Could not save your note. Try again.");
  await expect(page.getByLabel("Your note")).toHaveValue("Keep me");
});
