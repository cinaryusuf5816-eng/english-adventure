// Week 5, the richer part: long stories, situations, "same meaning", riddles, long dialogues,
// free example sentences (many different patterns) and the notes of the Learn notebook pages.
// Topics stay apart: can stories have no have to, have to stories have no can / don’t have to.
// First option is always the right one here; the kit moves it to a random place.

// ===================== stories (90–130 words, eight questions each) =====================
export const STORIES = {
  'can-story-key': {
    bank: 'can-story', title: 'The Locked Gym', image: 'gym',
    text: 'It is raining, and the volleyball team is standing outside the gym. The door is locked! “Can you open it?” Mia asks Leo. Leo pulls hard, but he can’t.\n\nSam looks up. There is a small open window above the door. “I can climb,” he says, “but I can’t go through that window. I’m too big.” Everybody looks at Ana. Ana is small, and she can climb like a cat.\n\n“Wait!” says Mia. “It’s dangerous. Can we think for a minute first?” Then she hears a sound. Somebody is singing in the hall. It is Mr. Reed, the janitor!\n\n“Can you help us, please?” shout the children. Mr. Reed laughs and pushes the door. It opens! “You can’t pull this door,” he says. “You can only push it.”',
    questions: [
      ['Why is the team outside?', ['They think the door is locked.', 'They like the rain.', 'They are waiting for the bus.'], 'Read the first part.'],
      ['Who tries to open the door first?', ['Leo.', 'Mia.', 'Ana.'], 'Who pulls hard?'],
      ['Why can’t Sam go through the window?', ['He is too big.', 'He can’t climb.', 'The window is closed.'], 'Read Sam’s words.'],
      ['Why does everybody look at Ana?', ['She is small and good at climbing.', 'She has the key.', 'She is singing.'], '“She can climb like a cat.”'],
      ['What does Mia think about the window idea?', ['It isn’t safe.', 'It is very funny.', 'It is too easy.'], 'Find the word dangerous.'],
      ['How do the children find Mr. Reed?', ['They hear him.', 'They call him on the phone.', 'They see him in the window.'], 'Someone is singing.'],
      ['What was the children’s mistake?', ['They pulled the door.', 'They pushed the door.', 'They went to the wrong gym.'], 'Read the last two sentences.'],
      ['What is the best lesson from the story?', ['Stop and think before you do something dangerous.', 'Never go to the gym in the rain.', 'Small people can’t play volleyball.'], 'What does Mia say?']
    ]
  },
  'can-story-talent': {
    bank: 'can-story', title: 'I Can’t Do Anything!', image: 'auditorium',
    text: 'The talent show is on Friday, and Leo is worried. “Mia can sing,” he says. “Ana can dance, and Sam can do magic. But I can’t do anything!”\n\n“That’s not true,” says Ana. “You can run fast.” “I can’t run on a stage!” says Leo.\n\nOn Thursday, the friends practise. Mia is nervous and forgets the words of her song. Leo makes a funny face and tells a joke about a singing fish. Mia laughs so much that she isn’t nervous any more. Then Sam drops his cards, and Leo tells another joke.\n\n“Leo,” says Ms. Rosa from the back of the room, “can you do that on Friday? We need someone to talk between the acts.”\n\nOn Friday, two hundred people laugh. Leo can do something very well.',
    questions: [
      ['Why is Leo worried?', ['He thinks he has no talent.', 'He can’t find his friends.', 'He forgot the date.'], '“I can’t do anything!”'],
      ['What can Sam do?', ['Magic.', 'Dance.', 'Sing.'], 'Read the first part.'],
      ['Why doesn’t Leo like Ana’s idea?', ['You can’t run in a race on a stage.', 'He can’t run.', 'He is tired of running.'], 'Read his answer to Ana.'],
      ['What is Mia’s problem on Thursday?', ['She forgets her words.', 'She drops her cards.', 'She can’t come.'], 'She is nervous.'],
      ['How does Leo help Mia?', ['He makes her laugh.', 'He sings for her.', 'He writes the words for her.'], 'What happens after his joke?'],
      ['“Can you do that on Friday?” What is “that”?', ['Telling jokes.', 'Dropping cards.', 'Running fast.'], 'What is Leo doing at that time?'],
      ['When does Leo talk in the show?', ['Between the acts.', 'Before the show starts.', 'After everybody goes home.'], 'Read Ms. Rosa’s words.'],
      ['What does Leo learn?', ['He can make people laugh.', 'He can’t speak on a stage.', 'He can do magic.'], 'Two hundred people laugh.']
    ]
  },
  'have-story-morning': {
    bank: 'have-story', title: 'Ana Is the Teacher', image: 'teacher',
    text: 'Today is “Change Day” at school. For one morning, a pupil has to do the teacher’s job, and the teacher has to sit with the class. This year, it is Ana!\n\nAna thinks it is easy, but her list is long. She has to come to school at half past seven. She has to write the date on the board and count the pupils. She has to plan a game, too.\n\nAt ten, everybody talks at the same time. Ana has to clap three times. Then one pupil puts up her hand. “I have a question,” she says. “Do we have to do homework today?” It is Ms. Rosa!\n\nEverybody laughs. At noon, Ana sits down. She is very tired. “Teachers have to do a hundred things,” she says. Ms. Rosa smiles. “A hundred and one,” she answers.',
    questions: [
      ['What happens on Change Day?', ['A pupil and the teacher change places.', 'Everybody changes clothes.', 'The class goes to another school.'], 'Read the first part.'],
      ['What time does Ana have to be at school?', ['At 7:30.', 'At 8:30.', 'At 10:00.'], 'half past seven = …'],
      ['Which job is on Ana’s list?', ['Counting the pupils.', 'Cooking lunch.', 'Cleaning the windows.'], 'Read the second part.'],
      ['Why does Ana clap three times?', ['The class is too noisy.', 'She likes the game.', 'The lesson is over.'], 'Everybody talks at the same time.'],
      ['Who asks about homework?', ['Ms. Rosa.', 'Sam.', 'Ana.'], 'Read the next short sentence.'],
      ['Why does everybody laugh?', ['The teacher asks a pupil’s question.', 'Ana falls off her chair.', 'There is no homework.'], 'Who usually asks this question?'],
      ['How does Ana’s idea about the job change?', ['First she thinks it’s easy, then she knows it’s hard.', 'First she is tired, then she isn’t.', 'She never thinks about it.'], 'Read the start and the end.'],
      ['“A hundred and one.” What does Ms. Rosa mean?', ['There is always one more thing to do.', 'There are 101 pupils in the class.', 'Ana has to stay for 101 days.'], 'It is a joke about her job.']
    ]
  },
  'have-story-puppy': {
    bank: 'have-story', title: 'A Puppy for Sam', image: 'plan',
    text: 'Sam wants a puppy. “A puppy is not a toy,” says Dad. “Somebody has to look after it every day.” “I know!” says Sam. “I’m ready.”\n\nDad has an idea. The neighbor, Mrs. Hill, has to visit her sister for a week, and her puppy, Biscuit, needs a home. “Let’s try,” says Dad.\n\nOn Monday, Sam has to get up at six because Biscuit has to go out. On Tuesday, it rains, but they have to walk in the park. On Wednesday, Biscuit eats Sam’s sock. Sam has to give him his food twice a day and brush him every evening.\n\nOn Sunday, Mrs. Hill comes back. The house is very quiet. “So, do you still want a puppy?” asks Dad. Sam looks at his wet boots. “Yes,” he says. “But first, I have to buy more socks.”',
    questions: [
      ['Why does Dad say “A puppy is not a toy”?', ['A puppy needs care every day.', 'A puppy costs less than a toy.', 'Sam has too many toys.'], 'Read his next sentence.'],
      ['Whose puppy is Biscuit?', ['Mrs. Hill’s.', 'Sam’s.', 'Dad’s sister’s.'], 'Read the second part.'],
      ['How long does Biscuit stay with Sam?', ['About a week.', 'One day.', 'A month.'], 'From Monday to Sunday.'],
      ['Why does Sam have to get up so early?', ['The puppy has to go out.', 'He has to catch the bus.', 'It is raining.'], 'Read about Monday.'],
      ['How often does Sam have to feed Biscuit?', ['Twice a day.', 'Once a week.', 'Every evening.'], 'Find the word food.'],
      ['What does Dad want to find out?', ['If Sam is ready to look after a dog.', 'If Mrs. Hill likes her sister.', 'If Biscuit likes socks.'], 'Why does he say “Let’s try”?'],
      ['How does the house feel on Sunday?', ['Too quiet.', 'Too noisy.', 'Too cold.'], 'Biscuit isn’t there now.'],
      ['Why does Sam have to buy socks?', ['Biscuit eats socks.', 'His boots are too big.', 'Mrs. Hill needs socks.'], 'Read about Wednesday.']
    ]
  },
  'dont-story-snow': {
    bank: 'dont-story', title: 'Snow Day', image: 'read',
    text: 'Mia opens her eyes at seven. It is very quiet. She looks out of the window, and everything is white! Mom comes in with her phone. “The school is closed,” she says. “You don’t have to get up.”\n\nMia is so happy that she jumps out of bed. “You don’t have to wear your uniform,” says Mom, “but you have to wear something warm.”\n\nDad doesn’t have to drive to work today because the roads are closed. He makes pancakes. “Do I have to eat an apple first?” asks Mia. “No, you don’t,” says Dad. “Today we have pancakes first!”\n\nIn the afternoon, Mia builds a snowman with Leo. At six, she sits down with her math book. “You don’t have to study today,” says Mom. “I know,” says Mia. “But I want to. Then I don’t have to do it tomorrow!”',
    questions: [
      ['Why is the school closed?', ['Because of the snow.', 'Because it is Sunday.', 'Because Mia is sick.'], 'Everything is white.'],
      ['What does Mia have to do before she goes out?', ['Wear warm clothes.', 'Wear her uniform.', 'Eat an apple.'], 'Find you have to.'],
      ['Mia doesn’t have to get up. What does she do?', ['She gets up anyway.', 'She sleeps until noon.', 'She calls the school.'], 'She is so happy …'],
      ['Why is Dad at home?', ['He can’t drive on the closed roads.', 'He is ill.', 'He lost his job.'], 'Read the third part.'],
      ['What is different about breakfast?', ['They start with pancakes.', 'There is no food.', 'Mia cooks it.'], 'What does Mia ask Dad?'],
      ['Who helps Mia with the snowman?', ['Leo.', 'Dad.', 'Mom.'], 'Read the last part.'],
      ['Why does Mia study in the evening?', ['She wants to be free tomorrow.', 'Mom says she has to.', 'She has a test at six.'], 'Read her last words.'],
      ['Which sentence is true?', ['Studying today is Mia’s choice.', 'Mia has to study today.', 'Mia can’t study today.'], 'don’t have to = you can choose']
    ]
  },
  'dont-story-club': {
    bank: 'dont-story', title: 'The Free Club', image: 'forest-school',
    text: 'There is a new club at Leo’s school. The poster says: “The Free Club! Every Thursday, under the big tree.” Leo wants to know more, so he asks Ms. Green.\n\n“Do we have to pay?” “No, you don’t. It’s free.” “Do we have to come every week?” “No. You don’t have to come when you are busy.” “So, what do we have to do?” Ms. Green smiles. “You have to choose. That’s the only rule.”\n\nOn Thursday, eleven children sit under the tree. Ana paints, and two boys build a small boat. Sam doesn’t do anything. He looks at the clouds. “Sam doesn’t have to make something,” says Ms. Green. “Looking is OK, too.”\n\nThen Sam jumps up. “I’ve got it!” he shouts. “A cloud book!” Now he has to find a very big notebook.',
    questions: [
      ['Where does the club meet?', ['Under a tree.', 'In the library.', 'On a boat.'], 'Read the poster.'],
      ['How much does it cost?', ['Nothing.', 'One dollar a week.', 'The price of a notebook.'], 'It’s free.'],
      ['When don’t the children have to come?', ['When they are busy.', 'On Thursdays.', 'When the club starts.'], 'Read the second part.'],
      ['What is the only rule?', ['You have to choose what to do.', 'You have to paint.', 'You have to bring a friend.'], '“That’s the only rule.”'],
      ['What do the two boys make?', ['A boat.', 'A poster.', 'A tree house.'], 'Read the third part.'],
      ['What does Ms. Green think about Sam at first?', ['It’s fine that he is only looking.', 'He is lazy and has to go home.', 'He has to paint like Ana.'], '“Looking is OK, too.”'],
      ['Where does Sam’s idea come from?', ['From the clouds.', 'From the poster.', 'From Ana’s picture.'], 'What is he looking at?'],
      ['Why does Sam need a big notebook?', ['For his cloud book.', 'For his homework.', 'For Ms. Green’s poster.'], 'Read the last part.']
    ]
  },
  'mixed-story-museum': {
    bank: 'mixed-story', title: 'The Museum Trip', image: 'stay-together',
    text: 'The class is on the bus to the museum. “Listen, please,” says Ms. Rosa. “We have to stay together. You can take photos, but you can’t use a flash. You don’t have to write anything today. Just look!”\n\nIn the museum, there is a huge dinosaur. Sam wants to touch its foot, but the sign says no. Ana doesn’t have to draw, but she does. She sits on the floor with her pencils.\n\nAt twelve, Ms. Rosa counts the children. “… twenty-two, twenty-three. Somebody isn’t here!” They can’t find Ana. Everyone has to go back. She is still in front of the dinosaur, and three visitors are watching her.\n\n“I’m sorry,” says Ana. “I have to look at the clock next time.” The museum guide looks at the picture. “Can we put this on our wall?” she asks.',
    questions: [
      ['What can the children do in the museum?', ['Take photos without a flash.', 'Touch the dinosaur.', 'Go around alone.'], 'Read the teacher’s rules.'],
      ['What isn’t necessary today?', ['Writing.', 'Staying together.', 'Listening to the teacher.'], 'Find don’t have to.'],
      ['Why doesn’t Sam touch the dinosaur?', ['It is not allowed.', 'It is too far away.', 'He doesn’t want to.'], 'Read the sign.'],
      ['Why does Ana draw?', ['Because she wants to.', 'Because she has to.', 'Because Sam asks her.'], '“Ana doesn’t have to draw, but she does.”'],
      ['How many children are in the class?', ['Twenty-four.', 'Twenty-three.', 'Twenty-two.'], '23 are there, and one isn’t.'],
      ['Which rule does Ana forget?', ['Stay with the group.', 'Don’t use a flash.', 'Bring a pencil.'], 'Everyone has to go back for her.'],
      ['How do the visitors feel about Ana’s picture?', ['They like it.', 'They are angry.', 'They don’t see it.'], 'They stop and watch.'],
      ['What does the guide want to do?', ['Show Ana’s picture in the museum.', 'Buy Ana’s pencils.', 'Clean the wall.'], '“Can we put this on our wall?”']
    ]
  },
  'mixed-story-newboy': {
    bank: 'mixed-story', title: 'Two Schools', image: 'school-day',
    text: 'Deniz is new in Leo’s class. Last year he went to a school in the mountains. At break, everybody asks him questions.\n\n“Do you have to wear a uniform there?” asks Mia. “No, we don’t have to,” says Deniz. “But in winter we have to wear boots in class!” “Can you go home for lunch?” asks Sam. “Yes, we can. The village is small. I can walk home in two minutes.”\n\nLeo tells him about this school. “We have to wear a uniform, and we can’t run in the hall. But we don’t have to bring food. The cafeteria is great.”\n\nDeniz is quiet for a moment. “I miss my old teacher,” he says. “Can I write to her from here?” “Of course!” says Ana. “And you don’t have to do it alone. We can all write something!”',
    questions: [
      ['Where was Deniz’s old school?', ['In the mountains.', 'By the sea.', 'In a big city.'], 'Read the first part.'],
      ['What was necessary there in winter?', ['Wearing boots in class.', 'Wearing a uniform.', 'Bringing lunch.'], 'Find have to and winter.'],
      ['Why was it easy to go home for lunch?', ['His home was very near.', 'He had a fast bike.', 'The school had no roof.'], 'It takes two minutes.'],
      ['Which rule is only at Leo’s school?', ['Pupils have to wear a uniform.', 'Pupils have to wear boots.', 'Pupils can go home for lunch.'], 'Compare the two schools.'],
      ['What don’t the pupils have to bring to Leo’s school?', ['Food.', 'A uniform.', 'Books.'], 'Why is the cafeteria great?'],
      ['How does Deniz feel in the last part?', ['A little sad.', 'Very angry.', 'Bored.'], '“I miss my old teacher.”'],
      ['What does Ana mean?', ['Deniz’s new friends want to help him.', 'Deniz can’t write a letter.', 'The letter has to be long.'], '“You don’t have to do it alone.”'],
      ['What are they going to do next?', ['Write a letter together.', 'Go to the mountains.', 'Change the school rules.'], 'Read the last sentence.']
    ]
  }
};

