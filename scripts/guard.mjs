// Ratchet against the slow damage of AI-assisted coding: files that swell, checks switched off,
// tests that vanish, packages nobody asked for, keys committed by accident.
//
//   node scripts/guard.mjs              check the working tree against guard-baseline.json
//   node scripts/guard.mjs --bundle     also check the size of the build in dist/
//   node scripts/guard.mjs --tighten    lower the limits to what the code has reached (never raises one)
//   node scripts/guard.mjs --against R  report limits loosened since git ref R
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const BASELINE = 'guard-baseline.json';
const args = process.argv.slice(2);
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });

const base = JSON.parse(readFileSync(BASELINE, 'utf8'));
const files = git('ls-files', '-z', '--cached', '--others', '--exclude-standard').split('\0').filter((f) => f && existsSync(f));
const text = new Map(files.filter((f) => /\.(tsx?|mjs|cjs|js|json|ya?ml|md|html|css|example)$|^\.env/.test(f)).map((f) => [f, readFileSync(f, 'utf8')]));
const code = [...text].filter(([f]) => /^(src|tests)\/.*\.tsx?$/.test(f));
const problems = [];

/** Matches of `re` over the given files, as `file:line`. */
function find(entries, re) {
  const hits = [];
  for (const [f, body] of entries) body.split('\n').forEach((line, i) => re.test(line) && hits.push(`${f}:${i + 1}`));
  return hits;
}

// 1. File size: new files stay small, the old giants may only shrink
const lines = new Map(code.map(([f, body]) => [f, body.split('\n').length - 1]));
for (const [f, n] of lines) {
  const max = base.maxLines[f] ?? base.maxLinesNewFile;
  if (n > max) problems.push(`${f} 有 ${n} 行，上限 ${max}。請把新功能抽到獨立模組（例如 src/game/ 下的新檔），不要繼續加大這個檔案。`);
}

