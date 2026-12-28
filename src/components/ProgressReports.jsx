import { useMemo, useState } from 'react';
import { readingsForDay } from '../data/biblePlan';

const dateKey = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const planDate = (year, day) => dateKey(new Date(year,0,day,12));
const monday = date => { const d=new Date(date.getFullYear(),date.getMonth(),date.getDate(),12); d.setDate(d.getDate()-((d.getDay()+6)%7)); return d; };
const addDays = (date,n) => { const d=new Date(date); d.setDate(d.getDate()+n); return d; };
const ordinal = date => Math.floor((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-Date.UTC(date.getFullYear(),0,0))/86400000);

export default function ProgressReports({ completedChapters=[], year, language='en' }) {
  const [message,setMessage]=useState('');
  const tamil=language==='ta';
  const anchor = new Date().getFullYear()===year ? new Date() : new Date(year,0,1);
  const ranges = useMemo(()=>{
    const today=new Date(anchor.getFullYear(),anchor.getMonth(),anchor.getDate(),12);
    return [
      {key:'day',label:tamil?'இன்று':'Today',start:today,end:today},
      {key:'week',label:tamil?'இந்த வாரம்':'This week',start:monday(today),end:addDays(monday(today),6)},
      {key:'month',label:tamil?'இந்த மாதம்':'This month',start:new Date(year,today.getFullYear()===year?today.getMonth():0,1,12),end:new Date(year,(today.getFullYear()===year?today.getMonth():0)+1,0,12)}
    ];
  },[year,tamil]);
  const stats=ranges.map(range=>{
    let planned=0;
    for(let d=new Date(range.start);d<=range.end;d=addDays(d,1)){
      if(d.getFullYear()===year){const day=ordinal(d);if(day>=1&&day<=365)planned+=readingsForDay(day).length;}
    }
    const done=completedChapters.filter(x=>{const d=planDate(year,Number(x.day_number));return d>=dateKey(range.start)&&d<=dateKey(range.end)}).length;
    return {...range,done,planned,percent:planned?Math.min(100,Math.round(done/planned*100)):0};
  });
  const totalDone=completedChapters.length;
  const annualPlanned=Array.from({length:365},(_,i)=>readingsForDay(i+1).length).reduce((a,b)=>a+b,0);
  const annualPercent=annualPlanned?Math.min(100,Math.round(totalDone/annualPlanned*100)):0;
  const shareText=[
    'Bible Reading Companion – '+year,
    ...stats.map(s=>s.label+': '+s.done+'/'+s.planned+' chapters ('+s.percent+'%)'),
    (tamil?'ஆண்டு முன்னேற்றம்':'Year progress')+': '+totalDone+'/'+annualPlanned+' chapters ('+annualPercent+'%)'
  ].join('\n');
  async function share(){setMessage('');try{if(navigator.share)await navigator.share({title:'Bible Reading Progress',text:shareText});else if(navigator.clipboard){await navigator.clipboard.writeText(shareText);setMessage(tamil?'முன்னேற்ற அறிக்கை நகலெடுக்கப்பட்டது.':'Progress report copied. You can paste it into WhatsApp.')}else setMessage(shareText)}catch(e){if(e?.name!=='AbortError')setMessage(tamil?'பகிர முடியவில்லை.':'Sharing was not available. Please try again.')}}
  return <div className="data-panel progress-report-panel">
    <div className="section-heading"><div><h2>{tamil?'வாசிப்பு முன்னேற்ற அறிக்கை':'Reading Progress Report'}</h2><p>{tamil?year+' ஆம் ஆண்டிற்கான உங்கள் வாசிப்பு':'Your chapter-by-chapter reading progress for '+year}</p></div></div>
    <div className="progress-report-grid">{stats.map(s=><article className="progress-stat" key={s.key}><span>{s.label}</span><strong>{s.done} / {s.planned}</strong><small>{tamil?'அத்தியாயங்கள்':'chapters'} · {s.percent}%</small><div className="progress-track"><i style={{width:s.percent+'%'}}/></div></article>)}</div>
    <article className="progress-year-stat"><div><span>{tamil?'ஆண்டு முழுவதும்':'Full-year progress'}</span><strong>{totalDone} / {annualPlanned} {tamil?'அத்தியாயங்கள்':'chapters'}</strong></div><b>{annualPercent}%</b></article>
    <button className="primary-btn compact" type="button" onClick={share}>{tamil?'முன்னேற்றத்தைப் பகிரவும்':'Share my progress'}</button>
    {message&&<p className="muted">{message}</p>}
  </div>;
}
