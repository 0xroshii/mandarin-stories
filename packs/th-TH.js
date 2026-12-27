// Graded Thai micro-stories. 5 levels x 3 stories (15 total).
// Line format: [speaker, thai, romanization (Paiboon-style tones), English, note].
// Tone marks: mid = unmarked, low = à, falling = â, high = á, rising = ǎ.
// Voices: y = th-TH-NiwatNeural (male), x = th-TH-PremwadeeNeural (female).
(function () {
const CAST = {
  N: { name: 'Roshi (narrating)', voice: 'y' },
  R: { name: 'Roshi', voice: 'y' },
  M: { name: 'May เมย์', voice: 'x' },
  W: { name: 'Server พนักงาน', voice: 'x' },
  B: { name: 'Shopkeeper พ่อค้า', voice: 'y' },
  D: { name: 'Driver คนขับ', voice: 'y' },
  K: { name: 'Customer ลูกค้า', voice: 'x' },
  G: { name: "P'Wan พี่วรรณ", voice: 'x' },
  L: { name: 'Teacher Mali ครูมะลิ', voice: 'x' }
};
const LEVELS = [
  { n: 1, name: 'First Words', focus: 'Greetings, ครับ/ค่ะ politeness, ordering drinks, numbers and prices' },
  { n: 2, name: 'Around Bangkok', focus: 'Taxis, rescue phrases, deliveries, locations, classifiers and pets' },
  { n: 3, name: 'Daily Rhythm', focus: 'Completed แล้ว, ongoing กำลัง, comparisons กว่า, Thai tones and routines' },
  { n: 4, name: 'City Hustle', focus: 'Shops and repairs, rainy traffic, cooking together, polite requests' },
  { n: 5, name: 'Natural Flow', focus: 'Connectors เพราะว่า…ก็เลย, ถึงแม้ว่า…แต่, ถ้า…ก็, beach plans and habits' }
];
const SCENES = {
  'th-1-sawasdee-may': 'cafe',
  'th-2-thai-iced-tea': 'cafe',
  'th-3-night-market-mango': 'street',
  'th-4-speak-slowly-taxi': 'street',
  'th-5-bangkok-delivery': 'delivery',
  'th-6-cute-cats-condo': 'apartment',
  'th-7-morning-gym': 'gym',
  'th-8-trading-and-coffee': 'desk',
  'th-9-teacher-mali-tones': 'desk',
  'th-10-bangkok-hardware': 'shenzhen',
  'th-11-rainy-evening-rush': 'delivery',
  'th-12-dinner-at-home': 'apartment',
  'th-13-beach-weekend': 'hawaii',
  'th-14-one-word-a-day': 'cafe',
  'th-15-roshi-bangkok-day': 'hawaii'
};
const w = (hz, py, en) => ({ hz, py, en });
const q = (q, a, ok) => ({ q, a, ok });
const RAW = [
/* ======================= LEVEL 1 ======================= */
{ id: 'th-1-sawasdee-may', level: 1, title: 'สวัสดี เมย์', en: 'Hello, May', focus: 'สวัสดี · ครับ/ค่ะ · ชื่อ · มาจาก · เรียนภาษาไทย',
  bonus: [w('เพื่อน', 'phûean', 'friend')],
  words: [w('สวัสดี', 'sà-wàt-dii', 'hello'), w('สบายดี', 'sà-baai-dii', 'well, fine'), w('ชื่อ', 'chûe', 'name / to be named'), w('ภาษาไทย', 'phaa-sǎa-thai', 'Thai language'), w('ยินดีที่ได้รู้จัก', 'yin-dii thîi dâi rúu-jàk', 'nice to meet you')],
  gist: [
    q('Where is May from?', ['Phuket', 'Chiang Mai', 'America'], 1),
    q('What does Roshi say about his Thai?', ['He speaks fluently', 'He stopped studying', 'He is still learning'], 2),
    q('How does May respond at the end?', ['She says see you tomorrow', 'She calls a taxi', 'She orders mango'], 0)
  ],
  lines: [
    ['R', 'สวัสดีครับ!', 'Sà-wàt-dii khráp!', 'Hello!', 'Men end polite sentences with ครับ (khráp).'],
    ['M', 'สวัสดีค่ะ สบายดีไหมคะ?', 'Sà-wàt-dii khâ. Sà-baai-dii mǎi khá?', 'Hello! How are you?', 'ไหม turns a statement into a yes/no question; คะ rises in questions.'],
    ['R', 'สบายดีครับ ขอบคุณ แล้วคุณล่ะครับ?', 'Sà-baai-dii khráp, khàwp-khun. Láew khun lâ khráp?', 'I’m good, thanks. And you?', 'แล้วคุณล่ะ = and what about you?'],
    ['M', 'สบายดีค่ะ คุณชื่ออะไรคะ?', 'Sà-baai-dii khâ. Khun chûe à-rai khá?', 'I’m fine. What is your name?', 'ชื่ออะไร = called what? Question words stay in place.'],
    ['R', 'ผมชื่อ Roshi ครับ', 'Phǒm chûe Roshi khráp.', 'My name is Roshi.', 'ผม (phǒm) is the polite “I” for male speakers.'],
    ['M', 'ฉันชื่อเมย์ค่ะ ฉันมาจากเชียงใหม่', 'Chǎn chûe Mee khâ. Chǎn maa jàak Chiang Mài.', 'I’m May. I’m from Chiang Mai.', 'มาจาก = come from.'],
    ['M', 'คุณมาจากประเทศอะไรคะ?', 'Khun maa jàak prà-thêet à-rai khá?', 'Which country are you from?', 'ประเทศ = country.'],
    ['R', 'ผมมาจากอเมริกาครับ', 'Phǒm maa jàak À-mee-rí-gaa khráp.', 'I’m from America.', 'No verb “to be” needed before มาจาก.'],
    ['M', 'คุณเรียนภาษาไทยอยู่เหรอคะ?', 'Khun rian phaa-sǎa-thai yùu rǒe khá?', 'Are you learning Thai?', 'อยู่ at the end marks an ongoing action.'],
    ['R', 'ครับ แต่ยังพูดไม่ค่อยเก่ง', 'Khráp, tàe yang phûut mâi khâwy gèng.', 'Yes, though I don’t speak very well yet.', 'ไม่ค่อย + adj = not very / not quite.'],
    ['M', 'ไม่เป็นไรค่ะ เราเป็นเพื่อนกัน ยินดีที่ได้รู้จัก เจอกันพรุ่งนี้นะคะ!', 'Mâi pen rai khâ! Rao pen phûean gan. Yin-dii thîi dâi rúu-jàk, joe gan phrûng-níi ná khá!', 'No worries! We’re friends. Nice to meet you, see you tomorrow!', 'ไม่เป็นไร = no worries / it’s fine. เจอกันพรุ่งนี้ = see you tomorrow.']
  ]},
{ id: 'th-2-thai-iced-tea', level: 1, title: 'ชาเย็นสองแก้ว', en: 'Two Thai Iced Teas', focus: 'ขอ / เอา · แก้ว (glass classifier) · ไม่หวานมาก · เท่าไหร่',
  bonus: [w('น้ำแข็ง', 'nám-khǎeng', 'ice')],
  words: [w('ชาเย็น', 'chaa-yen', 'Thai iced tea'), w('กาแฟ', 'gaa-fae', 'coffee'), w('แก้ว', 'gâew', 'glass / cup (classifier)'), w('หวาน', 'wǎan', 'sweet'), w('เท่าไหร่', 'thâo-rài', 'how much')],
  gist: [
    q('How many Thai iced teas do they order?', ['One', 'Two', 'Three'], 1),
    q('How does May want her drink?', ['Not too sweet', 'Extra hot', 'With no ice'], 0),
    q('What is the total price?', ['90 baht', '120 baht', '150 baht'], 1)
  ],
  lines: [
    ['W', 'สวัสดีค่ะ รับอะไรดีคะ?', 'Sà-wàt-dii khâ, ráp à-rai dii khá?', 'Hello, what would you like to order?', 'รับอะไรดีคะ is the standard Thai café greeting.'],
    ['R', 'ขอชาเย็นหนึ่งแก้วครับ', 'Khǎw chaa-yen nèung gâew khráp.', 'One Thai iced tea, please.', 'ขอ + item + number + classifier (แก้ว = glass).'],
    ['M', 'เอาชาเย็นอีกหนึ่งแก้วค่ะ แต่ไม่หวานมากนะคะ', 'Ao chaa-yen ìik nèung gâew khâ, tàe mâi wǎan mâak ná khá.', 'One more Thai iced tea, please, not too sweet.', 'อีกหนึ่งแก้ว = one more glass. ไม่หวานมาก = not very sweet.'],
    ['W', 'ได้ค่ะ ชาเย็นสองแก้ว หวานน้อยหนึ่งแก้ว', 'Dâi khâ, chaa-yen sǎwng gâew, wǎan náwy nèung gâew.', 'Sure, two Thai iced teas, one less sweet.', 'หวานน้อย (less sweet) is a must-know Bangkok phrase.'],
    ['R', 'แล้วก็ขอน้ำเปล่าหนึ่งขวดครับ', 'Láew gâw khǎw nám-plào nèung khùat khráp.', 'And a bottle of plain water, please.', 'ขวด (khùat) is the classifier for bottles.'],
    ['W', 'รับขนมด้วยไหมคะ วันนี้มีเค้กมะพร้าว', 'Ráp khà-nǒm dûay mǎi khá? Wan-níi mii khéek má-phráo.', 'Would you like dessert too? Today we have coconut cake.', 'ด้วย = also / as well.'],
    ['M', 'เอาเค้กมะพร้าวหนึ่งชิ้นค่ะ', 'Ao khéek má-phráo nèung chín khâ.', 'I’ll take one slice of coconut cake.', 'ชิ้น (chín) is the classifier for slices or pieces.'],
    ['R', 'ทั้งหมดเท่าไหร่ครับ?', 'Tháng-mòt thâo-rài khráp?', 'How much is everything in total?', 'ทั้งหมด = all / in total.'],
    ['W', 'หนึ่งร้อยยี่สิบบาทค่ะ', 'Nèung-ráwy yîi-sìp bàat khâ.', 'One hundred and twenty baht.', 'ยี่สิบ = twenty (ยี่ replaces สอง in 20).'],
    ['R', 'นี่ครับ หนึ่งร้อยยี่สิบบาท', 'Nîi khráp, nèung-ráwy yîi-sìp bàat.', 'Here you go, 120 baht.', 'นี่ครับ = here you are.'],
    ['W', 'ขอบคุณค่ะ รอสักครู่นะคะ', 'Khàwp-khun khâ, raw sàk-khrûu ná khá.', 'Thank you, please wait just a moment.', 'รอสักครู่ = wait a moment.']
  ]},
{ id: 'th-3-night-market-mango', level: 1, title: 'มะม่วงเท่าไหร่ครับ', en: 'How Much Are the Mangoes?', focus: 'เท่าไหร่ · กิโล · ลดได้ไหม · ชิม · อร่อย',
  bonus: [w('ข้าวเหนียว', 'khâo-nǐaw', 'sticky rice')],
  words: [w('ตลาดกลางคืน', 'tà-làat glaang-kheun', 'night market'), w('มะม่วง', 'má-mûang', 'mango'), w('กิโล', 'gì-loo', 'kilogram'), w('ลด', 'lót', 'to lower / discount'), w('อร่อย', 'à-ràwy', 'delicious')],
  gist: [
    q('How many kilos of mangoes does Roshi buy?', ['One kilo', 'Two kilos', 'Three kilos'], 1),
    q('What discount price does the shopkeeper offer?', ['160 baht', '150 baht', '140 baht'], 2),
    q('What else does Roshi buy?', ['Coconut water', 'Mango sticky rice', 'Bananas'], 1)
  ],
  lines: [
    ['N', 'ตอนเย็นผมไปเดินตลาดกลางคืน', 'Tawn yen phǒm pai doen tà-làat glaang-kheun.', 'In the evening I go walk around the night market.', 'ตอนเย็น = in the evening. เดิน = walk / stroll.'],
    ['R', 'สวัสดีครับ มะม่วงกิโลละเท่าไหร่ครับ?', 'Sà-wàt-dii khráp, má-mûang gì-loo lá thâo-rài khráp?', 'Hello, how much per kilo are the mangoes?', 'กิโลละ = per kilogram.'],
    ['B', 'กิโลละแปดสิบบาทครับ หวานมากเลย', 'Gì-loo lá pàet-sìp bàat khráp, wǎan mâak loei.', 'Eighty baht a kilo, super sweet!', 'เลย adds friendly emphasis (“really / totally”).'],
    ['R', 'ผมขอชิมได้ไหมครับ?', 'Phǒm khǎw chim dâi mǎi khráp?', 'May I try a taste?', 'ขอ + verb + ได้ไหม = may I…?'],
    ['B', 'ได้เลยครับ ลองชิมดู', 'Dâi loei khráp, lawng chim duu.', 'Of course, go ahead and taste it.', 'ลอง…ดู = try doing something and see.'],
    ['R', 'โห อร่อยมาก! ผมเอาสองกิโลครับ', 'Hǒo, à-ràwy mâak! Phǒm ao sǎwng gì-loo khráp.', 'Whoa, delicious! I’ll take two kilos.', 'เอา + quantity = I’ll take…'],
    ['R', 'สองกิโลลดได้ไหมครับ?', 'Sǎwng gì-loo lót dâi mǎi khráp?', 'Could you discount two kilos?', 'ลดได้ไหม = can you lower the price?'],
    ['B', 'เอาไปร้อยสี่สิบบาทแล้วกันครับ', 'Ao pai ráwy sìi-sìp bàat láew-gan khráp.', 'Let’s make it 140 baht then.', 'แล้วกัน = alright then / let’s settle on that.'],
    ['R', 'ขอบคุณครับ มีข้าวเหนียวมะม่วงด้วยไหมครับ?', 'Khàwp-khun khráp. Mii khâo-nǐaw má-mûang dûay mǎi khráp?', 'Thanks! Do you have mango sticky rice too?', 'มี…ไหม = do you have…?'],
    ['B', 'มีครับ กล่องละหกสิบบาท', 'Mii khráp, glàwng lá hòk-sìp bàat.', 'Yes, sixty baht a box.', 'กล่อง (glàwng) = box.'],
    ['R', 'เอาหนึ่งกล่องครับ รวมทั้งหมดสองร้อยบาทพอดี', 'Ao nèung glàwng khráp, ruam tháng-mòt sǎwng-ráwy bàat phaw-dii.', 'I’ll take one box—that’s two hundred baht exact.', 'พอดี = exact / just right.']
  ]},
/* ======================= LEVEL 2 ======================= */
{ id: 'th-4-speak-slowly-taxi', level: 2, title: 'พูดช้าๆ หน่อยครับ', en: 'Slower, Please', focus: 'Rescue phrases · พูดช้าๆ · อีกที · แปลว่าอะไร · Directions',
  bonus: [w('ซอย', 'sawy', 'side street / alley')],
  words: [w('ช้าๆ', 'cháa-cháa', 'slowly'), w('อีกที', 'ìik-thii', 'one more time'), w('แปลว่า', 'plae-wâa', 'to mean'), w('ตรงไป', 'trong-pai', 'go straight'), w('เลี้ยวซ้าย', 'líaw-sáai', 'turn left')],
  gist: [
    q('Where is Roshi going?', ['The airport', 'Asok station', 'A hospital'], 1),
    q('Which way does the driver need to turn?', ['Left into Soi 21', 'Right into Soi 10', 'Straight past the bridge'], 0),
    q('What does ถึงแล้ว mean?', ['Traffic is bad', 'Turn around', 'We have arrived'], 2)
  ],
  lines: [
    ['D', 'ไปไหนครับ?', 'Pai nǎi khráp?', 'Where are we headed?', 'ไปไหน = going where? Standard taxi opening.'],
    ['R', 'ไปสถานีอโศกครับ', 'Pai sà-thǎa-nii À-sòok khráp.', 'To Asok station, please.', 'สถานี = station.'],
    ['D', 'เข้าซอยยี่สิบเอ็ดหรือจอดหน้าถนนใหญ่ครับ?', 'Khâo sawy yîi-sìp-èt rǔe jàwt nâa thà-nǒn-yài khráp?', 'Turn into Soi 21 or stop on the main road?', 'หรือ (rǔe) = or (in questions). ยี่สิบเอ็ด = 21.'],
    ['R', 'ขอโทษครับ ภาษาไทยผมยังไม่เก่ง', 'Khǎw-thôot khráp, phaa-sǎa-thai phǒm yang mâi gèng.', 'Sorry, my Thai isn’t strong yet.', 'ขอโทษ = sorry / excuse me.'],
    ['R', 'ช่วยพูดช้าๆ หน่อยได้ไหมครับ?', 'Chûay phûut cháa-cháa nàwy dâi mǎi khráp?', 'Could you please speak a little slower?', 'Rescue phrase #1: ช่วย…หน่อย = please help do…'],
    ['D', 'ได้ครับ เข้าซอย หรือจอดถนนใหญ่?', 'Dâi khráp. Khâo sawy, rǔe jàwt thà-nǒn-yài?', 'Sure! Enter the soi, or stop on the main road?', 'The driver slows down right away.'],
    ['R', 'ตรงไปก่อน แล้วเลี้ยวซ้ายเข้าซอยยี่สิบเอ็ดครับ', 'Trong-pai gàwn, láew líaw-sáai khâo sawy yîi-sìp-èt khráp.', 'Go straight first, then turn left into Soi 21.', 'ก่อน = first; แล้ว = then.'],
    ['D', 'โอเคครับ อีกห้านาทีถึง', 'Oo-khee khráp, ìik hâa naa-thii thěung.', 'Okay, five more minutes until we arrive.', 'อีก + time = in another…'],
    ['D', 'ถึงแล้วครับ!', 'Thěung láew khráp!', 'We’re here!', 'ถึงแล้ว = arrived already.'],
    ['R', 'คำว่า “ถึงแล้ว” แปลว่าอะไรครับ?', 'Kham wâa “thěung láew” plae-wâa à-rai khráp?', 'What does “theung laew” mean?', 'Rescue phrase #2: คำว่า X แปลว่าอะไร = what does X mean?'],
    ['D', 'แปลว่าเรามาถึงที่หมายแล้วครับ ขอบคุณมาก!', 'Plae-wâa rao maa thěung thîi-mǎai láew khráp. Khàwp-khun mâak!', 'It means we’ve reached the destination! Thanks a lot!', 'พูดอีกที = say it again; แปลว่า = means.']
  ]},
{ id: 'th-5-bangkok-delivery', level: 2, title: 'ออเดอร์แรกในกรุงเทพฯ', en: 'First Delivery in Bangkok', focus: 'อยู่ตรงไหน · ข้างหน้า/ข้างหลัง · เลขที่ · พักหน่อย',
  bonus: [w('ตึก', 'tèuk', 'building')],
  words: [w('ส่งอาหาร', 'sòng aa-hǎan', 'to deliver food'), w('ข้างหน้า', 'khâang-nâa', 'in front of'), w('ข้างหลัง', 'khâang-lǎng', 'behind'), w('ร้อน', 'ráwn', 'hot'), w('พัก', 'phák', 'to rest')],
  gist: [
    q('Where is Roshi waiting when he calls?', ['At the train station', 'In front of the convenience store', 'At a gym'], 1),
    q('Which building number does the customer live in?', ['Building 6', 'Building 2', 'Building 9'], 2),
    q('What does the customer hand Roshi?', ['A bottle of cold water', 'An umbrella', 'Extra food'], 0)
  ],
  lines: [
    ['N', 'บ่ายสามโมง ผมกำลังส่งอาหารในกรุงเทพฯ', 'Bàai sǎam moong, phǒm gam-lang sòng aa-hǎan nai Grung-thêep.', 'At three in the afternoon, I’m delivering food in Bangkok.', 'กำลัง + verb = right in the middle of doing.'],
    ['N', 'วันนี้อากาศร้อนนิดหน่อย', 'Wan-níi aa-gàat ráwn nít-nàwy.', 'Today the weather is a bit hot.', 'นิดหน่อย = a little bit.'],
    ['R', 'ฮัลโหล สวัสดีครับ อาหารมาถึงแล้วครับ', 'Han-lǒo, sà-wàt-dii khráp, aa-hǎan maa thěung láew khráp.', 'Hello, your food has arrived.', 'ฮัลโหล is how Thais answer or start phone calls.'],
    ['K', 'สวัสดีค่ะ ตอนนี้คุณอยู่ตรงไหนคะ?', 'Sà-wàt-dii khâ. Tawn-níi khun yùu trong-nǎi khá?', 'Hi! Where are you right now?', 'อยู่ตรงไหน = where exactly are you?'],
    ['R', 'ผมอยู่ข้างหน้าร้านสะดวกซื้อครับ', 'Phǒm yùu khâang-nâa ráan sà-dùak-séu khráp.', 'I’m in front of the convenience store.', 'ข้างหน้า = in front of.'],
    ['K', 'ตึกของฉันอยู่ข้างหลังร้านค่ะ ตึกเลขที่เก้า', 'Tèuk khǎwng chǎn yùu khâang-lǎng ráan khâ, tèuk lêek-thîi gâo.', 'My building is behind the shop, building number nine.', 'ข้างหลัง = behind. เลขที่ = number (address).'],
    ['R', 'เลขที่เก้านะครับ ไม่ใช่หก', 'Lêek-thîi gâo ná khráp, mâi châi hòk.', 'Number nine, right—not six.', 'ไม่ใช่ = is not (for nouns/numbers).'],
    ['K', 'ใช่ค่ะ เลขที่เก้า ฉันลงมารอข้างล่างแล้ว', 'Châi khâ, lêek-thîi gâo. Chǎn long maa raw khâang-lâang láew.', 'Yes, number nine. I’ve come downstairs to wait.', 'ข้างล่าง = downstairs.'],
    ['R', 'สวัสดีครับ นี่อาหารของคุณครับ', 'Sà-wàt-dii khráp, nîi aa-hǎan khǎwng khun khráp.', 'Hi, here is your food.', 'ของ = belonging to (of).'],
    ['K', 'ขอบคุณมากค่ะ วันนี้ร้อนมาก เอาน้ำเย็นไปดื่มนะคะ', 'Khàwp-khun mâak khâ. Wan-níi ráwn mâak, ao nám-yen pai dèum ná khá.', 'Thank you so much! It’s so hot today—take this cold water to drink.', 'น้ำเย็น = cold water.'],
    ['R', 'ขอบคุณมากครับ พักสักแป๊บแล้วจะไปส่งต่อครับ', 'Khàwp-khun mâak khráp, phák sàk-páep láew jà pai sòng tàw khráp.', 'Thanks a lot! I’ll rest a sec and keep delivering.', 'จะ = will / going to.']
  ]},
{ id: 'th-6-cute-cats-condo', level: 2, title: 'แมวตัวนี้น่ารักมาก', en: 'This Cat Is So Cute', focus: 'ตัว (animal classifier) · นี้/นั้น · กี่ตัว · ชอบ',
  bonus: [w('สุนัข', 'sù-nák', 'dog (polite)')],
  words: [w('แมว', 'maew', 'cat'), w('หมา', 'mǎa', 'dog (everyday)'), w('ตัว', 'tua', 'animal / clothing classifier'), w('น่ารัก', 'nâa-rák', 'cute'), w('ชอบ', 'châwp', 'to like')],
  gist: [
    q('How many cats does May have?', ['Two', 'Three', 'Six'], 1),
    q('What is the white cat’s name?', ['Mochi', 'Som', 'Khao'], 0),
    q('Which animals does Roshi say he likes?', ['Both cats and dogs', 'Only cats', 'Only dogs'], 0)
  ],
  lines: [
    ['N', 'วันนี้ผมมาเที่ยวคอนโดของเมย์', 'Wan-níi phǒm maa thîaw khawn-doo khǎwng Mee.', 'Today I’m visiting May’s condo.', 'มาเที่ยว = come visit / hang out.'],
    ['M', 'เข้ามาเลยค่ะ ดูสิ แมวตัวนี้ชื่อโมจิ', 'Khâo maa loei khâ. Duu sì, maew tua níi chûe Moo-jì.', 'Come on in! Look, this cat is called Mochi.', 'ตัวนี้ = this one (animals). สิ = friendly urge (“look!”).'],
    ['R', 'แมวตัวนี้น่ารักมากเลยครับ!', 'Maew tua níi nâa-rák mâak loei khráp!', 'This cat is super cute!', 'น่ารัก = cute (literally “worthy of love”).'],
    ['M', 'ส่วนตัวนั้นสีส้ม ชื่อส้มโอค่ะ', 'Sùan tua nán sǐi sôm, chûe Sôm-oo khâ.', 'As for that orange one, its name is Som-o.', 'ตัวนั้น = that one. สีส้ม = orange color.'],
    ['R', 'เมย์มีแมวกี่ตัวครับ?', 'Mee mii maew gìi tua khráp?', 'How many cats do you have, May?', 'กี่ + classifier = how many?'],
    ['M', 'มีสามตัวค่ะ อีกตัวกำลังนอนอยู่ในห้อง', 'Mii sǎam tua khâ. Ìik tua gam-lang nawn yùu nai hâwng.', 'Three! One more is sleeping in the bedroom.', 'กำลังนอนอยู่ = sleeping right now.'],
    ['R', 'สามตัวเลยเหรอครับ เยอะจัง!', 'Sǎam tua loei rǒe khráp? Yóe jang!', 'Three whole cats? That’s a lot!', 'จัง = so / really (casual exclamation).'],
    ['M', 'Roshi ชอบแมวไหมคะ?', 'Roshi châwp maew mǎi khá?', 'Do you like cats, Roshi?', 'ชอบ + noun = like something.'],
    ['R', 'ชอบมากครับ ผมชอบทั้งแมวและหมา', 'Châwp mâak khráp. Phǒm châwp tháng maew láe mǎa.', 'I love them! I like both cats and dogs.', 'ทั้ง A และ B = both A and B.'],
    ['M', 'โมจิชอบให้เกาหัวด้วยนะ ลองจับดูสิคะ', 'Moo-jì châwp hâi gao hǔa dûay ná. Lawng jàp duu sì khá.', 'Mochi likes head scratches too—try petting him!', 'ลอง…ดู = try it out.'],
    ['R', 'ขนนุ่มมากเลยครับ ผมอยากเลี้ยงแมวบ้างแล้ว', 'Khǒn nûm mâak loei khráp. Phǒm yàak líang maew bâang láew.', 'His fur is so soft! Now I want to adopt a cat too.', 'อยาก + verb = want to.']
  ]},
/* ======================= LEVEL 3 ======================= */
{ id: 'th-7-morning-gym', level: 3, title: 'ไม่ดื่มน้ำอัดลมแล้ว', en: 'No More Soda', focus: 'แล้ว (completed & not anymore) · กว่า (comparative) · ออกกำลังกาย',
  bonus: [w('ไข่ต้ม', 'khài-tôm', 'boiled egg')],
  words: [w('ฟิตเนส', 'fít-nêet', 'gym'), w('ตื่นนอน', 'tèun-nawn', 'to wake up'), w('ออกกำลังกาย', 'àwk-gam-lang-gaai', 'to exercise'), w('แข็งแรง', 'khǎeng-raeng', 'strong, healthy'), w('กว่า', 'gwàa', 'more than (-er)')],
  gist: [
    q('What time did Roshi wake up?', ['Seven o’clock', 'Six o’clock', 'Eight o’clock'], 1),
    q('What has P’Wan stopped drinking?', ['Coffee', 'Water', 'Soda'], 2),
    q('How often does P’Wan work out now?', ['Four days a week', 'Once a month', 'Only on Sundays'], 0)
  ],
  lines: [
    ['N', 'เช้านี้ผมตื่นนอนตั้งแต่หกโมงเช้า', 'Cháo níi phǒm tèun-nawn tâng-tàe hòk moong cháo.', 'This morning I woke up at six a.m.', 'ตั้งแต่ = since / as early as.'],
    ['N', 'ผมกินไข่ต้มสองฟอง แล้วก็มาฟิตเนส', 'Phǒm gin khài-tôm sǎwng fawng, láew gâw maa fít-nêet.', 'I ate two boiled eggs, then came to the gym.', 'ฟอง (fawng) is the classifier for eggs.'],
    ['G', 'อ้าว Roshi มาแต่เช้าเลยนะ!', 'Âao Roshi, maa tàe cháo loei ná!', 'Oh Roshi, you’re here super early!', 'อ้าว = Oh! (friendly surprise).'],
    ['R', 'สวัสดีครับพี่วรรณ วันนี้ดื่มน้ำอัดลมไหมครับ?', 'Sà-wàt-dii khráp Phîi Wan. Wan-níi dèum nám-àt-lom mǎi khráp?', 'Morning P’Wan! Drinking soda today?', 'พี่ (phîi) shows warm respect for an older friend.'],
    ['G', 'ไม่ดื่มแล้วจ้ะ ตอนนี้พี่เลิกน้ำอัดลมแล้ว', 'Mâi dèum láew jâ. Tawn-níi phîi lôek nám-àt-lom láew.', 'Not anymore! I’ve quit soda now.', 'ไม่…แล้ว = not anymore (status change).'],
    ['R', 'จริงเหรอครับ พี่ดูแข็งแรงกว่าเดิมมากเลย', 'Jing rǒe khráp? Phîi duu khǎeng-raeng gwàa doem mâak loei.', 'Really? You look much stronger than before!', 'adj + กว่าเดิม = more [adj] than before.'],
    ['G', 'ขอบคุณนะ ตอนนี้พี่มาออกกำลังกายสัปดาห์ละสี่วัน', 'Khàwp-khun ná. Tawn-níi phîi maa àwk-gam-lang-gaai sàp-daa lá sìi wan.', 'Thanks! Now I work out four days a week.', 'สัปดาห์ละ = per week.'],
    ['R', 'เก่งมากครับ ผมก็พยายามวิ่งทุกเช้า', 'Gèng mâak khráp. Phǒm gâw phá-yaa-yaam wîng thúk cháo.', 'Impressive! I’m trying to run every morning too.', 'พยายาม = try / make an effort.'],
    ['G', 'เมื่อก่อนพี่เหนื่อยง่าย แต่ตอนนี้นอนหลับสบายกว่าเดิม', 'Mûea-gàwn phîi nùeay ngâai, tàe tawn-níi nawn-làp sà-baai gwàa doem.', 'Before I got tired easily, but now I sleep better than before.', 'เมื่อก่อน = previously / in the past.'],
    ['R', 'ดีจังเลยครับ เสร็จแล้วเราไปดื่มน้ำมะพร้าวกันไหมครับ?', 'Dii jang loei khráp. Sèt láew rao pai dèum nám má-phráo gan mǎi khráp?', 'That’s awesome! Want to grab coconut water after?', 'เสร็จแล้ว = once finished. กันไหม = shall we…?'],
    ['G', 'ไปสิ น้ำมะพร้าวสดชื่นกว่าน้ำอัดลมเยอะเลย!', 'Pai sì! Nám má-phráo sòt-chêun gwàa nám-àt-lom yóe loei!', 'Let’s go! Coconut water is way more refreshing than soda!', 'สดชื่น = refreshing.']
  ]},
{ id: 'th-8-trading-and-coffee', level: 3, title: 'กาแฟกับกราฟตอนเช้า', en: 'Morning Coffee and Charts', focus: 'เคย (ever / used to) · ยังไม่ (not yet) · ขึ้น (increasingly)',
  bonus: [w('กราฟ', 'gráap', 'chart')],
  words: [w('เคย', 'khoei', 'ever / have experienced'), w('ตลาด', 'tà-làat', 'market'), w('ใจเย็น', 'jai-yen', 'calm, patient'), w('เก่งขึ้น', 'gèng khêun', 'getting better'), w('พักผ่อน', 'phák-phàwn', 'to relax, rest')],
  gist: [
    q('What is Roshi looking at on his desk?', ['A movie', 'Market charts', 'Flight prices'], 1),
    q('What mistake did Roshi make in the past?', ['He forgot his password', 'He slept through noon', 'He rushed and didn’t wait'], 2),
    q('What do they plan to do at noon?', ['Go eat lunch together', 'Go to the gym', 'Take a train'], 0)
  ],
  lines: [
    ['N', 'เก้าโมงครึ่ง ผมนั่งอยู่ที่โต๊ะทำงาน', 'Gâo moong khrêung, phǒm nâng yùu thîi tó tham-ngaan.', 'At nine-thirty I’m sitting at my desk.', 'ครึ่ง = half past. โต๊ะทำงาน = work desk.'],
    ['N', 'ผมชงกาแฟดำหนึ่งแก้ว แล้วเปิดดูกราฟ', 'Phǒm chong gaa-fae dam nèung gâew, láew pòet duu gráap.', 'I brew a cup of black coffee and open the charts.', 'ชง = brew (coffee/tea). เปิดดู = open and check.'],
    ['M', 'Roshi ทำอะไรอยู่คะ ยุ่งไหม?', 'Roshi tham à-rai yùu khá? Yûng mǎi?', 'What are you doing, Roshi? Busy?', 'ทำอะไรอยู่ = what are you doing right now?'],
    ['R', 'กำลังดูตลาดครับ แต่ยังไม่ยุ่งมาก', 'Gam-lang duu tà-làat khráp, tàe yang mâi yûng mâak.', 'Watching the market, not too busy yet.', 'ยังไม่ = not yet.'],
    ['M', 'วันนี้ตลาดเป็นยังไงบ้างคะ?', 'Wan-níi tà-làat pen yang-ngai bâang khá?', 'How is the market today?', 'เป็นยังไงบ้าง = how is it going?'],
    ['R', 'วิ่งขึ้นลงเร็วมากครับ ต้องใจเย็นๆ', 'Wîng khêun long reo mâak khráp, tâwng jai-yen-yen.', 'Moving up and down fast—got to stay calm.', 'ใจเย็นๆ (cool heart) = stay calm and patient.'],
    ['M', 'เมื่อก่อน Roshi เคยรีบซื้อใช่ไหมคะ?', 'Mûea-gàwn Roshi khoei rîip séu châi mǎi khá?', 'In the past you used to buy in a rush, right?', 'เคย + verb = have ever / used to.'],
    ['R', 'ใช่ครับ เคยพลาดบ่อย แต่ตอนนี้รอเก่งขึ้นแล้ว', 'Châi khráp, khoei phlâat bàwy, tàe tawn-níi raw gèng khêun láew.', 'Yeah, I used to slip up a lot, but now I’m better at waiting.', 'adj + ขึ้น = becoming more [adj].'],
    ['M', 'ดีแล้วค่ะ อย่าลืมพักผ่อนสายตาด้วยนะ', 'Dii láew khâ. Yàa leum phák-phàwn sǎai-taa dûay ná.', 'Good! Don’t forget to rest your eyes too.', 'อย่าลืม = don’t forget.'],
    ['R', 'เที่ยงนี้ผมปิดคอมแล้ว เราไปกินข้าวกลางวันกันไหมครับ?', 'Thîang níi phǒm pìt khawm láew. Rao pai gin khâo glaang-wan gan mǎi khráp?', 'At noon I’ll close my laptop. Shall we grab lunch?', 'ข้าวกลางวัน = lunch.'],
    ['M', 'ดีเลยค่ะ ฉันรู้จักร้านก๋วยเตี๋ยวอร่อยใกล้ๆ นี้', 'Dii loei khâ! Chǎn rúu-jàk ráan gǔay-tǐaw à-ràwy glâi-glâi níi.', 'Sounds great! I know a tasty noodle shop nearby.', 'ใกล้ๆ นี้ = right nearby.']
  ]},
{ id: 'th-9-teacher-mali-tones', level: 3, title: 'ห้าเสียงในภาษาไทย', en: 'Five Thai Tones', focus: 'Tones in minimal pairs · ใกล้ vs ไกล · มา/ม้า/หมา · เข้าใจ',
  bonus: [w('วรรณยุกต์', 'wan-ná-yúk', 'tone mark')],
  words: [w('เสียง', 'sǐang', 'sound, tone'), w('ใกล้', 'glâi', 'near'), w('ไกล', 'glai', 'far'), w('ฟัง', 'fang', 'to listen'), w('เข้าใจ', 'khâo-jai', 'to understand')],
  gist: [
    q('How many tones does Thai have?', ['Four', 'Five', 'Six'], 1),
    q('Which pair does Teacher Mali practice first?', ['Near and far', 'Hot and cold', 'Big and small'], 0),
    q('What homework does Teacher Mali give Roshi?', ['Listen to five minutes of Thai daily', 'Write 50 pages', 'Memorize a song'], 0)
  ],
  lines: [
    ['L', 'สวัสดีค่ะ Roshi พร้อมเรียนหรือยังคะ?', 'Sà-wàt-dii khâ Roshi, phráwm rian rǔe-yang khá?', 'Hello Roshi, ready to study yet?', 'หรือยัง = or not yet?'],
    ['R', 'พร้อมแล้วครับครูมะลิ วันนี้เรียนเรื่องอะไรครับ?', 'Phráwm láew khráp Khruu Má-lí. Wan-níi rian rûeang à-rai khráp?', 'Ready, Teacher Mali! What topic today?', 'เรื่อง = topic / matter.'],
    ['L', 'วันนี้ฝึกห้าเสียงในภาษาไทยค่ะ ลองฟังสองคำนี้นะ', 'Wan-níi fèuk hâa sǐang nai phaa-sǎa-thai khâ. Lawng fang sǎwng kham níi ná.', 'Today we practice the five Thai tones. Listen to these two words.', 'ฝึก = practice. คำ = word.'],
    ['L', '“ใกล้” เสียงโท แปลว่า near ส่วน “ไกล” เสียงสามัญ แปลว่า far', '“Glâi” sǐang thoo, plae-wâa near. Sùan “glai” sǐang sǎa-man, plae-wâa far.', '“Glâi” (falling tone) means near; “glai” (mid tone) means far.', 'ใกล้ (falling) vs ไกล (mid): one tone flips the meaning!'],
    ['R', 'ใกล้… ไกล… อ๋อ ฟังออกแล้วครับ!', 'Glâi… glai… ǎw, fang àwk láew khráp!', 'Near… far… Oh, I can hear the difference now!', 'ฟังออก = able to distinguish by ear.'],
    ['L', 'เก่งมาก! อีกชุดนะคะ: มา ม้า หมา', 'Gèng mâak! Ìik chút ná khá: maa, máa, mǎa.', 'Great! Another set: come, horse, dog.', 'มา (mid) = come, ม้า (high) = horse, หมา (rising) = dog.'],
    ['R', 'มา ม้า หมา… หมาเสียงขึ้นใช่ไหมครับ?', 'Maa, máa, mǎa… mǎa sǐang khêun châi mǎi khráp?', 'Come, horse, dog… “maa” (dog) rises, right?', 'เสียงขึ้น = rising pitch.'],
    ['L', 'ใช่ค่ะ เสียงจัตวา ออกเสียงชัดมากเลย', 'Châi khâ, sǐang jàt-tà-waa. Àwk-sǐang chát mâak loei.', 'Yes, rising tone! Your pronunciation is super clear.', 'ออกเสียง = pronounce. ชัด = clear.'],
    ['R', 'เมื่อก่อนผมสับสนมาก แต่ตอนนี้เริ่มเข้าใจแล้วครับ', 'Mûea-gàwn phǒm sàp-sǒn mâak, tàe tawn-níi rôem khâo-jai láew khráp.', 'Before I was so confused, but now I’m starting to get it.', 'เริ่ม = start / begin.'],
    ['L', 'การบ้านอาทิตย์นี้ แค่ฟังภาษาไทยวันละห้านาทีนะคะ', 'Gaan-bâan aa-thít níi, khâe fang phaa-sǎa-thai wan lá hâa naa-thii ná khá.', 'This week’s homework: just listen to Thai five minutes a day.', 'วันละ = per day. แค่ = just / only.'],
    ['R', 'ได้ครับครู ขอบคุณมากครับ!', 'Dâi khráp khruu, khàwp-khun mâak khráp!', 'You got it, teacher. Thank you so much!', 'ได้ครับ = sure / will do.']
  ]},
/* ======================= LEVEL 4 ======================= */
{ id: 'th-10-bangkok-hardware', level: 4, title: 'ร้านอะไหล่ในคลองถม', en: 'Hardware Shop Run', focus: 'ช่วย…ให้หน่อย · ใช้ได้ · เปลี่ยน · ประกัน · Result verbs',
  bonus: [w('สายชาร์จ', 'sǎai-cháat', 'charging cable')],
  words: [w('เสีย', 'sǐa', 'broken, out of order'), w('แบตเตอรี่', 'bàet-toe-rîi', 'battery'), w('ลอง', 'lawng', 'to test / try'), w('เปลี่ยน', 'plìan', 'to exchange / replace'), w('ประกัน', 'prà-gan', 'warranty')],
  gist: [
    q('What broke on Roshi’s gear?', ['His scooter helmet', 'A charging cable and battery', 'His laptop screen'], 1),
    q('What does the shopkeeper do before Roshi pays?', ['Orders them from abroad', 'Asks him to come back Monday', 'Tests the parts right there'], 2),
    q('How long is the warranty?', ['Three months', 'One week', 'Two years'], 0)
  ],
  lines: [
    ['N', 'บ่ายวันเสาร์ ผมไปร้านอุปกรณ์อิเล็กทรอนิกส์แถวคลองถม', 'Bàai wan-sǎo, phǒm pai ráan ùp-pà-gawn ì-lék-thraw-ník thǎew Khlawng-Thǒm.', 'Saturday afternoon I head to an electronics shop around Khlong Thom.', 'แถว = around / in the area of.'],
    ['R', 'สวัสดีครับ สายชาร์จผมเสีย มีแบบทนๆ ไหมครับ?', 'Sà-wàt-dii khráp, sǎai-cháat phǒm sǐa. Mii bàep thon-thon mǎi khráp?', 'Hi, my charging cable broke. Do you have a sturdy one?', 'เสีย = broken. แบบทนๆ = durable kind.'],
    ['B', 'มีครับ ตัวนี้สายถัก ใช้ได้นานเลย', 'Mii khráp, tua níi sǎai thàk, chái dâi naan loei.', 'Yes, this braided one lasts a long time.', 'ใช้ได้นาน = usable for a long time.'],
    ['R', 'แล้วมีแบตเตอรี่สำรองด้วยไหมครับ?', 'Láew mii bàet-toe-rîi sǎm-rawng dûay mǎi khráp?', 'And do you also have a spare battery?', 'สำรอง = backup / spare.'],
    ['B', 'มีครับ เดี๋ยวผมลองเช็กไฟให้ดูก่อนเลย', 'Mii khráp, dǐaw phǒm lawng chék fai hâi duu gàwn loei.', 'Sure, let me test the charge for you right now.', 'เดี๋ยว = in a second. ให้ = for (someone).'],
    ['R', 'ช่วยเช็กให้หน่อยนะครับ กลัวซื้อไปแล้วใช้ไม่ได้', 'Chûay chék hâi nàwy ná khráp, glua séu pai láew chái mâi dâi.', 'Please check it for me—I’m worried it won’t work after buying.', 'ใช้ไม่ได้ = cannot be used / doesn’t work.'],
    ['B', 'นี่ครับ ไฟเข้าเต็มร้อย ใช้ได้แน่นอน', 'Nîi khráp, fai khâo tem ráwy, chái dâi nâe-nawn.', 'Here, charges at full power—definitely works.', 'แน่นอน = definitely / for sure.'],
    ['R', 'ถ้ามีปัญหาภายในเดือนนี้ เอามาเปลี่ยนได้ไหมครับ?', 'Thâa mii pan-hǎa phaai-nai duean níi, ao maa plìan dâi mǎi khráp?', 'If there’s a problem this month, can I bring it to exchange?', 'ถ้า = if. ภายใน = within.'],
    ['B', 'ได้ครับ ร้านเรามีประกันสามเดือน เก็บใบเสร็จไว้นะครับ', 'Dâi khráp, ráan rao mii prà-gan sǎam duean. Gèp bai-sèt wái ná khráp.', 'Yes, our shop has a three-month warranty. Keep the receipt.', 'เก็บ…ไว้ = keep it saved.'],
    ['R', 'เยี่ยมเลยครับ สองอย่างนี้ทั้งหมดเท่าไหร่ครับ?', 'Yîam loei khráp. Sǎwng yàang níi tháng-mòt thâo-rài khráp?', 'Awesome! How much for both items?', 'อย่าง = kind / item.'],
    ['B', 'สี่ร้อยห้าสิบบาทครับ ขอบคุณที่อุดหนุนนะครับ', 'Sìi-ráwy hâa-sìp bàat khráp. Khàwp-khun thîi ùt-nǔn ná khráp.', 'Four hundred and fifty baht. Thanks for supporting our shop!', 'ขอบคุณที่อุดหนุน = polite shopkeeper thank-you.']
  ]},
{ id: 'th-11-rainy-evening-rush', level: 4, title: 'ฝนตกหนักตอนเย็น', en: 'Rainy Evening Rush', focus: 'ฝนตก · รถติด · ใกล้ถึงแล้ว · ทัน (in time) · เป็นห่วง',
  bonus: [w('เสื้อกันฝน', 'sûea-gan-fǒn', 'raincoat')],
  words: [w('ฝนตก', 'fǒn-tòk', 'to rain'), w('รถติด', 'rót-tìt', 'traffic jam'), w('สาย', 'sǎai', 'late'), w('ระวัง', 'rá-wang', 'to be careful'), w('ถึง', 'thěung', 'to arrive / reach')],
  gist: [
    q('Why is the delivery taking longer?', ['The restaurant closed', 'Heavy rain and traffic', 'Wrong address'], 1),
    q('How many minutes away is Roshi when he calls?', ['Thirty minutes', 'Two minutes', 'Ten minutes'], 2),
    q('How does the customer react?', ['She tells him not to rush and drive safely', 'She cancels the order', 'She asks him to come tomorrow'], 0)
  ],
  lines: [
    ['N', 'หกโมงเย็น ฝนตกหนักมากในกรุงเทพฯ', 'Hòk moong yen, fǒn-tòk nàk mâak nai Grung-thêep.', 'At six in the evening, it’s pouring hard in Bangkok.', 'ตกหนัก = falling heavily (rain).'],
    ['N', 'ผมใส่เสื้อกันฝนแล้วออกไปส่งอาหาร', 'Phǒm sài sûea-gan-fǒn láew àwk pai sòng aa-hǎan.', 'I put on my raincoat and head out to deliver.', 'ใส่ = wear / put on.'],
    ['K', 'ฮัลโหลคะ ออเดอร์กำลังมาหรือยังคะ?', 'Han-lǒo khá, aw-dôe gam-lang maa rǔe-yang khá?', 'Hello, is the order on its way yet?', 'กำลังมา = on the way right now.'],
    ['R', 'ขอโทษด้วยครับ ตอนนี้ฝนตกหนัก รถติดมากเลย', 'Khǎw-thôot dûay khráp, tawn-níi fǒn-tòk nàk, rót-tìt mâak loei.', 'So sorry—it’s pouring and traffic is super jammed.', 'รถติด (cars stuck) = traffic jam.'],
    ['R', 'อีกประมาณสิบนาทีน่าจะถึงครับ', 'Ìik prà-maan sìp naa-thii nâa jà thěung khráp.', 'I should arrive in about ten minutes.', 'ประมาณ = about. น่าจะ = probably / should.'],
    ['K', 'ไม่เป็นไรเลยค่ะ ไม่ต้องรีบนะ ถนนลื่นมาก', 'Mâi pen rai loei khâ. Mâi tâwng rîip ná, thà-nǒn lêun mâak.', 'No problem at all! Don’t rush, the road is really slippery.', 'ไม่ต้อง = don’t need to.'],
    ['R', 'ขอบคุณที่เข้าใจครับ ผมห่อถุงกันน้ำไว้เรียบร้อยแล้ว', 'Khàwp-khun thîi khâo-jai khráp. Phǒm hàw thǔng gan-nám wái rîap-ráwy láew.', 'Thanks for understanding! I wrapped it waterproof already.', 'เรียบร้อยแล้ว = all taken care of neatly.'],
    ['N', 'สิบนาทีต่อมา ผมก็มาถึงหน้าคอนโดทันเวลา', 'Sìp naa-thii tàw maa, phǒm gâw maa thěung nâa khawn-doo than wee-laa.', 'Ten minutes later, I reach the condo right on time.', 'ทันเวลา = in time.'],
    ['K', 'ขอบคุณมากเลยค่ะ เปียกหมดเลย ขับรถระวังด้วยนะคะ', 'Khàwp-khun mâak loei khâ, pìak mòt loei! Khàp rót rá-wang dûay ná khá.', 'Thank you so much, you’re soaked! Please drive carefully.', 'เปียกหมดเลย = completely soaked.'],
    ['R', 'ครับผม อาหารยังอุ่นอยู่เลย ทานให้อร่อยนะครับ!', 'Khráp phǒm, aa-hǎan yang ùn yùu loei. Thaan hâi à-ràwy ná khráp!', 'Will do! The food is still warm—enjoy your meal!', 'ทานให้อร่อย = enjoy your meal (polite).']
  ]},
{ id: 'th-12-dinner-at-home', level: 4, title: 'ทำกับข้าวกินกันเถอะ', en: 'Let’s Cook Dinner', focus: 'กันเถอะ (let’s) · ช่วย · เผ็ด · ชิมดู · เสร็จแล้ว',
  bonus: [w('ผัดกะเพรา', 'phàt gà-phrao', 'Thai basil stir-fry')],
  words: [w('ทำอาหาร', 'tham aa-hǎan', 'to cook'), w('เผ็ด', 'phèt', 'spicy'), w('ช่วย', 'chûay', 'to help'), w('หอม', 'hǎwm', 'fragrant'), w('เสร็จ', 'sèt', 'finished')],
  gist: [
    q('What dish are they cooking?', ['Green curry', 'Basil stir-fry (pad kra pao)', 'Pad Thai'], 1),
    q('How spicy does Roshi ask for it?', ['Not spicy at all', 'Extremely spicy', 'Mildly spicy'], 2),
    q('Who arrives with dessert?', ['P’Wan', 'Teacher Mali', 'The taxi driver'], 0)
  ],
  lines: [
    ['M', 'เย็นนี้เราทำกับข้าวกินกันเถอะค่ะ อยากกินอะไรดี?', 'Yen níi rao tham gàp-khâo gin gan thòe khâ! Yàak gin à-rai dii?', 'Let’s cook dinner tonight! What sounds good?', 'กันเถอะ = let’s (warm suggestion). กับข้าว = dishes eaten with rice.'],
    ['R', 'ทำผัดกะเพราไก่ไหมครับ ผมชอบมาก', 'Tham phàt gà-phrao gài mǎi khráp? Phǒm châwp mâak.', 'How about chicken basil stir-fry? I love it.', 'ไก่ = chicken.'],
    ['M', 'ได้เลยค่ะ เอาเผ็ดแค่ไหนดี?', 'Dâi loei khâ. Ao phèt khâe-nǎi dii?', 'Sure! How spicy should we make it?', 'แค่ไหน = how much / to what degree?'],
    ['R', 'เผ็ดนิดหน่อยพอครับ ใส่พริกสองเม็ดก็พอ', 'Phèt nít-nàwy phaw khráp, sài phrík sǎwng mét gâw phaw.', 'Just a little spicy—two chilies is enough.', 'ก็พอ = is enough.'],
    ['M', 'งั้น Roshi ช่วยล้างผักกับหั่นกระเทียมหน่อยนะคะ', 'Ngán Roshi chûay láang phàk gàp hàn grà-thiam nàwy ná khá.', 'Then could you wash the veggies and chop garlic?', 'งั้น = then / in that case.'],
    ['R', 'ได้เลยครับ หอมกลิ่นกะเพราแล้ว!', 'Dâi loei khráp. Hǎwm glìn gà-phrao láew!', 'On it! I can already smell the fragrant basil!', 'หอม = smells good / fragrant.'],
    ['G', 'สวัสดีจ้า! พี่ซื้อข้าวเหนียวทุเรียนมาฝากด้วยนะ', 'Sà-wàt-dii jâa! Phîi séu khâo-nǐaw thú-rian maa fàak dûay ná.', 'Hi everyone! I brought sticky rice with durian for you too.', 'ซื้อ…มาฝาก = bought and brought as a gift.'],
    ['R', 'ว้าว ขอบคุณครับพี่วรรณ กับข้าวใกล้เสร็จแล้วครับ', 'Wáao, khàwp-khun khráp Phîi Wan! Gàp-khâo glâi sèt láew khráp.', 'Whoa, thanks P’Wan! Dinner is almost ready.', 'ใกล้เสร็จแล้ว = almost done.'],
    ['M', 'ลองชิมดูสิคะ เค็มไปไหม?', 'Lawng chim duu sì khá, khem pai mǎi?', 'Taste it and see—is it too salty?', 'adj + ไป = too [adj].'],
    ['R', 'ไม่เค็มเลยครับ กำลังพอดี อร่อยมาก!', 'Mâi khem loei khráp, gam-lang phaw-dii, à-ràwy mâak!', 'Not too salty at all—just right, so delicious!', 'กำลังพอดี = right on the mark.'],
    ['G', 'เสร็จแล้วก็มากินพร้อมกันเลย หิวแล้ว!', 'Sèt láew gâw maa gin phráwm gan loei, hǐw láew!', 'Since it’s ready, let’s eat together—I’m hungry!', 'พร้อมกัน = together at the same time.']
  ]},
/* ======================= LEVEL 5 ======================= */
{ id: 'th-13-beach-weekend', level: 5, title: 'ไปทะเลสุดสัปดาห์นี้', en: 'Weekend at the Beach', focus: 'ถ้า…ก็ (if…then) · เพราะว่า…ก็เลย (because…so) · จอง',
  bonus: [w('อาหารทะเล', 'aa-hǎan thá-lee', 'seafood')],
  words: [w('ทะเล', 'thá-lee', 'sea, beach'), w('อากาศ', 'aa-gàat', 'weather'), w('ว่ายน้ำ', 'wâai-nám', 'to swim'), w('จอง', 'jawng', 'to book / reserve'), w('สุดสัปดาห์', 'sùt-sàp-daa', 'weekend')],
  gist: [
    q('Where are they planning to go this weekend?', ['Chiang Mai', 'Hua Hin', 'Singapore'], 1),
    q('Why do they want to leave early on Saturday?', ['Because the train leaves at 5 a.m.', 'To meet Teacher Mali', 'To avoid traffic'], 2),
    q('What does Roshi want to do at the beach?', ['Swim and eat seafood', 'Work all day', 'Buy a scooter'], 0)
  ],
  lines: [
    ['M', 'สุดสัปดาห์นี้เรามีแผนไปไหนไหมคะ?', 'Sùt-sàp-daa níi rao mii phǎen pai nǎi mǎi khá?', 'Do we have plans to go anywhere this weekend?', 'มีแผน = have a plan.'],
    ['R', 'ถ้าอากาศดี ผมอยากขับรถไปหัวหินครับ', 'Thâa aa-gàat dii, phǒm yàak khàp rót pai Hǔa-hǐn khráp.', 'If the weather is nice, I want to drive to Hua Hin.', 'ถ้า A, B = if A, then B.'],
    ['M', 'ดีมากเลย! เพราะว่าทำงานหนักทั้งอาทิตย์ ก็เลยอยากไปทะเล', 'Dii mâak loei! Phráw-wâa tham-ngaan nàk tháng aa-thít, gâw-loei yàak pai thá-lee.', 'Awesome! Because I worked hard all week, I really want the beach.', 'เพราะว่า…ก็เลย… = because…, so…'],
    ['R', 'ผมดูพยากรณ์อากาศแล้ว เสาร์อาทิตย์แดดดีทั้งสองวัน', 'Phǒm duu phá-yaa-gawn aa-gàat láew, Sǎo Aa-thít dàet dii tháng sǎwng wan.', 'I checked the forecast—sunny both Saturday and Sunday.', 'แดดดี = good sunshine.'],
    ['M', 'งั้นเราออกเช้าวันเสาร์ดีไหมคะ จะได้ไม่เจอรถติด', 'Ngán rao àwk cháo wan-sǎo dii mǎi khá? Jà dâi mâi joe rót-tìt.', 'Should we leave early Saturday so we avoid traffic?', 'จะได้ไม่… = so that we won’t…'],
    ['R', 'เห็นด้วยครับ ออกเจ็ดโมงเช้าก็ถึงก่อนเที่ยง', 'Hěn-dûay khráp, àwk jèt moong cháo gâw thěung gàwn thîang.', 'Agreed! Leave at seven and we’ll arrive before noon.', 'เห็นด้วย = agree.'],
    ['M', 'ถึงแล้ว Roshi อยากทำอะไรเป็นอย่างแรกคะ?', 'Thěung láew Roshi yàak tham à-rai pen yàang râek khá?', 'Once we arrive, what do you want to do first?', 'อย่างแรก = first thing.'],
    ['R', 'อยากว่ายน้ำก่อน แล้วตอนเย็นไปกินอาหารทะเลริมหาดครับ', 'Yàak wâai-nám gàwn, láew tawn yen pai gin aa-hǎan thá-lee rim hàat khráp.', 'Swim first, then eat seafood by the beach in the evening.', 'ริมหาด = along the beach.'],
    ['M', 'เดี๋ยวเมย์ช่วยจองโรงแรมใกล้ทะเลให้นะคะ', 'Dǐaw Mee chûay jawng roong-raem glâi thá-lee hâi ná khá.', 'I’ll help book a hotel near the beach for us.', 'จองโรงแรม = book a hotel.'],
    ['R', 'ขอบคุณครับ ถ้าจองเสร็จแล้วบอกผมด้วยนะ', 'Khàwp-khun khráp. Thâa jawng sèt láew bàwk phǒm dûay ná.', 'Thanks! Let me know once the booking is done.', 'บอก…ด้วยนะ = please let me know too.']
  ]},
{ id: 'th-14-one-word-a-day', level: 5, title: 'วันละคำก็พอ', en: 'One Word a Day', focus: 'ถึงแม้ว่า…แต่ (although…still) · จดไว้ · ทบทวน · สม่ำเสมอ',
  bonus: [w('สม่ำเสมอ', 'sà-màm-sà-mǒe', 'consistently')],
  words: [w('ถึงแม้ว่า', 'thěung-máe-wâa', 'although / even though'), w('จำ', 'jam', 'to remember'), w('จด', 'jòt', 'to jot down'), w('ทบทวน', 'thóp-thuan', 'to review'), w('พัฒนา', 'phát-thá-naa', 'to improve, progress')],
  gist: [
    q('What is Roshi worried about?', ['Not having a notebook', 'Forgetting new words when he learns too many', 'Missing his bus'], 1),
    q('What does Teacher Mali recommend?', ['Study five hours every night', 'Stop speaking until next year', 'Learn one useful word a day and use it right away'], 2),
    q('Where does Roshi practice new words?', ['At cafés and markets', 'Only in exams', 'Never outside home'], 0)
  ],
  lines: [
    ['R', 'ครูมะลิครับ บางวันผมท่องศัพท์เยอะ แต่ก็จำไม่ค่อยได้', 'Khruu Má-lí khráp, baang wan phǒm thâwng sàp yóe, tàe gâw jam mâi khâwy dâi.', 'Teacher Mali, some days I cram lots of vocab, yet I barely remember it.', 'ท่องศัพท์ = memorize vocabulary.'],
    ['L', 'ถึงแม้ว่าเราจะขยัน แต่ถ้ารีบเกินไป สมองก็จำไม่ทันค่ะ', 'Thěung-máe-wâa rao jà khà-yǎn, tàe thâa rîip goen pai, sà-mǎwng gâw jam mâi than khâ.', 'Even if we work hard, if we rush too much, the brain can’t keep up.', 'ถึงแม้ว่า…แต่… = although…, yet…'],
    ['R', 'แล้วควรเรียนยังไงให้จำได้นานครับ?', 'Láew khuan rian yang-ngai hâi jam dâi naan khráp?', 'Then how should I study so it sticks?', 'ควร = should.'],
    ['L', 'แค่วันละหนึ่งคำก็พอค่ะ แต่ต้องเอาไปใช้จริงในวันนั้นเลย', 'Khâe wan lá nèung kham gâw phaw khâ, tàe tâwng ao pai chái jing nai wan nán loei.', 'Just one word a day is enough—as long as you use it for real that day.', 'ใช้จริง = use in real life.'],
    ['R', 'เช่นได้ยินคำใหม่ที่ร้านกาแฟ ก็จดไว้เลยใช่ไหมครับ?', 'Chên dâi-yin kham mài thîi ráan gaa-fae, gâw jòt wái loei châi mǎi khráp?', 'Like if I hear a new word at a café, jot it down right away?', 'เช่น = for example. ได้ยิน = hear.'],
    ['L', 'ใช่ค่ะ จดไว้ แล้วตอนเย็นลองพูดออกเสียงและทบทวนสั้นๆ', 'Châi khâ, jòt wái, láew tawn yen lawng phûut àwk-sǐang láe thóp-thuan sân-sân.', 'Yes—write it down, then speak it aloud and review briefly at night.', 'สั้นๆ = briefly / short.'],
    ['R', 'ผมลองเอาไปใช้ที่ตลาดเมื่อวาน พ่อค้ายิ้มเลยครับ', 'Phǒm lawng ao pai chái thîi tà-làat mûea-waan, phâw-kháa yím loei khráp.', 'I tried using one at the market yesterday and the vendor smiled!', 'เมื่อวาน = yesterday.'],
    ['L', 'เห็นไหมคะ ถ้าฝึกสม่ำเสมอทุกวัน ภาษาไทยจะพัฒนาเร็วมาก', 'Hěn mǎi khá? Thâa fèuk sà-màm-sà-mǒe thúk wan, phaa-sǎa-thai jà phát-thá-naa reo mâak.', 'See? If you practice consistently daily, your Thai improves super fast.', 'เห็นไหมคะ = see?'],
    ['R', 'ถึงแม้ว่ายังพูดไม่คล่อง แต่ผมไม่กลัวพูดผิดแล้วครับ', 'Thěung-máe-wâa yang phûut mâi khlâwng, tàe phǒm mâi glua phûut phìt láew khráp.', 'Even though I’m not fluent yet, I’m not afraid of mistakes anymore.', 'พูดผิด = speak wrong / make a mistake.'],
    ['L', 'ทัศนคติดีมากค่ะ วันละคำ หนึ่งปีก็ได้สามร้อยหกสิบห้าคำแล้ว!', 'Thát-sà-ná-khá-tì dii mâak khâ. Wan lá kham, nèung pii gâw dâi sǎam-ráwy hòk-sìp-hâa kham láew!', 'Great mindset! One word a day is 365 words in a year!', 'หนึ่งปี = one year.']
  ]},
{ id: 'th-15-roshi-bangkok-day', level: 5, title: 'หนึ่งวันของ Roshi', en: 'A Day in Roshi’s Life', focus: 'Full connector flow: นอกจาก…แล้ว · เพราะว่า…ก็เลย · ถึงแม้ว่า…แต่ · ถ้า…ก็',
  bonus: [w('นอกจาก', 'nâwk-jàak', 'besides / apart from')],
  words: [w('ทุกวัน', 'thúk wan', 'every day'), w('บางที', 'baang-thii', 'sometimes'), w('รอ', 'raw', 'to wait'), w('ดีขึ้น', 'dii khêun', 'getting better'), w('ปีหน้า', 'pii nâa', 'next year')],
  gist: [
    q('What does Roshi do first thing in the morning?', ['Cooks dinner', 'Goes to the gym', 'Calls a taxi'], 1),
    q('What happens in the afternoon when it rains?', ['He stays at the beach', 'The gym closes', 'Delivery orders increase'], 2),
    q('What is Roshi looking forward to next year?', ['Traveling around southern Thailand', 'Moving to Europe', 'Stopping Thai lessons'], 0)
  ],
  lines: [
    ['N', 'ผมชื่อ Roshi ครับ นอกจากเรียนภาษาไทยแล้ว ผมยังชอบไปฟิตเนสและดูกราฟด้วย', 'Phǒm chûe Roshi khráp. Nâwk-jàak rian phaa-sǎa-thai láew, phǒm yang châwp pai fít-nêet láe duu gráap dûay.', 'I’m Roshi. Besides learning Thai, I also love the gym and trading charts.', 'นอกจาก A แล้ว, ยัง B ด้วย = besides A, also B.'],
    ['N', 'ทุกวันผมตื่นหกโมงเช้า เพราะว่าตอนเช้าคนไม่เยอะ ก็เลยไปฟิตเนสก่อน', 'Thúk wan phǒm tèun hòk moong cháo. Phráw-wâa tawn cháo khon mâi yóe, gâw-loei pai fít-nêet gàwn.', 'Every day I wake at six. Because it’s quiet early, I hit the gym first.', 'เพราะว่า…ก็เลย… = because…, so…'],
    ['N', 'เก้าโมงครึ่ง ผมจิบกาแฟดำไปพลาง ดูกราฟตลาดไปพลาง', 'Gâo moong khrêung, phǒm jìp gaa-fae dam pai phlaang, duu gráap tà-làat pai phlaang.', 'At 9:30 I sip black coffee while watching market charts.', 'A ไปพลาง B ไปพลาง = doing A and B at the same time.'],
    ['N', 'ถึงแม้ว่าบางทีไม่ได้กำไร แต่ผมก็ได้เรียนรู้ทุกวัน', 'Thěung-máe-wâa baang-thii mâi dâi gam-rai, tàe phǒm gâw dâi rian-rúu thúk wan.', 'Even though some days don’t profit, I still learn every day.', 'กำไร = profit. เรียนรู้ = learn from experience.'],
    ['N', 'ตอนบ่ายผมออกไปส่งอาหาร ถ้าฝนตก ออเดอร์ก็จะเยอะเป็นพิเศษ', 'Tawn bàai phǒm àwk pai sòng aa-hǎan. Thâa fǒn-tòk, aw-dôe gâw jà yóe pen phí-sèet.', 'Afternoons I deliver food. If it rains, orders are extra busy.', 'เป็นพิเศษ = especially.'],
    ['N', 'ระหว่างทางผมชอบคุยภาษาไทยสั้นๆ กับพ่อค้าและลูกค้า', 'Rá-wàang thaang phǒm châwp khui phaa-sǎa-thai sân-sân gàp phâw-kháa láe lûuk-kháa.', 'Along the way I enjoy short Thai chats with vendors and customers.', 'ระหว่างทาง = along the way.'],
    ['N', 'พอกลับถึงบ้าน แมวสองตัวก็มานั่งรออยู่ที่ประตูแล้ว', 'Phaw glàp thěung bâan, maew sǎwng tua gâw maa nâng raw yùu thîi prà-tuu láew.', 'As soon as I get home, two cats are waiting right by the door.', 'พอ…ก็… = as soon as…, then…'],
    ['N', 'พวกมันน่ารักมาก และขี้อ้อนสุดๆ', 'Phûak man nâa-rák mâak, láe khîi-âwn sùt-sùt.', 'They’re super cute and totally affectionate.', 'สุดๆ = to the max / super.'],
    ['N', 'ก่อนนอน ผมเปิดเรื่องสั้นภาษาไทยฟังแล้วพูดตามทีละประโยค', 'Gàwn nawn, phǒm pòet rûeang-sân phaa-sǎa-thai fang láew phûut taam thii lá prà-yòok.', 'Before bed I play short Thai stories and shadow sentence by sentence.', 'พูดตาม = speak along / shadow.'],
    ['N', 'ถ้าเจอคำที่ไม่รู้จัก ผมก็จดไว้แค่วันละหนึ่งคำ', 'Thâa joe kham thîi mâi rúu-jàk, phǒm gâw jòt wái khâe wan lá nèung kham.', 'If I hit an unknown word, I jot down just one a day.', 'เจอ = encounter / find.'],
    ['N', 'ถึงแม้ว่าภาษาไทยผมยังไม่สมบูรณ์ แต่ทุกวันก็ดีขึ้นกว่าเมื่อวาน', 'Thěung-máe-wâa phaa-sǎa-thai phǒm yang mâi sǒm-buun, tàe thúk wan gâw dii khêun gwàa mûea-waan.', 'Even though my Thai isn’t perfect yet, every day is better than yesterday.', 'ดีขึ้นกว่า = better than.'],
    ['N', 'ปีหน้าผมจะขับรถเที่ยวทะเลภาคใต้ให้สนุกไปเลย!', 'Pii nâa phǒm jà khàp rót thîaw thá-lee phâak-tâi hâi sà-nùk pai loei!', 'Next year I’m going to road-trip the southern beaches and have a blast!', 'ภาคใต้ = southern region.']
  ]}
];
const STORIES = RAW.map((s, i) => ({
  ...s, n: i + 1,
  lines: s.lines.map(([speaker, hz, py, en, note]) => ({ speaker, hz, py, en, note }))
}));
const PACK = {
  lang: 'th-TH',
  name: 'Thai',
  audioSubdir: 'th/',
  ladder: ['Romanization + Thai', 'Thai only', 'Ears only'],
  CAST, LEVELS, SCENES, STORIES
};
const root = typeof globalThis !== 'undefined' ? globalThis : window;
root.PACKS = root.PACKS || {};
root.PACKS['th-TH'] = PACK;
if (typeof module !== 'undefined') module.exports = PACK;
})();
