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
