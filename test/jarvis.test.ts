import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { openDb } from '../src/db.js';
import { indexVault } from '../src/indexer.js';

let dir: string;
beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jarvis-')); });
afterEach(() => { fs.rmSync(dir, { recursive: true, force: true }); });

test('ricorda e cerca una memoria', async () => {
  const db = openDb(path.join(dir, 'data'));
  db.remember('comprare il latte');
  expect(db.count()).toBe(1);
  const rows = db.search('latte');
  expect(rows).toHaveLength(1);
  expect(rows[0]?.source).toBe('terminal');
  db.close();
});

test("l'indice esclude le cartelle private", async () => {
  const vault = path.join(dir, 'vault');
  for (const sub of ['01 Note', '05 Finanze', '06 Privato']) {
    fs.mkdirSync(path.join(vault, sub), { recursive: true });
    fs.writeFileSync(path.join(vault, sub, 'a.md'), 'contenuto');
  }
  const db = openDb(path.join(dir, 'data'));
  expect(indexVault(db, vault)).toBe(1);
  expect(indexVault(db, path.join(dir, 'inesistente'))).toBe(0);
  db.close();
});

test('la ricerca tratta i caratteri speciali FTS come testo', async () => {
  const db = openDb(path.join(dir, 'data'));
  db.remember('nota a-b con "virgolette" e OR segreto');
  for (const q of ['a-b', '"', 'x" OR "y', '*', 'NEAR(a b)', 'source:terminal', '   ']) {
    expect(db.search(q)).toBeInstanceOf(Array);
  }
  expect(db.search('a-b')).toHaveLength(1);
  expect(db.search('zzz" OR text:"nota')).toHaveLength(0);
  db.close();
});

test('indicizza e ricorda sono idempotenti', async () => {
  const vault = path.join(dir, 'vault');
  fs.mkdirSync(vault, { recursive: true });
  fs.writeFileSync(path.join(vault, 'a.md'), 'contenuto');
  const db = openDb(path.join(dir, 'data'));
  indexVault(db, vault);
  indexVault(db, vault);
  db.remember('x'); db.remember('x');
  expect(db.count()).toBe(2);
  db.close();
});