// ===================== choose (three options, one right) =====================
export const CHOICES = {
  'can-situation': [
    ['You are at the library. You want to take a book home. What do you say?', ['Can I check out this book, please?', 'Can you check out this book for the teacher?', 'I can’t read this book.'], 'You are asking for permission.'],
    ['Your hands are full, and the door is closed. Leo is next to it.', ['Can you open the door, please?', 'Can I open your bag?', 'Can you close the door?'], 'You need help.'],
    ['It is dark, and Sam doesn’t have a light. What is true?', ['He can’t read his book.', 'He can see everything.', 'He can count all the birds in the trees.'], 'What is difficult in the dark?'],
    ['Mia is three meters from the board, but she forgot her glasses.', ['She can’t see the small words.', 'She can’t hear the teacher.', 'She can’t sit down.'], 'What are glasses for?'],
    ['Leo speaks Turkish and English. A visitor speaks only Turkish.', ['Leo can help the visitor.', 'Leo can’t understand the visitor.', 'The visitor can’t speak.'], 'Which language do they share?'],
    ['The teacher speaks very fast. You don’t understand. What do you say?', ['Can you say that again, please?', 'Can I speak faster?', 'Can you sit down?'], 'You want to hear it again.'],
    ['Ana broke her arm, so she is wearing a cast.', ['She can walk, but she can’t play the piano.', 'She can’t walk, but she can swim.', 'She can do everything today.'], 'You need two arms to …'],
    ['You are hungry, and there is one sandwich on the table. It isn’t yours.', ['Can I have this sandwich, please?', 'I can eat it now. Bye!', 'Can you be hungry?'], 'Ask before you take it.'],
    ['The baby can say “mama” and “ball”. She is one year old.', ['She can say two words.', 'She can tell a long story.', 'She can’t say anything.'], 'Count the words.'],
    ['The lift has a sign: “4 people.” There are four people in it, and Dad arrives.', ['He can’t get in now.', 'He can get in with two friends.', 'He can take the lift home.'], '4 + 1 = 5'],
    ['Sam is helping Mia with her bike. She says, “Thanks, but I can do it myself.” What does she mean?', ['She doesn’t need help.', 'She wants more help.', 'She can’t ride a bike.'], 'myself = without help'],
    ['Leo can swim 10 meters. The pool is 25 meters long.', ['He can’t swim to the other side without a stop.', 'He can swim the pool twice without a stop.', 'He can’t swim at all.'], 'Compare 10 and 25.'],
    ['A penguin and a parrot are talking. Who says, “I can’t fly, but I can swim very well”?', ['The penguin.', 'The parrot.', 'Both of them.'], 'Which bird lives near cold water?'],
    ['You want to know about Mia’s talent. What do you ask?', ['What can you do well?', 'What are you doing now?', 'Can I go home?'], 'talent = something you do well'],
    ['Mom is on the phone. She shows one hand to Sam: stop. What does she mean?', ['“I can’t talk to you now.”', '“You can shout.”', '“Can you call me?”'], 'She is busy.'],
    ['The shop is open from nine to five. It is half past five.', ['We can’t buy milk there now.', 'We can go in now.', 'We can’t go there tomorrow.'], 'Is the shop open now?']
  ],
  'can-same': [
    ['Sam knows how to skate.', ['Sam can skate.', 'Sam can’t skate.', 'Sam wants to skate.'], 'know how to = can'],
    ['Leo is able to lift this box.', ['Leo can lift this box.', 'Leo likes this box.', 'Leo can’t lift this box.'], 'be able to = can'],
    ['Is it OK if I sit here?', ['Can I sit here?', 'Can you sit here?', 'Do I sit here every day?'], 'Ask for permission.'],
    ['Please turn off the music.', ['Can you turn off the music, please?', 'Can I turn on the music?', 'You can’t hear the music.'], 'It is a request.'],
    ['Food is not allowed in the gym.', ['You can’t eat in the gym.', 'You can eat in the gym.', 'You can’t find the gym.'], 'not allowed = can’t'],
    ['It’s impossible to see the stage from here.', ['We can’t see the stage from here.', 'We can see the stage well.', 'We don’t like the stage.'], 'impossible = can’t'],
    ['Ana is very good at drawing.', ['Ana can draw very well.', 'Ana can’t draw.', 'Ana is drawing now.'], 'good at = can … well'],
    ['Photos are OK, but no videos, please.', ['You can take photos, but you can’t make videos.', 'You can make videos, but you can’t take photos.', 'You can’t take photos or make videos.'], 'What is OK? What isn’t?'],
    ['Mia speaks Spanish, and she speaks French, too.', ['Mia can speak two languages.', 'Mia can’t speak French.', 'Mia can speak only Spanish.'], 'Count the languages.'],
    ['The baby is too young to walk.', ['The baby can’t walk yet.', 'The baby can walk fast.', 'The baby walks every day.'], 'too young = not now']
  ],
  'have-situation': [
    ['The library book is due today. It’s four o’clock, and the library closes at five.', ['Mia has to return it now.', 'Mia has to read it again next week.', 'Mia has to buy a new library.'], 'due today = the last day'],
    ['Leo’s bus leaves at 7:40. He needs ten minutes to walk to the bus stop.', ['He has to leave home at 7:30 or earlier.', 'He has to leave home at 7:45.', 'He has to leave home at 8:00.'], '7:40 – 10 minutes = …'],
    ['There is no milk, no bread and no fruit in the kitchen.', ['Somebody has to go to the market.', 'Somebody has to wash the car.', 'Somebody has to turn off the lights.'], 'What does the family need?'],
    ['You are flying to another country. What do you have to show at the airport?', ['Your passport.', 'Your school bag.', 'Your lunch box.'], 'Everybody has to have one.'],
    ['The sign on the pool door says: “Shower first!”', ['Swimmers have to take a shower before they swim.', 'Swimmers have to shower at home after they swim.', 'Swimmers have to bring a door.'], 'first = before'],
    ['Ms. Rosa’s voice is very soft today, and the class is noisy.', ['We have to be quiet to hear her.', 'We have to sing louder.', 'She has to sit under the desk.'], 'How can everybody hear her?'],
    ['Sam’s football shoes are very muddy, and Mom has just cleaned the floor.', ['He has to take off his shoes at the door.', 'He has to run on the floor.', 'He has to clean the football.'], 'Think about the clean floor.'],
    ['The class play is on Friday. Ana has forty lines to learn.', ['She has to practise every day.', 'She has to forget her lines.', 'She has to come on Saturday.'], 'Forty lines is a lot.'],
    ['Your team has nine players, but the game needs ten.', ['We have to find one more player.', 'We have to find nine more players.', 'One player has to go home.'], '10 – 9 = …'],
    ['Dad’s car stops in the middle of the road. There is no gas in it.', ['He has to put gas in the car.', 'He has to wash the windows.', 'He has to drive faster.'], 'A car can’t go without it.'],
    ['It’s Leo’s turn to feed the class fish, but he is at the dentist.', ['Somebody else has to feed them.', 'The fish have to feed Leo.', 'Leo has to feed the dentist.'], 'The fish are still hungry.'],
    ['Pilots, doctors and bus drivers: what is true for all of them?', ['They have to be careful at work.', 'They have to wear a red hat.', 'They have to work on a plane.'], 'People’s lives are in their hands.'],
    ['The test has two pages, and Mia finished only page one.', ['She has to turn the page and go on.', 'She has to give the paper back now.', 'She has to do page one again.'], 'What is left?'],
    ['A guest is coming, and there are four chairs for five people.', ['We have to bring one more chair.', 'We have to take one chair away.', 'We have to eat five dinners.'], '5 – 4 = …']
  ],
  'have-same': [
    ['It is necessary for us to wear helmets.', ['We have to wear helmets.', 'We like wearing helmets.', 'We are wearing helmets now.'], 'necessary = have to'],
    ['Ana can’t go out before she finishes her homework.', ['Ana has to finish her homework first.', 'Ana has to go out first.', 'Ana finishes her homework outside.'], 'Which one is first?'],
    ['The rule is: everyone brings a signed form.', ['Everyone has to bring a signed form.', 'Someone wants to bring a form.', 'Everyone signs the teacher’s book.'], 'A rule = have to'],
    ['Is it necessary for Leo to come early?', ['Does Leo have to come early?', 'Does Leo like coming early?', 'Is Leo early every day?'], 'Ask about a rule.'],
    ['Stop at the red light! It’s the law.', ['Drivers have to stop at a red light.', 'Drivers want to stop at a red light.', 'Drivers stop at every light.'], 'a law = a rule for everybody'],
    ['My sister’s job starts at six in the morning.', ['She has to get up very early.', 'She has to work at night.', 'She has to go to bed at six.'], 'What does she have to do before six?'],
    ['“No shoes on the mat, please.”', ['You have to take off your shoes.', 'You have to buy new shoes.', 'You have to clean the mat.'], 'What do you do with your shoes?'],
    ['What is necessary for the trip?', ['What do we have to bring?', 'What do we usually eat?', 'Where are we going?'], 'necessary = have to'],
    ['The plants die without water.', ['We have to water the plants.', 'We have to cut the plants.', 'The plants have to stay in the dark.'], 'What do plants need?'],
    ['Every player needs a number on his or her shirt.', ['Players have to wear a number.', 'Players have to count their shirts.', 'One player has to wear ten numbers.'], 'needs = has to have']
  ],
  'dont-situation': [
    ['The concert is free, and Mia is looking for her money.', ['You don’t have to pay, Mia.', 'You have to pay twice, Mia.', 'You have to go home, Mia.'], 'free = 0 dollars'],
    ['The bus is late, so the driver waits for everybody. Leo is running.', ['You don’t have to run!', 'You have to run faster!', 'You have to drive the bus!'], 'Does he need to run?'],
    ['Sam already has a pencil, a ruler and an eraser in his bag.', ['He doesn’t have to borrow any.', 'He has to buy three pencils.', 'He has to leave his bag at home.'], 'already = he has them now'],
    ['The guide speaks Turkish and English. Dad doesn’t speak English.', ['Dad doesn’t have to speak English to the guide.', 'Dad has to learn English today.', 'The guide doesn’t have to speak.'], 'They can use Turkish.'],
    ['“Answer three of the five questions.”', ['We don’t have to answer all of them.', 'We have to answer five questions.', 'We don’t have to answer any questions.'], '3 of 5'],
    ['Grandma has a dishwasher now.', ['She doesn’t have to wash the dishes by hand.', 'She has to wash the dishes twice.', 'She doesn’t have to eat dinner.'], 'What does the machine do?'],
    ['The teacher says, “You can finish it at home or in class.”', ['We don’t have to finish it in class.', 'We don’t have to finish it.', 'We have to finish it in class.'], 'There are two OK places.'],
    ['It’s warm and sunny. Ana’s little brother is putting on his gloves.', ['He doesn’t have to wear gloves today.', 'He has to wear two hats.', 'He doesn’t have to wear shoes in the street.'], 'When do we need gloves?'],
    ['The museum has big lockers, and they are free.', ['Visitors don’t have to carry their bags.', 'Visitors have to carry their bags on their heads.', 'Visitors don’t have to look at the pictures.'], 'What do you put in a locker?'],
    ['Leo knows the song very well.', ['He doesn’t have to look at the words.', 'He has to read every word.', 'He doesn’t have to open his mouth.'], 'The words are in his head.'],
    ['Mia’s big sister is eighteen and has finished school.', ['She doesn’t have to do homework any more.', 'She has to go to Mia’s class.', 'She doesn’t have to eat or sleep.'], 'What stops after school?'],
    ['“Bring a friend if you want!” says the invitation.', ['You can go alone. You don’t have to bring a friend.', 'You have to bring a friend.', 'You don’t have to go with your shoes on.'], 'if you want = you can choose']
  ],
  'dont-same': [
    ['It isn’t necessary to bring lunch.', ['You don’t have to bring lunch.', 'You have to bring lunch.', 'You don’t like lunch.'], 'not necessary = don’t have to'],
    ['A tie is optional for Leo.', ['Leo doesn’t have to wear a tie.', 'Leo has to wear a tie.', 'Leo doesn’t have a tie.'], 'optional = you can choose'],
    ['There is no need to shout.', ['You don’t have to shout.', 'You have to shout.', 'You never shout.'], 'no need = not necessary'],
    ['Ana can come, or she can stay at home. Both are fine.', ['Ana doesn’t have to come.', 'Ana has to come.', 'Ana doesn’t want to come.'], 'Two choices, both OK.'],
    ['Is it OK if I don’t finish today?', ['Do I have to finish today?', 'Can I finish yesterday?', 'Am I finishing now?'], 'Ask: is it necessary?'],
    ['My parents work from Monday to Friday. Today is Saturday.', ['They don’t have to work today.', 'They have to work today.', 'They don’t have to work on Monday.'], 'Is Saturday a work day for them?'],
    ['Children under six travel free.', ['They don’t have to buy a ticket.', 'They have to buy two tickets.', 'They don’t have to sit on the bus.'], 'free = no ticket money'],
    ['You are welcome to help, but it’s your choice.', ['You don’t have to help.', 'You have to help.', 'You aren’t helpful.'], 'your choice = not necessary'],
    ['The robot cleans the floor for us.', ['We don’t have to clean the floor.', 'We have to clean the robot’s house.', 'The floor doesn’t have to be clean.'], 'Who does the job?'],
    ['Write in blue or black. It doesn’t matter.', ['You don’t have to write in blue.', 'You have to write in blue.', 'You don’t have to write.'], 'Two colors are OK.']
  ],
  'mixed-sign': [
    ['A sign at the zoo: “Do not feed the animals.”', ['You can’t give the lions your sandwich.', 'You don’t have to give the lions your sandwich, but it’s OK.', 'You have to give the lions your sandwich.'], 'Do not = not allowed'],
    ['A note on the fridge: “Eat the cake if you want. Love, Mom”', ['You can eat the cake, but you don’t have to.', 'You have to eat the cake.', 'You can’t eat the cake.'], 'if you want = your choice'],
    ['A sign on a door: “Staff only.” Leo is a pupil.', ['Leo can’t go in.', 'Leo has to go in.', 'Leo doesn’t have to go in, but it’s OK.'], 'only = just for them'],
    ['A poster: “Costume party! No costume? No problem!”', ['Guests don’t have to wear a costume.', 'Guests can’t wear a costume.', 'Guests have to wear a costume.'], '“No problem!”'],
    ['On the plane: “Fasten your seat belt.”', ['Passengers have to wear a seat belt.', 'Passengers don’t have to wear a seat belt.', 'Passengers can’t wear a seat belt.'], 'Is it a rule or a choice?'],
    ['At the pool: “Children under 10 only with an adult.” Sam is nine.', ['Sam can’t swim here alone.', 'Sam doesn’t have to swim with an adult.', 'Sam has to swim alone.'], '9 is under 10.'],
    ['In class: “Work alone or with a partner.”', ['You don’t have to work with a partner.', 'You can’t work with a partner.', 'You have to work alone.'], 'or = two choices'],
    ['On a bottle: “Keep away from children.”', ['Children can’t touch this bottle.', 'Children have to open this bottle.', 'Children don’t have to drink it all.'], 'Is it safe for children?'],
    ['At the cinema: “Please turn off your phone.”', ['You have to turn off your phone.', 'You don’t have to turn off your phone.', 'You can call your friends now.'], 'It is a rule.'],
    ['On the test: “Use a pencil. No pens.”', ['You have to use a pencil, and you can’t use a pen.', 'You can use a pencil or a pen.', 'You don’t have to use a pencil.'], 'There are two rules here.'],
    ['In the park: “Dogs welcome. Keep them on a lead.”', ['You can bring a dog, but it has to be on a lead.', 'You can’t bring a dog.', 'You have to bring a dog.'], 'welcome = OK'],
    ['Ms. Rosa: “The last question is a bonus.”', ['We don’t have to answer it, but we can.', 'We can’t answer it.', 'We have to answer it first.'], 'bonus = extra'],
    ['Leo says: “I can’t come. I have to look after my brother.” What is the problem?', ['He is not free.', 'He doesn’t have a brother.', 'He doesn’t want to help at home.'], 'What is necessary for Leo?'],
    ['Mia says: “I don’t have to go, but I’m going!” How does she feel?', ['She wants to go.', 'She is angry because it’s a rule.', 'She can’t find the place.'], 'Nobody says she has to.'],
    ['Which one is a rule for safety?', ['You have to wear a helmet on a bike.', 'You can wear blue socks.', 'You don’t have to like football.'], 'What protects you?'],
    ['Which question asks for permission?', ['Can I leave early today?', 'Do I have to leave early today?', 'Can you swim?'], 'permission = Is it OK?']
  ],
  'words-riddles': [
    ['You give something to a friend, and your friend gives it back later.', ['lend', 'throw away', 'check out'], 'It is for a short time.'],
    ['You stand behind other people and wait for your turn.', ['wait in line', 'raise your hand', 'take a quiz'], 'You do this at the bus stop.'],
    ['The floor is wet and the desks are dirty. What do you do?', ['clean up', 'sit down', 'carry'], 'You need a cloth.'],
    ['This person keeps the school clean and fixes small things.', ['a janitor', 'a librarian', 'a principal'], 'He or she has a mop.'],
    ['This person is the head of the school.', ['a principal', 'a cafeteria worker', 'a librarian'], 'He or she has an office.'],
    ['It is a big room with a stage and many seats.', ['an auditorium', 'a hall', 'a cafeteria'], 'You watch a show here.'],
    ['You play basketball in this big room.', ['a gym', 'a library', 'an office'], 'You wear sneakers here.'],
    ['You carry a tray here, and it smells good at noon.', ['a cafeteria', 'an auditorium', 'a classroom'], 'You eat here.'],
    ['It has two legs, but it can’t walk. You wear it in summer.', ['shorts', 'a tie', 'socks'], 'It is not long.'],
    ['It goes round your neck, and it isn’t a scarf. Some uniforms have it.', ['a tie', 'a skirt', 'a jacket'], 'It is long and thin.'],
    ['You put them on before your shoes.', ['socks', 'a shirt', 'a jacket'], 'They keep your feet warm.'],
    ['Every pupil in the school wears the same one.', ['a uniform', 'a T-shirt with your name', 'a costume'], 'uni = one'],
    ['Your parents sign this before a trip.', ['a permission form', 'a library card', 'a school bus'], 'It says “Yes, my child can go.”'],
    ['The class goes to a zoo or a museum to learn.', ['a field trip', 'a quiz', 'a study goal'], 'You need a bus for it.'],
    ['You do something again and again to get better at it.', ['practice', 'permission', 'a roof'], '… makes perfect.'],
    ['Your friend is trying hard but is sad. What can you say?', ['Keep trying! You’re almost there!', 'No, thank you.', 'Of course not.'], 'Encourage your friend.'],
    ['It has a roof and walls, and it can move on water.', ['a boat school', 'a forest school', 'a gym'], 'Children learn on the river.'],
    ['It rains, and the ground gets like this.', ['muddy', 'dry', 'heavy'], 'Your boots get dirty.']
  ]
};

