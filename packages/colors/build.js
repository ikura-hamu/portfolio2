import { writeFileSync } from "node:fs";
import { shared, light, dark } from "./index.js";

function block(selector, palette) {
  const declarations = Object.entries(palette)
    .map(([key, value]) => `  --ikura-hamu-${key}: ${value};`)
    .join("\n");
  return `${selector} {\n${declarations}\n}\n`;
}

const overrides = Object.fromEntries(
  Object.entries(dark).filter(([key, value]) => light[key] !== value),
);

const banner = "/* Generated from index.js */\n";
writeFileSync(
  new URL("colors.css", import.meta.url),
  banner +
    block(":root", light) +
    "\n" +
    block(':root[data-theme="dark"]', overrides),
);

const utilities = Object.keys(light).map(
  (key) => `  --color-ikura-hamu-${key}: var(--ikura-hamu-${key});`,
);
writeFileSync(
  new URL("tailwind.css", import.meta.url),
  banner +
    '@import "./colors.css";\n\n' +
    `@theme inline {\n${utilities.join("\n")}\n}\n`,
);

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
