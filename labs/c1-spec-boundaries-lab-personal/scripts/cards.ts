// Reads a task card (tasks/T-101.md) and its small YAML front-matter block.
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const root = resolve(import.meta.dirname, '..');

export interface TaskCard {
  id: string;
  title: string;
  scope: string[];
  reads: string[];
  max_prod_files: number;
  max_changed_lines: number;
}

export function readCard(id: string): TaskCard {
  const file = join(root, 'tasks', `${id}.md`);
  if (!existsSync(file)) fail(`No task card tasks/${id}.md. Try one of: T-101, T-102, T-103, T-104`);
  const block = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const card: Record<string, unknown> = {};
  for (const line of block.split('\n')) {
    const [, key, raw = ''] = line.match(/^(\w+):\s*(.*)$/) ?? [];
    if (!key) continue;
    const value = raw.trim();
    card[key] = value.startsWith('[')
      ? value.slice(1, -1).split(',').map((s) => s.trim()).filter(Boolean)
      : /^\d+$/.test(value) ? Number(value) : value;
  }
  return card as unknown as TaskCard;
}

export function currentTaskId(): string | null {
  const file = join(root, '.current-task');
  return existsSync(file) ? readFileSync(file, 'utf8').trim() || null : null;
}

export function fail(message: string): never {
  console.error(`✗ ${message}`);
  process.exit(1);
}