// ===================== long dialogues (four lines) =====================
export const TALKS = {
  'school-talk': [
    [[['Leo', 'Excuse me. Can I check out this book?'], ['Librarian', 'Of course. Do you have your card?'], ['Leo', '___'], ['Librarian', 'No problem. What’s your name?']], ['Sorry, I left it at home.', 'Yes, here it is.', 'I don’t like cards.'], 'She asks for his name. Why?'],
    [[['Ana', 'Do we have to dress up for the photo?'], ['Ms. Rosa', 'Yes. A white shirt and dark pants or a skirt.'], ['Ana', '___'], ['Ms. Rosa', 'No, you don’t. Sneakers are fine.']], ['Do we have to wear black shoes?', 'Can I bring my cat?', 'Is it on Friday?'], 'Read the last answer.'],
    [[['Sam', 'Let me help you with those books.'], ['Mia', '___'], ['Sam', 'Are you sure? They look heavy.'], ['Mia', 'Well … OK. You can take two.']], ['No, thank you. I can do it.', 'Yes, please! Take them all.', 'You’re welcome.'], '“Are you sure?” → What did she say first?'],
    [[['Mom', 'Why are you still in bed?'], ['Leo', 'I don’t have to go to school today.'], ['Mom', '___'], ['Leo', 'Oh no! I thought it was Sunday!']], ['It’s Monday!', 'You’re right.', 'Good night.'], 'Which day is it?'],
    [[['Mia', 'Can you come to my house after school?'], ['Ana', 'Sorry, I can’t. I have to go to my piano lesson.'], ['Mia', '___'], ['Ana', 'Yes, I can. I don’t have a lesson on Wednesday.']], ['Can you come tomorrow?', 'Do you like the piano?', 'Why can’t I play?'], 'Ana says yes to another day.'],
    [[['Sam', 'I failed again. I can’t do this trick.'], ['Leo', '___'], ['Sam', 'Really? You think so?'], ['Leo', 'Yes! You were much better this time.']], ['Keep trying! You’re almost there.', 'You’re right. Stop now.', 'Can I have your cards?'], 'Leo is encouraging him.'],
    [[['Driver', 'Good morning! Tickets, please.'], ['Ana', 'My brother is four. ___'], ['Driver', 'No, he doesn’t. Children under six travel free.'], ['Ana', 'Great! Then one ticket, please.']], ['Does he have to have a ticket?', 'Can he drive the bus?', 'Do I have to sit down?'], 'The driver says “he doesn’t”.'],
    [[['Guide', 'Welcome to the zoo! Any questions?'], ['Leo', 'Can we feed the giraffes?'], ['Guide', '___ They have special food.'], ['Leo', 'OK. Can we take photos?']], ['No, I’m sorry, you can’t.', 'Yes, you have to.', 'No, they don’t.'], 'They have special food.'],
    [[['Principal', 'Come in, Sam. You aren’t in trouble.'], ['Sam', 'Oh, good! ___'], ['Principal', 'I want to say thank you. You helped the new girl.'], ['Sam', 'It was easy. She’s really nice.']], ['Why am I here?', 'Where is your office?', 'Do I have to help her?'], 'The principal gives a reason.'],
    [[['Ms. Rosa', 'You finished early, Mia. Well done!'], ['Mia', 'What do I have to do now?'], ['Ms. Rosa', '___ You can read or draw.'], ['Mia', 'Great! I have a new comic.']], ['You don’t have to do anything special.', 'You have to start again.', 'You can’t sit here.'], 'She can choose.'],
    [[['Dad', 'Do you have to take lunch on the trip?'], ['Leo', 'Yes, and a bottle of water.'], ['Dad', 'And money?'], ['Leo', '___ The tickets are free.']], ['No, we don’t have to bring money.', 'Yes, a lot of money.', 'No, we can’t eat.'], 'Free tickets!'],
    [[['Ana', 'Can I borrow your ruler?'], ['Sam', 'Sure. But I have to use it, too.'], ['Ana', '___'], ['Sam', 'OK. Here you are.']], ['I can give it back in a minute.', 'I can keep it for a year.', 'I don’t have to use it.'], 'Sam needs it soon.']
  ]
};

