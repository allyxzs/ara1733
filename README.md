# ARA 1733 — Rugby Set Piece Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1733 logo">

> Win the lineout, own the next five phases.

## What it does

Lineout, scrum and phase planning — local, private, no cloud. It computes: lineout success, scrum success, phase pressure, discipline — plus an overall score, a recommendation and a menu of plays/notes.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, deterministic)

```console
$ ./bin/ara1733 demo
Rugby Set Piece Planner
Lineout success: 75%
Scrum success: 78%
Phase pressure: 65
Discipline: 52
Score: 68.5/100
Recommendation: Competitive platform — vary front and tail calls
```

## Run it

```console
./bin/ara1733 serve        # http://127.0.0.1:17330
./bin/ara1733 plan exemplo/rugby.json
./bin/ara1733 grafico assets/grafico.svg
./bin/ara1733 demo --lang en
make check
```

Local only: the server binds to `127.0.0.1:17330`. No network calls, no telemetry, no dependencies — TypeScript standard library only. The web UI is fully trilingual (EN/PT/ES selector, preference saved in your browser, English by default).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1733","porta":17330}` · `GET /api/demo` · `POST /api/plan` with the example JSON.

## Tests

`make check` runs the test suite (including trilingual UI/README coverage), regenerates the chart and diffs it byte-for-byte, and runs the demo plus the main command on the bundled example.

## Privacy

Everything runs on your machine. Your data never leaves `127.0.0.1`; the only stored preference is the UI language in localStorage.

## Honest limits

Contact sport: technique and safety come first — this planner never replaces qualified coaching or medical care. Demo data is fictional and fixed (reference date 2026-12-18); scores are transparent heuristics from the inputs you type, not measurements of real athletes or teams.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
