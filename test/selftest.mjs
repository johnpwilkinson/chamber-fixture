import assert from 'node:assert';
import { readFileSync, existsSync } from 'node:fs';
assert.ok(existsSync('README.md'), 'fixture repo carries its README');
assert.ok(readFileSync('README.md', 'utf8').trim().length > 0, 'README non-empty');
console.log('fixture selftest: OK');
