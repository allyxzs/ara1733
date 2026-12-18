import { analyze, demoInput, clamp } from "./core.ts";
export function graficoSvg(): string {
  const r = analyze(demoInput());
  const labels = ["Lineout success", "Scrum success", "Phase pressure", "Discipline"];
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="360" viewBox="0 0 760 360"><rect width="760" height="360" rx="24" fill="#1a0712"/><text x="40" y="42" fill="#f472b6" font-size="22" font-weight="800">ARA 1733 — Rugby Set Piece Planner (demo)</text>`;
  r.metrics.forEach((m, i) => {
    const scale = m.raw > 100 ? 10 : 1;
    const w = clamp(m.raw/scale*5.6, 4, 560);
    const y = 70 + i*62;
    out += `<text x="40" y="${y+18}" fill="#cbd5e1" font-size="16">${labels[i]}</text><rect x="40" y="${y+26}" width="${w.toFixed(1)}" height="20" rx="10" fill="#f472b6"/><text x="${(52+w).toFixed(1)}" y="${y+42}" fill="#f4f7f5" font-size="16" font-weight="700">${m.v}</text>`;
  });
  out += `<text x="40" y="340" fill="#94a3b8" font-size="14">score ${r.score.toFixed(1)}/100 · deterministic offline demo · 2026-12-18</text></svg>\n`;
  return out;
}
