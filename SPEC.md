# SPEC - JARVIS

## Scopo
Assistente personale locale di Light: ricorda fatti, li ritrova con ricerca full-text, indicizza note Obsidian e risponde tramite un modello locale. Nessun dato lascia la macchina.

## Funzionalita
- `ricorda <testo>`: salva una memoria.
- `cerca <testo>`: ricerca FTS5 (max 20 risultati, piu recenti prima).
- `indicizza`: importa i `.md` del vault (primi 12000 caratteri) escludendo `05 Finanze`, `06 Privato`, `.obsidian`, `.git`.
- `chiedi <testo>`: interroga Ollama (`/api/chat`, senza streaming).
- `stato`, `aiuto`, `esci`.

## Architettura
Processo Node.js unico, ESM, TypeScript strict.
- `src/index.ts`: ciclo readline e dispatch dei comandi.
- `src/db.ts`: apertura SQLite (WAL, `secure_delete`), `remember`, `search`, `count`.
- `src/indexer.ts`: visita ricorsiva del vault e inserimento come memorie con sorgente `obsidian`.
- `src/llm.ts`: client HTTP verso Ollama.

## Flussi
1. Comando -> `index.ts` -> db/indexer/llm -> risposta a terminale.
2. `ricorda`: INSERT in `memories` + INSERT in `memories_fts` (indice esterno).

## Dati
SQLite in `JARVIS_DATA_DIR/jarvis.db`: tabella `memories(id, text, source, created_at)` e tabella virtuale FTS5 `memories_fts(text, source)` con `content='memories'`.

## Interfacce
Terminale; HTTP verso Ollama (`OLLAMA_URL`). Variabili: vedi README.

## Stack (versioni al 2026-10)
Node.js 26 LTS (richiesto >=24), TypeScript 7.0, tsx 4.23, sqlite3 6.0, sqlite 5.1, dotenv 18, zod 4.6, vitest 5.0. CI: actions/checkout 7.0.1, actions/setup-node 7.1.0 (fissate per SHA).

## Sicurezza
Nessun segreto nel database o nel vault; `.env` ignorato da git; cartelle private escluse dall'indice; azioni esterne future solo con conferma esplicita. Vedi SECURITY.md.

## Limiti noti
- `cerca` passa il testo a `MATCH`: la sintassi FTS5 speciale (es. trattini) puo dare errore.
- `indicizza` reinserisce le note a ogni esecuzione (duplicati).
- Bot Telegram/Discord e listener vocale non implementati; `zod` ancora non usato.
- `indicizza` non esclude per percorso relativo: una cartella con lo stesso nome a qualsiasi livello viene saltata.

## Roadmap
1. Indicizzazione incrementale senza duplicati.
2. Escape della query FTS.
3. Connettori Telegram/Discord con lista utenti ammessi.
4. Listener vocale con wake word.
5. Conferma esplicita per azioni esterne.
