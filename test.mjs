// node test.mjs: checks every skill and draws every example on a temporary board. No conflict or error may be left.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const data = fs.mkdtempSync(path.join(os.tmpdir(), 'pencilwright-skills-'));
const env = { ...process.env, PENCILWRIGHT_PORT: '4391', PENCILWRIGHT_DATA: data, PENCILWRIGHT_NO_OPEN: '1' };
const cli = 'node_modules/pencilwright/pencilwright.mjs';
const board = (args, input = '') => spawnSync(process.execPath, [cli, ...args], { input, env, encoding: 'utf8', timeout: 30000 });
const server = spawn(process.execPath, [cli, 'serve'], { env, stdio: 'ignore' });
try {
  for (let i = 0; i < 40 && !(await fetch('http://localhost:4391/').then(() => true, () => false)); i++) await sleep(250);
  for (const name of fs.readdirSync('skills')) {
    const dir = path.join('skills', name), text = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
    const head = /^---\nname: (.+)\ndescription: (.+)\n---\n/.exec(text);
    assert.ok(head, name + ': SKILL.md needs a name and a description');
    assert.equal(head[1], name, name + ': the name must match the folder');
    assert.ok(head[2].length <= 1024, name + ': the description is too long');
    if (name !== 'make-drawing-skill') for (const [, file] of text.matchAll(/\]\(([^)]+)\)/g)) assert.ok(fs.existsSync(path.join(dir, file)), `${name}: ${file} is missing`);
    const example = path.join(dir, 'example.pencil');
    if (!fs.existsSync(example)) continue;
    const { status, stdout, stderr } = board(['--session', name], fs.readFileSync(example, 'utf8'));
    assert.equal(status, 0, `${name}: ${stdout}${stderr}`);
    assert.match(stdout, /\d/, name + ': the board gave no answer');
    assert.doesNotMatch(stdout, /error|conflict/i, `${name}: ${stdout}`);
    console.log('ok', name);
  }
} finally {
  server.kill();
  await sleep(300);
  fs.rmSync(data, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
