// Week 4, the richer part: long stories, situations, "same meaning", riddles, long dialogues,
// free example sentences (many different patterns) and the notes of the Learn notebook pages.
// First option is always the right one here; the kit moves it to a random place.

// ===================== stories (90–130 words, eight questions each) =====================
export const STORIES = {
  'should-story-candy': {
    bank: 'should-story', title: 'Too Much Candy', image: 'g-candy',
    text: 'It is Friday night. Leo comes home from a party with a big bag of candy. “You should keep some for tomorrow,” says his sister. Leo laughs. He eats candy in the kitchen, on the sofa and even in bed. He doesn’t brush his teeth.\n\nOn Saturday morning, one side of Leo’s face hurts. He can’t eat his toast. “You should see the dentist,” says Mom.\n\nThe dentist looks at his teeth and finds a small hole. “You shouldn’t stop eating candy forever,” she says and smiles. “But you should eat it after a meal, not all day. And you should never go to bed without brushing!”\n\nAt home, Leo gives half of his candy to his sister. She doesn’t laugh. She hugs him.',
    questions: [
      ['What is the story about?', ['A boy who eats too much candy.', 'A girl who works as a dentist.', 'A family that goes to a party.'], 'Think about the whole story, not one line.'],
      ['What is his sister’s advice on Friday?', ['He should keep some candy for the next day.', 'He should give her all the candy.', 'He should go to the dentist.'], 'Read what she says in the first part.'],
      ['Why can’t Leo eat his toast?', ['He has a toothache.', 'The toast is too hot.', 'He is late for school.'], 'One side of his face hurts.'],
      ['What does the dentist find?', ['A small hole in a tooth.', 'A candy in his mouth.', 'A broken tooth.'], 'Read the third part.'],
      ['Can Leo eat candy again?', ['Yes, but after a meal.', 'No, never again.', 'Yes, all day.'], 'Read the dentist’s words again.'],
      ['What was Leo’s biggest mistake at night?', ['He went to bed without brushing his teeth.', 'He came home from a party.', 'He sat in the kitchen.'], 'The dentist says “never”.'],
      ['“She hugs him.” Who is “she”?', ['Leo’s sister.', 'The dentist.', 'Leo’s mom.'], 'Read the sentence before it.'],
      ['Which sentence is true about Leo at the end?', ['He listens to good advice now.', 'He is angry with his sister.', 'He wants more candy.'], 'What does he do with his candy?']
    ]
  },
  'should-story-match': {
    bank: 'should-story', title: 'The Big Match', image: 'h-leg',
    text: 'Tomorrow is the big football match, and Sam is the best player on the team. But today he falls off his bike, and now his leg hurts. “Don’t tell the coach,” Sam says to Ana. “I want to play!”\n\nAna thinks for a minute. “You should be honest,” she says. “Your leg is red, and you can’t run. If you play, it can get worse.”\n\nSam is sad, but he calls the coach. “Thank you for telling me,” says the coach. “You shouldn’t run for a week. But you should come tomorrow. The team needs you.”\n\nThe next day, Sam sits next to the coach. He shouts, claps and gives water to his friends. The team wins, and everybody runs to Sam first.',
    questions: [
      ['What is Sam’s problem?', ['His leg hurts before a big match.', 'He can’t find his bike.', 'He doesn’t like football.'], 'Read the first part.'],
      ['What does Sam want at first?', ['To keep it a secret.', 'To go to the doctor.', 'To stay at home.'], '“Don’t tell the coach.”'],
      ['What does Ana think Sam should do?', ['Tell the truth.', 'Play for ten minutes.', 'Buy a new bike.'], 'Look for the word honest.'],
      ['“It can get worse.” What is “it”?', ['Sam’s leg.', 'The match.', 'The bike.'], 'Read the sentence before it.'],
      ['How long should Sam rest his leg?', ['For a week.', 'For a day.', 'For a month.'], 'Read the coach’s words.'],
      ['Why should Sam come to the match?', ['He can help the team in other ways.', 'He should run in the second half.', 'The coach needs a new bike.'], 'What does he do the next day?'],
      ['What does Sam do at the match?', ['He cheers and gives out water.', 'He scores a goal.', 'He sleeps on a chair.'], 'Read the last part.'],
      ['What can we learn from this story?', ['We should be honest when we are hurt.', 'We shouldn’t ride a bike.', 'We should always win.'], 'Think about Ana’s advice.']
    ]
  },
  'often-story-pepper': {
    bank: 'often-story', title: 'Who Eats the Fish?', image: 'v-sleep',
    text: 'Every Friday, Mia’s mom cooks fish. She always puts one small piece in the fridge for Saturday. But on Saturday mornings, the fish is never there!\n\nMia wants to find the answer, so she asks some questions. “Dad, how often do you eat fish at night?” “Never,” says Dad. “I sometimes have an apple.” Grandma usually goes to bed at nine, and she always sleeps well. Mom gets up once or twice a night, but she only drinks water.\n\n“And Pepper?” thinks Mia. Pepper usually sleeps on the blue cushion. But on Friday nights the cushion is empty!\n\nThis Friday, Mia waits in the dark kitchen. At eleven, a grey paw opens the fridge door. Now Mia always closes it with tape.',
    questions: [
      ['What is Mia’s mystery?', ['The fish always goes away on Friday night.', 'Pepper never comes home.', 'Nobody cooks on Friday.'], 'Read the first part.'],
      ['How often does Mom cook fish?', ['Once a week.', 'Every day.', 'Twice a week.'], 'Every Friday = …'],
      ['What does Dad sometimes have at night?', ['An apple.', 'Fish.', 'A glass of milk.'], 'Read Dad’s answer.'],
      ['Why isn’t it Grandma?', ['She sleeps well all night.', 'She doesn’t like Mia.', 'She lives in another house.'], 'Read about nine o’clock.'],
      ['How often does Mom get up at night?', ['Once or twice.', 'Never.', 'Five times.'], 'Find gets up.'],
      ['What is different on Friday nights?', ['Pepper isn’t on the cushion.', 'Dad cooks dinner.', 'The fridge is empty.'], 'Read the third part.'],
      ['Who opens the fridge?', ['The cat.', 'Grandma.', 'Mia.'], 'Who has a grey paw?'],
      ['Why does Mia use tape?', ['So Pepper can’t open the door.', 'Because the fridge is broken.', 'So Dad can’t find an apple.'], 'Think about the paw.']
    ]
  },
  'often-story-habits': {
    bank: 'often-story', title: 'The Habit Chart', image: 'f-how-often',
    text: 'Ms. Rosa’s class has a new project. For one week, every pupil makes a habit chart. They write what they do and how often they do it.\n\nAna’s chart is full of ticks. She always washes her hands, and she usually goes to bed at nine. But there is a problem: she sometimes forgets to drink water. Sam’s chart is different. He drinks water six times a day, but he never makes his bed!\n\nOn Friday, they put the charts on the wall. Nobody has a perfect chart. “That’s good,” says Ms. Rosa. “A chart isn’t a test. It shows us one thing to change.”\n\nThe next week, Ana puts a bottle on her desk. And Sam? He makes his bed twice. It’s a start!',
    questions: [
      ['What do the pupils write on their charts?', ['Their habits and how often they do them.', 'Their marks and tests.', 'Their names and birthdays.'], 'Read the first part.'],
      ['What does Ana usually do?', ['She goes to bed at nine.', 'She drinks six glasses of water.', 'She makes a test.'], 'Find usually.'],
      ['What is Ana’s problem?', ['She doesn’t always drink water.', 'She goes to bed late.', 'She never washes her hands.'], 'Find the word problem.'],
      ['How often does Sam make his bed in the first week?', ['Never.', 'Twice.', 'Every day.'], 'Read about Sam’s chart.'],
      ['How many pupils have a perfect chart?', ['None of them.', 'One of them.', 'All of them.'], '“Nobody has …”'],
      ['What does Ms. Rosa think about the charts?', ['They help us to change one thing.', 'They are a difficult test.', 'They are bad for the wall.'], 'Read her words again.'],
      ['Why does Ana put a bottle on her desk?', ['She wants to remember to drink.', 'She wants to clean the desk.', 'It is a present for Sam.'], 'Think about her problem.'],
      ['“It’s a start!” What does the writer mean?', ['Twice is not perfect, but it is better than before.', 'Sam should start again on Monday.', 'The project starts today.'], 'Before: never. Now: twice.']
    ]
  },
  'health-story-water': {
    bank: 'health-story', title: 'A Tap for the Village', image: 'c-carry',
    text: 'Amina is ten. She lives in a small village, and there is no water in her house. Every morning, she walks to the river with a big bottle. The walk takes one hour. On the way back, the bottle is full and very heavy. Amina is often late for school.\n\nThe river isn’t clean. Cows drink there too, and sometimes the children get stomachaches.\n\nOne day, some workers come to the village. They dig a deep well and put a solar panel next to it. The sun makes the pump work, and clean water comes out of a tap!\n\nNow Amina fills her bottle in two minutes. She gets to school on time, and she has a new job there. She teaches the small children how to wash their hands.',
    questions: [
      ['What is the best new title for this story?', ['Clean Water Changes a Day', 'Amina’s Cows', 'A Walk in the City'], 'Think about the whole story.'],
      ['Why is Amina often late for school?', ['She walks a long way for water.', 'She gets up at ten.', 'She plays at the river.'], 'The walk takes one hour.'],
      ['Why is the walk home harder?', ['The bottle is full.', 'The river is deep.', 'The sun is hot.'], 'Find the word heavy.'],
      ['Why do some children get stomachaches?', ['They drink water that isn’t clean.', 'They eat too much candy.', 'They walk too fast.'], 'Who else drinks there?'],
      ['What do the workers do first?', ['They dig a well.', 'They build a school.', 'They clean the river.'], 'Read the third part.'],
      ['What makes the pump work?', ['The sun.', 'The river.', 'The children.'], 'There is a solar panel.'],
      ['How long does it take Amina to get water now?', ['Two minutes.', 'One hour.', 'Ten minutes.'], 'Read the last part.'],
      ['What does Amina do at school now?', ['She teaches children to wash their hands.', 'She sells bottles of water.', 'She works on the solar panel.'], 'Read the last sentence.']
    ]
  },
  'health-story-monday': {
    bank: 'health-story', title: 'A Strange Monday', image: 'd-feeling',
    text: 'On Monday morning, Mia says, “Mom, I feel sick. My head hurts, my throat hurts and my leg hurts too!” Mom takes her temperature. It is normal. “Hmm,” says Mom. “What’s the matter with your leg?” Mia looks at the floor. “It’s … a cold in my leg.”\n\nMom sits on the bed. “Is there a test today?” she asks in a soft voice. Mia is quiet. Then she says, “Yes. Math. I’m scared.”\n\n“Thank you for being honest,” says Mom. “Let’s look at your notes at breakfast.”\n\nAfter school, Mia runs into the house. “Seven out of ten!” she shouts. “And how is your leg?” asks Mom. They both laugh. It is the first cold in the world that goes away with math.',
    questions: [
      ['What does Mia say in the morning?', ['Three parts of her body hurt.', 'She has a fever.', 'She wants breakfast in bed.'], 'Count: head, throat, …'],
      ['What does the thermometer show?', ['Mia hasn’t got a fever.', 'Mia is very hot.', 'Mia should see a doctor.'], '“It is normal.”'],
      ['Why does Mom think something is strange?', ['You can’t have a cold in your leg.', 'Mia is very noisy.', 'It is Sunday.'], 'What does Mia say about her leg?'],
      ['What is the real problem?', ['Mia is scared of a test.', 'Mia has a sore throat.', 'Mia lost her notes.'], 'Read the second part.'],
      ['How does Mom feel about Mia’s answer?', ['She is happy that Mia tells the truth.', 'She is very angry.', 'She doesn’t believe her.'], '“Thank you for being honest.”'],
      ['What do they do at breakfast?', ['They study together.', 'They call the doctor.', 'They watch TV.'], '“Let’s look at your notes.”'],
      ['How is the test?', ['Quite good.', 'Very bad.', 'There is no test.'], 'Seven out of ten.'],
      ['Why do they laugh at the end?', ['Because the “cold” in her leg wasn’t real.', 'Because Mia falls on the stairs.', 'Because math is easy.'], 'Read the last sentence again.']
    ]
  }
};

