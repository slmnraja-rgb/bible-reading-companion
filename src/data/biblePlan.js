export const books = [
['Genesis',50],['Exodus',40],['Leviticus',27],['Numbers',36],['Deuteronomy',34],['Joshua',24],['Judges',21],['Ruth',4],['1 Samuel',31],['2 Samuel',24],['1 Kings',22],['2 Kings',25],['1 Chronicles',29],['2 Chronicles',36],['Ezra',10],['Nehemiah',13],['Esther',10],['Job',42],['Psalms',150],['Proverbs',31],['Ecclesiastes',12],['Song of Solomon',8],['Isaiah',66],['Jeremiah',52],['Lamentations',5],['Ezekiel',48],['Daniel',12],['Hosea',14],['Joel',3],['Amos',9],['Obadiah',1],['Jonah',4],['Micah',7],['Nahum',3],['Habakkuk',3],['Zephaniah',3],['Haggai',2],['Zechariah',14],['Malachi',4],['Matthew',28],['Mark',16],['Luke',24],['John',21],['Acts',28],['Romans',16],['1 Corinthians',16],['2 Corinthians',13],['Galatians',6],['Ephesians',6],['Philippians',4],['Colossians',4],['1 Thessalonians',5],['2 Thessalonians',3],['1 Timothy',6],['2 Timothy',4],['Titus',3],['Philemon',1],['Hebrews',13],['James',5],['1 Peter',5],['2 Peter',3],['1 John',5],['2 John',1],['3 John',1],['Jude',1],['Revelation',22]
].map(([name, chapters]) => ({ name, chapters }));

const chaptersOf = list => list.flatMap(book =>
  Array.from({ length: book.chapters }, (_, i) => book.name + ' ' + (i + 1))
);

const wisdomNames = new Set(['Psalms', 'Proverbs', 'Ecclesiastes']);
const newTestament = books.slice(39);
const wisdom = books.filter(book => wisdomNames.has(book.name));
const oldTestament = books.filter(book => !wisdomNames.has(book.name) && !newTestament.includes(book));

const streams = [
  chaptersOf(newTestament),
  chaptersOf(oldTestament),
  chaptersOf(wisdom)
];

export const totalChapters = streams.reduce((sum, stream) => sum + stream.length, 0);

// Spread all three reading streams across 365 days. Each chapter appears once;
// the Old Testament stream supplies extra chapters so the whole Bible is completed.
export function readingsForDay(day) {
  if (!Number.isInteger(day) || day < 1 || day > 365) return [];
  const readings = [];
  streams.forEach(stream => {
    const start = Math.floor((day - 1) * stream.length / 365);
    const end = Math.floor(day * stream.length / 365);
    readings.push(...stream.slice(start, end));
  });
  return readings;
}
