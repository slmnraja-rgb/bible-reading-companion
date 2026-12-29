-- Revised balanced Daily Bible Quiz: 29 December 2026
-- Reading plan day 363: Zechariah 13-14 and Revelation 20.
-- Difficulty mix: 2 simple, 2 medium, 1 challenging.
-- Tamil questions/options are clear quiz paraphrases, not verbatim Bible quotations.
do $$
begin
  insert into public.daily_quiz_questions
    (quiz_date, sort_order, question_en, question_ta, options_en, options_ta, bible_reference, published, created_by)
  values
    ('2026-12-29', 1,
     'According to Zechariah 13:1, what is opened to cleanse sin and uncleanness?',
     'சகரியா 13:1-ன்படி, பாவத்தையும் அசுத்தத்தையும் நீக்குவதற்காக எது திறக்கப்படும்?',
     '["A fountain","A royal palace","A city gate","A storehouse"]'::jsonb,
     '["ஒரு ஊற்று","ஒரு ராஜ அரண்மனை","ஒரு நகர வாசல்","ஒரு களஞ்சியம்"]'::jsonb,
     'Zechariah 13:1', true, null),
    ('2026-12-29', 2,
     'According to Zechariah 14:8, what will flow out from Jerusalem?',
     'சகரியா 14:8-ன்படி, எது எருசலேமிலிருந்து புறப்படும்?',
     '["Oil and honey","Living waters","Fire and smoke","Streams of wine"]'::jsonb,
     '["எண்ணெயும் தேனும்","ஜீவத்தண்ணீர்கள்","அக்கினியும் புகையும்","திராட்சரசத்தின் ஆறுகள்"]'::jsonb,
     'Zechariah 14:8', true, null),
    ('2026-12-29', 3,
     'In Zechariah 13:7, what happens to the sheep when the shepherd is struck?',
     'சகரியா 13:7-ன்படி, மேய்ப்பன் வெட்டப்படும்போது ஆடுகளுக்கு என்ன நேரிடும்?',
     '["They gather in one place","They scatter","They enter the temple","They find another shepherd"]'::jsonb,
     '["அவை ஒரே இடத்தில் கூடும்","அவை சிதறடிக்கப்படும்","அவை ஆலயத்திற்குள் செல்லும்","அவை வேறொரு மேய்ப்பனைக் கண்டடையும்"]'::jsonb,
     'Zechariah 13:7', true, null),
    ('2026-12-29', 4,
     'According to Revelation 20:3, why is Satan shut up and sealed in the bottomless pit?',
     'வெளிப்படுத்தின விசேஷம் 20:3-ன்படி, சாத்தான் பாதாளத்தில் அடைக்கப்பட்டு முத்திரையிடப்படுவதன் நோக்கம் என்ன?',
     '["So that he cannot deceive the nations during the thousand years","So that he can rule the nations","So that the books of judgment can be closed","So that the earth will never be inhabited"]'::jsonb,
     '["ஆயிரம் வருஷங்கள் முடியும் வரை அவன் ஜாதிகளை வஞ்சிக்காதபடிக்கு","அவன் ஜாதிகளை ஆளும்படிக்கு","நியாயத்தீர்ப்பின் புத்தகங்கள் மூடப்படும்படிக்கு","பூமியில் ஒருபோதும் மக்கள் குடியிருக்காதபடிக்கு"]'::jsonb,
     'Revelation 20:3', true, null),
    ('2026-12-29', 5,
     'In Revelation 20:12, what distinction is made when the books are opened?',
     'வெளிப்படுத்தின விசேஷம் 20:12-ல், புத்தகங்கள் திறக்கப்படும்போது என்ன வேறுபாடு குறிப்பிடப்படுகிறது?',
     '["Only one book is opened, and it contains the names of kings","The books record deeds, and another book is the book of life","The books contain only the words of prophets","The book of life records the number of years each person lived"]'::jsonb,
     '["ஒரே புத்தகம் திறக்கப்படுகிறது; அதில் ராஜாக்களின் பெயர்கள் உள்ளன","புத்தகங்களில் கிரியைகள் எழுதப்பட்டுள்ளன; வேறொரு புத்தகம் ஜீவபுஸ்தகமாக இருக்கிறது","புத்தகங்களில் தீர்க்கதரிசிகளின் வார்த்தைகள் மட்டுமே உள்ளன","ஜீவபுஸ்தகத்தில் ஒவ்வொருவரும் வாழ்ந்த ஆண்டுகளின் எண்ணிக்கை எழுதப்பட்டுள்ளது"]'::jsonb,
     'Revelation 20:12', true, null)
  on conflict (quiz_date, sort_order) do update set
    question_en = excluded.question_en,
    question_ta = excluded.question_ta,
    options_en = excluded.options_en,
    options_ta = excluded.options_ta,
    bible_reference = excluded.bible_reference,
    published = excluded.published;

  insert into public.daily_quiz_answer_keys
    (question_id, correct_option, explanation_en, explanation_ta)
  select q.id, v.correct_option, v.explanation_en, v.explanation_ta
  from public.daily_quiz_questions q
  join (values
    (1, 'A', 'Zechariah 13:1 speaks of a fountain opened for cleansing from sin and uncleanness.', 'சகரியா 13:1 பாவத்தையும் அசுத்தத்தையும் நீக்குவதற்காகத் திறக்கப்படும் ஊற்றைக் குறிப்பிடுகிறது.'),
    (2, 'B', 'Zechariah 14:8 says living waters will go out from Jerusalem.', 'எருசலேமிலிருந்து ஜீவத்தண்ணீர்கள் புறப்படும் என்று சகரியா 14:8 கூறுகிறது.'),
    (3, 'B', 'The verse says that when the shepherd is struck, the sheep will be scattered.', 'மேய்ப்பன் வெட்டப்படும்போது ஆடுகள் சிதறடிக்கப்படும் என்று இந்த வசனம் கூறுகிறது.'),
    (4, 'A', 'Revelation 20:3 says Satan is bound so that he should not deceive the nations until the thousand years are fulfilled.', 'ஆயிரம் வருஷங்கள் நிறைவேறும் வரை சாத்தான் ஜாதிகளை வஞ்சிக்காதபடிக்கு அவன் அடைக்கப்படுகிறான் என்று வெளிப்படுத்தின விசேஷம் 20:3 கூறுகிறது.'),
    (5, 'B', 'Revelation 20:12 mentions books from which the dead are judged according to their works, and another book, the book of life.', 'மரித்தவர்கள் தங்கள் கிரியைகளின்படி நியாயந்தீர்க்கப்படும் புத்தகங்களையும், ஜீவபுஸ்தகமாகிய வேறொரு புத்தகத்தையும் வெளிப்படுத்தின விசேஷம் 20:12 குறிப்பிடுகிறது.')
  ) as v(sort_order, correct_option, explanation_en, explanation_ta)
    on true
  where q.quiz_date = '2026-12-29' and q.sort_order = v.sort_order
  on conflict (question_id) do update set
    correct_option = excluded.correct_option,
    explanation_en = excluded.explanation_en,
    explanation_ta = excluded.explanation_ta,
    updated_at = now();
end $$;