// ===================== choose (three options, one right) =====================
// [prompt, [right, wrong, wrong], hint]
export const CHOICES = {
  'should-situation': [
    ['Leo wants to help a friend who fell down and is crying. What should he do first?', ['He should ask, “Are you OK?”', 'He should take a photo.', 'He should run home and sleep.'], 'What is kind and helpful?'],
    ['It is 11 p.m. Mia is reading in bed, and there is a test at nine in the morning.', ['She should turn off the light.', 'She should start a new book.', 'She should call Ana now.'], 'What does she need before a test?'],
    ['Sam finds a phone on a bench in the park.', ['He should look for the owner or tell an adult.', 'He should keep it.', 'He should put it in the bin.'], 'Think about honesty.'],
    ['Ana’s eyes hurt. She is on her tablet for four hours every day.', ['She shouldn’t look at a screen for so long.', 'She should sit closer to the screen.', 'She should play in the dark.'], 'What makes her eyes tired?'],
    ['The soup is boiling hot, and Leo’s little brother wants to eat it now.', ['He should wait a few minutes.', 'He should eat it very fast.', 'He should put his hand in it.'], 'Hot soup can hurt.'],
    ['Mia has a cold, but her best friend’s party is today.', ['She should stay at home and send a nice message.', 'She should go and share a cup.', 'She should go and not tell anyone.'], 'Think about the other children.'],
    ['Dad is driving, and his phone rings.', ['He shouldn’t answer it while he is driving.', 'He should write a message.', 'He should close his eyes.'], 'Is it safe?'],
    ['A new boy in class doesn’t speak much, and he sits alone at lunch.', ['You should invite him to your table.', 'You should laugh at him.', 'You shouldn’t say hello.'], 'Think about kindness.'],
    ['Grandpa can’t find his glasses, and he wants to take his medicine.', ['He should ask someone to read the label.', 'He should take any bottle.', 'He should drink all of it.'], 'You need to know what is in the bottle.'],
    ['Sam eats only chips at lunch, and he is hungry again at two.', ['He should have something like an egg, rice or a sandwich.', 'He should eat only chips, but more of them.', 'He should skip lunch.'], 'Which food gives energy for longer?'],
    ['There is a lot of snow, and Ana wants to walk to school in sandals.', ['She should wear boots.', 'She should take off her socks.', 'She shouldn’t wear a coat.'], 'What does snow do to your feet?'],
    ['Your friend tells you a secret. She isn’t in danger.', ['You shouldn’t tell the class.', 'You should write it on the board.', 'You should tell everybody quietly.'], 'What does a good friend do?'],
    ['Leo cuts his finger on some paper. There is a little blood.', ['He should wash it and put on a bandage.', 'He should put it in the mud.', 'He should lick a dirty tissue.'], 'Clean first!'],
    ['Mia wants to pet a big dog she doesn’t know.', ['She should ask the owner first.', 'She should pull its tail.', 'She should run at it.'], 'Some dogs are scared of people.'],
    ['It is hot, and the class is on a long walk. Sam’s bottle is empty.', ['He should fill it at a clean tap.', 'He should drink from a puddle.', 'He should throw it on the ground.'], 'Which water is clean?'],
    ['Ana is angry with her brother and wants to shout.', ['She should stop, breathe and then talk.', 'She should break his toy.', 'She should shout louder than he does.'], 'What helps when you are angry?'],
    ['The team is losing 3–0, and one player wants to go home.', ['He should stay and play until the end.', 'He should take the ball home.', 'He should shout at his friends.'], 'Think about the team.'],
    ['Leo spills juice on Mia’s drawing. She doesn’t see it.', ['He should tell her and say sorry.', 'He should say that Sam did it.', 'He should hide the drawing.'], 'Honesty!'],
    ['Your nose is running, and there is no tissue in your bag.', ['You should ask someone for a tissue.', 'You should use your sleeve.', 'You should use a friend’s scarf.'], 'Be clean and polite.'],
    ['Mom has a headache, and Sam wants to practise the drums.', ['He should play later.', 'He should play next to her bed.', 'He should play faster.'], 'What does Mom need now?']
  ],
  'should-finish': [
    ['You should take an umbrella because ___.', ['it’s going to rain', 'the sun is shining', 'you are at home'], 'When do we use an umbrella?'],
    ['Leo’s back hurts, so ___.', ['he shouldn’t carry heavy bags', 'he should carry my bag too', 'he should jump on the bed'], 'so + the advice'],
    ['We should be quiet because ___.', ['the baby is sleeping', 'nobody is at home', 'the music is loud'], 'Who needs quiet?'],
    ['I want to say sorry, but I don’t know how. What ___?', ['should I say', 'I should say', 'do I should say'], 'What + should + I + verb'],
    ['When you have a fever, ___.', ['you should drink a lot of water', 'you should run in the sun', 'you shouldn’t rest'], 'What helps with a fever?'],
    ['Ana should eat something before school. If she doesn’t, ___.', ['she can’t think well', 'she can fly', 'she is never hungry'], 'Breakfast gives energy.'],
    ['You shouldn’t wake Dad up. He ___.', ['works at night', 'is in the kitchen', 'is playing with us'], 'Why is he sleeping now?'],
    ['Mia’s shoes are too small. She should ___.', ['buy bigger ones', 'buy smaller ones', 'wear them all night'], 'too small → …'],
    ['We shouldn’t feed the ducks bread because ___.', ['it is bad for them', 'they like water', 'they are yellow'], 'Give a reason.'],
    ['Before you cross the road, ___.', ['you should look both ways', 'you should close your eyes', 'you shouldn’t stop'], 'Be safe!'],
    ['Sam should practise more, but he ___.', ['shouldn’t play when his arm hurts', 'should practise', 'likes football'], 'but + a different idea'],
    ['Grandma lives alone. We ___.', ['should call her more often', 'shouldn’t ever visit her', 'should calls her'], 'A kind idea in the right form.'],
    ['You should put the milk in the fridge, or ___.', ['it goes bad', 'it gets better', 'it is cold'], 'or = if you don’t'],
    ['Where should we meet? — ___', ['In front of the library.', 'At four o’clock.', 'Yes, we should.'], 'Where? → a place'],
    ['Who should we ask? — ___', ['The school nurse.', 'On Monday.', 'Because it hurts.'], 'Who? → a person'],
    ['Why shouldn’t I touch it? — ___', ['It’s very hot.', 'No, you shouldn’t.', 'In the oven.'], 'Why? → a reason']
  ],
  'should-same': [
    ['It’s a good idea to rest.', ['You should rest.', 'You shouldn’t rest.', 'You are resting.'], 'good idea = should'],
    ['It’s a bad idea to swim after a big lunch.', ['You shouldn’t swim after a big lunch.', 'You should swim after a big lunch.', 'You can’t eat lunch.'], 'bad idea = shouldn’t'],
    ['My advice for Leo: more sleep!', ['Leo should sleep more.', 'Leo sleeps a lot.', 'Leo shouldn’t sleep.'], 'advice = should'],
    ['Don’t drink that. It’s dirty.', ['You shouldn’t drink that.', 'You should drink that.', 'You don’t like that.'], 'Don’t … = shouldn’t'],
    ['Is it a good idea for me to call her?', ['Should I call her?', 'Do I call her every day?', 'Can she call me?'], 'Ask for advice with Should I …?'],
    ['What is your advice for me?', ['What should I do?', 'What do I do every day?', 'What are you doing?'], 'advice → should'],
    ['Go to the dentist, Sam!', ['Sam should go to the dentist.', 'Sam goes to the dentist every day.', 'Sam shouldn’t go to the dentist.'], 'An order can be advice.'],
    ['Too much candy is bad for Mia.', ['Mia shouldn’t eat so much candy.', 'Mia should buy more candy.', 'Mia never eats candy.'], 'bad for her → shouldn’t'],
    ['Wash your hands, and then eat.', ['You should wash your hands before you eat.', 'You should eat before you wash your hands.', 'You shouldn’t wash your hands.'], 'Which one is first?'],
    ['Ana needs a warm coat today.', ['Ana should wear a warm coat.', 'Ana should take off her coat.', 'Ana shouldn’t go near a coat.'], 'What does she need?'],
    ['It isn’t kind to laugh at people.', ['We shouldn’t laugh at people.', 'We should laugh at people.', 'People never laugh.'], 'not kind → shouldn’t'],
    ['Why don’t you ask the teacher?', ['You should ask the teacher.', 'You shouldn’t ask the teacher.', 'You ask the teacher every day.'], '“Why don’t you …?” gives advice.']
  ],
  'often-same': [
    ['Ana swims on Monday, Wednesday and Friday.', ['Ana swims three times a week.', 'Ana swims every day.', 'Ana swims once a week.'], 'Count the days.'],
    ['Leo is on time every single day.', ['Leo is never late.', 'Leo is always late.', 'Leo is sometimes late.'], 'on time ↔ late'],
    ['Grandpa doesn’t eat meat at all.', ['Grandpa never eats meat.', 'Grandpa sometimes eats meat.', 'Grandpa usually eats meat.'], 'not … at all = 0%'],
    ['Sam walks to school four days a week. On Friday he takes the bus.', ['Sam usually walks to school.', 'Sam always walks to school.', 'Sam never takes the bus.'], 'Four of five days.'],
    ['Mia brushes her teeth in the morning and at night.', ['She brushes her teeth twice a day.', 'She brushes her teeth twice a week.', 'She brushes her teeth once a day.'], 'Two times in one day.'],
    ['We visit our cousins in July every year. We don’t see them in other months.', ['We visit them once a year.', 'We visit them once a month.', 'We visit them every week.'], 'One month in the year.'],
    ['Dad cooks on Saturday and Sunday. Mom cooks on the other days.', ['Mom usually cooks.', 'Dad usually cooks.', 'Mom never cooks.'], 'Two days or five days?'],
    ['There is no day without a story before bed.', ['We read a story every night.', 'We never read a story.', 'We sometimes read a story.'], 'no day without = every day'],
    ['Some days Ana takes an apple to school, and some days she doesn’t.', ['Ana sometimes takes an apple.', 'Ana always takes an apple.', 'Ana never takes an apple.'], 'Some days yes, some days no.'],
    ['Pepper is asleep at two o’clock almost every day.', ['Pepper usually sleeps at two.', 'Pepper never sleeps at two.', 'Pepper sleeps twice a day.'], 'almost every day = about 80%'],
    ['The doctor visits our school in September and in March.', ['The doctor comes twice a year.', 'The doctor comes twice a month.', 'The doctor comes every month.'], 'Two months in one year.'],
    ['How many times a week do you play chess?', ['How often do you play chess?', 'How long do you play chess?', 'How well do you play chess?'], 'how many times = how often'],
    ['Leo’s room is clean only when Grandma visits.', ['Leo doesn’t often clean his room.', 'Leo cleans his room every day.', 'Grandma never visits.'], 'only when … = not many times'],
    ['It’s Sunday again, and Mia is calling Grandma. She does it every Sunday.', ['Mia calls Grandma once a week.', 'Mia calls Grandma once a month.', 'Grandma never calls Mia.'], 'Sunday comes once a week.']
  ],
  'often-think': [
    ['Sam has football on Tuesday and Thursday, and a match every Saturday. How often does he play?', ['Three times a week.', 'Twice a week.', 'Every day.'], 'Tuesday, Thursday and …'],
    ['Mia takes medicine at 8:00, 14:00 and 20:00. How often does she take it?', ['Three times a day.', 'Once a day.', 'Three times a week.'], 'Count the times in one day.'],
    ['The bus comes at 7:00, 7:20, 7:40 and 8:00. How often does it come?', ['Every twenty minutes.', 'Every hour.', 'Twice an hour.'], 'From 7:00 to 7:20 = …'],
    ['Ana waters her plant on the 1st and the 15th of every month.', ['She waters it twice a month.', 'She waters it twice a week.', 'She waters it every day.'], 'Two days in a month.'],
    ['Leo drinks milk 7 days a week, juice 3 days a week and cola 0 days a week. Which sentence is wrong?', ['Leo sometimes drinks cola.', 'Leo always drinks milk.', 'Leo sometimes drinks juice.'], 'One sentence doesn’t match the numbers.'],
    ['Mia: “I usually take the bus.” Sam: “I always walk.” It is raining. Who is on foot?', ['Sam.', 'Mia.', 'Nobody.'], 'always = every day, rain or sun'],
    ['Dad never works on Sunday. Today he is at work. What day is it NOT?', ['Sunday.', 'Monday.', 'Friday.'], 'never on Sunday'],
    ['Who has the best habit?', ['Ana always washes her hands before lunch.', 'Leo never washes his hands before lunch.', 'Sam sometimes washes his hands before lunch.'], 'Which one is healthy?'],
    ['Which habit should Leo change first?', ['He never brushes his teeth at night.', 'He always drinks water at lunch.', 'He usually walks to school.'], 'Which habit is bad for him?'],
    ['Library books are for two weeks. Mia takes a new book each time. How many books does she read in four weeks?', ['Two.', 'Four.', 'One.'], 'One book = two weeks.'],
    ['Put them in order from 0% to 100%.', ['never – sometimes – usually – always', 'never – usually – sometimes – always', 'always – usually – sometimes – never'], 'never = 0%, always = 100%'],
    ['Sam cuts his nails every Sunday. Today is Wednesday, and they are long. What does Sam say?', ['“I usually cut them on Sunday, but I forgot.”', '“I never cut my nails.”', '“I cut them three times a day.”'], 'What happened last Sunday?'],
    ['Which question goes with this answer? “Only on my birthday!”', ['How often do you eat cake?', 'How old are you?', 'Where is the cake?'], 'The answer tells us how many times.'],
    ['Which answer does NOT fit? “How often do you see your cousins?”', ['At my cousins’ house.', 'Every weekend.', 'Not very often.'], 'How often? → not a place']
  ],
  'health-riddles': [
    ['It hurts when you chew an apple or drink cold water.', ['a toothache', 'an earache', 'a cough'], 'What do you chew with?'],
    ['Your body is very hot, and the thermometer shows 39.', ['a fever', 'a headache', 'a bandage'], 'A high temperature is …'],
    ['It is hard to talk or eat, and warm tea helps.', ['a sore throat', 'a stomachache', 'a sore leg'], 'Where does food go first?'],
    ['Loud music makes this problem much worse, and you put your hand on the side of your head.', ['an earache', 'a toothache', 'a runny nose'], 'What do you hear with?'],
    ['You need tissues again and again.', ['a runny nose', 'a headache', 'an earache'], 'Where do you use a tissue?'],
    ['You put it on a small cut to keep it clean.', ['a bandage', 'a thermometer', 'a tap'], 'It goes on your skin.'],
    ['This person is sick and is waiting for the doctor.', ['a patient', 'a dentist', 'a nurse'], 'Not the person who helps.'],
    ['They are too small to see, but they can make you sick.', ['germs', 'nails', 'wells'], 'Soap kills them.'],
    ['It changes sunlight into energy.', ['a solar panel', 'a well', 'a remote'], 'solar = of the sun'],
    ['It is a deep hole with water at the bottom.', ['a well', 'a river', 'a bottle'], 'People dig it.'],
    ['It is the opposite of light. A full water bottle can be like this.', ['heavy', 'clean', 'tiny'], 'You need strong arms.'],
    ['When you do this, air comes out of your nose very fast. Achoo!', ['sneeze', 'chew', 'comb'], 'Someone may say “Bless you!”'],
    ['You find something that isn’t yours, and you give it back.', ['honesty', 'a hygiene habit', 'a temperature'], 'You tell the truth.'],
    ['You do your jobs at home, and nobody has to remind you.', ['responsibility', 'gratefulness', 'a fever'], 'People can trust you.'],
    ['You say thank you, and you really mean it.', ['gratefulness', 'honesty', 'hygiene'], 'grateful = thankful'],
    ['You write this on a card for a friend in the hospital.', ['Get well soon!', 'Happy birthday!', 'What’s wrong?'], 'You want your friend to feel better.'],
    ['You do this when you put used tissues in the bin.', ['throw them away', 'share them', 'take their temperature'], 'You don’t keep them.'],
    ['One child coughs, and the next day five children are sick. What did the germs do?', ['They spread.', 'They slept.', 'They got clean.'], 'They went from one person to another.']
  ]
};

