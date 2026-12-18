import { createServer } from "node:http";
import { analyze, demoInput } from "./core.ts";
import { PAGE } from "./pagina.ts";
export function healthJson(): string { return '{"ok":true,"agente":"ara1733","porta":17330}'; }
export function handle(method: string, path: string, body: string): [number, string, string] {
  if (method === "GET" && path === "/") return [200, "text/html; charset=utf-8", PAGE];
  if (method === "GET" && path === "/api/health") return [200, "application/json", healthJson()];
  if (method === "GET" && path === "/api/demo") return [200, "application/json", JSON.stringify(analyze(demoInput()))];
  if (method === "POST" && path === "/api/plan") {
    let inp = demoInput();
    try { inp = {...inp, ...JSON.parse(body || "{}")}; } catch { return [400, "application/json", '{"error":"invalid JSON"}']; }
    return [200, "application/json", JSON.stringify(analyze(inp))];
  }
  return [404, "application/json", '{"error":"not found"}'];
}
export function serve(): void {
  createServer((req, res) => {
    let body = "";
    req.on("data", c => body += c);
    req.on("end", () => {
      const path = (req.url || "/").split("?")[0];
      const [code, ctype, payload] = handle(req.method || "GET", path, body);
      res.writeHead(code, {"Content-Type": ctype});
      res.end(payload);
    });
  }).listen(17330, "127.0.0.1", () =>
    console.log("ARA 1733 Rugby Set Piece Planner at http://127.0.0.1:17330"));
}
