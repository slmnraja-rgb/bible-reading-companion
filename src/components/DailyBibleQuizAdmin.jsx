import { useEffect, useState } from 'react';

const LETTERS=['A','B','C','D'];
const todayIndia=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const blank=()=>({question_en:'',question_ta:'',options_en:['','','',''],options_ta:['','','',''],correct_option:'A',bible_reference:'',explanation_en:'',explanation_ta:''});

export default function DailyBibleQuizAdmin({supabase,session}) {
  const [date,setDate]=useState(todayIndia());
  const [order,setOrder]=useState(1);
  const [form,setForm]=useState(blank());
  const [questions,setQuestions]=useState([]);
  const [editingId,setEditingId]=useState(null);
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  const [importBusy,setImportBusy]=useState(false);

  async function importPreparedDrafts(){
    setImportBusy(true);setMessage('Loading prepared draft questions…');
    try{
      const response=await fetch(`${import.meta.env.BASE_URL}quiz-data/2027-drafts.json`);
      if(!response.ok) throw new Error('Prepared question file could not be loaded.');
      const rows=await response.json();
      if(!Array.isArray(rows)||rows.length===0) throw new Error('No prepared drafts are available in the import file yet.');
      if(rows.some(q=>!q.quiz_date||!q.sort_order||!q.question_en||!q.question_ta||!Array.isArray(q.options_en)||q.options_en.length!==4||!Array.isArray(q.options_ta)||q.options_ta.length!==4||!q.correct_option||!q.bible_reference||!q.explanation_en||!q.explanation_ta)) throw new Error('The prepared file contains an incomplete question. No import was started.');
      const chunkSize=200;
      for(let offset=0;offset<rows.length;offset+=chunkSize){
        const chunk=rows.slice(offset,offset+chunkSize);
        const questionRows=chunk.map(q=>({quiz_date:q.quiz_date,sort_order:q.sort_order,question_en:q.question_en,question_ta:q.question_ta,options_en:q.options_en,options_ta:q.options_ta,bible_reference:q.bible_reference,published:false,created_by:session.user.id}));
        const {error:questionError}=await supabase.from('daily_quiz_questions').upsert(questionRows,{onConflict:'quiz_date,sort_order'});
        if(questionError) throw questionError;
        const dates=[...new Set(chunk.map(q=>q.quiz_date))];
        const {data:saved,error:readError}=await supabase.from('daily_quiz_questions').select('id,quiz_date,sort_order').in('quiz_date',dates);
        if(readError) throw readError;
        const byKey=new Map(saved.map(q=>[q.quiz_date+'|'+q.sort_order,q.id]));
        const keys=chunk.map(q=>({question_id:byKey.get(q.quiz_date+'|'+q.sort_order),correct_option:q.correct_option,explanation_en:q.explanation_en,explanation_ta:q.explanation_ta,updated_at:new Date().toISOString()}));
        if(keys.some(k=>!k.question_id)) throw new Error('Questions were saved, but some answer keys could not be matched. Please contact support before publishing.');
        const {error:keyError}=await supabase.from('daily_quiz_answer_keys').upsert(keys,{onConflict:'question_id'});
        if(keyError) throw keyError;
        setMessage('Imported '+Math.min(offset+chunk.length,rows.length)+' of '+rows.length+' prepared questions…');
      }
      setMessage(rows.length+' prepared questions imported as unpublished drafts. Review them before publishing.');
      await loadQuestions();
    }catch(error){setMessage(error.message||'Import failed.');}
    finally{setImportBusy(false);}
  }
  useEffect(()=>{loadQuestions()},[date]);
  async function loadQuestions(){
    const {data,error}=await supabase.from('daily_quiz_questions').select('id,sort_order,question_en,question_ta,options_en,options_ta,bible_reference,published,daily_quiz_answer_keys(correct_option,explanation_en,explanation_ta)').eq('quiz_date',date).order('sort_order');
    if(error){setMessage(error.message);return}
    setQuestions(data||[]);
  }
  function edit(q){
    setEditingId(q.id);setOrder(q.sort_order);
    const key=Array.isArray(q.daily_quiz_answer_keys)?q.daily_quiz_answer_keys[0]:q.daily_quiz_answer_keys;
    setForm({...blank(),question_en:q.question_en,question_ta:q.question_ta,options_en:q.options_en||['','','',''],options_ta:q.options_ta||['','','',''],correct_option:key?.correct_option||'A',bible_reference:q.bible_reference||'',explanation_en:key?.explanation_en||'',explanation_ta:key?.explanation_ta||''});
    setMessage('Editing question '+q.sort_order+'.');
  }
  function reset(){setEditingId(null);setForm(blank());setMessage('');}
  async function save(e){
    e.preventDefault();setBusy(true);setMessage('');
    if(form.options_en.some(x=>!x.trim())||form.options_ta.some(x=>!x.trim())){setBusy(false);setMessage('Please enter all four options in both languages.');return}
    const payload={quiz_date:date,sort_order:Number(order),question_en:form.question_en,question_ta:form.question_ta,options_en:form.options_en,options_ta:form.options_ta,bible_reference:form.bible_reference,published:false,created_by:session.user.id};
    const {data,error}=await supabase.from('daily_quiz_questions').upsert(editingId?{...payload,id:editingId}:payload,{onConflict:'quiz_date,sort_order'}).select('id').single();
    if(error){setBusy(false);setMessage(error.message);return}
    const {error:keyError}=await supabase.from('daily_quiz_answer_keys').upsert({question_id:data.id,correct_option:form.correct_option,explanation_en:form.explanation_en,explanation_ta:form.explanation_ta,updated_at:new Date().toISOString()},{onConflict:'question_id'});
    setBusy(false);
    if(keyError){setMessage(keyError.message);return}
    setMessage('Question and answer key saved. Publish it after reviewing all five questions.');
    reset();loadQuestions();
  }
  async function togglePublish(q){
    const {error}=await supabase.from('daily_quiz_questions').update({published:!q.published}).eq('id',q.id);
    if(error){setMessage(error.message);return}loadQuestions();
  }
  const setField=(name,value)=>setForm(prev=>({...prev,[name]:value}));
  const setOption=(name,index,value)=>setForm(prev=>({...prev,[name]:prev[name].map((x,i)=>i===index?value:x)}));

  return <section>
    <h2>Manage Daily Bible Quiz</h2>
    <p className="muted">Add five questions for a date. Each question has four options, one correct answer, and a Bible reference. Save all five, then publish each one.</p>
    <div className="admin-form">
      <button type="button" className="primary-btn compact" disabled={importBusy||busy} onClick={importPreparedDrafts}>{importBusy?'Importing prepared drafts…':'Import prepared 2027 drafts'}</button>
      {message&&<p className="muted" role="status" aria-live="polite">{message}</p>}
      <p className="muted">Imports prepared questions and answer keys as drafts. Existing matching dates and question numbers are updated; nothing is published.</p>
      <label>Quiz date</label><input type="date" value={date} onChange={e=>{setDate(e.target.value);reset()}}/>
      <label>Question number</label><select value={order} onChange={e=>setOrder(Number(e.target.value))}>{[1,2,3,4,5].map(n=><option key={n} value={n}>{n}</option>)}</select>
      <form onSubmit={save}>
        <label>Question in English</label><textarea required value={form.question_en} onChange={e=>setField('question_en',e.target.value)}/>
        <label>கேள்வி தமிழில்</label><textarea required value={form.question_ta} onChange={e=>setField('question_ta',e.target.value)}/>
        {LETTERS.map((letter,i)=><div key={letter}>
          <label>Option {letter} – English</label><input required value={form.options_en[i]} onChange={e=>setOption('options_en',i,e.target.value)}/>
          <label>விருப்பம் {letter} – தமிழ்</label><input required value={form.options_ta[i]} onChange={e=>setOption('options_ta',i,e.target.value)}/>
        </div>)}
        <label>Correct option</label><select value={form.correct_option} onChange={e=>setField('correct_option',e.target.value)}>{LETTERS.map(x=><option key={x}>{x}</option>)}</select>
        <label>Bible reference</label><input required value={form.bible_reference} onChange={e=>setField('bible_reference',e.target.value)} placeholder="e.g. Genesis 1:1"/>
        <label>Explanation in English</label><textarea required value={form.explanation_en} onChange={e=>setField('explanation_en',e.target.value)}/>
        <label>விளக்கம் தமிழில்</label><textarea required value={form.explanation_ta} onChange={e=>setField('explanation_ta',e.target.value)}/>
        <button className="primary-btn compact" disabled={busy}>{busy?'Saving…':editingId?'Update question':'Save question'}</button>
        {editingId&&<button type="button" className="text-btn" onClick={reset}>Cancel editing</button>}
      </form>
    </div>
    <div className="admin-content-list"><h3>Questions for {date} ({questions.length}/5)</h3>
      {questions.map(q=><article className="content-entry" key={q.id}><small>Question {q.sort_order} · {q.published?'Published':'Draft'}</small><h3>{q.question_en}</h3><p>{q.question_ta}</p><div className="admin-content-actions"><button type="button" className="text-btn" onClick={()=>edit(q)}>Edit</button><button type="button" className="text-btn" onClick={()=>togglePublish(q)}>{q.published?'Unpublish':'Publish'}</button></div></article>)}
    </div>
  </section>;
}
