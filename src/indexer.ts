import fs from 'node:fs';
import path from 'node:path';
const excluded = ['05 Finanze', '06 Privato', '.obsidian', '.git'];
function allowed(file: string) { return !excluded.some(part => file.includes(`${path.sep}${part}${path.sep}`) || file.endsWith(`${path.sep}${part}`)); }
export async function indexVault(db: { remember: (text: string, source?: string) => Promise<unknown> }, vaultPath: string) {
  if (!fs.existsSync(vaultPath)) return 0; let total = 0;
  const walk = async (dir: string): Promise<void> => { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const full = path.join(dir, entry.name); if (!allowed(full)) continue; if (entry.isDirectory()) await walk(full); else if (entry.isFile() && entry.name.endsWith('.md')) { await db.remember(`${path.relative(vaultPath, full)}\n${fs.readFileSync(full, 'utf8').slice(0, 12000)}`, 'obsidian'); total++; } } };
  await walk(vaultPath); return total;
}
