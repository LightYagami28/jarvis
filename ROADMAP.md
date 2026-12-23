---
repo: LightYagami28/jarvis
tags: [roadmap]
---
# Roadmap

## Obiettivo
Assistente personale di Light con memoria locale su SQLite, ricerca full-text, indicizzazione del vault Obsidian e domande a un modello locale (Ollama), usato da terminale.

## Fatto recente
- Versione 0.1.0: nucleo da terminale con memoria, ricerca, indicizzazione e domande a Ollama.
- 2026-11-21: configurazione tipizzata e validata dall'ambiente (`ConfigError`) e logger JSON con filtri per livello, contesti ereditabili e oscuramento delle chiavi sensibili; test Vitest dedicati. `npm run lint` e `npm test` superati (11 test).
- README, SPEC e ROADMAP aggiornati; CI GitLab con lint, audit, test e build.

## In corso
- Nessuna PR aperta.
- Indicizzazione non ancora incrementale: una nota modificata crea una nuova memoria.

## Prossimi passi
1. Misurare la copertura dei test (vitest con un provider di coverage) e portarla al 100%; test per `chiedi`, `stato` e `aiuto`.
2. SonarCloud con verifica A/A/A.
3. Indicizzazione incrementale.
4. Connettori Telegram e Discord con lista utenti ammessi (`JARVIS_ALLOWED_USERS`) e conferma obbligatoria per ogni azione esterna.
5. Listener vocale con parola di attivazione (`WAKE_WORD`).
6. Rilanciare test e pipeline dopo l'allineamento di GitLab.

## Problemi noti
- Canali Telegram/Discord e voce non implementati: le variabili dedicate sono riservate.
- Indicizzazione non incrementale.
- Copertura dei test non ancora misurata.

## Blocchi
- Token dei bot Telegram/Discord (di Light) per i connettori.
- Modello locale Ollama per `chiedi` (opzionale).
- Decisione su SonarCloud e relativo token.

## Fuori ambito
Invio di dati a servizi cloud, azioni esterne senza conferma dell'utente e lettura delle cartelle private del vault.
