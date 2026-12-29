// Week 5, fill-in activities of many kinds: single gaps with a reason, whole texts, talks,
// cards to read, sentence halves, riddles and "one place, many rules".
// In a text, a gap is [answer|cue]: the cue is shown when the learner writes without the word box.
// Topics stay apart: can texts have no have to, have to texts have no can / don’t have to.
// Every list goes from easy to harder.

// ===================== single gaps: [sentence, form, base verb] or [sentence, right, [wrong, wrong], hint] =====================
export const FILLS = {
  'can-fill': [
    ['Speak up, please! I ___ you.', 'can’t', 'hear'],
    ['Good news! The pool is open again. We ___ this afternoon.', 'can', 'swim'],
    ['Mia’s bike has a flat tire. She ___ it to school today.', 'can’t', 'ride'],
    ['This box isn’t heavy. The children ___ it together.', 'can', 'carry'],
    ['“___ a question, Ms. Rosa?” “Of course, Leo.”', 'Can I ask', ['I can ask', 'Can I asks'], 'Leo is asking for permission. Can + I + verb'],
    ['A snake has no legs, but it ___ very fast.', 'can', 'move'],
    ['Mom is in a meeting, so she ___ the phone.', 'can’t', 'answer'],
    ['It’s raining, but I have two umbrellas. You ___ this one.', 'can', 'take'],
    ['“___ your sister drive?” “No, she can’t. She’s fifteen.”', 'Can', ['Does', 'Is'], 'Look at the short answer.'],
    ['I love this song, but I ___ the words.', 'can’t', 'remember'],
    ['We need four players, but there are only three of us. We ___ a team.', 'can’t', 'make'],
    ['“Can your dad cook?” “No, but he ___ great sandwiches!”', 'can', 'make'],
    ['Leo speaks Turkish and English, so he ___ with his cousins in London.', 'can', 'talk'],
    ['The shop closes at six, and it is half past six. We ___ any milk.', 'can’t', 'buy'],
    ['“Can we go in?” “No, you ___. The film isn’t over.”', 'can’t', ['can', 'don’t'], 'A Can question → a can answer.'],
    ['It is midnight, and there are no lights. An owl ___ a small mouse, but we can’t.', 'can', 'see'],
    ['Sam’s arm is broken. “___ him with his bag, Leo?”', 'Can you help', ['You can help', 'Can you helps'], 'Someone is asking Leo to do something.'],
    ['There is one big cookie, and there are two of us. No problem! We ___ it.', 'can', 'share'],
    ['My phone has no battery, so I ___ you tonight.', 'can’t', 'call'],
    ['The ice on the lake is very thin, so we ___ on it.', 'can’t', 'skate']
  ],
  'have-fill': [
    ['My brother is a firefighter. He ___ a helmet at work.', 'has to', 'wear'],
    ['Our dog is ill, so we ___ it medicine twice a day.', 'have to', 'give'],
    ['The soup is too hot. You ___ for a few minutes.', 'have to', 'wait'],
    ['“Why is Sam running?” “He ___ the bus!”', 'has to', 'catch'],
    ['“___ Leo have to get up early tomorrow?” “Yes, he does.”', 'Does', ['Do', 'Is'], 'Leo = he. Look at the short answer.'],
    ['There is ice on the road, so Dad ___ slowly.', 'has to', 'drive'],
    ['My sister and I share a room, so we ___ it together.', 'have to', 'clean'],
    ['My shoes are too small now. We ___ a new pair.', 'have to', 'buy'],
    ['“What time ___ you have to be at school?” “At eight.”', 'do', ['does', 'are'], 'you → do or does?'],
    ['The last bus is at nine, so Ana and Mia ___ the party at half past eight.', 'have to', 'leave'],
    ['Mia’s concert is on Saturday, so she ___ every evening this week.', 'has to', 'practise'],
    ['I’m first in the school play, so I ___ ready at six.', 'have to', 'be'],
    ['Airports all over the world use English, so a pilot ___ it well.', 'has to', 'speak'],
    ['“___ have to pay for the museum?” “Yes, we do.”', 'Do we', ['Does we', 'Are we'], 'we → do or does?'],
    ['Nurses sometimes ___ at night.', 'have to', 'work'],
    ['Every player ___ the rules before the game starts.', 'has to', 'learn', 'Every player = he or she.'],
    ['This plant is very dry. Somebody ___ it.', 'has to', 'water', 'Somebody = he or she.'],
    ['The words in the newspaper are small, so Grandpa ___ his glasses.', 'has to', 'use'],
    ['I have a big test on Friday, so I ___ ten pages tonight.', 'have to', 'read'],
    ['Shh! The baby is asleep. Everybody ___ quietly.', 'has to', 'talk', 'Everybody = he or she.']
  ],
  'dont-fill': [
    ['The museum is free on Sundays, so we ___ for tickets.', 'don’t have to', 'pay'],
    ['Leo already knows the poem. He ___ it again.', 'doesn’t have to', 'learn'],
    ['The dishwasher is working again, so you ___ the plates.', 'don’t have to', 'wash'],
    ['“Do I have to eat the peas?” “No, you ___.”', 'don’t', ['haven’t', 'doesn’t'], 'Do …? → do / don’t'],
    ['It’s only a game! You ___ angry.', 'don’t have to', 'be'],
    ['My sister works at home on Fridays, so she ___ the train.', 'doesn’t have to', 'take'],
    ['These doors open by themselves. People ___ them.', 'don’t have to', 'push'],
    ['There is an elevator in the building, so Grandpa ___ the stairs.', 'doesn’t have to', 'climb'],
    ['“Does Mia have to go now?” “No, she ___. Her bus is at five.”', 'doesn’t', ['hasn’t', 'don’t'], 'Does …? → does / doesn’t'],
    ['They sell food at the stadium, so we ___ sandwiches.', 'don’t have to', 'make'],
    ['Fish can breathe under water, so they ___ up for air.', 'don’t have to', 'come'],
    ['Homework is optional this week. Sam ___ it, but he wants to.', 'doesn’t have to', 'do'],
    ['That phone call is for me. You ___ it.', 'don’t have to', 'answer'],
    ['Ana’s hair is very short, so she ___ a hair dryer.', 'doesn’t have to', 'use'],
    ['Ms. Rosa knows everybody’s name, so we ___ name cards.', 'don’t have to', 'wear'],
    ['A robot cleans our kitchen floor at night, so Mom ___ it.', 'doesn’t have to', 'clean'],
    ['This is a library book, so I ___ it. I only borrow it.', 'don’t have to', 'buy'],
    ['Dad ___ a big map, because his phone shows the way.', 'doesn’t have to', 'carry'],
    ['Tom’s new friends speak English, so he ___ Turkish with them. But he is learning it!', 'doesn’t have to', 'speak'],
    ['We have three days for this project. We ___ it tonight.', 'don’t have to', 'finish']
  ],
  'mixed-fill': [
    ['The sign says “No dogs.” We ___ bring Biscuit inside.', 'can’t', ['don’t have to', 'have to'], 'Is it OK? No.'],
    ['The sign says “Dogs welcome!” We ___ bring Biscuit inside.', 'can', ['can’t', 'have to'], 'Is it OK? Yes, if we want to.'],
    ['Breakfast is free at this hotel. You ___ pay for it.', 'don’t have to', ['can’t', 'have to'], 'It is not necessary.'],
    ['There are no free seats on the bus, so Leo ___ stand.', 'has to', ['doesn’t have to', 'have to'], 'Is there another choice? Leo = he.'],
    ['This is a hospital. Visitors ___ shout.', 'can’t', ['don’t have to', 'have to'], 'Is it OK to shout here?'],
    ['You ___ wait for me. I know the way.', 'don’t have to', ['can’t', 'have to'], 'It is OK to wait, but it is not necessary.'],
    ['Ana’s brother is only four, but he ___ write his name. He does it on every wall!', 'can', ['can’t', 'has to'], 'Does he know how to do it?'],
    ['The baby is eight months old. She ___ walk yet, so Dad carries her.', 'can’t', ['can', 'has to'], 'Is she able to do it?'],
    ['Today is the last day for my library book. I ___ take it back.', 'have to', ['can’t', 'don’t have to'], 'It is necessary today.'],
    ['Sam ___ wear a coat. It’s thirty degrees!', 'doesn’t have to', ['has to', 'don’t have to'], 'It is not necessary. Sam = he.'],
    ['It’s a swimming race. Every swimmer ___ wear a cap. It’s the rule.', 'has to', ['have to', 'doesn’t have to'], 'Every swimmer = he or she.'],
    ['The shop is open until ten, so we ___ go now. Let’s finish our game.', 'don’t have to', ['can’t', 'have to'], 'There is a lot of time.'],
    ['I’m sorry, you ___ sit here. This seat is for my friend.', 'can’t', ['don’t have to', 'have to'], 'Is it OK to sit here?'],
    ['“My tooth hurts!” “You ___ see a dentist today.”', 'have to', ['can’t', 'don’t have to'], 'It is important.'],
    ['Dad ___ find his phone anywhere. It’s in the fridge, but he doesn’t know that!', 'can’t', ['can', 'has to'], 'Is he looking for it, or does he have it?'],
    ['The film has pictures and easy words. You ___ understand every sentence.', 'don’t have to', ['can’t', 'have to'], 'It is OK if you miss a word.'],
    ['There is one piece of cake left. You ___ have it if you want. I’m full.', 'can', ['can’t', 'have to'], 'Is it an offer or a rule?'],
    ['This water isn’t clean. We ___ drink it.', 'can’t', ['don’t have to', 'can'], 'Is it safe?'],
    ['We all understand, so Ms. Rosa ___ say it again.', 'doesn’t have to', ['can’t', 'has to'], 'It is not necessary now.'],
    ['“Is the exam in pen?” “Yes, only in pen. You ___ use a pencil.”', 'can’t', ['don’t have to', 'can'], 'Is a pencil OK?'],
    ['“Is the exam in pen?” “Pen or pencil. You ___ use a pen.”', 'don’t have to', ['can’t', 'have to'], 'Is a pencil OK, too?'],
    ['Wait! The light is red. You ___ stop.', 'have to', ['don’t have to', 'can'], 'It is the rule on every road.'],
    ['Mia ___ come to the phone. She’s in the shower.', 'can’t', ['can', 'doesn’t have to'], 'Is it possible now?'],
    ['The party starts at three, but Leo ___ come at three. Four is fine, too.', 'doesn’t have to', ['can’t', 'has to'], 'Leo can choose.']
  ]
};

