-- Daily Bible Quiz: 8–14 January 2027
-- 35 bilingual MCQs based on the assigned reading plan.
-- Drafts for administrator review. Tamil wording is a quiz paraphrase.
begin;
insert into public.daily_quiz_questions
(quiz_date,sort_order,question_en,question_ta,options_en,options_ta,bible_reference,published,created_by)
values
('2027-01-08',1,'Who are blessed because the kingdom of heaven is theirs?','பரலோகராஜ்யம் யாருடையது என்று இயேசு பாக்கியவான்கள் என்றார்?','["The poor in spirit","The proud","The wealthy","The violent"]'::jsonb,'["ஆவியில் எளியவர்கள்","பெருமையுள்ளவர்கள்","செல்வந்தர்கள்","வன்முறையாளர்"]'::jsonb,'Matthew 5:3',false,null),
('2027-01-08',2,'What did Jesus call His followers?','தம்மைப் பின்பற்றுகிறவர்களை இயேசு எவ்வாறு அழைத்தார்?','["The light of the world","The rulers of the world","The judges of the world","The kings of the earth"]'::jsonb,'["உலகத்தின் ஒளி","உலகத்தின் ஆளுநர்கள்","உலகத்தின் நியாயாதிபதிகள்","பூமியின் ராஜாக்கள்"]'::jsonb,'Matthew 5:14-16',false,null),
('2027-01-08',3,'What did God compare Abram’s descendants to?','ஆபிராமின் சந்ததியை தேவன் எதற்கு ஒப்பிட்டார்?','["Stars of heaven","Trees of the field","Sand of Egypt","Birds of the air"]'::jsonb,'["வானத்தின் நட்சத்திரங்கள்","வயல்வெளி மரங்கள்","எகிப்தின் மணல்","ஆகாயத்துப் பறவைகள்"]'::jsonb,'Genesis 15:5-6',false,null),
('2027-01-08',4,'Who found Hagar in the wilderness?','வனாந்தரத்தில் ஆகாரைக் கண்டவர் யார்?','["The angel of the LORD","Abram","Sarai","Lot"]'::jsonb,'["கர்த்தருடைய தூதன்","ஆபிராம்","சாராய்","லோத்து"]'::jsonb,'Genesis 16:7-13',false,null),
('2027-01-08',5,'Why could David lie down and sleep in peace?','தாவீது சமாதானத்தோடு படுத்து உறங்கக் காரணம் என்ன?','["The LORD alone made him dwell safely","His army guarded him","He had no enemies","He was wealthy"]'::jsonb,'["கர்த்தர் ஒருவரே பாதுகாப்புடன் வாழச்செய்தார்","அவருடைய சேனை காத்தது","அவருக்கு எதிரிகள் இல்லை","அவர் செல்வந்தர்"]'::jsonb,'Psalm 4:8',false,null),
('2027-01-09',1,'What request follows “Hallowed be thy name” in the Lord’s Prayer?','கர்த்தருடைய ஜெபத்தில் “உம்முடைய நாமம் பரிசுத்தப்படுவதாக” என்பதற்குப் பின் வரும் வேண்டுதல் எது?','["Thy kingdom come","Give us riches","Make us famous","Remove every trial"]'::jsonb,'["உம்முடைய ராஜ்யம் வருவதாக","செல்வம் தாரும்","எங்களைப் புகழ்பெறச்செய்யும்","எல்லா சோதனைகளையும் நீக்கும்"]'::jsonb,'Matthew 6:9-13',false,null),
('2027-01-09',2,'What did Jesus ask His listeners to consider as an example of the Father’s care?','பிதாவின் பராமரிப்புக்கு உதாரணமாக இயேசு எவற்றைக் கவனிக்கச் சொன்னார்?','["The birds of the air","The fish in the sea","The lilies only","The cattle in the field"]'::jsonb,'["ஆகாயத்துப் பறவைகள்","கடலின் மீன்கள்","லீலிப்புஷ்பங்கள் மட்டுமே","வயல்வெளி மாடுகள்"]'::jsonb,'Matthew 6:26',false,null),
('2027-01-09',3,'What new name did God give Abram?','ஆபிராமுக்கு தேவன் கொடுத்த புதிய பெயர் என்ன?','["Abraham","Isaac","Israel","Jacob"]'::jsonb,'["ஆபிரகாம்","ஈசாக்கு","இஸ்ரவேல்","யாக்கோபு"]'::jsonb,'Genesis 17:5',false,null),
('2027-01-09',4,'How did Sarah react when she heard she would have a son?','தனக்குக் குமாரன் பிறப்பான் என்று கேட்டபோது சாராள் எவ்வாறு நடந்துகொண்டாள்?','["She laughed within herself","She sang aloud","She left the tent","She called the servants"]'::jsonb,'["தனக்குள் நகைத்தாள்","உரக்கப் பாடினாள்","கூடாரத்தை விட்டுச் சென்றாள்","வேலைக்காரரை அழைத்தாள்"]'::jsonb,'Genesis 18:12-14',false,null),
('2027-01-09',5,'What question did the LORD ask about His promise to Sarah?','சாராளுக்குக் கொடுத்த வாக்குத்தத்தத்தைக் குறித்து கர்த்தர் என்ன கேள்வி கேட்டார்?','["Is any thing too hard for the LORD?","Can man change the stars?","Who can count the sand?","Where is Abraham going?"]'::jsonb,'["கர்த்தரால் ஆகாத காரியம் உண்டோ?","மனிதனால் நட்சத்திரங்களை மாற்ற முடியுமா?","மணலை யாரால் எண்ண முடியும்?","ஆபிரகாம் எங்கே போகிறார்?"]'::jsonb,'Genesis 18:14',false,null),
('2027-01-10',1,'The wise builder built his house on what?','புத்தியுள்ளவன் தன் வீட்டை எதன்மேல் கட்டினான்?','["Rock","Sand","Wood","Soft clay"]'::jsonb,'["கன்மலை","மணல்","மரம்","மென்மையான களிமண்"]'::jsonb,'Matthew 7:24-25',false,null),
('2027-01-10',2,'Which three actions did Jesus encourage?','இயேசு ஊக்குவித்த மூன்று செயல்கள் யாவை?','["Ask, seek, knock","Run, hide, wait","Buy, sell, give","Watch, judge, boast"]'::jsonb,'["கேள், தேடு, தட்டு","ஓடு, மறை, காத்திரு","வாங்கு, விற், கொடு","கவனி, நியாயந்தீர், பெருமைபேசு"]'::jsonb,'Matthew 7:7',false,null),
('2027-01-10',3,'What happened to Lot’s wife when she looked back?','லோத்தின் மனைவி பின்னிட்டுப் பார்த்தபோது என்ன நேர்ந்தது?','["She became a pillar of salt","She returned to Sodom","She became blind","She disappeared"]'::jsonb,'["உப்புத்தூணானாள்","சோதோமுக்குத் திரும்பினாள்","குருடானாள்","காணாமற்போனாள்"]'::jsonb,'Genesis 19:26',false,null),
('2027-01-10',4,'In the dream, whose wife did God say Sarah was?','சொப்பனத்தில் சாராள் யாருடைய மனைவி என்று தேவன் கூறினார்?','["Abraham’s","Abimelech’s","Lot’s","Pharaoh’s"]'::jsonb,'["ஆபிரகாமின்","அபிமெலேக்கின்","லோத்தின்","பார்வோனின்"]'::jsonb,'Genesis 20:3-7',false,null),
('2027-01-10',5,'At what time did David say he would direct his prayer to God?','தன் ஜெபத்தை தேவனுக்கு நேராகச் செலுத்துவதாக தாவீது எந்த நேரத்தைக் குறிப்பிட்டார்?','["In the morning","At midnight","At noon","In the evening"]'::jsonb,'["காலையில்","நடுராத்திரியில்","நண்பகலில்","சாயங்காலத்தில்"]'::jsonb,'Psalm 5:3',false,null),
('2027-01-11',1,'What name did Abraham give Sarah’s son?','சாராளின் மகனுக்கு ஆபிரகாம் என்ன பெயரிட்டார்?','["Isaac","Ishmael","Esau","Jacob"]'::jsonb,'["ஈசாக்கு","இஸ்மவேல்","ஏசா","யாக்கோபு"]'::jsonb,'Genesis 21:3',false,null),
('2027-01-11',2,'What did Hagar see after God opened her eyes?','தேவன் ஆகாருடைய கண்களைத் திறந்தபின் அவள் எதைக் கண்டாள்?','["A well of water","A city wall","A flock of sheep","A field of grain"]'::jsonb,'["தண்ணீர் நிறைந்த கிணறு","நகர மதில்","ஆடுகளின் மந்தை","தானிய வயல்"]'::jsonb,'Genesis 21:17-19',false,null),
('2027-01-11',3,'Which son did God ask Abraham to offer?','பலியாகச் செலுத்தும்படி தேவன் ஆபிரகாமிடம் எந்த மகனைக் கேட்டார்?','["Isaac","Ishmael","Lot","Eliezer"]'::jsonb,'["ஈசாக்கு","இஸ்மவேல்","லோத்து","எலியேசர்"]'::jsonb,'Genesis 22:2',false,null),
('2027-01-11',4,'What animal was caught by its horns in the thicket?','புதரில் கொம்புகள் சிக்கியிருந்த மிருகம் எது?','["A ram","A lamb","A goat","A young bull"]'::jsonb,'["ஒரு ஆட்டுக்கடா","ஒரு ஆட்டுக்குட்டி","ஒரு வெள்ளாடு","ஒரு இளங்காளை"]'::jsonb,'Genesis 22:13',false,null),
('2027-01-11',5,'What name did Abraham give the place where the LORD provided?','கர்த்தர் ஏற்பாடு செய்த இடத்திற்கு ஆபிரகாம் என்ன பெயரிட்டார்?','["Jehovah-jireh","Bethel","Peniel","Beer-sheba"]'::jsonb,'["யெகோவாயீரே","பெத்தேல்","பெனியேல்","பெயெர்செபா"]'::jsonb,'Genesis 22:14',false,null),
('2027-01-12',1,'What did Jesus do when the leper asked to be cleansed?','குஷ்டரோகி சுத்தமாக்கும்படி கேட்டபோது இயேசு என்ன செய்தார்?','["Touched him and cleansed him","Sent him away","Ignored him","Asked him to return later"]'::jsonb,'["அவரைத் தொட்டு சுத்தமாக்கினார்","அனுப்பிவிட்டார்","கவனிக்கவில்லை","பின்னர் வரச்சொன்னார்"]'::jsonb,'Matthew 8:2-3',false,null),
('2027-01-12',2,'What did Jesus rebuke before the sea became calm?','கடல் அமைதியாவதற்கு முன் இயேசு எதைக் கடிந்துகொண்டார்?','["The winds and the sea","The fishing nets","The boat’s owner","The mountains"]'::jsonb,'["காற்றையும் கடலையும்","மீன்பிடி வலைகளையும்","படகின் உரிமையாளரையும்","மலைகளையும்"]'::jsonb,'Matthew 8:26',false,null),
('2027-01-12',3,'What did Rebekah answer when asked if she would go with Abraham’s servant?','ஆபிரகாமின் வேலைக்காரனோடு போவாயா என்று கேட்டபோது ரெபெக்காள் என்ன சொன்னாள்?','["I will go","I will not go","Ask me next year","I must remain here"]'::jsonb,'["போகிறேன்","போகமாட்டேன்","அடுத்த வருடம் கேளுங்கள்","நான் இங்கேயே இருக்கவேண்டும்"]'::jsonb,'Genesis 24:58',false,null),
('2027-01-12',4,'What was Isaac doing when Rebekah first saw him?','ரெபெக்காள் முதலில் ஈசாக்கைக் கண்டபோது அவர் என்ன செய்துகொண்டிருந்தார்?','["Meditating in the field at evening","Building a well","Preparing a feast","Returning from Egypt"]'::jsonb,'["சாயங்காலத்தில் வயல்வெளியில் தியானித்துக்கொண்டிருந்தார்","கிணறு கட்டினார்","விருந்து ஆயத்தப்படுத்தினார்","எகிப்திலிருந்து திரும்பினார்"]'::jsonb,'Genesis 24:63-67',false,null),
('2027-01-12',5,'What assurance did David express?','தாவீது என்ன உறுதியை வெளிப்படுத்தினார்?','["The LORD has heard his supplication","The LORD forgot him","Prayer cannot be heard","The LORD left the earth"]'::jsonb,'["கர்த்தர் தன் விண்ணப்பத்தைக் கேட்டார்","கர்த்தர் அவரை மறந்தார்","ஜெபத்தைக் கேட்க முடியாது","கர்த்தர் பூமியை விட்டுச் சென்றார்"]'::jsonb,'Psalm 6:9',false,null),
('2027-01-13',1,'Who did Jesus say needs a physician?','யாருக்குத்தான் வைத்தியன் தேவை என்று இயேசு கூறினார்?','["Those who are sick","Those who are whole","The wealthy","The rulers"]'::jsonb,'["வியாதியுள்ளவர்கள்","சுகமுள்ளவர்கள்","செல்வந்தர்கள்","ஆளுநர்கள்"]'::jsonb,'Matthew 9:12-13',false,null),
('2027-01-13',2,'How were the multitudes described when Jesus saw them?','திரளான ஜனங்களைக் கண்டபோது அவர்கள் எவ்வாறு இருந்தார்கள்?','["Like sheep without a shepherd","Like soldiers in battle","Like merchants","Like birds in a cage"]'::jsonb,'["மேய்ப்பனில்லாத ஆடுகளைப்போல","போர்வீரர்களைப்போல","வியாபாரிகளைப்போல","கூண்டிலுள்ள பறவைகளைப்போல"]'::jsonb,'Matthew 9:36',false,null),
('2027-01-13',3,'What did God say about the elder and younger son?','மூத்தவனையும் இளையவனையும் குறித்து தேவன் என்ன கூறினார்?','["The elder shall serve the younger","The younger shall serve the elder","Both will be one person","Neither will become a nation"]'::jsonb,'["மூத்தவன் இளையவனுக்கு ஊழியஞ்செய்வான்","இளையவன் மூத்தவனுக்கு ஊழியஞ்செய்வான்","இருவரும் ஒருவராவார்கள்","இருவரும் ஜாதியாக மாறமாட்டார்கள்"]'::jsonb,'Genesis 25:23',false,null),
('2027-01-13',4,'What did Esau despise when he sold it for food?','உணவுக்காக விற்றபோது ஏசா எதை அற்பமாக எண்ணினான்?','["His birthright","His tent","His flocks","His father’s house"]'::jsonb,'["தன் சேஷ்டபுத்திரபாகம்","தன் கூடாரம்","தன் மந்தைகள்","தன் தகப்பனுடைய வீடு"]'::jsonb,'Genesis 25:34',false,null),
('2027-01-13',5,'Why did the Philistines envy Isaac?','பெலிஸ்தியர் ஈசாக்கின்மேல் ஏன் பொறாமை கொண்டார்கள்?','["He became very prosperous","He conquered their city","He became their king","He built a great army"]'::jsonb,'["அவர் மிகவும் செழித்தார்","அவர்களுடைய நகரைக் கைப்பற்றினார்","அவர்களுடைய ராஜாவானார்","பெரிய சேனையைக் கட்டினார்"]'::jsonb,'Genesis 26:12-14',false,null),
('2027-01-14',1,'What did Isaac’s blessing mention?','ஈசாக்கின் ஆசீர்வாதத்தில் எவை குறிப்பிடப்பட்டன?','["The dew of heaven and fatness of the earth","A kingdom in Egypt","A life without work","A house in Jerusalem"]'::jsonb,'["வானத்தின் பனியும் பூமியின் செழுமையும்","எகிப்தில் ஒரு ராஜ்யம்","உழைப்பில்லாத வாழ்க்கை","எருசலேமில் ஒரு வீடு"]'::jsonb,'Genesis 27:27-29',false,null),
('2027-01-14',2,'Why did Esau hate Jacob?','ஏசா யாக்கோபை ஏன் வெறுத்தான்?','["Jacob received the blessing","Jacob took his flocks","Jacob destroyed his tent","Jacob sold his birthright"]'::jsonb,'["யாக்கோபு ஆசீர்வாதத்தைப் பெற்றான்","யாக்கோபு அவன் மந்தைகளை எடுத்தான்","யாக்கோபு அவன் கூடாரத்தை அழித்தான்","யாக்கோபு அவன் சேஷ்டபுத்திரபாகத்தை விற்றான்"]'::jsonb,'Genesis 27:41',false,null),
('2027-01-14',3,'What did Jacob see in his dream at Bethel?','பெத்தேலில் யாக்கோபு சொப்பனத்தில் எதைக் கண்டான்?','["A ladder reaching to heaven with angels","A burning bush","A river from heaven","A chariot of fire"]'::jsonb,'["வானத்தை எட்டும் ஏணியும் தூதர்களும்","எரிகிற முட்செடி","வானத்திலிருந்து நதி","அக்கினி இரதம்"]'::jsonb,'Genesis 28:12',false,null),
('2027-01-14',4,'What did God promise Jacob?','யாக்கோபுக்கு தேவன் என்ன வாக்குத்தத்தம் செய்தார்?','["I am with thee and will keep thee wherever thou goest","You will never face hardship","You will rule Egypt","Return immediately"]'::jsonb,'["நீ போகும் இடமெல்லாம் உன்னோடிருந்து காப்பேன்","நீ ஒருபோதும் கஷ்டப்படமாட்டாய்","எகிப்தை ஆள்வாய்","உடனே திரும்பிவா"]'::jsonb,'Genesis 28:15',false,null),
('2027-01-14',5,'For what did David say he would praise the LORD?','கர்த்தரை எதற்காகத் துதிப்பேன் என்று தாவீது கூறினார்?','["According to His righteousness","For his own strength","For his wealth","For victories alone"]'::jsonb,'["அவருடைய நீதியின்படி","தன் சொந்த பலத்திற்காக","தன் செல்வத்திற்காக","வெற்றிகளுக்காக மட்டுமே"]'::jsonb,'Psalm 7:17',false,null)
on conflict (quiz_date,sort_order) do update set
question_en=excluded.question_en,question_ta=excluded.question_ta,
options_en=excluded.options_en,options_ta=excluded.options_ta,
bible_reference=excluded.bible_reference,published=false,updated_at=now();
insert into public.daily_quiz_answer_keys
(question_id,correct_option,explanation_en,explanation_ta)
select q.id,v.sort_order,v.correct_option,v.explanation_en,v.explanation_ta
from public.daily_quiz_questions q
join (values
('2027-01-08',1,'A','Jesus blessed the poor in spirit.','ஆவியில் எளியவர்கள் பாக்கியவான்கள் என்று இயேசு கூறினார்.'),
('2027-01-08',2,'A','Jesus called His disciples the light of the world.','சீஷர்கள் உலகத்தின் ஒளி என்று இயேசு கூறினார்.'),
('2027-01-08',3,'A','God told Abram to count the stars if he could.','நட்சத்திரங்களை எண்ணும்படி தேவன் ஆபிராமிடம் கூறினார்.'),
('2027-01-08',4,'A','The angel of the LORD found Hagar by a spring.','நீரூற்றின் அருகே கர்த்தருடைய தூதன் ஆகாரைக் கண்டார்.'),
('2027-01-08',5,'A','David trusted the LORD alone for safety.','கர்த்தர் ஒருவரே தம்மைப் பாதுகாக்கிறார் என்று தாவீது நம்பினார்.'),
('2027-01-09',1,'A','The next request is for God’s kingdom to come.','அடுத்த வேண்டுதல் தேவனுடைய ராஜ்யம் வருவதாக என்பதாகும்.'),
('2027-01-09',2,'A','Jesus taught that the Father feeds the birds of the air.','ஆகாயத்துப் பறவைகளைப் பிதா போஷிக்கிறார் என்று இயேசு கற்பித்தார்.'),
('2027-01-09',3,'A','God changed Abram’s name to Abraham.','ஆபிராமின் பெயரை ஆபிரகாம் என்று தேவன் மாற்றினார்.'),
('2027-01-09',4,'A','Sarah laughed because the promise seemed impossible to her.','வாக்குத்தத்தம் சாத்தியமற்றதாகத் தோன்றியதால் சாராள் தனக்குள் நகைத்தாள்.'),
('2027-01-09',5,'A','The LORD declared that nothing was too hard for Him.','கர்த்தரால் ஆகாத காரியம் ஒன்றுமில்லை என்று அவர் அறிவித்தார்.'),
('2027-01-10',1,'A','The house built on rock stood through the storm.','கன்மலையின்மேல் கட்டப்பட்ட வீடு புயலிலும் நிலைத்தது.'),
('2027-01-10',2,'A','Jesus taught people to ask, seek, and knock.','கேட்கவும், தேடவும், தட்டவும் இயேசு கற்பித்தார்.'),
('2027-01-10',3,'A','Lot’s wife became a pillar of salt.','லோத்தின் மனைவி உப்புத்தூணானாள்.'),
('2027-01-10',4,'A','God warned Abimelech that Sarah was Abraham’s wife.','சாராள் ஆபிரகாமின் மனைவி என்று தேவன் அபிமெலேக்கை எச்சரித்தார்.'),
('2027-01-10',5,'A','David said he would pray in the morning and look up.','காலையில் ஜெபித்து காத்திருப்பதாக தாவீது கூறினார்.'),
('2027-01-11',1,'A','Abraham named the son Isaac.','ஆபிரகாம் தன் மகனுக்கு ஈசாக்கு என்று பெயரிட்டார்.'),
('2027-01-11',2,'A','Hagar saw a well of water.','ஆகார் தண்ணீர் நிறைந்த கிணற்றைக் கண்டாள்.'),
('2027-01-11',3,'A','God tested Abraham by asking him to offer Isaac.','ஈசாக்கைப் பலியாகச் செலுத்தும்படி கேட்டு தேவன் ஆபிரகாமைச் சோதித்தார்.'),
('2027-01-11',4,'A','Abraham saw a ram caught by its horns and offered it instead.','கொம்புகள் புதரில் சிக்கியிருந்த ஆட்டுக்கடாவை ஆபிரகாம் பலியிட்டார்.'),
('2027-01-11',5,'A','Abraham called the place Jehovah-jireh, meaning the LORD will provide.','கர்த்தர் ஏற்பாடு செய்வார் என்ற அர்த்தத்தில் அந்த இடத்திற்கு யெகோவாயீரே என்று பெயரிட்டார்.'),
('2027-01-12',1,'A','Jesus touched the man and made him clean.','இயேசு அவனைத் தொட்டு சுத்தமாக்கினார்.'),
('2027-01-12',2,'A','Jesus rebuked the winds and the sea, and there was a great calm.','இயேசு காற்றையும் கடலையும் கடிந்துகொண்டபோது மிகுந்த அமைதி உண்டாயிற்று.'),
('2027-01-12',3,'A','Rebekah willingly agreed to go.','ரெபெக்காள் மனமுவந்து போகச் சம்மதித்தாள்.'),
('2027-01-12',4,'A','Isaac had gone out to meditate in the field at evening.','சாயங்காலத்தில் ஈசாக்கு வயல்வெளியில் தியானிக்கச் சென்றிருந்தார்.'),
('2027-01-12',5,'A','David declared that the LORD had heard his prayer.','கர்த்தர் தன் ஜெபத்தைக் கேட்டார் என்று தாவீது கூறினார்.'),
('2027-01-13',1,'A','Jesus used the physician illustration to explain His mission to sinners.','பாவிகளை அழைக்க வந்த தம் ஊழியத்தை விளக்க இயேசு வைத்தியனின் உதாரணத்தைப் பயன்படுத்தினார்.'),
('2027-01-13',2,'A','Jesus had compassion because they were faint and scattered like sheep without a shepherd.','மேய்ப்பனில்லாத ஆடுகளைப்போல ஜனங்கள் சோர்ந்து சிதறியிருந்ததால் இயேசு மனதுருகினார்.'),
('2027-01-13',3,'A','God said the elder would serve the younger.','மூத்தவன் இளையவனுக்கு ஊழியஞ்செய்வான் என்று தேவன் கூறினார்.'),
('2027-01-13',4,'A','Esau despised his birthright and exchanged it for food.','ஏசா தன் சேஷ்டபுத்திரபாகத்தை அற்பமாக எண்ணி உணவுக்காக விற்றான்.'),
('2027-01-13',5,'A','The LORD blessed Isaac, and he became very prosperous.','கர்த்தர் ஈசாக்கை ஆசீர்வதித்ததால் அவர் மிகவும் செழித்தார்.'),
('2027-01-14',1,'A','Isaac’s blessing included heaven’s dew and the earth’s abundance.','ஈசாக்கின் ஆசீர்வாதத்தில் வானத்தின் பனியும் பூமியின் செழுமையும் இருந்தன.'),
('2027-01-14',2,'A','Esau was angry because Jacob had received Isaac’s blessing.','ஈசாக்கின் ஆசீர்வாதத்தை யாக்கோபு பெற்றதால் ஏசா கோபமடைந்தான்.'),
('2027-01-14',3,'A','Jacob saw a ladder reaching to heaven with angels ascending and descending.','வானத்தை எட்டும் ஏணியில் தூதர்கள் ஏறி இறங்குவதை யாக்கோபு கண்டான்.'),
('2027-01-14',4,'A','God promised to be with Jacob, keep him, and bring him back.','யாக்கோபோடே இருந்து அவனைக் காத்து திரும்பக் கொண்டுவருவதாக தேவன் வாக்குத்தத்தம் செய்தார்.'),
('2027-01-14',5,'A','David would praise the LORD according to His righteousness.','கர்த்தருடைய நீதியின்படி அவரைத் துதிப்பேன் என்று தாவீது கூறினார்.')
) as v(quiz_date,sort_order,correct_option,explanation_en,explanation_ta)
on q.quiz_date=v.quiz_date::date and q.sort_order=v.sort_order
on conflict(question_id) do update set
correct_option=excluded.correct_option,explanation_en=excluded.explanation_en,
explanation_ta=excluded.explanation_ta,updated_at=now();
commit;
