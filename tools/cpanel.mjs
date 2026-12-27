// Builds the frontend for cPanel's public_html, calling the backend on Vercel, and zips it.
import { build } from "vite";
import { copyFileSync, readdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";

process.env.VITE_API_ORIGIN ??= "https://spa-connect-nepal.vercel.app";
const out = "dist/cpanel", zip = "dist/spa-connect-cpanel.zip";
await build({ build: { outDir: out, emptyOutDir: true } });
copyFileSync("tools/cpanel.htaccess", `${out}/.htaccess`);
rmSync(zip, { force: true });
// Windows ships bsdtar, which writes zips; Git Bash's own tar does not.
if (process.platform === "win32") execFileSync(`${process.env.SystemRoot}\\System32\\tar.exe`, ["-a", "-cf", zip, "-C", out, ...readdirSync(out)]);
else execFileSync("zip", ["-qr", "../spa-connect-cpanel.zip", "."], { cwd: out });
console.log(`Ready to upload: ${zip}`);
