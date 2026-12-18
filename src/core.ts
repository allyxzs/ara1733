// Rugby Set Piece Planner core: deterministic heuristics, zero dependencies.
export function clamp(v: number, lo: number, hi: number): number { return Math.max(lo, Math.min(hi, v)); }
export function absf(v: number): number { return Math.abs(v); }
export function maxf(a: number, b: number): number { return Math.max(a, b); }
export function minf(a: number, b: number): number { return Math.min(a, b); }
export const FIELD_DEFS: Record<string, {min:number,max:number,def:number}> = {"lineout_won": {"min": 0, "max": 20, "def": 9}, "lineout_total": {"min": 1, "max": 20, "def": 12}, "scrum_pct": {"min": 0, "max": 100, "def": 78}, "phases": {"min": 0, "max": 15, "def": 6}, "territory": {"min": 0, "max": 100, "def": 55}, "penalties": {"min": 0, "max": 20, "def": 8}};
export type Input = Record<string, number>;
export interface Metric { k: string; v: string; raw: number }
export interface Report { metrics: Metric[]; rows: {k:string,v:string}[]; chips: string[]; hero: {values:number[],labels:string[]}; score: number; recommendation: string }
export function demoInput(): Input {
  const o: Input = {}; for (const k in FIELD_DEFS) o[k] = FIELD_DEFS[k].def; return o;
}
export function analyze(raw: Input): Report {
  const inp = demoInput();
  for (const k in FIELD_DEFS) {
    const v = Number(raw?.[k]);
    inp[k] = clamp(Number.isFinite(v) ? v : FIELD_DEFS[k].def, FIELD_DEFS[k].min, FIELD_DEFS[k].max);
  }
  const lineout_won = inp.lineout_won;
  const lineout_total = inp.lineout_total;
  const scrum_pct = inp.scrum_pct;
  const phases = inp.phases;
  const territory = inp.territory;
  const penalties = inp.penalties;
  const lineout_pct = clamp(lineout_won/maxf(lineout_total,1.0)*100.0,0.0,100.0);
  const scrum = clamp(scrum_pct,0.0,100.0);
  const phase_pressure = clamp(phases*8.0+territory*0.3,0.0,100.0);
  const discipline = clamp(100.0-penalties*6.0,0.0,100.0);
  const score = clamp(lineout_pct*0.30+scrum*0.25+phase_pressure*0.25+discipline*0.20,0.0,100.0);
  const recommendation = penalties >= 12.0 ? "rec_warn" : score >= 72 ? "rec_high" : score >= 50 ? "rec_mid" : "rec_low";
  const metrics: Metric[] = [{k:"lineout_pct",v:lineout_pct.toFixed(0)+"%",raw:lineout_pct}, {k:"scrum",v:scrum.toFixed(0)+"%",raw:scrum}, {k:"phase_pressure",v:phase_pressure.toFixed(0)+"",raw:phase_pressure}, {k:"discipline",v:discipline.toFixed(0)+"",raw:discipline}];
  return { metrics,
    rows: [{k:"score",v:score.toFixed(1)},{k:"recommendation",v:"@"+recommendation}],
    chips: ["front_ball", "maul", "scrum_reset", "phase_width", "exit_kick"],
    hero: {values: metrics.map(m=>m.raw), labels: metrics.map(m=>m.k)},
    score, recommendation };
}
export const REC_TEXTS: Record<string, Record<string,string>> = {"en": {"rec_high": "Set piece is a weapon — call the maul and squeeze", "rec_mid": "Competitive platform — vary front and tail calls", "rec_low": "Simplify calls, secure your own ball first", "rec_warn": "Penalty count is bleeding territory — discipline reset"}, "pt": {"rec_high": "A formação fixa é uma arma — chame o maul e aperte", "rec_mid": "Plataforma competitiva — varie chamadas na frente e no fundo", "rec_low": "Simplifique as chamadas e garanta sua bola primeiro", "rec_warn": "O número de penalidades está sangrando território — reinicie a disciplina"}, "es": {"rec_high": "La formación fija es un arma — llama el maul y aprieta", "rec_mid": "Plataforma competitiva — varía llamadas al frente y al fondo", "rec_low": "Simplifica las llamadas y asegura tu balón primero", "rec_warn": "El conteo de penales sangra territorio — reinicia la disciplina"}};
export const METRIC_LABELS: Record<string, Record<string,string>> = {"en": {"lineout_pct": "Lineout success", "scrum": "Scrum success", "phase_pressure": "Phase pressure", "discipline": "Discipline"}, "pt": {"lineout_pct": "Sucesso no lineout", "scrum": "Sucesso no scrum", "phase_pressure": "Pressão de fases", "discipline": "Disciplina"}, "es": {"lineout_pct": "Éxito en el lineout", "scrum": "Éxito en la melé", "phase_pressure": "Presión de fases", "discipline": "Disciplina"}};
export const TITLES: Record<string,string> = {"en": "Rugby Set Piece Planner", "pt": "Planejador de Formações Fixas do Rúgbi", "es": "Planificador de Formaciones Fijas de Rugby"};
export function printReport(r: Report, lang: string): void {
  console.log(TITLES[lang] || TITLES.en);
  for (const m of r.metrics) console.log(`${(METRIC_LABELS[lang]||METRIC_LABELS.en)[m.k]}: ${m.v}`);
  console.log(`${lang === "en" ? "Score" : "Índice"}: ${r.score.toFixed(1)}/100`);
  const recWord = lang === "pt" ? "Recomendação" : lang === "es" ? "Recomendación" : "Recommendation";
  console.log(`${recWord}: ${(REC_TEXTS[lang]||REC_TEXTS.en)[r.recommendation]}`);
}
