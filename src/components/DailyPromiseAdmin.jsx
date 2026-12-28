import { useEffect, useState } from 'react';

export default function DailyPromiseAdmin({ supabase, session, currentDay, onSaved }) {
  const [rows, setRows] = useState([]);
  const [day, setDay] = useState(currentDay);
  const [reference, setReference] = useState('');
  const [verseEn, setVerseEn] = useState('');
  const [verseTa, setVerseTa] = useState('');
  const [published, setPublished] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => { loadRows(); }, []);

  async function loadRows(preferredDay = currentDay) {
    const { data, error } = await supabase
      .from('daily_promises')
      .select('day_number,reference,verse_en,verse_ta,published')
      .order('day_number');
    if (error) { setMessage('Could not load promises: ' + error.message); return; }
    setRows(data || []);
    loadDay(preferredDay, data || []);
  }

  function loadDay(value, source = rows) {
    const number = Number(value);
    setDay(number);
    const item = source.find(row => row.day_number === number);
    setReference(item?.reference || '');
    setVerseEn(item?.verse_en || '');
    setVerseTa(item?.verse_ta || '');
    setPublished(item?.published ?? true);
    setMessage('');
  }

  async function savePromise(event) {
    event.preventDefault();
    if (!reference.trim() || !verseEn.trim() || !verseTa.trim()) {
      setMessage('Please enter the Bible reference and both language versions.');
      return;
    }
    setBusy(true);
    setMessage('');
    const { error } = await supabase.from('daily_promises').upsert({
      day_number: day,
      reference: reference.trim(),
      verse_en: verseEn.trim(),
      verse_ta: verseTa.trim(),
      published,
      updated_at: new Date().toISOString(),
      updated_by: session.user.id
    }, { onConflict: 'day_number' });
    setBusy(false);
    if (error) { setMessage('Save failed: ' + error.message); return; }
    setMessage('Daily Promise for day ' + day + ' saved successfully.');
    await loadRows(day);
    if (day === currentDay && published && onSaved) onSaved();
  }

  const filledCount = rows.filter(row => row.published).length;

  return <div className="daily-promise-admin">
    <h2>Manage the 365 Daily Promises</h2>
    <p className="muted">Add or edit one shared promise for each day. All members see the same published verse, in their selected language.</p>
    <p className="promise-count">{filledCount} of 365 days currently have a published promise.</p>
    <form className="admin-form" onSubmit={savePromise}>
      <label htmlFor="promise-day">Choose day of the year</label>
      <select id="promise-day" value={day} onChange={event => loadDay(event.target.value)}>
        {Array.from({ length: 365 }, (_, index) => {
          const number = index + 1;
          const item = rows.find(row => row.day_number === number);
          return <option key={number} value={number}>Day {number}{item ? (item.published ? ' · Published' : ' · Unpublished') : ' · Empty'}</option>;
        })}
      </select>
      <label htmlFor="promise-reference">Bible reference</label>
      <input id="promise-reference" value={reference} onChange={event => setReference(event.target.value)} placeholder="Example: Psalm 23:1" required />
      <label htmlFor="promise-en">Verse in English</label>
      <textarea id="promise-en" value={verseEn} onChange={event => setVerseEn(event.target.value)} placeholder="Enter the English verse" required />
      <label htmlFor="promise-ta">வசனம் தமிழில்</label>
      <textarea id="promise-ta" value={verseTa} onChange={event => setVerseTa(event.target.value)} placeholder="உங்கள் விருப்பமான தமிழ் வேதாகமப் பதிப்பிலிருந்து உள்ளிடவும்" required />
      <label className="promise-publish-toggle"><input type="checkbox" checked={published} onChange={event => setPublished(event.target.checked)} /> Publish this promise for everyone</label>
      <button className="primary-btn compact" disabled={busy}>{busy ? 'Saving…' : 'Save Daily Promise'}</button>
    </form>
    {message && <p className="notice">{message}</p>}
  </div>;
}
