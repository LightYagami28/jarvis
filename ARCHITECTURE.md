# Architettura

Processo Node.js unico, ESM, TypeScript strict.

| File | Ruolo |
|---|---|
| `src/index.ts` | Terminale: smista i comandi a db, indexer e llm |
| `src/db.ts` | SQLite (`node:sqlite`): tabella `memories` e indice FTS5 `memories_fts` |
| `src/indexer.ts` | Importa i `.md` del vault tramite `remember` |
| `src/llm.ts` | Client HTTP verso Ollama |
| `src/config.ts` | Configurazione tipizzata e validata da variabili d'ambiente (`loadConfig`, `ConfigError`) |
| `src/logger.ts` | Logging strutturato JSON con filtro per livello e oscuramento delle chiavi sensibili |
| `test/*.test.ts` | Test vitest (`jarvis`, `config`, `logger`) |

`config.ts` e `logger.ts` sono la base per i futuri connettori: il terminale
(`index.ts`) legge ancora direttamente `process.env`.

## Flussi

1. Comando nel terminale: `index.ts` lo smista e stampa la risposta.
2. `ricorda`: `INSERT` in `memories` e in `memories_fts`; testo e sorgente identici non si duplicano.
3. `cerca`: ogni termine diventa una frase FTS5 tra virgolette (la sintassi speciale è testo); massimo
   20 risultati, i più recenti prima.
4. `indicizza`: importa il vault escludendo le cartelle private.
5. `chiedi`: invia il testo a Ollama.

Dati: `JARVIS_DATA_DIR/jarvis.db`, tabella `memories(id, text, source, created_at)`.
