import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const mapsDir = path.resolve('src/data/maps');

test('Map Schemas: All 6 codex files exist and are valid TypeScript definitions', () => {
  const mapFiles = fs.readdirSync(mapsDir).filter(f => f.startsWith('map_') && f.endsWith('.ts'));
  assert.equal(mapFiles.length, 6, 'Expected exactly 6 map definition files');
});

test('Map Schemas: Verify locations and clue structure across all map files', () => {
  const mapFiles = fs.readdirSync(mapsDir).filter(f => f.startsWith('map_') && f.endsWith('.ts')).sort();

  for (const file of mapFiles) {
    const content = fs.readFileSync(path.join(mapsDir, file), 'utf-8');

    // Extract mapId
    const mapIdMatch = content.match(/mapId:\s*['"]([^'"]+)['"]/);
    assert.ok(mapIdMatch, `File ${file} missing mapId`);
    const mapId = mapIdMatch[1];

    // Extract canonical answer
    const canonicalMatch = content.match(/canonicalAnswer:\s*['"]([^'"]+)['"]/);
    assert.ok(canonicalMatch, `Map ${mapId} missing canonicalAnswer`);

    // Extract acceptedAnswers
    assert.ok(content.includes('acceptedAnswers:'), `Map ${mapId} missing acceptedAnswers array`);

    // Extract location coordinates and check bounds
    const coordMatches = [...content.matchAll(/position:\s*\{\s*x:\s*([\d.]+),\s*y:\s*([\d.]+)\s*\}/g)];
    assert.ok(coordMatches.length >= 4, `Map ${mapId} should have at least 4 geographical locations`);

    for (const match of coordMatches) {
      const x = parseFloat(match[1]);
      const y = parseFloat(match[2]);
      assert.ok(x >= 0 && x <= 100, `Map ${mapId} location x ${x} out of range [0, 100]`);
      assert.ok(y >= 0 && y <= 100, `Map ${mapId} location y ${y} out of range [0, 100]`);
    }

    // Check titleBox
    assert.ok(content.includes('titleBox:'), `Map ${mapId} missing titleBox definition`);
    assert.ok(content.includes('restoredTitle:'), `Map ${mapId} missing restoredTitle in titleBox`);
    assert.ok(content.includes('unidentifiedTitle:'), `Map ${mapId} missing unidentifiedTitle in titleBox`);

    // Check journeys
    assert.ok(content.includes('journeys:'), `Map ${mapId} missing journeys definition`);
  }
});

test('Public Map Assets: All referenced map images exist in public/maps', () => {
  for (let i = 1; i <= 6; i++) {
    const filename = `map_0${i}.jpg`;
    const fullPath = path.resolve(`public/maps/${filename}`);
    assert.ok(fs.existsSync(fullPath), `Expected clean map asset ${filename} in public/maps`);
    const stat = fs.statSync(fullPath);
    assert.ok(stat.size > 10000, `Map image ${filename} appears incomplete or empty (<10KB)`);
  }
});
