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

test("keeps the text when saving fails", async ({ page }) => {
  await page.goto("/");
  await page.route("**/api/notes", (route) => route.fulfill({ status: 500, body: "{}" }));
  await page.getByLabel("Your note").fill("Keep me");
  await page.getByRole("button", { name: "Save note" }).click();

  await expect(page.locator("#note-error")).toHaveText("Could not save your note. Try again.");
  await expect(page.getByLabel("Your note")).toHaveValue("Keep me");
});

test("counts characters while typing and resets after a save", async ({ page }) => {
  await page.goto("/");
  const counter = page.locator("#note-counter");
  await expect(counter).toHaveText("0 of 280 characters used");

  await page.getByLabel("Your note").pressSequentially("  Hello ");
  await expect(counter).toHaveText("5 of 280 characters used");

  await page.getByRole("button", { name: "Save note" }).click();
  await expect(counter).toHaveText("0 of 280 characters used");
});

test("warns over the limit and refuses to save", async ({ page }) => {
  await page.goto("/");
  const note = page.getByLabel("Your note");
  const counter = page.locator("#note-counter");

  await note.fill("a".repeat(280));
  await expect(counter).toHaveText("280 of 280 characters used");
  await expect(counter).not.toHaveClass(/error/);

  await note.fill("a".repeat(283));
  await expect(counter).toHaveText("283 of 280 characters used, 3 too many");
  await expect(counter).toHaveCSS("color", "rgb(163, 42, 28)");
  await expect(note).toHaveAccessibleDescription("283 of 280 characters used, 3 too many");

  await page.getByRole("button", { name: "Save note" }).click();
  await expect(page.locator("#note-error")).toHaveText("Keep your note to 280 characters or fewer.");
  await expect(note).toHaveAccessibleDescription(
    "283 of 280 characters used, 3 too many Keep your note to 280 characters or fewer.",
  );
  await expect(page.getByRole("listitem").filter({ hasText: "a".repeat(283) })).toHaveCount(0);
});
