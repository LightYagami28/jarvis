# 0002 - Nessun dato verso il cloud, nessuna azione senza conferma

Stato: accettata

## Decisione
Le domande vanno a un modello locale (Ollama); i dati non partono verso servizi cloud. Ogni azione
esterna futura richiede conferma esplicita dell'utente, e le cartelle private del vault non si leggono.

## Conseguenze
I connettori Telegram e Discord dovranno avere una lista di utenti ammessi e conferma obbligatoria
([ROADMAP.md](../../ROADMAP.md)).
