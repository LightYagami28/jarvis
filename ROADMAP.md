# Roadmap

Stato al 2026-11-16. Il piano tecnico è in [SPEC.md](SPEC.md#roadmap).

1. Misurare la copertura dei test (vitest con un provider di coverage) e portarla al 100%; test per
   `chiedi`, `stato` e `aiuto`.
2. SonarCloud, con verifica A/A/A.
3. Indicizzazione incrementale: oggi una nota modificata crea una nuova memoria.
4. Connettori **Telegram e Discord** con lista di utenti ammessi (`JARVIS_ALLOWED_USERS`) e conferma
   obbligatoria per ogni azione esterna.
5. Listener vocale con parola di attivazione (`WAKE_WORD`).

## Aggiornamento 2026-11-21

- Aggiunti `src/config.ts` (configurazione tipizzata e validata da ambiente, con `ConfigError`) e
  `src/logger.ts` (logging strutturato JSON con filtro per livello, contesti ereditabili e
  oscuramento ricorsivo delle chiavi sensibili). Base per i futuri connettori Telegram/Discord.
- Test Vitest dedicati in `test/config.test.ts` e `test/logger.test.ts`.
- Verifica: `npm run lint` e `npm test` — entrambi superati (11 test).

## Fuori ambito

Invio di dati a servizi cloud; azioni esterne senza conferma dell'utente; lettura delle cartelle private
del vault.
