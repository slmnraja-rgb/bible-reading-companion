import { useMemo, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { januaryPioneerStories } from '../data/faithfulPioneersJanuary';

const categories = [
  { value: 'all', en: 'All topics', ta: 'அனைத்து தலைப்புகள்' },
  { value: 'biography', en: 'Biography', ta: 'வாழ்க்கை வரலாறு' },
  { value: 'translation', en: 'Bible translation history', ta: 'வேதாகம மொழிபெயர்ப்பு வரலாறு' }
];

export default function FaithfulPioneersJanuary({ language = 'en' }) {
  const tamil = language === 'ta';
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const visibleStories = useMemo(() => januaryPioneerStories.filter(story => {
    const haystack = [story.title_en, story.title_ta, story.life_en, story.life_ta, story.body_en, story.body_ta].join(' ').toLowerCase();
    return (category === 'all' || story.category === category) && (!search.trim() || haystack.includes(search.trim().toLowerCase()));
  }), [category, search]);
  const text = (en, ta) => tamil ? (ta || en || '') : (en || ta || '');
  return <div className="data-panel faithful-pioneers">
    <div className="faithful-heading">
      <div>
        <p className="eyebrow">{tamil ? 'விசுவாசத்தின் சாட்சிகள்' : 'WITNESSES OF FAITH'}</p>
        <h2>{tamil ? 'விசுவாச முன்னோடிகள் – ஜனவரி சிறப்புத் தொகுப்பு' : 'Faithful Pioneers – January Collection'}</h2>
        <p className="muted">{tamil ? 'வரலாற்று ஆதாரங்களுடன் தயாரிக்கப்பட்ட வாசிப்புகள். உங்கள் நேரம் கிடைக்கும் போது வாசிக்கலாம்.' : 'A small, carefully sourced reading collection. Explore these stories whenever you have time.'}</p>
      </div>
      <div className="faithful-count"><strong>{januaryPioneerStories.length}</strong><span>{tamil ? 'வாசிப்புகள்' : 'readings'}</span></div>
    </div>
    {selected ? <article className="faithful-story">
      <button className="text-btn" onClick={() => setSelected(null)}>← {tamil ? 'அனைத்து வாசிப்புகளுக்கும் திரும்பு' : 'Back to all readings'}</button>
      <small>{categories.find(item => item.value === selected.category)?.[tamil ? 'ta' : 'en'] || selected.category}</small>
      <h2>{text(selected.title_en, selected.title_ta)}</h2>
      {(selected.life_en || selected.life_ta) && <p>{text(selected.life_en, selected.life_ta)}</p>}
      {Array.isArray(selected.timeline) && selected.timeline.length > 0 && <section className="faithful-timeline"><h3>{tamil ? 'பணி வரலாற்றுக் காலவரிசை' : 'Timeline of Ministry and Work'}</h3><ol>{selected.timeline.map((item, index) => <li key={index}><strong>{item.date}</strong><p>{text(item.event_en, item.event_ta)}</p></li>)}</ol></section>}
      {(selected.suffering_en || selected.suffering_ta) && <div className="faithful-suffering"><b>{tamil ? 'வரலாற்றுக் குறிப்பு' : 'Historical note'}</b><p>{text(selected.suffering_en, selected.suffering_ta)}</p></div>}
      {(selected.body_en || selected.body_ta) && <p>{text(selected.body_en, selected.body_ta)}</p>}
      {(selected.lesson_en || selected.lesson_ta) && <div className="faithful-lesson"><b>{tamil ? 'ஆவிக்குரிய பாடம்' : 'Spiritual lesson'}</b><p>{text(selected.lesson_en, selected.lesson_ta)}</p></div>}
      {selected.verse_reference && <p><b>{tamil ? 'வேதாகம வசனக் குறிப்பு:' : 'Bible reference:'}</b> {selected.verse_reference}</p>}
      {Array.isArray(selected.sources) && selected.sources.length > 0 && <div><b>{tamil ? 'வரலாற்று ஆதாரங்கள்' : 'Historical sources'}</b><ul>{selected.sources.map((source, index) => <li key={index}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ul></div>}
    </article> : <>
      <div className="faithful-filters">
        <label className="faithful-search"><Search size={17}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder={tamil ? 'பெயர் அல்லது தலைப்பைத் தேடுங்கள்' : 'Search names or topics'} /></label>
        <select value={category} onChange={event => setCategory(event.target.value)} aria-label="Filter category">{categories.map(item => <option key={item.value} value={item.value}>{item[tamil ? 'ta' : 'en']}</option>)}</select>
      </div>
      {visibleStories.length === 0 ? <p className="muted">{tamil ? 'பொருத்தமான வாசிப்புகள் இல்லை.' : 'No matching readings found.'}</p> : <div className="faithful-story-grid">{visibleStories.map(story => <button className="faithful-story-card" key={story.id} onClick={() => setSelected(story)}><span>{categories.find(item => item.value === story.category)?.[tamil ? 'ta' : 'en'] || story.category}</span><strong>{text(story.title_en, story.title_ta)}</strong><small>{tamil ? 'வாசிக்கத் திறக்கவும்' : 'Open reading'}</small></button>)}</div>}
    </>}
    <p className="muted faithful-footnote"><BookOpen size={15}/> {tamil ? 'ஆதாரங்களுடன் உறுதிப்படுத்தப்பட்ட பதிவுகள் மட்டுமே சேர்க்கப்படுகின்றன. மேலும் பதிவுகள் ஆய்வு முடிந்தபின் சேர்க்கப்படும்.' : 'Only researched entries are included. More readings will be added after historical review.'}</p>
  </div>;
}
