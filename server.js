// A zero-dependency web server, so the demo starts in seconds.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import os from "node:os";

const port = Number(process.env.PORT) || 3000;
const started = Date.now();

// The commit this copy runs, read straight from .git: proof of which
// version (or which pull request) is live.
const commit = (() => {
  const git = (f) => readFileSync(new URL(`./.git/${f}`, import.meta.url), "utf8");
  try {
    const head = git("HEAD").trim();
    if (/^[0-9a-f]{40}$/.test(head)) return head.slice(0, 7);
    const ref = head.replace(/^ref: /, "");
    try {
      return git(ref).trim().slice(0, 7);
    } catch {
      const line = git("packed-refs").split("\n").find((l) => l.endsWith(` ${ref}`));
      return line ? line.slice(0, 7) : "unknown";
    }
  } catch {
    return "unknown";
  }
})();

const page = () => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hello from a sandbox</title>
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fbfaf6;color:#10162a;
       font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
  .card{max-width:620px;padding:44px;border:1px solid #e6e2d8;border-radius:18px;background:#fff;
        box-shadow:0 40px 80px -48px rgba(29,47,140,.45)}
  h1{margin:0 0 12px;font-size:64px;line-height:1;letter-spacing:-.04em;color:#2d43c6} .m{color:#5d6478} code{color:#2d43c6}
  dl{display:grid;grid-template-columns:max-content 1fr;gap:4px 18px;margin:22px 0 0} dt{color:#5d6478}
</style></head><body><div class="card">
  <h1>It runs. ⛵</h1>
  <p class="m">This page is served from a sandbox that the <b>Run on boat</b> button started on the boat or
  instabox account of whoever clicked it.</p>
  <dl>
    <dt>Commit</dt><dd><code>${commit}</code></dd>
    <dt>Host</dt><dd><code>${os.hostname()}</code></dd>
    <dt>Node</dt><dd><code>${process.version}</code></dd>
    <dt>CPUs</dt><dd><code>${os.cpus().length} × ${os.cpus()[0]?.model.trim() ?? "?"}</code></dd>
    <dt>Memory</dt><dd><code>${(os.totalmem() / 2 ** 30).toFixed(1)} GB</code></dd>
    <dt>Up for</dt><dd><code>${Math.round((Date.now() - started) / 1000)} s</code></dd>
  </dl>
  <p class="m" style="margin-top:22px">Add the button to your own repo:
  <a style="color:#2d43c6" href="https://run-on-boat.vercel.app">run-on-boat.vercel.app</a></p>
</div></body></html>`;

createServer((req, res) => {
  if (req.url === "/health") return res.end("ok");
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(page());
}).listen(port, "0.0.0.0", () => console.log(`Listening on http://0.0.0.0:${port}`));
