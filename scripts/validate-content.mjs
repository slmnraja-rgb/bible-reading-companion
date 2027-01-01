import assert from 'node:assert/strict';
import { books, totalChapters, readingsForDay } from '../src/data/biblePlan.js';
import { januaryPioneerStories } from '../src/data/faithfulPioneersJanuary.js';

// Protect the core reading habit: every Bible chapter must appear exactly once
// across the 365-day plan, with no empty reading days.
assert.equal(books.length, 66, 'The reading plan must contain all 66 Bible books.');
assert.equal(totalChapters, 1189, 'The reading plan must cover all 1,189 Bible chapters.');

const chapterReferences = [];
for (let day = 1; day <= 365; day += 1) {
  const readings = readingsForDay(day);
  assert.ok(readings.length > 0, `Reading day ${day} must not be empty.`);
  chapterReferences.push(...readings);
}
assert.equal(chapterReferences.length, 1189, 'All planned daily readings must total 1,189 chapters.');
assert.equal(new Set(chapterReferences).size, 1189, 'A Bible chapter must not be repeated in the annual plan.');

for (const [index, book] of books.entries()) {
  assert.ok(book.name && Number.isInteger(book.chapters) && book.chapters > 0, `Invalid Bible book at index ${index}.`);
}
const planned = new Set(chapterReferences);
for (const book of books) {
  for (let chapter = 1; chapter <= book.chapters; chapter += 1) {
    assert.ok(planned.has(`${book.name} ${chapter}`), `Missing reading: ${book.name} ${chapter}`);
  }
}

// Protect the published January collection from accidental omissions,
// duplicate IDs, missing bilingual text, or broken source references.
assert.equal(januaryPioneerStories.length, 31, 'January must contain 31 researched readings.');
const ids = januaryPioneerStories.map(story => story.id);
assert.equal(new Set(ids).size, ids.length, 'Faithful Pioneer IDs must be unique.');
assert.deepEqual([...ids].sort((a, b) => a - b), Array.from({ length: 31 }, (_, i) => i + 1), 'January reading IDs must run from 1 to 31.');

for (const story of januaryPioneerStories) {
  assert.ok(['biography', 'translation'].includes(story.category), `Unknown category for Pioneer entry ${story.id}.`);
  for (const field of ['title_en', 'title_ta', 'life_en', 'life_ta', 'body_en', 'body_ta', 'lesson_en', 'lesson_ta', 'suffering_en', 'suffering_ta', 'verse_reference']) {
    assert.ok(typeof story[field] === 'string' && story[field].trim(), `Entry ${story.id} is missing ${field}.`);
  }
  assert.ok(Array.isArray(story.sources) && story.sources.length > 0, `Entry ${story.id} must include at least one source.`);
  for (const source of story.sources) {
    assert.ok(typeof source.title === 'string' && source.title.trim(), `Entry ${story.id} has a source without a title.`);
    assert.ok(typeof source.url === 'string' && /^https:\/\//.test(source.url), `Entry ${story.id} has an invalid source URL.`);
  }
  assert.ok(Array.isArray(story.timeline) && story.timeline.length > 0, `Entry ${story.id} must include a timeline.`);
  for (const item of story.timeline) {
    assert.ok(item.date && item.event_en?.trim() && item.event_ta?.trim(), `Entry ${story.id} has an incomplete timeline item.`);
  }
}

console.log('Content validation passed: 66 Bible books, 1,189 unique chapters across 365 days, and 31 bilingual January readings.');
