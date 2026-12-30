import { useEffect, useState } from 'react';

const LETTERS = ['A','B','C','D'];
const todayIndia = () => new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());

export default function DailyBibleQuiz({ supabase, session, language='en', isAdmin=false, previewDate, onPreviewDateChange }) {
  const ta = language === 'ta';
  const [questions,setQuestions] = useState([]);
  const [answers,setAnswers] = useState({});
  const [attempt,setAttempt] = useState(null);
  const [result,setResult] = useState(null);
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [selectedDate,setSelectedDate] = useState(previewDate || todayIndia());
  useEffect(() => { if (isAdmin && previewDate) setSelectedDate(previewDate); }, [isAdmin, previewDate]);
  const quizDate = isAdmin ? selectedDate : todayIndia();
  const isPreview = quizDate !== todayIndia();

  useEffect(() => { loadQuiz(); }, [quizDate, session?.user?.id]);

  async function loadQuiz() {
    setMessage(''); setResult(null); setAnswers({});
    const [{data: qs,error:qError},{data: old,error:aError}] = await Promise.all([
      (() => { let query = supabase.from('daily_quiz_questions').select('id,quiz_date,question_en,question_ta,options_en,options_ta,bible_reference,sort_order,published').eq('quiz_date',quizDate).order('sort_order'); if (!isAdmin) query = query.eq('published',true); return query; })(),
      supabase.from('daily_quiz_attempts').select('score,total_questions,submitted_at').eq('user_id',session.user.id).eq('quiz_date',quizDate).maybeSingle()
    ]);
    if(qError){setMessage(qError.message);return}
    if(aError){setMessage(aError.message);return}
    setQuestions(qs||[]); setAttempt(old||null);
  }

  async function submitQuiz() {
    if(questions.length!==5){setMessage(ta?'இன்றைய வினாடி வினா இன்னும் தயாராகவில்லை.':'Today’s quiz is not ready yet. Please check again later.');return}
    if(questions.some(q=>!answers[q.id])){setMessage(ta?'அனைத்து ஐந்து கேள்விகளுக்கும் பதிலளிக்கவும்.':'Please answer all five questions.');return}
    setBusy(true);setMessage('');
    const {data,error} = await supabase.rpc('submit_daily_bible_quiz',{p_quiz_date:quizDate,p_answers:questions.map(q=>({question_id:q.id,option_id:answers[q.id]}))});
    setBusy(false);
    if(error){setMessage(error.message);return}
    setResult(data);setAttempt({score:data.score,total_questions:data.total,submitted_at:new Date().toISOString()});
  }

  const completed = Boolean(attempt) && !isPreview;
  return <section className="data-panel">
    <h2>{ta?'தினசரி வேதாகம வினாடி வினா':'Daily Bible Quiz'}</h2>
    {isAdmin && <div className="admin-form"><label htmlFor="quiz-preview-date">Preview quiz date</label><input id="quiz-preview-date" type="date" value={selectedDate} onChange={e=>{setSelectedDate(e.target.value);onPreviewDateChange?.(e.target.value);setAnswers({});setResult(null);setAttempt(null);setMessage('')}} /></div>}
    <p className="muted">{ta?'வேதாகம வாசிப்பிலிருந்து ஐந்து பல்தேர்வு கேள்விகள்.':'Five multiple-choice questions from the Bible reading.'} · {quizDate}</p>
    {isPreview && isAdmin && <p className="notice">{ta?'நிர்வாகி முன்னோட்டம்: இந்த தேதிக்கான வினாடி வினாவைப் பார்க்கலாம். பதில்களைச் சமர்ப்பிக்க முடியாது.':'Administrator preview: you can inspect this date’s quiz, but submissions are disabled.'}</p>}
    {questions.length!==5 && !completed && <p className="muted">{ta?'இன்றைய கேள்விகள் இன்னும் வெளியிடப்படவில்லை.':'Today’s five questions have not been published yet.'}</p>}
    {completed && <div className="quiz-score"><strong>{ta?'உங்கள் மதிப்பெண்':'Your score'}: {attempt.score} / {attempt.total_questions}</strong><p>{ta?'இன்றைய வினாடி வினாவை ஏற்கனவே சமர்ப்பித்துவிட்டீர்கள்.':'You have already submitted today’s quiz.'}</p></div>}
    {questions.map((q,index)=>{
      const options = ta ? q.options_ta : q.options_en;
      const review = result?.results?.find(x=>x.question_id===q.id);
      return <article className="content-entry quiz-question" key={q.id}>
        <h3>{index+1}. {ta?q.question_ta:q.question_en}</h3>
        <div className="quiz-options">{(options||[]).map((option,i)=>{
          const letter=LETTERS[i]; const selected=answers[q.id]===letter; const correct=review?.correct_option===letter;
          return <label className={'quiz-option '+(review&&correct?'quiz-correct':'')+(review&&selected&&!correct?'quiz-wrong':'')} key={letter}>
            <input type="radio" name={'question-'+q.id} disabled={completed || isPreview} checked={selected} onChange={()=>setAnswers(prev=>({...prev,[q.id]:letter}))}/>
            <span><b>{letter}.</b> {option}</span>
          </label>
        })}</div>
        {review&&<p className="muted quiz-explanation"><b>{ta?'வேதாகமக் குறிப்பு':'Bible reference'}:</b> {review.bible_reference}<br/>{ta?review.explanation_ta:review.explanation_en}</p>}
      </article>
    })}
    {questions.length===5&&!completed&&!isPreview&&<button className="primary-btn compact" disabled={busy} onClick={submitQuiz}>{busy?(ta?'சமர்ப்பிக்கிறது…':'Submitting…'):(ta?'பதில்களைச் சமர்ப்பிக்கவும்':'Submit answers')}</button>}
    {message&&<p className="notice">{message}</p>}
  </section>;
}
