# Sicurezza

Segnala vulnerabilita in privato al proprietario del repository (non aprire issue pubbliche).

Regole del progetto:
- nessun segreto in git, nel database o nel vault; usare `.env` (ignorato);
- `05 Finanze/` e `06 Privato/` non vengono mai indicizzati;
- azioni esterne (email, messaggi, appuntamenti) solo con conferma esplicita;
- dipendenze controllate con `npm audit` in CI.