// ===================== long dialogues (four lines) =====================
// [lines [[who, text] …], [right, wrong, wrong], hint]
export const TALKS = {
  'health-talk': [
    [[['Doctor', 'Good morning, Leo. What’s the matter?'], ['Leo', '___'], ['Doctor', 'Since when?'], ['Leo', 'Since last night. I ate a lot of cake.']], ['I have a stomachache.', 'I have a new bike.', 'I’m fine, thank you.'], 'He ate a lot of cake.'],
    [[['Nurse', 'You look pale, Ana. How are you feeling?'], ['Ana', 'Not very well. I feel hot.'], ['Nurse', '___'], ['Ana', 'OK. Is it high?']], ['Let me take your temperature.', 'Let me cut your nails.', 'You should go and run.'], '“Is it high?” What is she asking about?'],
    [[['Sam', 'I can’t come to your party.'], ['Mia', 'Oh no! What’s wrong?'], ['Sam', 'I have a bad cold.'], ['Mia', '___ I can bring you some cake tomorrow.']], ['That’s too bad.', 'That’s great!', 'You’re welcome.'], 'Mia is sorry.'],
    [[['Dentist', 'How often do you brush your teeth?'], ['Leo', 'Once a day, in the morning.'], ['Dentist', '___'], ['Leo', 'OK. I can do it before bed, too.']], ['You should do it twice a day.', 'That’s perfect.', 'You should do it once a week.'], 'What does Leo change?'],
    [[['Ana', 'Leo broke his arm.'], ['Sam', '___ How is he?'], ['Ana', 'He’s at home. He’s bored.'], ['Sam', 'We should visit him.']], ['That’s terrible!', 'That’s funny!', 'Good for him!'], 'A broken arm is bad news.'],
    [[['Dad', 'Why is your light on?'], ['Mia', 'I can’t sleep. My ear hurts.'], ['Dad', '___'], ['Mia', 'It’s the left one. Ouch!']], ['Which ear is it?', 'How often do you sleep?', 'Is it time for breakfast?'], 'Read the last line.'],
    [[['Mom', 'Did you wash your hands?'], ['Sam', 'Yes, but only with water.'], ['Mom', '___ Water alone doesn’t take the germs away.'], ['Sam', 'OK, one more time!']], ['You should use soap.', 'You should use mud.', 'You shouldn’t wash them.'], 'Water alone isn’t enough.'],
    [[['Leo', 'Can I have some of your juice?'], ['Ana', '___'], ['Leo', 'Why not?'], ['Ana', 'I have a cold. I don’t want to make you sick.']], ['Sorry, we shouldn’t share today.', 'Sure, take my cup.', 'Yes, I always share.'], '“Why not?” → Ana says no.'],
    [[['Ms. Rosa', 'Mia, are you all right?'], ['Mia', 'My head hurts, and the room is moving.'], ['Ms. Rosa', 'Sit down, please. Sam, ___'], ['Sam', 'Yes, Ms. Rosa. I’m going now.']], ['can you call the nurse?', 'can you open your book?', 'how often do you sit?'], 'Sam goes to get help.'],
    [[['Grandma', 'Thank you for the flowers, Ana!'], ['Ana', 'You’re welcome. How is your leg?'], ['Grandma', '___ I can walk again.'], ['Ana', 'I’m so happy!']], ['It’s much better.', 'It’s worse.', 'It’s in the kitchen.'], 'She can walk again.'],
    [[['Sam', 'I found ten dollars in the hall.'], ['Ana', '___'], ['Sam', 'You’re right. Someone is looking for it.'], ['Ana', 'I can go with you.']], ['You should take it to the office.', 'You should buy candy with it.', 'You should hide it.'], 'What is honest?'],
    [[['Doctor', 'Take this medicine after meals.'], ['Mom', 'How often should he take it?'], ['Doctor', '___'], ['Mom', 'After breakfast, lunch and dinner. OK.']], ['Three times a day.', 'Once a week.', 'With a spoon.'], 'Count the meals.']
  ]
};