// ===================== free example sentences: many patterns =====================
export const SAY = {
  can: ['I **can** hear you, but I **can’t** see you.', '**What can** we do on a rainy day?', 'My grandpa is eighty, and he **can** still ride a bike.', 'If you finish early, you **can** read a comic.', '**Can** I ask you something? — Sure!', 'She **can** play the violin, and she **can** sing, too.', 'We **can’t** start because Leo isn’t here yet.', '**Who can** answer this question?', 'You **can** sit with us if you want.', 'This robot **can** dance, but it **can’t** jump.', '**How many** languages **can** you speak?', 'I’m sorry, I **can’t** remember your name.', '**Can** you wait here until I come back?', 'Nobody **can** eat ten pizzas!', 'Shh! You **can’t** talk during the film.', 'Cats **can** see very well in the dark.', '**Where can** I buy a ticket?', 'You **can’t** park here. It’s for the school bus.'],
  have: ['I’m sorry, I **have to** go now.', 'We **have to** hurry, or we’ll miss the train.', '**What time** do you **have to** get up?', 'Mom **has to** work late, so Dad is cooking.', 'Before we eat, we **have to** wash our hands.', 'My tooth hurts. I **have to** see the dentist.', '**Why** does she **have to** leave so early?', 'Everyone **has to** wear a helmet in the skate park.', 'If you want to win, you **have to** practise.', 'Our plane is at six, so we **have to** get up at three!', '**Who has to** clean the board today?', 'He **has to** speak slowly because we are learning.', 'First you **have to** mix the eggs and the milk.', 'Do I **have to** say it again? — Yes, please.', 'Every player **has to** touch the ball once.', '**How long** do we **have to** wait?'],
  dont: ['You **don’t have to** shout. I can hear you!', 'It’s only a game. We **don’t have to** win.', 'She **doesn’t have to** come if she is tired.', 'Good news! We **don’t have to** walk. Dad is here.', 'You **don’t have to** be perfect. Just try.', 'He **doesn’t have to** bring a gift, but it’s kind.', '**Do** we **have to** dance? — No, you can just watch.', 'I **don’t have to** ask Mom. She always says yes.', 'The door is open, so you **don’t have to** knock.', 'They **don’t have to** hurry because the film starts at eight.', 'If it rains, we **don’t have to** water the garden.', 'My sister **doesn’t have to** share a room with me.', 'You **don’t have to** know every word to understand a story.', 'Thanks, but you **don’t have to** help. I’m nearly finished.', 'A cat **doesn’t have to** go for a walk. A dog does!', 'We **don’t have to** choose now. We can think about it.']
};

