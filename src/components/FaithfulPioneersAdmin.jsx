import { useEffect, useState } from 'react';

const emptyStory = {
  day_number: '', category: 'biography', title_en: '', title_ta: '',
  life_en: '', life_ta: '', suffering_en: '', suffering_ta: '',
  body_en: '', body_ta: '', lesson_en: '', lesson_ta: '',
  verse_reference: '', image_url: '', sources_text: '[]', published: false
};

export default function FaithfulPioneersAdmin({ supabase, language = 'en', onSaved }) {
  const tamil = language === 'ta';
  const [stories, setStories] = useState([]);
  const [form, setForm] = useState(emptyStory);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function loadStories() {
    try {
      const { data, error } = await supabase.from('faithful_pioneers_stories')
        .select('*')
        .order('day_number');
      if (error) setMessage(error.message);
      else setStories(data || []);
    } catch (error) {
      setMessage(error?.message || 'Could not load stories. Check your connection and try again.');
    }
  }
  useEffect(() => { loadStories(); }, [supabase]);

  function editStory(story) {
    setEditingId(story.id);
    setForm({
      ...emptyStory,
      ...story,
      sources_text: JSON.stringify(story.sources || [], null, 2)
    });
  }
  function resetForm() { setEditingId(null); setForm(emptyStory); }
  function update(field, value) { setForm(previous => ({ ...previous, [field]: value })); }

  async function save(event) {
    event.preventDefault();
    setMessage('');
    let sources;
    try { sources = JSON.parse(form.sources_text || '[]'); }
    catch { setMessage('Sources must be valid JSON.'); return; }
    if (!Array.isArray(sources)) { setMessage('Sources must be a JSON array.'); return; }
    for (const source of sources) {
      if (source && typeof source === 'object' && source.url) {
        try {
          const url = new URL(source.url);
          if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Invalid protocol');
        } catch {
          setMessage('Each source URL must be a valid http or https link.');
          return;
        }
      }
    }
    if (form.image_url.trim()) {
      try {
        const imageUrl = new URL(form.image_url.trim());
        if (imageUrl.protocol !== 'https:') throw new Error('HTTPS required');
      } catch {
        setMessage('Image URL must be a valid HTTPS link.');
        return;
      }
    }
    const day = Number(form.day_number);
    if (!Number.isInteger(day) || day < 1 || day > 365) {
      setMessage('Day number must be between 1 and 365.'); return;
    }
    if (!form.title_en.trim() || !form.title_ta.trim()) {
      setMessage('Please enter both English and Tamil titles.'); return;
    }
    const payload = {
      day_number: day, category: form.category,
      title_en: form.title_en.trim(), title_ta: form.title_ta.trim(),
      life_en: form.life_en, life_ta: form.life_ta,
      suffering_en: form.suffering_en, suffering_ta: form.suffering_ta,
      body_en: form.body_en, body_ta: form.body_ta,
      lesson_en: form.lesson_en, lesson_ta: form.lesson_ta,
      verse_reference: form.verse_reference, image_url: form.image_url.trim() || null, sources,
      published: Boolean(form.published)
    };
    setBusy(true);
    try {
      const result = editingId
        ? await supabase.from('faithful_pioneers_stories').update(payload).eq('id', editingId)
        : await supabase.from('faithful_pioneers_stories').insert(payload);
      if (result.error) { setMessage(result.error.message); return; }
      setMessage(form.published ? 'Story saved and published.' : 'Draft saved. It is not visible to members.');
      resetForm();
      await loadStories();
      onSaved?.();
    } catch (error) {
      setMessage(error?.message || 'Could not save the story. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  async function deleteDraft(story) {
    if (story.published) { setMessage('Unpublish this story before deleting it.'); return; }
    setBusy(true);
    try {
      const { error } = await supabase.from('faithful_pioneers_stories').delete().eq('id', story.id);
      if (error) {
        setMessage(error.message.includes('foreign key')
          ? 'This story has reading progress recorded. It cannot be deleted without risking members’ history.'
          : error.message);
      } else {
        setMessage('Draft deleted.');
        await loadStories();
        onSaved?.();
      }
    } catch (error) {
      setMessage(error?.message || 'Could not delete the draft. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  return <section className="data-panel faithful-admin">
    <h2>{tamil ? 'விசுவாச முன்னோடிகள் – உள்ளடக்க நிர்வாகம்' : 'Faithful Pioneers – Story Manager'}</h2>
    <p className="muted">{tamil ? 'முதலில் வரைவைச் சேமித்து சரிபார்க்கவும். உறுதிப்படுத்திய பிறகே வெளியிடவும்.' : 'Save drafts first. Publish only after historical and Tamil-language review.'}</p>
    {message && <p className="auth-message" role="status">{message}</p>}
    <div className="admin-form">
      <label>{tamil ? 'கதையைத் தேர்ந்தெடுக்கவும்' : 'Edit an existing story'}</label>
      <select value={editingId || ''} onChange={event => {
        const story = stories.find(item => item.id === event.target.value);
        if (story) editStory(story); else resetForm();
      }}>
        <option value="">{tamil ? 'புதிய கதையை உருவாக்கு' : 'Create a new story'}</option>
        {stories.map(story => <option key={story.id} value={story.id}>Day {story.day_number} – {story.title_en} {story.published ? '(Published)' : '(Draft)'}</option>)}
      </select>
      <form onSubmit={save}>
        <label>Day number (1–365)</label>
        <input type="number" min="1" max="365" required value={form.day_number} onChange={event => update('day_number', event.target.value)}/>
        <label>Category</label>
        <select value={form.category} onChange={event => update('category', event.target.value)}>
          <option value="biography">Biography</option><option value="community">Community history</option>
          <option value="episode">Historical episode</option><option value="translation">Bible translation</option>
          <option value="book_fact">Bible book fact</option>
        </select>
        {[
          ['title_en','English title'],['title_ta','Tamil title'],
          ['life_en','Life / historical background (English)'],['life_ta','வாழ்க்கை / வரலாற்றுப் பின்னணி (தமிழ்)'],
          ['suffering_en','Documented suffering / opposition (English)'],['suffering_ta','ஆதாரமுள்ள துன்புறுத்தல் (தமிழ்)'],
          ['body_en','Story (English)'],['body_ta','கதை (தமிழ்)'],
          ['lesson_en','Spiritual lesson (English)'],['lesson_ta','ஆவிக்குரிய பாடம் (தமிழ்)'],
          ['verse_reference','Bible verse reference'],['image_url','Image URL (HTTPS; optional)']
        ].map(([field,label]) => <label key={field}>{label}<textarea required={field==='title_en'||field==='title_ta'} rows="3" value={form[field] || ''} onChange={event => update(field,event.target.value)}/></label>)}
        <label>Sources (JSON array with title and url)</label>
        <textarea rows="5" value={form.sources_text} onChange={event => update('sources_text',event.target.value)} placeholder='[{"title":"Source","url":"https://..."}]'/>
        <label className="check-row"><input type="checkbox" checked={Boolean(form.published)} onChange={event => update('published',event.target.checked)}/> Publish this story (only after review)</label>
        <div className="admin-actions">
          <button className="primary-btn compact" disabled={busy}>{busy ? 'Saving…' : editingId ? 'Update story' : 'Save story'}</button>
          <button type="button" className="text-btn" onClick={resetForm}>Clear form</button>
        </div>
      </form>
    </div>
    <h3>{tamil ? 'சேமிக்கப்பட்ட கதைகள்' : 'Saved stories'}</h3>
    <ul>{stories.map(story => <li key={story.id}>Day {story.day_number}: {story.title_en} — {story.published ? 'Published' : 'Draft'} {!story.published && <button type="button" className="text-btn" disabled={busy} onClick={() => deleteDraft(story)}>Delete draft</button>}</li>)}</ul>
  </section>;
}