// ===================== cards to read =====================
export const FILL_CARDS = {
  'fill-camp': { title: 'What can they do?', lines: [{ mark: 'yes', text: 'Mia: cook, swim' }, { mark: 'no', text: 'Mia: ride a horse' }, { mark: 'yes', text: 'Sam: ride a horse, make a fire' }, { mark: 'no', text: 'Sam: cook' }] },
  'fill-library': { title: 'Library rules', lines: [{ mark: 'yes', text: 'drink water' }, { mark: 'yes', text: 'read comics' }, { mark: 'yes', text: 'use a computer (30 minutes)' }, { mark: 'no', text: 'eat' }, { mark: 'no', text: 'talk on the phone' }] },
  'fill-animals': { title: 'Three amazing animals', text: 'The cheetah: 100 km an hour, but only for one minute. The owl: great eyes at night and a silent flight. The emperor penguin: twenty minutes under water. It has wings, but it never flies.' },
  'fill-party': { title: 'Party food', lines: [{ mark: 'no', text: 'Ana: nuts' }, { mark: 'no', text: 'Leo: milk, cheese' }, { mark: 'yes', text: 'Mia and Sam: everything' }, { mark: 'yes', text: 'fruit: OK for all' }] },
  'fill-sports': { title: 'The sports center this week', lines: [{ mark: 'yes', text: 'Monday: swimming' }, { mark: 'no', text: 'Tuesday: swimming (pool closed)' }, { mark: 'yes', text: 'Wednesday: tennis' }, { mark: 'no', text: 'Friday: tennis (rain!)' }] },
  'fill-saturday': { title: 'Leo’s Saturday', lines: [{ mark: 'time', text: 'feed the rabbits', time: '8:00' }, { mark: 'time', text: 'help Grandpa in the garden', time: '9:30' }, { mark: 'time', text: 'football practice', time: '11:00' }, { mark: 'time', text: 'homework', time: '17:00' }] },
  'fill-jobs': { title: 'Class jobs this week', text: 'Ana: the board. Leo and Sam: the plants. Mia: the windows. Everybody: the chairs.' },
  'fill-airport': { title: 'At the airport', text: 'Come two hours early. Show your passport. Put your bag on the belt. On the plane, turn off your phone and wear your seat belt.' },
  'fill-pancakes': { title: 'Easy pancakes', text: 'Mix two eggs and some milk. Add the flour. Wait for ten minutes. Heat the pan. Cook each side for one minute. Wash up!' },
  'fill-safari': { title: 'Safari park rules', text: 'Stay in your car. Close the windows. Drive slowly. Feeding time for the lions: 3:00 (Mr. Bell only!).' },
  'fill-camplist': { title: 'Camp list: ✓ necessary, ✗ not necessary', lines: [{ mark: 'yes', text: 'a sleeping bag' }, { mark: 'yes', text: 'a warm jacket' }, { mark: 'yes', text: 'good shoes' }, { mark: 'no', text: 'food' }, { mark: 'no', text: 'a tent' }] },
  'fill-dogs': { title: 'Job: dog walker', text: 'Come on Monday and Wednesday. Walk two big dogs. The owner feeds them and washes them. No experience? No problem!' },
  'fill-club': { title: 'Football club', text: 'Monday: training for everybody. Wednesday: extra training, if you want. Friday: the match. Wear the team shirt on Friday only. Parents are welcome at the match.' },
  'fill-schools': { title: 'Two schools', text: 'Green School: a uniform every day, lunch at school, homework on Fridays only. Hill School: no uniform, lunch at home, homework every day.' },
  'fill-museum': { title: 'City Museum', text: 'Adults: 5 euros. Children: free. Leave big bags at the desk. Small bags are fine. There is a guide at eleven, if you want one.' },
  'who-talents': { title: '✓ = can. Everything else = can’t.', lines: [{ mark: 'yes', text: 'Mia: swim, sing' }, { mark: 'yes', text: 'Leo: cook, juggle' }, { mark: 'yes', text: 'Ana: sing, cook' }, { mark: 'yes', text: 'Sam: juggle, swim' }] },
  'who-homes': { title: 'Jobs at home', text: 'Mia: the cat and the table. Sam: the dog and the table. Ana: the cat and her room. Leo: the dog and his room.' },
  'who-days': { title: '✓ = has to. Everything else = doesn’t have to.', lines: [{ mark: 'yes', text: 'Mia: wear a uniform, do homework' }, { mark: 'yes', text: 'Sam: wear a uniform, take the bus' }, { mark: 'yes', text: 'Ana: do homework, take the bus' }, { mark: 'yes', text: 'Leo: do homework' }] }
};

