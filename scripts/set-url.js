const fs = require("fs");
const path = require("path");

const url = process.argv[2];
if (!url) {
  console.error("Usage: npm run set-url -- <your-github-pages-url>");
  console.error("Example: npm run set-url -- https://yourname.github.io/sip-calculator");
  process.exit(1);
}

const cleanUrl = url.replace(/\/+$/, "");
const manifestPath = path.join(__dirname, "..", "manifest.xml");
let manifest = fs.readFileSync(manifestPath, "utf8");

const oldUrlPattern = /https:\/\/localhost:3000/g;
const currentCustomPattern = /https:\/\/[a-zA-Z0-9._-]+\.github\.io\/[a-zA-Z0-9._-]+/g;

const replacements = (manifest.match(oldUrlPattern) || []).length +
                     (manifest.match(currentCustomPattern) || []).length;

manifest = manifest.replace(oldUrlPattern, cleanUrl);
manifest = manifest.replace(currentCustomPattern, cleanUrl);

fs.writeFileSync(manifestPath, manifest, "utf8");
console.log(`Updated ${replacements} URLs in manifest.xml to: ${cleanUrl}`);