// ===================== free example sentences: many patterns =====================
export const SAY = {
  should: ['You look tired. I think you **should** go home.', 'What **should** I do? I can’t find my key.', 'When it is cold, you **should** wear a hat.', 'If your eyes hurt, you **should** turn off the screen.', 'We **should** leave now, or we’ll miss the bus.', '**Maybe** you **should** ask your teacher.', 'You **should** always look before you cross the road.', 'Where **should** we put these boxes?', 'He **should** say sorry because he was rude.', 'Before you cook, you **should** wash the vegetables.', 'You **should** try this soup. It’s delicious!', 'Everybody **should** learn to swim.', 'Dogs **should** go for a walk every day.', 'The room is a mess. Someone **should** clean it!', 'My friend is sad. **Should** I call her or visit her?', 'You **should** drink water, not cola, after sport.'],
  shouldnt: ['You **shouldn’t** laugh. It isn’t funny for him.', 'We **shouldn’t** waste water.', 'It’s late. You **shouldn’t** call her now.', 'Why **shouldn’t** I open it? Is it a surprise?', 'Children **shouldn’t** stay alone near a river.', 'I **shouldn’t** eat more pizza. I’m full!', 'You **shouldn’t** believe everything online.', 'If the dog is eating, you **shouldn’t** touch it.', 'He **shouldn’t** drive when he is tired.', 'You **shouldn’t** put glass bottles in that bin.', 'We **shouldn’t** talk while the actor is speaking.', 'Mia **shouldn’t** carry that box. It’s too heavy for her.', 'You **shouldn’t** be angry. It was an accident.', 'You **shouldn’t** take photos here. Look at the sign.', 'Plants **shouldn’t** stand in the dark for days.', 'You **shouldn’t** use a phone in the bath!'],
  often: ['I **never** drink coffee, but Mom drinks it **twice a day**.', '**How often** does it rain here? — Not very **often**.', 'We have pizza **once a month**, and it’s a party!', 'Leo **usually** forgets his umbrella when it rains.', 'Do you **always** get up so early?', 'She doesn’t **often** watch TV. She prefers books.', 'My dad runs **three times a week**.', '**Sometimes** I help Grandma in the garden.', 'The shop is **usually** open, but not on Sunday.', 'He is **always** hungry after swimming.', 'They are **never** late for football.', '**How often** should you change your toothbrush? — **Every three months**.', 'I check my bag **every evening** before bed.', 'It **sometimes** snows in April!', 'Who **always** arrives first? — Ms. Rosa.', 'We see the dentist **twice a year**.'],
  health: ['**What’s the matter?** — My tooth hurts when I eat.', 'I have **a cold**, so I can’t smell the flowers.', 'Her head hurts because she didn’t sleep.', 'Cover your mouth when you **cough**, please.', 'He feels better today, but he is still tired.', 'My brother has **an earache** and **a fever**.', 'Germs **spread** when we share a bottle.', 'Get well soon! We miss you at school.', 'I’m sorry to hear that. Can I help?', 'The nurse cleaned the cut and put on **a bandage**.', 'They carry water home because there is no **tap**.', 'Thank you for telling the truth. That was honest.']
};

