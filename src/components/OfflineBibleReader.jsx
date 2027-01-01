import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Download, Trash2, WifiOff } from 'lucide-react';
import './OfflineBibleReader.css';

const DATABASE = 'bible-reading-companion-offline';
const STORE = 'packages';

const editions = {
  ta: {
    id: 'tamil-ov1957',
    file: 'tamil-ov1957.json.gz',
    size: 'about 1.7 MB',
    label: 'Tamil Bible Old Version 1957 (Sathiyavedam)'
  },
  en: {
    id: 'kjv-1769',
    file: 'kjv-1769.json.gz',
    size: 'about 1.3 MB',
    label: 'King James Version — standardized text of 1769'
  }
};

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('This browser does not support local Bible storage.'));
      return;
    }
    const request = indexedDB.open(DATABASE, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open local storage.'));
  });
}

async function getStoredPackage(id) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readonly');
    const request = transaction.objectStore(STORE).get(id);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
    transaction.onerror = () => reject(transaction.error);
  });
}

async function saveStoredPackage(value) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readwrite');
    transaction.objectStore(STORE).put(value);
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => { db.close(); reject(transaction.error); };
    transaction.onabort = () => { db.close(); reject(transaction.error || new Error('Local save was cancelled.')); };
  });
}

async function removeStoredPackage(id) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readwrite');
    transaction.objectStore(STORE).delete(id);
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => { db.close(); reject(transaction.error); };
  });
}

async function decodeCompressedPackage(buffer) {
  if (!('DecompressionStream' in window)) {
    throw new Error('This browser cannot unpack the offline Bible file. Please update Chrome or Edge.');
  }
  const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'));
  const json = await new Response(stream).text();
  const data = JSON.parse(json);
  const chapters = data.books?.reduce((sum, book) => sum + (book.chapters?.length || 0), 0) || 0;
  const verses = data.books?.reduce((sum, book) => sum + (book.chapters || []).reduce((n, chapter) => n + (chapter.verses?.length || 0), 0), 0) || 0;
  if (data.schemaVersion !== 1 || data.books?.length !== 66 || chapters !== 1189 || verses !== 31102) {
    throw new Error('The downloaded Bible package did not pass its completeness check.');
  }
  return data;
}