// ===================== texts, talks, cards, halves, riddles =====================
// text: one string (blank line = new paragraph) · talk: [who, line] · list: separate sentences
// extra: cards in the word box that fit nowhere
export const CLOZES = {
  // ---------- can / can’t ----------
  'can-text': [
    { title: 'The Class Parrot', text: 'Our class parrot, Kiwi, is very clever. He [can say|say] ten words in English and two in Turkish. He [can open|open] his cage with his foot, so Ms. Rosa locks it at night.\n\nBut Kiwi [can’t read|read]. He only looks at the pictures in our books! He [can’t swim|swim], and he hates water.\n\nThere is one problem. Kiwi [can sound|sound] just like the school bell. When we hear “Ring!”, we [can’t tell|tell] if it is the bell or the bird!', extra: ['can says', 'can’t open'] },
    { title: 'Welcome to Splash Pool!', image: 'swim', text: 'Children under eight [can’t swim|swim] here alone. They need an adult. You [can use|use] the big slide, but only one person at a time. You [can’t run|run] near the water, because the floor is wet.\n\nAre you hungry? You [can buy|buy] a snack in the café, but you [can’t eat|eat] it in the pool.\n\nIs your towel at home? No problem! You [can borrow|borrow] one from us.', extra: ['can swims', 'can’t borrow'] },
    { title: 'My Grandpa', text: 'My grandpa is seventy-five, and he is amazing. He [can’t hear|hear] very well, so we speak loudly. He [can’t run|run] fast now, but he [can walk|walk] for two hours without a break.\n\nHe [can fix|fix] anything: bikes, clocks and toys. But he [can’t send|send] a text message, because the buttons on his phone are too small for him.\n\n“[Can you help|you / help] me, please?” he always asks me. I love helping him!', extra: ['can fixes', 'you can help'] },
    { title: 'An Email to the Parents', image: 'auditorium', text: 'Dear parents,\n\nOur talent show is on Friday at six. There is a lot of space, so you [can invite|invite] your family and friends. The hall is old, and dogs [can’t come|come] in. Sorry, Biscuit!\n\nYou [can take|take] photos, but you [can’t use|use] a flash, because it hurts the dancers’ eyes. If your child [can play|play] a musical instrument, please tell us by Wednesday.\n\n[Can anyone help|anyone / help] with the chairs?\n\nThank you!\nMs. Rosa', extra: ['can plays', 'can’t take'] },
    { title: 'The Escape Room', text: 'We are in a dark room, and the door is locked. We [can’t open|open] it without a code. Leo is the tallest, so he [can reach|reach] the top shelf. There is a box on it, with a letter inside, but the room is too dark. We [can’t read|read] it!\n\nMia puts her hand behind the clock. “I [can feel|feel] a lamp!” she says. Click! Now we [can see|see] everything.\n\n“Seven, two, nine!” reads Ana. “[Can you type|you / type] it, Sam?” The door opens. We are free!', extra: ['can reaches', 'can open'] },
    { title: 'Meet Bolt', text: 'Bolt is a robot in a hospital. It isn’t a doctor, but it [can carry|carry] food and clean sheets to every room. It [can work|work] all night, because it never gets tired. Bolt [can speak|speak] five languages, so visitors from other countries like it.\n\nBut there are some problems. Bolt has wheels, not legs, so it [can’t climb|climb] stairs. And it [can’t feel|feel] happy or sad.\n\nWhen a child is crying, a nurse [can give|give] a hug. Bolt only says, “Please wait.”', extra: ['can climb', 'can’t works'] }
  ],
  'can-talk': [
    { title: 'A New Friend', talk: [['Mia', 'Hi! [Can you speak|you / speak] English?'], ['Tom', 'Yes, [I can|✓]. But I [can’t understand|understand] fast speakers.'], ['Mia', 'OK, I [can speak|speak] slowly. [Can you play|you / play] volleyball?'], ['Tom', 'No, [I can’t|✗]. Let’s learn it together!']], extra: ['you can speak', 'can understands'] },
    { title: 'At the Library', image: 'can-i', talk: [['Ana', 'Excuse me. [Can I borrow|I / borrow] this book?'], ['Librarian', 'Yes, [you can|✓]. You [can keep|keep] it for two weeks.'], ['Ana', 'Great! And [can my brother use|my brother / use] my card?'], ['Librarian', 'No, [he can’t|✗]. But he [can ask|ask] for his own card. It’s free.']], extra: ['can I borrows', 'you can’t'] },
    { title: 'Sam Is Ill', talk: [['Ana', 'Hi, Sam! [Can you come|you / come] to the park?'], ['Sam', 'Sorry, [I can’t|✗]. I’m ill. And I [can’t talk|talk] much. My throat hurts.'], ['Ana', 'Oh no! [Can I bring|I / bring] you some soup?'], ['Sam', 'Yes, please! But you [can’t stay|stay] long. Mom wants me to sleep.'], ['Ana', 'OK. I [can leave|leave] it at the door.']], extra: ['I can', 'can leaves'] },
    { title: 'Pizza Night', talk: [['Dad', '[Can you help|you / help] me with dinner, kids?'], ['Mia', 'Sure! What [can we do|we / do]?'], ['Dad', 'Leo, you [can wash|wash] the tomatoes. Mia, you [can set|set] the table.'], ['Leo', '[Can I cut|I / cut] the bread, too?'], ['Dad', 'No, sorry. That knife is very sharp. But you [can put|put] the cheese on the pizza!']], extra: ['can I cuts', 'can’t set'] },
    { title: 'At the Aquarium', talk: [['Guide', 'Please be careful. You [can’t touch|touch] the glass.'], ['Sam', 'OK. [Can we take|we / take] photos?'], ['Guide', 'Yes, [you can|✓]. But no flash, please.'], ['Sam', 'Wow, an octopus! [Can it see|it / see] us?'], ['Guide', 'Yes! And look: now it’s red. It [can change|change] its color, and it [can hide|hide] in a small bottle.']], extra: ['can it sees', 'you can’t'] }
  ],
  'can-chart': [
    { title: 'Mia and Sam at Camp', card: 'fill-camp', list: ['Mia [can cook|cook], so she is making lunch.', 'Sam [can’t cook|cook], but he [can make|make] a fire.', 'There is a lake. Mia [can swim|swim] in it every morning.', 'There is a horse, too. Sam [can ride|ride] it, but Mia [can’t ride|ride] it.'], extra: ['can makes', 'can’t make'] },
    { title: 'Is It OK Here?', card: 'fill-library', list: ['Leo is hungry, but he [can’t eat|eat] his sandwich here.', 'Ana’s phone is ringing. She [can’t talk|talk] here, so she goes outside.', 'Sam is thirsty. No problem! He [can drink|drink] his water.', 'Mia wants to check her email. She [can use|use] a computer for half an hour.', 'Leo loves comics. He [can read|read] them here all day.'], extra: ['can eat', 'can’t use'] },
    { title: 'Animal Facts', card: 'fill-animals', list: ['A cheetah [can run|run] as fast as a car.', 'But it [can’t run|run] fast for a long time.', 'An owl [can see|see] a mouse in the dark.', 'The mouse [can’t hear|hear] the owl, because it flies silently.', 'An emperor penguin [can stay|stay] under water for twenty minutes.', 'It has wings, but it [can’t fly|fly].'], extra: ['can flies', 'can sees'] },
    { title: 'A Week at the Sports Center', card: 'fill-sports', list: ['“[Can we swim|we / swim] on Monday?” “Yes, [we can|✓]!”', '“And on Tuesday?” “No, [we can’t|✗]. The pool is closed.”', '“[Can we play|we / play] tennis on Wednesday?” “Yes, we can.”', 'It is raining on Friday, so we [can’t play|play] outside.', 'But we [can watch|watch] a match on TV.'], extra: ['we do', 'can we plays'] },
    { title: 'What Can We Eat?', card: 'fill-party', list: ['There are nuts in the cookies, so Ana [can’t eat|eat] them.', 'Leo [can’t drink|drink] the milkshake. It is full of milk.', 'But he [can make|make] juice with these oranges.', 'There is cheese on the pizza. Mia [can eat|eat] it, but Leo [can’t|✗].', 'Fruit salad is fine for everybody, so we [can put|put] it in the middle of the table.'], extra: ['can drinks', 'can’t put'] }
  ],
  'can-halves': [
    { title: 'but, so …', list: ['Penguins have wings, but [they can’t fly].', 'The music is too loud, so [I can’t hear you].', 'Leo is very tall, so [he can reach the top shelf].', 'This phone is old, but [it can take good photos].', 'My hands are full. [Can you open the door], please?'], extra: ['he can’t reach the top shelf'] },
    { title: 'Why? Why not?', list: ['This water is clean, so [we can drink it].', 'Dad has no ticket, so [he can’t get on the train].', 'Ana knows the song, so [she can sing with us].', 'The baby is only one year old, so [she can’t read yet].', 'I’m cold. [Can I close the window], please?'], extra: ['he can get on the train'] },
    { title: 'If …', list: ['If you finish early, [you can read a comic].', 'If the light is red, [you can’t cross the road].', 'If you don’t understand a word, [you can ask the teacher].', 'If your shoes are full of mud, [you can’t come in].', 'If you are thirsty, [you can have some water].'], extra: ['you can’t ask the teacher'] },
    { title: 'Questions and Answers', list: ['Can Pepper the cat swim? — [No, it can’t. It hates water.]', 'Can you and Sam come on Sunday? — [Yes, we can. See you at two!]', 'Can your mom drive a bus? — [Yes, she can. It’s her job.]', 'Can I sit here? — [Yes, you can. This chair is free.]', 'Can the twins play chess? — [No, they can’t, but they want to learn.]'], extra: ['No, he can’t. He is too short.'] }
  ],
  'can-who': [
    { title: 'Who Is It?', card: 'who-talents', list: ['This person can sing, but can’t cook. It’s [Mia].', 'This person can cook, but can’t sing. It’s [Leo].', 'This person can sing and cook, but can’t swim. It’s [Ana].', 'This person can juggle, but can’t cook. It’s [Sam].'] },
    { title: 'Which Animal Is It?', list: ['It has wings, but it can’t fly. It can swim under the ice. It’s a [penguin].', 'It can fly, and it can say your name. It’s a [parrot].', 'It can’t fly or talk, but it can find your shoes with its nose. It’s a [dog].', 'It can fly at night, and it can sleep upside down. It’s a [bat].', 'It can carry its house, but it can’t move fast. It’s a [snail].'], extra: ['horse'] },
    { title: 'Where Are We?', list: ['You can eat popcorn here, but you can’t talk. We’re at the [cinema].', 'You can take things home for free, but you can’t keep them. We’re at the [library].', 'You can wear a swimsuit here, but you can’t run. We’re at the [pool].', 'You can run, shout and ride your bike here. We’re in the [park].', 'You can look at old paintings, but you can’t touch them. We’re at the [museum].'], extra: ['hospital'] }
  ],

  // ---------- have to / has to ----------
  'have-text': [
    { title: 'The Tree House Rules', text: 'Welcome to our tree house! Every visitor [has to say|say] the password. We [have to take|take] off our shoes, because the floor is new. The ladder is old, so people [have to climb|climb] slowly, one at a time.\n\nThe last person [has to close|close] the window. On Saturdays, we [have to sweep|sweep] the floor.\n\nAnd Pepper the cat? It [has to stay|stay] on the grass. It always eats our cookies!', extra: ['have to say', 'has to sweep'] },
    { title: 'Pizza for Fifty', text: 'It is Friday evening, and Dad’s restaurant is full. Fifty people are waiting for pizza! Dad [has to make|make] the pizzas, and Mom [has to take|take] the orders. The oven is very hot, so Dad [has to wear|wear] thick gloves.\n\nThe waiter is ill, so Mia and Sam [have to carry|carry] the plates to the tables. Leo [has to cut|cut] the bread into small pieces.\n\nAt ten o’clock, the last people go home. “Sorry, team,” says Dad. “Now we [have to clean|clean] the kitchen!”', extra: ['have to cut', 'has to carries'] },
    { title: 'Hello from Camp', text: 'Hi Grandma!\n\nCamp is great, but it isn’t a hotel! We [have to get|get] up at half past six. Everybody [has to make|make] the bed before breakfast. Our teacher, Mr. Bell, [has to count|count] us five times a day!\n\nToday, Sam and I [have to cook|cook] lunch for thirty people. Sam [has to cut|cut] the onions, so he is crying.\n\nI [have to go|go] now. The water is boiling!\n\nLove, Mia', extra: ['has to get', 'have to makes'] },
    { title: 'Moving Day', text: 'Tomorrow, Leo’s family is moving to a new house, so everybody is busy today. Leo [has to put|put] his toys and books into boxes. His little sister [has to choose|choose] five toys for the car. Mom and Dad [have to carry|carry] the big table down the stairs.\n\nThe cat [has to travel|travel] in a small basket, and it isn’t happy.\n\n“I [have to say|say] goodbye to my friends,” says Leo. “Yes,” says Mom, “and you [have to give|give] them our new address, too.”', extra: ['has to carry', 'has to chooses'] },
    { title: 'Life in Space', text: 'Kim is an astronaut. Life in space is not easy! She [has to sleep|sleep] in a bag on the wall. Everything flies, so she [has to hold|hold] her food with one hand.\n\nAll astronauts [have to exercise|exercise] on a machine for two hours a day to keep their bodies strong. In the evening, Kim [has to write|write] a report for the scientists on Earth.\n\nWhen something breaks, two astronauts [have to go|go] outside and repair it. They [have to put|put] on special suits first.', extra: ['has to exercise', 'have to sleep'] },
    { title: 'Locked Out', text: 'Ana is standing outside her house in the rain. The key is inside! Her parents are at work, so she [has to wait|wait] for them. Mom [has to finish|finish] a meeting first. Dad [has to come|come] by bus, because his car is at the garage.\n\nThe neighbor, Mrs. Hill, opens her window. “You [have to come|come] in! You’re wet!” “Thank you,” says Ana, “but I [have to call|call] Mom first.”\n\nAt six, both parents arrive. “We [have to hide|hide] a second key in the garden!” says Dad.', extra: ['have to waits', 'has to hide'] }
  ],
  'have-talk': [
    { title: 'Saturday Jobs', talk: [['Dad', 'It’s Saturday, team! We [have to clean|clean] the house.'], ['Sam', 'What [do I have to do|I / do]?'], ['Dad', 'You [have to make|make] your bed.'], ['Sam', 'And Mia? What [does she have to do|she / do]?'], ['Dad', 'She [has to feed|feed] Pepper.'], ['Sam', 'And you, Dad?'], ['Dad', 'I [have to test|test] the new sofa!']], extra: ['do she have to do', 'has to makes'] },
    { title: 'Before the Match', talk: [['Leo', 'Coach, what time [do we have to come|we / come] tomorrow?'], ['Coach', 'At nine. The match starts at ten.'], ['Leo', '[Does Sam have to play|Sam / play] in goal?'], ['Coach', 'Yes, [he does|✓]. Max is ill.'], ['Leo', 'And what [do I have to bring|I / bring]?'], ['Coach', 'Your blue shirt and some water. And you [have to sleep|sleep] well tonight!']], extra: ['he has', 'does we have to come'] },
    { title: 'New at School', talk: [['Tom', '[Do we have to wear|we / wear] a uniform here?'], ['Ana', 'Yes, [we do|✓]. And on Mondays, everybody [has to wear|wear] a white shirt.'], ['Tom', 'How often [do we have to do|we / do] homework?'], ['Ana', 'Every day! But it’s hard for Ms. Rosa, too. She [has to check|check] thirty notebooks!']], extra: ['we have', 'have to check'] },
    { title: 'At the Doctor’s', talk: [['Doctor', 'You have a bad cold, Mia. You [have to stay|stay] in bed.'], ['Mia', 'Oh no! How long [do I have to stay|I / stay] there?'], ['Doctor', 'For two days. And you [have to drink|drink] a lot of water.'], ['Dad', '[Does she have to take|she / take] medicine, too?'], ['Doctor', 'Yes, [she does|✓]. She [has to take|take] it twice a day.']], extra: ['does she has to take', 'have to drinks'] },
    { title: 'The Bus Driver', image: 'school-bus', talk: [['Ana', 'Mr. Reed, [do you have to get|you / get] up early?'], ['Mr. Reed', 'Yes, [I do|✓]. I [have to start|start] the bus at six.'], ['Ana', 'What [does a driver have to check|a driver / check] every morning?'], ['Mr. Reed', 'The lights, the doors and the wheels.'], ['Ana', 'And the children?'], ['Mr. Reed', 'They [have to sit|sit] down and wear their seat belts!']], extra: ['do a driver have to check', 'has to sit'] }
  ],
  'have-chart': [
    { title: 'Leo Is Busy', card: 'fill-saturday', list: ['First, Leo [has to feed|feed] the rabbits.', 'At half past nine, he [has to help|help] his grandpa.', 'He [has to be|be] at football practice at eleven.', '“[Does he have to do|he / do] homework on Saturday?” “Yes, [he does|✓].”'], extra: ['have to feed', 'he has'] },
    { title: 'Who Has to Do It?', card: 'fill-jobs', list: ['The board is full. Ana [has to clean|clean] it.', 'The plants are dry. Leo and Sam [have to water|water] them.', 'It is hot in here. Mia [has to open|open] the windows.', 'The lesson is over. We all [have to put|put] our chairs on the desks.', '“What [does Mia have to do|Mia / do]?” “The windows!”'], extra: ['has to water', 'have to open'] },
    { title: 'The First Flight', card: 'fill-airport', list: ['Our plane leaves at ten, so we [have to be|be] at the airport at eight.', 'At the desk, Mom and I [have to show|show] our passports.', 'Mom has a big bag. She [has to put|put] it on the belt.', 'On the plane, every passenger [has to wear|wear] a seat belt.', 'Dad is calling me, but I [have to turn|turn] off my phone now.'], extra: ['has to show', 'have to wears'] },
    { title: 'Pancakes, Step by Step', card: 'fill-pancakes', list: ['First, Sam [has to mix|mix] the eggs and the milk.', 'Then he [has to add|add] the flour.', '“Are they ready?” “No! We [have to wait|wait] for ten minutes.”', 'Mia and Ana [have to heat|heat] the pan.', 'They [have to cook|cook] each side for one minute.', 'The pancakes are gone. Now somebody [has to wash|wash] up!'], extra: ['have to mix', 'have to adds'] },
    { title: 'In the Safari Park', card: 'fill-safari', list: ['There are lions here, so we [have to stay|stay] in the car.', 'The monkeys are fast! Dad [has to close|close] the windows.', 'He [has to drive|drive] slowly, because there are baby zebras on the road.', '“[Do we have to feed|we / feed] the lions?” “No, that’s a job for Mr. Bell!”', 'Mr. Bell [has to feed|feed] them at three.'], extra: ['have to drive', 'does we have to feed'] }
  ],
  'have-halves': [
    { title: 'so …', list: ['The baby is sleeping, so [we have to be quiet].', 'There is no milk, so [Dad has to go to the shop].', 'Our test is tomorrow, so [we have to study tonight].', 'Ana’s tooth hurts, so [she has to see the dentist].', 'The bus is late, so [the children have to wait].'], extra: ['she have to see the dentist'] },
    { title: 'People at Work', list: ['The goalkeeper is ready. He [has to stop the ball].', 'The class doesn’t understand. The teacher [has to explain it again].', 'The cows are hungry. The farmers [have to give them food].', 'There is a fire! The firefighters [have to be very fast].', 'Is there enough salt in the soup? The cook [has to taste it].'], extra: ['have to tastes it'] },
    { title: 'If, when, before …', list: ['Before you eat, [you have to wash your hands].', 'If you break a window, [you have to tell the truth].', 'When the bell rings, [we have to go back to class].', 'If the dog is thirsty, [somebody has to give it water].', 'When the party is over, [everybody has to help with the plates].'], extra: ['you has to wash your hands'] },
    { title: 'Questions and Answers', list: ['What time do you have to get up? — [At half past six.]', 'Why does Leo have to run? — [Because his bus is leaving.]', 'Who has to feed the cat today? — [It’s Mia’s turn.]', 'Where do we have to wait? — [In front of the gym.]', 'How often does she have to practise? — [Three times a week.]'], extra: ['Yes, he has.'] }
  ],
  'have-who': [
    { title: 'What’s My Job?', list: ['I have to get up at three, because people want fresh bread at seven. I’m a [baker].', 'I have to wear a helmet and go into burning buildings. I’m a [firefighter].', 'I have to check every light and button before the plane leaves. I’m a [pilot].', 'I have to give people their medicine, sometimes at two in the night. I’m a [nurse].', 'I have to read thirty stories with a red pen in my hand. I’m a [teacher].'], extra: ['farmer'] },
    { title: 'Who Is It?', card: 'who-homes', list: ['This person has to go for a walk every evening and set the table. It’s [Sam].', 'This person has to open a tin of cat food and set the table. It’s [Mia].', 'This person has to feed a cat and make a bed. It’s [Ana].', 'This person has to walk a dog and put toys in a box. It’s [Leo].'] },
    { title: 'What Is It?', list: ['You have to charge it every night. It’s your [phone].', 'You have to water it twice a week. It’s a [plant].', 'You have to show it at the airport. It’s your [passport].', 'You have to keep it in the fridge. It’s [milk].', 'You have to open it when it rains. It’s an [umbrella].'], extra: ['sofa'] }
  ],

  // ---------- don’t have to / doesn’t have to ----------
  'dont-text': [
    { title: 'Leo’s Sunday', text: 'Sunday is Leo’s favorite day. He [doesn’t have to get|get] up early, so he sleeps until ten. His parents [don’t have to work|work], and they make a big breakfast together.\n\nThere are no lessons, so Leo [doesn’t have to wear|wear] his uniform. He stays in his pajamas! His sister [doesn’t have to practise|practise] the piano, but she plays it for fun.\n\n“We [don’t have to hurry|hurry] with breakfast,” says Dad. “Let’s have more tea!”', extra: ['don’t have to get', 'doesn’t have to work'] },
    { title: 'Come to My Picnic!', text: 'Hi everyone!\n\nI’m having a picnic on Saturday. You [don’t have to bring|bring] any food. My dad is making everything. It isn’t a costume party, so you [don’t have to wear|wear] special clothes.\n\nAna, the park is next to your house, so your mom [doesn’t have to drive|drive] you. Leo, your little brother is welcome, and he [doesn’t have to buy|buy] a present!\n\nIf it rains, we [don’t have to stop|stop]. We have a very big tent!\n\nSee you! Sam', extra: ['don’t have to drive', 'doesn’t have to wears'] },
    { title: 'The Smart House', text: 'Mr. Reed lives in a smart house. He [doesn’t have to use|use] a key, because the door knows his face. The lights go on by themselves, so his visitors [don’t have to look|look] for a button. The fridge orders the food, so Mr. Reed [doesn’t have to go|go] to the supermarket.\n\n“It’s great,” he says. “I [don’t have to do|do] anything!”\n\nBut when the internet is off, the door doesn’t open! His neighbors have an old house and an old key. They [don’t have to worry|worry] about the internet.', extra: ['doesn’t have to look', 'doesn’t have to worry'] },
    { title: 'A School in the Forest', image: 'forest-school', text: 'Elif’s school is in a forest. The pupils [don’t have to sit|sit] on chairs, because there are no chairs! Elif [doesn’t have to carry|carry] a heavy bag. She only has a notebook and a pencil.\n\nThey [don’t have to wear|wear] a uniform, but they need warm clothes and boots. The teacher [doesn’t have to ring|ring] a bell, because a bird sings at ten o’clock every day!\n\nHer friends in the city love the idea. “You [don’t have to ask|ask] for fresh air,” they say. “You’re so lucky!”', extra: ['doesn’t have to sit', 'don’t have to rings'] },
    { title: 'Don’t Worry, Ana!', text: 'Ana has a piano concert on Saturday, and she is nervous. “You [don’t have to be|be] perfect,” says her teacher. “And you [don’t have to play|play] fast. Slow music is beautiful, too.”\n\n“Your song is short, so you [don’t have to remember|remember] a lot,” says Mia. Ana’s mom has good news, too: Ana [doesn’t have to wear|wear] a new dress. The blue one is fine.\n\nOn Saturday, Ana makes one small mistake, but nobody hears it. Her teacher [doesn’t have to say|say] anything. Her big smile says it all!', extra: ['doesn’t have to be', 'don’t have to say'] },
    { title: 'The No-Plan Holiday', text: 'Mia’s family is on a “no-plan holiday”. Nobody looks at a clock. The children [don’t have to go|go] to bed at nine. Mom [doesn’t have to read|read] her emails. Dad loves cooking, but he [doesn’t have to cook|cook] here, because the hotel makes all the meals.\n\nThere is a swimming lesson at eleven. The children [don’t have to join|join] it, but they do, because the teacher is funny.\n\n“The beach or the mountains?” asks Sam. “We [don’t have to choose|choose],” says Mom. “We have a whole week. Let’s do both!”', extra: ['doesn’t have to join', 'don’t have to cook'] }
  ],
  'dont-talk': [
    { title: 'Party Plans', talk: [['Ana', '[Do I have to wear|I / wear] a costume to your party, Leo?'], ['Leo', 'No, [you don’t|✗]. Jeans are fine.'], ['Ana', 'And Sam? [Does he have to bring|he / bring] his guitar?'], ['Leo', 'No, [he doesn’t|✗]. My uncle has one.'], ['Ana', 'What about food?'], ['Leo', 'You [don’t have to cook|cook] anything. Mom is making pizza!']], extra: ['you haven’t', 'does he has to bring'] },
    { title: 'To the Market', talk: [['Mia', 'Let me take your bags, Grandma!'], ['Grandma', 'Thank you, but you [don’t have to carry|carry] them. They’re empty!'], ['Mia', '[Do we have to take|we / take] the bus?'], ['Grandma', 'No, [we don’t|✗]. The market is very near.'], ['Mia', 'And Grandpa?'], ['Grandma', 'He’s watching football. He [doesn’t have to come|come] with us.'], ['Mia', 'OK. You [don’t have to hurry|hurry], Grandma. We have all morning.']], extra: ['we doesn’t', 'don’t have to come'] },
    { title: 'Questions about Homework', talk: [['Sam', 'Ms. Rosa, [do we have to write|we / write] a long text?'], ['Ms. Rosa', 'No, [you don’t|✗]. Five sentences are enough.'], ['Sam', '[Does it have to be|it / be] about animals?'], ['Ms. Rosa', 'No, [it doesn’t|✗]. You choose the topic.'], ['Sam', 'And the pictures?'], ['Ms. Rosa', 'You [don’t have to draw|draw] them. Photos are fine, too.']], extra: ['it hasn’t', 'does we have to write'] },
    { title: 'At the Hotel', talk: [['Dad', 'What time [do we have to leave|we / leave] the room?'], ['Woman', 'At twelve. So you [don’t have to get|get] up early.'], ['Mia', '[Do I have to make|I / make] my bed?'], ['Woman', 'Ha ha! No, [you don’t|✗]. That’s our job.'], ['Dad', 'And breakfast?'], ['Woman', 'It’s free. You [don’t have to pay|pay] for it.']], extra: ['you haven’t', 'doesn’t have to pay'] },
    { title: 'Mia’s New Glasses', talk: [['Leo', '[Do you have to wear|you / wear] your new glasses all day, Mia?'], ['Mia', 'No, [I don’t|✗]. Only in class.'], ['Leo', 'My dad has glasses, too. But he [doesn’t have to wear|wear] them outside.'], ['Mia', '[Does he have to clean|he / clean] them every day?'], ['Leo', 'No, [he doesn’t|✗]. But he does it ten times a day!']], extra: ['don’t have to wear', 'I haven’t'] }
  ],
  'dont-chart': [
    { title: 'Packing for Camp', card: 'fill-camplist', list: ['The camp cook makes all the meals, so we [don’t have to bring|bring] food.', 'There are ten big tents. Sam [doesn’t have to carry|carry] his own.', 'The nights are cold. Everybody [has to pack|pack] a jacket.', 'We walk a lot, so we [have to wear|wear] good shoes.', 'There are no beds. Mia [has to sleep|sleep] in a sleeping bag.'], extra: ['don’t have to wear', 'have to sleeps'] },
    { title: 'A Job for Zoe', card: 'fill-dogs', list: ['Zoe [has to walk|walk] two big dogs.', 'She [doesn’t have to work|work] on Tuesday.', 'She [doesn’t have to feed|feed] the dogs. The owner gives them food.', 'When they are dirty, she [doesn’t have to wash|wash] them.', 'New dog walkers [don’t have to worry|worry]. No experience is OK.'], extra: ['has to feed', 'don’t have to work'] },
    { title: 'Is It Necessary?', card: 'fill-club', list: ['On Monday, every player [has to come|come].', 'Sam is tired on Wednesday. He [doesn’t have to go|go] to the extra training.', 'On Monday, the players [don’t have to wear|wear] the team shirt.', 'But on Friday, they [have to wear|wear] it.', 'Parents [don’t have to watch|watch] the match, but they love it.'], extra: ['don’t have to go', 'has to wear'] },
    { title: 'Mia’s School, Leo’s School', card: 'fill-schools', list: ['Mia goes to Hill School. She [doesn’t have to wear|wear] a uniform.', 'Leo goes to Green School. He [has to wear|wear] one every day.', 'Mia and her friends [don’t have to eat|eat] lunch at school.', 'But they [have to do|do] homework every day.', 'It is Monday evening, and Leo is free. He [doesn’t have to do|do] homework today.'], extra: ['don’t have to wear', 'has to do'] },
    { title: 'A Family at the Museum', card: 'fill-museum', list: ['Mom and Dad [have to buy|buy] tickets.', 'Ana is nine, so she [doesn’t have to pay|pay].', 'Dad has a big backpack. He [has to leave|leave] it at the desk.', 'Ana’s bag is very small. She [doesn’t have to leave|leave] it there.', 'They [don’t have to follow|follow] the guide, but they want to.'], extra: ['doesn’t have to buy', 'have to pays'] }
  ],
  'dont-halves': [
    { title: 'so …', list: ['It’s Saturday, so [we don’t have to go to school].', 'Mia has a bus card, so [she doesn’t have to buy a ticket].', 'Dad is cooking tonight, so [Mom doesn’t have to make dinner].', 'The dog is clean, so [I don’t have to wash it].', 'Our classroom is on the ground floor, so [we don’t have to use the stairs].'], extra: ['she don’t have to buy a ticket'] },
    { title: 'You Have a Choice!', list: ['You don’t have to sing. [Just listen to the music.]', 'You don’t have to finish today. [Tomorrow is fine.]', 'You don’t have to call me. [A short message is enough.]', 'You don’t have to eat meat. [There is a salad, too.]', 'You don’t have to walk. [We have a car.]'], extra: ['It is a rule for everyone.'] },
    { title: 'Animals and Other Lucky People', list: ['Babies have no teeth, so they [don’t have to brush them].', 'A snail carries its house, so it [doesn’t have to build one].', 'Birds have wings, so they [don’t have to buy plane tickets].', 'The king has a cook, so he [doesn’t have to make his own dinner].', 'Cats clean themselves, so they [don’t have to take a bath].'], extra: ['don’t have to build one'] },
    { title: 'Questions and Answers', list: ['Does Leo have to wear a tie? — [No, he doesn’t. A shirt is fine.]', 'Do we have to print our tickets? — [No, you don’t. Show them on your phone.]', 'Do the twins have to share a room? — [No, they don’t. There are three bedrooms.]', 'Do I have to speak first? — [No, you don’t. Mia wants to start.]', 'Does your mom have to work tonight? — [No, she doesn’t. She is free.]'], extra: ['No, he hasn’t.'] }
  ],
  'dont-who': [
    { title: 'Who Is It?', card: 'who-days', list: ['She has to wear a uniform, but she doesn’t have to take the bus. It’s [Mia].', 'He doesn’t have to do homework. It’s [Sam].', 'She doesn’t have to wear a uniform, but she has to take the bus. It’s [Ana].', 'He doesn’t have to wear a uniform, and he doesn’t have to take the bus. It’s [Leo].'] },
    { title: 'What Is It?', list: ['You don’t have to charge it. You only turn the pages. It’s a [book].', 'You don’t have to walk it, but you have to feed it. It says “Meow!” It’s a [cat].', 'You don’t have to cook it. You eat it cold, with tomatoes in it. It’s a [salad].', 'You don’t have to buy gas for it. You use your legs. It’s a [bike].', 'You don’t have to pay for it. It is up in the sky every day. It’s the [sun].'], extra: ['car'] },
    { title: 'Lucky You!', list: ['He doesn’t have to open doors. He goes through them! He’s a [ghost].', 'She doesn’t have to walk. Everybody carries her. She’s a [baby].', 'He doesn’t have to cook or clean. He lives in a castle. He’s a [king].', 'It doesn’t have to eat or sleep. It only needs a battery. It’s a [robot].', 'She doesn’t have to use the stairs. She flies on her broom. She’s a [witch].'], extra: ['doctor'] }
  ],

  // ---------- all the rules together ----------
  'mixed-text': [
    { title: 'A Note for Zoe', text: 'Dear Zoe,\n\nThank you for looking after the children tonight. They [have to go|go] to bed at nine. They [can’t watch|watch] TV after eight, because then they don’t sleep well. Leo is always hungry. He [can have|have] some fruit, but no sweets!\n\nYou [don’t have to wash|wash] the dishes. I do that in the morning. Pepper is outside. It [has to come|come] in before ten, because it’s cold.\n\nIf there is a problem, you [can call|call] us at any time.\n\nThank you! Mom', extra: ['can’t call', 'don’t have to watch'] },
    { title: 'The Night Train', text: 'Our train leaves at ten at night, and we are very excited. We [have to show|show] our tickets at the door. Each room has four beds. Sam and I are small, so we [can sleep|sleep] in the top beds. Grandma’s knees hurt, so she [can’t climb|climb] the ladder. She takes the bottom bed.\n\nWe [don’t have to bring|bring] pillows, because they are on the beds. After eleven, people [can’t make|make] noise.\n\nIn the morning, breakfast comes to our room, so Dad [doesn’t have to cook|cook]!', extra: ['can’t show', 'have to makes'] },
    { title: 'Zookeeper for a Day', text: 'Today, Mia is a zookeeper! First, she [has to put|put] on green boots. She [can feed|feed] the rabbits if she wants to, and she loves it. But she [can’t go|go] near the tigers. That is a job for adults.\n\nThe penguins eat at eleven, so Mia [has to be|be] on time. She [doesn’t have to clean|clean] the monkey house, because Mr. Bell does that before breakfast.\n\n“[Can I come|I / come] again tomorrow?” asks Mia.', extra: ['can’t feed', 'has to clean'] },
    { title: 'A Game for Two', text: 'Sam has a new video game. It is for two people, so he [can’t play|play] it alone. “Mia, [can you help|you / help] me?” “Sorry, I [have to finish|finish] my project first,” says Mia. “It’s for tomorrow.”\n\nLeo is free. “You [don’t have to bring|bring] any games,” says Sam on the phone. “I have a great one. Just come!”\n\nAt eight, Dad opens the door. “Sorry, boys. It’s late, and Leo [has to go|go] home now. But he [can come|come] back tomorrow.”', extra: ['doesn’t have to go', 'can’t come'] },
    { title: 'Cooking Club', text: 'Hi cooks!\n\nTomorrow we are making soup. Everybody [has to wear|wear] an apron. It’s a club rule. You [can’t use|use] the big knives without an adult. You [don’t have to buy|buy] vegetables, because the school garden is full of them.\n\nAna [can’t eat|eat] onions, so we are making one soup without them. There is a lot of soup, so you [can invite|invite] a friend.\n\nAt the end, we [have to wash|wash] all the pots. Sorry!\n\nChef Leo', extra: ['can’t invite', 'doesn’t have to wear'] },
    { title: 'First Day on Skis', text: 'It is our first day in the mountains. Ana’s town is full of snow every winter, so she [can ski|ski] very well. I’m new, so I [have to take|take] lessons.\n\nMy teacher is great. “You [don’t have to go|go] fast,” he says. “Slow is good.” Beginners [can’t use|use] the black slope, because it is too dangerous for them. And everybody [has to wear|wear] a helmet. It’s the rule.\n\nIn the evening, we are tired, but happy. We [can sit|sit] by the fire and drink hot chocolate.', extra: ['doesn’t have to wear', 'can’t sit'] }
  ],
  'mixed-sort': [
    { title: 'At the Cinema', list: ['You [have to] buy a ticket before the film.', 'You [can’t] talk on the phone during the film.', 'You [can] eat popcorn if you are hungry.', 'You [don’t have to] wear special clothes. Jeans are fine.', 'A small child [has to] sit with an adult. It’s the rule.', 'A baby [doesn’t have to] pay. It’s free for babies.'] },
    { title: 'In the Exam Room', image: 'quiz', list: ['We [have to] write our names at the top. It’s important!', 'We [can’t] look at a friend’s answers.', 'We [can] go out when we finish.', 'We [don’t have to] start with question one. Any order is fine.', 'Ms. Rosa [has to] watch the clock for us.', 'She [doesn’t have to] read the questions to us. We do it ourselves.'] },
    { title: 'On the Plane', list: ['You [have to] wear your seat belt when the plane leaves.', 'You [can’t] open the door in the air!', 'You [can] watch a film. There are hundreds of them.', 'You [don’t have to] eat the food if you don’t like it.', 'The pilot [has to] talk to the airport in English.', 'The pilot [doesn’t have to] bring us drinks. Other people do that.'] },
    { title: 'A Night at Sam’s House', list: ['First, you [have to] ask your parents. My mom wants a “Yes” from them.', 'You [can] bring your favorite game. We love games!', 'We [can’t] make noise after eleven. The baby is sleeping.', 'You [don’t have to] bring a pillow. We have ten!', 'My dad [has to] get your parents’ phone number, just in case.', 'Your mom [doesn’t have to] drive you home. You live next door!'] }
  ]
};

