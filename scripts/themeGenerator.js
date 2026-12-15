// Generates themes/eoconline/assets/css/generated-theme.css (a Tailwind 4 @theme block)
// from data/theme.json. Replaces the Tailwind 3 tailwind.config.js, keeping its token
// names (text-dark, bg-theme-light, darkmode-*, ...) so the templates need no changes.
// Runs before every build (package.json "build"/"preview"); the output is committed too,
// so a bare `hugo` build works.

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const theme = JSON.parse(fs.readFileSync(path.join(root, "data/theme.json"), "utf8"));
const outFile = path.join(root, "themes/eoconline/assets/css/generated-theme.css");

const lines = [];
const add = (name, value) => {
  if (value !== undefined && value !== null && String(value).trim() !== "") {
    lines.push(`  --${name}: ${value};`);
  }
};

// Breakpoints: Tailwind 4 defaults, except sm (540px, as in the old config).
add("breakpoint-sm", "540px");

// Colors (same names as the old tailwind.config.js)
for (const [prefix, set] of [["color-", theme.colors.default], ["color-darkmode-", theme.colors.darkmode]]) {
  add(prefix + "text", set.text_color.default);
  add(prefix + "light", set.text_color.light);
  add(prefix + "dark", set.text_color.dark);
  add(prefix + "primary", set.theme_color.primary);
  add(prefix + "secondary", set.theme_color.secondary);
  add(prefix + "body", set.theme_color.body);
  add(prefix + "border", set.theme_color.border);
  add(prefix + "theme-light", set.theme_color.theme_light);
  add(prefix + "theme-dark", set.theme_color.theme_dark);
}

// Font families: "Heebo:wght@400;600" -> "Heebo"
const family = (spec, type) =>
  spec ? `"${spec.split(":")[0].replace(/\+/g, " ")}", ${type || "sans-serif"}` : undefined;
add("font-primary", family(theme.fonts.font_family.primary, theme.fonts.font_family.primary_type));
add("font-secondary", family(theme.fonts.font_family.secondary, theme.fonts.font_family.secondary_type));

// Font sizes: modular scale, as before. Tailwind 3 string sizes set no line-height;
// "initial" removes Tailwind 4's default line-height for text-base so it matches.
const base = Number(String(theme.fonts.font_size.base).replace("px", ""));
const scale = Number(theme.fonts.font_size.scale);
add("text-base", base + "px");
add("text-base--line-height", "initial");
add("text-base-sm", base * 0.8 + "px");
let size = scale;
const sizes = {};
for (const h of ["h6", "h5", "h4", "h3", "h2", "h1"]) {
  sizes[h] = size;
  size *= scale;
}
for (const h of ["h1", "h2", "h3", "h4", "h5", "h6"]) {
  add("text-" + h, +sizes[h].toFixed(6) + "rem");
  if (["h1", "h2", "h3"].includes(h)) add(`text-${h}-sm`, +(sizes[h] * 0.9).toFixed(6) + "rem");
}

const css = `/* Generated from data/theme.json by scripts/themeGenerator.js. Do not edit. */

@theme {
${lines.join("\n")}
}
`;

if (!fs.existsSync(outFile) || fs.readFileSync(outFile, "utf8") !== css) {
  fs.writeFileSync(outFile, css);
  console.log("themeGenerator: wrote " + path.relative(root, outFile));
}
