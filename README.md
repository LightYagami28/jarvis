# JARVIS
![CI](https://github.com/LightYagami28/jarvis/actions/workflows/ci.yml/badge.svg) ![License](https://img.shields.io/github/license/LightYagami28/jarvis) ![Stars](https://img.shields.io/github/stars/LightYagami28/jarvis)

Assistente personale di Light: memoria locale su SQLite con ricerca full-text, indicizzazione di un vault Obsidian e domande a un modello locale (Ollama), tramite terminale interattivo. Specifica completa in [SPEC.md](SPEC.md).

## Requisiti

- Node.js 24 o superiore (testato con 26 LTS) e npm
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

La CI (`.github/workflows/ci.yml`) esegue gli stessi passi a ogni push su `main` e a ogni PR.

## Deploy

Nessun deploy: è un'applicazione locale. Per eseguirla su un'altra macchina: `npm ci && npm run build && npm start` con il proprio `.env`.

## Sicurezza

Vedi [SECURITY.md](SECURITY.md). Il database e `.env` non vanno mai committati; l'indice esclude `05 Finanze/` e `06 Privato/`.

## Contribuire

Vedi [CONTRIBUTING.md](CONTRIBUTING.md).

## Licenza

Nessuna licenza pubblica: repository privato, tutti i diritti riservati.


## Documentazione

- [Indice della documentazione](docs/README.md)
- [Architettura](ARCHITECTURE.md)
- [Roadmap](ROADMAP.md)
