# Domande frequenti

## Cos'è JARVIS?
Un assistente personale da terminale: memoria locale su SQLite con ricerca full-text, indicizzazione
di un vault Obsidian e domande a un modello locale (Ollama). Vedi [README.md](README.md).

## Che cosa serve?
Node.js 26 o superiore (vedi `.nvmrc` e `engines` in `package.json`) e npm. Ollama è facoltativo e
serve solo al comando `chiedi`.

```bash
npm ci
cp .env.example .env
npm run dev
```

## Quali comandi ci sono?
`aiuto`, `stato`, `indicizza`, `ricorda <testo>`, `cerca <testo>`, `chiedi <testo>`, `esci`.

## Dove stanno i miei dati?
In `JARVIS_DATA_DIR/jarvis.db` (predefinita `./data`). Nulla viene inviato a servizi cloud: `chiedi`
parla solo con l'indirizzo Ollama configurato.

## Quali cartelle del vault non vengono lette?
`05 Finanze`, `06 Privato`, `.obsidian` e `.git` sono escluse dall'indicizzazione.

## Telegram, Discord e voce funzionano?
Non ancora: le variabili `TELEGRAM_BOT_TOKEN`, `DISCORD_BOT_TOKEN`, `JARVIS_ALLOWED_USERS` e `WAKE_WORD`
sono riservate ai canali futuri ([ROADMAP.md](ROADMAP.md)).

## Con che licenza?
Proprietaria, tutti i diritti riservati: [LICENSE](LICENSE).
