# Risoluzione dei problemi

## `node:sqlite` non si trova
Serve Node.js 26 o superiore (`node --version`; vedi `engines` in `package.json`). Non ci sono moduli
nativi da compilare.

## `chiedi` non risponde
Controlla che Ollama sia avviato e che `OLLAMA_URL` e `OLLAMA_MODEL` in `.env` siano giusti; il
modello deve essere già scaricato.

## `indicizza` non trova note
Imposta `JARVIS_VAULT_PATH` sul vault. Si leggono i `.md` (primi 12000 caratteri) escludendo le cartelle
private.

## `npm ci` blocca lo script di esbuild
npm 11 o successivo blocca gli script di installazione: `package.json` ha `allowScripts` per `esbuild`.

## Ho modificato una nota e ora è duplicata
Limite noto: una nota modificata crea una nuova memoria (vedi [ROADMAP.md](ROADMAP.md)).
