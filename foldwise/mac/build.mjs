// Builds Engineerish for Mac.
//   node build.mjs --stage   only copy the web app into ./app (for `npm start`)
//   node build.mjs           stage, make the icon, package for Apple silicon and Intel, sign ad hoc, zip into ./dist
// Signing needs rcodesign (https://github.com/indygreg/apple-platform-rs) on PATH or in $RCODESIGN when building off a Mac;
// on a Mac the packager signs ad hoc by itself.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { packager } from "@electron/packager";
import png2icons from "png2icons";

const here = path.dirname(new URL(import.meta.url).pathname);
const web = path.join(here, "../web"), app = path.join(here, "app"), dist = path.join(here, "dist");
const run = (cmd, args, opt = {}) => execFileSync(cmd, args, { stdio: "inherit", ...opt });

// 1. the web app, rebuilt from source, plus its fonts and libraries and this week's ideas
run("python3", ["src/assemble.py"], { cwd: web });
fs.rmSync(app, { recursive: true, force: true });
fs.mkdirSync(app, { recursive: true });
fs.copyFileSync(path.join(web, "index.html"), path.join(app, "index.html"));
fs.cpSync(path.join(web, "vendor"), path.join(app, "vendor"), { recursive: true });
fs.copyFileSync(path.join(here, "../feed/concepts.json"), path.join(app, "feed.json"));
if (process.argv.includes("--stage")) process.exit(0);

// 2. the icon
const icns = path.join(here, "dist-icon.icns");
fs.writeFileSync(icns, png2icons.createICNS(fs.readFileSync(path.join(here, "../brand/icon-1024.png")), png2icons.BICUBIC, 0));

// 3. package, sign and zip each architecture
fs.rmSync(dist, { recursive: true, force: true });
const { version } = JSON.parse(fs.readFileSync(path.join(here, "package.json"), "utf8"));
const paths = await packager({
  dir: here, out: dist, platform: "darwin", arch: ["arm64", "x64"], overwrite: true,
  name: "Engineerish", executableName: "Engineerish", appBundleId: "app.foldwise.mac" /* kept from the old name so macOS treats it as the same app */, appCategoryType: "public.app-category.education",
  appVersion: version, buildVersion: version, icon: icns, asar: true, prune: true,
  ignore: [/^\/dist/, /^\/dist-icon/, /^\/build\.mjs$/, /^\/README/, /^\/\.gitignore$/],
  appCopyright: "Engineerish", darwinDarkModeSupport: false,
});
const rcodesign = process.env.RCODESIGN || "rcodesign";
for (const p of paths) {
  const appPath = path.join(p, "Engineerish.app");
  if (process.platform !== "darwin") run(rcodesign, ["sign", appPath]); // ad hoc: Apple silicon refuses unsigned apps
  const arch = p.includes("arm64") ? "apple-silicon" : "intel";
  const zip = path.join(dist, `Engineerish-${version}-mac-${arch}.zip`);
  run("zip", ["-qry", zip, "Engineerish.app"], { cwd: p }); // -y keeps the framework symlinks intact
  console.log("built", zip);
}
fs.rmSync(icns);
