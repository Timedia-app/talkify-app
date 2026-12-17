/* Talkify TV — Niveau A1 (12 Lektionen).
   w = vocabulaire [allemand, darija]
   g = grammaire {t titre, s sous-titre darija, p explications (mots allemands entre [crochets]), ex exemples [allemand, darija]}
   d = dialogue [personnage, allemand, darija]
   q = exercices [question, [bonne réponse, 3 mauvaises]]  → la 1re option est toujours la bonne (mélangées à l'écran) */
window.TALKIFY_A1 = [
{ n: 1, de: "Hallo! Wie heißt du?", ar: "التحية والتعارف",
  w: [
    ["Hallo!", "سلام!"], ["Guten Morgen!", "صباح الخير!"], ["Guten Tag!", "نهارك مبروك!"], ["Guten Abend!", "مسا الخير!"],
    ["Tschüss!", "بسلامة!"], ["Auf Wiedersehen!", "بسلامة (باحترام)"], ["Wie geht's?", "كي داير؟"], ["Danke, gut.", "بخير، شكرا."],
    ["der Name", "السمية"], ["Ich heiße …", "سميتي …"], ["Woher kommst du?", "منين نتا؟"], ["Ich komme aus Marokko.", "أنا من المغرب."],
    ["Freut mich!", "متشرفين!"], ["ja / nein", "إيه / لا"], ["bitte", "عفاك"], ["Entschuldigung!", "سمح ليا!"]
  ],
  g: [
    { t: "sein", s: "الفعل «كان / هو»", p: ["أهم فعل فالألمانية. كل ضمير عندو الشكل ديالو، وخاصنا نحفظوه."],
      ex: [["ich bin", "أنا"], ["du bist", "نتا / نتي"], ["er / sie / es ist", "هو / هي"], ["wir sind", "حنا"], ["ihr seid", "نتوما"], ["sie / Sie sind", "هوما / حضرتك"]] },
    { t: "W-Fragen", s: "الأسئلة", p: ["كلمة السؤال فالأول، والفعل ديما فالبلاصة الثانية."],
      ex: [["Wie heißt du?", "شنو سميتك؟"], ["Woher kommst du?", "منين نتا؟"], ["Wo wohnst du?", "فين ساكن؟"], ["Wer ist das?", "شكون هادا؟"]] },
    { t: "du / Sie", s: "نتا ولا حضرتك؟", p: ["[du] مع الصحاب والعائلة والدراري الصغار.", "[Sie] مع الناس اللي ما كنعرفوهمش، فالإدارة وفالخدمة. كتكتب ديما بحرف كبير."],
      ex: [["Wie heißt du?", "شنو سميتك؟ (صاحبك)"], ["Wie heißen Sie?", "شنو سميتك؟ (باحترام)"], ["Woher kommen Sie?", "منين حضرتك؟"]] }
  ],
  d: [
    ["Amine", "Guten Tag! Ich heiße Amine. Wie heißt du?", "نهارك مبروك! سميتي أمين. شنو سميتك؟"],
    ["Sara", "Hallo Amine! Ich heiße Sara.", "سلام أمين! سميتي سارة."],
    ["Amine", "Woher kommst du, Sara?", "منين نتي آ سارة؟"],
    ["Sara", "Ich komme aus Marokko, aus Temara. Und du?", "أنا من المغرب، من تمارة. ونتا؟"],
    ["Amine", "Ich komme auch aus Marokko. Wie geht's?", "حتى أنا من المغرب. كي دايرة؟"],
    ["Sara", "Danke, gut! Freut mich, Amine.", "بخير، شكرا! متشرفين آ أمين."],
    ["Amine", "Freut mich auch. Tschüss!", "حتى أنا متشرف. بسلامة!"]
  ],
  q: [
    ["Wie ___ du?", ["heißt", "heiße", "heißen", "bist"]],
    ["Ich ___ Amine.", ["bin", "bist", "ist", "sind"]],
    ["___ kommst du? — Aus Marokko.", ["Woher", "Wo", "Wer", "Wie"]],
    ["شنو معنى «Guten Morgen»؟", ["صباح الخير", "مسا الخير", "بسلامة", "شكرا"]],
    ["Er ___ aus Deutschland.", ["kommt", "komme", "kommst", "kommen"]],
    ["كيفاش كنقولو «بسلامة» بالألمانية؟", ["Tschüss!", "Hallo!", "Danke!", "Bitte!"]],
    ["Wir ___ aus Temara.", ["sind", "bin", "seid", "ist"]],
    ["مع واحد كبير ما كنعرفوهش، كنقولو:", ["Wie heißen Sie?", "Wie heißt du?", "Wie heiße ich?", "Wie heißt er?"]]
  ] },

{ n: 2, de: "Zahlen und Alphabet", ar: "الأرقام والحروف",
  w: [
    ["null", "0"], ["eins", "1"], ["zwei", "2"], ["drei", "3"], ["vier", "4"], ["fünf", "5"], ["sechs", "6"], ["sieben", "7"],
    ["acht", "8"], ["neun", "9"], ["zehn", "10"], ["elf", "11"], ["zwölf", "12"], ["zwanzig", "20"],
    ["die Zahl", "الرقم"], ["das Alter", "العمر"], ["Wie alt bist du?", "شحال فعمرك؟"], ["die Telefonnummer", "نمرة التيليفون"]
  ],
  g: [
    { t: "13 – 100", s: "الأرقام الكبار", p: ["من 13 حتى 19: الرقم + [zehn].", "من 21: الآحاد قبل العشرات، بحال الدارجة: «واحد وعشرين» = [einundzwanzig]."],
      ex: [["dreizehn", "13"], ["sechzehn", "16 (بلا s)"], ["siebzehn", "17 (بلا en)"], ["einundzwanzig", "21"], ["dreißig", "30"], ["fünfundvierzig", "45"], ["siebzig", "70"], ["hundert", "100"]] },
    { t: "Wie alt bist du?", s: "العمر", p: ["فالألمانية العمر كيتقال بالفعل [sein] ماشي [haben]: «أنا 20 عام».", "[Jahre alt] ممكن تحيدها: [Ich bin 20.]"],
      ex: [["Ich bin zwanzig Jahre alt.", "عندي 20 عام."], ["Wie alt ist er?", "شحال فعمرو؟"], ["Er ist dreißig.", "عندو 30 عام."]] },
    { t: "Das Alphabet", s: "النطق", p: ["بعض الحروف كتنطق بطريقة مختلفة على الفرنسية. هادو هوما المهمين:"],
      ex: [["w = „v“ · Wasser", "بحال ڤ"], ["v = „f“ · Vater", "بحال ف"], ["z = „ts“ · zehn", "تس"], ["sch · Schule", "ش"], ["ei = „ai“ · eins", "آي"], ["ie = „i:“ · sieben", "إي طويلة"], ["eu = „oi“ · neun", "أوي"], ["ä ö ü ß", "حروف خاصة"]] }
  ],
  d: [
    ["Lina", "Wie alt bist du, Youssef?", "شحال فعمرك آ يوسف؟"],
    ["Youssef", "Ich bin neunzehn Jahre alt. Und du?", "عندي 19 عام. ونتي؟"],
    ["Lina", "Ich bin einundzwanzig.", "أنا عندي 21."],
    ["Youssef", "Wie ist deine Telefonnummer?", "شنو هي نمرة التيليفون ديالك؟"],
    ["Lina", "Null, sechs, sieben, vier, neun, zwei …", "صفر، ستة، سبعة، ربعة، تسعود، جوج …"],
    ["Youssef", "Danke! Und wie schreibt man deinen Namen?", "شكرا! وكيفاش كتكتب سميتك؟"],
    ["Lina", "L – I – N – A. Lina.", "ل – ي – ن – ا. لينا."]
  ],
  q: [
    ["شحال هي «sieben»؟", ["7", "6", "17", "70"]],
    ["12 = ?", ["zwölf", "zwei", "zwanzig", "elf"]],
    ["Ich ___ 20 Jahre alt.", ["bin", "habe", "heiße", "komme"]],
    ["21 = ?", ["einundzwanzig", "zwanzigeins", "einzwanzig", "zwanzigundeins"]],
    ["16 = ?", ["sechzehn", "sechszehn", "sechzig", "sechsundzehn"]],
    ["كيفاش كينطق الحرف «w» فالألمانية؟", ["بحال ڤ (v)", "بحال و", "بحال ف", "بحال ب"]],
    ["Wie ___ bist du?", ["alt", "Jahre", "viel", "Alter"]],
    ["30 = ?", ["dreißig", "dreizehn", "dreizig", "drei"]]
  ] },

{ n: 3, de: "Länder, Sprachen, Berufe", ar: "البلدان، اللغات والمهن",
  w: [
    ["das Land", "البلاد"], ["die Stadt", "المدينة"], ["die Sprache", "اللغة"], ["Deutsch", "الألمانية"], ["Arabisch", "العربية"], ["Französisch", "الفرنسية"],
    ["wohnen", "سكن"], ["sprechen", "هضر"], ["lernen", "تعلّم"], ["arbeiten", "خدم"], ["der Beruf", "المهنة"],
    ["der Lehrer / die Lehrerin", "الأستاذ / الأستاذة"], ["der Student / die Studentin", "الطالب / الطالبة"], ["der Arzt / die Ärztin", "الطبيب / الطبيبة"],
    ["der Bäcker", "الخبّاز"], ["der Mechaniker", "الميكانيسيان"], ["der Krankenpfleger", "الممرض"], ["die Ausbildung", "التكوين المهني"]
  ],
  g: [
    { t: "Verben im Präsens", s: "تصريف الأفعال", p: ["كنحيدو [-en] من الفعل وكنزيدو النهاية ديال كل ضمير: [-e, -st, -t, -en, -t, -en]."],
      ex: [["ich wohne", "أنا ساكن"], ["du wohnst", "نتا ساكن"], ["er / sie wohnt", "هو / هي"], ["wir wohnen", "حنا"], ["ihr wohnt", "نتوما"], ["sie / Sie wohnen", "هوما / حضرتك"]] },
    { t: "arbeiten · sprechen", s: "أفعال فيها تبديل صغير", p: ["[arbeiten]: كنزيدو [e] باش يسهل النطق: [du arbeitest, er arbeitet].", "[sprechen]: الحرف [e] كيولي [i] مع [du] و [er/sie]."],
      ex: [["du arbeitest", "نتا كتخدم"], ["er arbeitet", "هو كيخدم"], ["du sprichst", "نتا كتهضر"], ["sie spricht", "هي كتهضر"]] },
    { t: "Was bist du von Beruf?", s: "المهنة", p: ["المهنة كتقال بلا [ein/eine]: [Ich bin Lehrer.]", "للمؤنث كنزيدو [-in]: [Lehrer → Lehrerin]."],
      ex: [["Ich bin Mechaniker.", "أنا ميكانيسيان."], ["Sie ist Ärztin.", "هي طبيبة."], ["Ich mache eine Ausbildung.", "كندير تكوين مهني."]] }
  ],
  d: [
    ["Karim", "Wo wohnst du?", "فين ساكنة؟"],
    ["Salma", "Ich wohne in Temara. Und du?", "ساكنة فتمارة. ونتا؟"],
    ["Karim", "Ich wohne in Rabat. Was bist du von Beruf?", "أنا ساكن فالرباط. شنو خدمتك؟"],
    ["Salma", "Ich bin Studentin. Ich lerne Deutsch.", "أنا طالبة. كنتعلم الألمانية."],
    ["Karim", "Ich bin Mechaniker. Welche Sprachen sprichst du?", "أنا ميكانيسيان. شنو هي اللغات اللي كتهضري؟"],
    ["Salma", "Ich spreche Arabisch, Französisch und ein bisschen Deutsch.", "كنهضر العربية، الفرنسية وشوية د الألمانية."],
    ["Karim", "Super! Ich möchte in Deutschland arbeiten.", "مزيان! أنا بغيت نخدم فألمانيا."]
  ],
  q: [
    ["Ich ___ in Temara.", ["wohne", "wohnst", "wohnt", "wohnen"]],
    ["Du ___ Deutsch.", ["lernst", "lerne", "lernt", "lernen"]],
    ["Er ___ Arabisch und Französisch.", ["spricht", "sprecht", "sprichst", "spreche"]],
    ["Sara ist ___.", ["Lehrerin", "Lehrer", "eine Lehrer", "Lehrern"]],
    ["شنو معنى «der Beruf»؟", ["المهنة", "البلاد", "اللغة", "المدينة"]],
    ["Was ___ du von Beruf?", ["bist", "bin", "ist", "sind"]],
    ["Wir ___ in Deutschland.", ["arbeiten", "arbeite", "arbeitest", "arbeitet"]],
    ["Du ___ viel.", ["arbeitest", "arbeitst", "arbeiten", "arbeite"]]
  ] },

{ n: 4, de: "Meine Familie", ar: "العائلة",
  w: [
    ["die Familie", "العائلة"], ["der Vater", "الأب"], ["die Mutter", "الأم"], ["die Eltern", "الوالدين"], ["der Bruder", "الأخ"], ["die Schwester", "الأخت"],
    ["die Geschwister", "الخوت"], ["der Sohn", "الولد"], ["die Tochter", "البنت"], ["das Kind / die Kinder", "الدري / الدراري"],
    ["der Mann", "الراجل / الزوج"], ["die Frau", "المرا / الزوجة"], ["der Großvater", "الجد"], ["die Großmutter", "الجدة"],
    ["verheiratet", "مزوّج"], ["ledig", "عازب"]
  ],
  g: [
    { t: "haben", s: "الفعل «عندي»", p: ["الفعل الثاني المهم بعد [sein]. فيه تبديل مع [du] و [er/sie]."],
      ex: [["ich habe", "عندي"], ["du hast", "عندك"], ["er / sie / es hat", "عندو / عندها"], ["wir haben", "عندنا"], ["ihr habt", "عندكم"], ["sie / Sie haben", "عندهم"]] },
    { t: "mein · dein · sein · ihr", s: "ديالي، ديالك …", p: ["مع [der] و [das] : [mein, dein]. مع [die] والجمع كنزيدو [-e] : [meine, deine].", "[sein] = ديالو · [ihr] = ديالها."],
      ex: [["mein Vater", "با"], ["meine Mutter", "مّي"], ["dein Bruder", "خوك"], ["deine Schwester", "ختك"], ["sein Sohn", "ولدو"], ["ihre Tochter", "بنتها"]] },
    { t: "Plural", s: "الجمع", p: ["الجمع ديما مع [die]. كل كلمة عندها الجمع ديالها، خاصنا نحفظوه معاها."],
      ex: [["der Bruder → die Brüder", "الخوت (ذكور)"], ["die Schwester → die Schwestern", "الخواتات"], ["das Kind → die Kinder", "الدراري"], ["der Sohn → die Söhne", "الولاد"]] }
  ],
  d: [
    ["Nadia", "Hast du Geschwister?", "واش عندك الخوت؟"],
    ["Omar", "Ja, ich habe einen Bruder und zwei Schwestern.", "إيه، عندي خويا وجوج خواتات."],
    ["Nadia", "Wie heißt dein Bruder?", "شنو سميت خوك؟"],
    ["Omar", "Mein Bruder heißt Youssef. Er ist 25 Jahre alt.", "خويا سميتو يوسف. عندو 25 عام."],
    ["Nadia", "Ist er verheiratet?", "واش مزوّج؟"],
    ["Omar", "Nein, er ist ledig. Und du? Hast du Kinder?", "لا، عازب. ونتي؟ عندك الدراري؟"],
    ["Nadia", "Ja, ich habe eine Tochter. Sie ist drei Jahre alt.", "إيه، عندي بنت. عندها 3 سنين."]
  ],
  q: [
    ["Ich ___ zwei Brüder.", ["habe", "hast", "hat", "bin"]],
    ["Das ist ___ Mutter.", ["meine", "mein", "meinen", "ich"]],
    ["Das ist ___ Vater.", ["mein", "meine", "mich", "ich"]],
    ["شنو معنى «die Schwester»؟", ["الأخت", "الأم", "البنت", "الجدة"]],
    ["___ du Kinder?", ["Hast", "Habe", "Hat", "Bist"]],
    ["Er ___ eine Tochter.", ["hat", "habe", "hast", "haben"]],
    ["«الوالدين» بالألمانية:", ["die Eltern", "die Kinder", "die Geschwister", "die Großeltern"]],
    ["Plural: das Kind →", ["die Kinder", "die Kinds", "die Kinden", "das Kinder"]]
  ] },

{ n: 5, de: "Essen und Trinken", ar: "الماكلة والشراب",
  w: [
    ["das Brot", "الخبز"], ["das Wasser", "الما"], ["der Kaffee", "القهوة"], ["der Tee", "أتاي"], ["die Milch", "الحليب"], ["der Apfel", "التفاحة"],
    ["das Fleisch", "اللحم"], ["das Hähnchen", "الدجاج"], ["der Fisch", "الحوت"], ["der Reis", "الروز"], ["das Gemüse", "الخضرة"], ["das Obst", "الفاكية"],
    ["der Käse", "الفرماج"], ["das Ei", "البيضة"], ["essen", "كلا"], ["trinken", "شرب"], ["Ich habe Hunger.", "فيا الجوع."], ["Ich habe Durst.", "فيا العطش."], ["lecker", "بنين"]
  ],
  g: [
    { t: "der · die · das", s: "أدوات التعريف", p: ["كل اسم فالألمانية عندو [der] (مذكر) ولا [die] (مؤنث) ولا [das] (محايد). احفظ الكلمة ديما مع الأداة ديالها.", "«واحد»: [der/das → ein] · [die → eine]."],
      ex: [["der Kaffee → ein Kaffee", "قهوة"], ["das Brot → ein Brot", "خبزة"], ["die Milch → eine Milch", "حليب"], ["die Äpfel (Plural)", "التفاح"]] },
    { t: "Akkusativ", s: "المفعول به", p: ["مع أفعال بحال [essen, trinken, haben, möchten]: غير المذكر اللي كيتبدل.", "[der → den] · [ein → einen]. المؤنث والمحايد كيبقاو كيف ما هوما."],
      ex: [["Ich trinke einen Kaffee.", "كنشرب قهوة."], ["Ich esse den Apfel.", "كناكل التفاحة."], ["Ich esse ein Brot.", "كناكل خبزة."], ["Ich trinke eine Milch.", "كنشرب حليب."]] },
    { t: "kein · möchten", s: "النفي والطلب", p: ["[kein / keine / keinen] = «ما … ش» مع الأسماء.", "[ich möchte] = «بغيت» بأدب، كنستعملوها فالقهوة والمطعم."],
      ex: [["Ich habe keinen Hunger.", "ما فياش الجوع."], ["Ich trinke keine Milch.", "ما كنشربش الحليب."], ["Ich möchte einen Tee, bitte.", "بغيت أتاي عفاك."], ["Was möchten Sie?", "شنو بغيتي؟ (باحترام)"]] }
  ],
  d: [
    ["Kellner", "Guten Tag! Was möchten Sie?", "نهارك مبروك! شنو بغيتي؟"],
    ["Gast", "Ich möchte einen Kaffee und ein Wasser, bitte.", "بغيت قهوة وما عفاك."],
    ["Kellner", "Möchten Sie auch etwas essen?", "بغيتي تاكل شي حاجة؟"],
    ["Gast", "Ja, ein Brot mit Käse, bitte.", "إيه، خبز بالفرماج عفاك."],
    ["Kellner", "Gern. Sonst noch etwas?", "مرحبا. شي حاجة أخرى؟"],
    ["Gast", "Nein, danke. Was kostet das?", "لا، شكرا. بشحال هادشي؟"],
    ["Kellner", "Das macht fünf Euro.", "خمسة أورو."],
    ["Gast", "Hier, bitte. Danke schön!", "تفضل. شكرا بزاف!"]
  ],
  q: [
    ["___ Brot", ["das", "der", "die", "den"]],
    ["___ Milch", ["die", "der", "das", "den"]],
    ["Ich trinke ___ Kaffee.", ["einen", "ein", "eine", "einer"]],
    ["Ich esse ___ Apfel.", ["einen", "ein", "eine", "keine"]],
    ["شنو معنى «das Gemüse»؟", ["الخضرة", "الفاكية", "اللحم", "الخبز"]],
    ["Ich habe ___ Hunger.", ["keinen", "kein", "keine", "nicht"]],
    ["Was ___ Sie?", ["möchten", "möchte", "möchtest", "möchtet"]],
    ["«فيا العطش» بالألمانية:", ["Ich habe Durst.", "Ich habe Hunger.", "Ich bin Durst.", "Ich trinke Durst."]]
  ] },

{ n: 6, de: "Uhrzeit und Tagesablauf", ar: "الساعة والبرنامج اليومي",
  w: [
    ["die Uhr", "الساعة"], ["Wie spät ist es?", "شحال فالساعة؟"], ["halb", "نص"], ["Viertel", "ربع"], ["der Morgen", "الصباح"], ["der Mittag", "نص النهار"],
    ["der Abend", "العشية"], ["die Nacht", "الليل"], ["heute", "اليوم"], ["morgen", "غدا"], ["die Woche", "السيمانة"],
    ["aufstehen", "ناض"], ["frühstücken", "فطر"], ["anfangen", "بدا"], ["einkaufen", "تقضّى"], ["fernsehen", "تفرج فالتلفازة"], ["schlafen", "نعس"]
  ],
  g: [
    { t: "Die Uhrzeit", s: "الساعة", p: ["[um] + الساعة · [am] + النهار.", "رد البال: [halb neun] = 8:30 (النص قبل التسعة)، ماشي 9:30."],
      ex: [["Es ist acht Uhr.", "8:00"], ["Es ist halb neun.", "8:30"], ["Viertel nach acht", "8:15"], ["Viertel vor neun", "8:45"], ["um neun Uhr", "مع التسعة"], ["am Montag", "نهار الاثنين"]] },
    { t: "Trennbare Verben", s: "الأفعال اللي كتتقسم", p: ["بعض الأفعال فيها جوج أجزاء: [auf|stehen, ein|kaufen, fern|sehen, an|fangen].", "فالجملة: الفعل فالبلاصة الثانية، والجزء الأول كيمشي للآخر."],
      ex: [["Ich stehe um 7 Uhr auf.", "كننوض مع 7."], ["Ich kaufe heute ein.", "كنتقضّى اليوم."], ["Er sieht am Abend fern.", "كيتفرج فالعشية."], ["Der Kurs fängt um 9:30 Uhr an.", "الدرس كيبدا مع 9:30."]] },
    { t: "Die Wochentage", s: "أيام السيمانة", p: ["كلهم مذكر ([der]) ومعاهم كنستعملو [am]: [am Freitag]."],
      ex: [["Montag", "الاثنين"], ["Dienstag", "الثلاثاء"], ["Mittwoch", "الأربعاء"], ["Donnerstag", "الخميس"], ["Freitag", "الجمعة"], ["Samstag", "السبت"], ["Sonntag", "الأحد"], ["das Wochenende", "الويكاند"]] }
  ],
  d: [
    ["Hiba", "Wann stehst du auf?", "فوقاش كتنوض؟"],
    ["Anas", "Ich stehe um sieben Uhr auf.", "كننوض مع السبعة."],
    ["Hiba", "Und wann fängt dein Deutschkurs an?", "وفوقاش كيبدا الكور ديال الألمانية ديالك؟"],
    ["Anas", "Der Kurs fängt um halb zehn an.", "الكور كيبدا مع التسعود ونص."],
    ["Hiba", "Was machst du am Abend?", "شنو كتدير فالعشية؟"],
    ["Anas", "Am Abend lerne ich Deutsch und sehe ein bisschen fern.", "فالعشية كنراجع الألمانية وكنتفرج شوية فالتلفازة."],
    ["Hiba", "Und am Samstag?", "ونهار السبت؟"],
    ["Anas", "Am Samstag kaufe ich ein und besuche meine Familie.", "نهار السبت كنتقضّى وكنزور العائلة ديالي."]
  ],
  q: [
    ["8:30 = ?", ["halb neun", "halb acht", "acht halb", "Viertel nach acht"]],
    ["Ich stehe um 7 Uhr ___.", ["auf", "an", "ein", "fern"]],
    ["Der Kurs fängt ___ 9 Uhr an.", ["um", "am", "im", "in"]],
    ["___ Montag lerne ich Deutsch.", ["Am", "Um", "Im", "In"]],
    ["شنو معنى «Wie spät ist es?»", ["شحال فالساعة؟", "فين كاين؟", "بشحال هادا؟", "شنو سميتك؟"]],
    ["Er ___ am Abend fern.", ["sieht", "seht", "sehe", "sehen"]],
    ["8:15 = ?", ["Viertel nach acht", "Viertel vor acht", "halb acht", "acht Viertel"]],
    ["النهار اللي من بعد «Dienstag»:", ["Mittwoch", "Montag", "Donnerstag", "Freitag"]]
  ] },

{ n: 7, de: "Freizeit und Hobbys", ar: "الوقت الخاوي والهوايات",
  w: [
    ["die Freizeit", "الوقت الخاوي"], ["das Hobby", "الهواية"], ["Fußball spielen", "لعب الكورة"], ["schwimmen", "عام"], ["lesen", "قرا"], ["kochen", "طيّب"],
    ["Musik hören", "سمع الموسيقى"], ["reisen", "سافر"], ["Sport machen", "دار الرياضة"], ["Freunde treffen", "تلاقى مع صحابو"],
    ["ins Kino gehen", "مشى للسينما"], ["spazieren gehen", "تمشّى"], ["gern", "كيعجبني"], ["das Wochenende", "الويكاند"],
    ["immer", "ديما"], ["oft", "بزاف د المرات"], ["manchmal", "شي مرات"], ["nie", "عمّر"]
  ],
  g: [
    { t: "gern", s: "كيعجبني ندير …", p: ["[gern] كتجي من بعد الفعل وكتعني «كيعجبني». النفي: [nicht gern]."],
      ex: [["Ich spiele gern Fußball.", "كيعجبني نلعب الكورة."], ["Ich koche nicht gern.", "ما كيعجبنيش نطيّب."], ["Was machst du gern?", "شنو كيعجبك دير؟"]] },
    { t: "Vokalwechsel", s: "أفعال كيتبدل فيها الحرف", p: ["بعض الأفعال كيتبدل فيها الحرف غير مع [du] و [er/sie/es]:", "[e → i / ie] و [a → ä]."],
      ex: [["lesen → du liest, er liest", "قرا"], ["sehen → du siehst, er sieht", "شاف"], ["treffen → du triffst, er trifft", "تلاقى"], ["fahren → du fährst, er fährt", "ساق / سافر"], ["schlafen → du schläfst, er schläft", "نعس"], ["essen → du isst, er isst", "كلا"]] },
    { t: "Das Verb auf Position 2", s: "الفعل فالبلاصة الثانية", p: ["إلى بدينا الجملة بالوقت ولا البلاصة، الفعل كيبقى الثاني والفاعل كيجي من بعدو."],
      ex: [["Ich spiele am Wochenende Fußball.", "كنلعب الكورة فالويكاند."], ["Am Wochenende spiele ich Fußball.", "فالويكاند كنلعب الكورة."], ["Heute gehe ich ins Kino.", "اليوم غادي نمشي للسينما."]] }
  ],
  d: [
    ["Mehdi", "Was machst du in deiner Freizeit?", "شنو كتديري فالوقت الخاوي ديالك؟"],
    ["Imane", "Ich lese gern und höre Musik. Und du?", "كيعجبني نقرا ونسمع الموسيقى. ونتا؟"],
    ["Mehdi", "Ich spiele gern Fußball.", "أنا كيعجبني نلعب الكورة."],
    ["Imane", "Was machst du am Wochenende?", "شنو كتدير فالويكاند؟"],
    ["Mehdi", "Am Samstag treffe ich Freunde. Wir gehen ins Kino. Kommst du mit?", "نهار السبت كنتلاقى مع صحابي. غادي نمشيو للسينما. تجي معانا؟"],
    ["Imane", "Ja, gern! Wann fängt der Film an?", "إيه، بكل فرح! فوقاش كيبدا الفيلم؟"],
    ["Mehdi", "Um acht Uhr.", "مع الثمنية."]
  ],
  q: [
    ["Er ___ gern Bücher.", ["liest", "lest", "lese", "lesen"]],
    ["Du ___ nach Rabat.", ["fährst", "fahrst", "fährt", "fahre"]],
    ["Am Wochenende ___ ich Fußball.", ["spiele", "spielen", "spielst", "spielt"]],
    ["شنو معنى «schwimmen»؟", ["عام", "جرى", "لعب", "سافر"]],
    ["«كيعجبني نطيّب» بالألمانية:", ["Ich koche gern.", "Ich gern koche.", "Gern ich koche.", "Ich koche nie."]],
    ["Sie ___ ihre Freunde.", ["trifft", "trefft", "treffe", "triffst"]],
    ["شنو معنى «manchmal»؟", ["شي مرات", "ديما", "عمّر", "دابا"]],
    ["شمن جملة صحيحة؟", ["Am Samstag gehe ich ins Kino.", "Am Samstag ich gehe ins Kino.", "Am Samstag ins Kino ich gehe.", "Ich am Samstag gehe ins Kino."]]
  ] },

{ n: 8, de: "Meine Wohnung", ar: "السكن",
  w: [
    ["die Wohnung", "الأبارتمون"], ["das Haus", "الدار"], ["das Zimmer", "البيت"], ["die Küche", "الكوزينة"], ["das Bad", "الحمام"], ["das Wohnzimmer", "الصالون"],
    ["das Schlafzimmer", "بيت النعاس"], ["der Balkon", "البالكون"], ["der Tisch", "الطبلة"], ["der Stuhl", "الكرسي"], ["das Bett", "الناموسية"], ["der Schrank", "الماريو"],
    ["die Miete", "الكرا"], ["groß", "كبير"], ["klein", "صغير"], ["teuer", "غالي"], ["billig", "رخيص"], ["ruhig", "هادي"]
  ],
  g: [
    { t: "es gibt", s: "كاين", p: ["[es gibt] = «كاين». من بعدها ديما Akkusativ: [einen / eine / ein].", "النفي: [es gibt keinen / keine / kein]."],
      ex: [["Es gibt eine Küche.", "كاينة كوزينة."], ["Es gibt einen Balkon.", "كاين بالكون."], ["Es gibt keinen Garten.", "ما كاينش جردة."], ["Gibt es ein Bad?", "واش كاين حمام؟"]] },
    { t: "nicht · kein", s: "النفي", p: ["[kein] مع الاسم: [Ich habe kein Auto.]", "[nicht] مع الصفة، الفعل والبلاصة: [nicht teuer, nicht in Rabat]."],
      ex: [["Die Wohnung ist nicht teuer.", "الأبارتمون ماشي غالي."], ["Ich habe kein Auto.", "ما عنديش طوموبيل."], ["Ich wohne nicht in Rabat.", "ما ساكنش فالرباط."], ["Ich arbeite heute nicht.", "ما خدامش اليوم."]] },
    { t: "Adjektive", s: "الصفات", p: ["من بعد [sein] الصفة ما كتبدلش، مذكر ولا مؤنث بحال بحال.", "[sehr] = بزاف · [zu] = كثر من اللازم."],
      ex: [["Das Zimmer ist groß.", "البيت كبير."], ["Die Küche ist klein.", "الكوزينة صغيرة."], ["Die Miete ist sehr teuer.", "الكرا غالي بزاف."], ["Das ist zu teuer!", "هادشي غالي بزاف عليا!"]] }
  ],
  d: [
    ["Rachid", "Wie ist deine neue Wohnung?", "كي دايرة الدار الجديدة ديالك؟"],
    ["Zineb", "Sie ist klein, aber hell und ruhig.", "صغيرة، ولكن مضوّية وهادية."],
    ["Rachid", "Wie viele Zimmer hat sie?", "شحال فيها من بيت؟"],
    ["Zineb", "Zwei Zimmer, eine Küche und ein Bad.", "جوج بيوت، كوزينة وحمام."],
    ["Rachid", "Gibt es einen Balkon?", "واش كاين بالكون؟"],
    ["Zineb", "Nein, es gibt keinen Balkon.", "لا، ما كاينش بالكون."],
    ["Rachid", "Und die Miete? Ist sie teuer?", "والكرا؟ واش غالي؟"],
    ["Zineb", "Nein, sie ist nicht teuer. 400 Euro im Monat.", "لا، ماشي غالي. 400 أورو فالشهر."]
  ],
  q: [
    ["Es gibt ___ Balkon.", ["einen", "ein", "eine", "einer"]],
    ["Die Wohnung ist ___ teuer.", ["nicht", "kein", "keine", "nein"]],
    ["Ich habe ___ Auto.", ["kein", "nicht", "keinen", "nein"]],
    ["شنو معنى «die Küche»؟", ["الكوزينة", "الحمام", "الصالون", "البيت"]],
    ["عكس «groß»:", ["klein", "teuer", "hell", "billig"]],
    ["عكس «teuer»:", ["billig", "klein", "ruhig", "groß"]],
    ["In der Wohnung ___ es zwei Zimmer.", ["gibt", "gibst", "geben", "ist"]],
    ["«الكرا» بالألمانية:", ["die Miete", "das Zimmer", "die Wohnung", "der Schrank"]]
  ] },

{ n: 9, de: "Einkaufen und Kleidung", ar: "التقدية والحوايج",
  w: [
    ["der Supermarkt", "السوبيرمارشي"], ["das Geschäft", "الحانوت"], ["kaufen", "شرا"], ["bezahlen", "خلّص"], ["der Preis", "الثمن"], ["Was kostet das?", "بشحال هادا؟"],
    ["die Kleidung", "الحوايج"], ["die Hose", "السروال"], ["das Hemd", "القميجة"], ["die Jacke", "الجاكيطة"], ["die Schuhe", "الصباط"], ["das Kleid", "الكسوة"],
    ["die Größe", "القياس"], ["anprobieren", "قيّس"], ["die Kasse", "الكيسة"], ["bar / mit Karte", "كاش / بالكارط"], ["das Angebot", "العرض"]
  ],
  g: [
    { t: "Zahlen und Preise", s: "الأرقام والأثمنة", p: ["العشرات كتسالي ب [-zig] (غير 30: [dreißig]).", "الثمن: [9,99 €] = [neun Euro neunundneunzig]."],
      ex: [["vierzig", "40"], ["fünfzig", "50"], ["sechzig", "60"], ["achtzig", "80"], ["neunzig", "90"], ["Das kostet 25 Euro.", "هادا ب 25 أورو."]] },
    { t: "ihn · sie · es", s: "الضمائر فالمفعول به", p: ["باش ما نعاودوش الاسم كنبدلوه بضمير:", "[der → ihn] · [die → sie] · [das → es] · الجمع [sie]."],
      ex: [["Der Pullover? Ich finde ihn schön.", "التريكو؟ كيجيني زوين."], ["Die Jacke? Ich nehme sie.", "الجاكيطة؟ غادي ناخدها."], ["Das Hemd? Ich kaufe es.", "القميجة؟ غادي نشريها."], ["Die Schuhe? Ich probiere sie an.", "الصباط؟ غادي نقيّسو."]] },
    { t: "welch- · dies-", s: "أشمن؟ — هادا", p: ["النهاية كتبع الأداة: [der → -er] · [die → -e] · [das → -es]."],
      ex: [["Welcher Pullover? — Dieser.", "أشمن تريكو؟ — هادا."], ["Welche Jacke? — Diese.", "أشمن جاكيطة؟ — هادي."], ["Welches Hemd? — Dieses.", "أشمن قميجة؟ — هادي."]] }
  ],
  d: [
    ["Verkäuferin", "Guten Tag! Kann ich Ihnen helfen?", "نهارك مبروك! نقدر نعاونك؟"],
    ["Kunde", "Ja, ich suche eine Jacke.", "إيه، كنقلّب على جاكيطة."],
    ["Verkäuferin", "Welche Größe haben Sie?", "شنو هو القياس ديالك؟"],
    ["Kunde", "Größe M. Kann ich diese Jacke anprobieren?", "القياس M. نقدر نقيّس هاد الجاكيطة؟"],
    ["Verkäuferin", "Ja, natürlich. … Und? Passt sie?", "إيه، بطبيعة الحال. … وا؟ جاتك؟"],
    ["Kunde", "Ja, sie passt gut. Was kostet sie?", "إيه، جاتني مزيان. بشحال؟"],
    ["Verkäuferin", "49 Euro. Sie ist im Angebot.", "49 أورو. راها فالعرض."],
    ["Kunde", "Gut, ich nehme sie. Kann ich mit Karte bezahlen?", "واخا، غادي ناخدها. نقدر نخلّص بالكارط؟"],
    ["Verkäuferin", "Ja, gern. Die Kasse ist dort.", "إيه، مرحبا. الكيسة تمّا."]
  ],
  q: [
    ["Was ___ die Jacke?", ["kostet", "kosten", "kostest", "koste"]],
    ["Der Pullover? Ich finde ___ schön.", ["ihn", "er", "es", "sie"]],
    ["Das Hemd? Ich kaufe ___.", ["es", "ihn", "sie", "er"]],
    ["45 = ?", ["fünfundvierzig", "vierundfünfzig", "fünfvierzig", "vierzigfünf"]],
    ["شنو معنى «bezahlen»؟", ["خلّص", "شرا", "قيّس", "قلّب"]],
    ["___ Jacke möchten Sie? — Diese hier.", ["Welche", "Welcher", "Welches", "Welchen"]],
    ["«الصباط» بالألمانية:", ["die Schuhe", "die Hose", "das Hemd", "das Kleid"]],
    ["Ich suche ___ Hose.", ["eine", "einen", "ein", "einer"]]
  ] },

{ n: 10, de: "In der Stadt", ar: "فالمدينة والطريق",
  w: [
    ["der Bahnhof", "لاگار"], ["die Haltestelle", "المحطة"], ["der Bus", "الطوبيس"], ["der Zug", "التران"], ["die Straße", "الزنقة"], ["die Apotheke", "الفارماسيان"],
    ["das Krankenhaus", "السبيطار"], ["die Bank", "البانكة"], ["die Post", "البوسطة"], ["die Schule", "المدرسة"], ["links", "على ليسر"], ["rechts", "على ليمن"],
    ["geradeaus", "نيشان"], ["die Ampel", "الضو الحمر"], ["die Kreuzung", "الكروازمة"], ["in der Nähe", "قريب"], ["weit", "بعيد"], ["die Fahrkarte", "التيكي"]
  ],
  g: [
    { t: "Wo? + Dativ", s: "فين؟", p: ["مع [in, an, neben, bei] وسؤال «فين؟»: [der/das → dem] · [die → der].", "[in dem = im] · [an dem = am] · [bei dem = beim]."],
      ex: [["Ich bin im Supermarkt.", "أنا فالسوبيرمارشي."], ["Ich bin in der Schule.", "أنا فالمدرسة."], ["Die Bank ist neben der Post.", "البانكة حدا البوسطة."], ["Wir sind am Bahnhof.", "حنا فلاگار."]] },
    { t: "mit · zu · nach", s: "بباش؟ لفين؟", p: ["[mit] + وسيلة النقل · [zu] للبلايص والناس ([zum / zur]).", "[nach] للمدن والبلدان · [nach Hause] = للدار."],
      ex: [["mit dem Bus", "بالطوبيس"], ["mit der Straßenbahn", "بالترام"], ["zu Fuß", "على رجليا"], ["zum Bahnhof", "للاگار"], ["zur Apotheke", "للفارماسيان"], ["nach Berlin", "لبرلين"]] },
    { t: "Imperativ", s: "الأمر", p: ["مع [Sie]: الفعل فالأول + [Sie]. هكا كنوريو الطريق لشي واحد.", "مع [du]: [Geh! · Nimm! · Fahr!]"],
      ex: [["Gehen Sie geradeaus!", "سير نيشان!"], ["Nehmen Sie den Bus Nummer 5!", "شد الطوبيس نمرة 5!"], ["Fahren Sie bis zum Bahnhof!", "سير حتى للاگار!"], ["Geh nach links!", "دور على ليسر!"]] }
  ],
  d: [
    ["Tourist", "Entschuldigung, wo ist der Bahnhof?", "سمح ليا، فين كاينة لاگار؟"],
    ["Frau", "Gehen Sie geradeaus und dann an der Ampel links.", "سير نيشان ومن بعد فالضو الحمر دور على ليسر."],
    ["Tourist", "Ist es weit?", "واش بعيدة؟"],
    ["Frau", "Nein, nur zehn Minuten zu Fuß.", "لا، غير عشرة د الدقايق على رجليك."],
    ["Tourist", "Gibt es hier in der Nähe eine Apotheke?", "واش كاينة شي فارماسيان قريبة؟"],
    ["Frau", "Ja, die Apotheke ist neben der Bank, gleich rechts.", "إيه، الفارماسيان حدا البانكة، هنا على ليمن."],
    ["Tourist", "Vielen Dank!", "شكرا بزاف!"],
    ["Frau", "Gern geschehen!", "بلا جميل!"]
  ],
  q: [
    ["Ich fahre mit ___ Bus.", ["dem", "der", "den", "das"]],
    ["Ich gehe ___ Apotheke.", ["zur", "zum", "nach", "im"]],
    ["Ich gehe ___ Bahnhof.", ["zum", "zur", "nach", "in der"]],
    ["شنو معنى «geradeaus»؟", ["نيشان", "على ليمن", "على ليسر", "بعيد"]],
    ["Die Bank ist neben ___ Post.", ["der", "die", "dem", "den"]],
    ["Ich fahre ___ Berlin.", ["nach", "zu", "zum", "im"]],
    ["عكس «links»:", ["rechts", "geradeaus", "weit", "hier"]],
    ["___ Sie den Bus Nummer 5!", ["Nehmen", "Nimmst", "Nehme", "Nimmt"]]
  ] },

{ n: 11, de: "Gesundheit", ar: "الصحة وعند الطبيب",
  w: [
    ["der Kopf", "الراس"], ["der Bauch", "الكرش"], ["der Rücken", "الظهر"], ["der Hals", "الحلق"], ["der Zahn", "السنّة"], ["das Auge", "العين"],
    ["die Hand", "اليد"], ["das Bein", "الرجل"], ["krank", "مريض"], ["gesund", "صحيح"], ["das Fieber", "السخانة"], ["die Erkältung", "الرواح"],
    ["die Schmerzen", "الوجع"], ["der Termin", "الموعد"], ["das Medikament", "الدوا"], ["das Rezept", "ورقة الطبيب"], ["Gute Besserung!", "الله يشافيك!"]
  ],
  g: [
    { t: "Was tut weh?", s: "فين كيضرك؟", p: ["جوج طرق: [Mein Kopf tut weh.] ولا [Ich habe Kopfschmerzen.]", "مع الجمع: [tun weh] : [Meine Augen tun weh.]"],
      ex: [["Mein Bauch tut weh.", "كرشي كتضرني."], ["Ich habe Kopfschmerzen.", "راسي كيضرني."], ["Ich habe Zahnschmerzen.", "سنّتي كتضرني."], ["Meine Beine tun weh.", "رجليا كيضروني."]] },
    { t: "können · müssen", s: "قدر · خاص", p: ["الفعل Modal فالبلاصة الثانية، والفعل الثاني فالآخر بلا تصريف.", "[ich] و [er/sie] بحال بحال: [ich kann, er kann] · [ich muss, er muss]."],
      ex: [["Ich kann heute nicht arbeiten.", "ما نقدرش نخدم اليوم."], ["Kannst du mir helfen?", "تقدر تعاوني؟"], ["Ich muss zum Arzt gehen.", "خاصني نمشي عند الطبيب."], ["Sie müssen viel Wasser trinken.", "خاصك تشرب الما بزاف."]] },
    { t: "dürfen · sollen", s: "مسموح · قالو ليا", p: ["[dürfen] = مسموح · [nicht dürfen] = ممنوع.", "[sollen] = شي واحد آخر (الطبيب مثلا) قال ليك ديرها."],
      ex: [["Hier darf man nicht rauchen.", "هنا ممنوع الدخان."], ["Darf ich arbeiten?", "واش مسموح ليا نخدم؟"], ["Ich soll im Bett bleiben.", "قالو ليا نبقى فالفراش."], ["Du sollst mehr schlafen.", "خاصك تنعس كثر."]] }
  ],
  d: [
    ["Arzt", "Guten Tag! Was fehlt Ihnen?", "نهارك مبروك! شنو عندك؟"],
    ["Patient", "Ich habe Halsschmerzen und Fieber.", "حلقي كيضرني وفيا السخانة."],
    ["Arzt", "Seit wann?", "من إمتى؟"],
    ["Patient", "Seit zwei Tagen. Mein Kopf tut auch weh.", "هادي يوماين. حتى راسي كيضرني."],
    ["Arzt", "Sie haben eine Erkältung. Sie müssen viel Tee trinken und im Bett bleiben.", "فيك الرواح. خاصك تشرب أتاي بزاف وتبقى فالفراش."],
    ["Patient", "Darf ich arbeiten?", "واش نقدر نخدم؟"],
    ["Arzt", "Nein, Sie dürfen drei Tage nicht arbeiten. Hier ist das Rezept.", "لا، ممنوع عليك تخدم ثلاثة أيام. هاهي الورقة ديال الدوا."],
    ["Patient", "Danke, Herr Doktor.", "شكرا آ الدكتور."],
    ["Arzt", "Gute Besserung!", "الله يشافيك!"]
  ],
  q: [
    ["Ich ___ heute nicht arbeiten. Ich bin krank.", ["kann", "kannst", "können", "könnt"]],
    ["Sie ___ viel Wasser trinken, Herr Alami.", ["müssen", "muss", "musst", "müsst"]],
    ["Mein Kopf ___ weh.", ["tut", "tun", "tust", "tue"]],
    ["Meine Augen ___ weh.", ["tun", "tut", "tust", "tue"]],
    ["شنو معنى «das Fieber»؟", ["السخانة", "الرواح", "الدوا", "الموعد"]],
    ["Ich muss zum Arzt ___.", ["gehen", "gehe", "geht", "gegangen"]],
    ["Hier ___ man nicht rauchen.", ["darf", "dürfen", "darfst", "dürft"]],
    ["شنو كنقولو للمريض؟", ["Gute Besserung!", "Guten Appetit!", "Gute Reise!", "Viel Spaß!"]]
  ] },

{ n: 12, de: "Was hast du gemacht?", ar: "الماضي — شنو درتي؟",
  w: [
    ["gestern", "البارح"], ["letzte Woche", "السيمانة اللي فاتت"], ["letztes Jahr", "العام اللي فات"], ["schon", "ديجا"], ["noch nicht", "مازال"],
    ["machen → gemacht", "دار"], ["lernen → gelernt", "تعلّم"], ["arbeiten → gearbeitet", "خدم"], ["kaufen → gekauft", "شرا"],
    ["essen → gegessen", "كلا"], ["trinken → getrunken", "شرب"], ["sehen → gesehen", "شاف"], ["schreiben → geschrieben", "كتب"],
    ["gehen → gegangen", "مشى"], ["fahren → gefahren", "سافر / ساق"], ["kommen → gekommen", "جا"], ["bleiben → geblieben", "بقى"]
  ],
  g: [
    { t: "Das Perfekt", s: "الماضي", p: ["باش نهضرو على الماضي: [haben] (البلاصة الثانية) + Partizip II (فآخر الجملة).", "الأفعال العادية: [ge + … + t] : [machen → gemacht]."],
      ex: [["Ich habe Deutsch gelernt.", "تعلمت الألمانية."], ["Was hast du gemacht?", "شنو درتي؟"], ["Er hat ein Auto gekauft.", "شرا طوموبيل."], ["Wir haben viel gearbeitet.", "خدمنا بزاف."]] },
    { t: "Unregelmäßige Verben", s: "الأفعال الشاذة", p: ["بعض الأفعال كتسالي ب [-en] وكيتبدل فيها الحرف. خاصنا نحفظوها:"],
      ex: [["essen → gegessen", "كلا"], ["trinken → getrunken", "شرب"], ["sehen → gesehen", "شاف"], ["schreiben → geschrieben", "كتب"], ["sprechen → gesprochen", "هضر"], ["nehmen → genommen", "خدا"]] },
    { t: "Perfekt mit sein", s: "الماضي مع sein", p: ["أفعال الحركة من بلاصة لبلاصة، ومعاهم [bleiben]، كيخدمو مع [sein] ماشي [haben]."],
      ex: [["Ich bin nach Rabat gefahren.", "مشيت للرباط."], ["Er ist ins Kino gegangen.", "مشى للسينما."], ["Sie ist gestern gekommen.", "جات البارح."], ["Wir sind zu Hause geblieben.", "بقينا فالدار."]] },
    { t: "war · hatte", s: "كان · كان عندو", p: ["مع [sein] و [haben] كنستعملو شكل قصير فالماضي:"],
      ex: [["ich war · du warst", "كنت"], ["er war · wir waren", "كان · كنا"], ["ich hatte · du hattest", "كان عندي · عندك"], ["er hatte · wir hatten", "كان عندو · عندنا"], ["Gestern war ich krank.", "البارح كنت مريض."], ["Ich hatte Fieber.", "كانت فيا السخانة."]] }
  ],
  d: [
    ["Yassir", "Was hast du am Wochenende gemacht?", "شنو درتي فالويكاند؟"],
    ["Meryem", "Am Samstag habe ich Deutsch gelernt und eingekauft.", "نهار السبت راجعت الألمانية وتقضّيت."],
    ["Yassir", "Und am Sonntag?", "ونهار الأحد؟"],
    ["Meryem", "Am Sonntag bin ich nach Rabat gefahren. Ich habe meine Familie besucht.", "نهار الأحد مشيت للرباط. زرت العائلة ديالي."],
    ["Yassir", "Schön! Wie war das Wetter?", "زوين! كي كان الجو؟"],
    ["Meryem", "Das Wetter war super. Wir haben im Garten gegessen. Und du?", "الجو كان زوين بزاف. كلينا فالجردة. ونتا؟"],
    ["Yassir", "Ich war krank. Ich bin zu Hause geblieben.", "أنا كنت مريض. بقيت فالدار."]
  ],
  q: [
    ["Ich ___ Deutsch gelernt.", ["habe", "bin", "hat", "ist"]],
    ["Ich ___ nach Rabat gefahren.", ["bin", "habe", "hat", "war"]],
    ["Partizip II: machen →", ["gemacht", "gemachen", "gemachtet", "macht"]],
    ["Partizip II: essen →", ["gegessen", "geesst", "gegesst", "geessen"]],
    ["Gestern ___ ich krank.", ["war", "bin", "habe", "hatte"]],
    ["Er ___ zu Hause geblieben.", ["ist", "hat", "bin", "habe"]],
    ["Wir ___ einen Film gesehen.", ["haben", "sind", "hat", "seid"]],
    ["شنو معنى «gestern»؟", ["البارح", "غدا", "اليوم", "دابا"]]
  ] }
];
