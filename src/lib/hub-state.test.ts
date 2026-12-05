import { test } from 'node:test';
import assert from 'node:assert/strict';
import { controllerGames, isConsoleStyle, normalizeTheme } from './hub-state';

test('Landscape and Portrait are both persistent console styles', () => {
  assert.equal(isConsoleStyle('landscape'), true);
  assert.equal(isConsoleStyle('portrait'), true);
  assert.equal(isConsoleStyle('moony'), false);
  assert.equal(normalizeTheme('landscape'), 'landscape');
  assert.equal(normalizeTheme('portrait'), 'portrait');
});
test('Existing console preferences migrate to Landscape', () => {
  assert.equal(normalizeTheme('console'), 'landscape');
  assert.equal(normalizeTheme('unknown'), 'moony');
});
test('Controller collection excludes unsupported and external-only games', () => {
  assert.deepEqual(controllerGames([
    { id: 'moon-marks', controller: true },
    { id: 'monkeytype', externalOnly: true },
    { id: 'external', controller: true, externalOnly: true },
    { id: 'unknown' },
  ]).map(g => g.id), ['moon-marks']);
});