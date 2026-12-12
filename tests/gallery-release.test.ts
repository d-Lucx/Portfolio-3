import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { galleryHtml } from '../content/gallery/generated.mjs';

test('gallery displays the approved set and references only local image assets', () => {
  const ids = [...galleryHtml.matchAll(/data-project="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, 33);
  for (const id of ['gray-code', 'dice-game', '8086-calculator', 'yongbao', 'mlbb-pick-ban', 'mlbb-tournament']) assert.ok(!ids.includes(id), id);
  assert.ok(galleryHtml.includes('src="/projects/hub-castle.webp"'));
  for (const m of galleryHtml.matchAll(/<img [^>]+src="([^"]+)"/g)) {
    assert.ok(m[1].startsWith('/projects/'));
    assert.ok(existsSync(new URL('../public' + m[1], import.meta.url)), m[1]);
  }
  assert.doesNotMatch(galleryHtml, /127\.0\.0\.1|chatgpt\.site|DESIGN PREVIEW/);
});

test('demo and source controls open safely in a new tab', () => {
  const links = [...galleryHtml.matchAll(/<a class="text-link project-external"[^>]*>/g)];
  assert.ok(links.length > 20);
  for (const [tag] of links) {
    assert.match(tag, /target="_blank"/);
    assert.match(tag, /rel="noopener noreferrer"/);
    assert.match(tag, /opens in a new tab/);
  }
  assert.match(galleryHtml, /href="\/activity"/);
});