const FULL = 'Read the whole text first. Then look at the words before and after each gap.';
export const CLOZE_HINTS = {
  'can-text': `${FULL} Possible or OK → can. Not possible or not OK → can’t.`,
  'can-talk': 'A question starts with Can. A short answer has can or can’t in it.',
  'can-chart': 'Find the person or the animal in the card: ✓ can, ✗ can’t.',
  'can-halves': 'Read both halves together. Look for he, she, it, we and they.',
  'can-who': 'Read both parts of the clue: can and can’t.',
  'have-text': `${FULL} One person → has to. I, you, we, they → have to.`,
  'have-talk': 'Question: Do / Does + who + have to …? Short answer: do / does.',
  'have-chart': 'Find the job in the card. One person → has to. More people → have to.',
  'have-halves': 'Read both halves together. What is necessary?',
  'have-who': 'What does this person have to do? What do you have to do with this thing?',
  'dont-text': `${FULL} One person → doesn’t have to. I, you, we, they → don’t have to.`,
  'dont-talk': 'Question: Do / Does + who + have to …? Short answer: don’t / doesn’t.',
  'dont-chart': 'Read the card. Is it necessary? Then look at the person.',
  'dont-halves': 'Read both halves together. Look for he, she, it, we and they.',
  'dont-who': 'Think: what is not necessary for this person or this thing?',
  'mixed-text': `${FULL} Ask: Is it OK? Is it necessary?`,
  'mixed-sort': 'Is it a rule, a choice or a “No”? Then look at the person: has to or have to?'
};