// ===================== notebook pages (Learn) =====================
export const NOTES = {
  ability: {
    when: ['to say what someone **is able to** do', 'It is the same for everyone: I can, he can, they can.'],
    table: { head: ['who', 'can', 'verb'], rows: [['I / You', '**can**', 'swim.'], ['He / She / It', '**can**', 'swim.'], ['We / They', '**can**', 'swim.']] },
    watch: [['She can swim**s**.', 'She can **swim**.'], ['He **cans** run.', 'He **can** run.'], ['I can **to** sing.', 'I can **sing**.']],
    tip: 'Add **well / fast / a little**: I can swim **a little**.', say: 'can'
  },
  'can-not': {
    when: ['It is **impossible**: I can’t fly.', 'It is **not allowed**: You can’t run here.', 'can + not = **can’t**'],
    table: { head: ['who', 'can’t', 'verb'], rows: [['I / You', '**can’t**', 'fly.'], ['He / She / It', '**can’t**', 'fly.'], ['We / They', '**can’t**', 'fly.']] },
    watch: [['I **don’t can** fly.', 'I **can’t** fly.'], ['He can’t **runs**.', 'He can’t **run**.']],
    tip: 'I can’t do it **yet**! Yet = but I am trying.'
  },
  'ability-question': {
    when: ['Can jumps to the front: She can … → **Can she …?**', 'Answer with **can** or **can’t**.'],
    table: { head: ['question', 'yes', 'no'], rows: [['**Can** you swim?', 'Yes, I **can**.', 'No, I **can’t**.'], ['**Can** he swim?', 'Yes, he **can**.', 'No, he **can’t**.'], ['**Can** they swim?', 'Yes, they **can**.', 'No, they **can’t**.']] },
    watch: [['**Do** you can swim?', '**Can** you swim?'], ['Yes, I **do**.', 'Yes, I **can**.']],
    tip: 'Ask more: **What** can you cook? **How far** can you swim?'
  },
  permission: {
    when: ['to ask **“Is it OK?”**', 'to ask politely, add **please**'],
    table: { head: ['ask', 'OK', 'not OK'], rows: [['**Can I** go out, please?', 'Yes, you can.', 'Sorry, you can’t.'], ['**Can we** sit here?', 'Sure!', 'I’m sorry, no.'], ['**Can I** use your pen?', 'Here you are.', 'Sorry, I need it.']] },
    watch: [['**I can** go out?', '**Can I** go out?']],
    tip: 'Can **I** = I want to do it. Can **you** = I want you to do it.'
  },
  requests: {
    when: ['to ask someone to **do something for you**', 'Say **please** and **thank you**.'],
    table: { head: ['ask', 'yes', 'no'], rows: [['**Can you** help me, please?', 'Of course!', 'Sorry, I’m busy.'], ['**Can you** open the door?', 'No problem.', 'Sorry, I can’t reach it.'], ['**Can you** say that again?', 'Sure.', '—']] },
    watch: [['Can you **to help** me?', 'Can you **help** me?'], ['Can you help **I**?', 'Can you help **me**?']],
    tip: 'When you say no, give a reason. It sounds kinder.'
  },
  'have-to': {
    when: ['for **rules**: We have to wear a uniform.', 'for **jobs** and things that are **necessary**: I have to feed the cat.'],
    table: { head: ['who', 'have to / has to', 'verb'], rows: [['I / You / We / They', '**have to**', 'go.'], ['He / She / It', '**has to**', 'go.'], ['Leo', '**has to**', 'go.'], ['Leo and Mia', '**have to**', 'go.']] },
    watch: [['He **have to** go.', 'He **has to** go.'], ['She has to go**es**.', 'She has to **go**.'], ['I **have go**.', 'I **have to** go.']],
    tip: 'Say it fast: “hafta” and “hasta”.', say: 'have'
  },
  'do-we-have-to': {
    when: ['to ask if something is **necessary**', 'Answer with **do / does**, not with have.'],
    table: { head: ['question', 'yes', 'no'], rows: [['**Do** you **have to** go?', 'Yes, I **do**.', 'No, I **don’t**.'], ['**Does** he **have to** go?', 'Yes, he **does**.', 'No, he **doesn’t**.'], ['**Do** they **have to** go?', 'Yes, they **do**.', 'No, they **don’t**.']] },
    watch: [['Does he **has to** go?', 'Does he **have to** go?'], ['Yes, I **have**.', 'Yes, I **do**.']],
    tip: '**What / When / Why** do we have to …?'
  },
  optional: {
    when: ['It is **not necessary**. You can choose.', 'You can do it if you **want** to.'],
    table: { head: ['who', 'don’t / doesn’t have to', 'verb'], rows: [['I / You / We / They', '**don’t have to**', 'pay.'], ['He / She / It', '**doesn’t have to**', 'pay.']] },
    watch: [['He **don’t** have to pay.', 'He **doesn’t** have to pay.'], ['She doesn’t **has** to pay.', 'She doesn’t **have** to pay.'], ['I **haven’t to** pay.', 'I **don’t have to** pay.']],
    tip: 'Test it: “It’s OK if I don’t.” → don’t have to.', say: 'dont'
  },
  'cant-or-dont': {
    when: ['Ask: **Is it OK if I do it?**', 'No → **can’t**. Yes, it’s my choice → **don’t have to**.'],
    table: { head: ['', 'Is it OK?', 'Is it necessary?'], rows: [['**have to**', '✓', '✓ yes'], ['**don’t have to**', '✓', '✗ no'], ['**can**', '✓', '✗ no'], ['**can’t**', '✗', '—']] },
    watch: [['You **don’t have to** touch fire!', 'You **can’t** touch fire!'], ['It’s free. We **can’t** pay.', 'It’s free. We **don’t have to** pay.']],
    tip: 'One small word changes everything. Read the reason first.'
  },
  connectors: {
    when: ['**and** = one more idea', '**but** = a different idea', '**or** = a choice'],
    table: { head: ['word', 'example'], rows: [['**and**', 'I can sing, **and** I can dance.'], ['**but**', 'I can sing, **but** I can’t dance.'], ['**or**', 'You can sing **or** dance.']] },
    watch: [['I can swim, **and** I can’t dive.', 'I can swim, **but** I can’t dive.']],
    tip: '**because** gives a reason: I can’t come **because** I’m sick.'
  },
  'trip-rules': {
    when: ['**required** → have to', '**optional** → don’t have to', '**not allowed** → can’t', '**OK** → can'],
    table: { head: ['the teacher says', 'the rule'], rows: [['“Bring your form.”', 'We **have to** bring it.'], ['“A camera is optional.”', 'We **don’t have to** bring one.'], ['“No running!”', 'We **can’t** run.'], ['“Photos are OK.”', 'We **can** take photos.']] },
    tip: 'Write four rules for your next trip: one of each kind.'
  },
  'school-actions': {
    when: ['We use these words **every day** at school.', 'Some have two parts: **clean up, sit down, throw away**.'],
    table: { head: ['action', 'with …'], rows: [['**lend**', 'a pencil to a friend'], ['**throw away**', 'paper'], ['**check out**', 'a library book'], ['**raise**', 'your hand']] },
    watch: [['Can you **borrow** me a pen?', 'Can you **lend** me a pen?']],
    tip: 'I **lend** (I give). I **borrow** (I take).'
  },
  'offer-help': {
    when: ['**Offer** when somebody has a problem.', 'Say **thank you**, also when you say no.'],
    table: { head: ['offer', 'yes', 'no'], rows: [['**Can I help you?**', 'Yes, please.', 'No, thank you.'], ['**Let me help you.**', 'Thanks a lot!', 'It’s OK, I can do it.']] },
    watch: [['Let me **to help** you.', 'Let me **help** you.']]
  },
  'places-and-people': {
    when: ['Say **in** the library, **in** the gym.', 'Say what the person **does** there.'],
    table: { head: ['place', 'person', 'job'], rows: [['library', 'librarian', 'finds books'], ['cafeteria', 'cafeteria worker', 'serves food'], ['office', 'principal', 'leads the school'], ['the whole school', 'janitor', 'keeps it clean']] },
    tip: 'library → librar**ian**'
  },
  'describe-character': {
    when: ['Say what you think: **I think …**', 'Give a detail from the story: **because …**'],
    table: { head: ['word', 'because …'], rows: [['**helpful**', 'she carries his books.'], ['**honest**', 'he tells the truth.'], ['**patient**', 'she waits and doesn’t shout.'], ['**brave**', 'he tries again after he falls.']] },
    tip: 'I think Mia is **helpful because** she carries a book for Leo.'
  },
  clothes: {
    when: ['**a** shirt, **a** skirt, **a** tie, **a** jacket', 'no **a**: jeans, pants, shorts, socks, shoes'],
    table: { head: ['one', 'two parts: always + s'], rows: [['a shirt', 'jean**s**'], ['a skirt', 'pant**s**'], ['a tie', 'short**s**'], ['a jacket', 'sock**s**, shoe**s**']] },
    watch: [['He is wearing **a jeans**.', 'He is wearing **jeans**.']],
    tip: '**a pair of** jeans = one'
  },
  'different-schools': {
    when: ['**like** my school = the same', '**different from** my school = not the same'],
    table: { head: ['school', 'special', 'children have to …'], rows: [['boat school', 'it moves on the river', 'wait for the boat'], ['forest school', 'lessons under trees', 'wear boots'], ['tree school', 'a tree in the classroom', '—']] },
    tip: '**Both** schools have teachers. **Only** one can move!'
  },
  encouragement: {
    when: ['First say what is **good**.', 'Then say **one thing** to try.'],
    table: { head: ['your friend …', 'you say …'], rows: [['finished!', '**Great job!** · **Well done!**'], ['is still trying', '**Keep trying!** · **You’re almost there!**'], ['is nervous', '**You can do it!**']] },
    tip: 'Say why: Great job! **Your picture is so clear.**'
  },
  'study-goals': {
    when: ['A good goal is **small** and **clear**.', 'It has a **date**.'],
    table: { head: ['step', 'example'], rows: [['**1. What?**', 'Learn ten new words.'], ['**2. When?**', 'By Friday.'], ['**3. How?**', 'Two words a day, with cards.'], ['**4. Check**', 'Ask a friend to test me.']] },
    watch: [['I want to be better.', 'I want to read **two pages every day**.']]
  }
};

