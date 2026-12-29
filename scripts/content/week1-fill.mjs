// Week 1 (Present Simple): fill-in activities of many kinds. A gap is [answer|cue]; every list goes from easy to harder.
export const FILLS = {
  clues: [
    ['Mia is a vegetarian, so she ___ meat.', 'doesn’t eat', ['don’t eat', 'eats'], 'What does a vegetarian not do? Then look at “she”.'],
    ['My uncle is a pilot. He ___ to ten different countries every month.', 'flies', ['fly', 'flys'], 'fly + he: what happens to the y?'],
    ['“___ your parents speak English?” “Yes, they do.”', 'Do', ['Does', 'Are'], 'Look at “parents” and at the short answer.'],
    ['Penguins ___ in trees. They live on the ice.', 'don’t live', ['doesn’t live', 'live'], 'One penguin or many?'],
    ['Our school bus ___ at eight, so we have to be there on time.', 'leaves', ['leave', 'leavs'], 'our school bus = it'],
    ['“Does Leo wear glasses?” “Yes, but he ___ them for football.”', 'doesn’t wear', ['don’t wear', 'doesn’t wears'], 'but → the opposite. After doesn’t: the base verb.'],
    ['Sam ___ his teeth twice a day, so his dentist is happy.', 'brushes', ['brushs', 'brush'], 'brush ends in -sh.'],
    ['My friends and I ___ the same music, so we go to concerts together.', 'like', ['likes', 'doesn’t like'], 'my friends and I = we'],
    ['“What time ___ the library close?” “At six.”', 'does', ['do', 'is'], 'the library = it. There is a verb: close.'],
    ['The baby ___ when she is hungry. Everybody in the street hears her!', 'cries', ['crys', 'cry'], 'cry + she: what happens to the y?'],
    ['We ___ our car in the city. We always take the bus.', 'don’t use', ['doesn’t use', 'use'], 'Do they take the car or the bus?'],
    ['Ms. Rosa ___ English, but she speaks Spanish at home.', 'teaches', ['teachs', 'teach'], 'teach ends in -ch.'],
    ['“Do cats like water?” “Most cats ___. They hate it!”', 'don’t', ['doesn’t', 'aren’t'], 'A Do question → a do answer.'],
    ['This shop ___ on Sundays, so buy your bread on Saturday.', 'doesn’t open', ['don’t open', 'opens'], 'Why do we buy bread on Saturday?'],
    ['“How ___ you go to school?” “On foot.”', 'do', ['does', 'are'], 'Look at “you”. There is a verb: go.'],
    ['Water ___ at 100 degrees.', 'boils', ['boil', 'boiles'], 'water = it'],
    ['My brother ___ his homework in the morning, five minutes before school!', 'does', ['do', 'dos'], 'my brother = he'],
    ['“___ your grandpa have a phone?” “Yes, but he never uses it!”', 'Does', ['Do', 'Is'], 'your grandpa = he. There is a verb: have.'],
    ['Leo and his sister share a room, but they ___ the same things. She loves pink, and he hates it.', 'don’t like', ['doesn’t like', 'like'], 'Do they agree?'],
    ['“Who ___ breakfast in your family?” “My dad.”', 'makes', ['make', 'does make'], 'Who + verb with -s. No do / does here.']
  ]
};
// The verb for “write it yourself”, in the same order.
export const BASES = ['eat', 'fly', '', 'live', 'leave', 'wear', 'brush', 'like', '', 'cry', 'use', 'teach', '', 'open', '', 'boil', 'do', '', 'like', 'make'];
export const FILL_CARDS = {
  'fill-hobbies': { title: 'Free time', lines: [{ mark: 'yes', text: 'Mia: read comics, play chess' }, { mark: 'no', text: 'Mia: watch TV' }, { mark: 'yes', text: 'Tom: watch football on TV' }, { mark: 'no', text: 'Tom: play chess' }] },
  'fill-animals': { title: 'Animal facts', lines: [{ mark: 'yes', text: 'Rabbits: eat grass' }, { mark: 'no', text: 'Rabbits: eat meat' }, { mark: 'yes', text: 'Owl: hunt at night' }, { mark: 'yes', text: 'Giant panda: eat bamboo, 12 hours a day' }, { mark: 'no', text: 'Giant panda: sleep all winter' }, { mark: 'yes', text: 'Bees: make honey, work in big families' }] },
  'fill-sunday': { title: 'Leo’s Sunday', text: '9:00 get up. 11:00 tennis with Dad. 1:00 lunch at Grandma’s house, with Dad. 8:00 homework!' },
  'fill-club': { title: 'Chess Club', text: 'We meet on Monday and Thursday at 4:00. Teacher: Mr. Bell. Bring a snack. The club is free!' }
};
export const CLOZES = {
  text: [
    { title: 'My Grandma', image: 'visit-grandma', text: 'My grandma [teaches|teach] English in a small village. She [has|have] twelve chickens and one lazy cat. Every morning, she [gets|get] up at six and [feeds|feed] the chickens.\n\nThe cat [doesn’t help|not / help]. It [sleeps|sleep] on the sofa all day!', extra: ['don’t help', 'teach'] },
    { title: 'Mr. Hill, the Firefighter', text: 'Mr. Hill is a firefighter. He [drives|drive] a big red truck. He [doesn’t work|not / work] in an office. When the bell rings, he [runs|run] to the truck. He and his team [wear|wear] heavy coats and helmets.\n\nMr. Hill’s children [don’t see|not / see] him every night, because he sometimes works until morning. But on Sundays, he [makes|make] pancakes for them!', extra: ['doesn’t see', 'wears'] },
    { title: 'A Very Strange School', text: 'At our school, the lessons [start|start] at ten o’clock at night! We [don’t use|not / use] lamps, because we [see|see] very well in the dark. Our teacher, Mr. Hoot, [flies|fly] into the classroom through the window. He [doesn’t like|not / like] noise.\n\nAt six in the morning, we [go|go] home and sleep. Who are we? We are owls!', extra: ['doesn’t use', 'starts'] },
    { title: 'An Email from Tom', text: 'Hi Sam!\n\nI’m your new pen friend. I [come|come] from Canada, and I [have|have] two brothers. My big brother and I [play|play] ice hockey every weekend, and we love it. My mom [takes|take] us to the match in her old car. My little brother [doesn’t play|not / play]. He is only three!\n\nWhat about you? [Do you like|you / like] sports?\n\nTom', extra: ['Does you like', 'don’t play'] },
    { title: 'The Baker', text: 'Leo’s dad is a baker, so he [goes|go] to bed at eight and [gets|get] up at three. Leo and his mom [hear|hear] the door, but they [don’t open|not / open] their eyes.\n\nThe first people [come|come] at six. They want warm bread. But Dad never eats bread at home. “[Do you know|you / know] why?” he asks. “I [see|see] bread all day!”', extra: ['doesn’t open', 'comes'] },
    { title: 'Poor Pepper!', text: 'Pepper the cat [eats|eat] breakfast with Mia at seven. At ten, Pepper [visits|visit] Mrs. Hill next door, and she [gives|give] it some fish. After lunch, two students upstairs [share|share] their chicken with Pepper.\n\nIn the evening, Pepper sits in front of Dad and cries. “Poor Pepper!” says Dad. “[Does anyone feed|anyone / feed] this cat?” Dad [doesn’t know|not / know] the truth!', extra: ['Do anyone feed', 'don’t know'] }
  ],
  talk: [
    { title: 'New at School', image: 'walk-to-school', talk: [['Zoe', 'Hi! [Do you live|you / live] near here?'], ['Leo', 'Yes, [I do|✓]. I [walk|walk] to school. And you?'], ['Zoe', 'I live far away, so I [take|take] the bus. [Does your sister go|your sister / go] to this school, too?'], ['Leo', 'Yes, she does. She’s in class 5B.']], extra: ['Do your sister go', 'I am'] },
    { title: 'At the Doctor’s', talk: [['Doctor', 'What [do you eat|you / eat] for breakfast, Leo?'], ['Leo', 'I [don’t eat|not / eat] in the morning. I’m not hungry.'], ['Doctor', 'And [does your brother have|your brother / have] breakfast?'], ['Leo', 'Yes, [he does|✓]. He [has|have] eggs and milk every day.'], ['Doctor', 'Your brother is right! Breakfast gives you energy.']], extra: ['do your brother have', 'he is'] },
    { title: 'A Birthday Present', talk: [['Sam', 'It’s Ana’s birthday on Friday. What [does she like|she / like]?'], ['Mia', 'She [loves|love] all animals, and she [plays|play] the guitar.'], ['Sam', '[Does she have|she / have] a guitar book?'], ['Mia', 'Yes, [she does|✓]. She has ten! But she [doesn’t have|not / have] a bag for her guitar.'], ['Sam', 'Great idea!']], extra: ['does she likes', 'don’t have'] },
    { title: 'The New Neighbors', talk: [['Mia', 'We have new neighbors. They’re from Spain.'], ['Leo', '[Do they speak|they / speak] English?'], ['Mia', 'Yes, [they do|✓]. The woman [teaches|teach] Spanish at our school.'], ['Leo', '[Do they have|they / have] any children?'], ['Mia', 'No, [they don’t|✗]. But they have a very big dog. It [barks|bark] all night!']], extra: ['Does they have', 'teach'] },
    { title: 'A Robot for Sale', talk: [['Sam', '[Does this robot clean|this robot / clean] the house?'], ['Seller', 'Yes, [it does|✓]. And it [makes|make] coffee.'], ['Sam', 'How many hours a day [does it work|it / work]?'], ['Seller', 'Twenty-four! Robots [don’t get|not / get] tired.'], ['Sam', 'Wow! And [does it do|it / do] homework?'], ['Seller', 'No, [it doesn’t|✗]. Sorry!']], extra: ['do it work', 'doesn’t get'] }
  ],
  chart: [
    { title: 'Mia and Tom', card: 'fill-hobbies', list: ['Mia and her dad have a chess board. She [plays|play] every Saturday.', 'She [doesn’t watch|not / watch] TV, because she [reads|read] comics in the evening.', 'Tom [watches|watch] every big match on TV.', '“A game of chess, Tom?” “Sorry, I [don’t play|not / play] chess.”'], extra: ['watchs', 'doesn’t play'] },
    { title: 'Do You Know These Animals?', card: 'fill-animals', list: ['Rabbits love grass, but they [don’t eat|not / eat] meat.', 'An owl [hunts|hunt] at night, when it is dark.', 'A giant panda [eats|eat] bamboo for twelve hours a day!', 'Some bears sleep all winter, but a giant panda [doesn’t sleep|not / sleep] all winter.', 'Bees [make|make] honey.', '“[Do bees work|bees / work] alone?” “No, they work in big families.”'], extra: ['makes', 'doesn’t eat'] },
    { title: 'A Busy Sunday', hint: 'Find the time or the person in the card. Leo = he. Leo and Dad = they.', card: 'fill-sunday', list: ['Leo [gets up|get up] at nine on Sundays.', 'In the morning, he [plays|play] tennis with his dad.', 'Then they [have|have] lunch with Grandma.', '“When [does Leo do|Leo / do] his homework?” “At eight in the evening!”', 'So he [doesn’t have|not / have] much time for TV.'], extra: ['do Leo do', 'don’t have'] },
    { title: 'Questions about the Club', hint: 'Read the answer first. Then find the fact in the card. The club = it → does. I / we → do.', card: 'fill-club', list: ['“When [does the club meet|the club / meet]?” “On Monday and Thursday.”', '“Who [teaches|teach] you?” “Mr. Bell.”', '“[Do we pay|we / pay] for the club?” “No, it’s free.”', '“What [do I bring|I / bring]?” “A snack.”', '“[Does it start|it / start] at five?” “No, at four!”'], extra: ['do the club meet', 'does I bring'] }
  ],
  halves: [
    { title: 'Who does what?', list: ['A dentist [looks after your teeth].', 'Bees [make honey].', 'A pilot [flies planes].', 'Firefighters [put out fires].', 'A vet [helps sick animals].'], extra: ['fly planes'] },
    { title: 'but …', list: ['Penguins are birds, but [they don’t fly].', 'Tom has a bike, but [he doesn’t ride it in the rain].', 'We live near the sea, but [we don’t swim in winter].', 'Mia loves dogs, but [she doesn’t have one].', 'My phone is very old, but [it still works].'], extra: ['she don’t have one'] },
    { title: 'because …', list: ['Tom is always late because [he gets up at half past eight].', 'Dad doesn’t need a car because [he works at home].', 'We know all the songs because [we listen to them every day].', 'The twins speak Turkish at home because [their mom is from Ankara].', 'I don’t eat nuts because [they make me ill].'], extra: ['he get up at half past eight'] },
    { title: 'Questions and Answers', list: ['Do you walk to school? — [No, I don’t. I take the bus.]', 'Does Ana play the guitar? — [Yes, she does. She’s very good!]', 'Do your parents work on Saturday? — [No, they don’t. We go to the park together.]', 'Does Sam like fish? — [No, he doesn’t. He eats chicken.]', 'Does your phone take good photos? — [Yes, it does. Look at this one!]'], extra: ['Yes, she do. She’s very good!'] }
  ],
  who: [
    { title: 'What’s My Job?', list: ['She drives a red truck and wears a helmet. She’s a [firefighter].', 'He looks after sick people in a hospital. He’s a [nurse].', 'She flies all over the world, but she doesn’t have wings. She’s a [pilot].', 'He gets up at three and makes bread. He’s a [baker].', 'She works at a school and checks our homework. She’s a [teacher].'], extra: ['farmer'] },
    { title: 'Which Animal Is It?', list: ['It gives us milk, and it eats grass. It’s a [cow].', 'It has a long neck, and it eats leaves from tall trees. It’s a [giraffe].', 'It doesn’t have legs, but it moves fast. It’s a [snake].', 'It jumps, and it carries its baby in a pocket. It’s a [kangaroo].', 'It sleeps upside down, and it flies at night. It’s a [bat].'], extra: ['lion'] },
    { title: 'What Is It?', list: ['It has four legs, but it doesn’t walk. You eat on it. It’s a [table].', 'It has hands, but it doesn’t have fingers. It tells the time. It’s a [clock].', 'It has teeth, but it doesn’t bite. You use it for your hair. It’s a [comb].', 'It has a lot of keys, but it doesn’t open doors. It makes music. It’s a [piano].', 'It travels all over the world, but it stays in one corner of a letter. It’s a [stamp].'], extra: ['phone'] }
  ]
};
export const CLOZE_HINTS = {
  text: 'Read the whole text first. Who does it? he / she / it → verb + s. I / you / we / they → no -s.',
  talk: 'Question: Do / Does + who + verb. Short answer: do / does.',
  chart: 'Find the fact in the card. ✓ = yes. ✗ = don’t / doesn’t.',
  halves: 'Read both halves together. Look for he, she, it, we and they.',
  who: 'Read the whole clue. The second part helps you most.'
};
