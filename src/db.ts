import fs from 'node:fs';
import path from 'node:path';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
export type Memory = { id: number; text: string; source: string; createdAt: string };
export async function openDb(dataDir: string) {
  fs.mkdirSync(dataDir, { recursive: true });
  const db = await open({ filename: path.join(dataDir, 'jarvis.db'), driver: sqlite3.Database });
  await db.exec(`PRAGMA journal_mode=WAL; PRAGMA secure_delete=ON; CREATE TABLE IF NOT EXISTS memories (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, source TEXT NOT NULL, created_at TEXT NOT NULL); CREATE VIRTUAL TABLE IF NOT EXISTS memories_fts USING fts5(text, source, content='memories', content_rowid='id');`);
  return { db, async remember(text: string, source = 'terminal') { const createdAt = new Date().toISOString(); const result = await db.run('INSERT INTO memories (text, source, created_at) VALUES (?, ?, ?)', text, source, createdAt); await db.run('INSERT INTO memories_fts(rowid, text, source) VALUES (?, ?, ?)', result.lastID, text, source); return { id: result.lastID!, text, source, createdAt }; }, async search(query: string) { return await db.all<Memory[]>(`SELECT m.id, m.text, m.source, m.created_at as createdAt FROM memories_fts f JOIN memories m ON m.id=f.rowid WHERE memories_fts MATCH ? ORDER BY m.id DESC LIMIT 20`, query.replace(/["']/g, '')); }, async count() { const row = await db.get<{ count: number }>('SELECT COUNT(*) as count FROM memories'); return row?.count ?? 0; }, async close() { await db.close(); } };
}
