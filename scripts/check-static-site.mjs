import { existsSync, readFileSync } from "node:fs";

const htmlFiles = ["index.html", "contact.html", "skills.html"];
const failures = [];

for (const htmlFile of htmlFiles) {
  const html = readFileSync(htmlFile, "utf8");
  const references = html.matchAll(/(?:href|src)="([^"]+)"/g);

  for (const [, reference] of references) {
    if (/^(?:https?:|mailto:|#)/.test(reference)) continue;

    const localPath = reference.split(/[?#]/, 1)[0];
    if (localPath && !existsSync(localPath)) {
      failures.push(`${htmlFile}: missing ${localPath}`);
    }
  }

  if (/shopify/i.test(html)) {
    failures.push(`${htmlFile}: contains outdated Shopify positioning`);
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Static site references are valid.");
