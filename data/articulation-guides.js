// Human-friendly RU/EN pronunciation guides for all 65 symbols in SOUNDS
const ARTICULATION_GUIDES = {
  // Consonants
  p: {
    ru: "Плотно сожми губы и резко разомкни их с выдохом — без голоса. В начале ударного слова добавь ощутимый «пых» воздуха, сильнее, чем в русском «п».",
    en: "Press both lips together, then pop them open with a burst of air and no voice. At the start of stressed words, add a clear puff you can feel on your hand."
  },
  b: {
    ru: "Плотно сожми губы и разомкни их, одновременно включив голос — горло должно завибрировать. В конце слова не превращай звук в «п», как принято в русском.",
    en: "Press both lips together, then pop them open while your voice hums in your throat. Keep a bit of voice going even at the end of a word."
  },
  t: {
    ru: "Прижми кончик языка к бугоркам сразу за верхними зубами (не к зубам, как в русском «т») и резко отпусти без голоса. В начале ударного слова добавь чёткий выдох воздуха.",
    en: "Press your tongue tip against the bumpy ridge right behind your top teeth, then release sharply with no voice. At the start of stressed words, let out a crisp puff of air."
  },
  d: {
    ru: "Прижми кончик языка к бугоркам сразу за верхними зубами — выше, чем для русского «д» — и отпусти, включив голос в горле. В конце слова не превращай его в «т».",
    en: "Press your tongue tip against the bumpy ridge right behind your top teeth, then release while your voice hums in your throat. Unlike /t/, there is no strong puff of air."
  },
  k: {
    ru: "Прижми заднюю часть языка к нёбу в глубине рта и резко отпусти без голоса. В начале ударного слова выпусти заметный толчок воздуха, ярче, чем в русском «к».",
    en: "Press the back of your tongue against the back of the roof of your mouth, then release sharply with no voice. Start stressed words with a noticeable puff of air."
  },
  g: {
    ru: "Прижми заднюю часть языка к нёбу в глубине рта и резко отпусти, сразу включив голос в горле. В конце слова сохраняй голос и не превращай звук в «к».",
    en: "Press the back of your tongue against the back of the roof of your mouth, then release while your voice hums in your throat. Keep your throat buzzing without a strong air puff."
  },
  glottal: {
    ru: "На долю секунды резко перекрой воздух в самом горле и отпусти — точно как пауза посередине русского «не-а» или «о-о». Язык при этом вообще не касается нёба.",
    en: "Briefly squeeze your throat shut to cut off the air, then release—just like the tiny catch in the middle of “uh-oh.” Your tongue stays relaxed and doesn’t tap the teeth."
  },
  m: {
    ru: "Мягко сомкни губы и погуди голосом, выпуская весь воздух через нос. Положи пальцы на нос — ты сразу почувствуешь лёгкую вибрацию.",
    en: "Close both lips gently and hum with your voice while letting all the air flow out through your nose. Touch the side of your nose to feel the vibration."
  },
  n: {
    ru: "Прижми кончик языка к бугоркам за верхними зубами — не к самим зубам, как в русском «н» — и пропусти голос через нос. Губы слегка приоткрыты.",
    en: "Press your tongue tip against the bumpy ridge right behind your top teeth, then hum so the air escapes through your nose. Keep your lips slightly parted."
  },
  ng: {
    ru: "Подними заднюю часть языка к нёбу в глубине рта, как для «к», но не размыкай её — просто погуди голосом в нос. Главное — не добавляй в конце никакого «г» или «к».",
    en: "Raise the back of your tongue to the back of the roof of your mouth, hold it there, and hum through your nose. Do not add a hard “g” or “k” pop at the end."
  },
  flap: {
    ru: "На мгновение легонько щёлкни кончиком языка по бугоркам за верхними зубами с голосом. Звучит как очень быстрое, мягкое русское «р» в один удар или лёгкое «д».",
    en: "Flick your tongue tip once, super fast and lightly, against the bumpy ridge behind your top teeth with voice. It feels like a quick soft “d” right between two vowels."
  },
  f: {
    ru: "Легонько приложи верхние зубы к внутренней стороне нижней губы и ровно выдувай воздух без голоса. Зубы не кусают губу — просто создают узкую щель.",
    en: "Rest your top teeth lightly on your bottom lip and blow a steady stream of air with no voice. Don’t bite down—leave a tiny gap for the air to hiss through."
  },
  v: {
    ru: "Приложи верхние зубы к нижней губе точно так же, как для /f/, но добавь гудение голоса в горле. В конце слова не превращай его в «ф», как в русском.",
    en: "Rest your top teeth lightly on your bottom lip just like /f/, and turn your voice on so your lip buzzes. Keep that buzz going even at the end of a word."
  },
  theta: {
    ru: "Чуть-чуть высунь кончик языка между зубами и мягко подуй без голоса — получится тихий шелест. Не подменяй этот звук русскими «с» или «ф».",
    en: "Place the very tip of your tongue lightly between your front teeth and blow air smoothly with no voice. Keep your tongue relaxed so the air slides quietly over it."
  },
  eth: {
    ru: "Поставь кончик языка между зубами точно как для /θ/, но добавь голос — почувствуешь лёгкое щекотание на языке. Не заменяй этот звук русскими «з» или «д».",
    en: "Put your tongue tip lightly between your front teeth just like /θ/, then turn your voice on until your tongue tingles. Don’t press hard enough to stop the airflow."
  },
  s: {
    ru: "Подведи кончик языка близко к бугоркам за верхними зубами, не касаясь их, и пропусти тонкую струю воздуха без голоса. Звук чуть глубже и «суше», чем русское «с» у зубов.",
    en: "Bring your tongue tip very close to the bumpy ridge behind your top teeth without touching, and blow a narrow hiss of air with no voice. Keep your teeth nearly closed."
  },
  z: {
    ru: "Поставь язык точно так же, как для /s/ — у бугорков за зубами — и включи голос, чтобы получилось чёткое жужжание. В конце слова не превращай его в «с».",
    en: "Keep your tongue in the exact same spot as /s/—near the bumpy ridge behind your top teeth—and turn your voice on for a steady buzz. Feel your throat vibrate."
  },
  sh: {
    ru: "Слегка округли и вытяни губы вперёд, оттяни кончик языка чуть дальше бугорков и подуй без голоса — как будто просишь тишины. Звук мягче русского «ш», но твёрже «щ».",
    en: "Round and push your lips slightly forward, pull your tongue just behind the bumpy ridge, and blow a wide “shhh” stream with no voice. Your tongue never touches the roof."
  },
  zh: {
    ru: "Сделай всё точно как для /ʃ/ — округлённые губы и язык чуть за бугорками — но включи голос в горле. Звук мягче и «воздушнее» твёрдого русского «ж».",
    en: "Shape your lips and tongue just like /ʃ/, then turn your voice on for a smooth, humming buzz. You should feel clear vibration in your throat without any tongue contact."
  },
  h: {
    ru: "Просто свободно и тепло выдохни через открытый рот без голоса — как будто согреваешь ладони на морозе или дышишь на зеркало. Никакого скрежета в горле, как в русском «х».",
    en: "Open your mouth for the next vowel and let out a soft, quiet sigh—like fogging up a mirror. Never scrape the back of your throat; keep it totally relaxed."
  },
  r: {
    ru: "Слегка округли губы и загни кончик языка назад к середине нёба, ни к чему им не прикасаясь, затем включи голос. Никогда не вибрируй языком, как в русском «р».",
    en: "Round your lips slightly and curl your tongue tip back toward the middle roof of your mouth without touching anything, then add voice. Never tap or roll your tongue."
  },
  j: {
    ru: "Высоко подними середину языка к нёбу, почти как для звука «и», и быстро скользни в следующую гласную с голосом. Очень похоже на русское «й», только мягче и плавнее.",
    en: "Arch the middle of your tongue high toward the roof of your mouth—almost like saying “ee”—then glide smoothly into the next vowel with voice. Keep the air flowing freely."
  },
  l: {
    ru: "Прижми кончик языка к бугоркам за верхними зубами (не к зубам, как в русском «л») и пропусти голос по бокам языка. В начале слова звук светлый и аккуратный.",
    en: "Press your tongue tip firmly against the bumpy ridge behind your top teeth and let your voice flow around both sides of your tongue. Keep the sound light before vowels."
  },
  w: {
    ru: "Вытяни губы в маленькую круглую трубочку, будто дуешь на свечу, и быстро раскрой их в гласную с голосом. Зубы никогда не касаются нижней губы — это не русское «в»!",
    en: "Pucker your lips into a tight little circle—like blowing out a candle—then quickly open them into the next vowel with voice. Your top teeth must never touch your bottom lip."
  },
  ch: {
    ru: "Прижми кончик языка чуть за бугорками, слегка округли губы, а затем резко отпусти воздух в плотное шипение без голоса. Звучит чуть твёрже и плотнее мягкого русского «ч».",
    en: "Press your tongue firmly just behind the bumpy ridge with slightly rounded lips, then release straight into a crisp /ʃ/ burst with no voice. Say it as one quick motion."
  },
  jh: {
    ru: "Сделай то же движение, что для /tʃ/ — плотный упор языком за бугорками и округлённые губы — но сразу включи голос. Это один слитный звук, а не раздельные русские «д» + «ж».",
    en: "Do the exact same tongue press and release as /tʃ/ with slightly rounded lips, but keep your voice buzzing from the start. Make it one punchy, fused sound with no break."
  },
  wh: {
    ru: "Сложи губы в маленькую трубочку, как для /w/, но сначала с силой подуй через них без голоса — будто тушишь спичку — и сразу переходи в гласную. Встречается в части акцентов США и Шотландии.",
    en: "Pucker your lips into a small circle like /w/, blow a quick, breathy puff of air with no voice—like blowing out a match—then glide into the vowel. Heard in Scottish and some US accents."
  },
  tie_b: {
    ru: "Нижняя дуга подсказывает: произнеси два соседних значка слитно, как один неразрывный звук без паузы между ними. Это тот же знак, что и верхняя дуга, просто сдвинут вниз для удобства чтения.",
    en: "This bottom curved tie tells you to blend the two linked symbols into one single, seamless sound with no break. It means the same thing as the top tie—just placed underneath for clarity."
  },
  tie_t: {
    ru: "Верхняя дуга связывает два значка в один единый звук: начни с первого положения языка и без всякой паузы выпусти второй. Например, /t͡ʃ/ — это слитное «ч», а не два отдельных согласных.",
    en: "This top curved tie joins two symbols into one unified sound: start with the first tongue position and release straight into the second with zero pause. For example, /t͡ʃ/ is one smooth “ch.”"
  },

  // Vowels
  i: {
    ru: "Растяни губы в широкую улыбку, подними язык высоко к нёбу и потяни чистое «и». В отличие от ɪ, губы здесь натянуты, а звук заметно длиннее.",
    en: "Stretch your lips into a wide smile, lift your tongue high near the roof of your mouth, and hold a clear “ee.” Keep your mouth tight and stretched, never lazy."
  },
  kit: {
    ru: "Полностью расслабь губы и челюсть и брось короткий звук между русскими «и» и «ы». Не улыбайся и не тяни русское «и» — иначе «ship» превратится в «sheep».",
    en: "Relax your lips, jaw, and tongue completely, then drop a quick, short “ih” sound. Don’t smile or hold it long—keep your mouth loose and slightly open."
  },
  u: {
    ru: "Сложи губы в плотную маленькую трубочку, оттяни язык назад и потяни долгое «у». На конце губы часто ещё чуть сжимаются, давая лёгкий оттенок «w».",
    en: "Push your lips into a tight small circle, pull your tongue toward the back, and hold a smooth “oo.” Let your lips tighten slightly at the end."
  },
  foot: {
    ru: "Чуть округли расслабленные губы и произнеси очень короткое, мягкое «у» с лёгким оттенком «о». Не вытягивай губы в жёсткую русскую трубочку — челюсть остаётся свободной.",
    en: "Softly round relaxed lips—barely pushing them forward—and make a short, loose “oo” sound as in “book.” Keep your cheeks and tongue totally relaxed, never tight."
  },
  e: {
    ru: "Британский вариант для слов вроде «bed»: слегка приоткрой рот, расслабь губы и скажи короткое чёткое «э». Язык лежит чуть выше и ближе к зубам, чем в русском «э».",
    en: "The British version of “bed”: open your mouth just a bit, keep your lips flat and relaxed, and say a crisp, short “eh.” Keep your tongue slightly higher than in US speech."
  },
  o: {
    ru: "Округли губы в среднее колечко и скажи чистое «о» с языком в глубине рта. В английском этот звук редко звучит сам по себе — обычно с него начинается плавный переход oʊ.",
    en: "Round your lips into a neat medium circle and voice a clean “oh” from the back of your mouth. In English, it usually serves as the starting shape for the smooth glide “oʊ.”"
  },
  schwa: {
    ru: "Полностью расслабь челюсть, губы и язык — и выдохни еле слышное ленивое «э/а». Этот расслабленный безударный звук никогда не тянется и не получает ударения.",
    en: "Drop all tension from your jaw, lips, and tongue, and let out a tiny, lazy “uh.” Your mouth barely moves—this weak, unstressed sound is the most relaxed vowel in English."
  },
  eh: {
    ru: "Американский вариант для слов вроде «bed»: опусти челюсть чуть сильнее, чем в британском e, расслабь губы и скажи короткое чистое «э». По звучанию очень близко к русскому «э» в «это».",
    en: "The American version of “bed”: drop your jaw a bit wider than for British “e,” keep your lips relaxed, and say a short, clear “eh.” Keep your tongue relaxed in the middle of your mouth."
  },
  nurse: {
    ru: "Британский вариант (без звука r): слегка приоткрой рот, держи губы нейтральными и потяни глубокое «э-ё». Главное — НЕ вытягивай губы трубочкой, как в русском «ё».",
    en: "The British version (no “r” sound): open your mouth slightly, keep your lips flat and neutral, and hold a long, deep “uh.” Never round your lips forward—let the sound come from the middle."
  },
  strut: {
    ru: "Расслабь рот, слегка опусти челюсть и брось короткое, сухое «а» — почти как безударное русское «а» в слове «вода». Звук отрывистый, без натяжения и без широкого открывания рта.",
    en: "Keep your lips relaxed, drop your jaw slightly, and say a quick, sharp “uh” as in “cup.” Don’t open wide or hold it—just a short, punchy release from the center of your mouth."
  },
  thought: {
    ru: "Опусти челюсть, округли губы в вытянутый овал, оттяни язык назад и потяни глубокое «о». Звук ниже и длиннее русского «о» — словно начинаешь зевать, мягко округлив губы.",
    en: "Drop your jaw, shape your lips into a tall oval, pull your tongue back, and hold a deep “aw.” Imagine starting a polite yawn with softly rounded lips."
  },
  trap: {
    ru: "Опусти челюсть широко вниз, как для «а», прижми кончик языка к нижним зубам и скажи в этом положении «э». Не заменяй на узкое русское «э» — рот должен быть открыт широко.",
    en: "Drop your jaw wide down as if saying “ah,” spread your lips slightly, press your tongue tip behind your bottom teeth, and push out an “eh.” It feels halfway between “eh” and “ah.”"
  },
  a: {
    ru: "Широко открой рот, опусти язык плоско вниз ближе к передним зубам и скажи светлое, чистое «а». В стандартном английском это стартовая позиция для плавных переходов aɪ и aʊ.",
    en: "Open your mouth wide, keep your tongue low and flat near the front, and voice a bright, clear “ah.” In standard English, it is mainly the starting shape for the glides “aɪ” and “aʊ.”"
  },
  palm: {
    ru: "Открой рот широко, как у врача на осмотре, опусти язык глубоко назад и потяни низкое, глубокое «а». Звук рождается в глубине горла и звучит темнее русского «а».",
    en: "Open your jaw wide as if a doctor is checking your throat, relax your lips, and hold a deep, dark “ah” from the back of your mouth. Keep your tongue low and pulled back."
  },
  lot: {
    ru: "Британский звук (в США вместо него обычно глубокое ɑː): открой рот широко, как для «а», но слегка округли губы и скажи очень короткое «о». Рот открыт шире, чем в русском «о».",
    en: "The British sound in “hot” (US speakers usually use deep “ɑː”): open your jaw wide like “ah,” round your lips just a touch, and drop a crisp, short “o.”"
  },

  // Diphthongs & R-colored vowels
  face: {
    ru: "Начни с короткого «э» со слегка приоткрытым ртом и на одном выдохе плавно перейди в мягкое «и» (ɪ), чуть поднимая челюсть. Не обрывай звук на русском «ей» с резким «й».",
    en: "Start with a relaxed “eh” and smoothly glide into a soft “ih” on one breath, lifting your jaw slightly at the end. Keep the ending gentle—never clip it into a sharp “y.”"
  },
  price: {
    ru: "Широко открой рот на светлое «а» и плавно подними челюсть вверх к мягкому «и» (ɪ). В конце не зажимай резкое русское «й» — переход должен быть мягким и текучим.",
    en: "Open wide for a bright “ah,” then smoothly lift your jaw and tongue up toward a relaxed “ih.” Blend both shapes into one fluid glide without ending in a sharp “y.”"
  },
  choice: {
    ru: "Округли губы на глубокое «о», а затем на одном выдохе раскрой их и плавно скользни к мягкому «и» (ɪ). Следи, чтобы в конце не получалось резкое русское «ой».",
    en: "Start with rounded lips on a deep “aw,” then smoothly relax them and lift your tongue toward a soft “ih.” Keep the glide flowing in one breath without a hard “y” snap."
  },
  goat: {
    ru: "Всегда заканчивай плавным переходом в мягкое «у», стягивая губы в трубочку — никогда не тяни плоское русское «о». В США старт идёт из округлого «о» (oʊ), а в Британии — из расслабленного «э» (əʊ).",
    en: "Always glide smoothly into a soft “oo” at the end by rounding your lips—never hold a flat “o.” US speakers start from rounded “o” (oʊ), while British speakers start from relaxed “uh” (əʊ)."
  },
  mouth: {
    ru: "Начни с широко открытого рта на светлое «а», а затем плавно сдвинь губы в мягкую трубочку, переходя в короткое «у» (ʊ). Весь переход идёт слитно на одном выдохе.",
    en: "Open your jaw wide for a bright “ah,” then smoothly pull your lips forward into a loose circle for a soft “oo.” Let the two shapes melt together in one easy breath."
  },
  near: {
    ru: "Британский вариант (в США на конце слышно r): начни с короткого расслабленного «и» (ɪ) и плавно отпусти челюсть в ленивое «э» (ə). Получается мягкий переход без звука «р».",
    en: "The British version (US adds an “r” at the end): start on a relaxed “ih” and smoothly drop your tongue and jaw into a lazy “uh.” Let your mouth simply melt open."
  },
  square: {
    ru: "Британский вариант (в США на конце слышно r): начни с чистого «э» и плавно расслабь рот в тихое ленивое «э/а» (ə). Губы остаются нейтральными, а звук «р» не произносится.",
    en: "The British version (US adds an “r” at the end): start on a clear “eh” and smoothly relax your mouth into a soft, lazy “uh.” Keep your lips neutral with no “r” sound."
  },
  cure: {
    ru: "Британский вариант (в США на конце слышно r): начни с чуть сложенных в трубочку губ на коротком «у» (ʊ), а затем плавно раскрой и расслабь рот в ленивое «э» (ə).",
    en: "The British version (US adds an “r” at the end): start with loosely rounded lips on a short “oo,” then smoothly relax your lips and mouth into a lazy “uh.”"
  },
  rhotic_stressed: {
    ru: "Американский ударный звук (в Британии здесь ɜː без r): расслабь рот на нейтральном «э» и сразу загни или приподними язык назад в английское r, не касаясь нёба и не вибрируя.",
    en: "The American stressed sound (British uses “ɜː” without “r”): start from a relaxed “uh” and immediately curl or bunch your tongue back into an English “r,” never touching the roof of your mouth."
  },
  rhotic_unstressed: {
    ru: "Американский безударный звук на конце слов вроде «butter» (в Британии там просто ə): короткое ленивое «э», которое сразу сливается с лёгким английским r — язык чуть приподнимается назад без вибрации.",
    en: "The American unstressed ending in “butter” (British just uses “ə”): a quick, lazy “uh” that melts right into a soft English “r” as your tongue gently pulls back without rolling."
  },

  // Transcription marks
  stress1: {
    ru: "Ставится ПЕРЕД самым главным ударным слогом слова, а не после него! Увидел этот штрих сверху — произнеси следующий слог громче, чуть выше по тону и чуть длиннее остальных.",
    en: "Always sits BEFORE the strongest syllable in the word—never after! When you see this high mark, say the very next syllable louder, slightly higher in pitch, and a bit longer."
  },
  stress2: {
    ru: "Ставится перед слогом с запасным, более слабым ударением в длинных словах. Выдели следующий слог чуть чётче, чем безударные, но тише и спокойнее, чем главный слог со штрихом сверху.",
    en: "Sits before a medium-stressed syllable in longer words. Give the next syllable a gentle extra beat—clearer than weak syllables, but softer than the main stressed one with ˈ."
  },
  long: {
    ru: "Увидел этот знак после гласной — потяни её примерно в полтора-два раза дольше, не меняя форму губ и языка. В английском от длины часто зависит смысл слова.",
    en: "When you see this mark after a vowel, stretch and hold that vowel longer without shifting your mouth. Holding it vs. cutting it short can change the word’s meaning."
  },
  syl: {
    ru: "Точка просто показывает, где заканчивается один слог и начинается следующий. Никакой паузы делать не нужно — читай слово слитно, используя точку лишь как ритмическую подсказку.",
    en: "This dot simply shows where one syllable ends and the next begins. Don’t pause or break the word—just use it as a visual guide for the word’s rhythm."
  },
  link: {
    ru: "Нижняя дуга между словами означает: не делай паузу и склей конец первого слова с началом второго на одном дыхании. Фраза «an‿apple» звучит плавно, почти как одно слово «э-нэпл».",
    en: "This curved link between words tells you to connect them smoothly on one breath with no gap. For example, “an‿apple” flows together almost like one word: “a-napple.”"
  },
  asp: {
    ru: "Маленькая буква «h» сверху означает короткий выдох сразу после согласного — как лёгкий «пых» воздуха. Поднеси ладонь ко рту: на звуках pʰ, tʰ, kʰ ты почувствуешь тёплый толчок.",
    en: "This tiny raised “h” means release a crisp puff of air right after the consonant. Hold your hand in front of your mouth—you should feel a clear burst on pʰ, tʰ, or kʰ."
  },
  syllabic: {
    ru: "Короткая вертикальная черта под согласным значит, что он сам образует целый слог — без гласного перед ним. В словах вроде «button» или «bottle» просто сразу переходи к протяжному «н» или «л».",
    en: "This tiny vertical tick underneath means the consonant carries the whole syllable by itself—no vowel needed before it. In words like “button” or “bottle,” stretch straight into the “n” or “l.”"
  },
  dark_l: {
    ru: "В конце слова и перед согласными английское «l» становится глубоким: кончик языка тянется к бугоркам за зубами, а задняя часть поднимается вверх и назад, почти как для звука «у».",
    en: "At the end of words, make a deeper “l”: touch your tongue tip near the ridge behind your top teeth while pulling the back of your tongue up like saying “oo.”"
  },
  rhotic_mark: {
    ru: "Этот маленький хвостик справа от гласного говорит: добавь американское «r» прямо во время гласного. Загни кончик языка назад в середине рта, не касаясь нёба, пока звучит сам гласный.",
    en: "This little hook on a vowel tells you to add an American “r” sound right inside it. Curl your tongue tip back without touching anything while holding the vowel."
  },
  rise: {
    ru: "Стрелка вверх показывает: плавно подними высоту голоса к концу фразы. Так обычно звучат вопросы с ответом «да/нет», удивление или незавершённая мысль.",
    en: "This upward arrow tells you to lift the pitch of your voice smoothly at the end of the phrase. Use it for yes/no questions, surprise, or to show you aren’t finished speaking."
  },
  fall: {
    ru: "Стрелка вниз показывает: уверенно опусти высоту голоса в конце фразы. Это сигнал завершённой мысли — так звучат обычные утверждения, команды и вопросы со словами «кто/что/где».",
    en: "This downward arrow tells you to drop your voice pitch smoothly at the end of the phrase. It signals certainty and completion—used for statements, commands, and “wh-” questions."
  }
};

if (typeof window !== "undefined") {
  window.ARTICULATION_GUIDES = ARTICULATION_GUIDES;
}
