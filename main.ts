import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = "Day nine of the drought and not one of you has even glanced at my soil with pity.";
mkdirSync(O, { recursive: true });
writeFileSync(O + '/entry.txt', entry);
const back = readFileSync(O + '/entry.txt', 'utf8');
if (back.length < 1 || back.length > 140 || back.includes('\n')) throw new Error('gate failed: ' + back.length + ' chars');
if (back.trim().length === 0) throw new Error('gate failed: entry is only whitespace');
if (back !== entry) throw new Error('gate failed: written entry does not match the line');
