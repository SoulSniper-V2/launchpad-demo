// A zero-dependency web server, so the demo starts in seconds.
import { createServer } from "node:http";
import os from "node:os";

const port = Number(process.env.PORT) || 3000;
const started = Date.now();

const page = () => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hello from a boat sandbox</title>
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#070b14;color:#e8edf6;
       font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
  .card{max-width:560px;padding:32px;border:1px solid #1e2a42;border-radius:14px;background:#0d1422}
  h1{margin:0 0 8px;font-size:30px} .m{color:#8b97ad} code{color:#5eead4}
  dl{display:grid;grid-template-columns:max-content 1fr;gap:4px 18px;margin:18px 0 0} dt{color:#8b97ad}
</style></head><body><div class="card">
  <h1>It runs. ⛵</h1>
  <p class="m">This page is served from a boat sandbox that was started by the <b>Run on boat</b> button,
  on the account of whoever clicked it.</p>
  <dl>
    <dt>Host</dt><dd><code>${os.hostname()}</code></dd>
    <dt>Node</dt><dd><code>${process.version}</code></dd>
    <dt>CPUs</dt><dd><code>${os.cpus().length} × ${os.cpus()[0]?.model.trim() ?? "?"}</code></dd>
    <dt>Memory</dt><dd><code>${(os.totalmem() / 2 ** 30).toFixed(1)} GB</code></dd>
    <dt>Up for</dt><dd><code>${Math.round((Date.now() - started) / 1000)} s</code></dd>
  </dl>
  <p class="m" style="margin-top:22px">Add the button to your own repo:
  <a style="color:#5eead4" href="https://run-on-boat.vercel.app">run-on-boat.vercel.app</a></p>
</div></body></html>`;

createServer((req, res) => {
  if (req.url === "/health") return res.end("ok");
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(page());
}).listen(port, "0.0.0.0", () => console.log(`Listening on http://0.0.0.0:${port}`));
