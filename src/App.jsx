import { useState } from 'react';
import { BookOpen, CalendarDays, Sun, Users, Heart, Settings, Menu, Globe2, BookMarked, Bell, ChevronRight } from 'lucide-react';

const sections = [
  { id: 'today', en: 'Today', ta: 'இன்று', icon: Sun },
  { id: 'plan', en: 'Reading Plan', ta: 'வேதாகம வாசிப்புத் திட்டம்', icon: CalendarDays },
  { id: 'devotional', en: 'Morning Devotional', ta: 'காலை தியானம்', icon: BookMarked },
  { id: 'sabbath', en: 'Sabbath School', ta: 'ஓய்வுநாள் பாடம்', icon: Users },
  { id: 'prayer', en: 'Prayer Journal', ta: 'ஜெபக் குறிப்பேடு', icon: Heart },
  { id: 'admin', en: 'Manage Content', ta: 'உள்ளடக்க நிர்வாகம்', icon: Settings }
];

export default function App() {
  const [language, setLanguage] = useState('en');
  const [active, setActive] = useState('today');
  const [mobileMenu, setMobileMenu] = useState(false);
  const tamil = language === 'ta';
  const selected = sections.find(s => s.id === active);
  const title = tamil ? selected.ta : selected.en;

  return <div className="app-shell">
    <aside className={mobileMenu ? 'sidebar open' : 'sidebar'}>
      <div className="brand"><div className="brand-mark"><BookOpen size={24}/></div><div><strong>தினமும் வேதாகமம்</strong><span>Bible Reading Companion</span></div></div>
      <div className="nav-label">{tamil ? 'மெனு' : 'MENU'}</div>
      <nav>{sections.map(({id,en,ta,icon:Icon}) => <button key={id} className={active===id?'nav-item active':'nav-item'} onClick={()=>{setActive(id);setMobileMenu(false)}}><Icon size={19}/><span>{tamil?ta:en}</span></button>)}</nav>
      <div className="sidebar-bottom"><span className="online-dot"/> {tamil?'ஆவிக்குரிய பயணத்தில் தினமும்':'Grow in the Word, every day'}</div>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="icon-btn menu-btn" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Menu"><Menu/></button><div className="breadcrumb">Bible Reading Companion <ChevronRight size={15}/> <b>{title}</b></div><div className="top-actions"><button className="language-btn" onClick={()=>setLanguage(tamil?'en':'ta')}><Globe2 size={17}/>{tamil?'English':'தமிழ்'}</button><button className="icon-btn" aria-label="Notifications"><Bell size={19}/></button><div className="avatar">S</div></div></header>
      <section className="content">
        <div className="welcome-row"><div><p className="eyebrow">{tamil?'உங்கள் தினசரி ஆவிக்குரிய பயணம்':'YOUR DAILY WALK WITH GOD'}</p><h1>{active==='today'?(tamil?'இன்றைய வேதாகம வாசிப்பு':'Your daily time with God'):title}</h1><p className="subheading">{tamil?'தேவனுடைய வார்த்தையில் தினமும் வளருங்கள்.':'Build a daily habit of reading, reflecting and praying.'}</p></div><div className="date-chip"><CalendarDays size={17}/>{new Date().toLocaleDateString(tamil?'ta-IN':'en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</div></div>
        {active==='today' ? <><div className="hero-card"><div className="hero-copy"><span className="tag">{tamil?'இன்றைய வாக்குத்தத்தம்':'DAILY PROMISE'}</span><h2>{tamil?'உம்முடைய வசனம் என் கால்களுக்குத் தீபமும், என் பாதைக்கு வெளிச்சமுமாயிருக்கிறது.':'Your word is a lamp unto my feet, and a light unto my path.'}</h2><p>Psalm 119:105 · KJV</p><button className="light-button" onClick={()=>setActive('plan')}>{tamil?'இன்றைய வாசிப்பைத் தொடங்கு':'Start today’s reading'} <ChevronRight size={17}/></button></div><div className="hero-art"><div className="sun-disc"/><div className="hill hill-one"/><div className="hill hill-two"/></div></div>
        <div className="section-heading"><div><h2>{tamil?'தொடரவும்':'Continue your journey'}</h2><p>{tamil?'உங்கள் தினசரி பயணம்':'Your spiritual growth at a glance'}</p></div></div>
        <div className="quick-grid"><button className="quick-card" onClick={()=>setActive('plan')}><span className="quick-icon green"><CalendarDays/></span><b>{tamil?'365 நாள் வாசிப்புத் திட்டம்':'365-Day Reading Plan'}</b><small>{tamil?'வேதாகமத்தை முழுவதும் வாசிக்க':'Read through the whole Bible'}</small><ChevronRight className="quick-arrow"/></button><button className="quick-card" onClick={()=>setActive('devotional')}><span className="quick-icon gold"><Sun/></span><b>{tamil?'காலை தியானம்':'Morning Devotional'}</b><small>{tamil?'தமிழ் மற்றும் ஆங்கிலம்':'Tamil and English readings'}</small><ChevronRight className="quick-arrow"/></button><button className="quick-card" onClick={()=>setActive('sabbath')}><span className="quick-icon blue"><Users/></span><b>{tamil?'ஓய்வுநாள் பாடம்':'Sabbath School'}</b><small>{tamil?'வாராந்திர பாடங்கள்':'Weekly study materials'}</small><ChevronRight className="quick-arrow"/></button><button className="quick-card" onClick={()=>setActive('prayer')}><span className="quick-icon rose"><Heart/></span><b>{tamil?'ஜெபக் குறிப்பேடு':'Prayer Journal'}</b><small>{tamil?'ஜெபங்களையும் பதில்களையும் பதிவு':'Record prayers and answers'}</small><ChevronRight className="quick-arrow"/></button></div>
        </> : <div className="placeholder-panel"><div className="placeholder-icon"><selected.icon size={30}/></div><h2>{title}</h2><p>{tamil?'இந்தப் பகுதி உருவாக்கப்பட்டுக் கொண்டிருக்கிறது.':'This section is being prepared. Its features will be added step by step.'}</p><p className="muted">{active==='admin'?'Administrator access and content publishing will be connected after authentication is configured.':'Your personal data will be stored securely after the database is connected.'}</p></div>}
        <footer>“Thy word is a lamp unto my feet.” <span>Psalm 119:105</span></footer>
      </section>
    </main>
  </div>;
}