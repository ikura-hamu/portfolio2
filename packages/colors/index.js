export const shared = {
  primary: "#0075c2",
  secondary: "#00b1ff",
  tertiary: "#e6f4f1",
  accent: "#eee8a9",
  ink: "#0d0d0d",
};

export const light = {
  ...shared,
  background: "#f8fcfb",
  foreground: shared.ink,
};

export const dark = {
  ...shared,
  background: "#011627",
  foreground: "#f4f7fb",
};
