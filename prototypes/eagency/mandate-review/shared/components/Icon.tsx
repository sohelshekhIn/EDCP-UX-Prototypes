// Material Symbols icons, stored in shared/icons so they work offline.
// To add one: save its SVG from https://fonts.google.com/icons in that folder and use the file name here.

const iconFiles = import.meta.glob<string>("../icons/*.svg", { query: "?raw", import: "default", eager: true });

/** Decoration only, so screen readers skip it. Always put words next to it, or an aria-label on the button. */
export function Icon({ name }: { name: string }) {
  const svg = iconFiles[`../icons/${name}.svg`];
  if (!svg) throw new Error(`There is no icon file named "${name}.svg" in shared/icons.`);
  return <span className="icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
