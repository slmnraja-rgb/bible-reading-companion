-- First Daily Bible Quiz: 29 December 2026
-- Reading plan day 363: Zechariah 13-14 and Revelation 20.
-- Five bilingual MCQs. Run in Supabase SQL Editor after the quiz tables exist.
do $$
declare
  qid uuid;
begin
  insert into public.daily_quiz_questions
    (quiz_date, sort_order, question_en, question_ta, options_en, options_ta, bible_reference, published, created_by)
  values
    ('2026-12-29', 1,
     'According to Zechariah 13:1, what would be opened for the house of David and the inhabitants of Jerusalem?',
     'சகரியா 13:1-ன்படி, தாவீதின் வீட்டாருக்கும் எருசலேமின் குடிகளுக்கும் எது திறக்கப்படும்?',
     '["A fountain for sin and uncleanness","A storehouse of grain","A gate to the city","A river for drinking"]'::jsonb,
     '["பாவத்தையும் அசுத்தத்தையும் நீக்குகிற ஊற்று","தானியக் களஞ்சியம்","நகரத்தின் வாசல்","குடிப்பதற்கான நதி"]'::jsonb,
     'Zechariah 13:1', true, null),
    ('2026-12-29', 2,
     'In Zechariah 13:2, what does the LORD say He will remove from the land?',
     'சகரியா 13:2-ல், தேசத்திலிருந்து எதை அகற்றுவதாகக் கர்த்தர் சொல்லுகிறார்?',
     '["The names of the idols","The names of the twelve tribes","The rivers and mountains","The fields and vineyards"]'::jsonb,
     '["விக்கிரகங்களின் பெயர்கள்","பன்னிரண்டு கோத்திரங்களின் பெயர்கள்","நதிகளும் மலைகளும்","வயல்களும் திராட்சத்தோட்டங்களும்"]'::jsonb,
     'Zechariah 13:2', true, null),
    ('2026-12-29', 3,
     'According to Zechariah 14:4, on which mountain will the LORD stand?',
     'சகரியா 14:4-ன்படி, கர்த்தர் எந்த மலையின்மேல் நிற்பார்?',
     '["Mount Carmel","Mount Sinai","The Mount of Olives","Mount Zion"]'::jsonb,
     '["கர்மேல் மலை","சீனாய் மலை","ஒலிவமலை","சீயோன் மலை"]'::jsonb,
     'Zechariah 14:4', true, null),
    ('2026-12-29', 4,
     'According to Zechariah 14:8, what will flow out from Jerusalem?',
     'சகரியா 14:8-ன்படி, எது எருசலேமிலிருந்து புறப்படும்?',
     '["Oil and honey","Living waters","Fire and smoke","Streams of wine"]'::jsonb,
     '["எண்ணெயும் தேனும்","ஜீவத்தண்ணீர்கள்","அக்கினியும் புகையும்","திராட்சரசத்தின் ஆறுகள்"]'::jsonb,
     'Zechariah 14:8', true, null),
    ('2026-12-29', 5,
     'According to Revelation 20:12, by what were the dead judged?',
     'வெளிப்படுத்தின விசேஷம் 20:12-ன்படி, மரித்தவர்கள் எதின்படி நியாயந்தீர்க்கப்பட்டார்கள்?',
     '["By their family names","By the words of the kings","By the things written in the books, according to their works","By the number of years they lived"]'::jsonb,
     '["அவர்களுடைய குடும்பப் பெயர்களின்படி","ராஜாக்களின் வார்த்தைகளின்படி","புத்தகங்களில் எழுதப்பட்டவைகளின்படி, அவரவர் கிரியைகளுக்குத்தக்கதாக","அவர்கள் வாழ்ந்த ஆண்டுகளின் எண்ணிக்கையின்படி"]'::jsonb,
     'Revelation 20:12', true, null)
  on conflict (quiz_date, sort_order) do update set
    question_en = excluded.question_en,
    question_ta = excluded.question_ta,
    options_en = excluded.options_en,
    options_ta = excluded.options_ta,
    bible_reference = excluded.bible_reference,
    published = excluded.published
  returning id into qid;

  -- Upsert answer keys by question date/order, without exposing them to members.
  insert into public.daily_quiz_answer_keys
    (question_id, correct_option, explanation_en, explanation_ta)
  select q.id, v.correct_option, v.explanation_en, v.explanation_ta
  from public.daily_quiz_questions q
  join (values
    (1, 'A', 'Zechariah 13:1 describes a fountain opened to cleanse from sin and uncleanness.', 'சகரியா 13:1 பாவத்தையும் அசுத்தத்தையும் நீக்குவதற்காகத் திறக்கப்படும் ஊற்றைக் குறிப்பிடுகிறது.'),
    (2, 'A', 'The LORD says the names of the idols will no longer be remembered.', 'விக்கிரகங்களின் பெயர்கள் இனி நினைக்கப்படாதபடி அகற்றப்படும் என்று கர்த்தர் சொல்லுகிறார்.'),
    (3, 'C', 'Zechariah 14:4 says the LORD’s feet will stand on the Mount of Olives.', 'கர்த்தருடைய பாதங்கள் ஒலிவமலையின்மேல் நிற்கும் என்று சகரியா 14:4 கூறுகிறது.'),
    (4, 'B', 'Zechariah 14:8 describes living waters flowing out from Jerusalem.', 'எருசலேமிலிருந்து ஜீவத்தண்ணீர்கள் புறப்படும் என்று சகரியா 14:8 கூறுகிறது.'),
    (5, 'C', 'Revelation 20:12 says the dead were judged according to their works, from the things written in the books.', 'புத்தகங்களில் எழுதப்பட்டவைகளின்படி, அவரவர் கிரியைகளுக்குத்தக்கதாக மரித்தவர்கள் நியாயந்தீர்க்கப்பட்டார்கள் என்று வெளிப்படுத்தின விசேஷம் 20:12 கூறுகிறது.')
  ) as v(sort_order, correct_option, explanation_en, explanation_ta)
    on true
  where q.quiz_date = '2026-12-29' and q.sort_order = v.sort_order
  on conflict (question_id) do update set
    correct_option = excluded.correct_option,
    explanation_en = excluded.explanation_en,
    explanation_ta = excluded.explanation_ta,
    updated_at = now();
end $$;
