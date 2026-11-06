import fs from 'node:fs';
import path from 'node:path';
const excluded = ['05 Finanze', '06 Privato', '.obsidian', '.git'];
function allowed(file: string) { return !excluded.some(part => file.includes(`${path.sep}${part}${path.sep}`) || file.endsWith(`${path.sep}${part}`)); }
export async function indexVault(db: { remember: (text: string, source?: string) => Promise<unknown> }, vaultPath: string) {
  if (!fs.existsSync(vaultPath)) return 0;
  const files = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (!allowed(full)) return [];
    if (entry.isDirectory()) return files(full);
    return entry.isFile() && entry.name.endsWith('.md') ? [full] : [];
  });
  const markdownFiles = files(vaultPath);
  await Promise.all(markdownFiles.map(file => db.remember(`${path.relative(vaultPath, file)}\n${fs.readFileSync(file, 'utf8').slice(0, 12000)}`, 'obsidian')));
  return markdownFiles.length;
}
