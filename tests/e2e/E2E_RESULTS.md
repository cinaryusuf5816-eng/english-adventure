# E2E results (generated)

Date: 2026-12-31T07:48:41.235Z

Environment: Windows darwin· Node v26.8.1 · 159.0.8154.113 (headless, playwright-core) · package: release/READY_TO_UPLOAD.zip unzipped to tests/.tmp/ready · served at http://127.0.0.1:8211/test-repo/ and http://127.0.0.1:8212/ by scripts/serve.mjs

**196 passed, 0 failed, 0 skipped**

| Area | Test | Expected | Actual | Result |
|---|---|---|---|---|
| Errors | Unknown week | friendly message + Home link | This week does not exist. | PASS |
| Errors | Unpublished week (Coming soon) cannot open | message “coming soon” | This week is coming soon. | PASS |
| Errors | Broken hash with HTML in it | not-right message, nothing injected | This link is not right. | PASS |
| Errors | Unknown page | Page not found | Page not found. | PASS |
| Errors | Missing week file (HTTP 404) | “file was not found” message, app still usable | The file was not found. | PASS |
| Errors | Broken JSON in the question file | “file is broken” message | The file is broken. | PASS |
| Errors | Missing picture shows a clear “Picture not available” box | no broken image icon; text shown | Picture not available | PASS |
| Screens | 1920×1080: no sideways scrolling on 20 screens + every question type | scrollWidth ≤ width everywhere; Check button inside the screen width | ok | PASS |
| Screens | 1920×1080: small buttons are at least 44×44 px | no button smaller than 44 px | 0 small | PASS |
| Modes | Classroom mode: example sentences 32–44 px on a 1920×1080 board | font-size between 32 and 44 | 44px | PASS |
| Shell | Phone: menu button opens the sidebar; a link closes it and navigates | menu opens; Examples opens | true/true | PASS |
| Badges | Finishing a section shows one celebration with the badge; it does not repeat | Word Finder celebration once | Word Finder · again=0 · earned=1 | PASS |
| Certificate | Certificate shows the typed name and badges; the name is not saved | name on certificate; not in storage | Test Explorer · stored=false · badges=7 | PASS |
| Worksheet | Worksheet: chosen activities → numbered questions + matching answer key | 20 questions and 20 answers by default | 20/20 → 26/26, passages=1 | PASS |
| Worksheet | Print view hides the menu and the settings | sidebar + settings hidden in print media | side=false form=false sheet=true | PASS |
| Games | Listen and Choose: without a voice the teacher can show the sentence; wrong → try again; right → scored | teacher text; First try 0 · Done 1 | Mia reads a book. · First try: 0 · Done: 1 of 10 | PASS |
| Week 1 | Every activity with many gaps opens and shows its whole answer | no empty gap after Show answer | 3  | PASS |
| Paths | Same package works at the domain root (/) as well as /test-repo/ | home + week + practice question load at / | ok | PASS |
| Console | No console errors or warnings from the app during all tests | 0 | 0 | PASS |
| Network | No failed or 4xx/5xx requests (except tests that force a 404) | 0 | 0 | PASS |
| Network | Requests cancelled by quick screen changes (not errors) | info | 0 | PASS |
| Network | Google Fonts reachable (optional; the site falls back to system fonts) | reachable | reachable | PASS |
| Storage | localStorage blocked: lessons still work, note is shown | note visible; practice question can be answered | Saving is off on this device. You can still use every lesson. | PASS |
| Storage | Storage full: app keeps working and says so | “device is full” note; question still checks | This device is full. New progress is not saved, but the lesson works. | PASS |
| Storage | Broken saved data is removed, page still opens | setup screen opens; note about broken data | Some saved progress was broken and was removed. The lesson works. | PASS |
| Storage | Saved session pointing to removed questions does not crash | unknown ids dropped; known question shown | Question 1 of 1 | PASS |
| Screens | 768×1024: no sideways scrolling on 20 screens + every question type | scrollWidth ≤ width everywhere; Check button inside the screen width | ok | PASS |
| Screens | 768×1024: small buttons are at least 44×44 px | no button smaller than 44 px | 0 small | PASS |
| Week 2 | Week 2 opens with its own title, its question count and all its activities | Present Continuous · all questions · all activities | 21 cards · Practice Choose an activity. Then choose how many questions or texts you want. 4 | PASS |
| Week 2 | Change Machine: play → is playing, then the negative | He is swimming in the pool. · Ana isn't riding a bike. | Sam is swimming in the pool. · Ana isn't riding a bike. · The rule: He / She / It isn't verb + ing … | PASS |
| Week 2 | Sentence Switch builds am / is / are + -ing | + − ? with short answers | Mia is riding a bike. / Mia isn't riding a bike. / Is Mia riding a bike? / Yes, she is. No, she isn't. / I am not riding a bike. | PASS |
| Week 2 | Typed answers: "is not" and "isn't" are both right; "doesn't" is not | correct · correct · trying | correct-first · correct-first · trying | PASS |
| Week 2 | Week 1 still uses Present Simple | He plays football. | He plays football. | PASS |
| Week 2 | Every activity with many gaps opens and shows its whole answer | no empty gap after Show answer | 3  | PASS |
| Console | No console errors or warnings from the app during all tests | 0 | 0 | PASS |
| Network | No failed or 4xx/5xx requests (except tests that force a 404) | 0 | 0 | PASS |
| Network | Requests cancelled by quick screen changes (not errors) | info | 0 | PASS |
| Network | Google Fonts reachable (optional; the site falls back to system fonts) | reachable | reachable | PASS |
| Sessions | Settings from the link: 5 negative questions | 5 questions, all negative | 5 true | PASS |
| Sessions | Resume after leaving | Resume button shows question 2 and opens it | Resume (question 2 of 5) → Question 2 of 5 | PASS |
| Sessions | Retry mistakes makes a new round; first round results unchanged | round 2 with 4 questions; parent kept first-try 1 | first=1 round=2 n=4 | PASS |
| Sessions | Restart activity asks first and starts a new set | confirm → setup screen → new session id | smyb9hjqecjdl → smyb9hju4dkvx | PASS |
| Sessions | Cancel in a confirm dialog changes nothing | same session after Cancel | unchanged | PASS |
| Sessions | New lesson (new class) removes only this week + mode, after a yes | mcq session gone; other app keys kept | session=null other=keep me | PASS |
| Modes | Classroom and Practice keep separate answers | answer shown in Practice is not shown in Classroom | classroom=true cardInClassroom=0 shownBack=1 | PASS |
| Week 2 | A template week can be added without code changes; Week 1 progress stays | Week 2 opens; Week 1 saved session still there | cards=5 title=TEST WEEK (not real content) banks=8 resume=1 | PASS |
| Screens | 1024×768: no sideways scrolling on 20 screens + every question type | scrollWidth ≤ width everywhere; Check button inside the screen width | ok | PASS |
| Screens | 1024×768: small buttons are at least 44×44 px | no button smaller than 44 px | 0 small | PASS |
| Examples | Week 1 Examples: + → − in ONE step (no small steps) | 2 rows, last “Sam doesn't play football.”, rule frame shown | 2 rows · Sam doesn't play football. · frame=true | PASS |
| Examples | Change Machine: has → have in a Does question | “Does she have breakfast?” | Does she have breakfast? | PASS |
| Examples | Change Machine inside a Learn step | Learn 7 step 2 ends with doesn't | He doesn't play football. | PASS |
| Words | Book words set: 10 cards; first card “live in a city” | Card 1 of 10 | Card 1 of 10 · live in a city | PASS |
| Practise | Book words bank (I): 30 questions; a picture question is checked | 30 questions; correct-first | 30 questions | PASS |
| Challenge | Challenge: 15 mixed core questions; results show stars; My Progress ticks Challenge | 15 · stars · 1/1 | 15 · 0 of 3 stars · ✓ Challenge 1/1 | PASS |
| Progress | My Progress and Today's Mission update from real activity | Learn 3/13; first mission done | Learn 3/13 · is-done | PASS |
| Shell | Week picker: Coming soon weeks cannot be chosen; owl tip changes on click | week-06 disabled; tip changes | true · “Read it. Say it. Do it!” → “Mistakes help you learn!” | PASS |
| Week 4 | Week 4 opens with its own title; all activities in 3 topics, should first | Should and How Often · all questions · 3 topics | Should / Shouldn’t / How often …? / Health words and more · 45 cards · Practice Choose an activity. Then choose how many questions or texts you want. 1 | PASS |
| Week 4 | Word sets: health problems first, then 8 more sets, every picture loads | 9 sets · no broken pictures | 9 · Health problems 12 words · broken 0 | PASS |
| Week 4 | Change Machine: Ana washes → Ana should wash (the -s goes); a good idea has no shouldn’t tab | Ana should wash her hands. | Ana washes her hands. / Ana should wash her hands. / Ana should wash her hands. · 2 tabs · gone 1 | PASS |
| Week 4 | Change Machine: a bad idea → Should …? → No, he shouldn’t. | Should Leo share a drink? No, he shouldn't. | Leo shouldn't share a drink. / Should Leo share a drink? / No, he shouldn't. | PASS |
| Week 4 | Change Machine: How often …? and the answer with always | Mia always brushes her teeth. | Mia brushes her teeth. / How often does Mia brush her teeth? / Mia always brushes her teeth. | PASS |
| Week 4 | Sentence Switch: should, shouldn’t and Should …? with the right short answer | Should Mia share a drink? No, she shouldn't. | Mia should share a drink. / Mia shouldn't share a drink. / Should Mia share a drink? No, she shouldn't. | PASS |
| Week 4 | Change it: should not = shouldn’t; shouldn’t + -s is not accepted | correct · trying | A bad idea! Give advice with shouldn’t. · correct-first · trying | PASS |
| Week 4 | Learn: “After should: no -s!” shows the Change Machine | machine on the page | 1 | PASS |
| Week 4 | Week 3 keeps its own question-word Sentence Switch | Who? What? Where? | + Sentence · Who? · What? · Where? | PASS |
| Console | No console errors or warnings from the app during all tests | 0 | 0 | PASS |
| Network | No failed or 4xx/5xx requests (except tests that force a 404) | 0 | 0 | PASS |
| Network | Requests cancelled by quick screen changes (not errors) | info | 0 | PASS |
| Network | Google Fonts reachable (optional; the site falls back to system fonts) | reachable | reachable | PASS |
| Navigation | Home → Week 1 → Words → Learn → Practise → Home | each screen opens with its heading | School Rules / Present Simple / Words / Learn / Practice / Present Simple | PASS |
| Navigation | Direct link to a Learn step + reload keeps the step | Step 4 of 12 after reload | Step 4 of 12 | PASS |
| Navigation | Back and forward buttons | back returns to step 4, forward to step 5 | Step 4 of 12 / Step 5 of 12 | PASS |
| Navigation | Arrow keys move exactly one step (no stacked listeners after many screens) | ArrowRight from step 1 → step 2 | #/week/week-01/learn/habits/2 | PASS |
| Navigation | All 12 Learn lessons open with ≥ 9 steps each | 12 lessons, each “Step 1 of N” with N ≥ 9 | Step 1 of 10, Step 1 of 10, Step 1 of 10, Step 1 of 12, Step 1 of 10, Step 1 of 10, Step 1 of 12, Step 1 of 11, Step 1 of 12, Step 1 of 10, Step 1 of 10, Step 1 | PASS |
| Navigation | Learn: Reveal shows the change; answer is hidden again on the next step | hidden → shown → next step hidden | true/true/true | PASS |
| Navigation | Teacher notes open in a dialog, Escape closes it and focus returns | dialog open → closed, focus on button | true/true/Teacher notes | PASS |
| Words | Word card: picture first, Show the word, Hide again; All cards view | phrase hidden → visible → hidden; 12 tiles | true watch TV true tiles=12 open=12 | PASS |
| Pictures | Every picture used by Week 1 loads (all 21 week images + covers) | naturalWidth > 0 for each | 96 files loaded | PASS |
| Pictures | Images have alt text that does not give answers | all <img> on word grid have alt; none mention “answer” | 12 images | PASS |
| Tools | Full screen button does not break the page (allowed or refused) | page still works after click | clicked | PASS |
| Tools | Copy link without clipboard permission shows the link to select | dialog with the current URL | http://127.0.0.1:8241/test-repo/#/ | PASS |
| Tools | Listen buttons are hidden when there is no English voice, or work when there is | no visible broken speaker button | voices=true visibleButtons=1 | PASS |
| Screens | 1366×768: no sideways scrolling on 20 screens + every question type | scrollWidth ≤ width everywhere; Check button inside the screen width | ok | PASS |
| Screens | 1366×768: small buttons are at least 44×44 px | no button smaller than 44 px | 0 small | PASS |
| Games | Reduced motion: Question Door opens with the right question; wrong gives a hint | hint on wrong; door open + answer on right | The door opens! Does Sam play football? — Yes, he does. | PASS |
| Games | Sentence Switch builds correct + / − / ? with he and has | She has breakfast. / She doesn't have breakfast. / Does she have breakfast? | She has breakfast. / She doesn't have breakfast. / Does she have breakfast? / Yes, she does. No, she doesn't. | PASS |
| Games | Memory Match: a right pair stays open, a wrong pair closes again | pair matched; wrong pair closed; 12 cards | cards=12 done=2 open=0 Pairs: 1 of 6 · Turns: 2 | PASS |
| Games | Yes or No?: wrong gives the hint, right short answer is scored once | hint; First try 0 · Done 1 after a wrong first try | First try: 0 · Done: 1 of 20 | PASS |
| Games | Spin and Say: spin gives a sentence that matches the slots (verified forms) | answer hidden → shown, ends with . or ? | I / + positive → I fly a kite. | PASS |
| Games | Picture Reveal: open pieces, reveal word and sentence separately, next picture | tiles open; word then sentence; picture 2 | 1 true false He plays football. Picture 2 of 37 | PASS |
| Speak | Speaking card: help and example are optional; Done / Try again need no microphone | help hidden → shown; marks work | For example: Yes, I do. I play football every day. / Well spoken! | PASS |
| Learn | “Now you try” step: wrong → Try again, right → explanation | try-again then Yes! | Try again. / Yes! Sam plays football on Saturday. | PASS |
| Week 3 | Week 3 opens with its own title, its question count and all its activities | Wh- Questions · all questions · all activities | 20 cards · Practice Choose an activity. Then choose how many questions or texts you want. 5 | PASS |
| Week 3 | Word sets: moving words first, then 7 more sets, every picture loads | 8 sets · no broken pictures | 8 · Moving: over, under, around … 12 words · broken 0 | PASS |
| Week 3 | Change Machine: sentence → Where question → answer; only possible question words show | Where is Sam running? · Around the cone. | Sam is running around the cone. / Where is Sam running? / Around the cone. · 4 tabs | PASS |
| Week 3 | Sentence Switch makes Who, What and Where questions with answers | Mia · Who / What / Where | Mia is passing the baton on the track. / Who is passing the baton on the track? Mia is. / What is Mia passing on the track? The baton. / Where is Mia passing th | PASS |
| Week 3 | Spin and Say gives a question word and a full answer | answer has one sentence | He is running around the cone. null | PASS |
| Week 3 | Change it: the question word is asked for; statement word order is not accepted | correct · trying | Make a question with Where. · correct-first · trying | PASS |
| Week 3 | Learn: question and answer step, then the Change Machine | answer hidden, then shown | true · Sam is. (a person) · 1 | PASS |
| Week 3 | Worksheet works with the Wh- activities | questions with the cue | Unit 2 · Week 3 Words Learn Examples Practice Games Challenge Speak Printable wo | PASS |
| Week 3 | Weeks 1 and 2 keep their own Sentence Switch | + − ? buttons | + Positive · − Negative · ? Question | PASS |
| Week 4 | Every activity with many gaps opens and shows its whole answer | no empty gap after Show answer | 6  | PASS |
| Console | No console errors or warnings from the app during all tests | 0 | 0 | PASS |
| Network | No failed or 4xx/5xx requests (except tests that force a 404) | 0 | 0 | PASS |
| Network | Requests cancelled by quick screen changes (not errors) | info | 0 | PASS |
| Network | Google Fonts reachable (optional; the site falls back to system fonts) | reachable | reachable | PASS |
| mcq | Empty answer: Check gives a message and no attempt | message; attempts 0 | Choose or write an answer first. | PASS |
| mcq | Wrong answer: specific hint, can try again; then correct | status correct-retry, firstCorrect false | correct-retry attempts=2 hint=true | PASS |
| mcq | Hint button opens the hint and is recorded | hint visible; hintUsed true | true | PASS |
| mcq | Double click on Check with the right answer adds only one point | attempts 1, status correct-first | correct-first attempts=1 | PASS |
| mcq | Show answer: answer appears, no point, buttons locked | status shown; Check disabled | shown true | PASS |
| mcq | Going back to a finished question keeps its result (no second point) | question 1 still correct-retry and locked | First try: 1 · Done: 3 of 3 | PASS |
| jumbled | Empty answer: Check gives a message and no attempt | message; attempts 0 | Choose or write an answer first. | PASS |
| jumbled | Wrong answer: specific hint, can try again; then correct | status correct-retry, firstCorrect false | correct-retry attempts=2 hint=true | PASS |
| jumbled | Hint button opens the hint and is recorded | hint visible; hintUsed true | true | PASS |
| jumbled | Double click on Check with the right answer adds only one point | attempts 1, status correct-first | correct-first attempts=1 | PASS |
| jumbled | Show answer: answer appears, no point, buttons locked | status shown; Check disabled | shown true | PASS |
| jumbled | Going back to a finished question keeps its result (no second point) | question 1 still correct-retry and locked | First try: 1 · Done: 3 of 3 | PASS |
| fill | Empty answer: Check gives a message and no attempt | message; attempts 0 | Choose or write an answer first. | PASS |
| fill | Wrong answer: specific hint, can try again; then correct | status correct-retry, firstCorrect false | correct-retry attempts=2 hint=true | PASS |
| fill | Hint button opens the hint and is recorded | hint visible; hintUsed true | true | PASS |
| fill | Double click on Check with the right answer adds only one point | attempts 1, status correct-first | correct-first attempts=1 | PASS |
| fill | Show answer: answer appears, no point, buttons locked | status shown; Check disabled | shown true | PASS |
| fill | Going back to a finished question keeps its result (no second point) | question 1 still correct-retry and locked | First try: 1 · Done: 3 of 3 | PASS |
| change | Empty answer: Check gives a message and no attempt | message; attempts 0 | Choose or write an answer first. | PASS |
| change | Wrong answer: specific hint, can try again; then correct | status correct-retry, firstCorrect false | correct-retry attempts=2 hint=true | PASS |
| change | Hint button opens the hint and is recorded | hint visible; hintUsed true | true | PASS |
| change | Double click on Check with the right answer adds only one point | attempts 1, status correct-first | correct-first attempts=1 | PASS |
| change | Show answer: answer appears, no point, buttons locked | status shown; Check disabled | shown true | PASS |
| change | Going back to a finished question keeps its result (no second point) | question 1 still correct-retry and locked | First try: 1 · Done: 3 of 3 | PASS |
| fix | Empty answer: Check gives a message and no attempt | message; attempts 0 | Tap the wrong word first. | PASS |
| fix | Wrong answer: specific hint, can try again; then correct | status correct-retry, firstCorrect false | correct-retry attempts=2 hint=true | PASS |
| fix | Hint button opens the hint and is recorded | hint visible; hintUsed true | true | PASS |
| fix | Double click on Check with the right answer adds only one point | attempts 1, status correct-first | correct-first attempts=1 | PASS |
| fix | Show answer: answer appears, no point, buttons locked | status shown; Check disabled | shown true | PASS |
| fix | Going back to a finished question keeps its result (no second point) | question 1 still correct-retry and locked | First try: 1 · Done: 3 of 3 | PASS |
| decide | Empty answer: Check gives a message and no attempt | message; attempts 0 | Choose or write an answer first. | PASS |
| decide | Wrong answer: specific hint, can try again; then correct | status correct-retry, firstCorrect false | correct-retry attempts=2 hint=true | PASS |
| decide | Hint button opens the hint and is recorded | hint visible; hintUsed true | true | PASS |
| decide | Double click on Check with the right answer adds only one point | attempts 1, status correct-first | correct-first attempts=1 | PASS |
| decide | Show answer: answer appears, no point, buttons locked | status shown; Check disabled | shown true | PASS |
| decide | Going back to a finished question keeps its result (no second point) | question 1 still correct-retry and locked | First try: 1 · Done: 3 of 3 | PASS |
| dialogue | Empty answer: Check gives a message and no attempt | message; attempts 0 | Choose or write an answer first. | PASS |
| dialogue | Wrong answer: specific hint, can try again; then correct | status correct-retry, firstCorrect false | correct-retry attempts=2 hint=true | PASS |
| dialogue | Hint button opens the hint and is recorded | hint visible; hintUsed true | true | PASS |
| dialogue | Double click on Check with the right answer adds only one point | attempts 1, status correct-first | correct-first attempts=1 | PASS |
| dialogue | Show answer: answer appears, no point, buttons locked | status shown; Check disabled | shown true | PASS |
| dialogue | Going back to a finished question keeps its result (no second point) | question 1 still correct-retry and locked | First try: 1 · Done: 3 of 3 | PASS |
| reading | Empty answer: Check gives a message and no attempt | message; attempts 0 | Choose or write an answer first. | PASS |
| reading | Wrong answer: specific hint, can try again; then correct | status correct-retry, firstCorrect false | correct-retry attempts=2 hint=true | PASS |
| reading | Hint button opens the hint and is recorded | hint visible; hintUsed true | true | PASS |
| reading | Double click on Check with the right answer adds only one point | attempts 1, status correct-first | correct-first attempts=1 | PASS |
| reading | Show answer: answer appears, no point, buttons locked | status shown; Check disabled | shown true | PASS |
| reading | Going back to a finished question keeps its result (no second point) | question 1 still correct-retry and locked | First try: 1 · Done: 3 of 3 | PASS |
| mcq | Options are shuffled for display but checked by option id | shown order differs for some questions; right id is right | 12/12 shuffled | PASS |
| mcq | Re-drawing the same question keeps the same option order | same order after reload | c,b,a / c,b,a | PASS |
| Week 5 | New visitors open School Rules and can see the five published weeks | School Rules; Week 5 selected; Week 6 disabled | as expected | PASS |
| Week 5 | Desktop home shortcuts leave the sign and speech bubbles readable | No overlap at the narrow desktop breakpoint | as expected | PASS |
| Week 5 | All 12 clothes cards show unique, loaded images | 12 images; 12 different sources | as expected | PASS |
| Week 5 | Learn shows the obligation sentence and rule with one click | Ana has to raise her hand. | as expected | PASS |
| Week 5 | Example mode changes has to into a Does question | Does Leo have to wear a school uniform? | as expected | PASS |
| Week 5 | Sentence Switch offers both grammars with the right short answers | Can Ana …? / Does Ana have to …? | as expected | PASS |
| Week 5 | Practice lists every bank in 5 topics (can and have to apart), with a scoreable activity | all banks and questions, 5 topics, correct feedback | as expected | PASS |
| Week 5 | A text with many gaps: unfinished, wrong gap marked, then all right | message with gaps to go; red gap; correct-retry feedback | true/1/true/true | PASS |
| Week 5 | The same text can be written without the word box (with the verb as a clue) | inputs, cues, straight apostrophe accepted | as expected | PASS |
| Week 5 | Every activity with many gaps opens and shows its whole answer | no empty gap after Show answer | 11  | PASS |
| Week 5 | Learn opens a notebook page: rule, notes, table, examples and practice together | all parts on one page; key words hide and come back; notes stay after reload | as expected | PASS |
| Week 5 | Long stories show paragraphs, and one text keeps its questions together | every paragraph; all questions of the text | The Case of the Empty Plate · 6 paragraphs · 81 questions · Mixed review · K · Read and think Read. Choose the answer. First try: 0 · Done: 0 of 81 Restart acti | PASS |
| Week 5 | Topic buttons are readable and go to their topic; text-only examples show their clue | light button, dark text; Have to in view; clue shown | true · 90 · It is a rule for photo day. | PASS |
| Week 5 | Speaking, worksheet and Challenge use the Week 5 content | 22 cards, print options, 15 mixed questions | as expected | PASS |
| Week 5 | Phone layout keeps the school heading and main panel within the viewport | School Rules, no horizontal scrolling | as expected | PASS |
| Week 5 | Phone: a text with many gaps fits, and the word box stays on screen | no sideways scrolling; box in view | as expected | PASS |
| Console | No console errors or warnings from the app during all tests | 0 | 0 | PASS |
| Network | No failed or 4xx/5xx requests (except tests that force a 404) | 0 | 0 | PASS |
| Network | Requests cancelled by quick screen changes (not errors) | info | 0 | PASS |
| Network | Google Fonts reachable (optional; the site falls back to system fonts) | reachable | reachable | PASS |
| Practise | First/last limits and skipping | Previous disabled on Q1; last shows Finish; skipped stays unanswered | prevDisabled=true | PASS |
| Practise | Finish with unanswered questions asks first; results count them as not answered | confirm dialog; results: 3 not answered | asked=true notAnswered=3 | PASS |
| jumbled | Two cards with the same word (“Do … do”) work as two separate cards | both placed; answer correct | placed=7 correct-first | PASS |
| jumbled | Keyboard only: Tab to a card, Enter places it; Undo and tapping a placed card remove it | line count 2 → 1 → 0 | 2 → 1 → 0 | PASS |
| jumbled | Clear empties the sentence; records stay | line empty after Clear | cleared | PASS |
| jumbled | Both correct orders are accepted (“Every Friday my parents …”) | correct-first | correct-first | PASS |
| jumbled | A really wrong order is not accepted | status trying | trying | PASS |
| Typed answers | Curly apostrophe, extra spaces and capitals are accepted | “  leo DOESN’T   eat mushrooms ” → correct | correct-first | PASS |
| Typed answers | “does not” is accepted for doesn't | correct | correct-first | PASS |
| Typed answers | don't vs doesn't is still graded | “Leo don't eat mushrooms.” → not correct | trying | PASS |
| Typed answers | “dont” without apostrophe is not accepted but the learner is told | trying + note about don't | trying / Not yet. Almost! Write don't with ' . Try again, or tap Show answer. | PASS |
| Typed answers | Fill: “do not” accepted for don't; Enter key checks | correct-first | correct-first | PASS |
| Typed answers | Question with small i shows a gentle tip | correct + tip | Correct! I don't understand this question. Tip: write I with a big letter. | PASS |
| Screens | 390×844: no sideways scrolling on 20 screens + every question type | scrollWidth ≤ width everywhere; Check button inside the screen width | ok | PASS |
| Screens | 390×844: small buttons are at least 44×44 px | no button smaller than 44 px | 0 small | PASS |
| Week 3 | Every activity with many gaps opens and shows its whole answer | no empty gap after Show answer | 3  | PASS |
| Console | No console errors or warnings from the app during all tests | 0 | 0 | PASS |
| Network | No failed or 4xx/5xx requests (except tests that force a 404) | 0 | 0 | PASS |
| Network | Requests cancelled by quick screen changes (not errors) | info | 0 | PASS |
| Network | Google Fonts reachable (optional; the site falls back to system fonts) | reachable | reachable | PASS |
