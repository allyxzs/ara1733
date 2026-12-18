# ARA 1733 — Planejador de Formações Fixas do Rúgbi

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1733 logo">

> Vença o lineout, domine as próximas cinco fases.

## O que faz

Planejamento de lineout, scrum e fases — local, privado, sem nuvem. Calcula: sucesso no lineout, sucesso no scrum, pressão de fases, disciplina — mais um índice geral, uma recomendação e um cardápio de jogadas/notas.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, determinística)

```console
$ ./bin/ara1733 demo
Planejador de Formações Fixas do Rúgbi
Sucesso no lineout: 75%
Sucesso no scrum: 78%
Pressão de fases: 65
Disciplina: 52
Índice: 68.5/100
Recomendação: Plataforma competitiva — varie chamadas na frente e no fundo
```

## Como rodar

```console
./bin/ara1733 serve        # http://127.0.0.1:17330
./bin/ara1733 plan exemplo/rugby.json
./bin/ara1733 grafico assets/grafico.svg
./bin/ara1733 demo --lang pt
make check
```

Só local: o servidor escuta em `127.0.0.1:17330`. Sem chamadas de rede, sem telemetria, sem dependências — só a biblioteca padrão de TypeScript. A interface web é totalmente trilíngue (seletor EN/PT/ES, preferência salva no navegador, inglês por padrão).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1733","porta":17330}` · `GET /api/demo` · `POST /api/plan` com o JSON de exemplo.

## Testes

`make check` roda a suíte de testes (incluindo cobertura trilíngue de UI/README), regenera o gráfico e compara byte a byte, e executa a demo mais o comando principal no exemplo incluído.

## Privacidade

Tudo roda na sua máquina. Seus dados nunca saem de `127.0.0.1`; a única preferência guardada é o idioma da interface no localStorage.

## Limites honestos

Esporte de contato: técnica e segurança primeiro — este planejador nunca substitui treinador qualificado ou cuidado médico. Os dados da demo são fictícios e fixos (data de referência 2026-12-18); os índices são heurísticas transparentes a partir dos dados que você digita, não medições de atletas ou times reais.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