export default function OfflineBibleReader({ language = 'en', initialReference = '' }) {
  const tamil = language === 'ta';
  const edition = editions[tamil ? 'ta' : 'en'];
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [bookCode, setBookCode] = useState('GEN');
  const [chapterNumber, setChapterNumber] = useState(1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setData(null);
    setStatus('');
    getStoredPackage(edition.id)
      .then(async stored => {
        if (!active) return;
        if (!stored) {
          setData(null);
          return;
        }
        const parsed = await decodeCompressedPackage(stored.data);
        if (active) setData(parsed);
      })
      .catch(error => {
        if (active) setStatus(error.message || 'Could not read the saved Bible text.');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [edition.id]);

  useEffect(() => {
    if (!data || !initialReference) return;
    const match = initialReference.match(/^(.*)\s+(\d+)$/);
    if (!match) return;
    const book = data.books.find(item => item.nameEn.toLowerCase() === match[1].toLowerCase());
    if (book) {
      setBookCode(book.code);
      setChapterNumber(Math.min(book.chapters.length, Number(match[2])));
    }
  }, [data, initialReference]);

  const selectedBook = useMemo(
    () => data?.books.find(book => book.code === bookCode) || data?.books[0] || null,
    [data, bookCode]
  );
  const selectedChapter = selectedBook?.chapters.find(chapter => chapter.number === chapterNumber) || selectedBook?.chapters[0];

  async function downloadBible() {
    setBusy(true);
    setStatus(tamil ? 'வேதாகம உரை பதிவிறக்கம் செய்யப்படுகிறது…' : 'Downloading the Bible text…');
    try {
      const response = await fetch(import.meta.env.BASE_URL + 'bibles/' + edition.file, { cache: 'no-store' });
      if (!response.ok) throw new Error('The Bible download is not available right now. Please reconnect and try again.');
      const compressed = await response.arrayBuffer();
      const parsed = await decodeCompressedPackage(compressed);
      await saveStoredPackage({
        id: edition.id,
        version: parsed.version,
        data: compressed,
        downloadedAt: new Date().toISOString()
      });
      setData(parsed);
      setStatus(tamil ? 'தமிழ் வேதாகமம் இந்தச் சாதனத்தில் சேமிக்கப்பட்டது.' : 'The English Bible is saved on this device.');
    } catch (error) {
      setStatus(error.message || 'The Bible could not be downloaded. Please try again while online.');
    } finally {
      setBusy(false);
    }
  }

  async function removeBible() {
    if (!window.confirm(tamil ? 'இந்தச் சாதனத்திலிருந்து தமிழ் வேதாகமத்தை நீக்கவா?' : 'Remove this Bible from this device?')) return;
    try {
      await removeStoredPackage(edition.id);
      setData(null);
      setStatus(tamil ? 'இந்தச் சாதனத்திலிருந்து வேதாகம உரை நீக்கப்பட்டது.' : 'The Bible text was removed from this device.');
    } catch (error) {
      setStatus(error.message || 'Could not remove the saved Bible.');
    }
  }

  return (
    <div className="offline-bible">
      <div className="offline-bible-intro">
        <div className="offline-bible-icon"><BookOpen size={22}/></div>
        <div>
          <h2>{tamil ? 'வேதாகம வாசிப்பு' : 'Bible Reader'}</h2>
          <p>{edition.label}</p>
        </div>
      </div>

      {loading ? (
        <div className="offline-bible-message">{tamil ? 'இந்தச் சாதனத்தில் சேமிக்கப்பட்ட உரையைச் சரிபார்க்கிறது…' : 'Checking for a Bible saved on this device…'}</div>
      ) : !data ? (
        <div className="offline-bible-download">
          <WifiOff size={22}/>
          <h3>{tamil ? 'ஆஃப்லைன் வாசிப்புக்காக வேதாகமத்தைப் பதிவிறக்கவும்' : 'Download for offline reading'}</h3>
          <p>{tamil
            ? 'ஒருமுறை இணையத்துடன் இருக்கும்போது பதிவிறக்குங்கள். அதன் பிறகு இந்தச் சாதனத்தில் இணையமின்றியும் அதிகாரங்களை வாசிக்கலாம்.'
            : 'Download once while connected to the internet. You can then read Bible chapters on this device without a connection.'}</p>
          <button className="primary-btn compact" onClick={downloadBible} disabled={busy}>
            <Download size={16}/>{busy ? (tamil ? 'பதிவிறக்குகிறது…' : 'Downloading…') : (tamil ? 'தமிழ் வேதாகமத்தைப் பதிவிறக்கு' : 'Download English Bible')}
          </button>
          <small>{edition.size} compressed download · 66 books · 1,189 chapters</small>
        </div>
      ) : (
        <>
          <div className="offline-bible-saved">
            <span>✓ {tamil ? 'இந்தச் சாதனத்தில் சேமிக்கப்பட்டுள்ளது' : 'Saved on this device'}</span>
            <button type="button" className="offline-bible-remove" onClick={removeBible}><Trash2 size={14}/>{tamil ? 'நீக்கு' : 'Remove'}</button>
          </div>
          <div className="offline-bible-selectors">
            <label>
              {tamil ? 'புத்தகம்' : 'Book'}
              <select value={selectedBook?.code || ''} onChange={event => { setBookCode(event.target.value); setChapterNumber(1); }}>
                {data.books.map(book => <option key={book.code} value={book.code}>{tamil ? book.name : book.nameEn}</option>)}
              </select>
            </label>
            <label>
              {tamil ? 'அதிகாரம்' : 'Chapter'}
              <select value={selectedChapter?.number || 1} onChange={event => setChapterNumber(Number(event.target.value))}>
                {(selectedBook?.chapters || []).map(chapter => <option key={chapter.number} value={chapter.number}>{chapter.number}</option>)}
              </select>
            </label>
          </div>
          <div className="offline-bible-reading" lang={tamil ? 'ta' : 'en'}>
            <h3>{tamil ? selectedBook?.name : selectedBook?.nameEn} {selectedChapter?.number}</h3>
            {selectedChapter?.verses.map(verse => (
              <p className="offline-bible-verse" key={verse.number}>
                <sup>{verse.number}</sup>{' '}{verse.text}
              </p>
            ))}
          </div>
          <div className="offline-bible-attribution">
            <b>{tamil ? 'பதிப்பு மற்றும் மூலம்' : 'Edition and source'}</b>
            <p>{data.version}</p>
            <p>{data.attribution}</p>
            <a href={data.source} target="_blank" rel="noreferrer">{tamil ? 'மூலத்தைப் பார்க்கவும்' : 'View source'}</a>
          </div>
        </>
      )}
      {status && <p className="offline-bible-status" role="status">{status}</p>}
      <p className="offline-bible-note">{tamil
        ? 'குறிப்பு: இந்த வசன உரை மட்டும் ஆஃப்லைனில் கிடைக்கும். வாசிப்பு முன்னேற்றம், ஜெபக் குறிப்புகள் மற்றும் பகிரப்பட்ட உள்ளடக்கத்திற்கு இணையம் தேவை.'
        : 'Note: Bible text is available offline. Reading progress, prayer entries and shared content still require an internet connection.'}</p>
    </div>
  );
}
