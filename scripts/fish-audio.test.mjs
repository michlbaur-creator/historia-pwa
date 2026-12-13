import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { loadEpisodes } from './load-scenes.mjs';
const episodes = await loadEpisodes();
const records = JSON.parse(await readFile(new URL('../app/data/fishAudio.generated.json', import.meta.url), 'utf8'));
test('All 52 scenes use complete Fish recordings of the approved text and measured durations', async () => {
  assert.equal(records.length, 52);
  assert.equal(new Set(records.map(r => r.path)).size, 52);
  for (const [e, scenes] of episodes.entries()) for (const scene of scenes) {
    const record = records.find(r => r.episode === e + 1 && r.scene === scene.id);
    assert.ok(record);
    assert.equal(scene.audio, record.path);
    assert.equal(scene.duration, record.duration);
    assert.ok(record.duration > 10 && record.duration < 120);
    assert.equal(createHash('sha256').update(scene.narration).digest('hex'), record.textSha256);
    assert.ok((await stat(new URL('../public' + record.path, import.meta.url))).size > 10000);
    if (e === 0) {
      const caption = await readFile(new URL('../public' + scene.caption, import.meta.url), 'utf8');
      assert.ok(caption.includes(scene.narration));
      const end = caption.match(/--> (\d+):(\d+):(\d+)\.(\d+)/);
      assert.ok(end);
      const seconds = +end[1]*3600 + +end[2]*60 + +end[3] + +end[4]/1000;
      assert.ok(Math.abs(seconds - record.duration) < .001);
    }
  }
});
