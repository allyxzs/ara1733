# ARA 1733 — Planificador de Formaciones Fijas de Rugby

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1733 logo">

> Gana el lineout, domina las siguientes cinco fases.

## Qué hace

Planificación de lineout, melé y fases — local, privado, sin nube. Calcula: éxito en el lineout, éxito en la melé, presión de fases, disciplina — más un índice general, una recomendación y un menú de jugadas/notas.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (sin conexión, determinista)

```console
$ ./bin/ara1733 demo
Planificador de Formaciones Fijas de Rugby
Éxito en el lineout: 75%
Éxito en la melé: 78%
Presión de fases: 65
Disciplina: 52
Índice: 68.5/100
Recomendación: Plataforma competitiva — varía llamadas al frente y al fondo
```

## Cómo ejecutarlo

```console
./bin/ara1733 serve        # http://127.0.0.1:17330
./bin/ara1733 plan exemplo/rugby.json
./bin/ara1733 grafico assets/grafico.svg
./bin/ara1733 demo --lang es
make check
```

Solo local: el servidor escucha en `127.0.0.1:17330`. Sin llamadas de red, sin telemetría, sin dependencias — solo la biblioteca estándar de TypeScript. La interfaz web es totalmente trilingüe (selector EN/PT/ES, preferencia guardada en el navegador, inglés por defecto).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1733","porta":17330}` · `GET /api/demo` · `POST /api/plan` con el JSON de ejemplo.

## Pruebas

`make check` ejecuta la suite de pruebas (incluida la cobertura trilingüe de UI/README), regenera el gráfico y lo compara byte a byte, y ejecuta la demo más el comando principal con el ejemplo incluido.

## Privacidad

Todo corre en tu máquina. Tus datos nunca salen de `127.0.0.1`; la única preferencia guardada es el idioma de la interfaz en localStorage.

## Límites honestos

Deporte de contacto: técnica y seguridad primero — este planificador nunca sustituye a un entrenador cualificado ni atención médica. Los datos de la demo son ficticios y fijos (fecha de referencia 2026-12-18); los índices son heurísticas transparentes a partir de los datos que escribes, no mediciones de atletas o equipos reales.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
