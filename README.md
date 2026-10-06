# JARVIS

Assistente personale multicanale di Light: memoria locale, indice ricercabile e connettori controllati.

## Stato

Versione iniziale: nucleo SQLite + terminale interattivo. I bot Telegram/Discord, l'indicizzazione del vault e il listener vocale sono moduli successivi dello stesso runtime.

## Avvio

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Comandi disponibili nel terminale: `aiuto`, `stato`, `ricorda <testo>`, `cerca <testo>`, `esci`.

## Regole di sicurezza

- Nessun segreto viene salvato nel vault o nel database.
- Le azioni esterne (email, appuntamenti, messaggi) richiederanno conferma esplicita.
- L'indice esclude `05 Finanze/` e `06 Privato/`.
