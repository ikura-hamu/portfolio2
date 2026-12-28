import { writeFileSync } from "node:fs";
import { light, dark } from "./index.js";

function block(selector, palette) {
  const declarations = Object.entries(palette)
    .map(([key, value]) => `  --color-${key}: ${value};`)
    .join("\n");
  return `${selector} {\n${declarations}\n}\n`;
}

const overrides = Object.fromEntries(
  Object.entries(dark).filter(([key, value]) => light[key] !== value),
);

for (const [file, selector] of [
  ["colors.css", ":root"],
  ["tailwind.css", "@theme static"],
]) {
  writeFileSync(
    new URL(file, import.meta.url),
    "/* Generated from index.js */\n" +
      block(selector, light) +
      "\n" +
      block(':root[data-theme="dark"]', overrides),
  );
}
