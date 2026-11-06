import 'dotenv/config';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { openDb } from './db.js';
import { askLocal } from './llm.js';
import { indexVault } from './indexer.js';
const db = await openDb(process.env.JARVIS_DATA_DIR ?? './data');
const rl = readline.createInterface({ input, output }); const name = process.env.JARVIS_NAME ?? 'Jarvis';
console.log(`\n${name} online. Memorie: ${await db.count()} record. Scrivi "aiuto" per iniziare.\n`);
const processCommand = async (line: string) => {
  if (['aiuto', 'help'].includes(line)) { console.log('stato | indicizza | ricorda <testo> | cerca <testo> | chiedi <testo> | esci'); return; }
  if (line === 'stato') { console.log(`JARVIS online — ${await db.count()} ricordi indicizzati.`); return; }
  if (line === 'indicizza') { console.log(`Indicizzate ${await indexVault(db, process.env.JARVIS_VAULT_PATH ?? '')} note.`); return; }
  if (line.startsWith('ricorda ')) { const item = await db.remember(line.slice(8).trim()); console.log(`Memorizzato #${item.id}.`); return; }
  if (line.startsWith('cerca ')) { const rows = await db.search(line.slice(6).trim()); console.log(rows.length ? rows.map(r => `#${r.id} [${r.source}] ${r.text}`).join('\n') : 'Nessun risultato.'); return; }
  if (line.startsWith('chiedi ')) { try { console.log(await askLocal([{ role: 'system', content: 'Sei JARVIS, assistente personale in italiano. Rispondi in modo breve e operativo.' }, { role: 'user', content: line.slice(7).trim() }])); } catch (error) { console.log((error as Error).message); } return; }
  console.log(`Ho ricevuto: "${line}". Usa "chiedi ${line}" per interrogare il modello locale.`);
}
let pending = Promise.resolve();
while (true) {
  const line = (await rl.question('> ')).trim();
  if (!line) continue;
  if (['esci', 'exit', 'quit'].includes(line)) break;
  pending = pending.then(() => processCommand(line));
}
await pending;
rl.close(); await db.close();
