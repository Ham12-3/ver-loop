import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { chromium, devices } from "@playwright/test";

const { values: args } = parseArgs({
  options: {
    before: { type: "string" },
    after: { type: "string" },
    path: { type: "string", default: "/" },
    flow: { type: "string" },
    out: { type: "string", default: ".evidence/shots" },
  },
});

if (!args.before || !args.after || !args.flow) {
  console.error("Usage: node capture.mjs --before <url> --after <url> --flow <file> [--path /] [--out <folder>]");
  process.exit(1);
}

const VIDEO_SIZE = { width: 1280, height: 720 };
const SCREENS = {
  desktop: { viewport: VIDEO_SIZE },
  mobile: devices["Pixel 7"],
};

const flowModule = await import(pathToFileURL(path.resolve(args.flow)).href);
if (typeof flowModule.default !== "function") {
  console.error(`${args.flow} needs a default export: async function flow(page)`);
  process.exit(1);
}

function reportErrors(page, label) {
  page.on("pageerror", (error) => console.log(`[${label}] page error: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") console.log(`[${label}] console error: ${message.text()}`);
  });
}

async function openPage(context, baseUrl, label) {
  const page = await context.newPage();
  reportErrors(page, label);
  await page.goto(new URL(args.path, baseUrl).href, { waitUntil: "networkidle" });
  return page;
}

await rm(args.out, { recursive: true, force: true });
await mkdir(args.out, { recursive: true });
const browser = await chromium.launch();

try {
  for (const [version, baseUrl] of [["before", args.before], ["after", args.after]]) {
    for (const [screen, options] of Object.entries(SCREENS)) {
      const label = `${version}-${screen}`;
      const context = await browser.newContext(options);
      const page = await openPage(context, baseUrl, label);
      await flowModule.setup?.(page);
      const file = path.join(args.out, `${label}.png`);
      await page.screenshot({ path: file, fullPage: true });
      await context.close();
      console.log(`Saved ${file}`);
    }
  }

  const context = await browser.newContext({
    viewport: VIDEO_SIZE,
    recordVideo: { dir: args.out, size: VIDEO_SIZE },
  });
  const page = await openPage(context, args.after, "video");
  await flowModule.default(page);
  const video = page.video();
  await context.close();
  const file = path.join(args.out, "flow.webm");
  await video.saveAs(file);
  await video.delete();
  console.log(`Saved ${file}`);
} finally {
  await browser.close();
}
