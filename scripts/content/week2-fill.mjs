// Week 2 (Present Continuous): fill-in activities of many kinds. A gap is [answer|cue]; every list goes from easy to harder.
export const FILLS = {
  clues: [
    ['Shh! The baby ___.', 'is sleeping', ['are sleeping', 'is sleep'], 'the baby = he or she. am / is / are + -ing'],
    ['Take an umbrella! It ___.', 'is raining', ['is rain', 'are raining'], 'it → am, is or are? Then -ing.'],
    ['“Where are the boys?” “In the garden. They ___ football.”', 'are playing', ['is playing', 'are play'], 'they → am, is or are?'],
    ['Mia ___ TV. The TV is off!', 'isn’t watching', ['is watching', 'aren’t watching'], 'The TV is off. Is she watching it?'],
    ['“___ you listening to me, Sam?” “Sorry! Say it again, please.”', 'Are', ['Is', 'Do'], 'There is a verb with -ing: listening.'],
    ['Look at Dad! He ___ on the ice, and he’s very good!', 'is skating', ['is skateing', 'is skate'], 'skate + ing: what happens to the e?'],
    ['I can’t open the door now. I ___ a shower.', 'am taking', ['is taking', 'am take'], 'I → am, is or are?'],
    ['The bus ___, so sit down again.', 'isn’t coming', ['aren’t coming', 'is coming'], 'Why do we sit down again?'],
    ['“Is Leo doing his homework?” “No, he ___.”', 'isn’t', ['doesn’t', 'aren’t'], 'An Is question → an is answer.'],
    ['Run! The train ___!', 'is leaving', ['is leaveing', 'are leaving'], 'leave + ing: what happens to the e?'],
    ['“What ___ your parents doing?” “They’re painting my room.”', 'are', ['is', 'do'], 'your parents = they. There is a verb with -ing.'],
    ['The children are very quiet. They ___ anything. They’re reading.', 'aren’t saying', ['are saying', 'isn’t saying'], 'Quiet children: do they talk?'],
    ['Our team ___! It’s 3–0, and there are two minutes left.', 'is winning', ['is wining', 'are win'], 'win: one short vowel + one letter → double it.'],
    ['“Why ___ Ana wearing a coat in the house?” “Because the window is open.”', 'is', ['are', 'does'], 'Ana = she. There is a verb with -ing.'],
    ['Don’t turn off the computer! I ___ it.', 'am using', ['am useing', 'are using'], 'use + ing: what happens to the e?'],
    ['“Are you two fighting?” “No, we ___. We’re dancing!”', 'aren’t', ['don’t', 'isn’t'], 'An Are question → an are answer.'],
    ['The dog ___ in the lake, and all the ducks are flying away.', 'is swimming', ['is swiming', 'are swimming'], 'swim: one short vowel + one letter → double it.'],
    ['My cousins are on holiday, so they ___ a uniform today.', 'aren’t wearing', ['are wearing', 'isn’t wearing'], 'Is there school on holiday?'],
    ['Something smells terrible! ___ burning?', 'Is the cake', ['Does the cake', 'Are the cake'], 'A question: Is comes before the name.'],
    ['“Who ___ that noise?” “It’s Leo. He’s learning the drums.”', 'is making', ['are making', 'makes is'], 'Who + is + -ing']
  ]
};
// The verb for “write it yourself”, in the same order.
export const BASES = ['sleep', 'rain', 'play', 'watch', '', 'skate', 'take', 'come', '', 'leave', '', 'say', 'win', '', 'use', '', 'swim', 'wear', 'the cake', 'make'];
export const FILL_CARDS = {
  'fill-park': { title: 'At the park now', lines: [{ mark: 'yes', text: 'Mia: ride her bike' }, { mark: 'no', text: 'Mia: wear a helmet' }, { mark: 'yes', text: 'Sam and Leo: fly a kite' }, { mark: 'yes', text: 'Grandpa: feed the ducks' }, { mark: 'no', text: 'Pepper: sleep' }] },
  'fill-rooms': { title: 'Who is where?', text: 'Kitchen: Mom and Leo, a big cake. Bathroom: Dad, a shower. Living room: the twins, a cartoon on TV. Bedroom: Ana, music and headphones.' },
  'fill-world': { title: 'One world, one moment', text: 'London, 10:00 – Emma, math lesson. Istanbul, 13:00 – Elif, lunch. Tokyo, 19:00 – Yuki and Ken, TV. New York, 5:00 – Jack, in bed.' },
  'fill-spot': { title: 'Two pictures', text: 'Picture A: the girl (read), the boy (draw), two dogs (run). Picture B: the girl (sleep), the boy (draw), two dogs (sit under the table).' }
};
export const CLOZES = {
  text: [
    { title: 'A Photo from the Beach', text: 'Look at this photo! We [are sitting|sit] on the beach. Mom [is reading|read] a book under the umbrella. Dad [isn’t swimming|not / swim]. He [is sleeping|sleep] in the sun, and his face is red!\n\nMy brothers [are building|build] a castle. A big wave [is coming|come]. Oh no!', extra: ['am reading', 'is building'] },
    { title: 'A Message from the Bus', text: 'Hi Mom!\n\nI [am writing|write] this on the school bus. We [are going|go] to the museum. It [is raining|rain], so everyone is wet. Ms. Rosa [is counting|count] us again! Leo and Sam [aren’t sitting|not / sit] in their seats, so she isn’t happy.\n\nAna [is eating|eat] her lunch now. It’s only nine o’clock!\n\nLove, Mia', extra: ['am going', 'isn’t sitting'] },
    { title: 'Live from the Stadium', image: 'sp-goal', text: 'Good evening, everybody! It’s 2–2, and there is one minute left. Sam [is running|run] very fast with the ball. Two players [are following|follow] him. The fans [are shouting|shout] his name!\n\nWait! He [is falling|fall] … No, he [isn’t stopping|not / stop]! GOAL!\n\nLook at his team. They [are jumping|jump] up and down!', extra: ['is shouting', 'doesn’t stopping'] },
    { title: 'The Noisy House', text: 'I [am trying|try] to study, but it is impossible! My sister [is playing|play] the drums. Dad [is fixing|fix] the door with a hammer. In the garden, two dogs [are barking|bark].\n\n“What [are you doing|you / do]?” asks Mom. “I [am looking|look] for a quiet place,” I say. “Try the bathroom!”', extra: ['is barking', 'you are doing'] },
    { title: 'The Robot Cook', text: '“Is dinner ready?” asks Dad. “Not yet. The robot [is making|make] soup,” says Mia. But there is a problem. The robot [isn’t using|not / use] water. It [is putting|put] orange juice in the pot! The onions [are burning|burn], and black smoke [is coming|come] out of the kitchen.\n\n“Stop!” says Dad. “What [are you cooking|you / cook]?” “Orange soup,” says the robot. “Do you want some?”', extra: ['is burning', 'aren’t using'] },
    { title: 'Detective Fox', text: 'It’s midnight. Detective Fox [is standing|stand] behind a tree. A man in a black coat [is walking|walk] to the museum. He [isn’t carrying|not / carry] a bag, but he has a key. Two cats [are watching|watch] him, too.\n\nNow he [is opening|open] the door. The detective jumps out. “Stop!”\n\n“Good evening,” says the man. “I’m the cleaner. Why [are you following|you / follow] me?”', extra: ['are opening', 'you are following'] }
  ],
  talk: [
    { title: 'A Birthday Cake', talk: [['Ana', 'Hi, Leo! What [are you doing|you / do]?'], ['Leo', 'I [am making|make] a cake for Mom. It’s her birthday.'], ['Ana', '[Is Sam helping|Sam / help] you?'], ['Leo', 'No, [he isn’t|✗]. He [is eating|eat] all the chocolate!']], extra: ['Are Sam helping', 'he doesn’t'] },
    { title: 'Hide-and-Seek', talk: [['Dad', 'It’s very quiet. [Are the children sleeping|the children / sleep]?'], ['Mom', 'No, [they aren’t|✗]. They [are playing|play] hide-and-seek.'], ['Dad', 'And where is Mia?'], ['Mom', 'Shh! She [is hiding|hide] behind your chair.'], ['Dad', 'And Sam? [Is he counting|he / count]?'], ['Mom', 'Yes, [he is|✓]. He’s at ninety-eight!']], extra: ['they don’t', 'is hideing'] },
    { title: 'A Call from Grandma', talk: [['Grandma', 'Is it cold there? [Is it snowing|it / snow]?'], ['Mia', 'Yes, [it is|✓]! Dad and I [are making|make] a snowman.'], ['Grandma', '[Are you wearing|you / wear] your warm coat?'], ['Mia', 'Yes, [I am|✓]. But Dad [isn’t wearing|not / wear] his hat.'], ['Grandma', 'Tell him to put it on!']], extra: ['Is you wearing', 'I do'] },
    { title: 'Before the Match', image: 'sp-gym', talk: [['Coach', 'Where is your team, Ana?'], ['Ana', 'Zoe and Emma [are getting|get] dressed. Leo [is looking|look] for his shoes.'], ['Coach', 'And Sam? [Is he coming|he / come]?'], ['Ana', 'Yes, he is. Look! He [is running|run] from the bus stop.'], ['Coach', 'And what [are those boys doing|those boys / do]?'], ['Ana', 'They [aren’t doing|not / do] anything. They’re the other team. They’re waiting for us!']], extra: ['is getting', 'are those boys do'] },
    { title: 'A Strange Call', talk: [['Police', 'Hello, police. What [is happening|happen]?'], ['Man', 'A monkey [is sitting|sit] in my kitchen!'], ['Police', '[Is it breaking|it / break] things?'], ['Man', 'No, [it isn’t|✗]. It [is washing|wash] the dishes with soap.'], ['Police', 'So what’s the problem?'], ['Man', 'It [isn’t drying|not / dry] them!']], extra: ['it doesn’t', 'are sitting'] }
  ],
  chart: [
    { title: 'A Sunny Afternoon', card: 'fill-park', list: ['Mia [is riding|ride] her bike, but she [isn’t wearing|not / wear] a helmet.', 'Sam and Leo [are flying|fly] a kite. It’s very high!', 'Grandpa [is feeding|feed] the ducks.', 'Pepper [isn’t sleeping|not / sleep]. It is looking at the ducks!'], extra: ['is flying', 'aren’t wearing'] },
    { title: 'Our House at Six O’clock', card: 'fill-rooms', list: ['Something smells good! Mom and Leo [are baking|bake] a cake.', 'Dad doesn’t hear the phone, because he [is taking|take] a shower.', 'The twins [are watching|watch] a cartoon.', 'Ana [is listening|listen] to music.', '“[Is Ana studying|Ana / study]?” “No, [she isn’t|✗].”'], extra: ['is watching', 'Are Ana studying'] },
    { title: 'What Are They Doing Now?', card: 'fill-world', list: ['It’s ten o’clock in London, and Emma [is studying|study] math.', 'In Istanbul, Elif [is having|have] lunch.', 'In Tokyo, Yuki and Ken [are watching|watch] TV.', 'In New York, it’s five in the morning, and Jack [is sleeping|sleep].', '“[Are Yuki and Ken eating|Yuki and Ken / eat] breakfast?” “No, it’s evening there!”'], extra: ['is watching', 'is studing'] },
    { title: 'Find the Differences', card: 'fill-spot', list: ['In Picture A, the girl [is reading|read].', 'In Picture B, she [isn’t reading|not / read] a book. She [is sleeping|sleep].', 'In Picture A, the dogs [are running|run].', 'In Picture B, they [are sitting|sit] under the table.', 'And the boy? He [is drawing|draw] in both pictures.'], extra: ['are siting', 'aren’t reading'] }
  ],
  halves: [
    { title: 'Look! Listen!', list: ['Look! The cat [is climbing the curtain].', 'Listen! Somebody [is singing in the shower].', 'Be careful! The cars [are coming fast].', 'Be quiet! The students [are taking an exam].', 'Hurry up! The train [is leaving].'], extra: ['are climbing the curtain'] },
    { title: 'so …', list: ['There is a good film on TV, so [we are sitting on the sofa].', 'The baby is sleeping, so [Mom is speaking quietly].', 'Sam is hungry, so [he is making a sandwich].', 'The bus isn’t coming, so [the children are walking to school].', 'I am cold, so [I am putting on my coat].'], extra: ['he is makeing a sandwich'] },
    { title: 'Short Answers', list: ['Is Sam doing his homework? — [No, he isn’t. He’s playing a game.]', 'Are the girls swimming? — [Yes, they are. The water is warm!]', 'Is it raining? — [Yes, it is. Take your umbrella.]', 'Are you using this pen? — [No, I’m not. Take it!]', 'Is your sister cooking? — [No, she isn’t. She’s ordering a pizza.]'], extra: ['No, he doesn’t. He’s playing a game.'] },
    { title: 'Why?', list: ['Why are you laughing? — [Because Leo is telling a funny story.]', 'Why is Dad wearing gloves? — [Because he is making a snowman.]', 'Why are the fans jumping? — [Because their team is winning.]', 'Why is Mia whispering? — [Because the baby is sleeping.]', 'Why aren’t you eating? — [Because my soup is too hot.]'], extra: ['Because he making a snowman.'] }
  ],
  who: [
    { title: 'What Are They Doing?', list: ['She is wearing a swimsuit, and she is moving her arms in the water. She is [swimming].', 'He is holding a brush, and there is blue on his shirt. He is [painting].', 'They are moving fast on the ice. They are [skating].', 'He is mixing eggs and milk in a bowl. He is [cooking].', 'Her eyes are closed, and she is dreaming. She is [sleeping].'], extra: ['driving'] },
    { title: 'Which Game Is It?', list: ['Ten players are running on a court. One is throwing the ball into a hoop. They’re playing [basketball].', 'Two players are standing on two sides of a net. They are holding rackets. They’re playing [tennis].', 'A player is kicking the ball, and the goalkeeper is jumping. They’re playing [football].', 'A boy is holding a bat. He is waiting for a small, hard ball. They’re playing [baseball].', 'Nobody is talking. Two people are looking at a board with 64 squares. They’re playing [chess].'], extra: ['volleyball'] },
    { title: 'Where Are They?', list: ['Sam is eating popcorn and looking at a big screen. He’s at the [cinema].', 'Mia is choosing a book, and nobody is talking. She’s at the [library].', 'Leo is looking at the lions. A monkey is taking his banana! He’s at the [zoo].', 'Dad is putting milk and eggs in his basket. He’s at the [supermarket].', 'Ana is opening her mouth, and a man is looking at her teeth. She’s at the [dentist’s].'], extra: ['airport'] }
  ]
};
export const CLOZE_HINTS = {
  text: 'Read the whole text first. I → am. he / she / it → is. you / we / they → are. Then verb + -ing.',
  talk: 'Question: Am / Is / Are + who + -ing. Short answer: am / is / are.',
  chart: 'Find the person in the card. One person → is. Two or more → are.',
  halves: 'Read both halves together. Look for he, she, it, we and they.',
  who: 'Make a picture in your head. What do you see?'
};
