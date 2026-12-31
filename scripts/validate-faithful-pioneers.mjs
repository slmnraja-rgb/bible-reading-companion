import { readFileSync } from 'node:fs';

const path = 'content/faithful-pioneers/drafts/initial-verified-drafts.json';
const categories = new Set(['biography', 'community', 'episode', 'translation', 'book_fact']);
const requiredText = [
  'title_en', 'title_ta', 'life_en', 'life_ta',
  'body_en', 'body_ta', 'lesson_en', 'lesson_ta', 'verse_reference'
];
const days = new Set();
const errors = [];
let stories;

try {
  stories = JSON.parse(readFileSync(path, 'utf8'));
} catch (error) {
  console.error(`Could not read or parse ${path}: ${error.message}`);
  process.exit(1);
}

if (!Array.isArray(stories)) {
  console.error('Faithful Pioneers draft validation failed:');
  console.error('- Draft file must contain a JSON array.');
  process.exit(1);
}

for (const [index, story] of stories.entries()) {
  const label = `Draft ${index + 1}`;
  if (!story || typeof story !== 'object' || Array.isArray(story)) {
    errors.push(`${label}: each draft must be a JSON object.`);
    continue;
  }

  if (!Number.isInteger(story.day_number) || story.day_number < 1 || story.day_number > 365) {
    errors.push(`${label}: day_number must be an integer from 1 to 365.`);
  } else if (days.has(story.day_number)) {
    errors.push(`${label}: duplicate day_number ${story.day_number}.`);
  } else {
    days.add(story.day_number);
  }

  if (!categories.has(story.category)) errors.push(`${label}: unsupported category "${story.category}".`);
  for (const field of requiredText) {
    if (typeof story[field] !== 'string' || !story[field].trim()) {
      errors.push(`${label}: missing required bilingual field ${field}.`);
    }
  }
  if (!Array.isArray(story.sources) || story.sources.length === 0) {
    errors.push(`${label}: at least one historical source is required.`);
  } else {
    for (const [sourceIndex, source] of story.sources.entries()) {
      const sourceLabel = `${label}: source ${sourceIndex + 1}`;
      if (!source || typeof source !== 'object' || Array.isArray(source)) {
        errors.push(`${sourceLabel} must be an object with a title and URL.`);
        continue;
      }
      if (typeof source.title !== 'string' || !source.title.trim()) {
        errors.push(`${sourceLabel} needs a title.`);
      }
      try {
        if (typeof source.url !== 'string' || !source.url.trim()) throw new Error('missing URL');
        const url = new URL(source.url);
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error('unsupported protocol');
      } catch {
        errors.push(`${sourceLabel} needs a valid HTTP(S) URL.`);
      }
    }
  }
  if (story.published !== false) {
    errors.push(`${label}: starter records must remain unpublished until reviewed.`);
  }
}

if (errors.length) {
  console.error('Faithful Pioneers draft validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Faithful Pioneers: ${stories.length} unpublished bilingual drafts passed structural checks; ${days.size} unique day numbers.`);
console.log('This validates structure only, not historical accuracy or Tamil proofreading.');
