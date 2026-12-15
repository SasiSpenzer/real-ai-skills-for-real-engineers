#!/usr/bin/env node
/**
 * Mechanical half of the text-check skill.
 *
 *   node check.mjs <file> [--kind=reply|mr|issue|eod|slack|commit]
 *
 * Catches only what a machine can be sure about — banned phrases, closing summaries, padding,
 * paragraph bulk. Everything it cannot see (does this restate what the reader already said?
 * is the register right?) is the judgement half, and lives in SKILL.md.
 *
 * Exit 1 on a BLOCK, 0 otherwise. Warnings never fail: a numbered list is sometimes right,
 * and a checker that cries wolf gets ignored, which is the failure mode this whole skill is
 * about.
 */
import { readFileSync } from 'node:fs';

const [file, ...rest] = process.argv.slice(2);
if (!file) {
  console.error('usage: node check.mjs <file> [--kind=reply|mr|issue|eod|slack|commit]');
  process.exit(2);
}
const kind = (rest.find((a) => a.startsWith('--kind=')) ?? '--kind=reply').split('=')[1];

// An unknown kind used to fall through to a budget that never blocks, so a typo read as "clean".
const KINDS = ['reply', 'slack', 'commit', 'eod', 'mr', 'issue'];
if (!KINDS.includes(kind)) {
  console.error(`unknown --kind=${kind}; use one of: ${KINDS.join(', ')}`);
  process.exit(2);
}

const raw = readFileSync(file, 'utf8');

/** Fenced code, inline code and link targets are not prose — never flag them. */
const prose = raw
  .replace(/```[\s\S]*?```/g, '\n')
  .replace(/`[^`\n]*`/g, 'X')
  .replace(/\]\([^)]*\)/g, ']')
  .replace(/https?:\/\/\S+/g, 'URL');

const BANNED = [
  "it's important to note", 'it is important to note', 'additionally', 'furthermore',
  'in conclusion', "i'd be happy to", 'i would be happy to', 'feel free to reach out',
  'this is a great opportunity', 'seamless', 'robust', 'comprehensive', 'leverage', 'streamline',
];

/** Softeners that say nothing. Not in the banned list, but they are the padding it targets. */
const PADDING = [
  'it is worth noting', "it's worth noting", 'i would like to highlight', 'please note that',
  'as you know', 'needless to say', 'at the end of the day', 'it should be noted',
  'may be beneficial to consider', 'in order to better',
];

/** A last paragraph opening with one of these is usually the summary the guide bans. */
const SUMMARY_OPENERS = [
  'so ', 'overall', 'in short', 'to summarise', 'to summarize', 'in summary',
  'all in all', 'to sum up', 'that said,', 'in essence',
];

const findings = [];
const add = (level, rule, detail) => findings.push({ level, rule, detail });

const lines = raw.split('\n');

/**
 * Naming a banned word is not using it. A style guide has to be able to list the words it
 * bans, and a reply has to be able to quote a reviewer, so double-quoted spans are blanked
 * before the banned scan — and only before that scan, since they still count as words.
 * Found by running this on its own SKILL.md, which tripped twelve times on its own list.
 */
const unquoted = prose.replace(/"[^"\n]{0,80}"/g, '""').replace(/“[^”\n]{0,80}”/g, '""');
const lower = unquoted.toLowerCase();

for (const phrase of BANNED) {
  let i = lower.indexOf(phrase);
  while (i !== -1) {
    // "additionally" inside a longer word is not the banned adverb.
    const before = lower[i - 1] ?? ' ';
    const after = lower[i + phrase.length] ?? ' ';
    if (!/[a-z]/.test(before) && !/[a-z]/.test(after)) {
      add('BLOCK', 'banned phrase', `"${phrase}" — line ${unquoted.slice(0, i).split('\n').length}`);
      break;
    }
    i = lower.indexOf(phrase, i + 1);
  }
}

for (const phrase of PADDING) {
  if (lower.includes(phrase)) add('WARN', 'padding', `"${phrase}" — says nothing, cut it`);
}

// Closing summary. Only meaningful once there is something to summarise.
const paras = prose.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
if (paras.length >= 3) {
  const last = paras.at(-1).toLowerCase();
  const opener = SUMMARY_OPENERS.find((s) => last.startsWith(s));
  if (opener) add('WARN', 'closing summary', `last paragraph opens "${opener.trim()}" — when you are done, stop`);
}

// Bulk, counted in WORDS rather than lines. Line count is a bad proxy: the reply that got
// this skill written was only one line over budget and roughly twice the words, because each
// numbered point had swollen into a paragraph-long sentence.
const LIMITS = {
  reply: { words: 130, lines: 10 },
  slack: { words: 180, lines: 16 },
  commit: { words: 400, lines: 40 },
  eod: { words: 200, lines: 16 },
  mr: { words: 2000, lines: 300 },
  issue: { words: 2000, lines: 300 },
};
const limit = LIMITS[kind];
const nonBlank = lines.filter((l) => l.trim()).length;
const words = prose.split(/\s+/).filter(Boolean).length;

if (words > limit.words) {
  add(kind === 'reply' || kind === 'slack' ? 'BLOCK' : 'WARN', 'too long',
    `${words} words, budget for --kind=${kind} is ${limit.words}`);
}
if (nonBlank > limit.lines) {
  add('WARN', 'many lines', `${nonBlank} non-blank lines against ${limit.lines} for --kind=${kind}`);
}

// One sentence per point. Counted per list item, since that is where it goes wrong.
const items = lines.filter((l) => /^\s*(\d+\.|[-*])\s+\S/.test(l));
for (const item of items) {
  const text = item.replace(/^\s*(\d+\.|[-*])\s+/, '').replace(/`[^`]*`/g, 'X');
  const sentences = (text.match(/[.!?](\s|$)/g) ?? []).length;
  if (sentences > 2) {
    add('WARN', 'one sentence per point', `${sentences} sentences in: "${text.slice(0, 60)}…"`);
  }
}

// Headings have to earn their place in short text.
const headings = lines.filter((l) => /^#{1,6}\s/.test(l)).length;
if (headings > 0 && nonBlank < 25 && kind !== 'mr' && kind !== 'issue') {
  add('WARN', 'unearned heading', `${headings} heading(s) in ${nonBlank} lines — a short answer rarely needs them`);
}

// Paragraph bulk. Long blocks are where the explanation hides that should have been cut.
paras.forEach((p, n) => {
  const paraWords = p.split(/\s+/).filter(Boolean).length;
  if (paraWords > 90 && !p.startsWith('|') && !/^\s*(\d+\.|[-*])\s/.test(p)) {
    add('WARN', 'long paragraph', `paragraph ${n + 1} is ${paraWords} words — say the thing, give the evidence, stop`);
  }
});

const blocks = findings.filter((f) => f.level === 'BLOCK');
const warns = findings.filter((f) => f.level === 'WARN');

if (!findings.length) {
  console.log(`clean — ${words} words, ${nonBlank} non-blank lines, --kind=${kind}`);
  process.exit(0);
}

for (const f of [...blocks, ...warns]) {
  console.log(`${f.level.padEnd(5)} ${f.rule.padEnd(22)} ${f.detail}`);
}
console.log(`\n${blocks.length} block, ${warns.length} warn — ${words} words, ${nonBlank} lines, --kind=${kind}`);
console.log('Warnings are judgement calls; overrule one when it is wrong and say why.');

process.exit(blocks.length ? 1 : 0);
