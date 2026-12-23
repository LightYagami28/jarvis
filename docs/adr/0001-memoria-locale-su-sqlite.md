# 0001 - Memoria locale su SQLite

Stato: accettata

## Decisione
La memoria sta in un file SQLite (`node:sqlite`, nessun modulo nativo) con indice FTS5 per la ricerca.

## Conseguenze
Serve Node.js 26 o superiore. Il database è un singolo file in `JARVIS_DATA_DIR`.
