// GitHub Pages serves /x/ from x/index.html, but the static export writes x.html.
// Copy every page whose URL ends in a slash: /ro/, and every guides index and guide in every language.
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const copies = [];

function copyToIndex(htmlFile) {
  const dir = htmlFile.slice(0, -".html".length);
  mkdirSync(dir, { recursive: true });
  copyFileSync(htmlFile, join(dir, "index.html"));
  copies.push(dir);
}

copyToIndex(join(OUT, "ro.html"));

/** Every guides.html and guides/<slug>.html under out/, at any depth. */
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (name === "_next") continue;
      if (name === "guides") {
        for (const file of readdirSync(path)) {
          if (file.endsWith(".html") && file !== "index.html") copyToIndex(join(path, file));
        }
      } else {
        walk(path);
      }
    } else if (name === "guides.html") {
      copyToIndex(path);
    }
  }
}

walk(OUT);
if (!existsSync(join(OUT, "guides", "index.html"))) throw new Error("postbuild: out/guides/index.html missing");
console.log(`postbuild: ${copies.length} pages copied to <path>/index.html`);
