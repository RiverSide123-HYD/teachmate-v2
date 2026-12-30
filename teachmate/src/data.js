export const CLASSES = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10']
export const TEACHERS = [
  { name: 'Priya', subjects: ['English'], classes: CLASSES.slice(0, 4) },
  { name: 'Ramesh', subjects: ['Mathematics'], classes: CLASSES.slice(2) },
  { name: 'Anita', subjects: ['Science'], classes: CLASSES.slice(0, 3) },
  { name: 'Lakshmi', subjects: ['Telugu'], classes: CLASSES },
  { name: 'Suresh', subjects: ['Hindi'], classes: CLASSES },
  { name: 'Demo admin', subjects: ['English', 'Mathematics', 'Science', 'Telugu', 'Hindi'], classes: CLASSES }
]
export const SECTIONS = { 1: 'Objective', 2: 'Short answer', 5: 'Long answer' }
export const PATTERNS = { 10: { 1: 3, 2: 1, 5: 1 }, 25: { 1: 5, 2: 5, 5: 2 } }
// Each line: E (easy) or H (hard) | question | answer
const raw = {
  English: ['Demo lesson: The Lost Notebook', 'Ravi found a blue notebook full of bird drawings under a bench. He wanted to keep it, but a bus number on the last page led him to its owner, Sana, a new student. He returned it, and they became friends.',
    `E|Where did Ravi find the notebook?|Under a bench
E|What was drawn in the notebook?|Birds
E|Who owned the notebook?|Sana
E|He is ___ honest boy. (a / an)|an
H|She has been ill ___ Monday. (since / for)|since
H|Neither of the boys ___ ready. (is / are)|is
H|She ___ (finish) her work before he arrived.|had finished`,
    `E|Why did Ravi want to keep the notebook?|He loved drawing.
E|Which clue was on the last page?|A bus number
E|Who was Sana?|A new student
H|Change into passive voice: Ravi wrote a letter.|A letter was written by Ravi.
H|Change into reported speech: Anu said, "I am tired."|Anu said that she was tired.
H|What does the bus number show about Ravi's thinking?|He looked for clues to find the owner.`,
    `E|Write about an honest act you remember.|Content 2, organisation 1, language 2
H|How did one notebook lead to a friendship?|Found, traced, returned, shared interest
H|Was Ravi's choice difficult? Give reasons.|He wanted it, yet returned it; supported reasons`],
  Mathematics: ['Demo lesson: Numbers and Shapes', 'Perimeter is the distance around a shape. Area is the space inside it. For a rectangle, perimeter = 2 × (length + breadth) and area = length × breadth.',
    `E|What is 15 × 6?|90
E|What is 144 ÷ 12?|12
E|How many sides does a hexagon have?|6
E|What is 25% of 80?|20
H|What is (-7) + 12?|5
H|What is the square root of 196?|14
H|Solve: 3x = 27.|x = 9`,
    `E|Find the perimeter of a square of side 8 cm.|32 cm
E|Find the area of a rectangle 9 cm by 4 cm.|36 sq cm
E|Add 3/8 and 1/8.|1/2
H|Solve: 2x + 5 = 19.|x = 7
H|Find the average of 12, 18, 24.|18
H|A pen costs ₹12. Find the cost of 15 pens.|₹180`,
    `E|A field is 20 m by 15 m. Find its area and perimeter.|300 sq m and 70 m
H|A ₹500 bag has a 20% discount. Find the discount and price paid.|₹100 and ₹400
H|The sum of three consecutive numbers is 72. Find them.|23, 24, 25`],
  Science: ['Demo lesson: Living Things and Matter', 'Plants make food by photosynthesis using sunlight, water and carbon dioxide, and give out oxygen. Matter exists as solid, liquid and gas.',
    `E|Which gas do plants give out in photosynthesis?|Oxygen
E|Name the green pigment in leaves.|Chlorophyll
E|At what temperature does pure water boil at sea level?|100 °C
E|Which organ pumps blood?|Heart
H|What is the SI unit of force?|Newton
H|What is the change from liquid to gas called?|Evaporation
H|Which part of the cell contains genetic material?|Nucleus`,
    `E|Name the three states of matter.|Solid, liquid, gas
E|What do plants need for photosynthesis?|Sunlight, water, carbon dioxide
E|Why do we need to breathe?|To take in oxygen for releasing energy
H|Why does a solid keep its shape?|Its particles are closely held.
H|Give two effects of force.|Changes motion; changes shape
H|Differentiate between evaporation and boiling.|Surface at any temperature; throughout at boiling point`,
    `E|Explain photosynthesis.|Inputs, chlorophyll, food and oxygen
H|Compare solids, liquids and gases.|Shape, volume, particle spacing
H|Explain why friction is both useful and harmful, with examples.|Grip and walking; wear and heat`],
  Telugu: ['నమూనా పాఠం: తెలుగు భాష', 'తెలుగు భాషలో అచ్చులు, హల్లులు ఉంటాయి. పదాలకు అర్థాలు, వ్యతిరేక పదాలు నేర్చుకుందాం.',
    `E|'సూర్యుడు' కు ఒక పర్యాయపదం రాయండి.|రవి
E|'పగలు' కు వ్యతిరేక పదం రాయండి.|రాత్రి
E|'పెద్ద' కు వ్యతిరేక పదం రాయండి.|చిన్న
E|'చెట్టు' బహువచనం రాయండి.|చెట్లు
H|'జలం' అంటే ఏమిటి?|నీరు
H|'పుస్తకం' బహువచనం రాయండి.|పుస్తకాలు
H|'లాభం' కు వ్యతిరేక పదం రాయండి.|నష్టం`,
    `E|మీ పాఠశాల పేరు రాసి ఒక వాక్యం చెప్పండి.|సొంత సమాధానం
E|'అమ్మ' పదంతో ఒక వాక్యం రాయండి.|సొంత వాక్యం
E|రెండు పండ్ల పేర్లు రాయండి.|మామిడి, అరటి
H|చెట్ల వల్ల రెండు ఉపయోగాలు రాయండి.|నీడ, పండ్లు
H|నీటిని ఎందుకు పొదుపు చేయాలి?|నీరు పరిమితం
H|'స్నేహం' గురించి రెండు వాక్యాలు రాయండి.|సొంత సమాధానం`,
    `E|'నా పాఠశాల' గురించి ఐదు వాక్యాలు రాయండి.|విషయం 3, భాష 2
H|పర్యావరణ పరిరక్షణ గురించి వ్యాసం రాయండి.|విషయం 3, భాష 2
H|సెలవు కోరుతూ ప్రధానోపాధ్యాయునికి లేఖ రాయండి.|పద్ధతి 2, విషయం 2, భాష 1`],
  Hindi: ['नमूना पाठ: हिंदी भाषा', 'इस पाठ में हम शब्दों के अर्थ, विलोम शब्द और वचन सीखेंगे।',
    `E|'दिन' का विलोम शब्द लिखिए।|रात
E|'बड़ा' का विलोम शब्द लिखिए।|छोटा
E|'किताब' का बहुवचन लिखिए।|किताबें
E|'जल' का अर्थ लिखिए।|पानी
H|'सूरज' का पर्यायवाची लिखिए।|सूर्य
H|'लड़का' का स्त्रीलिंग लिखिए।|लड़की
H|'लाभ' का विलोम शब्द लिखिए।|हानि`,
    `E|दो फलों के नाम लिखिए।|आम, केला
E|'माँ' शब्द से एक वाक्य बनाइए।|अपना वाक्य
E|दो रंगों के नाम लिखिए।|लाल, हरा
H|पेड़ों के दो लाभ लिखिए।|छाया, फल
H|पानी क्यों बचाना चाहिए?|पानी सीमित है
H|'मित्रता' पर दो वाक्य लिखिए।|अपना उत्तर`,
    `E|'मेरा विद्यालय' पर पाँच वाक्य लिखिए।|विषय 3, भाषा 2
H|पर्यावरण पर एक निबंध लिखिए।|विषय 3, भाषा 2
H|छुट्टी के लिए प्रधानाचार्य को पत्र लिखिए।|प्रारूप 2, विषय 2, भाषा 1`]
}
export const DEMO = Object.fromEntries(Object.entries(raw).map(([sub, [lesson, notes, ...groups]]) => [sub, {
  lesson, notes,
  questions: groups.flatMap((g, k) => g.split('\n').map((line, i) => {
    const [d, q, a] = line.split('|')
    return { id: `${sub}-${k}-${i}`, marks: [1, 2, 5][k], level: d === 'E' ? 'Easy' : 'Hard', q, a }
  }))
}]))