// 2. Escape hatches: none may be added
const counted = {
  any: find(code, /^(?!\s*(\*|\/[/*])).*(\bas any\b|:\s*any\b|<any>|\bany\[\])/),
  tsIgnore: find(code, /@ts-(ignore|nocheck|expect-error)/),
  eslintDisable: find(code, /eslint-disable/),
};
for (const [k, hits] of Object.entries(counted)) {
  if (hits.length > base.maxCounts[k]) problems.push(`「${k}」共 ${hits.length} 處，上限 ${base.maxCounts[k]}。請修正型別或問題本身，不要關掉檢查：\n    ${hits.join('\n    ')}`);
}

// 3. Tests: none switched off, none deleted
const tests = code.filter(([f]) => /\.test\.tsx?$|^tests\/eraSuite\.ts$/.test(f));
const off = find(tests, /\b(it|test|describe)\.(only|skip|todo|skipIf|runIf|fails)\b/);
if (off.length) problems.push(`有測試被關閉或獨占執行：\n    ${off.join('\n    ')}`);
const testCount = find(tests, /^\s*(it|test)(\.each\(.*\))?\(/).length;
if (testCount < base.minTests) problems.push(`測試只剩 ${testCount} 個，至少要有 ${base.minTests} 個。不可以刪測試來讓檢查通過。`);

// 4. Compiler strictness
const tsconfig = text.get('tsconfig.json') ?? '';
for (const flag of base.tsFlags) {
  if (!new RegExp(`"${flag}"\\s*:\\s*true`).test(tsconfig)) problems.push(`tsconfig.json 的 "${flag}" 必須是 true。`);
}

// 5. Packages: AI tools invent package names, and attackers register them. Every new one needs a person's yes
const pkg = JSON.parse(text.get('package.json'));
for (const kind of ['dependencies', 'devDependencies']) {
  const added = Object.keys(pkg[kind] ?? {}).filter((d) => !base[kind].includes(d));
  if (added.length) problems.push(`${kind} 新增了未核准的套件：${added.join(', ')}。確認來源可信且真的需要後，由人把它加進 ${BASELINE}。`);
}

// 6. Secrets
const secret = /AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}|gh[pousr]_[0-9A-Za-z]{36}|github_pat_[0-9A-Za-z_]{50}|sk-[0-9A-Za-z_-]{32}|xox[abp]-[0-9A-Za-z-]{20}|-----BEGIN [A-Z ]*PRIVATE KEY-----/;
const leaks = find(text, secret);
if (leaks.length) problems.push(`疑似金鑰外洩（請移除並立即撤銷該金鑰）：\n    ${leaks.join('\n    ')}`);
const envFiles = files.filter((f) => /(^|\/)\.env(\.|$)/.test(f) && !f.endsWith('.example'));
if (envFiles.length) problems.push(`不可提交環境變數檔：${envFiles.join(', ')}`);

// 7. Download size
if (args.includes('--bundle')) {
  const js = existsSync('dist/assets') ? readdirSync('dist/assets').filter((f) => f.endsWith('.js')) : [];
  const kb = Math.round(js.reduce((s, f) => s + gzipSync(readFileSync(`dist/assets/${f}`)).length, 0) / 1024);
  if (!js.length) problems.push('找不到 dist/，請先執行 npm run build。');
  else if (kb > base.maxBundleGzipKB) problems.push(`JS 壓縮後 ${kb} KB，上限 ${base.maxBundleGzipKB} KB。`);
  else console.log(`JS 壓縮後 ${kb} KB（上限 ${base.maxBundleGzipKB} KB）`);
}

if (args.includes('--tighten')) {
  for (const f of Object.keys(base.maxLines)) {
    const n = lines.get(f) ?? 0;
    if (n <= base.maxLinesNewFile) delete base.maxLines[f];
    // Room for a few lines of bug fix: with none, code gets squeezed onto one line instead of moved out
    else base.maxLines[f] = Math.min(base.maxLines[f], Math.ceil(n / 50) * 50);
  }
  for (const [k, hits] of Object.entries(counted)) base.maxCounts[k] = Math.min(base.maxCounts[k], hits.length);
  base.minTests = Math.max(base.minTests, testCount);
  writeFileSync(BASELINE, `${JSON.stringify(base, null, 2)}\n`);
  console.log(`${BASELINE} 已收緊。`);
}

// Loosened limits are allowed, but never unnoticed: they show up as warnings on the pull request
const ref = args[args.indexOf('--against') + 1];
if (args.includes('--against') && ref) {
  let old;
  try {
    old = JSON.parse(git('show', `${ref}:${BASELINE}`));
  } catch {
    old = null; // no baseline there yet
  }
  if (old) {
    const looser = [];
    for (const [f, n] of Object.entries(base.maxLines)) if (n > (old.maxLines[f] ?? old.maxLinesNewFile)) looser.push(`${f} 行數上限 ${old.maxLines[f] ?? old.maxLinesNewFile} → ${n}`);
    for (const k of ['maxLinesNewFile', 'maxBundleGzipKB']) if (base[k] > old[k]) looser.push(`${k} ${old[k]} → ${base[k]}`);
    for (const [k, n] of Object.entries(base.maxCounts)) if (n > (old.maxCounts[k] ?? 0)) looser.push(`${k} ${old.maxCounts[k] ?? 0} → ${n}`);
    if (base.minTests < old.minTests) looser.push(`最少測試數 ${old.minTests} → ${base.minTests}`);
    for (const f of old.tsFlags) if (!base.tsFlags.includes(f)) looser.push(`不再要求 ${f}`);
    for (const k of ['dependencies', 'devDependencies']) for (const d of base[k]) if (!old[k].includes(d)) looser.push(`新套件 ${d}`);
    for (const l of looser) console.log(`::warning file=${BASELINE}::防護標準被放寬，請人工確認：${l}`);
  }
}

if (problems.length) {
  console.error(`✗ 防護檢查未通過（${problems.length} 項）\n${problems.map((p) => `  • ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`✓ 防護檢查通過（${code.length} 個程式檔、${testCount} 個測試）`);
