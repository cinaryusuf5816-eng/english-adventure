// Week 3 (Wh- questions, moving words, body and sport): fill-in activities of many kinds. A gap is [answer|cue].
export const FILLS = {
  clues: [
    ['“___ is my racket?” “Under your bed.”', 'Where', ['When', 'Who'], 'The answer is a place.'],
    ['“___ is that girl?” “She’s my cousin, Zoe.”', 'Who', ['Whose', 'Where'], 'The answer is a person.'],
    ['“___ are you laughing?” “Because Leo’s hat is on the cat!”', 'Why', ['What', 'When'], 'Look at the first word of the answer.'],
    ['“___ does the match start?” “At half past four.”', 'When', ['Where', 'Why'], 'The answer is a time.'],
    ['“___ do you go to training?” “By bike.”', 'How', ['Who', 'When'], 'The answer tells you the way: by bike.'],
    ['“___ players are there in a football team?” “Eleven.”', 'How many', ['How much', 'How old'], 'The answer is a number, and we can count players.'],
    ['“___ are they doing?” “They’re stretching.”', 'What', ['Where', 'Who'], 'The answer is an action.'],
    ['The river is deep, so we walk ___ the bridge.', 'across', ['under', 'into'], 'We want to be on the other side, and dry!'],
    ['The dog can’t open the gate, so it jumps ___ it.', 'over', ['up', 'into'], 'The gate is closed. The dog goes higher than the gate.'],
    ['It’s dark in the tunnel. The train goes ___ it with its lights on.', 'through', ['over', 'around'], 'In at one end, out at the other end.'],
    ['“___ does Ana do yoga?” “In the park.”', 'Where', ['When', 'Why'], 'The answer is a place.'],
    ['“Where ___ your brother play basketball?” “At the sports hall.”', 'does', ['do', 'is'], 'your brother = he. There is a verb: play.'],
    ['“What ___ the runners drinking?” “Water.”', 'are', ['do', 'is'], 'the runners = they. There is a verb with -ing.'],
    ['My house is number 5, and the school is number 9. I walk ___ number 7 every day.', 'past', ['into', 'under'], 'I don’t stop at number 7.'],
    ['“___ is your brother?” “He’s sixteen.”', 'How old', ['How many', 'How tall'], 'The answer is an age.'],
    ['“___ bag is this?” “It’s Sam’s.”', 'Whose', ['Who', 'What'], 'The answer says that it is Sam’s.'],
    ['The elevator is broken, so we run ___ the stairs to the fifth floor.', 'up', ['down', 'across'], 'We start on the ground floor.'],
    ['“___ do you train?” “Three times a week.”', 'How often', ['How long', 'How many'], 'once, twice, three times a week …'],
    ['“Who ___ the team?” “Ms. Lee. She’s a great coach.”', 'teaches', ['teach', 'does teach'], 'Who + verb with -s. No do / does here.'],
    ['Leo is hiding ___ two big trees. One is on his left, and one is on his right.', 'between', ['around', 'over'], 'He is in the middle.']
  ]
};
// Question words and moving words need the word box.
export const WRITE = { clues: false, text: false, talk: false };
export const FILL_CARDS = {
  'fill-run': { title: 'Fun Run', text: 'Saturday, 10:00. City Park. Three kilometers. Wear a red T-shirt! Questions? Call Mr. Bell.' },
  'fill-photo': { title: 'Photo of the day', text: 'Leo: on the stairs, with an apple. Mia and Ana: in the gym, yoga. Photo: Sam.' },
  'fill-star': { title: 'Star of the week: Elif', text: 'Age: 12. City: Izmir. Sport: karate. Training: five days a week. Teacher: her mom! Her dream: the Olympics.' },
  'fill-trip': { title: 'Class trip', text: '8:30 the bus leaves (meet at the school gate). 10:00 climb the big wall. 12:30 picnic by the lake. 4:00 come home.' }
};
export const CLOZES = {
  text: [
    { title: 'The Obstacle Race', text: 'The race starts at the big tree. First, Leo climbs [up] the ladder and slides [down] the other side. Then he crawls [under] the low net on his stomach.\n\nThere is a small river, so he walks [across] the bridge. He jumps [over] three hurdles and runs [around] the last cone. He is first!', extra: ['into', 'between'] },
    { title: 'Your Amazing Body', text: 'Your [heart] is a muscle. It pushes blood around your body. When you breathe in, air goes into your [lungs]. Your [brain] tells your body what to do, and it works at night, too.\n\nAn adult has 206 [bones]. They are hard and strong. And more than 600 [muscles] help you walk, smile and jump!', extra: ['teeth', 'ears'] },
    { title: 'Run, Pepper, Run!', text: 'Pepper the cat is running away from a dog! It runs [past] the shop without a look, [through] the open door of the school and [up] the stairs to the second floor. Then it jumps [out of] the window and [into] a box of old clothes in the garden.\n\nThe dog waits at the school door. Pepper is sleeping in the box, [between] a red hat and a blue sock.', extra: ['across'] },
    { title: 'Before the Big Match', text: 'The match is in one hour. First, the players [stretch] their arms and legs. Then they [breathe] slowly, in and out. Now they feel [relaxed].\n\nTheir coach has a [plan]. “Eat a banana,” she says. “It gives you [energy].”\n\nThe first half is very fast. After it, everybody is [tired], so they sit down and take a [break].', extra: ['push', 'sad'] },
    { title: 'The Treasure Map', text: 'Who wants the treasure? Read the map! Start at the school gate. Walk [past] the bakery, but don’t stop for a cake. Go [across] the road at the green light and [down] the steps to the beach.\n\nThere are two big rocks. Walk [between] them. Now look [under] the old boat. What is there? A letter! “Climb [up] the hill and put your hand [into] the hole in the tree.”', extra: ['out of'] },
    { title: 'Bad Luck, Good Team', text: 'Sam [misses] an easy goal, and his team loses. He feels very [sad]. “It’s OK,” says the [coach]. “Everybody makes mistakes. Now we [try] again!”\n\nAna and Leo [help] Sam. They practise with him every day after school. One month later, there is a new match. Sam kicks the ball … [into] the goal!', extra: ['around', 'happy'] }
  ],
  talk: [
    { title: 'The New Girl', talk: [['Mia', 'Hi! [What] is your name?'], ['Zoe', 'Zoe. I’m new here.'], ['Mia', '[Where] are you from?'], ['Zoe', 'Australia.'], ['Mia', 'Wow! And [how] do you come to school?'], ['Zoe', 'By bike.'], ['Mia', '[Who] is your teacher?'], ['Zoe', 'Ms. Rosa.']], extra: ['When', 'Why'] },
    { title: 'At the Race', talk: [['Reporter', '[How many] runners are there today?'], ['Coach', 'Eighty.'], ['Reporter', '[When] does the race start?'], ['Coach', 'At ten.'], ['Reporter', '[Who] is the girl in the red shirt?'], ['Coach', 'That’s Ana, our best runner.'], ['Reporter', '[Why] is she eating a banana?'], ['Coach', 'Because it gives her energy.']], extra: ['Where', 'How much'] },
    { title: 'In the Car', talk: [['Sam', 'Dad, [where] are we going?'], ['Dad', 'To the lake.'], ['Sam', '[Why] is Mom sleeping?'], ['Dad', 'Because she is tired.'], ['Sam', '[When] is lunch?'], ['Dad', 'At one o’clock. No more questions, please!'], ['Sam', 'OK, but [what] is that noise?'], ['Dad', 'Oh no. The engine!'], ['Sam', 'And [who] is that man?'], ['Dad', 'He’s a police officer. Sit down, Sam!']], extra: ['How many', 'How old'] },
    { title: 'The Lost Bag', talk: [['Woman', 'Good morning. [What] are you looking for?'], ['Leo', 'My bag. It’s blue and white.'], ['Woman', '[How big] is it?'], ['Leo', 'Small, like a lunch box.'], ['Woman', '[Where] do you sit on the bus?'], ['Leo', 'At the back, next to Sam.'], ['Woman', 'And [what time] do you take the bus?'], ['Leo', 'At eight.'], ['Woman', '[Whose] name is inside the bag?'], ['Leo', 'My brother’s. It’s his old bag!']], extra: ['Who', 'How many'] },
    { title: 'Questions for an Astronaut', talk: [['Student', '[How] do you sleep in space?'], ['Kim', 'In a bag on the wall!'], ['Student', '[How many] people live with you?'], ['Kim', 'Six.'], ['Student', '[What] do you miss?'], ['Kim', 'Fresh bread!'], ['Student', '[Why] do you exercise every day?'], ['Kim', 'Because my muscles get weak here.'], ['Student', '[When] are you coming home?'], ['Kim', 'In May.']], extra: ['Who', 'How old'] }
  ],
  chart: [
    { title: 'Questions about the Run', card: 'fill-run', list: ['“Where [is|be] the race?” “In City Park.”', '“When [does it start|it / start]?” “At ten.”', '“How far [do we run|we / run]?” “Three kilometers.”', '“What [do the runners wear|the runners / wear]?” “A red T-shirt.”', '“Who [do I call|I / call]?” “Mr. Bell.”'], extra: ['does we run', 'it starts'] },
    { title: 'Who Is in the Photo?', card: 'fill-photo', list: ['“Where [is Leo sitting|Leo / sit]?” “On the stairs.”', '“What [is he eating|he / eat]?” “An apple.”', '“Where [are the girls|the girls / be]?” “In the gym.”', '“What [are they doing|they / do]?” “Yoga.”', '“Who [is taking|take] the photo?” “Sam!”'], extra: ['he is eating', 'are Leo sitting'] },
    { title: 'Meet Elif', card: 'fill-star', list: ['“How old [is she|she / be]?” “Twelve.”', '“Where [does she live|she / live]?” “In Izmir.”', '“What sport [does she do|she / do]?” “Karate.”', '“How often [does she train|she / train]?” “Five days a week.”', '“Who [teaches|teach] her?” “Her mom!”', '“What [does she dream|she / dream] of?” “The Olympics.”'], extra: ['does she lives', 'she is'] },
    { title: 'Questions about the Trip', card: 'fill-trip', list: ['“When [does the bus leave|the bus / leave] the school?” “At half past eight.”', '“Where [do we meet|we / meet]?” “At the school gate.”', '“What [do we do|we / do] at ten?” “We climb a big wall!”', '“Where [is the picnic|the picnic / be]?” “By the lake.”', '“When [do we come|we / come] home?” “At four.”'], extra: ['do the bus leave', 'we meet'] }
  ],
  halves: [
    { title: 'Find the Answer', list: ['Where do you play basketball? — [In the gym.]', 'When is your yoga lesson? — [On Tuesday at five.]', 'Why is the coach shouting? — [Because we are too slow.]', 'Who is the boy with the racket? — [That’s my cousin, Tom.]', 'How do you go to training? — [By bus.]', 'What are you drinking? — [Orange juice.]'], extra: ['It’s twenty meters long.'] },
    { title: 'Find the Question', list: ['[Where are your shoes?] — Under the bed.', '[Why are you running?] — Because I’m late.', '[How many players are there?] — Eleven.', '[Who is your favorite player?] — My sister!', '[When does the match finish?] — At nine.'], extra: ['When do the match finish?'] },
    { title: 'Where Does It Go?', hint: 'Read both halves together. Where can the person, the animal or the thing go?', list: ['It’s hot. The swimmer jumps [into the pool].', 'A dog is coming! The cat climbs [up the tree].', 'Two points! The ball goes [through the hoop].', 'The road comes to a river. The bus drives [across the bridge].', 'There is a lot of snow. The skier goes [down the mountain].'], extra: ['out of the pool'] },
    { title: 'What Happens in Your Body?', hint: 'Read both halves together. What does your body do then?', list: ['When you run, [your heart beats faster].', 'When you are tired, [your body needs a break].', 'When you breathe in, [your lungs fill with air].', 'When you do yoga, [you stretch your muscles].', 'When you learn something new, [your brain works hard].'], extra: ['your heart beat faster'] }
  ],
  who: [
    { title: 'Which Part of the Body?', list: ['It’s in your chest, and it beats all day and all night. It’s your [heart].', 'You breathe with them. They’re your [lungs].', 'It’s in your head. You think with it. It’s your [brain].', 'They are hard and white. You have more than 200 of them. They’re your [bones].', 'They get bigger when you do a lot of sport. They’re your [muscles].'], extra: ['teeth'] },
    { title: 'Which Sport Is It?', list: ['You roll a heavy ball and hit ten pins. It’s [bowling].', 'You stretch and breathe slowly on a mat. It’s [yoga].', 'You wear a white suit and a belt. It’s [karate].', 'You go fast on the ice in special shoes. It’s [skating].', 'You run, and then you give a stick to the next runner. It’s a [relay race].'], extra: ['swimming'] },
    { title: 'People at the Match', list: ['Who stands in the goal and catches the ball? The [goalkeeper].', 'Who teaches the team and makes the plan? The [coach].', 'Who has a whistle and a yellow card? The [referee].', 'Who watches the match and shouts? The [fans].', 'Who helps a player with a broken leg? The [doctor].'], extra: ['pilot'] }
  ]
};
export const CLOZE_HINTS = {
  text: 'Read the whole text first. Make a picture in your head. Then look at the words before and after each gap.',
  talk: 'Read the answer first. A place → Where. A time → When. A person → Who. Because → Why.',
  chart: 'Find the answer in the card. In a question, do / does / is / are comes before the person.',
  halves: 'Read both halves together. What does the question word ask for?',
  who: 'Read the whole clue. The last words help you most.'
};