const EXTRA_LESSONS = {
  English: [
    { title: "Grammar in Everyday Writing", notes: "This lesson explores nouns, verbs, adjectives and sentence structure. Clear grammar helps readers understand ideas.", questions: [{"id": "English-extra-2-0", "marks": 1, "level": "Easy", "q": "Identify the verb: The children play outside.", "a": "play"}, {"id": "English-extra-2-1", "marks": 1, "level": "Easy", "q": "Choose the adjective: The bright sun rose.", "a": "bright"}, {"id": "English-extra-2-2", "marks": 1, "level": "Easy", "q": "What is a noun?", "a": "A naming word"}, {"id": "English-extra-2-3", "marks": 1, "level": "Hard", "q": "Change to past tense: She walks to school.", "a": "She walked to school."}, {"id": "English-extra-2-4", "marks": 2, "level": "Easy", "q": "Write one sentence using an adjective.", "a": "Answers will vary"}, {"id": "English-extra-2-5", "marks": 2, "level": "Easy", "q": "Identify the noun and verb: Birds sing.", "a": "Birds; sing"}, {"id": "English-extra-2-6", "marks": 2, "level": "Hard", "q": "Correct the sentence: he go to school.", "a": "He goes to school."}, {"id": "English-extra-2-7", "marks": 5, "level": "Easy", "q": "Write five sentences about your favourite place.", "a": "Content and grammar"}, {"id": "English-extra-2-8", "marks": 5, "level": "Hard", "q": "Explain why punctuation is important in writing.", "a": "It clarifies meaning and sentence structure."}] },
    { title: "A Visit to the Natural World", notes: "A descriptive passage uses sensory details to help readers imagine a place. Observe carefully and organise details in paragraphs.", questions: [{"id": "English-extra-3-0", "marks": 1, "level": "Easy", "q": "What is a descriptive paragraph?", "a": "A paragraph that describes a person, place or thing"}, {"id": "English-extra-3-1", "marks": 1, "level": "Easy", "q": "Name one sense used in description.", "a": "Sight/hearing/smell/taste/touch"}, {"id": "English-extra-3-2", "marks": 1, "level": "Hard", "q": "Why are sensory details useful?", "a": "They help readers imagine the scene."}, {"id": "English-extra-3-3", "marks": 2, "level": "Easy", "q": "Write two words to describe a forest.", "a": "Green, peaceful (examples)"}, {"id": "English-extra-3-4", "marks": 2, "level": "Easy", "q": "Which punctuation ends a question?", "a": "Question mark"}, {"id": "English-extra-3-5", "marks": 2, "level": "Hard", "q": "Write a sentence describing rain.", "a": "Answers will vary"}, {"id": "English-extra-3-6", "marks": 5, "level": "Easy", "q": "Describe a garden in five sentences.", "a": "Relevant sensory details"}, {"id": "English-extra-3-7", "marks": 5, "level": "Hard", "q": "Explain how observation improves descriptive writing.", "a": "It provides accurate and vivid details."}] },
  ],
  Mathematics: [
    { title: "Fractions and Decimals", notes: "A fraction represents part of a whole. Decimals use place value and can represent the same quantities as fractions.", questions: [{"id": "Mathematics-extra-6-0", "marks": 1, "level": "Easy", "q": "What is 1/2 + 1/4?", "a": "3/4"}, {"id": "Mathematics-extra-6-1", "marks": 1, "level": "Easy", "q": "Write 0.5 as a fraction.", "a": "1/2"}, {"id": "Mathematics-extra-6-2", "marks": 1, "level": "Easy", "q": "Which is greater: 0.7 or 0.5?", "a": "0.7"}, {"id": "Mathematics-extra-6-3", "marks": 1, "level": "Hard", "q": "Convert 3/4 into a decimal.", "a": "0.75"}, {"id": "Mathematics-extra-6-4", "marks": 2, "level": "Easy", "q": "Simplify 6/8.", "a": "3/4"}, {"id": "Mathematics-extra-6-5", "marks": 2, "level": "Easy", "q": "Add 0.25 and 0.5.", "a": "0.75"}, {"id": "Mathematics-extra-6-6", "marks": 2, "level": "Hard", "q": "Find 2/3 of 18.", "a": "12"}, {"id": "Mathematics-extra-6-7", "marks": 5, "level": "Easy", "q": "A pizza is cut into 8 equal pieces. If 3 are eaten, what fraction remains?", "a": "5/8"}, {"id": "Mathematics-extra-6-8", "marks": 5, "level": "Hard", "q": "Explain how fractions and decimals represent the same value, with an example.", "a": "Example: 1/2 = 0.5"}] },
    { title: "Basic Algebra", notes: "Algebra uses letters to represent unknown numbers. Expressions and equations help describe number relationships.", questions: [{"id": "Mathematics-extra-7-0", "marks": 1, "level": "Easy", "q": "In x + 4 = 9, what is x?", "a": "5"}, {"id": "Mathematics-extra-7-1", "marks": 1, "level": "Easy", "q": "Simplify 2a + 3a.", "a": "5a"}, {"id": "Mathematics-extra-7-2", "marks": 1, "level": "Easy", "q": "What is the coefficient of 7y?", "a": "7"}, {"id": "Mathematics-extra-7-3", "marks": 1, "level": "Hard", "q": "Solve 4x = 32.", "a": "x = 8"}, {"id": "Mathematics-extra-7-4", "marks": 2, "level": "Easy", "q": "Evaluate 3n when n = 5.", "a": "15"}, {"id": "Mathematics-extra-7-5", "marks": 2, "level": "Easy", "q": "Write an expression for 6 more than p.", "a": "p + 6"}, {"id": "Mathematics-extra-7-6", "marks": 2, "level": "Hard", "q": "Solve 2x - 3 = 11.", "a": "x = 7"}, {"id": "Mathematics-extra-7-7", "marks": 5, "level": "Easy", "q": "Form an equation for: a number increased by 8 is 20. Solve it.", "a": "x + 8 = 20; x = 12"}, {"id": "Mathematics-extra-7-8", "marks": 5, "level": "Hard", "q": "Explain the difference between an expression and an equation.", "a": "An equation has an equals sign; an expression does not."}] },
  ],
  Science: [
    { title: "Plants and Their Functions", notes: "Plants have roots, stems, leaves and flowers. Each part performs a function that helps the plant survive and reproduce.", questions: [{"id": "Science-extra-10-0", "marks": 1, "level": "Easy", "q": "Which part absorbs water from soil?", "a": "Roots"}, {"id": "Science-extra-10-1", "marks": 1, "level": "Easy", "q": "Which part makes food?", "a": "Leaves"}, {"id": "Science-extra-10-2", "marks": 1, "level": "Easy", "q": "Which part supports the plant?", "a": "Stem"}, {"id": "Science-extra-10-3", "marks": 1, "level": "Hard", "q": "What is the role of a flower?", "a": "Reproduction"}, {"id": "Science-extra-10-4", "marks": 2, "level": "Easy", "q": "Name two functions of roots.", "a": "Absorb water; anchor plant"}, {"id": "Science-extra-10-5", "marks": 2, "level": "Easy", "q": "Why are leaves usually green?", "a": "They contain chlorophyll"}, {"id": "Science-extra-10-6", "marks": 2, "level": "Hard", "q": "How does the stem help a plant?", "a": "Supports it and transports water and food"}, {"id": "Science-extra-10-7", "marks": 5, "level": "Easy", "q": "Describe the functions of three plant parts.", "a": "Roots, stem and leaves functions"}, {"id": "Science-extra-10-8", "marks": 5, "level": "Hard", "q": "Explain how roots, stems and leaves work together.", "a": "They absorb, transport and make food."}] },
    { title: "Force and Motion", notes: "A force is a push or pull. Forces can change an object's speed, direction or shape. Motion describes a change in position.", questions: [{"id": "Science-extra-11-0", "marks": 1, "level": "Easy", "q": "What is a force?", "a": "A push or pull"}, {"id": "Science-extra-11-1", "marks": 1, "level": "Easy", "q": "Name the force that pulls objects towards Earth.", "a": "Gravity"}, {"id": "Science-extra-11-2", "marks": 1, "level": "Easy", "q": "What is the SI unit of force?", "a": "Newton"}, {"id": "Science-extra-11-3", "marks": 1, "level": "Hard", "q": "What can a force change?", "a": "Speed, direction or shape"}, {"id": "Science-extra-11-4", "marks": 2, "level": "Easy", "q": "Give one example of a push.", "a": "Pushing a door"}, {"id": "Science-extra-11-5", "marks": 2, "level": "Easy", "q": "What is friction?", "a": "A force that opposes motion between surfaces"}, {"id": "Science-extra-11-6", "marks": 2, "level": "Hard", "q": "Why does a rolling ball eventually stop?", "a": "Friction and other resistive forces"}, {"id": "Science-extra-11-7", "marks": 5, "level": "Easy", "q": "Explain two effects of force with examples.", "a": "Change motion and shape"}, {"id": "Science-extra-11-8", "marks": 5, "level": "Hard", "q": "Describe how friction can be useful and harmful.", "a": "Grip/useful; wear and heat/harmful"}] },
  ],
  Telugu: [
    { title: "పర్యాయపదాలు మరియు వ్యతిరేక పదాలు", notes: "పదజాలాన్ని మెరుగుపరచడానికి పర్యాయపదాలు, వ్యతిరేక పదాలు ఉపయోగపడతాయి.", questions: [{"id": "Telugu-extra-14-0", "marks": 1, "level": "Easy", "q": "'ఆకాశం' కు ఒక పర్యాయపదం రాయండి.", "a": "నింగి"}, {"id": "Telugu-extra-14-1", "marks": 1, "level": "Easy", "q": "'మంచి' కు వ్యతిరేక పదం రాయండి.", "a": "చెడు"}, {"id": "Telugu-extra-14-2", "marks": 1, "level": "Easy", "q": "'వెలుగు' కు వ్యతిరేక పదం రాయండి.", "a": "చీకటి"}, {"id": "Telugu-extra-14-3", "marks": 1, "level": "Hard", "q": "'భూమి' కు ఒక పర్యాయపదం రాయండి.", "a": "నేల"}, {"id": "Telugu-extra-14-4", "marks": 2, "level": "Easy", "q": "'ధైర్యం' కు వ్యతిరేక పదం రాయండి.", "a": "భయం"}, {"id": "Telugu-extra-14-5", "marks": 2, "level": "Easy", "q": "'సంతోషం' కు పర్యాయపదం రాయండి.", "a": "ఆనందం"}, {"id": "Telugu-extra-14-6", "marks": 2, "level": "Hard", "q": "రెండు పర్యాయపదాల జంటలు రాయండి.", "a": "ఉదాహరణలు"}, {"id": "Telugu-extra-14-7", "marks": 5, "level": "Easy", "q": "ఐదు వ్యతిరేక పదాల జంటలు రాయండి.", "a": "సరైన జంటలు"}, {"id": "Telugu-extra-14-8", "marks": 5, "level": "Hard", "q": "పర్యాయపదాలు భాషను ఎలా మెరుగుపరుస్తాయి?", "a": "పద వైవిధ్యాన్ని పెంచుతాయి"}] },
    { title: "మన పర్యావరణం", notes: "పర్యావరణంలో గాలి, నీరు, నేల, మొక్కలు, జంతువులు ఉంటాయి. వాటిని సంరక్షించడం మన బాధ్యత.", questions: [{"id": "Telugu-extra-15-0", "marks": 1, "level": "Easy", "q": "మొక్కలు మనకు విడుదల చేసే వాయువు ఏది?", "a": "ఆక్సిజన్"}, {"id": "Telugu-extra-15-1", "marks": 1, "level": "Easy", "q": "నీటిని ఆదా చేయడం ఎందుకు అవసరం?", "a": "నీరు జీవానికి అవసరం"}, {"id": "Telugu-extra-15-2", "marks": 1, "level": "Easy", "q": "రెండు చెట్ల పేర్లు రాయండి.", "a": "ఉదాహరణకు వేప, మామిడి"}, {"id": "Telugu-extra-15-3", "marks": 1, "level": "Hard", "q": "పర్యావరణ కాలుష్యం అంటే ఏమిటి?", "a": "పర్యావరణంలో హానికర పదార్థాల చేరిక"}, {"id": "Telugu-extra-15-4", "marks": 2, "level": "Easy", "q": "పర్యావరణాన్ని శుభ్రంగా ఉంచే రెండు మార్గాలు రాయండి.", "a": "చెత్తను వేరు చేయడం, మొక్కలు నాటడం"}, {"id": "Telugu-extra-15-5", "marks": 2, "level": "Easy", "q": "నీటి రెండు ఉపయోగాలు రాయండి.", "a": "తాగడం, సాగు"}, {"id": "Telugu-extra-15-6", "marks": 2, "level": "Hard", "q": "చెట్లను ఎందుకు నాటాలి?", "a": "గాలి, నీడ, జీవవైవిధ్యం కోసం"}, {"id": "Telugu-extra-15-7", "marks": 5, "level": "Easy", "q": "పర్యావరణ పరిరక్షణపై ఐదు వాక్యాలు రాయండి.", "a": "సంబంధిత అంశాలు"}, {"id": "Telugu-extra-15-8", "marks": 5, "level": "Hard", "q": "కాలుష్యాన్ని తగ్గించడానికి విద్యార్థులు చేయగల పనులు వివరించండి.", "a": "సరైన చర్యలు"}] },
  ],
  Hindi: [
    { title: "संज्ञा और सर्वनाम", notes: "संज्ञा किसी व्यक्ति, स्थान, वस्तु या भाव का नाम है। सर्वनाम संज्ञा के स्थान पर प्रयोग होता है।", questions: [{"id": "Hindi-extra-18-0", "marks": 1, "level": "Easy", "q": "संज्ञा किसे कहते हैं?", "a": "किसी नाम को संज्ञा कहते हैं।"}, {"id": "Hindi-extra-18-1", "marks": 1, "level": "Easy", "q": "'राम' कौन-सा शब्द है?", "a": "संज्ञा"}, {"id": "Hindi-extra-18-2", "marks": 1, "level": "Easy", "q": "'वह' कौन-सा शब्द है?", "a": "सर्वनाम"}, {"id": "Hindi-extra-18-3", "marks": 1, "level": "Hard", "q": "दो सर्वनाम शब्द लिखिए।", "a": "मैं, तुम"}, {"id": "Hindi-extra-18-4", "marks": 2, "level": "Easy", "q": "दो व्यक्तिवाचक संज्ञाएँ लिखिए।", "a": "उदाहरण: सीता, दिल्ली"}, {"id": "Hindi-extra-18-5", "marks": 2, "level": "Easy", "q": "वाक्य में सर्वनाम पहचानिए: वह खेलता है।", "a": "वह"}, {"id": "Hindi-extra-18-6", "marks": 2, "level": "Hard", "q": "संज्ञा और सर्वनाम में अंतर लिखिए।", "a": "सर्वनाम संज्ञा के स्थान पर आता है।"}, {"id": "Hindi-extra-18-7", "marks": 5, "level": "Easy", "q": "संज्ञा और सर्वनाम के दो-दो उदाहरण लिखिए।", "a": "उचित उदाहरण"}, {"id": "Hindi-extra-18-8", "marks": 5, "level": "Hard", "q": "सर्वनाम का प्रयोग भाषा को कैसे सरल बनाता है?", "a": "बार-बार संज्ञा दोहराने से बचाता है।"}] },
    { title: "प्रकृति और पर्यावरण", notes: "प्रकृति में पेड़-पौधे, जल, वायु और जीव-जंतु शामिल हैं। पर्यावरण की रक्षा करना सबकी जिम्मेदारी है।", questions: [{"id": "Hindi-extra-19-0", "marks": 1, "level": "Easy", "q": "पेड़ हमें कौन-सी गैस देते हैं?", "a": "ऑक्सीजन"}, {"id": "Hindi-extra-19-1", "marks": 1, "level": "Easy", "q": "जल का एक उपयोग लिखिए।", "a": "पीने के लिए"}, {"id": "Hindi-extra-19-2", "marks": 1, "level": "Easy", "q": "दो फलों के नाम लिखिए।", "a": "आम, केला"}, {"id": "Hindi-extra-19-3", "marks": 1, "level": "Hard", "q": "प्रदूषण किसे कहते हैं?", "a": "पर्यावरण में हानिकारक पदार्थों का मिलना"}, {"id": "Hindi-extra-19-4", "marks": 2, "level": "Easy", "q": "पेड़ों के दो लाभ लिखिए।", "a": "छाया और फल"}, {"id": "Hindi-extra-19-5", "marks": 2, "level": "Easy", "q": "पानी बचाना क्यों जरूरी है?", "a": "जल सीमित और आवश्यक है"}, {"id": "Hindi-extra-19-6", "marks": 2, "level": "Hard", "q": "पर्यावरण स्वच्छ रखने के दो उपाय लिखिए।", "a": "कचरा सही जगह डालना, पेड़ लगाना"}, {"id": "Hindi-extra-19-7", "marks": 5, "level": "Easy", "q": "पर्यावरण पर पाँच वाक्य लिखिए।", "a": "संबंधित वाक्य"}, {"id": "Hindi-extra-19-8", "marks": 5, "level": "Hard", "q": "विद्यार्थी प्रकृति की रक्षा कैसे कर सकते हैं?", "a": "पानी बचाना, पेड़ लगाना, स्वच्छता"}] },
  ],
}

export const LESSONS = Object.fromEntries(Object.entries(DEMO).map(([subject, first]) => [
  subject,
  [
    { title: first.lesson, notes: first.notes, questions: first.questions },
    ...EXTRA_LESSONS[subject]
  ].map(lesson => {
    const questions = [...lesson.questions]
    const targets = { 1: 5, 2: 5, 5: 2 }
    Object.entries(targets).forEach(([marks, count]) => {
      const pool = questions.filter(q => q.marks === Number(marks))
      while (pool.length < count) {
        const n = pool.length + 1
        const q = Number(marks) === 1
          ? `State one key fact about ${lesson.title}.`
          : Number(marks) === 2
            ? `Write two points about ${lesson.title}.`
            : `Explain the main ideas in ${lesson.title}.`
        const a = lesson.notes
        const item = { id: `${subject}-${lesson.title}-${marks}-extra-${n}`, marks: Number(marks), level: 'Easy', q: q + (n > 1 ? ` (Point ${n})` : ''), a }
        questions.push(item); pool.push(item)
      }
    })
    return { ...lesson, questions }
  })
]))