// ===================== notebook pages (Learn) =====================
// when: short notes · table: head + rows · watch: [wrong, right] · tip
export const NOTES = {
  should: {
    when: ['to give a friend **advice**', 'to say something is **a good idea**', 'to say what is **healthy, safe or kind**'],
    table: { head: ['who', 'should', 'verb'], rows: [['I / You', '**should**', 'rest.'], ['He / She / It', '**should**', 'rest.'], ['We / They', '**should**', 'rest.']] },
    watch: [['She should **to** rest.', 'She should **rest**.'], ['He should**s** rest.', 'He **should** rest.']],
    tip: 'I think you **should** … sounds kind and polite.', say: 'should'
  },
  shouldnt: {
    when: ['to say something is **a bad idea**', 'to warn a friend', 'should + not = **shouldn’t**'],
    table: { head: ['who', 'shouldn’t', 'verb'], rows: [['I / You', '**shouldn’t**', 'run.'], ['He / She / It', '**shouldn’t**', 'run.'], ['We / They', '**shouldn’t**', 'run.']] },
    watch: [['You **don’t should** run.', 'You **shouldn’t** run.'], ['You shouldn’t **running**.', 'You shouldn’t **run**.']],
    tip: 'Give a reason: You shouldn’t run **because** the floor is wet.', say: 'shouldnt'
  },
  'no-s': {
    when: ['After **should**, the verb is always the base verb.', 'It is the same for **he, she** and **it**.'],
    table: { head: ['every day', 'advice'], rows: [['He rest**s**.', 'He should **rest**.'], ['She go**es** to bed.', 'She should **go** to bed.'], ['It drink**s** water.', 'It should **drink** water.'], ['Leo **has** breakfast.', 'Leo should **have** breakfast.']] },
    watch: [['Mia should rest**s**.', 'Mia should **rest**.'], ['He should **has** lunch.', 'He should **have** lunch.']],
    tip: 'Should takes the -s away!'
  },
  'should-question': {
    when: ['to **ask for advice**', 'Should jumps to the front: You should … → **Should you …?**'],
    table: { head: ['question', 'yes', 'no'], rows: [['**Should** I go?', 'Yes, you **should**.', 'No, you **shouldn’t**.'], ['**Should** she go?', 'Yes, she **should**.', 'No, she **shouldn’t**.'], ['**What should** I do?', 'You should rest.', '—']] },
    watch: [['**Do** I should go?', '**Should** I go?'], ['Yes, you **do**.', 'Yes, you **should**.']],
    tip: 'Add a question word: **What / Where / Who / When** should I …?'
  },
  advice: {
    when: ['First listen to the problem.', 'Then give advice with **should** or **shouldn’t**.', 'Say why: **because …**'],
    table: { head: ['problem', 'advice'], rows: [['I have a toothache.', 'You **should** see a dentist.'], ['I’m always tired.', 'You **should** go to bed early.'], ['My throat hurts.', 'You **shouldn’t** shout.'], ['I’m scared of the test.', 'You **should** ask for help.']] },
    tip: 'Three ways: You should … · Why don’t you …? · I think you should …'
  },
  'often-words': {
    when: ['to say **how many times** we do something', '**often** = many times (about 60–70%)'],
    table: { head: ['word', 'how much', 'example'], rows: [['**always**', '100% ●●●●●●●', 'I always brush my teeth.'], ['**usually**', '80% ●●●●●○○', 'I usually walk to school.'], ['**sometimes**', '50% ●●●○○○○', 'I sometimes play chess.'], ['**never**', '0% ○○○○○○○', 'I never drink cola.']] },
    watch: [['I **don’t never** eat fish.', 'I **never** eat fish.']],
    tip: 'Never is already negative. Don’t add don’t!', say: 'often'
  },
  'often-place': {
    when: ['The word goes **before** the verb.', 'With am / is / are, it goes **after**: He **is always** late.'],
    table: { head: ['who', 'how often', 'verb', ''], rows: [['I', '**always**', 'wash', 'my hands.'], ['Leo', '**usually**', 'walk**s**', 'to school.'], ['They', '**never**', 'eat', 'fish.'], ['She', 'is **always**', '—', 'happy.']] },
    watch: [['Leo walks **always** to school.', 'Leo **always** walks to school.'], ['He **always is** late.', 'He is **always** late.']],
    tip: 'Sometimes can also come first: **Sometimes** I play chess.'
  },
  'how-often': {
    when: ['to ask **how many times**', 'The answer can be one word: **Never!** **Every day.**'],
    table: { head: ['How often', 'do / does', 'who', 'verb'], rows: [['How often', '**do**', 'you', 'swim?'], ['How often', '**do**', 'they', 'swim?'], ['How often', '**does**', 'he / she', 'swim?']] },
    watch: [['How often **do** she swim?', 'How often **does** she swim?'], ['How often does she swim**s**?', 'How often does she **swim**?']],
    tip: 'Does takes the -s away from the verb.'
  },
  every: {
    when: ['These words usually go **at the end** of the sentence.', '**once** = 1 time · **twice** = 2 times · **three times** = 3 times'],
    table: { head: ['how often', 'example'], rows: [['**every day**', 'I read every day.'], ['**once a week**', 'I swim once a week.'], ['**twice a day**', 'I brush my teeth twice a day.'], ['**three times a month**', 'We eat out three times a month.']] },
    watch: [['I swim **two times in** week.', 'I swim **twice a** week.'], ['I **every day** read.', 'I read **every day**.']]
  },
  problems: {
    when: ['to tell someone **what is wrong**', 'Use **I have a …** for a cold, a fever, a cough.', 'Use **My … hurts** for a part of your body.'],
    table: { head: ['who', 'problem'], rows: [['I / You / We / They', '**have** a cold.'], ['He / She', '**has** a cold.'], ['My leg', '**hurts**.'], ['My legs', '**hurt**.']] },
    watch: [['I **am** a cold.', 'I **have** a cold.'], ['My leg **hurt**.', 'My leg **hurts**.']], say: 'health'
  },
  'have-a': {
    when: ['**a** before most words: a cold, a fever', '**an** before a, e, i, o, u: an earache'],
    table: { head: ['part', '+ ache', 'say it'], rows: [['head', 'ache', '**a** headache'], ['tooth', 'ache', '**a** toothache'], ['stomach', 'ache', '**a** stomachache'], ['ear', 'ache', '**an** earache']] },
    watch: [['I have **a** earache.', 'I have **an** earache.']],
    tip: 'ache sounds like “cake” without the c.'
  },
  hygiene: {
    when: ['**before** you eat', '**after** the bathroom, the garden or the bus', 'when you **cough** or **sneeze**'],
    table: { head: ['when', 'habit'], rows: [['in the morning', 'wash my face, comb my hair'], ['before lunch', 'wash my hands with soap'], ['at night', 'brush my teeth, take a shower'], ['once a week', 'cut my nails']] },
    tip: 'Wash your hands for 20 seconds. Sing “Happy Birthday” twice!'
  },
  'doctor-talk': {
    when: ['The doctor **asks**. The patient **answers**.', 'A friend says something **kind**.'],
    table: { head: ['ask', 'answer', 'be kind'], rows: [['What’s the matter?', 'I have a fever.', 'I’m sorry.'], ['What’s wrong?', 'My arm hurts.', 'That’s too bad.'], ['How are you feeling?', 'I feel better.', 'I’m happy to hear that!']] },
    watch: [['What’s **matter**?', 'What’s **the matter**?']],
    tip: 'Say That’s terrible! only for very bad news.'
  },
  germs: {
    when: ['Germs **spread** when we cough, sneeze or share a cup.', 'We can’t see them, but we can stop them.'],
    table: { head: ['stop germs', 'don’t help germs'], rows: [['wash your hands', 'eat with dirty hands'], ['use a tissue', 'sneeze on people'], ['throw the tissue away', 'leave it on the desk'], ['open the window', 'share a bottle']] },
    tip: 'No tissue? Use your **elbow**, not your hand.'
  },
  'story-order': {
    when: ['to tell a story **step by step**', 'Put a comma after the word: **First, …**'],
    table: { head: ['word', 'Mia’s cold'], rows: [['**First,**', 'Mia wakes up with a cold.'], ['**Next,**', 'Dad takes her temperature.'], ['**After that,**', 'she rests in bed.'], ['**Last,**', 'she feels better.']] },
    tip: 'Then is another word for Next.'
  },
  'clean-water': {
    when: ['We drink it, cook with it and wash with it.', 'Dirty water can make us **sick**.'],
    table: { head: ['before the tap', 'after the tap'], rows: [['walk to the **river**', 'open the **tap**'], ['carry a **heavy** bottle', 'fill a cup at home'], ['get **sick** more often', 'stay **healthy**'], ['late for school', 'on time for school']] },
    tip: 'Close the tap while you brush your teeth.'
  },
  punctuation: {
    when: ['**.** ends a sentence.', '**?** ends a question.', '**!** shows a strong feeling.'],
    table: { head: ['mark', 'example'], rows: [['**.**', 'I have a cold.'], ['**?**', 'What’s the matter?'], ['**!**', 'Get well soon!'], ['**,**', 'First, wash your hands.']] },
    watch: [['how are you feeling', '**H**ow are you feeling**?**']],
    tip: 'Start with a capital letter. End with a mark.'
  },
  values: {
    when: ['Values help us choose what to do.', 'We show them with **actions**, not only words.'],
    table: { head: ['value', 'what it looks like'], rows: [['**honesty**', 'I tell the truth.'], ['**kindness**', 'I help and I listen.'], ['**gratefulness**', 'I say thank you.'], ['**responsibility**', 'I do my jobs.']] },
    tip: 'Ask: Which value do you see in this story?'
  }
};

