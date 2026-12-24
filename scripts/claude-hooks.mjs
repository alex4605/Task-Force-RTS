// Hooks for Claude Code (.claude/settings.json). Reads the event from stdin.
//   pre-edit   asks the person before a safety file is changed
//   pre-bash   stops commands that throw work away or go round the checks
//   stop       runs the quick checks before Claude calls the work finished
import { execSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const event = JSON.parse(readFileSync(0, 'utf8') || '{}');

const PROTECTED = [/^guard-baseline\.json$/, /^scripts\/(guard|claude-hooks)\.mjs$/, /^\.githooks\//, /^\.github\//, /^\.claude\/settings\.json$/, /^tsconfig\.json$/];

function decide(permissionDecision, permissionDecisionReason) {
  console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision, permissionDecisionReason } }));
  process.exit(0);
}

const mode = process.argv[2];

if (mode === 'pre-edit') {
  const target = event.tool_input?.file_path ?? event.tool_input?.notebook_path ?? '';
  const file = path.relative(root, path.resolve(root, target)).split(path.sep).join('/');
  if (PROTECTED.some((re) => re.test(file))) decide('ask', `${file} 是防護機制的一部分，修改前需要你同意。`);
}

if (mode === 'pre-bash') {
  // Quoted text with spaces in it (commit messages, search patterns) is not a command; quoted words are
  const cmd = String(event.tool_input?.command ?? '')
    .replace(/<<-?\s*(['"]?)(\w+)\1[\s\S]*?\n\s*\2\b/g, '')
    .replace(/'([^']*)'|"([^"]*)"/g, (_, a, b) => (/\s/.test(a ?? b) ? '""' : (a ?? b)));
  const git = (sub) => new RegExp(`\\bgit\\b(?:\\s+-\\S+(?:\\s+(?!${sub})\\S+)?)*\\s+${sub}\\b[^;&|\\n]*`);
  const push = cmd.match(git('push'))?.[0] ?? '';
  const commit = cmd.match(git('commit'))?.[0] ?? '';
  if (/--no-verify/.test(push + commit) || /\s-[a-z]*n[a-z]*\b/.test(commit)) decide('deny', '不可以用 --no-verify 略過檢查。請修正檢查指出的問題。');
  if (/\s(--force|-f)(\s|$)/.test(push)) decide('deny', '不可以強制推送（會蓋掉遠端的提交）。真的需要時由人執行，或改用 --force-with-lease。');
  if (/[\s:](refs\/heads\/)?main(\s|$)/.test(push)) decide('ask', '推送到 main 會立即發佈到線上版本。');
  if (/\bgit\s+reset\s+[^;&|\n]*--hard|\bgit\s+clean\s+[^;&|\n]*-[a-zA-Z]*f|\bgit\s+(checkout|restore)\s+(--\s+)?\.(\s|$)/.test(cmd)) decide('ask', '這個指令會丟掉尚未提交的修改。');
  if (/\brm\s+-[a-zA-Z]*[rR][a-zA-Z]*\s+(\.\/)?(src|tests|\.git|\.github)\/?(\s|$)/.test(cmd)) decide('deny', '不可以刪除整個原始碼、測試或 .git 資料夾。');
}

if (mode === 'stop' && !event.stop_hook_active) {
  const changed = execSync('git status --porcelain -- src tests scripts package.json tsconfig.json', { cwd: root, encoding: 'utf8' }).trim();
  if (changed) {
    const r = spawnSync('npm run --silent check:fast', { cwd: root, encoding: 'utf8', shell: true });
    if (r.status !== 0) {
      console.error(`型別或防護檢查未通過，請先修正再結束：\n${(r.stdout + r.stderr).slice(-4000)}`);
      process.exit(2);
    }
  }
}
