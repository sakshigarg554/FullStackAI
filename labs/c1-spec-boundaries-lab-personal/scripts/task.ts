// npm run task -- T-101: sets the current task (writes .current-task) and prints its boundary.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fail, readCard, root } from './cards.js';

const id = process.argv[2];
if (!id) fail('Which task? Example: npm run task -- T-101');

const card = readCard(id);
writeFileSync(join(root, '.current-task'), `${card.id}\n`);

console.log(`Current task: ${card.id} · ${card.title}`);
console.log(`Scope (the only files you may change):`);
for (const file of card.scope) console.log(`  - ${file}`);
console.log(`Limits: at most ${card.max_prod_files} production files, at most ${card.max_changed_lines} changed lines`);
console.log(`Check with: npm run scope`);