// ===================== more sentences for the notebook page of single lessons =====================
export const LESSON_SAY = {
  'can-not': ['I **can’t** find my other shoe!', 'You **can’t** use your phone in the cinema.', 'It’s too dark. We **can’t** see the path.', 'He **can’t** talk now because he is eating.', 'Snakes **can’t** close their eyes.', 'Sorry, you **can’t** come in. We’re closed.', 'She **can’t** reach the top shelf, so she needs a chair.', '**Why can’t** we go out? — It’s too windy.'],
  'ability-question': ['**What can** your little sister say?', '**How fast can** a rabbit run?', '**Can** anybody here speak German?', '**Who can** whistle? — Me! Listen!', '**Can** your dog do any tricks? — Yes, it can sit and roll over.', '**How many** push-ups **can** you do?', '**Which** animals **can** swim and fly?', '**Can** you see the moon from your window?'],
  permission: ['**Can I** go to the bathroom, please?', 'I’ve finished. **Can I** read my book now?', '**Can we** play outside after lunch? — If it isn’t raining.', '**Can I** use a red pen? — No, blue or black, please.', '**Can** Leo come with us? — Of course he can.', 'Excuse me, **can we** take a photo here?', '**When can I** go home? — In ten minutes.', 'You **can** have one more cookie, but only one!'],
  requests: ['**Can you** speak a little louder, please?', '**Can you** pass me the salt?', 'I can’t hear the film. **Can you** be quiet, please?', '**Can you** take a photo of us, please?', '**Can you** feed the cat while I’m away?', 'Mom, **can you** pick me up at five?', '**Can you** spell that for me? — Sure. L-E-N-D.', '**Can you** tell me the time, please? — It’s half past two.'],
  'do-we-have-to': ['**What do** we **have to** bring tomorrow?', '**Where do** I **have to** sign?', '**How many** pages **do** we **have to** read?', '**Do** I **have to** finish my vegetables? — Yes, you do!', '**Who does** she **have to** call?', '**Why do** they **have to** move to another city?', '**When does** the baby **have to** sleep?', '**Do** we really **have to** go now? The party is so good!'],
  'cant-or-dont': ['The pool is closed. We **can’t** swim today.', 'The pool is open, but you **don’t have to** swim. You can sit in the sun.', 'You **can’t** open my letter. It’s private!', 'You **don’t have to** open the gift now. You can wait.', 'Shh! You **can’t** talk in the exam.', 'You **don’t have to** talk if you are shy.', 'It’s a secret. You **can’t** tell anyone.', 'It isn’t a secret, but you **don’t have to** tell everyone.'],
  connectors: ['I like tea, **but** I don’t like coffee.', 'Do you want to walk **or** take the bus?', 'It was late, **so** we went home.', 'I can’t play today **because** my foot hurts.', 'She sings **and** dances at the same time.', 'The test was long, **but** it wasn’t hard.', 'Take an umbrella, **or** you will get wet!', 'He is small, **but** he is very strong.'],
  'trip-rules': ['We **have to** be at the bus at 8:15.', 'We **can** sit next to our friends.', 'We **don’t have to** bring money because the tickets are free.', 'We **can’t** leave the group without a teacher.', 'We **have to** wear comfortable shoes.', 'We **can** eat our sandwiches in the park.', 'We **can’t** feed the animals.', 'We **don’t have to** take notes. The guide gives us a booklet.'],
  'school-actions': ['Can you **lend** me your eraser for a second?', 'Don’t **throw away** that box! We can use it.', '**Sit down**, please. The film is starting.', 'Everybody **stands up** when the principal comes in.', 'We are **taking a quiz** on Friday. Are you ready?', 'If you know the answer, **raise your hand**.', 'She **checked out** three books about space.', 'After the party, we all **cleaned up** together.'],
  'offer-help': ['You look lost. **Can I help you?**', 'That bag looks heavy. **Let me take** one side.', 'Do you **need a hand** with the chairs?', 'I can hold the door **for you**.', '**No, thank you.** I’m nearly done.', 'Oh, **yes, please!** You’re so kind.', '**Thanks for your help!** — You’re welcome.', 'I don’t understand this. — **Let’s look** at it together.'],
  'places-and-people': ['Where’s the **principal’s office**? — Next to the front door.', 'The **auditorium** is full tonight. All the parents are here.', 'Our **librarian** knows every book by heart!', 'Walk down the **hall** and turn left at the stairs.', 'The **janitor** has a hundred keys. Which one is it?', 'It smells like pizza in the **cafeteria**!', 'We change our shoes before we go into the **gym**.', 'There are twenty-four desks in our **classroom**.'],
  'describe-character': ['Grandpa tells the same joke every day. He is **funny**.', 'She never gives up. She is **strong**.', 'Leo asks a lot of questions. He is **curious**.', 'My sister always knows when I’m sad. She is **caring**.', 'He says hello to every new pupil. He is **friendly**.', 'What is your best friend **like**?', 'Is the boy in the story **brave** or just lucky?', 'I like Mia **because** she listens to everybody.'],
  clothes: ['**What are you wearing** today?', 'These **jeans** are too short for me now.', 'Is that your **jacket** on the floor?', 'My **socks** don’t match. One is blue, and one is green!', 'It’s cold, so put on a **sweater**.', 'Whose **sneakers** are these? — They’re Leo’s.', 'He takes off his **tie** as soon as he gets home.', 'We don’t wear a **uniform** on the last day of school.'],
  'different-schools': ['In winter, the forest school **lights a fire**.', 'The boat picks up the children, and **the lesson starts** on the river.', 'My cousin studies **at home** with her mom.', 'Some schools have only **ten pupils**.', '**Imagine** a classroom without walls!', 'Their playground is on the **roof**.', '**Which school** would you like to visit?', 'The schools look different, **but** the children laugh in the same way.'],
  encouragement: ['**Don’t give up!** You were so close.', '**Good luck** with your quiz tomorrow!', 'It’s OK. **Everybody makes mistakes.**', '**You did it!** I knew you could.', '**Take your time.** There’s no hurry.', 'That was **much better** than last week.', '**I’m proud of you.**', 'Let’s try again **together**.'],
  'study-goals': ['This week, I want to **learn ten new words**.', 'I practise for **fifteen minutes** before dinner.', 'I put my phone in another room **when I study**.', 'My goal was too big, so I made it **smaller**.', '**How did it go?** — I finished two days early!', 'I write my goal on a card and put it **on the wall**.', '**What helps you** when you study?', 'If I reach my goal, I’m going to **bake a cake**!']
};
