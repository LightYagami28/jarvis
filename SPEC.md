# SPEC: JARVIS

## Obiettivo

JARVIS è finito (nucleo terminale) quando un assistente locale da riga di
comando ricorda fatti in SQLite, li ritrova con ricerca full-text, indicizza le
note Markdown di un vault Obsidian escludendo le cartelle private e risponde
tramite un modello locale (Ollama), senza che alcun dato lasci la macchina, con
coverage 100%, SonarCloud A/A/A, zero avvisi in lint, build, test e audit, e
dipendenze all'ultima versione. Canali (Telegram, Discord) e voce sono nella
roadmap.

## Stato attuale verificato

Letto dai file il 2026-11-11, ramo `main`. Repo privato, versione 0.1.0, licenza proprietaria
(`LICENSE`, tutti i diritti riservati).

| Funzione | Sorgente |
| --- | --- |
| Ciclo `readline` e comandi (`aiuto`, `stato`, `indicizza`, `ricorda`, `cerca`, `chiedi`, `esci`) | `src/index.ts` |
| SQLite tramite `node:sqlite` (WAL, `secure_delete`), `remember`, `search`, `count`, `ftsQuery` | `src/db.ts` |
| Visita ricorsiva del vault e inserimento con sorgente `obsidian` | `src/indexer.ts` |
| Client HTTP verso Ollama (`/api/chat`, senza streaming) | `src/llm.ts` |
| 4 test (vitest) | `test/jarvis.test.ts` |

Versioni lette dai file:

| Componente | Versione | File |
| --- | --- | --- |
| Node.js | `engines >=24`, CI su 26 | `package.json`, `ci.yml` |
| TypeScript | ^7.0.2 | `package.json` |
| vitest | ^5.1.0 | `package.json` |
| tsx | ^4.23.15 | `package.json` |
| @types/node | ^26.6.6 | `package.json` |
| SQLite | `node:sqlite` integrato in Node.js | `src/db.ts` |
| dotenv | ^18.0.10 | `package.json` |
| actions/checkout | v7.0.1 (SHA) | `.github/workflows/ci.yml` |
| actions/setup-node | v7.1.0 (SHA) | `.github/workflows/ci.yml` |

Il codice conta 65 righe in `src` e 55 nei test. `package.json` contiene
`overrides` (`tar`, `ip-address`, `@tootallnate/once`) e `allowScripts` solo per
`esbuild`. CI: `npm ci --ignore-scripts`, `npm rebuild esbuild`, lint, build,
test, `npm audit`. Non c'è un workflow SonarCloud né una
configurazione di coverage nel repo.

Incongruenze trovate:

- Il vecchio SPEC non indicava la coverage né l'assenza di SonarCloud.
- `.env.example` elenca variabili per canali futuri (`TELEGRAM_BOT_TOKEN`,
  `DISCORD_BOT_TOKEN`, `JARVIS_ALLOWED_USERS`, `WAKE_WORD`) che il codice non
  legge ancora.

## Architettura

Processo Node.js unico, ESM, TypeScript strict. Dipendenze: `index.ts -> db.ts,
indexer.ts, llm.ts`; `indexer.ts -> db.ts` (tramite `remember`).

Flussi:

1. Comando in terminale, `index.ts` lo smista a db, indexer o llm e stampa la
   risposta.
2. `ricorda`: `INSERT` in `memories` e nell'indice esterno `memories_fts`; testo
   e sorgente identici non si duplicano.
3. `cerca`: ogni termine diventa una frase FTS5 tra virgolette, quindi la
   sintassi speciale è testo; massimo 20 risultati, i più recenti prima.
4. `indicizza`: importa i `.md` del vault (primi 12000 caratteri) escludendo `05
   Finanze`, `06 Privato`, `.obsidian`, `.git`.
5. `chiedi`: invia il testo a Ollama (`OLLAMA_URL`, `OLLAMA_MODEL`).

