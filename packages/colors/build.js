import { writeFileSync } from "node:fs";
import { shared, light, dark } from "./index.js";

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

const types = Object.entries({ shared, light, dark }).map(([name, colors]) => {
  const fields = Object.entries(colors).map(
    ([key, value]) => `  readonly ${key}: "${value}";`,
  );
  return `export declare const ${name}: {\n${fields.join("\n")}\n};`;
});
writeFileSync(
  new URL("index.d.ts", import.meta.url),
  "// Generated from index.js\n" + types.join("\n\n") + "\n",
);
