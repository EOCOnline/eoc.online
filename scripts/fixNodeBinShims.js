// Hugo's css.TailwindCSS (and css.PostCSS) transform locates the "tailwindcss"
// binary in node_modules/.bin and only recognizes it as a Node.js script if
// it's a symlink to a .js file, or the file itself starts with a Node.js
// shebang. npm satisfies this by symlinking node_modules/.bin/tailwindcss
// straight to @tailwindcss/cli's entry file, but pnpm instead writes a POSIX
// shell wrapper that sets NODE_PATH before exec-ing node. Hugo's fallback
// parser for that wrapper format picks up the NODE_PATH assignment instead
// of the real entry point, so the build fails with:
//   binary "tailwindcss" is not a Node.js script
// This is an open upstream bug: https://github.com/gohugoio/hugo/issues/14852
//
// Run after every install (see package.json "postinstall") to replace
// pnpm's shim with a symlink to the real entry point, matching what npm
// produces and what Hugo expects.

const fs = require("fs");
const path = require("path");

const bins = [{ name: "tailwindcss", pkg: "@tailwindcss/cli" }];

for (const { name, pkg } of bins) {
  const binDir = path.join(__dirname, "..", "node_modules", ".bin");
  const shimPath = path.join(binDir, name);

  if (!fs.existsSync(shimPath)) continue;

  let pkgJsonPath;
  try {
    pkgJsonPath = require.resolve(`${pkg}/package.json`);
  } catch {
    continue;
  }

  const pkgDir = path.dirname(pkgJsonPath);
  const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, "utf8"));
  const binField = typeof pkgJson.bin === "string" ? pkgJson.bin : pkgJson.bin[name];
  const entry = path.join(pkgDir, binField);

  if (!fs.existsSync(entry)) {
    console.warn(`fixNodeBinShims: entry point not found for "${name}" (${entry}), skipping`);
    continue;
  }

  fs.rmSync(shimPath, { force: true });

  try {
    fs.symlinkSync(path.relative(binDir, entry), shimPath);
  } catch (err) {
    // Symlinks need Developer Mode or admin rights on Windows; fall back to
    // a plain copy so local installs don't break. CI (Linux) always hits
    // the symlink path above, which is what Hugo actually needs.
    fs.copyFileSync(entry, shimPath);
    fs.chmodSync(shimPath, 0o755);
  }

  // On Windows Hugo runs the .CMD wrapper, and trips over pnpm's NODE_PATH
  // block in it the same way. Replace it with a plain npm-style wrapper.
  const cmdPath = path.join(binDir, `${name}.CMD`);
  if (process.platform === "win32" && fs.existsSync(cmdPath)) {
    // Point at node_modules/<pkg>/..., not the .pnpm store path: Hugo's
    // parser doesn't accept the store path's "@" and "_" segments.
    const rel = path.join("..", pkg, binField);
    fs.writeFileSync(cmdPath, `@ECHO off\r\nnode "%~dp0\\${rel}" %*\r\n`);
  }
}
