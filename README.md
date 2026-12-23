# JARVIS

![Linguaggio](https://img.shields.io/badge/Linguaggio-TypeScript-3178C6?logo=typescript&logoColor=white) ![Versione](https://img.shields.io/badge/versione-0.1.0-blue) ![Licenza](https://img.shields.io/badge/licenza-proprietaria-red)

Assistente personale di Light: memoria locale su SQLite con ricerca full-text, indicizzazione di un vault Obsidian e domande a un modello locale (Ollama), tramite terminale interattivo. Specifica completa in [SPEC.md](SPEC.md).

## Stato attuale

- Versione 0.1.0 (`package.json`): nucleo da terminale con memoria, ricerca, indicizzazione e domande a Ollama.
- Canali Telegram/Discord e voce non sono ancora implementati: le variabili dedicate sono riservate ([ROADMAP.md](ROADMAP.md)).
- Repository privato con licenza proprietaria ([LICENSE](LICENSE)).
- CI su GitLab (`.gitlab-ci.yml`): lint, audit, test e build.

## Requisiti

- Node.js 26 o superiore (vedi `engines` in `package.json` e `.nvmrc`) e npm
- Opzionale: [Ollama](https://ollama.com) per il comando `chiedi`

## Installazione

```bash
npm ci            # oppure npm install
cp .env.example .env
```

npm 11+ blocca gli script di installazione: `package.json` contiene `allowScripts` per `esbuild`.

## Uso

```bash
npm run dev       # avvio in sviluppo (tsx)
npm run build && npm start   # build e avvio da dist/
```

Comandi nel terminale: `aiuto`, `stato`, `indicizza`, `ricorda <testo>`, `cerca <testo>`, `chiedi <testo>`, `esci`.

## Configurazione

Variabili d'ambiente (file `.env`, vedi `.env.example`):

| Variabile | Uso |
|---|---|
| `JARVIS_NAME` | nome mostrato nel terminale |
| `JARVIS_DATA_DIR` | cartella del database SQLite (default `./data`) |
| `JARVIS_VAULT_PATH` | vault Obsidian da indicizzare |
| `OLLAMA_URL`, `OLLAMA_MODEL` | endpoint e modello locale |
| `TELEGRAM_BOT_TOKEN`, `DISCORD_BOT_TOKEN`, `JARVIS_ALLOWED_USERS`, `WAKE_WORD` | riservate ai canali futuri, non ancora usate |

## Test e qualità

```bash
npm run lint      # tsc --noEmit (strict)
npm run build
npm test          # vitest
npm audit
```

La CI GitLab (`.gitlab-ci.yml`) esegue gli stessi passi a ogni push: installazione, lint, audit, test e build. Dettagli in [docs/TESTING.md](docs/TESTING.md).

## Architettura

Processo Node.js unico, ESM, TypeScript strict: vedi [ARCHITECTURE.md](ARCHITECTURE.md) e le [decisioni architetturali](docs/adr/).

## Deploy

Nessun deploy: è un'applicazione locale. Per eseguirla su un'altra macchina: `npm ci && npm run build && npm start` con il proprio `.env`.

## Documentazione

- [Indice della documentazione](docs/README.md)
- [Domande frequenti](FAQ.md)
- [Risoluzione dei problemi](TROUBLESHOOTING.md)
- [Glossario](GLOSSARY.md)
- [Changelog](CHANGELOG.md)
- [Roadmap](ROADMAP.md)

## Contribuire

Vedi [CONTRIBUTING.md](CONTRIBUTING.md).

## Sicurezza

Vedi [SECURITY.md](SECURITY.md). Il database e `.env` non vanno mai committati; l'indice esclude `05 Finanze/` e `06 Privato/`.

## Licenza

Nessuna licenza pubblica: repository privato, tutti i diritti riservati. Vedi [LICENSE](LICENSE).
