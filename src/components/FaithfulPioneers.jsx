import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Clock3, Search } from 'lucide-react';

// Story content is fetched on demand from Supabase. Images are not preloaded.
function safeSourceUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : null;
  } catch {
    return null;
  }
}
const categories = [
  { value: 'all', en: 'All categories', ta: 'அனைத்து வகைகள்' },
  { value: 'biography', en: 'Biography', ta: 'வாழ்க்கை வரலாறு' },
  { value: 'community', en: 'Community history', ta: 'சமூக வரலாறு' },
  { value: 'episode', en: 'Historical episode', ta: 'வரலாற்று நிகழ்வு' },
  { value: 'translation', en: 'Bible translation', ta: 'வேதாகம மொழிபெயர்ப்பு' },
  { value: 'book_fact', en: 'Bible book fact', ta: 'வேதாகம புத்தகச் சிறப்பு' },
];

export default function FaithfulPioneers({ supabase, session, language = 'en', isAdmin = false }) {
  const tamil = language === 'ta';
  const [stories, setStories] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const [progressBusy, setProgressBusy] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setMessage('');
      try {
        const [{ data, error }, { data: progress, error: progressError }] = await Promise.all([
          supabase.from('faithful_pioneers_stories').select('id,day_number,category,title_en,title_ta,body_en,body_ta,life_en,life_ta,suffering_en,suffering_ta,lesson_en,lesson_ta,verse_reference,sources,image_url').eq('published', true).order('day_number'),
          supabase.from('faithful_pioneers_progress').select('day_number').eq('user_id', session.user.id),
        ]);
        if (!active) return;
        if (error) setMessage(error.message);
        else setStories(data || []);
        if (progressError) setMessage(progressError.message);
        else setCompleted((progress || []).map(row => row.day_number));
      } catch (error) {
        if (active) setMessage(error?.message || 'Could not load stories. Check your connection and try again.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [supabase, session, refreshKey]);

  const visibleStories = useMemo(() => stories.filter(story => {
    const text = [story.title_en, story.title_ta, story.life_en, story.life_ta, story.suffering_en, story.suffering_ta, story.body_en, story.body_ta, story.lesson_en, story.lesson_ta, story.verse_reference].join(' ').toLowerCase();
    return (category === 'all' || story.category === category) && (!search.trim() || text.includes(search.trim().toLowerCase()));
  }), [stories, category, search]);

  async function toggleCompleted(story) {
    if (progressBusy) return;
    setProgressBusy(true);
    setMessage('');
    const done = completed.includes(story.day_number);
    try {
      const result = done
        ? await supabase.from('faithful_pioneers_progress').delete().eq('user_id', session.user.id).eq('day_number', story.day_number)
        : await supabase.from('faithful_pioneers_progress').insert({ user_id: session.user.id, day_number: story.day_number });
      if (result.error) { setMessage(result.error.message); return; }
      setCompleted(previous => done ? previous.filter(day => day !== story.day_number) : [...previous, story.day_number]);
    } catch (error) {
      setMessage(error?.message || 'Could not update reading progress. Please try again.');
    } finally {
      setProgressBusy(false);
    }
  }

  const text = (en, ta) => tamil ? (ta || en || '') : (en || ta || '');
  const selectedDone = selected && completed.includes(selected.day_number);

  return <div className="data-panel faithful-pioneers">
    <div className="faithful-heading">
      <div><p className="eyebrow">{tamil ? 'விசுவாசத்தின் சாட்சிகள்' : 'WITNESSES OF FAITH'}</p>
        <h2>{tamil ? 'விசுவாச முன்னோடிகள் – 365 கதைகள்' : 'Faithful Pioneers – 365 Stories of Faith'}</h2>
        <p className="muted">{tamil ? 'கிறிஸ்துவுக்காக உறுதியாக நின்றவர்களின் வரலாறும் ஆவிக்குரிய பாடங்களும்.' : 'Historical accounts and spiritual lessons from people who stood steadfast in faith.'}</p>
      </div>
      <div className="faithful-progress"><strong>{stories.filter(story => completed.includes(story.day_number)).length}/{stories.length}</strong><span>{tamil ? 'படித்த கதைகள்' : 'Stories read'}</span></div>
    </div>
    {message && <p className="auth-message" role="status">{message}</p>}
    {selected ? <article className="faithful-story">
      <button className="text-btn" onClick={() => setSelected(null)}>← {tamil ? 'அனைத்து கதைகளுக்கும் திரும்பு' : 'Back to all stories'}</button>
      <small>{tamil ? 'நாள்' : 'DAY'} {selected.day_number} · {categories.find(item => item.value === selected.category)?.[tamil ? 'ta' : 'en'] || selected.category}</small>
      <h2>{text(selected.title_en, selected.title_ta)}</h2>
      {selected.image_url?.startsWith('https://') && <img className="faithful-story-image" src={selected.image_url} alt={text(selected.title_en, selected.title_ta)} loading="lazy" />}
      {(selected.life_en || selected.life_ta) && <p>{text(selected.life_en, selected.life_ta)}</p>}
      {(selected.suffering_en || selected.suffering_ta) && <div className="faithful-suffering"><b>{tamil ? 'அவர்கள் சந்தித்த துன்பங்கள்' : 'Suffering and opposition'}</b><p>{text(selected.suffering_en, selected.suffering_ta)}</p></div>}
      {(selected.body_en || selected.body_ta) && <p>{text(selected.body_en, selected.body_ta)}</p>}
      {(selected.lesson_en || selected.lesson_ta) && <div className="faithful-lesson"><b>{tamil ? 'ஆவிக்குரிய பாடம்' : 'Spiritual lesson'}</b><p>{text(selected.lesson_en, selected.lesson_ta)}</p></div>}
      {selected.verse_reference && <p><b>{tamil ? 'வேதாகம வசனம்:' : 'Bible reference:'}</b> {selected.verse_reference}</p>}
      {Array.isArray(selected.sources) && selected.sources.length > 0 && <div><b>{tamil ? 'வரலாற்று ஆதாரங்கள்' : 'Historical sources'}</b><ul>{selected.sources.map((source, index) => {
        const sourceTitle = source && typeof source === 'object' && !Array.isArray(source) && typeof source.title === 'string' ? source.title.trim() : '';
        const sourceUrl = source && typeof source === 'object' && !Array.isArray(source) ? safeSourceUrl(source.url) : null;
        return <li key={index}>{sourceUrl ? <a href={sourceUrl} target="_blank" rel="noopener noreferrer">{sourceTitle || sourceUrl}</a> : (sourceTitle || (tamil ? 'ஆதார விவரம் கிடைக்கவில்லை' : 'Source details unavailable'))}</li>;
      })}</ul></div>}
      <button className="primary-btn compact" disabled={progressBusy} onClick={() => toggleCompleted(selected)}>{selectedDone ? <><CheckCircle2 size={16}/> {tamil ? 'படித்துவிட்டேன்' : 'Completed'}</> : <>{tamil ? 'படித்ததாகக் குறிக்கவும்' : 'Mark as read'}</>}</button>
    </article> : <>
      <div className="faithful-filters">
        <label className="faithful-search"><Search size={17}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder={tamil ? 'பெயர் அல்லது தலைப்பைத் தேடுங்கள்' : 'Search names or topics'} /></label>
        <select value={category} onChange={event => setCategory(event.target.value)} aria-label="Filter category">{categories.map(item => <option key={item.value} value={item.value}>{item[tamil ? 'ta' : 'en']}</option>)}</select>
      </div>
      {loading ? <p className="muted">{tamil ? 'கதைகள் ஏற்றப்படுகின்றன…' : 'Loading stories…'}</p> : stories.length === 0 ? <div className="faithful-empty"><BookOpen size={30}/><h3>{tamil ? 'வரலாற்று ஆய்வு நடைபெறுகிறது' : 'Historical research is underway'}</h3><p>{tamil ? 'சரிபார்க்கப்பட்ட கதைகள் தயாரானதும் இங்கே வெளியிடப்படும். ஆதாரமற்ற கதைகள் சேர்க்கப்படமாட்டா.' : 'Verified stories will appear here as they are completed. Unverified biographies will not be published just to fill the calendar.'}</p><small><Clock3 size={14}/> {tamil ? '365 நாள் தொகுப்பு தயாராகிறது' : 'The 365-day collection is being prepared'}</small></div> : visibleStories.length === 0 ? <p className="muted">{tamil ? 'பொருத்தமான கதைகள் இல்லை.' : 'No matching stories found.'}</p> : <div className="faithful-story-grid">{visibleStories.map(story => <button className="faithful-story-card" key={story.id} onClick={() => setSelected(story)}><span>{tamil ? 'நாள்' : 'DAY'} {story.day_number}</span><strong>{text(story.title_en, story.title_ta)}</strong><small>{categories.find(item => item.value === story.category)?.[tamil ? 'ta' : 'en'] || story.category}</small>{completed.includes(story.day_number) && <CheckCircle2 size={17} className="faithful-done"/>}</button>)}</div>}
    </>}
  </div>;
}