Dati: SQLite in `JARVIS_DATA_DIR/jarvis.db`, tabella `memories(id, text, source,
created_at)` e tabella virtuale FTS5 `memories_fts(text, source)`.

Interfacce: terminale; HTTP verso Ollama. Variabili d'ambiente: `JARVIS_NAME`,
`JARVIS_DATA_DIR` (predefinita `./data`), `JARVIS_VAULT_PATH`, `OLLAMA_URL`,
`OLLAMA_MODEL`.

## Requisiti funzionali

1. `ricorda <testo>` salva una memoria e non la duplica. Accettazione: i test
   «ricorda e cerca una memoria» e «indicizza e ricorda sono idempotenti»
   passano.
2. `cerca <testo>` trova le memorie e tratta i caratteri speciali come testo.
   Accettazione: il test «la ricerca tratta i caratteri speciali FTS come testo»
   passa.
3. `indicizza` importa i `.md` del vault ed esclude le cartelle private.
   Accettazione: il test «l'indice esclude le cartelle private» passa.
4. `chiedi <testo>` interroga il modello locale e, se Ollama non risponde,
   stampa l'errore senza terminare. Accettazione: da coprire con un test (oggi
   non testato).
5. `stato`, `aiuto` e `esci` funzionano. Accettazione: da coprire con un test
   (oggi non testato).
6. Coverage 100% sui sorgenti in `src`. Accettazione: `vitest run --coverage`
   riporta 100% (da misurare, vedi roadmap).

## Requisiti non funzionali

- Sicurezza e privacy: nessun dato lascia la macchina (Ollama è locale); nessun
  segreto nel database o nel vault; `.env` ignorato da git; cartelle private
  escluse dall'indice; `secure_delete` attivo; azioni esterne future solo con
  conferma esplicita; azioni di CI fissate per SHA. Segnalazioni: `SECURITY.md`.
- Prestazioni: indicizzazione completa a ogni `indicizza` (non incrementale,
  limite noto).
- Accessibilità: interfaccia solo testuale; non applicabile oltre all'uso da
  terminale.
- Qualità: coverage 100%, SonarCloud A/A/A con hotspot A, zero avvisi in `npm
  run lint`, `npm run build`, test e `npm audit`, dipendenze all'ultima
  versione.

## Limiti noti

- Bot Telegram e Discord e listener vocale non sono implementati.
- Una nota modificata crea una nuova memoria (nessun aggiornamento in-place).
- `node:sqlite` richiede Node.js >= 24 (nessun modulo nativo da compilare).

## Roadmap

1. Misurare la coverage (vitest con provider di coverage) e portarla al 100%;
   aggiungere test per `chiedi`, `stato`, `aiuto`.
2. Aggiungere SonarCloud e verificare A/A/A.
3. Indicizzazione incrementale e aggiornamento delle note modificate.
4. Connettori Telegram e Discord con lista di utenti ammessi.
5. Listener vocale con parola di attivazione.
6. Conferma esplicita per ogni azione esterna.

## Fuori ambito

- Invio di dati a servizi cloud.
- Azioni esterne senza conferma dell'utente.
- Lettura delle cartelle private del vault.

## Decisioni aperte per il proprietario

- Adottare SonarCloud anche per questo repo privato.
- Quale provider di coverage di vitest usare.
- Ordine di sviluppo di canali e voce.

## Come verificare

```bash
npm ci --ignore-scripts
npm rebuild esbuild
npm run lint
npm run build
npm test
npm audit
```

### Verifica eseguita

Il 2026-11-12 con Node.js 24.22 sul ramo allineato a `main`: `npm ci
--ignore-scripts` e `npm rebuild esbuild` riusciti, `npm run lint` e `npm run
build` senza errori, `npm test` riporta 4 test passati su 1 file, `npm audit`
riporta «found 0 vulnerabilities». La coverage non è stata misurata (nessun
provider configurato).