// ===================== more sentences for the notebook page of single lessons =====================
export const LESSON_SAY = {
  'no-s': ['Leo **goes** to bed late. → He **should go** to bed early.', 'She **has** a fever. → She **should have** a rest.', '**Should** Mom **buy** more fruit?', 'My brother **shouldn’t watch** TV all day.', 'Everyone **should try** this soup. It’s so good!', 'Where **should** Ana **sit**?', 'He **should study** more, and he **should play** less.', 'The cat **shouldn’t eat** chocolate.'],
  'should-question': ['It’s raining. **Should** we go by bus?', '**What should** I wear to the party?', '**Who should** I ask?', 'There are two doors. **Which one should** we open?', '**When should** we leave? — Before eight.', '**Should** I say sorry? — I think you should.', 'My phone is wet! **What should** I do?', '**Should** we wait or go in? — Let’s wait.'],
  advice: ['I can’t sleep. — **You should** read a book in bed.', 'My eyes hurt. — **You shouldn’t** look at your phone so much.', 'I lost my jacket. — **Why don’t you** ask the janitor?', 'I’m bored. — **Let’s** play a game!', 'My hands are cold. — **You should** put on your gloves.', 'I broke Mom’s cup. — **I think you should** tell her.', 'I have a test tomorrow. — Then **you shouldn’t** go to bed late.', 'I’m really hungry. — **How about** a sandwich?'],
  'often-place': ['Leo is **never** late for school.', 'Are you **always** this happy?', 'It is **usually** cold in January.', 'We don’t **usually** eat in front of the TV.', 'Do you **ever** forget your homework? — **Sometimes!**', '**Sometimes** I help Dad in the kitchen.', 'My grandparents **always** call us on Sunday.', 'I am **sometimes** sleepy in the first lesson.'],
  'how-often': ['**How often** do you see your cousins? — Once a month.', '**How often** does it snow here? — Hardly ever.', '**How often** should we change our toothbrush? — Every three months.', '**How often** is there a school trip? — Twice a year.', '**How often** do you drink water? — All day long!', '**How many times a week** do you do sport? — Three times.', '**How often** does the bus come? — Every ten minutes.', 'I visit the dentist **twice a year**. **How about you?**'],
  every: ['We have English **four times a week**.', 'My dad runs **every other day**.', '**Once a month**, we clean the whole house.', 'The school nurse comes **on Mondays and Thursdays**.', 'I feed my fish **twice a day**, but only a little.', '**Every summer**, they go to the sea.', 'She practises the piano for ten minutes **every evening**.', '**How many times a day** do you wash your hands?'],
  'have-a': ['Do you **have a headache**? — Yes, it’s too noisy here.', 'I don’t **have a fever**, but I feel cold.', 'My little sister **has a runny nose**.', 'Ouch! My **knees hurt**.', 'Does your **back hurt**? You should sit up straight.', 'Dad **has a sore throat**, so he is speaking very quietly.', 'We both **have a cold**. Achoo!', 'My **ear hurts** when I fly.'],
  hygiene: ['Don’t forget to **brush your teeth**!', 'Leo is **combing his hair** in front of the mirror.', 'We **wash our hands** before lunch and after the toilet.', '**Cut your nails**, please. They are too long.', 'She can’t come to the phone. She is **taking a shower**.', 'Is there any **hand gel** in your bag?', 'First I **wash my face**, and then I get dressed.', 'There is jam on your chin. Here, **wipe your mouth**.'],
  'doctor-talk': ['“**Where does it hurt?**” — “Right here.”', '“**How long** have you felt like this?” — “Since Monday.”', '“**Open your mouth**, please. Say ‘Aaah!’”', '“Can you **take a deep breath**?”', '“You have a little fever, but **don’t worry**.”', '“**Take this medicine** twice a day, after meals.”', '“When can I play football again?” — “**In a week.**”', '“Thank you, doctor.” — “**Get well soon!**”'],
  germs: ['Germs can live on a door for **many hours**.', 'Your phone has more **germs** than you think!', 'Soap and water send germs **down the drain**.', 'Count to **twenty** when you wash your hands.', 'If you don’t have a tissue, sneeze **into your elbow**.', 'Some germs make us **sick**, but some are good for us.', 'Don’t touch your **eyes, nose or mouth** with dirty hands.', 'Open the **windows**. Fresh air helps, too.'],
  'story-order': ['**First**, wet your hands. **Then** use soap.', '**Before** she sleeps, Mia drinks some warm milk.', '**After** two days in bed, she feels stronger.', '**Finally**, she opens her eyes and smiles.', '**In the beginning**, nobody knows what is wrong.', '**A few minutes later**, the doctor arrives.', '**At the end** of the story, everyone is healthy.', 'What happens **next**? Can you guess?'],
  'clean-water': ['Some children walk for an hour to find **water**.', 'A full bucket is as **heavy** as a big dog!', 'You shouldn’t drink water from a **river**.', 'Turn off the **tap** when you brush your teeth.', 'The new **well** is close to the school.', 'When the sun shines, the **pump** works.', 'Now the girls have more **time** to study and play.', 'Every person in the **village** helps to build it.'],
  punctuation: ['What a beautiful card**!**', 'Do you need a tissue**?**', 'Ana**,** Leo and Mia are in the kitchen**.**', 'Watch out**!** The floor is wet**.**', 'How often do you see the dentist**?**', 'I bought apples**,** bananas**,** eggs and milk**.**', '“I feel much better today**,**” says Sam**.**', '**I**t’s **M**onday**.** **M**y friend **L**eo is at home**.**'],
  values: ['Leo finds some money and gives it back. He is **honest**.', 'Mia waits for her slow friend. She is **kind**.', '“It was my mistake. I’m sorry.” It is **honest** to say this.', 'Sam feeds his fish every morning. He is **responsible**.', 'Ana writes a thank-you card to the nurse. She is **grateful**.', 'A **kind** word can change somebody’s day.', '**Responsible** people keep their promises.', 'What are you **grateful** for today?']
};
