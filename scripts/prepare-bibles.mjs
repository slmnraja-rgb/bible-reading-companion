import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { books as readingPlanBooks } from '../src/data/biblePlan.js';

const [tamilDirectory, kjvDirectory] = process.argv.slice(2);
if (!tamilDirectory || !kjvDirectory) {
  throw new Error('Usage: node scripts/prepare-bibles.mjs <tamil-usfm-directory> <kjv-usfm-directory>');
}

function cleanVerseText(value) {
  let text = value;
  text = text.replace(/\\f\b.*?\\f\*/g, '').replace(/\\x\b.*?\\x\*/g, '');
  text = text.replace(/\\\+?w\s+([^|\\]+)\|[^\\]*\\\+?w\*/g, '$1');
  text = text.replace(/\\\+?[A-Za-z0-9]+\*?/g, '');
  text = text.replace(/[¶]/g, '').replace(/~/g, ' ');
  return text.replace(/\s+/g, ' ').trim();
}

function parseBook(filePath, language, index) {
  const source = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '');
  const lines = source.split(/\r?\n/);
  let code = '';
  let tamilName = '';
  let chapterNumber = 0;
  let verseNumber = 0;
  const chapters = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    let match = line.match(/^\\id\s+([A-Z0-9]+)/);
    if (match) code = match[1];

    match = line.match(/^\\mt1\s+(.+)$/);
    if (match && !tamilName) tamilName = match[1].trim();

    match = line.match(/^\\c\s+(\d+)/);
    if (match) {
      chapterNumber = Number(match[1]);
      verseNumber = 0;
      if (chapterNumber !== chapters.length + 1) {
        throw new Error(path.basename(filePath) + ': unexpected chapter sequence at ' + chapterNumber);
      }
      chapters.push({ number: chapterNumber, verses: [] });
      continue;
    }

    match = line.match(/^\\v\s+(\d+)(?:[-–](\d+))?\s*(.*)$/);
    if (match) {
      if (!chapterNumber) throw new Error(path.basename(filePath) + ': verse appears before first chapter');
      if (match[2]) throw new Error(path.basename(filePath) + ': verse bridge ' + match[1] + '-' + match[2] + ' needs manual review');
      verseNumber = Number(match[1]);
      const current = chapters[chapters.length - 1];
      if (verseNumber !== current.verses.length + 1) {
        throw new Error(path.basename(filePath) + ' ' + chapterNumber + ': unexpected verse sequence at ' + verseNumber);
      }
      const text = cleanVerseText(match[3]);
      if (!text || /strong\\s*=|\\|/.test(text)) {
        throw new Error(path.basename(filePath) + ' ' + chapterNumber + ':' + verseNumber + ': unparsed USFM markup');
      }
      current.verses.push({ number: verseNumber, text });
      continue;
    }

    if (chapterNumber && verseNumber && line && !line.startsWith('\\')) {
      const current = chapters[chapters.length - 1];
      const verse = current.verses[current.verses.length - 1];
      verse.text = (verse.text + ' ' + cleanVerseText(line)).trim();
    }
  }

  if (!code || chapters.length !== readingPlanBooks[index]?.chapters) {
    throw new Error(path.basename(filePath) + ': missing book code or incorrect chapter count');
  }
  if (chapters.some(chapter => !chapter.verses.length || chapter.verses.some(verse => !verse.text))) {
    throw new Error(path.basename(filePath) + ': empty chapter or verse found');
  }

  return {
    code,
    name: language === 'ta' ? (tamilName || readingPlanBooks[index].name) : readingPlanBooks[index].name,
    nameEn: readingPlanBooks[index].name,
    chapters
  };
}

function prepare(directory, language, metadata) {
  const files = fs.readdirSync(directory)
    .filter(name => name.toLowerCase().endsWith('.usfm'))
    .sort((a, b) => Number(a.match(/^\\d+/)?.[0] || 0) - Number(b.match(/^\\d+/)?.[0] || 0));

  if (files.length !== 66) throw new Error(language + ': expected 66 USFM files, found ' + files.length);

  const parsedBooks = files.map((file, index) => parseBook(path.join(directory, file), language, index));
  const chapterCount = parsedBooks.reduce((sum, book) => sum + book.chapters.length, 0);
  const verseCount = parsedBooks.reduce((sum, book) => sum + book.chapters.reduce((n, chapter) => n + chapter.verses.length, 0), 0);

  if (chapterCount !== 1189 || verseCount !== 31102) {
    throw new Error(language + ': validation failed (' + parsedBooks.length + ' books, ' + chapterCount + ' chapters, ' + verseCount + ' verses)');
  }

  const data = {
    schemaVersion: 1,
    language,
    version: metadata.version,
    source: metadata.source,
    attribution: metadata.attribution,
    books: parsedBooks
  };
  const outputDirectory = path.resolve('public/bibles');
  fs.mkdirSync(outputDirectory, { recursive: true });
  const outputPath = path.join(outputDirectory, metadata.output);
  fs.writeFileSync(outputPath, gzipSync(Buffer.from(JSON.stringify(data), 'utf8'), { level: 9 }));
  console.log(language + ': ' + parsedBooks.length + ' books, ' + chapterCount + ' chapters, ' + verseCount + ' verses -> ' + outputPath);
}

prepare(tamilDirectory, 'ta', {
  version: 'Tamil Bible Old Version 1957 (Sathiyavedam)',
  source: 'https://github.com/tfbf/Bible-Tamil-Sathiyavedam-1957',
  attribution: '1957 printing by the Bible Society of India and Ceylon; digitized by The Free Bible Foundation. Public domain in India; the TFBF transcription repository includes an MIT licence.',
  output: 'tamil-ov1957.json.gz'
});

prepare(kjvDirectory, 'en', {
  version: 'King James (Authorized) Version — standardized text of 1769',
  source: 'https://ebible.org/details.php?id=engkjv',
  attribution: 'Text supplied by eBible.org and Crosswire Bible Society. Public domain outside the United Kingdom; the source notes UK printing/import restrictions.',
  output: 'kjv-1769.json.gz'
});
