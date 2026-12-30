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
