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
  const db = await openDb(path.join(dir, 'data'));
  await db.remember('comprare il latte');
  expect(await db.count()).toBe(1);
  const rows = await db.search('latte');
  expect(rows).toHaveLength(1);
  expect(rows[0]?.source).toBe('terminal');
  await db.close();
});

test("l'indice esclude le cartelle private", async () => {
  const vault = path.join(dir, 'vault');
  for (const sub of ['01 Note', '05 Finanze', '06 Privato']) {
    fs.mkdirSync(path.join(vault, sub), { recursive: true });
    fs.writeFileSync(path.join(vault, sub, 'a.md'), 'contenuto');
  }
  const db = await openDb(path.join(dir, 'data'));
  expect(await indexVault(db, vault)).toBe(1);
  expect(await indexVault(db, path.join(dir, 'inesistente'))).toBe(0);
  await db.close();
});
