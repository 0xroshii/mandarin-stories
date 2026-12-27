// Graded Modern Greek micro-stories. 5 levels x 3 stories (15 total).
// Line format: [speaker, greek, stressed phonetic romanization, English, note].
// Voices: y = el-GR-NestorasNeural (male), x = el-GR-AthinaNeural (female).
(function () {
const CAST = {
  N: { name: 'Roshi (narrating)', voice: 'y' },
  R: { name: 'Roshi', voice: 'y' },
  M: { name: 'Elena Έλενα', voice: 'x' },
  W: { name: 'Server Σερβιτόρα', voice: 'x' },
  B: { name: 'Shopkeeper Καταστηματάρχης', voice: 'y' },
  D: { name: 'Driver Οδηγός', voice: 'y' },
  K: { name: 'Customer Πελάτισσα', voice: 'x' },
  G: { name: 'Kyria Maria Κυρία Μαρία', voice: 'x' },
  L: { name: 'Teacher Nikos Δάσκαλος Νίκος', voice: 'y' }
};
const LEVELS = [
  { n: 1, name: 'First Words', focus: 'Greetings, ordering freddo coffee, market numbers, prices and politeness' },
  { n: 2, name: 'Around Athens', focus: 'Taxis, rescue phrases, Athens deliveries, directions, home and pets' },
  { n: 3, name: 'Daily Rhythm', focus: 'Past tense aorist, comparisons πιο… από, gym, charts and Greek stress' },
  { n: 4, name: 'City Hustle', focus: 'Tech shop runs, rainy traffic, cooking dinner, subjunctive να' },
  { n: 5, name: 'Natural Flow', focus: 'Connectors επειδή, αν και, αν, ενώ, εκτός από, island trips and habits' }
];
const SCENES = {
  'el-1-geia-sou-elena': 'cafe',
  'el-2-freddo-espresso': 'cafe',
  'el-3-laiki-agora': 'street',
  'el-4-pio-arga-taxi': 'street',
  'el-5-athens-delivery': 'delivery',
  'el-6-cute-cats-flat': 'apartment',
  'el-7-gym-kyria-maria': 'gym',
  'el-8-coffee-and-charts': 'desk',
  'el-9-teacher-nikos': 'desk',
  'el-10-athens-electronics': 'shenzhen',
  'el-11-rainy-rush-athens': 'delivery',
  'el-12-dinner-at-home': 'apartment',
  'el-13-island-weekend': 'hawaii',
  'el-14-one-word-a-day': 'cafe',
  'el-15-roshi-athens-day': 'hawaii'
};
const w = (hz, py, en) => ({ hz, py, en });
const q = (q, a, ok) => ({ q, a, ok });
const RAW = [
/* ======================= LEVEL 1 ======================= */
{ id: 'el-1-geia-sou-elena', level: 1, title: 'Γεια σου, Έλενα', en: 'Hello, Elena', focus: 'Γεια σου · Τι κάνεις; · Με λένε · Από πού είσαι; · Μαθαίνω',
  bonus: [w('φίλοι', 'fíli', 'friends')],
  words: [w('Γεια σου', 'Geia sou', 'hi / bye (informal)'), w('Ευχαριστώ', 'Efcharistó', 'thank you'), w('Με λένε', 'Me léne', 'my name is'), w('ελληνικά', 'elliniká', 'Greek language'), w('Χάρηκα', 'Chárika', 'nice to meet you')],
  gist: [
    q('Where is Elena from?', ['Thessaloniki', 'Athens', 'America'], 1),
    q('What does Roshi say about his Greek?', ['He already teaches it', 'He doesn’t study it', 'He is still learning'], 2),
    q('How does Elena end the conversation?', ['She says see you tomorrow', 'She asks for directions', 'She orders food'], 0)
  ],
  lines: [
    ['R', 'Γεια σου!', 'Geia sou!', 'Hi!', 'Γεια σου (literally “health to you”) works for both hi and bye.'],
    ['M', 'Γεια σου! Τι κάνεις;', 'Geia sou! Ti káneis?', 'Hi! How are you?', 'Τι κάνεις; = what are you doing / how are you?'],
    ['R', 'Καλά, ευχαριστώ. Εσύ;', 'Kalá, efcharistó. Esý?', 'Good, thanks. And you?', 'Εσύ; bounces the question back.'],
    ['M', 'Πολύ καλά! Πώς σε λένε;', 'Polý kalá! Pós se léne?', 'Very good! What is your name?', 'Literally “how do they call you?”'],
    ['R', 'Με λένε Roshi.', 'Me léne Roshi.', 'My name is Roshi.', 'Με λένε + name = I’m called…'],
    ['M', 'Με λένε Έλενα. Είμαι από την Αθήνα.', 'Me léne Élena. Eímai apó tin Athína.', 'I’m Elena. I’m from Athens.', 'από την = from (feminine city name).'],
    ['M', 'Από πού είσαι εσύ;', 'Apó poú eísai esý?', 'Where are you from?', 'Από πού = from where?'],
    ['R', 'Είμαι από την Αμερική.', 'Eímai apó tin Amerikí.', 'I’m from America.', 'Verb endings show “I” (είμαι), so εγώ can be dropped.'],
    ['M', 'Μαθαίνεις ελληνικά;', 'Mathaíneis elliniká?', 'Are you learning Greek?', 'Greek questions use a semicolon (;) as the question mark!'],
    ['R', 'Ναι, μαθαίνω, αλλά δεν μιλάω ακόμα καλά.', 'Nai, mathaíno, allá den miláo akóma kalá.', 'Yes, I’m learning, though I don’t speak well yet.', 'Ναι = yes! (Don’t confuse it with English “no”.)'],
    ['M', 'Δεν πειράζει! Είμαστε φίλοι. Χάρηκα πολύ, τα λέμε αύριο!', 'Den peirázei! Eímaste fíli. Chárika polý, ta léme ávrio!', 'No worries! We’re friends. Nice to meet you, see you tomorrow!', 'Δεν πειράζει = it doesn’t matter. Τα λέμε = see you.']
  ]},
{ id: 'el-2-freddo-espresso', level: 1, title: 'Έναν φρέντο εσπρέσο', en: 'One Freddo Espresso', focus: 'Θα ήθελα · μέτριο / σκέτο · παρακαλώ · τον λογαριασμό',
  bonus: [w('νερό', 'neró', 'water')],
  words: [w('καφές', 'kafés', 'coffee'), w('παρακαλώ', 'parakaló', 'please / you’re welcome'), w('ζάχαρη', 'záchari', 'sugar'), w('γλυκό', 'glykó', 'sweet / dessert'), w('λογαριασμός', 'logariasmós', 'bill, check')],
  gist: [
    q('How does Roshi order his freddo espresso?', ['Medium sweet', 'Unsweetened (sketo)', 'Very sweet'], 1),
    q('What does Elena order to drink?', ['Hot tea', 'Orange juice', 'Freddo cappuccino, medium sweet'], 2),
    q('How much is the total bill?', ['Nine euros', 'Six euros', 'Twelve euros'], 0)
  ],
  lines: [
    ['W', 'Καλημέρα! Τι θα πάρετε;', 'Kaliméra! Ti tha párete?', 'Good morning! What will you have?', 'θα + verb forms the future (“will take”).'],
    ['R', 'Καλημέρα! Θα ήθελα έναν φρέντο εσπρέσο, παρακαλώ.', 'Kaliméra! Tha íthela énan frénto espréso, parakaló.', 'Good morning! I’d like a freddo espresso, please.', 'Θα ήθελα = I would like (polite).'],
    ['W', 'Πώς τον πίνετε; Σκέτο, μέτριο ή γλυκό;', 'Pós ton pínete? Skéto, métrio í glykó?', 'How do you take it? Plain, medium, or sweet?', 'Every Greek café asks: σκέτο / μέτριο / γλυκό.'],
    ['R', 'Σκέτο, χωρίς ζάχαρη.', 'Skéto, chorís záchari.', 'Plain, no sugar.', 'χωρίς = without.'],
    ['M', 'Και για μένα έναν φρέντο καπουτσίνο μέτριο, παρακαλώ.', 'Kai gia ména énan frénto kapoutsíno métrio, parakaló.', 'And for me a medium freddo cappuccino, please.', 'για μένα = for me.'],
    ['W', 'Θέλετε και νερό ή κάτι να φάτε;', 'Thélete kai neró í káti na fáte?', 'Would you like water too, or something to eat?', 'κάτι να φάτε = something to eat.'],
    ['R', 'Δύο νερά και μία τυρόπιτα, παρακαλώ.', 'Dýo nerá kai mía tyrópita, parakaló.', 'Two waters and one cheese pie, please.', 'τυρόπιτα = classic Greek cheese pie.'],
    ['W', 'Αμέσως! Σε δύο λεπτά είναι έτοιμα.', 'Amésos! Se dýo leptá eínai étoima.', 'Right away! Ready in two minutes.', 'Αμέσως = right away.'],
    ['R', 'Ευχαριστούμε πολύ! Πόσο κάνει ο λογαριασμός;', 'Efcharistoúme polý! Póso kánei o logariasmós?', 'Thank you very much! How much is the bill?', 'Πόσο κάνει; = how much does it cost?'],
    ['W', 'Εννέα ευρώ συνολικά.', 'Ennéa evró synoliká.', 'Nine euros in total.', 'συνολικά = in total.'],
    ['R', 'Ορίστε, ευχαριστούμε!', 'Oríste, efcharistoúme!', 'Here you go, thank you!', 'Ορίστε = here you are.']
  ]},
{ id: 'el-3-laiki-agora', level: 1, title: 'Πόσο κάνουν τα μήλα;', en: 'How Much Are the Apples?', focus: 'Πόσο κάνουν · κιλό · φρέσκα · numbers · μαζί',
  bonus: [w('πορτοκάλια', 'portokália', 'oranges')],
  words: [w('αγορά', 'agorá', 'market'), w('μήλα', 'míla', 'apples'), w('κιλό', 'kiló', 'kilogram'), w('φρέσκα', 'fréska', 'fresh (plural)'), w('όλα μαζί', 'óla mazí', 'all together')],
  gist: [
    q('How much is one kilo of apples?', ['Four euros', 'Two euros', 'Five euros'], 1),
    q('How many kilos of oranges does Roshi buy?', ['One kilo', 'Three kilos', 'Two kilos'], 2),
    q('What is the total cost?', ['Seven euros', 'Five euros', 'Ten euros'], 0)
  ],
  lines: [
    ['N', 'Το πρωί πάω στη λαϊκή αγορά.', 'To proí páo sti laïkí agorá.', 'In the morning I go to the street market.', 'στη = σε + τη (to the, feminine).'],
    ['R', 'Καλημέρα! Πόσο κάνουν τα μήλα;', 'Kaliméra! Póso kánoun ta míla?', 'Good morning! How much are the apples?', 'κάνουν = plural verb for “how much are they?”'],
    ['B', 'Δύο ευρώ το κιλό, φίλε μου. Πολύ φρέσκα!', 'Dýo evró to kiló, fíle mou. Polý fréska!', 'Two euros a kilo, my friend. Super fresh!', 'φίλε μου = my friend (warm Greek market greeting).'],
    ['R', 'Θα πάρω ένα κιλό μήλα.', 'Tha páro éna kiló míla.', 'I’ll take one kilo of apples.', 'Θα πάρω = I’ll take.'],
    ['B', 'Έγινε! Θέλεις και πορτοκάλια; Είναι γλυκά σαν μέλι.', 'Égine! Théleis kai portokália? Eínai glyká san méli.', 'Done! Want oranges too? They’re sweet as honey.', 'Έγινε! = got it / done! σαν = like / as.'],
    ['R', 'Πόσο κάνει το κιλό;', 'Póso kánei to kiló?', 'How much per kilo?', 'Singular κάνει for “one kilo.”'],
    ['B', 'Δύο ευρώ και πενήντα λεπτά.', 'Dýo evró kai penínta leptá.', 'Two euros fifty.', 'πενήντα = fifty. λεπτά = cents (or minutes).'],
    ['R', 'Δώστε μου δύο κιλά, παρακαλώ.', 'Dóste mou dýo kilá, parakaló.', 'Give me two kilos, please.', 'Δώστε μου = give me (polite plural).'],
    ['B', 'Ένα κιλό μήλα και δύο κιλά πορτοκάλια. Όλα μαζί επτά ευρώ.', 'Éna kiló míla kai dýo kilá portokália. Óla mazí eptá evró.', 'One kilo of apples and two of oranges. Seven euros altogether.', 'Όλα μαζί = all together.'],
    ['R', 'Επτά ευρώ, τέλεια! Ευχαριστώ πολύ.', 'Eptá evró, téleia! Efcharistó polý.', 'Seven euros, perfect! Thanks a lot.', 'τέλεια = perfect / awesome.'],
    ['B', 'Να είσαι καλά! Καλή μέρα!', 'Na eísai kalá! Kalí méra!', 'Be well! Have a good day!', 'Να είσαι καλά = be well (common warm sign-off).']
  ]},
/* ======================= LEVEL 2 ======================= */
{ id: 'el-4-pio-arga-taxi', level: 2, title: 'Πιο αργά, παρακαλώ', en: 'Slower, Please', focus: 'Rescue phrases · πιο αργά · πείτε το πάλι · Τι σημαίνει · Directions',
  bonus: [w('πλατεία', 'plateía', 'square / plaza')],
  words: [w('αργά', 'argá', 'slowly'), w('πάλι', 'páli', 'again'), w('σημαίνει', 'simaínei', 'it means'), w('ευθεία', 'eftheía', 'straight ahead'), w('δεξιά', 'dexiá', 'right (direction)')],
  gist: [
    q('Where is Roshi going in the taxi?', ['The port', 'Syntagma Square', 'A museum'], 1),
    q('Where does Roshi ask the driver to stop?', ['On the left, by the bridge', 'At the airport gate', 'On the right, next to the bookstore'], 2),
    q('What does Φτάσαμε mean?', ['We arrived', 'Too expensive', 'Wait here'], 0)
  ],
  lines: [
    ['D', 'Καλησπέρα! Πού πάμε;', 'Kalispéra! Poú páme?', 'Good evening! Where are we going?', 'Καλησπέρα is used from afternoon through evening.'],
    ['R', 'Καλησπέρα! Πάμε στην πλατεία Συντάγματος, παρακαλώ.', 'Kalispéra! Páme stin plateía Syntágmatos, parakaló.', 'Good evening! To Syntagma Square, please.', 'Πάμε = let’s go / we’re going.'],
    ['D', 'Να σταματήσω μπροστά στο μετρό ή στη γωνία δεξιά;', 'Na stamatíso brostá sto metró í sti gonía dexiá?', 'Should I stop in front of the metro or at the right corner?', 'μπροστά = in front of. γωνία = corner.'],
    ['R', 'Συγγνώμη, τα ελληνικά μου δεν είναι ακόμα καλά.', 'Syngnómi, ta elliniká mou den eínai akóma kalá.', 'Sorry, my Greek isn’t great yet.', 'Συγγνώμη = excuse me / sorry.'],
    ['R', 'Μπορείτε να μιλάτε πιο αργά, παρακαλώ;', 'Boreíte na miláte pio argá, parakaló?', 'Could you speak more slowly, please?', 'Rescue phrase #1: Μπορείτε να… = could you…?'],
    ['D', 'Βέβαια! Μπροστά στο μετρό, ή δεξιά στη γωνία;', 'Vévaia! Brostá sto metró, í dexiá sti gonía?', 'Of course! In front of the metro, or right at the corner?', 'Βέβαια = of course.'],
    ['R', 'Πάμε ευθεία και σταματήστε δεξιά, δίπλα στο βιβλιοπωλείο.', 'Páme eftheía kai stamatíste dexiá, dípla sto vivliopoleío.', 'Go straight and stop on the right, next to the bookstore.', 'δίπλα στο = next to the.'],
    ['D', 'Ωραία, σε πέντε λεπτά είμαστε εκεί.', 'Oraía, se pénte leptá eímaste ekeí.', 'Great, in five minutes we’re there.', 'εκεί = there.'],
    ['D', 'Φτάσαμε!', 'Ftásame!', 'We’ve arrived!', 'Φτάσαμε = we arrived (aorist past of φτάνω).'],
    ['R', 'Τι σημαίνει «φτάσαμε»; Μπορείτε να το πείτε πάλι;', 'Ti simaínei «ftásame»? Boreíte na to peíte páli?', 'What does “ftasame” mean? Can you say it again?', 'Rescue phrases #2 and #3 together!'],
    ['D', 'Φτάσαμε σημαίνει ότι ήρθαμε! Καλή συνέχεια!', 'Ftásame simaínei óti írthame! Kalí synécheia!', '“Ftasame” means we’re here! Have a good rest of your day!', 'Καλή συνέχεια = literally “good continuation.”']
  ]},
{ id: 'el-5-athens-delivery', level: 2, title: 'Η πρώτη παράδοση', en: 'The First Delivery', focus: 'Πού είστε; · δίπλα / πίσω · όροφος · ζέστη · ξεκούραση',
  bonus: [w('φαρμακείο', 'farmakeío', 'pharmacy')],
  words: [w('παράδοση', 'parádosi', 'delivery'), w('δίπλα', 'dípla', 'next to'), w('όροφος', 'órofos', 'floor / story'), w('ζέστη', 'zésti', 'heat / hot'), w('κουδούνι', 'koudoúni', 'doorbell')],
  gist: [
    q('What shop is Roshi standing in front of?', ['A bakery', 'A pharmacy', 'A cinema'], 1),
    q('Which floor is the customer on?', ['First floor', 'Fifth floor', 'Third floor'], 2),
    q('What does the customer offer Roshi?', ['Cold water', 'Coffee', 'Apples'], 0)
  ],
  lines: [
    ['N', 'Στις τρεις το μεσημέρι κάνω παραδόσεις στην Αθήνα.', 'Stis treis to mesiméri káno paradóseis stin Athína.', 'At three in the afternoon I’m doing deliveries in Athens.', 'Στις + hour = at [time].'],
    ['N', 'Σήμερα κάνει λίγη ζέστη.', 'Símera kánei lígi zésti.', 'Today it’s a bit hot.', 'κάνει ζέστη = it’s hot (literally “makes heat”).'],
    ['R', 'Εμπρός, καλησπέρα! Έφτασε η παραγγελία σας.', 'Ebrós, kalispéra! Éftase i parangelía sas.', 'Hello! Your order has arrived.', 'Εμπρός is a classic Greek phone greeting.'],
    ['K', 'Καλησπέρα! Πού βρίσκεστε τώρα;', 'Kalispéra! Poú vrískeste tóra?', 'Hi! Where are you right now?', 'Πού βρίσκεστε; = where are you located?'],
    ['R', 'Είμαι μπροστά στο φαρμακείο. Ποιος αριθμός είναι;', 'Eímai brostá sto farmakeío. Poios arithmós eínai?', 'I’m in front of the pharmacy. What number is it?', 'αριθμός = street number.'],
    ['K', 'Δίπλα στο φαρμακείο, αριθμός εννέα. Τρίτος όροφος.', 'Dípla sto farmakeío, arithmós ennéa. Trítos órofos.', 'Next to the pharmacy, number nine. Third floor.', 'τρίτος = third.'],
    ['R', 'Αριθμός εννέα, όχι έξι, σωστά;', 'Arithmós ennéa, óchi éxi, sostá?', 'Number nine, not six, right?', 'όχι = no / not. σωστά = right?'],
    ['K', 'Σωστά! Χτυπήστε το κουδούνι και κατεβαίνω αμέσως.', 'Sostá! Chtypíste to koudoúni kai katevaíno amésos.', 'Right! Ring the bell and I’ll come right down.', 'κατεβαίνω = I’m coming down.'],
    ['R', 'Καλησπέρα σας, ορίστε το φαγητό!', 'Kalispéra sas, oríste to fagitó!', 'Good afternoon, here’s your food!', 'φαγητό = food / meal.'],
    ['K', 'Ευχαριστώ πολύ! Κάνει ζέστη σήμερα—πάρτε λίγο κρύο νερό.', 'Efcharistó polý! Kánei zésti símera—párte lígo krýo neró.', 'Thanks a lot! It’s hot today—take some cold water.', 'λίγο = a little. κρύο = cold.'],
    ['R', 'Ευχαριστώ πολύ! Καλή όρεξη!', 'Efcharistó polý! Kalí órexi!', 'Thank you so much! Enjoy your meal!', 'Καλή όρεξη = bon appétit.']
  ]},
{ id: 'el-6-cute-cats-flat', level: 2, title: 'Αυτή η γάτα είναι γλυκιά', en: 'This Cat Is Sweet', focus: 'Αυτή / Εκείνη · Πόσες · Μου αρέσει / Μου αρέσουν · Animals',
  bonus: [w('μπαλκόνι', 'balkóni', 'balcony')],
  words: [w('γάτα', 'gáta', 'cat'), w('σκύλος', 'skýlos', 'dog'), w('γλυκιά', 'glykiá', 'sweet, cute (fem.)'), w('μου αρέσουν', 'mou arésoun', 'I like (plural)'), w('κοιμάται', 'koimátai', 'is sleeping')],
  gist: [
    q('How many cats does Elena have?', ['Four', 'Two', 'One'], 1),
    q('Where is the second cat?', ['Under the table', 'At the vet', 'Sleeping on the balcony'], 2),
    q('What does Roshi say about animals?', ['He likes both cats and dogs', 'He is afraid of dogs', 'He only likes birds'], 0)
  ],
  lines: [
    ['N', 'Σήμερα είμαι στο σπίτι της Έλενας.', 'Símera eímai sto spíti tis Élenas.', 'Today I’m at Elena’s place.', 'της Έλενας = Elena’s (genitive possessive).'],
    ['M', 'Καλώς ήρθες! Κοίτα, αυτή η γάτα λέγεται Λούνα.', 'Kalós írthes! Koíta, aftí i gáta légetai Loúna.', 'Welcome! Look, this cat is named Luna.', 'Καλώς ήρθες = welcome.'],
    ['R', 'Αυτή η γάτα είναι πολύ γλυκιά!', 'Aftí i gáta eínai polý glykiá!', 'This cat is so sweet!', 'γλυκιά agrees with feminine γάτα.'],
    ['M', 'Έχω και άλλη μία γάτα, τον Λέο.', 'Écho kai álli mía gáta, ton Léo.', 'I have another cat too, Leo.', 'άλλη μία = another one.'],
    ['R', 'Πού είναι ο Λέο τώρα;', 'Poú eínai o Léo tóra?', 'Where is Leo right now?', 'ο / η / το = the (masc. / fem. / neut.).'],
    ['M', 'Κοιμάται έξω στο μπαλκόνι, στον ήλιο.', 'Koimátai éxo sto balkóni, ston ílio.', 'He’s sleeping outside on the balcony, in the sun.', 'στον ήλιο = in the sun.'],
    ['R', 'Έχεις δύο γάτες! Πόσο χρονών είναι;', 'Écheis dýo gátes! Póso chronón eínai?', 'You have two cats! How old are they?', 'Πόσο χρονών; = how old?'],
    ['M', 'Είναι τριών χρονών. Σου αρέσουν οι γάτες;', 'Eínai trión chronón. Sou arésoun oi gátes?', 'They’re three years old. Do you like cats?', 'Σου αρέσουν + plural = do you like…?'],
    ['R', 'Ναι, μου αρέσουν πολύ και οι γάτες και οι σκύλοι.', 'Nai, mou arésoun polý kai oi gátes kai oi skýloi.', 'Yes, I really like both cats and dogs.', 'και A και B = both A and B.'],
    ['M', 'Η Λούνα θέλει παιχνίδι! Δώσε της το μπαλάκι.', 'I Loúna thélei paichnídi! Dóse tis to baláki.', 'Luna wants to play! Toss her the little ball.', '-άκι makes a noun small and cute (μπάλα → μπαλάκι).'],
    ['R', 'Τι ωραία που παίζει! Θέλω κι εγώ μία γάτα.', 'Ti oraía pou paízei! Thélo ki egó mía gáta.', 'How nicely she plays! I want a cat too.', 'κι εγώ = me too.']
  ]},
/* ======================= LEVEL 3 ======================= */
{ id: 'el-7-gym-kyria-maria', level: 3, title: 'Δεν πίνω πια κόλα', en: 'No More Coke', focus: 'Past tense aorist · δεν… πια (not anymore) · πιο… από (comparison)',
  bonus: [w('αυγά', 'avgá', 'eggs')],
  words: [w('γυμναστήριο', 'gymnastírio', 'gym'), w('ξύπνησα', 'xýpnisa', 'I woke up'), w('πια', 'pia', 'anymore'), w('δυνατός', 'dynatós', 'strong'), w('υγεία', 'ygeía', 'health')],
  gist: [
    q('What did Roshi eat for breakfast?', ['Cheese pie and soda', 'Two eggs and water', 'Only fruit'], 1),
    q('What has Kyria Maria stopped drinking?', ['Tea', 'Water', 'Coke'], 2),
    q('How does Kyria Maria feel now?', ['Stronger and sleeping better', 'More tired', 'Too busy for the gym'], 0)
  ],
  lines: [
    ['N', 'Σήμερα το πρωί ξύπνησα στις έξι.', 'Símera to proí xýpnisa stis éxi.', 'This morning I woke up at six.', 'ξύπνησα = I woke up (past aorist).'],
    ['N', 'Έφαγα δύο αυγά, ήπια νερό και πήγα στο γυμναστήριο.', 'Éfaga dýo avgá, ípia neró kai píga sto gymnastírio.', 'I ate two eggs, drank water, and went to the gym.', 'Three key past verbs: έφαγα (ate), ήπια (drank), πήγα (went).'],
    ['G', 'Καλημέρα, Roshi! Ήρθες νωρίς σήμερα!', 'Kaliméra, Roshi! Írthes norís símera!', 'Good morning, Roshi! You came early today!', 'νωρίς = early.'],
    ['R', 'Καλημέρα, κυρία Μαρία! Θέλετε μία κόλα μετά;', 'Kaliméra, kyría María! Thélete mía kóla metá?', 'Morning, Kyria Maria! Want a Coke after?', 'Κυρία = respectful “Mrs. / Ms.”'],
    ['G', 'Όχι, ευχαριστώ! Δεν πίνω πια κόλα.', 'Óchi, efcharistó! Den píno pia kóla.', 'No thanks! I don’t drink Coke anymore.', 'δεν + verb + πια = not anymore.'],
    ['R', 'Αλήθεια; Φαίνεστε πιο δυνατή από πριν!', 'Alítheia? Faíneste pio dynatí apó prin!', 'Really? You look stronger than before!', 'πιο + adj + από = more [adj] than.'],
    ['G', 'Ευχαριστώ, παιδί μου! Έρχομαι εδώ τέσσερις φορές την εβδομάδα.', 'Efcharistó, paidí mou! Érchomai edó tésseris forés tin evdomáda.', 'Thank you, dear! I come here four times a week.', 'φορές = times (occurrences).'],
    ['R', 'Μπράβο σας! Κι εγώ προσπαθώ να τρέχω κάθε πρωί.', 'Brávo sas! Ki egó prospathó na trécho káthe proí.', 'Good for you! I’m trying to run every morning too.', 'προσπαθώ να = I try to.'],
    ['G', 'Παλιά κουραζόμουν εύκολα, αλλά τώρα κοιμάμαι πολύ καλύτερα.', 'Paliá kourazómoun éfkola, allá tóra koimámai polý kalýtera.', 'In the past I got tired easily, but now I sleep much better.', 'καλύτερα = better.'],
    ['R', 'Η υγεία είναι το πιο σημαντικό πράγμα.', 'I ygeía eínai to pio simantikó prágma.', 'Health is the most important thing.', 'το πιο + adj = the most [adj].'],
    ['G', 'Ακριβώς! Πάμε για ένα φρέσκο χυμό μετά;', 'Akrivós! Páme gia éna frésko chymó metá?', 'Exactly! Shall we grab a fresh juice after?', 'χυμός = juice.']
  ]},
{ id: 'el-8-coffee-and-charts', level: 3, title: 'Καφές και γραφήματα', en: 'Coffee and Charts', focus: 'Present vs past · καλύτερα από χθες · χρειάζομαι · διάλειμμα',
  bonus: [w('γραφήματα', 'grafímata', 'charts')],
  words: [w('γραφείο', 'grafeío', 'desk / office'), w('αγορές', 'agorés', 'markets'), w('υπομονή', 'ypomoní', 'patience'), w('έμαθα', 'ématha', 'I learned'), w('διάλειμμα', 'diáleimma', 'break')],
  gist: [
    q('What time does Roshi start looking at charts?', ['7:00', '9:30', '11:30'], 1),
    q('What skill has Roshi improved at?', ['Typing faster', 'Cooking lunch', 'Having patience and waiting'], 2),
    q('What will they do at one o’clock?', ['Have lunch together', 'Go swimming', 'Visit a bookstore'], 0)
  ],
  lines: [
    ['N', 'Στις εννέα και μισή κάθομαι στο γραφείο μου.', 'Stis ennéa kai misí káthomai sto grafeío mou.', 'At nine-thirty I sit down at my desk.', 'και μισή = half past.'],
    ['N', 'Φτιάχνω έναν μαύρο καφέ και ανοίγω τα γραφήματα.', 'Ftiáchno énan mávro kafé kai anoígo ta grafímata.', 'I make a black coffee and open the charts.', 'φτιάχνω = make / prepare.'],
    ['M', 'Roshi, τι κάνεις; Έχεις πολλή δουλειά τώρα;', 'Roshi, ti káneis? Écheis pollí douleiá tóra?', 'Roshi, what are you up to? Lots of work right now?', 'δουλειά = work.'],
    ['R', 'Κοιτάω τις αγορές, αλλά δεν είμαι πολύ απασχολημένος.', 'Koitáo tis agorés, allá den eímai polý apascholiménos.', 'Watching the markets, though not too busy.', 'Κοιτάω = I look at / watch.'],
    ['M', 'Πώς πάνε οι αγορές σήμερα;', 'Pós páne oi agorés símera?', 'How are the markets going today?', 'Πώς πάνε; = how are they going?'],
    ['R', 'Ανεβαίνουν και κατεβαίνουν γρήγορα. Χρειάζεται υπομονή.', 'Anevaínoun kai katevaínoun grígora. Chreiázetai ypomoní.', 'Going up and down fast. It takes patience.', 'ανεβαίνω / κατεβαίνω = go up / go down.'],
    ['M', 'Παλιά αγόραζες πολύ βιαστικά, θυμάσαι;', 'Paliá agórazes polý viastiká, thymásai?', 'Before you used to buy in a hurry, remember?', 'θυμάσαι; = do you remember?'],
    ['R', 'Ναι, έκανα λάθη, αλλά έμαθα να περιμένω.', 'Nai, ékana láthi, allá ématha na periméno.', 'Yes, I made mistakes, but I learned to wait.', 'έμαθα να = I learned to.'],
    ['M', 'Μπράβο! Σήμερα πας καλύτερα από χθες.', 'Brávo! Símera pas kalýtera apó chthes.', 'Nice! Today you’re doing better than yesterday.', 'χθες = yesterday.'],
    ['R', 'Ευχαριστώ! Στη μία χρειάζομαι ένα διάλειμμα—πάμε για φαγητό;', 'Efcharistó! Sti mía chreiázomai éna diáleimma—páme gia fagitó?', 'Thanks! At one I need a break—want to get lunch?', 'χρειάζομαι = I need.'],
    ['M', 'Μέσα! Ξέρω ένα ωραίο ταβερνάκι εδώ κοντά.', 'Mésa! Xéro éna oraío tavernáki edó kontá.', 'I’m in! I know a lovely little taverna nearby.', 'Μέσα! (literally “in!”) = count me in!']
  ]},
{ id: 'el-9-teacher-nikos', level: 3, title: 'Μάθημα με τον Νίκο', en: 'Lesson with Nikos', focus: 'Greek stress (τόνος) · ακούω · καταλαβαίνω · εξάσκηση',
  bonus: [w('τόνος', 'tónos', 'stress accent mark')],
  words: [w('μάθημα', 'máthima', 'lesson'), w('λέξη', 'léxi', 'word'), w('ακούω', 'akoúo', 'to listen / hear'), w('κατάλαβα', 'katálava', 'I understood'), w('καθημερινά', 'kathimeriná', 'daily')],
  gist: [
    q('What does Teacher Nikos say is super helpful about Greek spelling?', ['Words never have stress', 'The accent mark always shows the stressed syllable', 'Every word ends in -o'], 1),
    q('Which word pair shows stress changing meaning?', ['kalá and polý', 'néro and kafés', 'póte (when) and poté (never)'], 2),
    q('What homework does Nikos assign?', ['Listen to five minutes of Greek every day', 'Read a 200-page novel', 'Write a poem'], 0)
  ],
  lines: [
    ['L', 'Καλημέρα, Roshi! Είσαι έτοιμος για το μάθημα;', 'Kaliméra, Roshi! Eísai étoimos gia to máthima?', 'Good morning, Roshi! Ready for the lesson?', 'έτοιμος = ready (masculine).'],
    ['R', 'Έτοιμος, δάσκαλε Νίκο! Τι θα κάνουμε σήμερα;', 'Étoimos, dáskale Níko! Ti tha kánoume símera?', 'Ready, Teacher Nikos! What are we doing today?', 'δάσκαλε = vocative form when addressing someone directly.'],
    ['L', 'Σήμερα θα δούμε τον τόνο στις ελληνικές λέξεις.', 'Símera tha doúme ton tóno stis ellinikés léxeis.', 'Today we’ll look at the stress mark in Greek words.', 'Every Greek word of 2+ syllables marks its stress with an acute accent (΄).'],
    ['L', 'Άκουσε τη διαφορά: «πότε» σημαίνει when, «ποτέ» σημαίνει never.', 'Ákouse ti diaforá: «póte» simaínei when, «poté» simaínei never.', 'Hear the difference: “póte” means when, “poté” means never.', 'Moving the stress one syllable changes the whole word!'],
    ['R', 'Πότε… ποτέ… Τώρα το ακούω καθαρά!', 'Póte… poté… Tóra to akoúo kathará!', 'When… never… Now I hear it clearly!', 'καθαρά = clearly.'],
    ['L', 'Ωραία! Δοκίμασε και τη λέξη «θάλασσα»—ο τόνος είναι στην αρχή.', 'Oraía! Dokímase kai ti léxi «thálassa»—o tónos eínai stin archí.', 'Nice! Try the word “thálassa” (sea)—the stress is at the start.', 'στην αρχή = at the beginning.'],
    ['R', 'Θάλασσα! Μου αρέσει πολύ αυτή η λέξη.', 'Thálassa! Mou arései polý aftí i léxi.', 'Thálassa! I really like that word.', 'μου αρέσει = I like (singular).'],
    ['L', 'Την είπες τέλεια! Ο τόνος σε βοηθάει να διαβάζεις σωστά.', 'Tin eípes téleia! O tónos se voitháei na diavázeis sostá.', 'You said it perfectly! The accent helps you read accurately.', 'βοηθάει να = helps to.'],
    ['R', 'Πριν μπερδευόμουν, αλλά τώρα το κατάλαβα.', 'Prin berdevómoun, allá tóra to katálava.', 'Before I used to get mixed up, but now I get it.', 'το κατάλαβα = I got it / understood it.'],
    ['L', 'Για εξάσκηση, άκουγε πέντε λεπτά ελληνικά καθημερινά.', 'Gia exáskisi, ákouge pénte leptá elliniká kathimeriná.', 'For practice, listen to five minutes of Greek daily.', 'εξάσκηση = practice.'],
    ['R', 'Θα το κάνω σίγουρα! Ευχαριστώ, δάσκαλε!', 'Tha to káno sígoura! Efcharistó, dáskale!', 'I’ll definitely do that! Thanks, teacher!', 'σίγουρα = definitely / for sure.']
  ]},
/* ======================= LEVEL 4 ======================= */
{ id: 'el-10-athens-electronics', level: 4, title: 'Καλώδια και μπαταρίες', en: 'Cables and Batteries', focus: 'Ψάχνω · χάλασε · δοκιμάζω · αλλάζω · εγγύηση',
  bonus: [w('απόδειξη', 'apódeixi', 'receipt')],
  words: [w('καλώδιο', 'kalódio', 'cable'), w('μπαταρία', 'bataría', 'battery'), w('χάλασε', 'chálase', 'it broke'), w('αλλάξω', 'alláxo', 'I exchange (subj.)'), w('εγγύηση', 'engýisi', 'warranty')],
  gist: [
    q('What broke on Roshi’s phone setup?', ['His headphones', 'His charging cable', 'His keyboard'], 1),
    q('What does the shopkeeper do at the counter?', ['Asks him to come back next week', 'Closes the shop early', 'Tests the cable and battery right there'], 2),
    q('How long is the warranty?', ['Six months', 'Two days', 'Three years'], 0)
  ],
  lines: [
    ['N', 'Το Σάββατο το απόγευμα πάω σε ένα κατάστημα ηλεκτρονικών.', 'To Sávvato to apógevma páo se éna katástima ilektronikón.', 'Saturday afternoon I go to an electronics shop.', 'το απόγευμα = in the afternoon.'],
    ['R', 'Καλησπέρα! Χάλασε το καλώδιο φόρτισης μου. Έχετε ένα γερό;', 'Kalispéra! Chálase to kalódio fórtisis mou. Échete éna geró?', 'Hello! My charging cable broke. Do you have a sturdy one?', 'χάλασε = broke / stopped working.'],
    ['B', 'Έχουμε! Αυτό εδώ είναι πολύ ανθεκτικό.', 'Échoume! Aftó edó eínai polý anthektikó.', 'We do! This one here is super durable.', 'αυτό εδώ = this one right here.'],
    ['R', 'Ψάχνω επίσης και μία εφεδρική μπαταρία.', 'Psáchno epísis kai mía efedrikí bataría.', 'I’m also looking for a spare battery.', 'ψάχνω = I’m looking for. επίσης = also.'],
    ['B', 'Έχω μία πολύ καλή. Να τη δοκιμάσουμε εδώ μαζί;', 'Écho mía polý kalí. Na ti dokimásoume edó mazí?', 'I have a great one. Shall we test it together here?', 'Να + verb = shall we / let’s…?'],
    ['R', 'Ναι, παρακαλώ! Θέλω να σιγουρευτώ ότι δουλεύει καλά.', 'Nai, parakaló! Thélo na sigoureftó óti doulévei kalá.', 'Yes please! I want to make sure it works well.', 'ότι = that (introducing a fact).'],
    ['B', 'Κοίτα, φορτίζει γρήγορα—δουλεύει άψογα!', 'Koíta, fortízei grígora—doulévei ápsoga!', 'Look, it charges fast—works flawlessly!', 'άψογα = flawlessly.'],
    ['R', 'Αν έχει κάποιο πρόβλημα, μπορώ να το αλλάξω;', 'An échei kápoio próvlima, boró na to alláxo?', 'If there’s any problem, can I exchange it?', 'μπορώ να = can I…?'],
    ['B', 'Φυσικά! Έχει εγγύηση έξι μήνες. Κράτα την απόδειξη.', 'Fysiká! Échei engýisi éxi mínes. Kráta tin apódeixi.', 'Of course! It has a six-month warranty. Keep the receipt.', 'Φυσικά = of course / naturally.'],
    ['R', 'Τέλεια! Πόσο κάνουν και τα δύο μαζί;', 'Téleia! Póso kánoun kai ta dýo mazí?', 'Awesome! How much are both together?', 'και τα δύο = both of them.'],
    ['B', 'Είκοσι δύο ευρώ. Ευχαριστώ πολύ!', 'Eíkosi dýo evró. Efcharistó polý!', 'Twenty-two euros. Thank you very much!', 'είκοσι δύο = twenty-two.']
  ]},
{ id: 'el-11-rainy-rush-athens', level: 4, title: 'Βροχή στην Αθήνα', en: 'Rain in Athens', focus: 'Βρέχει · έχει κίνηση · σε δέκα λεπτά · προσοχή · ακόμα ζεστό',
  bonus: [w('αδιάβροχο', 'adiávrocho', 'raincoat')],
  words: [w('βρέχει', 'vréchei', 'it’s raining'), w('κίνηση', 'kínisi', 'traffic'), w('λεπτά', 'leptá', 'minutes'), w('προσοχή', 'prosochí', 'care / watch out'), w('ζεστό', 'zestó', 'warm / hot (neut.)')],
  gist: [
    q('Why is Roshi delayed?', ['He got lost in another town', 'Rain and heavy traffic', 'His phone died'], 1),
    q('How soon does Roshi say he will arrive?', ['In one hour', 'In two minutes', 'In ten minutes'], 2),
    q('What does the customer tell Roshi?', ['Don’t rush and be careful on the road', 'Cancel the order', 'Wait until morning'], 0)
  ],
  lines: [
    ['N', 'Στις οκτώ το βράδυ βρέχει πολύ στην Αθήνα.', 'Stis októ to vrády vréchei polý stin Athína.', 'At eight in the evening it’s raining hard in Athens.', 'το βράδυ = in the evening / at night.'],
    ['N', 'Φοράω το αδιάβροχο μου και ξεκινάω τις παραδόσεις.', 'Foráo to adiávrocho mou kai xekináo tis paradóseis.', 'I put on my raincoat and start my deliveries.', 'φοράω = I wear. ξεκινάω = I start / set off.'],
    ['K', 'Εμπρός; Πού είστε; Περιμένω το φαγητό.', 'Ebrós? Poú eíste? Periméno to fagitó.', 'Hello? Where are you? I’m waiting for the food.', 'περιμένω = I’m waiting.'],
    ['R', 'Συγγνώμη, είμαι στον δρόμο! Βρέχει και έχει πολλή κίνηση.', 'Syngnómi, eímai ston drómo! Vréchei kai échei pollí kínisi.', 'Sorry, I’m on the road! It’s raining and there’s heavy traffic.', 'έχει κίνηση = there is traffic.'],
    ['R', 'Σε δέκα λεπτά θα είμαι εκεί.', 'Se déka leptá tha eímai ekeí.', 'I’ll be there in ten minutes.', 'σε + time = in [duration].'],
    ['K', 'Μην βιάζεστε καθόλου! Οι δρόμοι γλιστράνε στη βροχή.', 'Min viázeste kathólou! Oi drómoi glistráne sti vrochí.', 'Don’t rush at all! The roads are slippery in the rain.', 'Μην + verb = don’t! καθόλου = at all.'],
    ['R', 'Ευχαριστώ για την κατανόηση! Έχω βάλει την τσάντα καλά κλειστή.', 'Efcharistó gia tin katanóisi! Écho válei tin tsánta kalá kleistí.', 'Thanks for understanding! I zipped the bag tightly closed.', 'έχω βάλει = I have put.'],
    ['N', 'Δέκα λεπτά αργότερα, φτάνω στην είσοδο.', 'Déka leptá argótera, ftáno stin eísodo.', 'Ten minutes later, I reach the entrance.', 'αργότερα = later.'],
    ['K', 'Ευχαριστώ πάρα πολύ! Προσοχή στον δρόμο απόψε.', 'Efcharistó pára polý! Prosochí ston drómo apópse.', 'Thank you so much! Be careful on the road tonight.', 'απόψε = tonight.'],
    ['R', 'Το φαγητό είναι ακόμα ζεστό. Καλό βράδυ!', 'To fagitó eínai akóma zestó. Kaló vrády!', 'The food is still warm. Good evening!', 'Καλό βράδυ = have a good evening.']
  ]},
{ id: 'el-12-dinner-at-home', level: 4, title: 'Μαγειρεύουμε απόψε', en: 'Cooking Tonight', focus: 'Να μαγειρέψουμε · σαλάτα · βοήθα · δοκίμασε · έτοιμο',
  bonus: [w('ελαιόλαδο', 'elaiólado', 'olive oil')],
  words: [w('μαγειρεύω', 'mageirévo', 'to cook'), w('ντομάτες', 'ntomátes', 'tomatoes'), w('τυρί', 'tyrí', 'cheese'), w('δοκίμασε', 'dokímase', 'taste / try it!'), w('έτοιμο', 'étoimo', 'ready')],
  gist: [
    q('What are they making for dinner?', ['Soup and rice', 'Greek salad and pasta', 'Fish and chips'], 1),
    q('What does Kyria Maria bring over?', ['Ice cream', 'Coffee beans', 'Fresh feta cheese and bread'], 2),
    q('What does Roshi think when he tastes the sauce?', ['It’s delicious', 'It’s too salty', 'It needs more sugar'], 0)
  ],
  lines: [
    ['M', 'Απόψε να μαγειρέψουμε στο σπίτι! Τι θέλεις να φάμε;', 'Apópse na mageirépsoume sto spíti! Ti théleis na fáme?', 'Let’s cook at home tonight! What do you want to eat?', 'Να + we-verb = let’s…!'],
    ['R', 'Να φτιάξουμε χωριάτικη σαλάτα και μακαρόνια;', 'Na ftiáxoume choriátiki saláta kai makarónia?', 'Shall we make Greek village salad and pasta?', 'χωριάτικη σαλάτα = classic Greek village salad.'],
    ['M', 'Τέλεια ιδέα! Κόψε τις ντομάτες και το αγγούρι, παρακαλώ.', 'Téleia idéa! Kópse tis ntomátes kai to angoúri, parakaló.', 'Great idea! Chop the tomatoes and cucumber, please.', 'Κόψε = chop! (imperative).'],
    ['R', 'Έγινε! Να βάλω και ελαιόλαδο με ρίγανη;', 'Égine! Na válo kai elaiólado me rígani?', 'Done! Should I add olive oil and oregano too?', 'ρίγανη = Greek oregano.'],
    ['M', 'Ναι, μπόλικο ελαιόλαδο! Μυρίζει υπέροχα η σάλτσα.', 'Nai, bóliko elaiólado! Myrízei ypérocha i sáltsa.', 'Yes, generous olive oil! The sauce smells amazing.', 'Μυρίζει υπέροχα = it smells wonderful.'],
    ['G', 'Καλησπέρα, παιδιά! Έφερα φρέσκια φέτα και ζεστό ψωμί.', 'Kalispéra, paidiá! Éfera fréskia féta kai zestó psomí.', 'Evening, kids! I brought fresh feta and warm bread.', 'έφερα = I brought. ψωμί = bread.'],
    ['R', 'Ευχαριστούμε, κυρία Μαρία! Καθίστε, σε πέντε λεπτά τρώμε.', 'Efcharistoúme, kyría María! Kathíste, se pénte leptá tróme.', 'Thanks, Kyria Maria! Have a seat—we eat in five minutes.', 'Καθίστε = please sit down.'],
    ['M', 'Roshi, δοκίμασε τη σάλτσα. Θέλει λίγο αλάτι ακόμα;', 'Roshi, dokímase ti sáltsa. Thélei lígo aláti akóma?', 'Roshi, taste the sauce. Does it need a bit more salt?', 'αλάτι = salt.'],
    ['R', 'Όχι, είναι τέλεια έτσι! Πολύ νόστιμη!', 'Óchi, eínai téleia étsi! Polý nóstimi!', 'No, it’s perfect as is! Super tasty!', 'νόστιμη = delicious / tasty.'],
    ['G', 'Τι ωραία παρέα! Το φαγητό είναι έτοιμο—καλή μας όρεξη!', 'Ti oraía paréa! To fagitó eínai étoimo—kalí mas órexi!', 'What wonderful company! Dinner is ready—enjoy!', 'παρέα = company / friends hanging out.']
  ]},
/* ======================= LEVEL 5 ======================= */
{ id: 'el-13-island-weekend', level: 5, title: 'Σαββατοκύριακο στο νησί', en: 'Weekend on the Island', focus: 'Αν (if) · επειδή (because) · πλοίο · παραλία · εισιτήρια',
  bonus: [w('θαλασσινά', 'thalassiná', 'seafood')],
  words: [w('νησί', 'nisí', 'island'), w('καιρός', 'kairós', 'weather'), w('παραλία', 'paralía', 'beach'), w('πλοίο', 'ploío', 'ferry / boat'), w('εισιτήρια', 'eisitíria', 'tickets')],
  gist: [
    q('Which island do they plan to visit?', ['Crete', 'Aegina', 'Rhodes'], 1),
    q('Why do they want to take the early morning ferry?', ['Because afternoon ferries don’t run', 'To visit a factory', 'To enjoy a full day by the sea'], 2),
    q('What will Elena book?', ['The ferry tickets', 'A rental car', 'Concert seats'], 0)
  ],
  lines: [
    ['M', 'Τι θα κάνουμε αυτό το Σαββατοκύριακο;', 'Ti tha kánoume aftó to Savvatokýriako?', 'What are we doing this weekend?', 'Σαββατοκύριακο = Saturday + Sunday (weekend).'],
    ['R', 'Αν έχει καλό καιρό, θέλω να πάμε στην Αίγινα.', 'An échei kaló kairó, thélo na páme stin Aígina.', 'If the weather is nice, I want to go to Aegina.', 'Αν + present = if…'],
    ['M', 'Υπέροχα! Επειδή δούλεψα πολύ όλη την εβδομάδα, χρειάζομαι θάλασσα.', 'Ypérocha! Epeidí doúlepsa polý óli tin evdomáda, chreiázomai thálassa.', 'Wonderful! Because I worked hard all week, I need the sea.', 'επειδή = because.'],
    ['R', 'Είδα τον καιρό: θα έχει ήλιο και τις δύο μέρες.', 'Eída ton kairó: tha échei ílio kai tis dýo méres.', 'I checked the forecast: sunny both days.', 'θα έχει ήλιο = it will be sunny.'],
    ['M', 'Να πάρουμε το πρωινό πλοίο από τον Πειραιά;', 'Na pároume to proinó ploío apó ton Peiraiá?', 'Shall we take the morning ferry from Piraeus?', 'πρωινό = morning (adj.).'],
    ['R', 'Ναι! Έτσι θα έχουμε όλη τη μέρα στην παραλία.', 'Nai! Étsi tha échoume óli ti méra stin paralía.', 'Yes! That way we’ll have the whole day at the beach.', 'έτσι = that way / so.'],
    ['M', 'Τι θέλεις να κάνουμε πρώτα μόλις φτάσουμε;', 'Ti théleis na kánoume próta mólis ftásoume?', 'What do you want to do first as soon as we arrive?', 'μόλις = as soon as.'],
    ['R', 'Πρώτα κολύμπι στη θάλασσα και το βράδυ θαλασσινά δίπλα στο κύμα.', 'Próta kolýbi sti thálassa kai to vrády thalassiná dípla sto kýma.', 'First a swim in the sea, and seafood by the waves at night.', 'κύμα = wave.'],
    ['M', 'Κλείνω εγώ τα εισιτήρια για το πλοίο τώρα.', 'Kleíno egó ta eisitíria gia to ploío tóra.', 'I’ll book the ferry tickets right now.', 'κλείνω εισιτήρια = book tickets.'],
    ['R', 'Ευχαριστώ! Ανυπομονώ ήδη για το ταξίδι!', 'Efcharistó! Anypomonó ídi gia to taxídi!', 'Thanks! I can’t wait for the trip already!', 'Ανυπομονώ = I can’t wait / I look forward to.']
  ]},
{ id: 'el-14-one-word-a-day', level: 5, title: 'Μία λέξη την ημέρα', en: 'One Word a Day', focus: 'Αν και (although) · σημειώνω · επαναλαμβάνω · σιγά σιγά',
  bonus: [w('συνέπεια', 'synépeia', 'consistency')],
  words: [w('αν και', 'an kai', 'although / even though'), w('θυμάμαι', 'thymámai', 'to remember'), w('σημειώνω', 'simeióno', 'to write down / note'), w('σιγά σιγά', 'sigá sigá', 'little by little'), w('πρόοδος', 'próodos', 'progress')],
  gist: [
    q('What problem does Roshi share with Nikos?', ['He lost his dictionary', 'He forgets words when he tries to learn too many at once', 'He never hears Greek outside class'], 1),
    q('What habit does Nikos suggest?', ['Study only on weekends', 'Translate ten pages a night', 'Note one useful word a day and say it out loud'], 2),
    q('What happened at the market yesterday?', ['The shopkeeper smiled when Roshi used a new phrase', 'Roshi forgot his wallet', 'The market was closed'], 0)
  ],
  lines: [
    ['R', 'Δάσκαλε Νίκο, όταν διαβάζω πολλές λέξεις μαζί, τις ξεχνάω.', 'Dáskale Níko, ótan diavázo pollés léxeis mazí, tis xechnáo.', 'Teacher Nikos, when I study lots of words at once, I forget them.', 'όταν = when. ξεχνάω = forget.'],
    ['L', 'Αν και έχεις όρεξη, το μυαλό θέλει χρόνο για να θυμάται.', 'An kai écheis órexi, to myaló thélei chróno gia na thymátai.', 'Even though you’re eager, the mind needs time to remember.', 'Αν και = although / even though.'],
    ['R', 'Άρα ποιος είναι ο καλύτερος τρόπος;', 'Ára poios eínai o kalýteros trópos?', 'So what’s the best way?', 'Άρα = so / therefore.'],
    ['L', 'Μία μόνο λέξη την ημέρα! Αλλά να τη χρησιμοποιείς αμέσως.', 'Mía móno léxi tin iméra! Allá na ti chrisimopoieís amésos.', 'Just one word a day! But use it right away.', 'την ημέρα = per day.'],
    ['R', 'Δηλαδή αν ακούσω μία λέξη στον καφέ, τη σημειώνω αμέσως;', 'Diladí an akoúso mía léxi ston kafé, ti simeióno amésos?', 'So if I hear a word at the café, I jot it down right away?', 'Δηλαδή = meaning / in other words.'],
    ['L', 'Ακριβώς! Και το βράδυ την επαναλαμβάνεις δυνατά δύο φορές.', 'Akrivós! Kai to vrády tin epanalamváneis dynatá dýo forés.', 'Exactly! And at night you repeat it out loud twice.', 'δυνατά = out loud.'],
    ['R', 'Χθες δοκίμασα μία νέα φράση στην αγορά και ο πωλητής χαμογέλασε!', 'Chthes dokímasa mía néa frási stin agorá kai o politís chamogélase!', 'Yesterday I tried a new phrase at the market and the vendor smiled!', 'χαμογέλασε = smiled.'],
    ['L', 'Βλέπεις; Με συνέπεια, σιγά σιγά θα δεις τεράστια πρόοδο.', 'Vlépeis? Me synépeia, sigá sigá tha deis terástia próodo.', 'See? With consistency, little by little you’ll see huge progress.', 'σιγά σιγά = slowly, step by step (classic Greek motto).'],
    ['R', 'Αν και κάνω ακόμα λάθη, δεν φοβάμαι πια να μιλήσω.', 'An kai káno akóma láthi, den fovámai pia na milíso.', 'Although I still make mistakes, I’m not afraid to speak anymore.', 'δεν φοβάμαι πια = not afraid anymore.'],
    ['L', 'Αυτό είναι το μυστικό! Τριακόσιες εξήντα πέντε λέξεις τον χρόνο!', 'Aftó eínai to mystikó! Triakósies exínta pénte léxeis ton chróno!', 'That’s the secret! Three hundred sixty-five words a year!', 'τον χρόνο = per year.']
  ]},
{ id: 'el-15-roshi-athens-day', level: 5, title: 'Μία μέρα του Roshi', en: 'A Day in Roshi’s Life', focus: 'All connectors in natural flow: εκτός από, επειδή, ενώ, αν και, αν',
  bonus: [w('εκτός από', 'ektós apó', 'besides / apart from')],
  words: [w('κάθε μέρα', 'káthe méra', 'every day'), w('μερικές φορές', 'merikés forés', 'sometimes'), w('ενώ', 'enó', 'while'), w('του χρόνου', 'tou chrónou', 'next year'), w('ακτές', 'aktés', 'coasts / shores')],
  gist: [
    q('Why does Roshi go to the gym at six?', ['Because it closes at seven', 'Because it is quiet early', 'To meet his driver'], 1),
    q('What does Roshi do while drinking coffee at 9:30?', ['Cooks Greek salad', 'Rides the ferry', 'Watches market charts'], 2),
    q('What does Roshi plan for next year?', ['Exploring more Greek islands', 'Stopping his workouts', 'Selling his laptop'], 0)
  ],
  lines: [
    ['N', 'Με λένε Roshi. Εκτός από ελληνικά, μου αρέσει πολύ το γυμναστήριο και οι αγορές.', 'Me léne Roshi. Ektós apó elliniká, mou arései polý to gymnastírio kai oi agorés.', 'I’m Roshi. Besides Greek, I really enjoy the gym and the markets.', 'Εκτός από = besides / apart from.'],
    ['N', 'Κάθε μέρα ξυπνάω στις έξι το πρωί.', 'Káthe méra xypnáo stis éxi to proí.', 'Every day I wake up at six in the morning.', 'κάθε μέρα = every day.'],
    ['N', 'Επειδή νωρίς έχει ησυχία, πάω πρώτα στο γυμναστήριο.', 'Epeidí norís échei isychía, páo próta sto gymnastírio.', 'Because it’s quiet early, I head to the gym first.', 'Επειδή = because. ησυχία = quiet / peace.'],
    ['N', 'Στις εννέα και μισή, ενώ πίνω καφέ, κοιτάω τα γραφήματα.', 'Stis ennéa kai misí, enó píno kafé, koitáo ta grafímata.', 'At 9:30, while drinking coffee, I watch the charts.', 'ενώ = while (two actions at once).'],
    ['N', 'Αν και μερικές φορές η μέρα είναι δύσκολη, πάντα μαθαίνω κάτι νέο.', 'An kai merikés forés i méra eínai dýskoli, pánta mathaíno káti néo.', 'Although some days are tough, I always learn something new.', 'πάντα = always.'],
    ['N', 'Το απόγευμα κάνω παραδόσεις. Αν βρέχει, οι παραγγελίες είναι πολύ περισσότερες.', 'To apógevma káno paradóseis. An vréchei, oi parangelíes eínai polý perissóteres.', 'Afternoons I do deliveries. If it rains, orders are way higher.', 'περισσότερες = more (plural).'],
    ['N', 'Στον δρόμο ανταλλάσσω πάντα μερικές φράσεις στα ελληνικά.', 'Ston drómo antallásso pánta merikés fráseis sta elliniká.', 'On the road I always trade a few phrases in Greek.', 'στα ελληνικά = in Greek.'],
    ['N', 'Όταν γυρίζω σπίτι, δύο γλυκές γάτες με περιμένουν στην πόρτα.', 'Ótan gyrízo spíti, dýo glykés gátes me periménoun stin pórta.', 'When I get home, two sweet cats are waiting for me at the door.', 'γυρίζω = return / come back.'],
    ['N', 'Πριν κοιμηθώ, ακούω σύντομες ελληνικές ιστορίες και επαναλαμβάνω δυνατά.', 'Prin koimithó, akoúo sýntomes ellinikés istoríes kai epanalamváno dynatá.', 'Before sleep, I listen to short Greek stories and shadow aloud.', 'πριν + subjunctive = before doing.'],
    ['N', 'Αν βρω μία άγνωστη λέξη, τη σημειώνω—αλλά μόνο μία την ημέρα.', 'An vro mía ágnosti léxi, ti simeióno—allá móno mía tin iméra.', 'If I find an unknown word, I note it down—only one a day.', 'άγνωστη = unknown.'],
    ['N', 'Αν και τα ελληνικά μου δεν είναι ακόμα τέλεια, κάθε μέρα γίνονται καλύτερα.', 'An kai ta elliniká mou den eínai akóma téleia, káthe méra gínontai kalýtera.', 'Although my Greek isn’t perfect yet, every day it gets better.', 'γίνονται = they become.'],
    ['N', 'Του χρόνου θα ταξιδέψω σε ακόμα περισσότερα ελληνικά νησιά!', 'Tou chrónou tha taxidépso se akóma perissótera elliniká nisiá!', 'Next year I’m going to travel to even more Greek islands!', 'Του χρόνου = next year.']
  ]}
];
const STORIES = RAW.map((s, i) => ({
  ...s, n: i + 1,
  lines: s.lines.map(([speaker, hz, py, en, note]) => ({ speaker, hz, py, en, note }))
}));
const PACK = {
  lang: 'el-GR',
  name: 'Greek',
  audioSubdir: 'el/',
  ladder: ['Romanization + Greek', 'Greek only', 'Ears only'],
  CAST, LEVELS, SCENES, STORIES
};
const root = typeof globalThis !== 'undefined' ? globalThis : window;
root.PACKS = root.PACKS || {};
root.PACKS['el-GR'] = PACK;
if (typeof module !== 'undefined') module.exports = PACK;
})();
