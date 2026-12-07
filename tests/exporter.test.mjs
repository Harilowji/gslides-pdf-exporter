import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { sanitizeFilename, normalizeSlideRange, clampCaptureRect } = require('../utils.js');

test('sanitizeFilename strips invalid filesystem characters and falls back cleanly', () => {
  assert.equal(sanitizeFilename('Deck: Part 1/2? *final*'), 'Deck_ Part 1_2_ _final_');
  assert.equal(sanitizeFilename('   '), 'Google_Slides_Presentation');
});

test('normalizeSlideRange clamps start/end within detected totalSlides', () => {
  assert.deepEqual(normalizeSlideRange(0, null, 25), {
    startSlide: 1,
    endSlide: 25,
    totalSlides: 25
  });
  assert.deepEqual(normalizeSlideRange(10, 4, 15), {
    startSlide: 10,
    endSlide: 10,
    totalSlides: 15
  });
  assert.deepEqual(normalizeSlideRange(5, 99, 12), {
    startSlide: 5,
    endSlide: 12,
    totalSlides: 12
  });
});

test('clampCaptureRect bounds coordinates strictly within screenshot dimensions', () => {
  const clamped = clampCaptureRect({ left: -10, top: 20, width: 1000, height: 600 }, 2, 1920, 1080);
  assert.deepEqual(clamped, { sx: 0, sy: 40, sw: 1920, sh: 1040 });

  const offscreen = clampCaptureRect({ left: 2000, top: 0, width: 100, height: 100 }, 1, 1920, 1080);
  assert.equal(offscreen.sw, 0);
});
