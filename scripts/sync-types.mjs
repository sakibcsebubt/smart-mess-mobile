// Copies the API types and formatting from smart-mess-frontend, so both apps read the API the same way.
import { writeFileSync } from "node:fs";

for (const file of ["types.ts", "format.ts"]) {
  const response = await fetch(`https://raw.githubusercontent.com/sakibcsebubt/smart-mess-frontend/main/src/lib/${file}`);
  if (!response.ok) throw new Error(`Could not download ${file}: ${response.status}`);
  writeFileSync(new URL(`../src/${file}`, import.meta.url), await response.text());
}
