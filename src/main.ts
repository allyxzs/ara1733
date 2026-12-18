import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoInput, printReport } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2);
function langOf(): string {
  const i = args.indexOf("--lang");
  const l = i >= 0 ? args[i+1] : "en";
  return ["en","pt","es"].includes(l) ? l : "en";
}
const lang = langOf();
switch (args[0]) {
  case "--version": case "version": console.log("ara1733 1.0.0"); break;
  case "demo": printReport(analyze(demoInput()), lang); break;
  case "plan": {
    if (!args[1]) { console.error("usage: ara1733 plan <file.json>"); process.exit(1); }
    const inp = {...demoInput(), ...JSON.parse(readFileSync(args[1], "utf8"))};
    printReport(analyze(inp), lang); break;
  }
  case "grafico":
    if (args[1]) { writeFileSync(args[1], graficoSvg()); console.log("wrote " + args[1]); }
    else process.stdout.write(graficoSvg());
    break;
  case "serve": serve(); break;
  default:
    console.error("usage: ara1733 <demo [--lang en|pt|es]|plan <file.json>|grafico [out.svg]|serve|--version>");
    process.exit(1);
}
