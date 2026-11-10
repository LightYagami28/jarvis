import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
export type Memory = { id: number; text: string; source: string; createdAt: string };
// Ogni termine diventa una frase FTS5 tra virgolette: operatori e sintassi speciale restano testo letterale.
export function ftsQuery(query: string) { return query.split(/\s+/).filter(Boolean).map(t => `"${t.replaceAll('"', '""')}"`).join(' '); }
export async function openDb(dataDir: string) {
  fs.mkdirSync(dataDir, { recursive: true });
  const db = new DatabaseSync(path.join(dataDir, 'jarvis.db'));
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA secure_delete=ON; CREATE TABLE IF NOT EXISTS memories (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, source TEXT NOT NULL, created_at TEXT NOT NULL); CREATE VIRTUAL TABLE IF NOT EXISTS memories_fts USING fts5(text, source, content='memories', content_rowid='id');`);
  return { db, async remember(text: string, source = 'terminal') { const dup = db.prepare('SELECT id, created_at FROM memories WHERE text = ? AND source = ?').get(text, source) as { id: number; created_at: string } | undefined; if (dup) { return { id: dup.id, text, source, createdAt: dup.created_at }; } const createdAt = new Date().toISOString(); const result = db.prepare('INSERT INTO memories (text, source, created_at) VALUES (?, ?, ?)').run(text, source, createdAt); const id = Number(result.lastInsertRowid); db.prepare('INSERT INTO memories_fts(rowid, text, source) VALUES (?, ?, ?)').run(id, text, source); return { id, text, source, createdAt }; }, async search(query: string) { if (!ftsQuery(query)) { return []; } return db.prepare(`SELECT m.id, m.text, m.source, m.created_at as createdAt FROM memories_fts f JOIN memories m ON m.id=f.rowid WHERE memories_fts MATCH ? ORDER BY m.id DESC LIMIT 20`).all(ftsQuery(query)) as Memory[]; }, async count() { const row = db.prepare('SELECT COUNT(*) as count FROM memories').get() as { count: number } | undefined; return row?.count ?? 0; }, async close() { db.close(); } };
}
