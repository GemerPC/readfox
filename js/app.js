(function(){
"use strict";

const LOCAL_ONLY = !!window.READFOX_CONFIG?.localOnly;
const SOUND_ICON = '<svg class="sound-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7.5 7.5 0 0 1 0 10"/></svg>';

/* ============================================================
   ДАННЫЕ: тексты для чтения
   ============================================================ */
const LEGACY_TEXTS = [
  {
    id:'morning', level:'beginner', title:'Моё утро',
    teaser:'Простой рассказ о ежедневном утреннем распорядке — хороший текст для начала.',
    body:
`Every morning, I wake up at seven o'clock. First, I open the window and look at the sky. The air is fresh and cool. I make my bed and go to the bathroom. I wash my face and brush my teeth.

Then I go to the kitchen and make breakfast. I usually eat eggs, bread, and fruit. I drink a cup of tea or coffee. After breakfast, I get dressed and pack my bag. I check my phone for messages.

At eight o'clock, I leave the house and walk to the bus stop. The bus comes, and I sit near the window. I watch the streets and the people. I think about my plans for the day. School starts at nine, and I am never late.`
  },
  {
    id:'park', level:'beginner', title:'Прогулка в парке',
    teaser:'Воскресная прогулка семьи в парке: утки, велосипед и закат.',
    body:
`On Sunday, my family likes to walk in the park near our home. The park is big and green, with tall trees and a small lake. We usually go there after lunch.

My little sister loves to feed the ducks. She brings bread and throws small pieces into the water. The ducks swim fast when they see food. My father likes to ride his bicycle along the path, while my mother sits on a bench and reads a book. I often play with our dog. He runs after a ball and brings it back to me.

Sometimes we see other families having a picnic on the grass. When the sun starts to set, the sky turns orange and pink. We sit together and watch the colors change. Then we walk home, tired but happy.`
  },
  {
    id:'coffee', level:'intermediate', title:'Кофейня на углу',
    teaser:'Короткая история об уютной кофейне и её хозяине по имени Том.',
    body:
`There is a small coffee shop on the corner of my street. It opened two years ago, but it already feels like an old friend. Every morning, the owner, a quiet man named Tom, stands behind the counter and grinds fresh coffee beans. The smell fills the whole street and pulls people inside.

I usually stop there before work, even though I am always in a hurry. Tom remembers my order without asking. He simply nods and starts making my coffee while I find a seat by the window. The shop is narrow, with wooden tables and shelves full of old books. Soft music plays quietly in the background.

Sometimes I notice strangers having quiet conversations, sharing secrets or making plans. Once, an elderly woman told me that this shop reminded her of a place she visited as a child in another country. I think that is why people keep coming back — not just for the coffee, but for the feeling of being somewhere familiar. When I finally leave with my cup in hand, the cold morning air feels a little warmer.`
  },
  {
    id:'internet', level:'intermediate', title:'Как интернет изменил всё',
    teaser:'Небольшое размышление о том, как технологии изменили общение, бизнес и образование.',
    body:
`Thirty years ago, very few people had access to the internet. Today, it is hard to imagine daily life without it. The internet has changed the way we communicate, work, and learn. In the past, sending a letter took days or even weeks. Now, a message can reach someone on the other side of the world in seconds.

Businesses have also changed completely. Small shops can sell their products to customers in different countries through online stores. Education has become more open as well. Anyone with an internet connection can watch lectures from famous universities for free.

However, these changes also bring new problems. People spend more time looking at screens and less time talking face to face. Some experts worry that young people are losing important social skills. Others believe that technology simply created new ways to connect, rather than replacing old ones. Whatever the truth is, one thing is certain: the internet will continue to shape our future in ways we cannot fully predict yet.`
  },
  {
    id:'new-apartment', level:'intermediate', title:'Переезд в новую квартиру',
    teaser:'Первые дни после переезда: коробки, новая мебель и знакомство с соседями.',
    body:
`Last month, I moved into a new apartment on the other side of the city. The building is not new, but the rooms are bright and the kitchen is much larger than the one in my old place. On the first evening, I was too tired to unpack, so I ordered a pizza and ate it while sitting on a box.

The next morning, I started organizing everything. I put my clothes in the bedroom cupboard, arranged my books on a shelf, and found a place for the coffee machine. I still need to buy a small table for the kitchen and some curtains for the living room. Moving is expensive, so I am trying not to buy everything at once.

My neighbors seem friendly. A woman from the apartment upstairs brought me a plant and told me where the nearest supermarket was. The area is quieter than my old neighborhood, although the bus stop is a little farther away. The apartment does not feel completely like home yet, but every day it becomes more comfortable.`
  },
  {
    id:'weekly-shopping', level:'intermediate', title:'Покупки на неделю',
    teaser:'Как составить список продуктов, уложиться в бюджет и ничего не забыть.',
    body:
`Every Saturday morning, I do the shopping for the whole week. I used to go to the supermarket without a plan, but I often bought things I did not need and forgot something important. Now I check the fridge first and write a list on my phone.

This week, I needed vegetables, rice, chicken, bread, and a few things for breakfast. I also wanted to buy coffee, but my usual brand had become much more expensive. I compared several packages and chose a cheaper one that was on sale. At the fruit section, I noticed that local apples cost less than imported ones, so I bought a large bag.

Before paying, I looked through my basket one more time. I had almost forgotten washing-up liquid, which was the main reason I had come to the shop. The final price was slightly higher than I expected, but I stayed close to my budget. Making a list may seem boring, but it saves both time and money.`
  },
  {
    id:'missed-bus', level:'intermediate', title:'Утро без автобуса',
    teaser:'Опоздание на остановку, неожиданный маршрут и попытка вовремя попасть на работу.',
    body:
`On Tuesday, I left home five minutes later than usual. I thought I could still catch my bus, but I saw it leaving the stop as I turned the corner. The next one was not due for twenty minutes, and I had an important meeting at nine.

I checked a transport app and found another route. It involved taking a tram and then walking for ten minutes. The tram was crowded, but at least it moved faster than the traffic around us. When I got off, it started raining, and I realized that my umbrella was still at home.

I arrived at the office wet and out of breath, only two minutes before the meeting began. My manager smiled and said that several other people were late because of the weather. Since then, I have started preparing my bag in the evening and leaving home a little earlier. It is a small change, but my mornings have become much less stressful.`
  },
  {
    id:'washing-machine', level:'intermediate', title:'Сломанная стиральная машина',
    teaser:'Обычная стирка превращается в бытовую проблему, которую приходится быстро решать.',
    body:
`I was doing laundry on Sunday when the washing machine suddenly made a strange noise and stopped. The door would not open, and there was still water inside. I turned the machine off, waited a few minutes, and tried again, but nothing changed.

First, I looked for the instruction manual, but I could not find it. Then I searched for the model online and watched a short repair video. It explained how to empty the water through a small filter near the floor. I put several towels under the machine and opened the filter carefully. A coin was stuck inside it.

After I removed the coin, the machine started working again. Unfortunately, the bathroom floor was already covered with water, so I spent another half hour cleaning it. I was relieved that I did not have to call a repair service. I also learned an important lesson: always check the pockets of your clothes before putting them in the washing machine.`
  },
  {
    id:'dinner-guests', level:'intermediate', title:'Ужин для друзей',
    teaser:'Подготовка домашнего ужина, небольшая ошибка на кухне и тёплый вечер.',
    body:
`Last Friday, I invited three friends to dinner at my place. I decided to cook pasta with vegetables because it was simple and everyone could eat it. I bought the ingredients on my way home and started cooking an hour before they arrived.

At first, everything went well. I cut the vegetables, prepared a salad, and put some music on. Then I noticed that I had forgotten to buy cheese. I called my friend Anna, who was already on her way, and asked her to stop at a small shop near my building. She arrived with two different kinds because she did not know which one I wanted.

The pasta was ready a little too early, so it became slightly cold while we were talking. Nobody complained. We added the cheese, opened a bottle of juice, and spent the evening sharing stories. The meal was not perfect, but the atmosphere was relaxed and cheerful. Next time, I will make a better shopping list, but I will invite the same people.`
  },
  {
    id:'dentist-visit', level:'intermediate', title:'Визит к стоматологу',
    teaser:'Запись на приём, волнение перед осмотром и полезные рекомендации врача.',
    body:
`For several days, one of my teeth had been sensitive whenever I drank something cold. I hoped the problem would disappear, but it slowly became worse. Finally, I called a dental clinic near my office and made an appointment for Thursday afternoon.

I was nervous in the waiting room because I had not visited a dentist for almost two years. The dentist asked me a few questions and took an X-ray. Fortunately, there was no serious damage. An old filling had become loose and needed to be replaced.

The treatment took about thirty minutes and was less uncomfortable than I expected. Before I left, the dentist showed me a better way to brush the back teeth and recommended using dental floss every evening. I also booked another check-up for six months later. Going to the dentist is never my favorite activity, but dealing with a small problem early is much easier than waiting until it becomes painful and expensive.`
  },
  {
    id:'returning-package', level:'intermediate', title:'Возврат интернет-заказа',
    teaser:'Неудачная покупка одежды онлайн и оформление возврата через пункт выдачи.',
    body:
`I recently ordered a jacket from an online shop. The photos looked good, and the reviews were mostly positive. When the package arrived, however, the jacket was much darker than it appeared on the website, and the sleeves were too short.

I checked the return policy and learned that I had fourteen days to send it back. First, I filled in an online form and selected the reason for the return. Then I printed a label, packed the jacket in the original bag, and took it to a collection point near the train station.

The employee scanned the label and gave me a receipt with a tracking number. Three days later, I received an email saying that the shop had accepted the return. The money appeared in my bank account at the end of the week. The process was easier than I expected, but I will be more careful with size charts in the future. Online shopping is convenient, although you cannot always trust colors and sizes on a screen.`
  },
  {
    id:'noisy-neighbors', level:'intermediate', title:'Шумные соседи',
    teaser:'Как спокойно обсудить громкую музыку и договориться без конфликта.',
    body:
`A young couple moved into the apartment next to mine a few weeks ago. They seemed polite when we met in the hall, but they often played loud music late in the evening. At first, I ignored it because I did not want to create a problem with new neighbors.

Last Wednesday, the music continued after midnight, and I could not sleep. I considered calling the building manager, but I decided to speak to them first. I knocked on their door and politely explained that my bedroom was next to their living room and that I had to get up early for work.

They were surprised and apologized immediately. They had not realized how clearly the sound traveled through the wall. They turned the music down and gave me their phone number, asking me to send a message if it happened again. Since that conversation, the building has been quiet at night. I am glad I spoke to them directly instead of becoming angry or making an official complaint.`
  },
  {
    id:'cleaning-saturday', level:'intermediate', title:'Большая субботняя уборка',
    teaser:'Домашние дела, ненужные вещи и порядок, который помогает начать неделю спокойнее.',
    body:
`By the end of a busy week, my apartment usually becomes untidy. Clothes collect on a chair, cups stay on the desk, and papers cover the kitchen table. On Saturday, I decided to spend the morning cleaning everything properly.

I opened the windows, put on a podcast, and started with the bedroom. I changed the bed sheets, put away my clothes, and found two sweaters that I no longer wore. Instead of throwing them away, I placed them in a bag to donate. Then I cleaned the bathroom and vacuumed the floors.

The kitchen took the longest because I also checked the cupboards. Some food had passed its expiration date, and several containers were almost empty. I wrote down what I needed to replace before my next shopping trip. The whole job took nearly three hours, but the apartment felt completely different afterward. I made tea, sat down with a book, and enjoyed the quiet. A clean home does not solve every problem, but it helps me feel more organized.`
  },
  {
    id:'working-from-home', level:'intermediate', title:'Рабочий день из дома',
    teaser:'Как организовать удалённую работу, не отвлекаться и вовремя закончить день.',
    body:
`I work from home twice a week. At first, I enjoyed staying in comfortable clothes and avoiding the morning commute. After a while, however, I noticed that I was easily distracted by housework, messages, and the kitchen.

Now I follow a simple routine. I get dressed before eight, make coffee, and sit at a small desk in the living room. I keep my phone in another room during important tasks and take a short break every hour. At lunchtime, I leave the apartment for a walk instead of eating in front of the computer.

The most difficult part is finishing work on time. When the office is at home, it is easy to answer one more email or continue working after dinner. I now shut down my laptop at six and put it in a drawer. This small action helps me understand that the working day is over. Remote work gives me more freedom, but it also requires clear habits and a little self-discipline.`
  },
  {
    id:'fox', level:'advanced', title:'Лиса и путник',
    teaser:'Оригинальная басня о хитрой лисе и заблудшем путнике.',
    body:
`Long ago, in a forest where the trees grew taller than towers, there lived a fox known for her cleverness. One evening, a tired traveler lost his way and wandered into her territory. Hungry and confused, he sat beneath an old oak and wept quietly, certain that he would never find the road again.

The fox watched him from behind a bush, curious about this strange creature who seemed so helpless. Instead of running away, she stepped closer and asked why he was crying. Surprised that an animal could speak, the traveler explained his situation, expecting little sympathy. To his astonishment, the fox offered to guide him, on one condition: he had to listen carefully to everything she said, without questioning her choices.

The traveler agreed, desperate enough to trust a stranger, even one with sharp teeth and clever eyes. They walked through narrow paths and crossed a shallow river, the fox leading confidently as if she had memorized every stone and shadow. By dawn, they reached the edge of the forest, where a distant village glowed beneath the rising sun.

The traveler thanked her with tears of relief, offering whatever he could give in return. The fox merely smiled and said that kindness, unlike gold, never needs to be repaid. Then she disappeared back into the shadows, leaving the man to wonder whether he had imagined the entire encounter, or whether wisdom truly could wear fur and walk on four legs.`
  }
];

const TEXTS = [...(window.READFOX_LIBRARY||[]), ...LEGACY_TEXTS];
const LEVEL_LABEL = {beginner:'Начальный', intermediate:'B1 · Средний', advanced:'Продвинутый', custom:'Свой текст'};
const LEVEL_SHORT = {beginner:'нач', intermediate:'B1', advanced:'прод', custom:'свой'};
const LEVEL_DOTS = {beginner:1, intermediate:2, advanced:3, custom:0};

/* ============================================================
   ДАННЫЕ: встроенный словарь (база) и неправильные формы
   ============================================================ */
const BASE_DICT = {
  // местоимения
  "i":"я","you":"ты, вы","he":"он","she":"она","it":"оно, это","we":"мы","they":"они",
  "me":"меня, мне","him":"его, ему","her":"её, ей","us":"нас, нам","them":"их, им",
  "my":"мой","your":"твой, ваш","his":"его","its":"его, её (о предмете)","our":"наш","their":"их",
  "mine":"моё","yours":"твоё, ваше","ours":"наше","theirs":"их",
  "myself":"себя (я сам)","yourself":"себя (ты сам)","himself":"себя (он сам)","herself":"себя (она сама)",
  "itself":"само","ourselves":"себя (мы сами)","yourselves":"себя (вы сами)","themselves":"себя (они сами)",
  "this":"этот, это","that":"тот, то","these":"эти","those":"те",
  "who":"кто","whom":"кого, кому","whose":"чей","which":"который, какой","what":"что, какой",
  "when":"когда","where":"где, куда","how":"как","first":"первый, сначала","not":"не",
  "someone":"кто-то","somebody":"кто-то","something":"что-то","somewhere":"где-то, куда-то",
  "anyone":"кто-нибудь","anybody":"кто-нибудь","anything":"что-нибудь","anywhere":"где-нибудь",
  "everyone":"каждый, все","everybody":"все","everything":"всё","everywhere":"везде",
  "nobody":"никто","nothing":"ничто","nowhere":"нигде",
  // артикли / детерминаторы
  "a":"артикль (один, какой-то)","an":"артикль (перед гласным звуком)","the":"определённый артикль",
  "some":"немного, некоторые","any":"любой, какой-нибудь","no":"никакой, нет",
  "every":"каждый","each":"каждый (из)","all":"все, весь","both":"оба",
  "few":"мало, немного","many":"много","much":"много",
  "more":"больше","most":"большинство, больше всего","less":"меньше","least":"меньше всего",
  "other":"другой","another":"другой, ещё один","such":"такой","own":"собственный",
  "good":"хороший","better":"лучше","best":"лучший, лучше всего",
  "bad":"плохой","worse":"хуже","worst":"худший",
  // предлоги
  "in":"в","on":"на","at":"в, у (момент времени)","by":"у, около, к (сроку)","for":"для, за",
  "with":"с","about":"о, около","against":"против","between":"между","into":"внутрь",
  "through":"через","during":"во время","before":"до, перед","after":"после",
  "above":"над","below":"под","to":"к, в","from":"от, из","up":"вверх","down":"вниз",
  "off":"с (поверхности)","over":"над, через","under":"под","of":"из, о (родительный падеж)",
  "out":"из, наружу","near":"рядом, около","along":"вдоль","across":"через, напротив",
  "behind":"за, позади","beyond":"за пределами","beside":"рядом с","among":"среди",
  "around":"вокруг","without":"без","within":"в пределах","toward":"к, в направлении","upon":"на",
  // союзы
  "and":"и","but":"но","or":"или","nor":"ни","so":"поэтому, так","yet":"всё же, однако",
  "because":"потому что","although":"хотя","though":"хотя, всё же","while":"пока, в то время как",
  "if":"если","unless":"если не","since":"с тех пор как, поскольку","whether":"ли (частица)",
  "as":"как, так как","than":"чем","however":"однако","rather":"скорее, вместо",
  "whatever":"что бы ни","cannot":"не могу, не может",
  // вспомогательные/модальные глаголы
  "be":"быть","am":"есть (я)","is":"есть (он/она/оно)","are":"есть (мы/вы/они)",
  "was":"был(а)","were":"были","been":"был (причастие)","being":"будучи",
  "have":"иметь","has":"имеет","had":"имел(а)","having":"имея",
  "do":"делать","does":"делает","did":"делал(а)","doing":"делая","done":"сделано, готово",
  "will":"буду, будет (будущее время)","would":"бы (условное наклонение)",
  "shall":"буду (формальное будущее)","should":"следует, должен",
  "can":"могу, умею","could":"мог(ла) бы","may":"может быть, могу","might":"мог бы (вероятность)","must":"должен, обязан",
  // сокращённые формы (контракции)
  "don't":"не (с глаголом в наст. времени)","doesn't":"не (с глаголом, он/она/оно)","didn't":"не (с глаголом в прош. времени)",
  "isn't":"не является, не","aren't":"не являются, не","wasn't":"не был(а)","weren't":"не были",
  "can't":"не могу, не может","couldn't":"не мог(ла) бы","won't":"не буду, не будет","wouldn't":"не стал(а) бы",
  "shouldn't":"не должен, не следует","haven't":"не имею, не имеем","hasn't":"не имеет","hadn't":"не имел(а)",
  "i'm":"я (есть)","you're":"ты, вы (есть)","he's":"он (есть), у него есть","she's":"она (есть), у неё есть",
  "it's":"это (есть)","we're":"мы (есть)","they're":"они (есть)",
  "i've":"я (имею — перфект)","you've":"вы (имеете)","we've":"мы (имеем)","they've":"они (имеют)",
  "i'll":"я (буду)","you'll":"ты (будешь)","he'll":"он (будет)","she'll":"она (будет)","we'll":"мы (будем)","they'll":"они (будут)",
  "i'd":"я (хотел бы / had)","let's":"давай, давайте","that's":"это (есть)","there's":"там есть, имеется",
  "what's":"что (это)","who's":"кто (это)",
  // время
  "morning":"утро","afternoon":"день (после полудня)","evening":"вечер","night":"ночь",
  "today":"сегодня","yesterday":"вчера","tomorrow":"завтра",
  "day":"день","week":"неделя","month":"месяц","year":"год","hour":"час","minute":"минута","second":"секунда",
  "time":"время","now":"сейчас","then":"тогда, потом",
  "always":"всегда","never":"никогда","sometimes":"иногда","often":"часто","usually":"обычно",
  "already":"уже","still":"всё ещё","again":"снова","soon":"скоро","later":"позже",
  "early":"рано","late":"поздно","ago":"назад (тому)","once":"однажды, один раз","twice":"два раза",
  "o'clock":"час (при указании времени)",
  // числа
  "one":"один","two":"два","three":"три","four":"четыре","five":"пять",
  "six":"шесть","seven":"семь","eight":"восемь","nine":"девять","ten":"десять",
  "eleven":"одиннадцать","twelve":"двенадцать","twenty":"двадцать","thirty":"тридцать",
  "forty":"сорок","fifty":"пятьдесят","hundred":"сто","thousand":"тысяча","number":"число, номер",
  // дни недели
  "monday":"понедельник","tuesday":"вторник","wednesday":"среда","thursday":"четверг",
  "friday":"пятница","saturday":"суббота","sunday":"воскресенье",
  // утро (текст 1)
  "wake":"просыпаться","open":"открывать","window":"окно","look":"смотреть","sky":"небо",
  "air":"воздух","fresh":"свежий","cool":"прохладный","make":"делать, готовить","bed":"кровать",
  "go":"идти, ехать","bathroom":"ванная","wash":"мыть","face":"лицо","brush":"чистить щёткой, щётка",
  "tooth":"зуб","kitchen":"кухня","breakfast":"завтрак","eat":"есть, кушать","egg":"яйцо",
  "bread":"хлеб","fruit":"фрукт","drink":"пить, напиток","cup":"чашка","tea":"чай","coffee":"кофе",
  "dress":"одеваться, платье","dressed":"одетый","pack":"паковать, собирать","bag":"сумка",
  "check":"проверять","phone":"телефон","message":"сообщение","leave":"уходить, покидать",
  "house":"дом","walk":"идти пешком, гулять","bus":"автобус","stop":"остановка, останавливаться",
  "come":"приходить","sit":"сидеть","watch":"смотреть, наблюдать, часы","street":"улица",
  "people":"люди","person":"человек","think":"думать","plan":"план, планировать","school":"школа",
  "start":"начинать",
  // парк (текст 2)
  "family":"семья","like":"нравиться, любить","home":"дом","big":"большой","green":"зелёный",
  "tall":"высокий","tree":"дерево","small":"маленький","lake":"озеро","lunch":"обед","park":"парк",
  "little":"маленький, немного","sister":"сестра","love":"любить","feed":"кормить","duck":"утка",
  "bring":"приносить","throw":"бросать","piece":"кусок","water":"вода","swim":"плавать",
  "fast":"быстрый, быстро","see":"видеть","food":"еда","father":"отец","ride":"ехать верхом, катаься",
  "bicycle":"велосипед","path":"тропа, путь","mother":"мать","bench":"скамейка","read":"читать",
  "book":"книга","play":"играть","dog":"собака","run":"бегать","ball":"мяч","back":"назад, спина",
  "having":"имея",
  "picnic":"пикник","grass":"трава","sun":"солнце","set":"садиться (о солнце), устанавливать",
  "turn":"поворачивать(ся), превращаться","orange":"оранжевый, апельсин","pink":"розовый",
  "together":"вместе","color":"цвет","change":"менять(ся)","tired":"усталый","happy":"счастливый",
  // кофейня (текст 3)
  "there":"там","shop":"магазин","corner":"угол","two":"два",
  "feel":"чувствовать","old":"старый","friend":"друг","owner":"владелец","quiet":"тихий",
  "man":"мужчина","name":"имя","named":"по имени","stand":"стоять",
  "counter":"прилавок","grind":"молоть","bean":"зерно, бобы","smell":"запах, пахнуть",
  "fill":"заполнять","whole":"весь, целый","pull":"тянуть, притягивать","inside":"внутри",
  "work":"работать, работа","even":"даже","hurry":"спешить, спешка",
  "remember":"помнить","order":"заказ, заказывать","ask":"спрашивать","simply":"просто",
  "nod":"кивать","seat":"место, сиденье","narrow":"узкий","wooden":"деревянный","table":"стол",
  "shelf":"полка","full":"полный","soft":"мягкий","music":"музыка","quietly":"тихо",
  "background":"фон","notice":"замечать","stranger":"незнакомец","conversation":"разговор",
  "share":"делиться","secret":"секрет","elderly":"пожилой","woman":"женщина","tell":"говорить, рассказывать",
  "remind":"напоминать","place":"место","visit":"посещать","country":"страна","why":"почему",
  "keep":"хранить, продолжать","just":"просто, только","feeling":"чувство","familiar":"знакомый",
  "finally":"наконец","hand":"рука","cold":"холодный","warm":"тёплый","warmer":"теплее",
  // интернет (текст 4)
  "very":"очень","access":"доступ","hard":"трудный, тяжело","imagine":"представлять (себе)",
  "daily":"ежедневный","life":"жизнь","communicate":"общаться","learn":"учить(ся)",
  "past":"прошлое, прошлый","send":"посылать","letter":"письмо","take":"брать, занимать (время)",
  "reach":"достигать","side":"сторона","world":"мир","business":"бизнес, дело",
  "also":"также","completely":"полностью","sell":"продавать","product":"продукт",
  "customer":"покупатель, клиент","different":"другой, разный","store":"магазин",
  "education":"образование","become":"становиться","well":"хорошо, колодец","connection":"связь, подключение",
  "online":"онлайн","internet":"интернет",
  "lecture":"лекция","famous":"известный","university":"университет","free":"бесплатный, свободный",
  "problem":"проблема","spend":"тратить","screen":"экран","talk":"говорить, разговаривать",
  "expert":"эксперт","worry":"беспокоиться","young":"молодой","lose":"терять","important":"важный",
  "social":"социальный","skill":"навык","believe":"верить, полагать","technology":"технология",
  "create":"создавать","way":"способ, путь","connect":"соединять","replace":"заменять",
  "truth":"правда","certain":"определённый, уверенный","continue":"продолжать","shape":"формировать, форма",
  "future":"будущее","fully":"полностью","predict":"предсказывать",
  // лиса и путник (текст 5)
  "long":"длинный, долго","forest":"лес","grow":"расти","tower":"башня","live":"жить",
  "known":"известный","cleverness":"хитрость, сообразительность","traveler":"путник, путешественник",
  "wander":"блуждать","territory":"территория","hungry":"голодный","confused":"сбитый с толку",
  "beneath":"под","oak":"дуб","weep":"плакать","road":"дорога","bush":"куст","curious":"любопытный",
  "strange":"странный","creature":"существо","seem":"казаться","helpless":"беспомощный","clever":"умный, хитрый",
  "instead":"вместо (этого)","away":"прочь","step":"шаг, шагать","close":"закрывать, близкий",
  "closer":"ближе","cry":"плакать, кричать","surprise":"удивлять","surprised":"удивлённый",
  "animal":"животное","speak":"говорить","explain":"объяснять","situation":"ситуация",
  "expect":"ожидать","sympathy":"сочувствие","astonishment":"изумление","offer":"предлагать",
  "guide":"вести, гид","condition":"условие","listen":"слушать","carefully":"осторожно, внимательно",
  "question":"вопрос, расспрашивать","choice":"выбор","agree":"соглашаться","desperate":"отчаянный",
  "enough":"достаточно","trust":"доверять","sharp":"острый","eye":"глаз","cross":"пересекать",
  "shallow":"неглубокий","river":"река","lead":"вести","confidently":"уверенно",
  "memorize":"запоминать наизусть","stone":"камень","shadow":"тень","dawn":"рассвет",
  "edge":"край","distant":"дальний, отдалённый","village":"деревня","glow":"светиться",
  "rise":"подниматься","thank":"благодарить","tear":"слеза","relief":"облегчение","give":"давать",
  "return":"возвращать(ся), возвращение","merely":"просто, всего лишь","smile":"улыбка, улыбаться",
  "kind":"добрый, вид (тип)","kindness":"доброта","unlike":"в отличие от","gold":"золото",
  "need":"нуждаться, нужда","repay":"отплатить","disappear":"исчезать","wonder":"удивляться, интересоваться",
  "entire":"весь, целый","encounter":"встреча, столкновение","wisdom":"мудрость","truly":"истинно, действительно",
  "wear":"носить (одежду)","fur":"мех","leg":"нога",
  // дополнительные общеупотребительные слова
  "english":"английский","text":"текст","new":"новый","word":"слово","sentence":"предложение",
  "fox":"лиса","right":"право, правый, верно","left":"левый, ушёл (от leave)",
  "high":"высокий","low":"низкий","light":"свет, легкий","dark":"тёмный","heavy":"тяжёлый",
  "strong":"сильный","weak":"слабый","rich":"богатый","poor":"бедный","clean":"чистый","dirty":"грязный",
  "empty":"пустой","cheap":"дешёвый","expensive":"дорогой","far":"далеко","slow":"медленный",
  "hot":"горячий","wet":"влажный, мокрый","dry":"сухой","easy":"лёгкий, простой","loud":"громкий",
  "beautiful":"красивый","ugly":"уродливый","nice":"приятный, милый","rude":"грубый","polite":"вежливый",
  "brave":"смелый","afraid":"испуганный","angry":"злой, сердитый","sad":"печальный",
  "bored":"скучающий","excited":"взволнованный, восторженный","comfortable":"удобный",
  "dangerous":"опасный","safe":"безопасный","careful":"осторожный","lucky":"удачливый",
  "popular":"популярный","common":"обычный, общий","rare":"редкий","special":"особенный",
  "normal":"нормальный","simple":"простой","complex":"сложный","modern":"современный",
  "ancient":"древний","traditional":"традиционный","natural":"природный, естественный",
  "public":"публичный, общественный","private":"частный","busy":"занятой","available":"доступный",
  "ready":"готовый","sure":"уверенный","necessary":"необходимый","useful":"полезный","useless":"бесполезный",
  "similar":"похожий","equal":"равный","exact":"точный","perfect":"идеальный","terrible":"ужасный",
  "use":"использовать, использование",
  "wonderful":"чудесный","amazing":"удивительный","fantastic":"фантастический","excellent":"превосходный",
  "fine":"хороший, в порядке","city":"город","town":"городок","building":"здание","room":"комната",
  "door":"дверь","wall":"стена","floor":"пол, этаж","roof":"крыша","garden":"сад","yard":"двор",
  "key":"ключ","lock":"замок, запирать","lamp":"лампа","chair":"стул","box":"коробка","bottle":"бутылка",
  "glass":"стакан, стекло","plate":"тарелка","knife":"нож","fork":"вилка","spoon":"ложка",
  "towel":"полотенце","soap":"мыло","mirror":"зеркало","clock":"часы (настенные)","calendar":"календарь",
  "map":"карта","picture":"картина, фото","photo":"фото","painting":"картина","shape":"форма",
  "size":"размер","weight":"вес","length":"длина","width":"ширина","height":"высота","distance":"расстояние",
  "speed":"скорость","temperature":"температура","weather":"погода","rain":"дождь","snow":"снег",
  "wind":"ветер","cloud":"облако","storm":"шторм, буря","ice":"лёд","fire":"огонь","smoke":"дым",
  "earth":"земля","ground":"земля, почва","hill":"холм","mountain":"гора","valley":"долина",
  "sea":"море","ocean":"океан","island":"остров","beach":"пляж","desert":"пустыня","jungle":"джунгли",
  "field":"поле","farm":"ферма","leaf":"лист","root":"корень","seed":"семя","vegetable":"овощ",
  "plant":"растение, сажать","bird":"птица","fish":"рыба","insect":"насекомое","snake":"змея",
  "lion":"лев","tiger":"тигр","bear":"медведь","wolf":"волк","elephant":"слон","monkey":"обезьяна",
  "rabbit":"кролик","mouse":"мышь","horse":"лошадь","cow":"корова","sheep":"овца","pig":"свинья",
  "chicken":"курица","goat":"коза","cat":"кошка","wing":"крыло","tail":"хвост","feather":"перо",
  "claw":"коготь","paw":"лапа","body":"тело","head":"голова","hair":"волосы","ear":"ухо","nose":"нос",
  "mouth":"рот","lip":"губа","tongue":"язык","neck":"шея","shoulder":"плечо","arm":"рука (от плеча)",
  "elbow":"локоть","finger":"палец (руки)","nail":"ноготь","chest":"грудь","stomach":"живот",
  "knee":"колено","foot":"нога, ступня","toe":"палец (ноги)","skin":"кожа","bone":"кость",
  "blood":"кровь","heart":"сердце","brain":"мозг","voice":"голос","breath":"дыхание","dream":"мечта, сон",
  "health":"здоровье","illness":"болезнь","pain":"боль","medicine":"лекарство","doctor":"врач",
  "nurse":"медсестра","hospital":"больница","patient":"пациент","disease":"болезнь",
  "baby":"младенец","boy":"мальчик","girl":"девочка","adult":"взрослый","teenager":"подросток",
  "parent":"родитель","brother":"брат","son":"сын","daughter":"дочь","husband":"муж","wife":"жена",
  "child":"ребёнок","neighbor":"сосед","enemy":"враг","guest":"гость","host":"хозяин (принимающий)",
  "teacher":"учитель","student":"студент, ученик","worker":"работник","employee":"сотрудник",
  "manager":"менеджер","boss":"начальник","engineer":"инженер","lawyer":"юрист","police":"полиция",
  "soldier":"солдат","artist":"художник","writer":"писатель","musician":"музыкант","actor":"актёр",
  "scientist":"учёный","farmer":"фермер","driver":"водитель","cook":"повар, готовить",
  "king":"король","queen":"королева","president":"президент","government":"правительство",
  "leader":"лидер","citizen":"гражданин","society":"общество","culture":"культура",
  "religion":"религия","language":"язык (речь)","nation":"нация","war":"война","peace":"мир (без войны)",
  "army":"армия","weapon":"оружие","law":"закон","rule":"правило","freedom":"свобода",
  "justice":"справедливость","crime":"преступление","prison":"тюрьма","court":"суд","judge":"судья",
  "money":"деньги","bank":"банк","coin":"монета","price":"цена","cost":"стоимость, стоить",
  "value":"ценность","profit":"прибыль","loss":"потеря","market":"рынок","trade":"торговля",
  "company":"компания","factory":"завод","office":"офис","service":"услуга","class":"класс, занятие",
  "lesson":"урок","page":"страница","story":"история, рассказ","novel":"роман","poem":"стихотворение",
  "news":"новости","newspaper":"газета","magazine":"журнал","article":"статья","report":"отчёт",
  "information":"информация","knowledge":"знание","idea":"идея","answer":"ответ","solution":"решение",
  "example":"пример","fact":"факт","opinion":"мнение","argument":"аргумент, спор","discussion":"обсуждение",
  "grammar":"грамматика","meaning":"значение","email":"электронное письмо","call":"звонок, звонить",
  "computer":"компьютер","keyboard":"клавиатура","program":"программа","application":"приложение",
  "website":"сайт","video":"видео","song":"песня","sound":"звук","noise":"шум","silence":"тишина",
  "area":"область, район","region":"регион","location":"местоположение","direction":"направление",
  "north":"север","south":"юг","east":"восток","west":"запад","top":"верх","bottom":"низ",
  "middle":"середина","center":"центр","end":"конец","beginning":"начало","part":"часть",
  "half":"половина","level":"уровень","line":"линия, строка","point":"точка, момент","space":"пространство",
  "help":"помогать","want":"хотеть","hate":"ненавидеть","hope":"надеяться","wish":"желать",
  "prefer":"предпочитать","decide":"решать","choose":"выбирать","try":"пытаться","allow":"позволять",
  "forbid":"запрещать","suggest":"предлагать","recommend":"рекомендовать","disagree":"не соглашаться",
  "accept":"принимать","refuse":"отказывать(ся)","promise":"обещать","warn":"предупреждать",
  "describe":"описывать","discuss":"обсуждать","mention":"упоминать","announce":"объявлять",
  "declare":"заявлять","admit":"признавать","deny":"отрицать","pretend":"притворяться",
  "doubt":"сомневаться","guess":"угадывать, предполагать","assume":"предполагать","realize":"понимать, осознавать",
  "recognize":"узнавать, признавать","study":"изучать","practice":"практиковать(ся)","understand":"понимать",
  "know":"знать","discover":"открывать, обнаруживать","explore":"исследовать","search":"искать",
  "find":"находить","seek":"искать","hear":"слышать","taste":"вкус, пробовать на вкус","touch":"трогать",
  "measure":"измерять","count":"считать","calculate":"вычислять","compare":"сравнивать",
  "examine":"осматривать","prove":"доказывать","solve":"решать (проблему)","produce":"производить",
  "design":"проектировать, дизайн","invent":"изобретать","develop":"развивать, разрабатывать",
  "improve":"улучшать","repair":"ремонтировать","fix":"исправлять, ремонтировать","destroy":"разрушать",
  "damage":"повреждать","protect":"защищать","save":"спасать, сохранять","rescue":"спасать",
  "defend":"защищать","attack":"атаковать","fight":"драться, бороться","hurt":"причинять боль, больно",
  "injure":"ранить","kill":"убивать","die":"умирать","survive":"выживать","exist":"существовать",
  "happen":"случаться","occur":"происходить","finish":"заканчивать","complete":"завершать",
  "succeed":"преуспевать","fail":"терпеть неудачу","win":"победить, выигрывать","compete":"соревноваться",
  "achieve":"достигать","arrive":"прибывать","enter":"входить","exit":"выходить","stay":"оставаться",
  "remain":"оставаться","wait":"ждать","rush":"торопиться","hesitate":"колебаться","pause":"приостанавливаться, пауза",
  "rest":"отдыхать, отдых","relax":"расслабляться","sleep":"спать, сон","travel":"путешествовать",
  "journey":"путешествие, поездка","trip":"поездка","tour":"тур, экскурсия","move":"двигать(ся)",
  "jump":"прыгать","climb":"подниматься, лазать","fall":"падать","drop":"падать, бросать",
  "fly":"летать","drive":"водить (машину)","carry":"носить, нести","receive":"получать",
  "buy":"покупать","pay":"платить","borrow":"брать взаймы","lend":"давать взаймы",
  "owe":"быть должным","earn":"зарабатывать","afford":"позволить себе (финансово)","divide":"делить",
  "join":"присоединяться, соединять","separate":"разделять, отдельный","combine":"объединять",
  "mix":"смешивать","add":"добавлять","remove":"удалять","increase":"увеличивать(ся)",
  "decrease":"уменьшать(ся)","shrink":"сжиматься","expand":"расширять(ся)","reduce":"уменьшать",
  "raise":"поднимать, повышать","lift":"поднимать","lower":"опускать, снижать","push":"толкать",
  "catch":"ловить, поймать","kick":"пинать","grab":"хватать","release":"отпускать, выпускать",
  "cover":"покрывать","hide":"прятать(ся)","reveal":"раскрывать, показывать","show":"показывать",
  "act":"действовать, поступать","behave":"вести себя","sound":"звучать, звук",
  // базовые формы для неправильных глаголов (см. IRREGULAR)
  "begin":"начинать","break":"ломать","build":"строить","deal":"иметь дело, сделка",
  "draw":"рисовать","forget":"забывать","get":"получать, доставать","hang":"висеть, вешать",
  "hold":"держать","lay":"класть","mean":"означать","meet":"встречать(ся)","ring":"звонить, кольцо",
  "say":"говорить, сказать","shine":"светить(ся)","shoot":"стрелять","sing":"петь",
  "strike":"ударять, бастовать","swear":"клясться, ругаться","teach":"учить (кого-то)","write":"писать",
  "goose":"гусь","loaf":"буханка (хлеба)","scarf":"шарф"
};

const IRREGULAR = {
  "went":"go","gone":"go","was":"be","were":"be","is":"be","am":"be","are":"be","been":"be","being":"be",
  "has":"have","had":"have","having":"have","did":"do","does":"do","doing":"do",
  "took":"take","taken":"take","saw":"see","seen":"see","came":"come","made":"make",
  "knew":"know","thought":"think","gave":"give","given":"give","told":"tell","got":"get","gotten":"get",
  "left":"leave","felt":"feel","kept":"keep","brought":"bring","bought":"buy","caught":"catch",
  "taught":"teach","held":"hold","heard":"hear","met":"meet","ran":"run","sent":"send",
  "slept":"sleep","spent":"spend","stood":"stand","understood":"understand","woke":"wake","woken":"wake",
  "wrote":"write","written":"write","fell":"fall","fallen":"fall","flew":"fly","flown":"fly",
  "forgot":"forget","forgotten":"forget","hung":"hang","drew":"draw","drawn":"draw",
  "ate":"eat","eaten":"eat","drank":"drink","drunk":"drink","spoke":"speak","spoken":"speak",
  "broke":"break","broken":"break","chose":"choose","chosen":"choose","drove":"drive","driven":"drive",
  "rode":"ride","ridden":"ride","rose":"rise","risen":"rise","grew":"grow","grown":"grow",
  "threw":"throw","thrown":"throw","won":"win","began":"begin","begun":"begin","swam":"swim","swum":"swim",
  "sang":"sing","sung":"sing","rang":"ring","rung":"ring","built":"build","dealt":"deal",
  "meant":"mean","paid":"pay","laid":"lay","led":"lead","lent":"lend","lost":"lose","sold":"sell",
  "shone":"shine","shot":"shoot","struck":"strike","swore":"swear","sworn":"swear","wore":"wear",
  "worn":"wear","wept":"weep","sat":"sit","said":"say","repaid":"repay","fought":"fight","sought":"seek",
  "hid":"hide","hidden":"hide","children":"child","men":"man","women":"woman","feet":"foot",
  "teeth":"tooth","mice":"mouse","geese":"goose","leaves":"leaf","wolves":"wolf","knives":"knife",
  "wives":"wife","loaves":"loaf","halves":"half","scarves":"scarf","shelves":"shelf"
};

/* ============================================================
   ПРИМЕРНАЯ ЧАСТОТНОСТЬ СЛОВ (грубая оценка по 4 уровням)
   Это не точная статистика, а приближённая прикидка «на глаз»:
   функциональные слова и базовая лексика — самые частые,
   книжная/узкая лексика из басни про лису — самая редкая,
   остальное — где-то по середине.
   ============================================================ */
const FREQ_TOP = new Set([
  "i","you","he","she","it","we","they","me","him","her","us","them","my","your","his","its","our","their",
  "a","an","the","this","that","these","those","some","any","every","each","all","other","another",
  "in","on","at","by","for","with","about","to","from","up","down","off","over","under","of","out","near",
  "and","but","or","so","yet","because","if","as","than",
  "be","have","do","will","would","can","could","may","might","must","should","shall",
  "not","no","yes","who","what","which","when","where","how","why",
  "go","get","make","take","see","know","think","come","give","find","want","use","work","say","look","ask","need","feel","try","call","tell",
  "day","time","way","year","man","woman","people","thing","life","world","hand","place","word","water",
  "good","bad","big","small","new","old","first","long","right","here","there","now","then",
  "very","more","most","much","many","just","only","also","one","two"
]);
const FREQ_COMMON = new Set([
  "house","home","school","food","friend","family","father","mother","sister","brother","child","baby",
  "money","book","music","color","weather","morning","evening","night","week","month","city","town",
  "street","room","door","window","table","chair","bed","car","bus","phone","letter","message",
  "walk","run","play","eat","drink","sleep","read","write","buy","sell","help","start","stop","open","close",
  "love","like","believe","remember","forget","understand","learn","teach","explain","decide","agree",
  "continue","change","move","turn","leave","arrive","stay","wait","talk","speak","listen","watch","show",
  "bring","send","receive","follow","lead","build","create","break","fix","clean","wash","cook","grow",
  "happy","sad","angry","tired","hungry","hot","cold","easy","hard","important","different","same",
  "free","busy","ready","sure","safe","dangerous","strong","weak","young","beautiful","nice","kind",
  "quiet","loud","clean","cheap","expensive","fast","slow","early","late","high","low","heavy","light",
  "full","empty","check","plan","piece","fruit","bread","egg","tea","coffee","breakfast","lunch","dinner",
  "park","tree","grass","sun","sky","rain","snow","wind","dog","cat","bird","fish","animal",
  "country","road","path","river","sea","mountain","forest","village","shop","store","market","price",
  "business","company","job","work","office","computer","internet","phone","email","video","photo",
  "doctor","teacher","student","worker","police","government","country","war","peace","law",
  "body","head","face","eye","ear","hand","arm","leg","foot","heart","health","pain",
  "sound","voice","color","shape","size","number","question","answer","problem","reason","idea",
  "true","false","public","private","social","important","possible","necessary","clear","strange",
  "guide","order","secret","stranger","owner","customer","product","service","education","technology",
  "skill","experience","knowledge","memory","dream","hope","fear","anger","joy","surprise","worry"
]);
const FREQ_RARE = new Set([
  "cleverness","astonishment","sympathy","territory","encounter","wisdom","repay","kindness","helpless",
  "desperate","confidently","memorize","wander","glow","dawn","shallow","distant","merely","unlike",
  "entire","truly","fur","claw","paw","oak","bush","wept","wisdom","beneath","cleverness","curiosity",
  "elderly","astonishment","situation","condition","instead","whatever","whichever","whomever",
  "predict","fully","shape","spend","screen","expert","skill","losing","replacing","truth","certain",
  "shrink","expand","hesitate","pause","relief","disappear","wonder","grind","narrow","wooden","shelf",
  "background","stranger","conversation","familiar","warmer","completely","businesses","connection",
  "lecture","famous","university","whatever","cannot","predict","yet","unlike","gold","kindness"
]);

function frequencyInfo(key){
  if(FREQ_TOP.has(key)) return {tier:1, bars:4, label:"Одно из самых частых слов в английском"};
  if(FREQ_COMMON.has(key)) return {tier:2, bars:3, label:"Частое, повседневное слово"};
  if(FREQ_RARE.has(key)) return {tier:4, bars:1, label:"Редкое или специализированное слово"};
  return {tier:3, bars:2, label:"Встречается умеренно часто"};
}

/* ============================================================
   СОСТОЯНИЕ И ХРАНИЛИЩЕ
   ============================================================ */
const STORAGE_KEY = "readfox-state";
const VIEW_SESSION_KEY = "readfox-view-session";
const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * MINUTE_MS;
const REVIEW_INTERVALS = [0, 20 * MINUTE_MS, DAY_MS, 3 * DAY_MS, 7 * DAY_MS, 14 * DAY_MS, 30 * DAY_MS];
const MAX_CUSTOM_TEXTS = 40;
const MAX_READER_CACHES = 16;
// Version 3 invalidates translations prepared before word-by-word alignment.
// Older batches could occasionally attach a neighbouring Russian fragment to
// the selected English word when a translator reordered several markers.
const READER_CACHE_VERSION = 3;
const CONTEXT_TRANSLATION_VERSION = 3;
const BACKUP_VERSION = 5;
const DEFAULT_SETTINGS = {voiceName:null, fontSize:19, theme:"light"};
const CACHE_ENGLISH_FUNCTION_WORDS = new Set([
  "a", "an", "the", "am", "is", "are", "was", "were", "be", "been", "being",
  "do", "does", "did", "have", "has", "had", "will", "would", "shall", "should",
  "can", "could", "may", "might", "must", "i", "you", "he", "she", "it", "we",
  "they", "me", "him", "her", "them", "us", "my", "your", "his", "its", "our",
  "their", "mine", "yours", "hers", "ours", "theirs", "someone", "somebody", "anyone",
  "anybody", "everyone", "everybody", "nobody", "nothing", "something", "anything",
  "everything", "this", "that", "these", "those", "who", "whom", "whose", "what", "which",
  "when", "where", "why", "how", "if", "then", "than", "because", "so", "while",
  "although", "though", "not", "no", "yes", "and", "or", "but", "of", "to", "in",
  "on", "at", "for", "from", "with", "by", "as"
]);
const CACHE_RUSSIAN_GRAMMATICAL_WORDS = new Set([
  "а", "без", "бы", "в", "ведь", "во", "для", "до", "же", "за", "и", "из", "или",
  "к", "как", "когда", "ли", "на", "над", "не", "ни", "но", "о", "об", "от", "по",
  "под", "при", "про", "с", "со", "у", "чтобы", "что", "это", "я", "меня", "мне",
  "мной", "мною", "ты", "тебя", "тебе", "тобой", "он", "его", "ему", "им", "она",
  "ее", "её", "ей", "ею", "оно", "мы", "нас", "нам", "нами", "вы", "вас", "вам",
  "вами", "они", "их", "ими", "себя", "себе", "собой"
]);
const CACHE_RUSSIAN_PERSONAL_PRONOUNS = new Set([
  "я", "меня", "мне", "мной", "мною", "ты", "тебя", "тебе", "тобой", "он", "его",
  "ему", "им", "она", "ее", "её", "ей", "ею", "оно", "мы", "нас", "нам", "нами",
  "вы", "вас", "вам", "вами", "они", "их", "ими", "себя", "себе", "собой"
]);
let state = {
  userWords:{},
  customTexts:[],
  readTextIds:[],
  readingDates:{},
  unfinished:[],
  readerTipSeen:false,
  archivedTextIds:[],
  readerCaches:{},
  contextTranslationVersion:CONTEXT_TRANSLATION_VERSION,
  settings:{...DEFAULT_SETTINGS}
};
let currentText = null;
let activeView = "home";
let currentFilter = "all";
let libraryView = "active";
let practiceQueue = [];
let practiceIndex = 0;
let practiceRevealed = false;
let practiceMode = "flashcards";
let quizQueue = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let saveTimer = null;
let storageWorks = null;   // null = ещё не проверяли, true/false — результат самопроверки
let storageBackend = null; // "claude" | "local" — какой механизм реально используется
let readerPreparationSerial = 0;
let readerPreparation = {
  textId:null,
  status:"idle",
  cached:0,
  phase:"translations",
  total:0,
  completed:0,
  transcriptionTotal:0,
  transcriptionCompleted:0,
  missing:0,
  error:""
};
let readerReadyStatusTimer = null;

function initialReviewState(status){
  const now = Date.now();
  if(status === "known") return {reviewLevel:3, nextReviewAt:now + 3 * DAY_MS, lastReviewedAt:null, reviewLapses:0};
  return {reviewLevel:0, nextReviewAt:now, lastReviewedAt:null, reviewLapses:0};
}

function normalizeReviewState(word){
  if(!word || typeof word !== "object") return;
  if(!Number.isFinite(word.reviewLevel)) word.reviewLevel = word.status === "known" ? 3 : 0;
  word.reviewLevel = Math.max(0, Math.min(REVIEW_INTERVALS.length - 1, word.reviewLevel));
  if(!Number.isFinite(word.nextReviewAt)) word.nextReviewAt = Number.isFinite(word.addedAt) ? word.addedAt : Date.now();
  if(!Number.isFinite(word.reviewLapses)) word.reviewLapses = 0;
  if(!Array.isArray(word.contexts)) word.contexts = word.example ? [word.example] : [];
  if(!word.contextTranslations || typeof word.contextTranslations !== "object" || Array.isArray(word.contextTranslations)){
    word.contextTranslations = {};
  }
  if(!word.contextSentenceTranslations || typeof word.contextSentenceTranslations !== "object" || Array.isArray(word.contextSentenceTranslations)){
    word.contextSentenceTranslations = {};
  }
  if(!word.contextMatchedFragments || typeof word.contextMatchedFragments !== "object" || Array.isArray(word.contextMatchedFragments)){
    word.contextMatchedFragments = {};
  }
}

function migrateAiContextTranslations(words, savedVersion){
  if(Number(savedVersion) >= CONTEXT_TRANSLATION_VERSION) return;
  Object.values(words || {}).forEach(word=>{
    if(!word || typeof word !== "object") return;
    if(word.translationSource === "ai") word.translation = "";
    word.contextTranslations = {};
    word.contextSentenceTranslations = {};
    word.contextMatchedFragments = {};
  });
}

function normalizeSettings(settings){
  const source = settings && typeof settings === "object" ? settings : {};
  const fontSize = Number(source.fontSize);
  return {
    voiceName:typeof source.voiceName === "string" ? source.voiceName : null,
    fontSize:Number.isFinite(fontSize) ? Math.max(15, Math.min(30, fontSize)) : DEFAULT_SETTINGS.fontSize,
    theme:source.theme === "dark" ? "dark" : "light"
  };
}

function readerTextFingerprint(text){
  const source = String(text && text.body || "");
  let hash = 2166136261;
  for(let index=0; index<source.length; index++){
    hash ^= source.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `${source.length}:${(hash >>> 0).toString(36)}`;
}

function isSuspiciousContextualFragment(english, russian){
  const englishKey = String(english || "").trim().toLocaleLowerCase("en").replace(/’/g, "'");
  if(CACHE_ENGLISH_FUNCTION_WORDS.has(englishKey)) return false;
  const englishWords = englishKey.match(/[a-z]+(?:'[a-z]+)*/g) || [];
  const russianWords = String(russian || "").toLocaleLowerCase("ru").match(/[а-яё]+(?:-[а-яё]+)*/g) || [];
  return englishWords.length === 1 && (
    (russianWords.length === 1 && CACHE_RUSSIAN_GRAMMATICAL_WORDS.has(russianWords[0]))
    || CACHE_RUSSIAN_PERSONAL_PRONOUNS.has(russianWords[0])
  );
}

function normalizeReaderCaches(caches, validIds = null){
  if(!caches || typeof caches !== "object" || Array.isArray(caches)) return {};
  const normalized = {};
  Object.entries(caches)
    .sort((a, b)=>(Number(b[1] && b[1].updatedAt) || 0) - (Number(a[1] && a[1].updatedAt) || 0))
    .slice(0, MAX_READER_CACHES)
    .forEach(([textId, cache])=>{
      if(typeof textId !== "string" || !textId || textId.length > 200 || (validIds && !validIds.has(textId))) return;
      if(!cache || typeof cache !== "object" || cache.version !== READER_CACHE_VERSION) return;
      if(typeof cache.fingerprint !== "string" || !Array.isArray(cache.sentences)) return;
      const sentences = [];
      cache.sentences.slice(0, 400).forEach(sentence=>{
        if(!sentence || typeof sentence !== "object") return;
        const source = typeof sentence.source === "string" ? sentence.source.trim().slice(0, 2000) : "";
        const translation = typeof sentence.translation === "string" ? sentence.translation.trim().slice(0, 3000) : "";
        if(!source || !translation || !sentence.words || typeof sentence.words !== "object" || Array.isArray(sentence.words)) return;
        const words = {};
        Object.entries(sentence.words).slice(0, 300).forEach(([wordKey, word])=>{
          if(!word || typeof word !== "object") return;
          const original = typeof word.word === "string" ? word.word.trim().slice(0, 240) : "";
          const wordTranslation = typeof word.translation === "string" ? word.translation.trim().slice(0, 500) : "";
          if(!original || !wordTranslation || isSuspiciousContextualFragment(original, wordTranslation)) return;
          words[String(wordKey).slice(0, 260)] = {
            word:original,
            translation:wordTranslation,
            matchedFragment:typeof word.matchedFragment === "string" ? word.matchedFragment.trim().slice(0, 500) : "",
            ipa:typeof word.ipa === "string" ? word.ipa.trim().slice(0, 120) : ""
          };
        });
        if(Object.keys(words).length) sentences.push({source, translation, words});
      });
      if(sentences.length){
        normalized[textId] = {
          version:READER_CACHE_VERSION,
          fingerprint:cache.fingerprint.slice(0, 100),
          updatedAt:Number.isFinite(cache.updatedAt) ? cache.updatedAt : Date.now(),
          sentences
        };
      }
    });
  return normalized;
}

function isReviewDue(word, now = Date.now()){
  normalizeReviewState(word);
  return word.nextReviewAt <= now;
}

function reviewDueLabel(word){
  normalizeReviewState(word);
  const remaining = word.nextReviewAt - Date.now();
  if(remaining <= 0) return "повторить сейчас";
  if(remaining < 60 * MINUTE_MS) return `повтор через ${Math.max(1, Math.ceil(remaining / MINUTE_MS))} мин`;
  if(remaining < DAY_MS) return `повтор через ${Math.ceil(remaining / (60 * MINUTE_MS))} ч`;
  return `повтор через ${Math.ceil(remaining / DAY_MS)} дн`;
}

function nextReviewSummary(){
  const words = Object.values(state.userWords);
  if(!words.length) return "Добавьте слова из текста, чтобы начать тренировку.";
  words.forEach(normalizeReviewState);
  const next = words.reduce((soonest, word)=>Math.min(soonest, word.nextReviewAt), Infinity);
  return next <= Date.now() ? "Есть слова для повторения." : reviewDueLabel({nextReviewAt:next, reviewLevel:0, reviewLapses:0, contexts:[]});
}

function mergeContexts(word, context){
  const values = [...(Array.isArray(word && word.contexts) ? word.contexts : []), word && word.example, context]
    .filter(Boolean).map(value=>value.trim()).filter(Boolean);
  return [...new Set(values)].slice(-12);
}

function recordReview(key, remembered, context){
  const word = state.userWords[key];
  if(!word) return;
  normalizeReviewState(word);
  const now = Date.now();
  if(remembered){
    word.reviewLevel = Math.min(word.reviewLevel + 1, REVIEW_INTERVALS.length - 1);
    word.nextReviewAt = now + REVIEW_INTERVALS[word.reviewLevel];
    if(word.reviewLevel >= 3) word.status = "known";
  } else {
    word.reviewLevel = 0;
    word.nextReviewAt = now + 20 * MINUTE_MS;
    word.reviewLapses++;
    word.status = "learning";
  }
  word.lastReviewedAt = now;
  if(context){
    word.lastQuizContext = context;
    word.contexts = mergeContexts(word, context);
  }
  saveState();
  refreshWordVisuals();
  updateStatsUI();
}

// window.storage существует только внутри артефактов Claude. Если его нет —
// значит, страница открыта отдельно от чата (как обычный файл/сайт), и можно
// смело использовать localStorage браузера, который в этом случае работает
// без всяких ограничений песочницы.
function hasClaudeStorage(){
  return typeof window.storage !== "undefined" && window.storage
    && typeof window.storage.get === "function" && typeof window.storage.set === "function";
}

async function loadState(){
  storageBackend = hasClaudeStorage() ? "claude" : "local";
  try{
    let raw = null;
    if(storageBackend === "claude"){
      const r = await window.storage.get(STORAGE_KEY, false);
      if(r) raw = r.value;
    } else {
      raw = localStorage.getItem(STORAGE_KEY);
    }
    if(raw){
      const parsed = JSON.parse(raw);
      state.userWords = parsed.userWords || {};
      migrateAiContextTranslations(state.userWords, parsed.contextTranslationVersion);
      state.contextTranslationVersion = CONTEXT_TRANSLATION_VERSION;
      state.customTexts = parsed.customTexts || [];
      state.unfinished = Array.isArray(parsed.unfinished) ? parsed.unfinished : [];
      state.readerTipSeen = parsed.readerTipSeen === true;
      state.readingDates = parsed.readingDates || {};
      state.readTextIds = parsed.readTextIds || [];
      state.archivedTextIds = Array.isArray(parsed.archivedTextIds) ? parsed.archivedTextIds : [];
      state.readerCaches = normalizeReaderCaches(parsed.readerCaches);
      state.settings = normalizeSettings(parsed.settings);
      Object.values(state.userWords).forEach(normalizeReviewState);
      cleanArchivedTextIds();
      cleanReaderCaches();
    }
  }catch(e){
    // ключа пока нет или хранилище недоступно — используем значения по умолчанию
  }
}

// Реальная самопроверка: пишем тестовое значение и сразу читаем его обратно.
// Так понятно, действительно ли хранилище работает в этом окружении,
// а не просто «не упало с ошибкой».
async function checkStorageWorks(){
  const probe = "probe-" + Date.now();
  try{
    if(storageBackend === "claude"){
      const setRes = await window.storage.set(STORAGE_KEY + "-probe", probe, false);
      if(!setRes){ storageWorks = false; return false; }
      const getRes = await window.storage.get(STORAGE_KEY + "-probe", false);
      storageWorks = !!(getRes && getRes.value === probe);
    } else {
      localStorage.setItem(STORAGE_KEY + "-probe", probe);
      storageWorks = localStorage.getItem(STORAGE_KEY + "-probe") === probe;
      localStorage.removeItem(STORAGE_KEY + "-probe");
    }
    return storageWorks;
  }catch(e){
    storageWorks = false;
    return false;
  }
}

function showToast(message, isError){
  const layer = document.getElementById("toastLayer");
  const el = document.createElement("div");
  el.className = "toast" + (isError ? " error" : "");
  el.textContent = message;
  layer.appendChild(el);
  setTimeout(()=>{ el.classList.add("out"); setTimeout(()=>el.remove(), 300); }, 2200);
}
function showStorageWarningBanner(){
  if(document.getElementById("storageWarning")) return;
  const banner = document.createElement("div");
  banner.id = "storageWarning";
  banner.className = "storage-warning";
  const msg = storageBackend === "claude"
    ? `Сохранение прямо в чате сейчас не работает. Самый надёжный вариант — скачайте файл и откройте его отдельно в браузере (не через чат): тогда сохранение пойдёт через localStorage и будет работать всегда. А пока используйте «Экспорт» в разделе «Мой словарь».`
    : `Браузер не разрешает сохранение на этой странице (например, включён режим приватного просмотра). Используйте «Экспорт» в разделе «Мой словарь», чтобы не потерять прогресс.`;
  banner.innerHTML = msg + ` <button id="dismissWarning" aria-label="Скрыть">✕</button>`;
  document.body.appendChild(banner);
  document.getElementById("dismissWarning").addEventListener("click", ()=>banner.remove());
}

// Сохраняет состояние немедленно, с одной повторной попыткой при сбое.
// Возвращает true/false — пригодилось для discreet-действий (добавление текста),
// где важно явно знать, прошло ли сохранение.
async function persistState(){
  const payload = JSON.stringify(state);
  if(storageBackend === "local"){
    try{ localStorage.setItem(STORAGE_KEY, payload); return true; }
    catch(e){ console.error("Ошибка сохранения ReadFox (localStorage):", e); return false; }
  }
  for(let attempt=0; attempt<2; attempt++){
    try{
      const result = await window.storage.set(STORAGE_KEY, payload, false);
      if(result) return true;
    }catch(e){
      console.error("Ошибка сохранения ReadFox (попытка " + (attempt+1) + "):", e);
    }
  }
  return false;
}

// Debounced-версия для частых, мелких изменений (например, клики по словам подряд).
// В отличие от прежней версии, теперь реально сообщает, если сохранение не удалось —
// раньше сбой просто уходил в консоль, и снаружи выглядело так, будто "ничего не сохраняется".
function saveState(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async ()=>{
    const ok = await persistState();
    if(!ok) showStorageWarningBanner();
  }, 250);
}

// Немедленная версия для редких, важных действий (добавление/удаление своего текста).
async function saveStateNow(){
  clearTimeout(saveTimer);
  const ok = await persistState();
  if(!ok) showStorageWarningBanner();
  return ok;
}

/* ============================================================
   ПОЛНАЯ РЕЗЕРВНАЯ КОПИЯ — переносит прогресс между доменами.
   ============================================================ */
function exportData(){
  const payload = {
    version:BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    app: "ReadFox",
    journey:window.ReadFoxAcademy?.exportState() || null,
    dialogue:window.ReadFoxDialogue?.exportState?.() || null,
    state
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().slice(0,10);
  a.href = url;
  a.download = "readfox-backup-" + stamp + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 1000);
  showToast("Весь прогресс сохранён в файл");
}

function stateFromBackup(data){
  if(!data || typeof data !== "object") throw new Error("Invalid backup");
  const source = data.state && typeof data.state === "object" ? data.state : data;
  const recognized = ["userWords", "customTexts", "readTextIds", "archivedTextIds", "readerCaches", "settings"]
    .some(key=>Object.prototype.hasOwnProperty.call(source, key));
  if(!recognized) throw new Error("Unknown backup format");

  const userWords = {};
  if(source.userWords && typeof source.userWords === "object" && !Array.isArray(source.userWords)){
    Object.entries(source.userWords).forEach(([key, word])=>{
      if(!key || key === "__proto__" || key === "constructor" || !word || typeof word !== "object") return;
      userWords[key] = word;
      normalizeReviewState(userWords[key]);
    });
  }
  migrateAiContextTranslations(userWords, source.contextTranslationVersion);

  const customTexts = Array.isArray(source.customTexts)
    ? source.customTexts.filter(text=>text && typeof text.id === "string" && typeof text.body === "string").slice(0, MAX_CUSTOM_TEXTS)
    : [];
  const validIds = new Set(TEXTS.concat(customTexts).map(text=>text.id));
  const readTextIds = Array.isArray(source.readTextIds)
    ? [...new Set(source.readTextIds.filter(id=>typeof id === "string" && validIds.has(id)))]
    : [];
  const archivedTextIds = Array.isArray(source.archivedTextIds)
    ? [...new Set(source.archivedTextIds.filter(id=>typeof id === "string" && validIds.has(id)))]
    : [];

  return {
    userWords,
    customTexts,
    readTextIds,
    unfinished:Array.isArray(source.unfinished) ? source.unfinished : [],
    readerTipSeen:source.readerTipSeen === true,
    readingDates:source.readingDates || {},
    archivedTextIds,
    readerCaches:normalizeReaderCaches(source.readerCaches, validIds),
    contextTranslationVersion:CONTEXT_TRANSLATION_VERSION,
    settings:normalizeSettings(source.settings)
  };
}

async function importDataFromFile(file){
  try{
    const text = await file.text();
    const data = JSON.parse(text);
    state = stateFromBackup(data); if(data.journey) window.ReadFoxAcademy?.importState(data.journey); if(data.dialogue) window.ReadFoxDialogue?.importState?.(data.dialogue);
    currentText = null;
    currentFilter = "all";
    libraryView = "active";
    practiceQueue = [];
    quizQueue = [];
    practiceIndex = 0;
    quizIndex = 0;
    applyTheme();
    applyFontSize();
    refreshWordVisuals();
    updateStatsUI();
    renderLibrary();
    renderDictionary();
    const ok = await saveStateNow();
    showToast(ok ? "Весь прогресс восстановлен" : "Файл прочитан, но браузер не сохранил прогресс", !ok);
  }catch(e){
    console.error("ReadFox backup import failed", e);
    showToast("Не удалось восстановить прогресс из этого файла", true);
  }
}

/* ============================================================
   ПОИСК СЛОВА В СЛОВАРЕ (с разбором форм)
   ============================================================ */
function candidatesFor(w){
  const out = [];
  if(w.endsWith("ies") && w.length>3) out.push(w.slice(0,-3)+"y");
  if(w.endsWith("oes") && w.length>3) out.push(w.slice(0,-2));
  if((w.endsWith("ses")||w.endsWith("xes")||w.endsWith("zes")||w.endsWith("ches")||w.endsWith("shes")) && w.length>4){
    out.push(w.slice(0,-2));
  }
  if(w.endsWith("s") && !w.endsWith("ss") && w.length>3) out.push(w.slice(0,-1));
  if(w.endsWith("ing") && w.length>4){
    const base = w.slice(0,-3);
    out.push(base+"e", base);
    if(base.length>=2 && base[base.length-1]===base[base.length-2] && !/[aeiou]/.test(base[base.length-1])){
      out.push(base.slice(0,-1));
    }
  }
  if(w.endsWith("ed") && w.length>3){
    const b1 = w.slice(0,-2);
    const b2 = w.slice(0,-1);
    out.push(b2, b1);
    if(b1.length>=2 && b1[b1.length-1]===b1[b1.length-2] && !/[aeiou]/.test(b1[b1.length-1])){
      out.push(b1.slice(0,-1));
    }
  }
  if(w.endsWith("er") && w.length>4) out.push(w.slice(0,-2));
  if(w.endsWith("est") && w.length>5) out.push(w.slice(0,-3));
  return out;
}

function lookupWord(token){ const localTranslation=window.ReadFoxLibrary?.word(token); if(localTranslation) return {key:token.toLowerCase(),translation:localTranslation};
  const w = token.toLowerCase();
  if(state.userWords[w]) return {key:w, translation:state.userWords[w].translation};
  if(BASE_DICT.hasOwnProperty(w)) return {key:w, translation:BASE_DICT[w]};
  if(IRREGULAR.hasOwnProperty(w)){
    const base = IRREGULAR[w];
    if(state.userWords[base]) return {key:base, translation:state.userWords[base].translation};
    if(BASE_DICT.hasOwnProperty(base)) return {key:base, translation:BASE_DICT[base]};
  }
  for(const c of candidatesFor(w)){
    let cc = c;
    if(IRREGULAR.hasOwnProperty(cc)) cc = IRREGULAR[cc];
    if(state.userWords[cc]) return {key:cc, translation:state.userWords[cc].translation};
    if(BASE_DICT.hasOwnProperty(cc)) return {key:cc, translation:BASE_DICT[cc]};
  }
  return null;
}

/* ============================================================
   РЕНДЕР ТЕКСТА С КЛИКАБЕЛЬНЫМИ СЛОВАМИ И КОНТЕКСТОМ
   ============================================================ */
function escapeHtml(s){
  return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}
const WORD_RE = /[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g;

function wordMatches(text){
  return Array.from(String(text || "").matchAll(WORD_RE));
}
function wordTokens(text){
  return wordMatches(text).map(match=>match[0]);
}

// Сюда складываются предложения текущего текста, чтобы по индексу
// можно было достать «контекст» для всплывающей подсказки.
let readerSentences = [];

function splitSentences(text){
  const out = [];
  const re = /[^.!?]*[.!?]+\s*|[^.!?]+$/g;
  let m;
  while((m = re.exec(text))){
    if(m[0].length === 0){ re.lastIndex++; continue; }
    out.push(m[0]);
  }
  return out.length ? out : [text];
}

function wordSpan(token, sIdx){
  const info = lookupWord(token);
  const key = info ? info.key : token.toLowerCase();
  const storedWord = state.userWords[key];
  const sentence = sIdx !== undefined && sIdx !== null ? readerSentences[sIdx] : null;
  const hasAiTranslation = storedWord && (
    (sentence && storedWord.contextTranslations && storedWord.contextTranslations[sentence])
    || (!sentence && storedWord.translationSource === "ai" && storedWord.translation)
  );
  let cls = "word";
  if(hasAiTranslation) cls += " w-hit";
  if(storedWord) cls += storedWord.status === "known" ? " w-known" : " w-learning";
  const sidxAttr = (sIdx !== undefined && sIdx !== null) ? ` data-sidx="${sIdx}"` : "";
  return `<span class="${cls}" tabindex="0" role="button" data-token="${escapeHtml(token)}"${sidxAttr}>${escapeHtml(token)}</span>`;
}
function buildSentenceHtml(sentence, sIdx){
  let html = "";
  let lastIndex = 0;
  for(const m of wordMatches(sentence)){
    html += escapeHtml(sentence.slice(lastIndex, m.index));
    html += wordSpan(m[0], sIdx);
    lastIndex = m.index + m[0].length;
  }
  html += escapeHtml(sentence.slice(lastIndex));
  return html;
}
// withContext=true пополняет readerSentences и проставляет каждому слову
// data-sidx, чтобы потом можно было показать предложение-контекст.
function buildLineHtml(line, withContext){
  if(!withContext){
    return buildSentenceHtml(line, null);
  }
  let html = "";
  for(const sentence of splitSentences(line)){
    readerSentences.push(sentence.trim());
    html += buildSentenceHtml(sentence, readerSentences.length - 1);
  }
  return html;
}
function renderReaderBody(text){
  readerSentences = [];
  return text.split(/\n+/).filter(p=>p.trim().length).map(p=>`<p>${buildLineHtml(p.trim(), true)}</p>`).join("");
}
function wordCount(text){
  return wordTokens(text).length;
}

/* ============================================================
   ВИДЫ (VIEWS) И НАВИГАЦИЯ
   ============================================================ */
function persistViewSession(){
  try{
    sessionStorage.setItem(VIEW_SESSION_KEY, JSON.stringify({
      view:activeView,
      textId:activeView === "reader" && currentText ? currentText.id : null,
      scrollY:Math.max(0, Math.round(window.scrollY || 0)),
      updatedAt:Date.now()
    }));
  }catch(e){ /* sessionStorage может быть закрыт настройками приватности */ }
}

function savedViewSession(){
  try{
    const saved = JSON.parse(sessionStorage.getItem(VIEW_SESSION_KEY) || "null");
    if(!saved || typeof saved !== "object") return null;
    if(!Number.isFinite(saved.updatedAt) || Date.now() - saved.updatedAt > 7 * DAY_MS) return null;
    return saved;
  }catch(e){
    return null;
  }
}

function restoreViewSession(){
  const saved = savedViewSession();
  if(!saved) return false;
  const scrollY = Number.isFinite(saved.scrollY) ? Math.max(0, saved.scrollY) : 0;
  if(saved.view === "reader" && typeof saved.textId === "string"){
    const text = allTexts().find(item=>item.id === saved.textId);
    if(!text) return false;
    openText(text);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      window.scrollTo({top:scrollY, behavior:"auto"});
      persistViewSession();
    }));
    return true;
  }
  if(saved.view === "dictionary"){
    showView("dictionary");
    renderDictionary();
  } else if(saved.view === "practice"){
    showView("practice");
    resetPracticeSession();
  } else {
    return false;
  }
  requestAnimationFrame(()=>{
    window.scrollTo({top:scrollY, behavior:"auto"});
    persistViewSession();
  });
  return true;
}

function showView(name){
  if(!document.querySelector('.view[data-view="'+name+'"]')) name = "home";
  if(name !== "practice" && practiceKeyHandler){ document.removeEventListener("keydown", practiceKeyHandler); practiceKeyHandler = null; }
  closeSettingsPanel();
  document.querySelectorAll(".view").forEach(v=>v.classList.add("hidden"));
  const target = document.querySelector(`.view[data-view="${name}"]`);
  if(target) target.classList.remove("hidden");
  activeView = target ? name : "home"; window.dispatchEvent(new CustomEvent("readfox:view", {detail:{view:activeView}}));
  document.querySelectorAll(".nav button[data-view]").forEach(b=>{
    b.classList.toggle("active", b.dataset.view===name); b.setAttribute("aria-current", b.dataset.view===name ? "page" : "false");
  });
  if(name==="library"){
    const text = resumableText(), button = document.getElementById("resumeRead");
    button.classList.toggle("hidden", !text);
    if(text) button.textContent = "Продолжить чтение · "+text.title;
  }
  hideTooltip();
  stopReading();
  window.scrollTo({top:0, behavior:"auto"});
  persistViewSession();
}

/* ============================================================
   СТАТИСТИКА
   ============================================================ */
function updateStatsUI(){
  const today = new Date().toDateString();
  const isToday = timestamp=>new Date(timestamp).toDateString()===today;
  const texts = Object.values(state.readingDates || {}).filter(isToday).length;
  const words = Object.values(state.userWords).filter(w=>isToday(w.addedAt)).length;
  document.getElementById("todayReading").textContent = `Сегодня · текстов: ${texts} · новых слов: ${words}`;
  const vals = Object.values(state.userWords);
  const learning = vals.filter(v=>v.status==="learning").length;
  const known = vals.filter(v=>v.status==="known").length;
  document.getElementById("statLearning").textContent = learning;
  document.getElementById("statKnown").textContent = known;
  document.getElementById("statLearningCount").textContent = learning;
  document.getElementById("statKnownCount").textContent = known;
  document.getElementById("statTextsCount").textContent = state.readTextIds.length; window.dispatchEvent(new Event("readfox:change"));
}

function allTexts(){
  return TEXTS.concat(state.customTexts);
}
function cleanArchivedTextIds(){
  const validIds = new Set(allTexts().map(text=>text.id));
  state.archivedTextIds = [...new Set(state.archivedTextIds)].filter(id=>validIds.has(id));
}
function cleanReaderCaches(){
  const validIds = new Set(allTexts().map(text=>text.id));
  state.readerCaches = normalizeReaderCaches(state.readerCaches, validIds);
}
function levelDotsHtml(level){
  const n = LEVEL_DOTS[level] || 0;
  let dots = "";
  for(let i=1;i<=3;i++) dots += `<span class="dot ${i<=n?'on':''}"></span>`;
  return dots;
}
function renderLibrary(){
  const grid = document.getElementById("libraryGrid");
  const archivedIds = new Set(state.archivedTextIds);
  const showingArchive = libraryView === "archive";
  const showingMine = libraryView === "mine";
  let visibleCount = 0;
  let html = "";
  TEXTS.forEach(t=>{
    if(showingMine || archivedIds.has(t.id) !== showingArchive) return;
    visibleCount++;
    html += `
    <div class="text-card" data-id="${t.id}" data-kind="built-in" data-cefr="${t.cefr || (t.level === "beginner" ? "A1" : t.level === "advanced" ? "B2" : "B1")}" tabindex="0" aria-label="Открыть текст ${escapeHtml(t.title)}">
      <div class="level">${levelDotsHtml(t.level)}<span>${t.cefr || LEVEL_LABEL[t.level]}${t.pairs ? " · с переводом" : ""}</span></div>
      <h3>${escapeHtml(t.title)}</h3>
      <p class="teaser">${escapeHtml(t.teaser)}</p>
      <div class="row">
        <span class="meta">${wordCount(t.body)} слов</span>
        <span class="text-card-actions">
          ${showingArchive ? `<button class="restore" data-restore="${t.id}">Вернуть</button>` : ""}
          <button class="go" data-open="${t.id}">Читать →</button>
        </span>
      </div>
    </div>`;
  });
  state.customTexts.forEach(t=>{
    const archived = archivedIds.has(t.id);
    if(showingArchive ? !archived : (!showingMine || archived)) return;
    visibleCount++;
    const textLevel = LEVEL_LABEL[t.level] ? t.level : "custom";
    const textLabel = textLevel === "custom" ? LEVEL_LABEL.custom : `${LEVEL_LABEL[textLevel]} · Мой текст`;
    html += `
    <div class="text-card" data-id="${t.id}" data-kind="custom" tabindex="0" aria-label="Открыть текст ${escapeHtml(t.title)}">
      <div class="level">${levelDotsHtml(textLevel)}<span>${textLabel}</span></div>
      <h3>${escapeHtml(t.title)}</h3>
      <p class="teaser">${escapeHtml(t.teaser || "Текст, который вы добавили сами.")}</p>
      <div class="row">
        <span class="meta">${wordCount(t.body)} слов</span>
        <span class="text-card-actions">
          ${showingArchive
            ? `<button class="restore" data-restore="${t.id}">Вернуть</button>`
            : `<button class="del" data-del="${t.id}">Удалить</button>`}
          <button class="go" data-open="${t.id}">Читать →</button>
        </span>
      </div>
    </div>`;
  });
  if(showingMine) html += `
    <div class="text-card add-own" id="addOwnCard" role="button" tabindex="0" aria-label="Создать свой текст">
      <div>
        <div style="font-size:28px;margin-bottom:6px;">＋</div>
        <button id="addOwnBtn" type="button">Создать текст</button>
      </div>
    </div>`;
  if(showingArchive && visibleCount === 0){
    html = `<div class="empty-state library-empty">Архив пока пуст.</div>`;
  } else if(!showingArchive && !showingMine && visibleCount === 0){
    html = `<div class="empty-state library-empty">Все тексты прочитаны. Они находятся в архиве.</div>`;
  }
  grid.innerHTML = html; window.dispatchEvent(new Event("readfox:library-render"));
  document.getElementById("archiveCount").textContent = state.archivedTextIds.length;
  document.getElementById("myTextsCount").textContent =
    state.customTexts.filter(text=>!archivedIds.has(text.id)).length;
  document.querySelectorAll("[data-library-view]").forEach(tab=>{
    const active = tab.dataset.libraryView === libraryView;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  function openCardText(card){
    const id = card.dataset.id;
    const t = allTexts().find(x=>x.id===id);
    if(t) openText(t);
  }

  grid.querySelectorAll(".text-card[data-id]").forEach(card=>{
    card.addEventListener("click", (e)=>{
      if(e.target.closest("button")) return;
      openCardText(card);
    });
    card.addEventListener("keydown", (e)=>{
      if(e.target.closest("button")) return;
      if(e.key === "Enter" || e.key === " "){
        e.preventDefault();
        openCardText(card);
      }
    });
  });

  grid.querySelectorAll("[data-open]").forEach(btn=>{
    btn.addEventListener("click", (e)=>{
      e.stopPropagation();
      const card = btn.closest(".text-card[data-id]");
      if(card) openCardText(card);
    });
  });
  grid.querySelectorAll("[data-del]").forEach(btn=>{
    btn.addEventListener("click", async (e)=>{
      e.stopPropagation();
      const id = btn.dataset.del;
      state.customTexts = state.customTexts.filter(x=>x.id!==id);
      state.readTextIds = state.readTextIds.filter(textId=>textId!==id);
      state.archivedTextIds = state.archivedTextIds.filter(textId=>textId!==id);
      if(state.readerCaches) delete state.readerCaches[id];
      renderLibrary();
      updateStatsUI();
      const ok = await saveStateNow();
      if(!ok) showToast("Не удалось сохранить изменения. Проверьте соединение.", true);
    });
  });
  grid.querySelectorAll("[data-restore]").forEach(btn=>{
    btn.addEventListener("click", async (e)=>{
      e.stopPropagation();
      state.archivedTextIds = state.archivedTextIds.filter(id=>id !== btn.dataset.restore);
      renderLibrary();
      await saveStateNow();
      showToast("Текст возвращён из архива");
    });
  });
  const addOwnCard = document.getElementById("addOwnCard");
  const openCreator = ()=>toggleCustomForm(true);
  document.getElementById("addOwnBtn")?.addEventListener("click", (event)=>{
    event.stopPropagation();
    openCreator();
  });
  addOwnCard?.addEventListener("click", openCreator);
  addOwnCard?.addEventListener("keydown", (event)=>{
    if(event.key === "Enter" || event.key === " "){
      event.preventDefault();
      openCreator();
    }
  });
}

const TEXT_GENERATOR_PROFILES = [
  {
    keywords:["утро","распоряд","morning","routine"],
    title:"A Calm Morning",
    topic:"morning routines",
    intro:"A calm morning can influence the rest of the day",
    action:"prepare my clothes and breakfast the night before",
    challenge:"I do not always wake up at the time I planned",
    response:"keep the routine simple instead of trying to do everything",
    detail:"A glass of water, a light breakfast, and a short walk help me feel awake",
    outcome:"I begin the day with more energy and less stress",
    social:"Everyone has a different schedule, so a useful routine must fit real life"
  },
  {
    keywords:["работ","офис","карьер","work","job","office"],
    title:"A Productive Day at Work",
    topic:"daily work",
    intro:"A productive workday depends on clear priorities rather than constant activity",
    action:"write down three important tasks before I open my messages",
    challenge:"Unexpected questions and small problems can interrupt the plan",
    response:"finish one useful task before moving to the next one",
    detail:"Short breaks and honest conversations with colleagues make difficult days easier",
    outcome:"I finish work with a clearer mind and more time for my personal life",
    social:"Good teamwork grows when people share information and respect each other's time"
  },
  {
    keywords:["путеше","поезд","отпуск","travel","trip","holiday","vacation"],
    title:"A Trip to a New Place",
    topic:"travelling",
    intro:"Travelling gives people a chance to notice how differently everyday life can work",
    action:"check the route, the weather, and the most important documents before I leave",
    challenge:"Delays and changes can appear even when the trip is carefully planned",
    response:"stay flexible and keep the essential information close",
    detail:"New streets, local food, and short conversations often become the best memories",
    outcome:"I return home more confident and curious about the world",
    social:"A respectful traveller observes local habits instead of expecting everything to feel familiar"
  },
  {
    keywords:["еда","готов","ресторан","food","cook","cooking","restaurant"],
    title:"Cooking at Home",
    topic:"home cooking",
    intro:"Cooking at home can turn an ordinary evening into a useful and relaxing experience",
    action:"choose a simple recipe and prepare all the ingredients first",
    challenge:"Sometimes an ingredient is missing or the meal takes longer than expected",
    response:"replace it with something similar and learn from the result",
    detail:"Fresh vegetables, basic spices, and careful timing can improve even a simple dish",
    outcome:"I eat more thoughtfully and become more confident in the kitchen",
    social:"Sharing a homemade meal is also an easy way to spend time with other people"
  },
  {
    keywords:["дом","квартир","уборк","home","house","apartment","cleaning"],
    title:"Making Home Comfortable",
    topic:"life at home",
    intro:"A comfortable home is created by small habits rather than expensive objects",
    action:"put things back in their place and clean one area at a time",
    challenge:"Busy days can quickly create disorder and make simple tasks feel tiring",
    response:"spend ten focused minutes on the room that needs the most attention",
    detail:"Good light, fresh air, and a clear table can completely change the atmosphere",
    outcome:"My home feels calmer and it becomes easier to rest or concentrate",
    social:"People who share a home need simple agreements about chores and personal space"
  },
  {
    keywords:["здоров","спорт","врач","сон","health","sport","exercise","sleep"],
    title:"A Healthy Everyday Routine",
    topic:"everyday health",
    intro:"Good health is usually supported by ordinary choices repeated over time",
    action:"move regularly, drink enough water, and protect my sleep schedule",
    challenge:"Motivation changes, especially after a stressful or very busy day",
    response:"choose a smaller action that I can realistically complete",
    detail:"A short walk or an earlier bedtime can be more useful than an ambitious plan that lasts one day",
    outcome:"I notice steadier energy and recover more easily from difficult weeks",
    social:"Healthy habits become easier when friends and family respect and support them"
  },
  {
    keywords:["покуп","магазин","деньг","shopping","shop","money","budget"],
    title:"Shopping with a Plan",
    topic:"shopping",
    intro:"Shopping becomes easier when a person knows what is necessary before entering a store",
    action:"make a short list and compare the price with the quality",
    challenge:"Bright offers and discounts can make unnecessary things look attractive",
    response:"pause and ask whether I will really use the item",
    detail:"Checking what is already at home prevents waste and saves both time and money",
    outcome:"I make calmer decisions and feel less regret after buying something",
    social:"A sensible budget still leaves room for occasional treats and enjoyable experiences"
  },
  {
    keywords:["учеб","школ","англий","язык","study","school","english","language"],
    title:"Learning a Little Every Day",
    topic:"learning",
    intro:"Regular practice is more powerful than a long study session once a month",
    action:"choose one clear goal and work on it for a short period every day",
    challenge:"Progress can feel slow when new information does not stay in memory immediately",
    response:"review it in a new context and notice what has already improved",
    detail:"Reading, listening, and using new words in personal examples create stronger connections",
    outcome:"I become more confident because the subject feels familiar instead of overwhelming",
    social:"Learning with other people can provide useful feedback and fresh ideas"
  },
  {
    keywords:["технолог","телефон","интернет","компьют","technology","phone","internet","computer"],
    title:"Technology in Daily Life",
    topic:"everyday technology",
    intro:"Technology saves time, but it also competes for our attention",
    action:"use digital tools for a clear purpose and turn off unnecessary notifications",
    challenge:"It is easy to open one application and lose much more time than expected",
    response:"set simple limits and keep the phone away during focused work",
    detail:"Useful technology should reduce repeated effort without controlling every quiet moment",
    outcome:"I feel more present and still benefit from the tools I need",
    social:"People need shared rules about phones during meals, meetings, and conversations"
  },
  {
    keywords:["семь","друз","отношен","family","friend","relationship"],
    title:"Time with Family and Friends",
    topic:"personal relationships",
    intro:"Strong relationships are built through attention, honesty, and ordinary shared moments",
    action:"ask real questions and listen without preparing my answer too quickly",
    challenge:"Different schedules and opinions can create distance or misunderstanding",
    response:"speak calmly about the problem and look for a practical compromise",
    detail:"A short message, a walk, or a simple meal together can maintain an important connection",
    outcome:"I understand other people better and feel more supported myself",
    social:"Respect includes giving others both reliable help and enough personal space"
  },
  {
    keywords:["город","транспорт","автобус","метро","city","transport","bus","train"],
    title:"Moving Around the City",
    topic:"city transport",
    intro:"Moving around a city requires a balance between speed, cost, and comfort",
    action:"check the route in advance and leave a little extra time",
    challenge:"Traffic, crowded vehicles, and sudden delays can change the journey",
    response:"use an alternative route and remain patient with other passengers",
    detail:"Walking part of the way can reveal useful shops, quiet streets, and new places",
    outcome:"I arrive with less stress and understand the city more clearly",
    social:"Public transport works better when passengers respect queues, seats, and shared space"
  },
  {
    keywords:["хобби","музык","книг","фильм","hobby","music","book","film","movie"],
    title:"Making Time for a Hobby",
    topic:"free-time activities",
    intro:"A hobby gives the mind a different kind of work and makes daily life more varied",
    action:"reserve a small period of time and remove the usual distractions",
    challenge:"It can be difficult to begin when work or household tasks feel more urgent",
    response:"start with ten minutes instead of waiting for a perfect free evening",
    detail:"Regular practice brings more enjoyment because small skills gradually become visible",
    outcome:"I return to other responsibilities with better focus and a lighter mood",
    social:"A shared hobby can introduce people who might never meet in ordinary circumstances"
  }
];


const AI_LIMIT_MESSAGE = "Лимит ИИ временно исчерпан. Попробуйте позже.";
let aiLimitHitAt = 0;
function aiRequestError(response, data, fallback){
  const limited = response.status === 429;
  if(limited) aiLimitHitAt = Date.now();
  const error = new Error(limited ? AI_LIMIT_MESSAGE : data && data.error ? data.error : fallback);
  if(limited) error.code = "ai-limit";
  else if(data && data.code) error.code = data.code;
  return error;
}
function aiTranslationErrorText(){
  return Date.now() - aiLimitHitAt < 60000 ? AI_LIMIT_MESSAGE : "Не удалось получить AI-перевод.";
}

function aiGeneratorEndpoint(){
  const configured = window.READFOX_CONFIG && window.READFOX_CONFIG.aiGeneratorEndpoint;
  return typeof configured === "string" ? configured.trim() : "";
}
function aiTranslatorEndpoint(){
  const endpoint = aiGeneratorEndpoint();
  return /\/generate\/?$/i.test(endpoint) ? endpoint.replace(/\/generate\/?$/i, "/translate") : "";
}
function aiTextPreparationEndpoint(){
  const endpoint = aiGeneratorEndpoint();
  return /\/generate\/?$/i.test(endpoint) ? endpoint.replace(/\/generate\/?$/i, "/prepare-text") : "";
}
function generatorLevelCode(level){
  if(level === "beginner") return "A1-A2";
  if(level === "advanced") return "B2";
  return "B1";
}

function generatorVocabularyEntries(limit = Infinity){
  return Object.entries(state.userWords)
    .filter(([key, word])=>key && word && word.status === "learning" && /[a-z]/i.test(key))
    .map(([key, word])=>{
      normalizeReviewState(word);
      return {key, word};
    })
    .sort((a, b)=>a.word.nextReviewAt - b.word.nextReviewAt || a.word.addedAt - b.word.addedAt)
    .slice(0, limit);
}

function generatorProfileFor(topic){
  const normalized = topic.toLowerCase();
  return TEXT_GENERATOR_PROFILES.find(profile=>
    profile.keywords.some(keyword=>normalized.includes(keyword))
  ) || null;
}
function titleCaseTopic(topic){
  return topic.trim().replace(/\s+/g, " ").split(" ").map(word=>
    word ? word[0].toUpperCase() + word.slice(1).toLowerCase() : ""
  ).join(" ");
}
function generatorSeed(text){
  let hash = Date.now() % 100000;
  for(let i=0;i<text.length;i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return hash;
}
function generatorChoice(items, seed, offset){
  return items[(seed + offset * 17) % items.length];
}
async function translateGeneratorTopicWithAi(topic){
  const endpoint = aiTranslatorEndpoint();
  if(!endpoint) throw new Error("AI translation endpoint is not configured");
  const response = await fetchWithTimeout(endpoint, 45000, {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({topic})
  });
  let data = null;
  try{ data = await response.json(); }catch(e){ /* handled below */ }
  if(!response.ok){
    throw aiRequestError(response, data, `Translation request failed: ${response.status}`);
  }
  const translated = data && typeof data.translatedTopic === "string"
    ? data.translatedTopic.trim().replace(/[.!?]+$/g, "")
    : "";
  if(!translated || !/[a-z]/i.test(translated) || /[а-яё]/i.test(translated)){
    throw new Error("AI returned an invalid topic translation");
  }
  return translated;
}
function buildGeneratedStudyText(profile, level, seed){
  const insight = generatorChoice([
    "Small changes are easier to repeat, and repeated actions usually matter more than a perfect beginning",
    "The most useful plan is not the most impressive one, but the one that can survive an ordinary busy day",
    "Paying attention to real experience helps people adjust their habits instead of blaming themselves"
  ], seed, 1);
  const reflection = generatorChoice([
    "This makes the subject practical rather than theoretical",
    "As a result, the experience becomes easier to understand and manage",
    "That perspective helps me notice progress that would otherwise be easy to miss"
  ], seed, 2);
  const closing = generatorChoice([
    "The goal is not to control every detail, but to make thoughtful choices more often",
    "In the long term, consistency creates a stronger result than occasional enthusiasm",
    "For me, improvement begins when a useful idea becomes part of a normal day"
  ], seed, 3);

  if(level === "beginner"){
    return `${profile.intro}. This topic is part of everyday life. Small choices can make a big difference.

I usually ${profile.action}. ${profile.challenge}. When this happens, I try to ${profile.response}. ${profile.detail}.

${profile.outcome}. ${profile.social}. I want to improve this part of my life one small step at a time.`;
  }
  if(level === "advanced"){
    return `${profile.intro}. What makes ${profile.topic} interesting is the relationship between personal choice and circumstances that cannot always be controlled. ${insight}.

On an ordinary day, I ${profile.action}. Nevertheless, ${profile.challenge.charAt(0).toLowerCase() + profile.challenge.slice(1)}. Rather than abandoning the plan completely, I try to ${profile.response}. ${profile.detail}. ${reflection}.

${profile.outcome}. At the same time, ${profile.social.charAt(0).toLowerCase() + profile.social.slice(1)}. This balance matters because individual habits also influence the people and places around us. ${closing}.`;
  }
  return `${profile.intro}. This part of life may look ordinary, but it can affect the way people use their time, attention, and energy. ${insight}.

On a normal day, I ${profile.action}. However, ${profile.challenge.charAt(0).toLowerCase() + profile.challenge.slice(1)}. When the plan changes, I try to ${profile.response}. ${profile.detail}. ${reflection}.

${profile.outcome}. ${profile.social}. The routine is not perfect, but it becomes more useful when I review what worked and change what did not. ${closing}.`;
}
async function generateLocalStudyText(topic, level){
  let profile = generatorProfileFor(topic);
  if(!profile){
    const englishTopic = /[a-z]/i.test(topic) && !/[а-яё]/i.test(topic) ? topic : "an everyday subject";
    profile = {
      title: englishTopic === "an everyday subject" ? "An Everyday Topic" : titleCaseTopic(englishTopic),
      topic: englishTopic.toLowerCase(),
      intro:`The subject of ${englishTopic.toLowerCase()} becomes clearer when it is connected to everyday experience`,
      action:"observe one real example and write down the most important details",
      challenge:"New questions often appear when I compare an idea with real life",
      response:"look for reliable information and consider more than one point of view",
      detail:"A concrete example makes difficult vocabulary and abstract ideas easier to remember",
      outcome:"I understand the subject more deeply and can explain it in my own words",
      social:"Discussing the topic with another person can reveal details that one reader may overlook"
    };
  }
  const seed = generatorSeed(topic + level);
  const body = buildGeneratedStudyText(profile, level, seed);
  return {
    title:profile.title,
    body,
    teaser:(body.match(/^[^.!?]+[.!?]/) || [body])[0].trim(),
    source:"local"
  };
}

async function generateAiStudyText(topic, level, options = {}){
  const endpoint = aiGeneratorEndpoint();
  if(!endpoint) throw new Error("AI endpoint is not configured");
  const mode = options.mode === "words" ? "words" : "topic";
  const words = Array.isArray(options.words) ? options.words.slice(0, 8) : [];
  let translatedTopic = "";
  let requestTopic = topic;
  if(mode === "topic" && /[а-яё]/i.test(topic)){
    try{
      translatedTopic = await translateGeneratorTopicWithAi(topic);
    }catch(aiTranslationError){
      const error = new Error("The Russian topic could not be translated");
      error.code = "topic-translation";
      error.cause = aiTranslationError;
      throw error;
    }
    requestTopic = translatedTopic;
  }
  const response = await fetchWithTimeout(endpoint, 45000, {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({topic:requestTopic, originalTopic:topic, level:generatorLevelCode(level), mode, words})
  });
  let data = null;
  try{ data = await response.json(); }catch(e){ /* ниже покажем общую ошибку */ }
  if(!response.ok){
    throw aiRequestError(response, data, `AI request failed: ${response.status}`);
  }
  const title = data && typeof data.title === "string" ? data.title.trim() : "";
  const body = data && typeof data.body === "string" ? data.body.trim() : "";
  if(!title || wordCount(body) < 80){
    throw new Error("AI returned an incomplete text");
  }
  return {
    title,
    body,
    teaser:(body.match(/^[^.!?]+[.!?]/) || [body])[0].trim(),
    source:"ai",
    mode,
    requestedWords:words,
    translatedTopic
  };
}

async function generateStudyText(topic, level, options = {}){
  const mode = options.mode === "words" ? "words" : "topic";
  if(aiGeneratorEndpoint()){
    return generateAiStudyText(topic, level, options);
  }
  if(mode === "words") throw new Error("AI endpoint is not configured");
  const local = await generateLocalStudyText(topic, level);
  local.warning = "ИИ-сервис ещё не подключён. Создан локальный черновик.";
  return local;
}

function closeCustomForm(){
  const wrap = document.getElementById("customFormWrap");
  wrap.classList.add("hidden");
  wrap.innerHTML = "";
}
async function saveCustomText({title, body, level, generated, generatorSource, topic, translatedTopic, generatorWords, openAfter}){
  const obj = {
    id:"custom-" + Date.now(),
    title:title.trim() || "Мой текст",
    level:LEVEL_LABEL[level] ? level : "custom",
    teaser:(body.match(/^[^.!?]+[.!?]/) || ["Текст, который вы добавили сами."])[0].trim(),
    body:body.trim(),
    generated:!!generated,
    generatorSource:generatorSource || "",
    generatorTopic:topic || "",
    generatorTranslatedTopic:translatedTopic || "",
    generatorWords:Array.isArray(generatorWords) ? generatorWords.slice(0, 8) : [],
    createdAt:Date.now()
  };
  state.customTexts.unshift(obj);
  if(state.customTexts.length > MAX_CUSTOM_TEXTS) state.customTexts.length = MAX_CUSTOM_TEXTS;
  libraryView = "mine";
  const ok = await saveStateNow();
  closeCustomForm();
  renderLibrary();
  if(openAfter) openText(obj);
  else document.getElementById("libraryGrid").scrollIntoView({behavior:"smooth", block:"start"});
  showToast(ok ? "Текст сохранён в «Мои тексты»" : "Текст добавлен, но сохранить его не удалось.", !ok);
}

function toggleCustomForm(forceOpen = false){
  const wrap = document.getElementById("customFormWrap");
  if(!forceOpen && !wrap.classList.contains("hidden")){
    closeCustomForm();
    return;
  }
  const vocabularyEntries = generatorVocabularyEntries(40);
  const vocabularyOptions = vocabularyEntries.length
    ? vocabularyEntries.map(({key}, index)=>`
        <label class="generator-word-option" title="${escapeHtml(key)}">
          <input type="checkbox" data-generator-word value="${escapeHtml(key)}" ${index < 5 ? "checked" : ""}>
          <span>${escapeHtml(key)}</span>
        </label>`).join("")
    : `<div class="generator-word-empty">В словаре пока нет слов со статусом «в изучении».</div>`;
  wrap.classList.remove("hidden");
  wrap.innerHTML = `
    <div class="custom-form">
      <div class="custom-form-head">
        <h3>Создать текст</h3>
        <button class="custom-form-close" id="customCancel" type="button" aria-label="Закрыть">×</button>
      </div>
      <div class="custom-mode-tabs" role="tablist" aria-label="Способ создания текста">
        <button class="active" type="button" data-custom-mode="generator" role="tab" aria-selected="true">Генератор</button>
        <button type="button" data-custom-mode="manual" role="tab" aria-selected="false">Вставить текст</button>
      </div>

      <div id="generatorTextPanel">
        <div class="custom-mode-tabs generator-type-tabs" role="tablist" aria-label="Основа текста">
          <button class="active" type="button" data-generator-mode="topic" role="tab" aria-selected="true">По теме</button>
          <button type="button" data-generator-mode="words" role="tab" aria-selected="false">По словам</button>
        </div>
        <div class="generator-fields" id="generatorInputFields">
          <div id="generatorTopicField">
            <label for="generatorTopic">Тема</label>
            <div class="topic-options">${["Первый день в школе","Поездка к морю","В кафе"].map(topic=>`<button type="button" class="btn secondary" data-topic="${topic}">${topic}</button>`).join("")}</div>
            <input id="generatorTopic" type="text" maxlength="120" placeholder="Например: поездка к морю или путешествие во времени">
          </div>
          <div>
            <label for="generatorLevel">Уровень</label>
            <select id="generatorLevel">
              <option value="beginner">A1–A2</option>
              <option value="intermediate">B1</option>
              <option value="advanced">B2</option>
            </select>
          </div>
        </div>
        <div class="generator-word-panel hidden" id="generatorWordPanel">
          <label>Слова для текста</label>
          <div class="generator-word-list">${vocabularyOptions}</div>
        </div>
        <div class="generator-actions">
          <button class="btn" id="generateTextBtn" type="button">Сгенерировать</button>
          <span class="generator-note" id="generatorStatus" role="status" aria-live="polite"></span>
        </div>
        <div class="generated-preview hidden" id="generatedPreview">
          <span class="generated-badge" id="generatedBadge">Черновик</span>
          <label for="generatedTitle">Название</label>
          <input id="generatedTitle" type="text" maxlength="100">
          <label for="generatedBody">Текст</label>
          <textarea id="generatedBody"></textarea>
          <div class="actions">
            <button class="btn secondary" id="saveGeneratedBtn" type="button">Сохранить</button>
            <button class="btn" id="readGeneratedBtn" type="button">Сохранить и читать</button>
          </div>
        </div>
      </div>

      <div class="manual-text-panel hidden" id="manualTextPanel">
        <div class="generator-fields">
          <div>
            <label for="manualTitle">Название</label>
            <input id="manualTitle" type="text" maxlength="100" placeholder="Например: Статья из блога">
          </div>
          <div>
            <label for="manualLevel">Уровень</label>
            <select id="manualLevel">
              <option value="custom" selected>Не указан</option>
              <option value="beginner">A1–A2</option>
              <option value="intermediate">B1</option>
              <option value="advanced">B2</option>
            </select>
          </div>
        </div>
        <label for="manualBody">Текст на английском</label>
        <textarea id="manualBody" placeholder="Вставьте английский текст"></textarea>
        <div class="actions">
          <button class="btn secondary" id="saveManualBtn" type="button">Сохранить</button>
          <button class="btn" id="readManualBtn" type="button">Сохранить и читать</button>
        </div>
      </div>
    </div>`;
  const level = window.ReadFoxAcademy?.getLevel() || "A1";
  document.getElementById("generatorLevel").value = level==="B1" ? "intermediate" : ["A1","A2"].includes(level) ? "beginner" : "advanced";
  wrap.querySelectorAll("[data-topic]").forEach(button=>button.onclick=()=>{
    const input = document.getElementById("generatorTopic");
    input.value = button.dataset.topic;
    input.focus();
  });
  document.getElementById("customCancel").addEventListener("click", closeCustomForm);
  let currentGeneratorSource = "local";
  let currentGeneratorMode = "topic";
  let lastGeneratedMode = "topic";
  let currentGeneratorWords = [];
  let currentTranslatedTopic = "";
  document.querySelectorAll("[data-custom-mode]").forEach(button=>{
    button.addEventListener("click", ()=>{
      const generatorMode = button.dataset.customMode === "generator";
      document.getElementById("generatorTextPanel").classList.toggle("hidden", !generatorMode);
      document.getElementById("manualTextPanel").classList.toggle("hidden", generatorMode);
      document.querySelectorAll("[data-custom-mode]").forEach(tab=>{
        const active = tab === button;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      (generatorMode ? document.getElementById("generatorTopic") : document.getElementById("manualTitle")).focus();
    });
  });

  document.querySelectorAll("[data-generator-mode]").forEach(button=>{
    button.addEventListener("click", ()=>{
      currentGeneratorMode = button.dataset.generatorMode === "words" ? "words" : "topic";
      const wordsMode = currentGeneratorMode === "words";
      document.getElementById("generatorTopicField").classList.toggle("hidden", wordsMode);
      document.getElementById("generatorWordPanel").classList.toggle("hidden", !wordsMode);
      document.getElementById("generatorInputFields").classList.toggle("words-mode", wordsMode);
      document.querySelectorAll("[data-generator-mode]").forEach(tab=>{
        const active = tab === button;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      if(!wordsMode) document.getElementById("generatorTopic").focus();
    });
  });
  document.querySelectorAll("[data-generator-word]").forEach(input=>{
    input.addEventListener("change", ()=>{
      const checked = document.querySelectorAll("[data-generator-word]:checked");
      if(checked.length > 8){
        input.checked = false;
        document.getElementById("generatorStatus").textContent = "Можно выбрать не больше 8 слов.";
      } else {
        document.getElementById("generatorStatus").textContent = "";
      }
    });
  });

  document.getElementById("generateTextBtn").addEventListener("click", async ()=>{
    const topicInput = document.getElementById("generatorTopic");
    const topic = topicInput.value.trim();
    const selectedWords = [...document.querySelectorAll("[data-generator-word]:checked")]
      .map(input=>input.value);
    if(currentGeneratorMode === "topic" && !topic){
      topicInput.focus();
      return;
    }
    if(currentGeneratorMode === "words" && selectedWords.length < 2){
      document.getElementById("generatorStatus").textContent = "Выберите хотя бы 2 слова.";
      return;
    }
    const level = document.getElementById("generatorLevel").value;
    const button = document.getElementById("generateTextBtn");
    const status = document.getElementById("generatorStatus");
    const requestedWords = currentGeneratorMode === "words"
      ? selectedWords
      : generatorVocabularyEntries(8).map(entry=>entry.key);
    const requestMode = currentGeneratorMode;
    button.disabled = true;
    button.textContent = "Создаём…";
    status.textContent = "";
    try{
      const generated = await generateStudyText(requestMode === "topic" ? topic : "", level, {
        mode:requestMode,
        words:requestedWords
      });
      document.getElementById("generatedTitle").value = generated.title;
      document.getElementById("generatedBody").value = generated.body;
      currentGeneratorSource = generated.source;
      lastGeneratedMode = requestMode;
      currentGeneratorWords = requestedWords;
      currentTranslatedTopic = generated.translatedTopic || "";
      const basisLabel = requestMode === "words" ? ` · ${requestedWords.length} слов` : "";
      const translationLabel = currentTranslatedTopic ? " · тема переведена" : "";
      document.getElementById("generatedBadge").textContent =
        `${generated.source === "ai" ? "ИИ" : "Локально"}${basisLabel}${translationLabel} · ${level === "beginner" ? "A1–A2" : level === "advanced" ? "B2" : "B1"}`;
      status.textContent = generated.warning || "";
      document.getElementById("generatedPreview").classList.remove("hidden");
      button.textContent = "Создать ещё";
      document.getElementById("generatedPreview").scrollIntoView({behavior:"smooth", block:"nearest"});
    }catch(e){
      status.textContent = e && e.code === "ai-limit"
        ? AI_LIMIT_MESSAGE
        : e && e.code === "topic-translation"
        ? "Не удалось перевести тему на английский. Попробуйте сформулировать её короче."
        : requestMode === "words"
          ? "ИИ не смог создать текст по словам. Попробуйте выбрать меньше слов."
          : "ИИ-сервис не смог создать текст. Попробуйте ещё раз.";
      button.textContent = "Сгенерировать";
    } finally {
      button.disabled = false;
    }
  });

  async function submitGenerated(openAfter){
    const body = document.getElementById("generatedBody").value.trim();
    if(!body){
      document.getElementById("generatedBody").focus();
      return;
    }
    await saveCustomText({
      title:document.getElementById("generatedTitle").value,
      body,
      level:document.getElementById("generatorLevel").value,
      generated:true,
      generatorSource:currentGeneratorSource,
      topic:lastGeneratedMode === "topic" ? document.getElementById("generatorTopic").value.trim() : "",
      translatedTopic:currentTranslatedTopic,
      generatorWords:currentGeneratorWords,
      openAfter
    });
  }
  async function submitManual(openAfter){
    const body = document.getElementById("manualBody").value.trim();
    if(!body){
      document.getElementById("manualBody").focus();
      return;
    }
    await saveCustomText({
      title:document.getElementById("manualTitle").value,
      body,
      level:document.getElementById("manualLevel").value,
      generated:false,
      generatorSource:"",
      topic:"",
      translatedTopic:"",
      generatorWords:[],
      openAfter
    });
  }
  document.getElementById("saveGeneratedBtn").addEventListener("click", ()=>submitGenerated(false));
  document.getElementById("readGeneratedBtn").addEventListener("click", ()=>submitGenerated(true));
  document.getElementById("saveManualBtn").addEventListener("click", ()=>submitManual(false));
  document.getElementById("readManualBtn").addEventListener("click", ()=>submitManual(true));
  wrap.scrollIntoView({behavior:"smooth", block:"start"});
  document.getElementById("generatorTopic").focus();
}

/* ============================================================
   ЧТЕНИЕ ТЕКСТА
   ============================================================ */
function resumableText(){
  return (state.unfinished || []).map(id=>allTexts().find(t=>t.id===id)).find(t=>t && !state.readTextIds.includes(t.id) && !state.archivedTextIds.includes(t.id));
}
function wordCountLabel(count){
  const form = new Intl.PluralRules("ru").select(count);
  return count+" "+({one:"слово",few:"слова"}[form] || "слов");
}
function openText(text){
  document.getElementById("readerTip").classList.toggle("hidden", !!state.readerTipSeen);
  state.readerTipSeen = true;
  if(!state.readTextIds.includes(text.id)) state.unfinished = [text.id,...(state.unfinished || []).filter(id=>id!==text.id)];
  saveState();
  currentText = text;
  readerPreparationSerial++;
  readerPreparation = {
    textId:text.id,
    status:"loading",
    cached:0,
    phase:"translations",
    total:0,
    completed:0,
    transcriptionTotal:0,
    transcriptionCompleted:0,
    missing:0,
    error:""
  };
  const completed = state.readTextIds.includes(text.id);
  document.getElementById("finishRead").classList.toggle("hidden", completed);
  document.getElementById("nextRead").classList.toggle("hidden", !completed);
  document.getElementById("navReader").classList.remove("hidden");
  document.getElementById("navReader").textContent = "Чтение";
  document.getElementById("readerTitle").textContent = text.title;
  renderReaderContent();
  readerPreparation.cached = hydrateReaderCache(text);
  readerPreparation.completed = readerPreparation.cached;
  updateArchiveButton();
  updateStatsUI();
  showView("reader");
  updateReaderPreparationStatus();
  void prepareReaderText(text, readerPreparationSerial);
}

function updateArchiveButton(){
  const button = document.getElementById("archiveTextBtn");
  if(!button || !currentText) return;
  const archived = state.archivedTextIds.includes(currentText.id);
  button.textContent = archived ? "Вернуть из архива" : "Добавить в архив";
}

async function toggleCurrentTextArchive(){
  if(!currentText) return;
  const archived = state.archivedTextIds.includes(currentText.id);
  if(archived){
    state.archivedTextIds = state.archivedTextIds.filter(id=>id !== currentText.id);
    updateArchiveButton();
    renderLibrary();
    await saveStateNow();
    showToast("Текст возвращён из архива");
  } else {
    state.archivedTextIds.push(currentText.id);
    libraryView = "active";
    renderLibrary();
    await saveStateNow();
    showToast("Текст добавлен в архив");
    showView("library");
    document.getElementById("libraryGrid").scrollIntoView({block:"start"});
  }
}
function renderReaderContent(){
  if(!currentText) return;
  document.getElementById("readerBody").innerHTML = renderReaderBody(currentText.body);
  syncReaderInteractionState();
  updateReaderProgress();
}
function updateReaderProgress(){
  if(!currentText) return;
  const tokens = wordTokens(currentText.body);
  const keys = new Set();
  tokens.forEach(t=>{
    const info = lookupWord(t);
    if(info) keys.add(info.key);
  });
  let known = 0;
  keys.forEach(k=>{
    if(state.userWords[k] && state.userWords[k].status==="known") known++;
  });
  document.getElementById("readerProgress").textContent =
    keys.size ? `Изучено ${known} из ${keys.size} уникальных слов в этом тексте` : "";
}

function syncReaderInteractionState(){
  const body = document.getElementById("readerBody");
  if(!body) return;
  const finished = !!currentText
    && readerPreparation.textId === currentText.id
    && (readerPreparation.status === "ready" || readerPreparation.status === "error" || readerPreparation.cached > 0);
  body.classList.toggle("is-preparing", !finished);
  body.setAttribute("aria-busy", String(!finished));
  body.querySelectorAll(".word").forEach(word=>{
    word.tabIndex = finished ? 0 : -1;
    if(finished) word.removeAttribute("aria-disabled");
    else word.setAttribute("aria-disabled", "true");
  });
}

function updateReaderPreparationStatus(){
  const status = document.getElementById("readerPrepStatus");
  if(!status) return;
  clearTimeout(readerReadyStatusTimer);
  const message = document.getElementById("readerPrepMessage");
  const count = document.getElementById("readerPrepCount");
  const bar = document.getElementById("readerPrepBar");
  const retry = document.getElementById("readerPrepRetry");
  const preparingTranscriptions = readerPreparation.phase === "transcriptions";
  const total = preparingTranscriptions
    ? readerPreparation.transcriptionTotal
    : readerPreparation.total;
  const rawCompleted = preparingTranscriptions
    ? readerPreparation.transcriptionCompleted
    : readerPreparation.completed;
  const completed = Math.min(rawCompleted, total || rawCompleted);
  const percent = total ? Math.round(completed / total * 100) : 4;

  status.classList.remove("hidden", "is-ready", "is-error", "is-partial");
  retry.classList.add("hidden");
  if(readerPreparation.status === "loading"){
    message.textContent = preparingTranscriptions
      ? "Загружаем транскрипции..."
      : (total ? "Подготавливаем перевод каждого слова..." : "Анализируем слова и контекст...");
    count.textContent = total ? `${completed} из ${total}` : "";
    bar.style.width = Math.max(4, percent) + "%";
  } else if(readerPreparation.status === "ready"){
    status.classList.add("is-ready");
    if(readerPreparation.missing > 0){
      status.classList.add("is-partial");
      message.textContent = `Текст готов. Без перевода: ${readerPreparation.missing}`;
      count.textContent = readerPreparation.total ? `${readerPreparation.completed} из ${readerPreparation.total}` : "";
      bar.style.width = readerPreparation.total
        ? Math.max(4, Math.round(readerPreparation.completed / readerPreparation.total * 100)) + "%"
        : "100%";
      readerReadyStatusTimer = setTimeout(()=>status.classList.add("hidden"), 2600);
    } else {
      message.textContent = "Текст готов";
      count.textContent = total ? `${total} слов` : "";
      bar.style.width = "100%";
      readerReadyStatusTimer = setTimeout(()=>status.classList.add("hidden"), 1100);
    }
  } else if(readerPreparation.status === "error"){
    status.classList.add("is-error");
    message.textContent = readerPreparation.error || "Не удалось полностью подготовить текст.";
    count.textContent = total ? `${completed} из ${total}` : "";
    bar.style.width = Math.max(4, percent) + "%";
    retry.classList.remove("hidden");
  } else {
    status.classList.add("hidden");
  }
  syncReaderInteractionState();
}

function savedContextualTranslation(token, sentence){
  const lexicalInfo = lookupWord(token);
  const key = lexicalInfo ? lexicalInfo.key : token.toLowerCase().replace(/’/g, "'");
  const stored = state.userWords[key];
  if(!stored || !stored.contextTranslations || !stored.contextSentenceTranslations) return null;
  const translation = stored.contextTranslations[sentence];
  const sentenceTranslation = stored.contextSentenceTranslations[sentence];
  if(!translation || !sentenceTranslation) return null;
  return {
    translation,
    sentenceTranslation,
    matchedFragment:stored.contextMatchedFragments && stored.contextMatchedFragments[sentence]
      ? stored.contextMatchedFragments[sentence]
      : ""
  };
}

function collectReaderPreparationItems(){
  const spans = Array.from(document.querySelectorAll("#readerBody .word[data-sidx]"));
  const expectedTokens = wordTokens(currentText ? currentText.body : "");
  const renderedTokens = spans.map(span=>span.dataset.token || "");
  if(expectedTokens.length !== renderedTokens.length
    || expectedTokens.some((token, index)=>token !== renderedTokens[index])){
    throw new Error("Токенизация текста не совпала с кликабельными словами.");
  }

  const unique = new Map();
  spans.forEach(span=>{
    const sentenceIndex = Number(span.dataset.sidx);
    const sentence = readerSentences[sentenceIndex];
    const token = span.dataset.token;
    if(!Number.isInteger(sentenceIndex) || !sentence || !token){
      throw new Error("Не удалось связать слово с его предложением.");
    }
    const cacheKey = contextualTranslationCacheKey(token, sentence);
    if(unique.has(cacheKey)) return;
    const saved = savedContextualTranslation(token, sentence);
    if(saved) cacheContextualTranslation(token, sentence, saved);
    unique.set(cacheKey, {cacheKey, token, sentence, sentenceIndex, id:""});
  });
  return Array.from(unique.values()).map((item, index)=>({...item, id:`w${index}`}));
}

function buildPreparationChunks(items){
  const sentenceGroups = new Map();
  items.forEach(item=>{
    if(cachedContextualTranslation(item.token, item.sentence)) return;
    if(!sentenceGroups.has(item.sentenceIndex)){
      const tokenMap = new Map();
      wordTokens(item.sentence).forEach(token=>{
        const normalized = token.toLowerCase().replace(/’/g, "'");
        if(!tokenMap.has(normalized)) tokenMap.set(normalized, token);
      });
      sentenceGroups.set(item.sentenceIndex, {
        id:`s${item.sentenceIndex}`,
        text:item.sentence,
        tokens:Array.from(tokenMap.values()),
        words:[]
      });
    }
    sentenceGroups.get(item.sentenceIndex).words.push({id:item.id, token:item.token});
  });
  const chunks = [];
  let chunk = [];
  let wordCount = 0;
  Array.from(sentenceGroups.values()).forEach(group=>{
    if(chunk.length && (chunk.length >= 5 || wordCount + group.words.length > 120)){
      chunks.push(chunk);
      chunk = [];
      wordCount = 0;
    }
    chunk.push(group);
    wordCount += group.words.length;
  });
  if(chunk.length) chunks.push(chunk);
  return chunks;
}

function containsExactRussianFragment(sentence, fragment){
  if(!sentence || !fragment) return false;
  const escaped = fragment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`, "iu").test(sentence);
}

async function fetchReaderPreparationChunk(sentences, itemById, strategy){
  const endpoint = aiTextPreparationEndpoint();
  if(!endpoint) throw new Error("AI-сервис подготовки текста не настроен.");
  const response = await fetchWithTimeout(endpoint, 90000, {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({sentences, strategy})
  });
  let data = null;
  try{ data = await response.json(); }catch(e){ /* обработаем как ошибку ниже */ }
  if(!response.ok){
    throw aiRequestError(response, data, `AI request failed: ${response.status}`);
  }
  const entries = data && Array.isArray(data.entries) ? data.entries : [];
  entries.forEach(entry=>{
    const item = itemById.get(entry && entry.id);
    if(!item) return;
    const translation = typeof entry.translation === "string" ? entry.translation.trim() : "";
    const sentenceTranslation = typeof entry.sentenceTranslation === "string" ? entry.sentenceTranslation.trim() : "";
    let matchedFragment = typeof entry.matchedFragment === "string" ? entry.matchedFragment.trim() : "";
    const ipa = typeof entry.ipa === "string" ? entry.ipa.trim() : "";
    if(!translation || !/[а-яё]/i.test(translation) || !sentenceTranslation || !/[а-яё]/i.test(sentenceTranslation)) return;
    if(matchedFragment && !containsExactRussianFragment(sentenceTranslation, matchedFragment)) matchedFragment = "";
    if(isSuspiciousContextualFragment(item.token, matchedFragment || translation)) return;
    cacheContextualTranslation(item.token, item.sentence, {
      translation:matchedFragment || translation,
      sentenceTranslation,
      matchedFragment,
      source:entry.source || data.source || "cloudflare-workers-ai",
      model:entry.model || ""
    });
    if(ipa && ipa.length <= 100 && !/[а-яё]/i.test(ipa)){
      transcriptionCache[item.token.toLowerCase().replace(/’/g, "'")] = {ipa, audio:null};
    }
  });
}

async function runReaderPreparationPass(items, runId, strategy){
  const chunks = buildPreparationChunks(items);
  if(!chunks.length) return;
  const itemById = new Map(items.map(item=>[item.id, item]));
  let nextChunk = 0;
  async function worker(){
    while(nextChunk < chunks.length){
      const chunk = chunks[nextChunk++];
      try{
        await fetchReaderPreparationChunk(chunk, itemById, strategy);
      }catch(error){
        console.error("ReadFox text preparation chunk failed", error);
      }
      if(runId !== readerPreparationSerial) return;
      persistReaderCacheItems(currentText, items);
      const stillMissingInPass = items.filter(item=>!cachedContextualTranslation(item.token, item.sentence)).length;
      readerPreparation.completed = Math.max(readerPreparation.completed, readerPreparation.total - stillMissingInPass);
      updateReaderPreparationStatus();
    }
  }
  const concurrency = strategy === "fallback" ? 1 : 2;
  await Promise.all(Array.from({length:Math.min(concurrency, chunks.length)}, ()=>worker()));
}

async function prefetchReaderTranscriptions(items, runId){
  const uniqueTokens = new Map();
  items.forEach(item=>{
    const key = item.token.toLowerCase().replace(/’/g, "'");
    if(!uniqueTokens.has(key)) uniqueTokens.set(key, item.token);
  });
  const allJobs = Array.from(uniqueTokens.entries());
  const jobs = allJobs.filter(([key])=>
    !Object.prototype.hasOwnProperty.call(transcriptionCache, key)
  );
  readerPreparation.phase = "transcriptions";
  readerPreparation.transcriptionTotal = allJobs.length;
  readerPreparation.transcriptionCompleted = allJobs.length - jobs.length;
  updateReaderPreparationStatus();

  let nextJob = 0;
  async function worker(){
    while(nextJob < jobs.length){
      const [key, token] = jobs[nextJob++];
      await fetchTranscription(token, 3500);
      if(runId !== readerPreparationSerial) return;
      readerPreparation.transcriptionCompleted++;
      updateReaderPreparationStatus();
    }
  }
  const concurrency = 10;
  await Promise.all(Array.from({length:Math.min(concurrency, jobs.length)}, ()=>worker()));
}

async function prepareReaderText(text, runId){ if(LOCAL_ONLY){ readerPreparation.status="ready"; document.getElementById("readerPrepStatus").classList.add("hidden"); syncReaderInteractionState(); return; }
  try{
    const items = collectReaderPreparationItems();
    if(runId !== readerPreparationSerial || currentText !== text) return;
    readerPreparation.total = items.length;
    readerPreparation.phase = "translations";
    readerPreparation.completed = items.filter(item=>cachedContextualTranslation(item.token, item.sentence)).length;
    updateReaderPreparationStatus();

    await runReaderPreparationPass(items, runId, "primary");
    if(runId !== readerPreparationSerial || currentText !== text) return;
    let missing = items.filter(item=>!cachedContextualTranslation(item.token, item.sentence));
    if(missing.length){
      await runReaderPreparationPass(missing, runId, "primary");
      if(runId !== readerPreparationSerial || currentText !== text) return;
      missing = items.filter(item=>!cachedContextualTranslation(item.token, item.sentence));
    }
    if(missing.length){
      await runReaderPreparationPass(missing, runId, "fallback");
      if(runId !== readerPreparationSerial || currentText !== text) return;
      missing = items.filter(item=>!cachedContextualTranslation(item.token, item.sentence));
    }
    if(missing.length){
      await new Promise(resolve=>setTimeout(resolve, 800));
      await runReaderPreparationPass(missing, runId, "fallback");
      if(runId !== readerPreparationSerial || currentText !== text) return;
      missing = items.filter(item=>!cachedContextualTranslation(item.token, item.sentence));
    }
    readerPreparation.completed = items.length - missing.length;
    readerPreparation.missing = missing.length;
    await prefetchReaderTranscriptions(items, runId);
    if(runId !== readerPreparationSerial || currentText !== text) return;
    persistReaderCacheItems(text, items);
    readerPreparation.status = "ready";
    readerPreparation.error = "";
  }catch(error){
    if(runId !== readerPreparationSerial || currentText !== text) return;
    console.error("ReadFox text preparation failed", error);
    readerPreparation.status = "error";
    readerPreparation.error = error && error.message
      ? error.message
      : "Не удалось полностью подготовить текст.";
  }
  updateReaderPreparationStatus();
}

function retryReaderPreparation(){
  if(!currentText) return;
  readerPreparationSerial++;
  readerPreparation = {
    textId:currentText.id,
    status:"loading",
    cached:readerPreparation.cached || 0,
    phase:"translations",
    total:readerPreparation.total || 0,
    completed:readerPreparation.completed || 0,
    transcriptionTotal:readerPreparation.transcriptionTotal || 0,
    transcriptionCompleted:readerPreparation.transcriptionCompleted || 0,
    missing:0,
    error:""
  };
  updateReaderPreparationStatus();
  void prepareReaderText(currentText, readerPreparationSerial);
}

/* ============================================================
   ПОДСКАЗКА (TOOLTIP) ПРИ КЛИКЕ НА СЛОВО
   ============================================================ */
let localTooltipCleanup = null;
function hideTooltip(){
  tooltipRequestId++;
  if(localTooltipCleanup){localTooltipCleanup();localTooltipCleanup=null;}
  const layer=document.getElementById("tooltipLayer");
  layer.classList.remove("mobile-word-tooltip");
  document.querySelector(".sidebar")?.classList.remove("mobile-nav-hidden");
  layer.onclick=null;
  layer.innerHTML = "";
}
function refreshWordVisuals(){
  if(currentText) renderReaderContent();
  const dictView = document.querySelector('.view[data-view="dictionary"]');
  if(dictView && !dictView.classList.contains("hidden")) renderDictionary();
}
function addWord(key, translation, status, example, contextDetails = null){
  const prev = state.userWords[key];
  const contextTranslations = prev && prev.contextTranslations && typeof prev.contextTranslations === "object"
    ? {...prev.contextTranslations}
    : {};
  const contextSentenceTranslations = prev && prev.contextSentenceTranslations && typeof prev.contextSentenceTranslations === "object"
    ? {...prev.contextSentenceTranslations}
    : {};
  const contextMatchedFragments = prev && prev.contextMatchedFragments && typeof prev.contextMatchedFragments === "object"
    ? {...prev.contextMatchedFragments}
    : {};
  if(contextDetails && example){
    contextTranslations[example] = translation;
    if(contextDetails.sentenceTranslation) contextSentenceTranslations[example] = contextDetails.sentenceTranslation;
    if(contextDetails.matchedFragment) contextMatchedFragments[example] = contextDetails.matchedFragment;
  }
  state.userWords[key] = {
    ...(prev || initialReviewState(status)),
    translation,
    status,
    addedAt: prev ? prev.addedAt : Date.now(),
    example: (prev && prev.example) ? prev.example : (example || ""),
    contexts:mergeContexts(prev, example),
    contextTranslations,
    contextSentenceTranslations,
    contextMatchedFragments,
    translationSource: contextDetails && contextDetails.source === "ai" ? "ai" : contextDetails && contextDetails.source === "manual" ? "manual" : (prev && prev.translationSource) || "manual",
    type: "word",
    source: BASE_DICT.hasOwnProperty(key) ? "built-in" : "custom"
  };
  normalizeReviewState(state.userWords[key]);
  saveState();
  refreshWordVisuals();
  updateStatsUI();
}
function addPhrase(text, translation, example, contextDetails = null){
  const key = text.trim().toLowerCase();
  const prev = state.userWords[key];
  const contextTranslations = prev && prev.contextTranslations && typeof prev.contextTranslations === "object"
    ? {...prev.contextTranslations}
    : {};
  const contextSentenceTranslations = prev && prev.contextSentenceTranslations && typeof prev.contextSentenceTranslations === "object"
    ? {...prev.contextSentenceTranslations}
    : {};
  const contextMatchedFragments = prev && prev.contextMatchedFragments && typeof prev.contextMatchedFragments === "object"
    ? {...prev.contextMatchedFragments}
    : {};
  if(contextDetails && example){
    contextTranslations[example] = translation;
    if(contextDetails.sentenceTranslation) contextSentenceTranslations[example] = contextDetails.sentenceTranslation;
    if(contextDetails.matchedFragment) contextMatchedFragments[example] = contextDetails.matchedFragment;
  }
  state.userWords[key] = {
    ...(prev || initialReviewState("learning")),
    translation,
    status: "learning",
    addedAt: prev ? prev.addedAt : Date.now(),
    example: example || (prev && prev.example) || "",
    contexts:mergeContexts(prev, example),
    contextTranslations,
    contextSentenceTranslations,
    contextMatchedFragments,
    translationSource:"ai",
    type: "phrase",
    source: "custom"
  };
  normalizeReviewState(state.userWords[key]);
  saveStateNow(); // немедленно, иначе фраза может не сохраниться при быстрых действиях
  refreshWordVisuals();
  updateStatsUI();
}
function setStatus(key, status){
  if(state.userWords[key]){
    const word = state.userWords[key];
    normalizeReviewState(word);
    word.status = status;
    if(status === "known"){
      word.reviewLevel = Math.max(3, word.reviewLevel);
      word.nextReviewAt = Date.now() + REVIEW_INTERVALS[word.reviewLevel];
    } else {
      word.reviewLevel = 0;
      word.nextReviewAt = Date.now();
    }
    saveState();
    refreshWordVisuals();
    updateStatsUI();
  }
}
function removeWord(key){
  delete state.userWords[key];
  saveState();
  refreshWordVisuals();
  updateStatsUI();
}

/* ============================================================
   ОЗВУЧКА (Web Speech API) — при клике на слово/фразу и для всего текста
   ============================================================ */
/* ============================================================
   ВЫБОР ГОЛОСА. Браузер обычно даёт несколько английских голосов
   разного качества — пытаемся выбрать самый «живой» автоматически,
   но даём возможность выбрать вручную в настройках (⚙).
   ============================================================ */
let availableVoices = [];
function loadVoices(){
  try{ availableVoices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; }
  catch(e){ availableVoices = []; }
}
if("speechSynthesis" in window){
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}
function englishVoices(){
  return availableVoices.filter(v => v.lang && v.lang.toLowerCase().startsWith("en"));
}
// Голоса с такими словами в названии почти всегда заметно естественнее
// дефолтного системного синтезатора (облачные/нейросетевые голоса).
const NICE_VOICE_HINTS = ["natural", "neural", "enhanced", "premium", "online", "google", "wavenet", "siri", "aria", "jenny", "guy"];
function pickBestVoice(){
  const en = englishVoices();
  if(!en.length) return null;
  for(const hint of NICE_VOICE_HINTS){
    const found = en.find(v => v.name.toLowerCase().includes(hint));
    if(found) return found;
  }
  return en.find(v => v.lang.toLowerCase() === "en-us") || en[0];
}
function getActiveVoice(){
  if(!availableVoices.length) loadVoices();
  if(state.settings && state.settings.voiceName){
    const chosen = availableVoices.find(v => v.name === state.settings.voiceName);
    if(chosen) return chosen;
  }
  return pickBestVoice();
}
function applyVoice(utterance){
  const voice = getActiveVoice();
  if(voice){ utterance.voice = voice; utterance.lang = voice.lang; }
  else { utterance.lang = "en-US"; }
}

function speak(text){
  stopWordAudio();
  try{
    if(!text || !("speechSynthesis" in window)) return;
    try { window.ReadFoxAudioLifecycle?.setAudioSession?.('playback'); } catch (_) {}
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) window.speechSynthesis.cancel();
    resetReadAloudButton();
    const u = new SpeechSynthesisUtterance(text);
    applyVoice(u);
    u.rate = 0.92;
    u.volume = 1;
    window.speechSynthesis.speak(u);
  }catch(e){ /* синтез речи недоступен в этом браузере — молча пропускаем */ }
}

function clearSpeakingHighlight(){
  const prev = document.querySelector(".word.word-speaking");
  if(prev) prev.classList.remove("word-speaking");
}
function resetReadAloudButton(){
  readingGeneration++;
  cancelReaderFollow();
  const btn = document.getElementById("readAloudBtn");
  if(btn){ btn.innerHTML = SOUND_ICON + " Слушать текст"; btn.dataset.playing = "0"; }
  const stopBtn = document.getElementById("floatingStopBtn");
  if(stopBtn) stopBtn.classList.add("hidden");
  clearSpeakingHighlight();
}

let activeWordAudio=null,wordAudioGeneration=0;
function stopWordAudio(){
  wordAudioGeneration++;
  const audio=activeWordAudio;activeWordAudio=null;if(!audio)return;
  audio.onended=audio.onerror=null;
  try{audio.pause();audio.srcObject=null;audio.removeAttribute("src");audio.load();}catch(_){}
  window.ReadFoxAudioLifecycle?.log('[WORD_AUDIO_RELEASED]',{hasSrcObject:!!audio.srcObject,paused:audio.paused});
}
function playAudioUrl(url, fallbackText){
  stopReading();const token=++wordAudioGeneration;
  try{
    const audio=new Audio(url);activeWordAudio=audio;
    const current=()=>activeWordAudio===audio&&token===wordAudioGeneration&&!document.hidden;
    const useFallback=()=>{if(!current())return;stopWordAudio();if(fallbackText)speak(fallbackText);};
    audio.onerror=useFallback;
    audio.onended=()=>{if(current())stopWordAudio();};
    Promise.resolve(audio.play()).catch(useFallback);
  }catch(_){if(token===wordAudioGeneration&&fallbackText)speak(fallbackText);}
}
function stopReading(){
  stopWordAudio();
  try{ if("speechSynthesis" in window) window.speechSynthesis.cancel(); }catch(e){}
  resetReadAloudButton();
}

window.ReadFoxPlayback=Object.freeze({stop:stopReading});
window.addEventListener('pagehide',stopReading);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReading();});

let readingGeneration = 0;
let readerScrollFrame = 0;
let readerResumeTimer = null;
let userScrollSuspendUntil = 0;

function cancelReaderFollow(){
  cancelAnimationFrame(readerScrollFrame);
  readerScrollFrame = 0;
  document.documentElement.classList.remove("reader-follow-scroll");
  clearTimeout(readerResumeTimer);
}

function suspendReaderFollow(event){
  if(event.type === "keydown" && !["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(event.key)) return;
  if(document.getElementById("readAloudBtn")?.dataset.playing !== "1") return;
  cancelReaderFollow();
  userScrollSuspendUntil = Date.now() + 2500;
  readerResumeTimer = setTimeout(()=>{
    followReadingWord(document.querySelector("#readerBody .word-speaking"));
  }, 2600);
}
window.addEventListener("touchmove", suspendReaderFollow, {passive:true});
window.addEventListener("wheel", suspendReaderFollow, {passive:true});
window.addEventListener("keydown", suspendReaderFollow);

function followReadingWord(el){
  if(!el?.isConnected || Date.now() < userScrollSuspendUntil || document.getElementById("voicePanel")) return;
  const viewport = window.visualViewport;
  const top = viewport?.offsetTop || 0;
  const bottom = top + (viewport?.height || window.innerHeight);
  const header = document.querySelector(".site-header")?.getBoundingClientRect();
  const nav = window.matchMedia("(max-width:720px)").matches
    ? document.querySelector(".sidebar")?.getBoundingClientRect() : null;
  const safeTop = Math.max(top, header?.bottom || 0) + 24;
  const safeBottom = Math.min(bottom, nav?.top ?? bottom) - 24;
  if(safeBottom <= safeTop) return;
  const rect = el.getBoundingClientRect();
  const center = rect.top + rect.height / 2;
  const focusLine = safeTop + (safeBottom - safeTop) * 0.45;
  // Keep a whole line still; advance when speech moves to the next line.
  if(Math.abs(center - focusLine) < Math.max(22, rect.height * 0.7)) return;
  const from = window.scrollY;
  const target = Math.max(0, Math.min(
    document.documentElement.scrollHeight - window.innerHeight,
    from + center - focusLine
  ));
  cancelAnimationFrame(readerScrollFrame);
  readerScrollFrame = 0;
  if(Math.abs(target - from) < 2){
    document.documentElement.classList.remove("reader-follow-scroll");
    return;
  }
  // Frame-based scrolling also works on Safari 15 before native smooth scrolling.
  document.documentElement.classList.add("reader-follow-scroll");
  const finish = ()=>{readerScrollFrame=0;document.documentElement.classList.remove("reader-follow-scroll");};
  if(window.matchMedia("(prefers-reduced-motion:reduce)").matches){
    window.scrollTo(window.scrollX, target); finish(); return;
  }
  const started = performance.now();
  const step = now=>{
    const progress = Math.min(1, (now - started) / 360);
    const eased = 1 - Math.pow(1 - progress, 3);
    window.scrollTo(window.scrollX, from + (target - from) * eased);
    if(progress < 1) readerScrollFrame=requestAnimationFrame(step);
    else finish();
  };
  readerScrollFrame=requestAnimationFrame(step);
}

function readTextAloud(text){
  stopWordAudio();
  const btn = document.getElementById("readAloudBtn");
  if(!("speechSynthesis" in window)){
    showToast("Озвучка не поддерживается в этом браузере", true);
    return;
  }
  const generation = ++readingGeneration;
  window.speechSynthesis.cancel();
  cancelReaderFollow();
  userScrollSuspendUntil = 0;
  clearSpeakingHighlight();

  const flat = text.replace(/\n+/g, " ");
  const chunks = splitSentences(flat);
  if(!chunks.length) return;

  // Индекс слов: позиции токенов в «плоском» тексте + те же слова в DOM,
  // в том же порядке — так onboundary можно превратить в подсветку нужного span.
  const positions = wordMatches(flat).map(match=>({
    start:match.index,
    end:match.index + match[0].length
  }));
  const wordSpans = Array.from(document.querySelectorAll("#readerBody .word"));
  const canHighlight = wordSpans.length === positions.length;

  let cumulative = 0;
  const chunkOffsets = chunks.map(c => { const off = cumulative; cumulative += c.length; return off; });

  function highlightAt(globalIndex){
    if(generation !== readingGeneration || !canHighlight) return;
    let idx = positions.findIndex(p => globalIndex >= p.start && globalIndex < p.end);
    if(idx === -1) idx = positions.findIndex(p => p.start >= globalIndex);
    if(idx === -1) return;
    clearSpeakingHighlight();
    const el = wordSpans[idx];
    if(el){
      el.classList.add("word-speaking");
      followReadingWord(el);
    }
  }

  const utterances = chunks.map((c, i) => {
    const u = new SpeechSynthesisUtterance(c);
    applyVoice(u);
    u.rate = 0.92;
    // Не во всех браузерах есть пословная гранулярность — берём charIndex,
    // какой бы ни пришёл (word или sentence), это всё равно лучше, чем ничего.
    u.onstart = ()=>highlightAt(chunkOffsets[i]);
    u.onboundary = (event) => {
      if(typeof event.charIndex === "number") highlightAt(chunkOffsets[i] + event.charIndex);
    };
    return u;
  });
  const finish = ()=>{if(generation === readingGeneration) resetReadAloudButton();};
  utterances[utterances.length - 1].onend = finish;
  utterances.forEach(u=>{u.onerror=()=>{if(generation === readingGeneration) stopReading();};});
  utterances.forEach(u=>window.speechSynthesis.speak(u));
  if(btn){ btn.textContent = "⏹ Остановить"; btn.dataset.playing = "1"; }
  const stopBtn = document.getElementById("floatingStopBtn");
  if(stopBtn) stopBtn.classList.remove("hidden");
}

/* ============================================================
   РАЗМЕР ШРИФТА — применяется сразу везде, где есть читаемый текст
   (чтение, подсказки, словарь, тренировка), а не только в самом тексте.
   ============================================================ */
const FONT_BASE = 19, FONT_MIN = 15, FONT_MAX = 30, FONT_STEP = 2;
function applyFontSize(){
  const size = (state.settings && state.settings.fontSize) || FONT_BASE;
  const scale = size / FONT_BASE;
  document.documentElement.style.setProperty("--reader-font-size", size + "px");
  document.documentElement.style.setProperty("--font-scale", scale.toFixed(3));
  const output = document.getElementById("globalFontValue");
  if(output) output.textContent = size + " px";
  const slider = document.getElementById("globalFontRange");
  if(slider) slider.value = String(size);
}
function changeFontSize(delta){
  let size = ((state.settings && state.settings.fontSize) || FONT_BASE) + delta;
  size = Math.max(FONT_MIN, Math.min(FONT_MAX, size));
  state.settings.fontSize = size;
  applyFontSize();
  saveState();
}
/* ============================================================
   ТЕМА (СВЕТЛАЯ / ТЁМНАЯ)
   ============================================================ */
function applyTheme(){
  const theme = (state.settings && state.settings.theme) || "dark";
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("themeToggleBtn");
  if(btn) btn.textContent = theme === "dark" ? "☀" : "☾";
}
function toggleTheme(){
  const current = (state.settings && state.settings.theme) || "dark";
  state.settings.theme = current === "dark" ? "light" : "dark";
  applyTheme();
  saveState();
}

function closeSettingsPanel(){
  document.getElementById("voicePanel")?.remove();
  document.getElementById("settingsBackdrop")?.remove();
  document.body.classList.remove("settings-open");
  document.getElementById("voiceSettingsBtn")?.setAttribute("aria-expanded", "false");
}

function toggleVoicePanel(){
  const existing = document.getElementById("voicePanel");
  if(existing){ closeSettingsPanel(); return; }
  loadVoices();
  const en = englishVoices();
  const active = getActiveVoice();
  const btn = document.getElementById("voiceSettingsBtn");
  const isMobile = window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
  cancelReaderFollow();
  const backdrop = document.createElement("div");
  backdrop.id = "settingsBackdrop";
  backdrop.className = "settings-backdrop";
  const panel = document.createElement("div");
  panel.id = "voicePanel";
  panel.className = "voice-panel" + (isMobile ? " mobile-settings-panel" : "");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", isMobile ? "true" : "false");
  panel.setAttribute("aria-labelledby", "settingsTitle");

  let optionsHtml = `<option value="">Автоматически (лучший доступный)</option>`;
  optionsHtml += en.map(v =>
    `<option value="${escapeHtml(v.name)}" ${state.settings.voiceName===v.name ? "selected":""}>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`
  ).join("");

  panel.innerHTML = `
    <div class="settings-panel-head">
      <h4 id="settingsTitle">Настройки</h4>
      <button class="settings-close" id="settingsTopClose" type="button" aria-label="Закрыть настройки">×</button>
    </div>
    <div class="settings-section">
      <div class="settings-label-row">
        <label for="globalFontRange">Размер учебного текста</label>
        <output id="globalFontValue">${(state.settings.fontSize || FONT_BASE)} px</output>
      </div>
      <input class="settings-range" id="globalFontRange" type="range" min="${FONT_MIN}" max="${FONT_MAX}" step="1" value="${state.settings.fontSize || FONT_BASE}">
      <div class="settings-preview">
        <span class="preview-word">background</span>
        <span class="preview-ipa">/ˈbæk.ɡraʊnd/</span>
        <span class="preview-context">Soft music plays quietly in the background.</span>
      </div>
    </div>
    <div class="settings-section">
      <label class="settings-section-title" for="voiceSelect">Голос для озвучки</label>
    ${en.length ? `<select id="voiceSelect">${optionsHtml}</select>` : `<div class="hint">Браузер пока не отдал список голосов — некоторые browsers (например, мобильный Safari) подгружают их только после первого звука. Нажмите «Проверить».</div>`}
    </div>
    <div class="actions">
      <button class="primary" id="voiceTestBtn">▶ Проверить</button>
      <button id="voiceCloseBtn">Закрыть</button>
    </div>
    <div class="hint">Список голосов зависит от вашего браузера и операционной системы — отличается на Windows, Mac, Android и т.д.${active ? " Сейчас используется: " + escapeHtml(active.name) + "." : ""}</div>
  `;
  document.body.appendChild(backdrop);
  document.body.appendChild(panel);
  document.body.classList.toggle("settings-open", isMobile);
  btn.setAttribute("aria-expanded", "true");

  if(!isMobile){
    const rect = btn.getBoundingClientRect();
    panel.style.position = "absolute";
    panel.style.top = (window.scrollY + rect.bottom + 8) + "px";
    let left = window.scrollX + rect.right - panel.offsetWidth;
    if(left < 8) left = 8;
    panel.style.left = left + "px";
  }

  document.getElementById("globalFontRange").addEventListener("input", (event)=>{
    state.settings.fontSize = Number(event.target.value);
    applyFontSize();
    saveState();
  });
  const select = document.getElementById("voiceSelect");
  if(select){
    select.addEventListener("change", ()=>{
      state.settings.voiceName = select.value || null;
      saveState();
    });
  }
  document.getElementById("voiceTestBtn").addEventListener("click", ()=>{
    loadVoices();
    if(select){
      select.innerHTML = `<option value="">Автоматически (лучший доступный)</option>` + englishVoices().map(v =>
        `<option value="${escapeHtml(v.name)}" ${state.settings.voiceName===v.name ? "selected":""}>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`
      ).join("");
    }
    speak("Hello! This is how I sound when reading English texts to you.");
  });
  backdrop.addEventListener("click", closeSettingsPanel);
  document.getElementById("settingsTopClose").addEventListener("click", closeSettingsPanel);
  document.getElementById("voiceCloseBtn").addEventListener("click", closeSettingsPanel);
}

function highlightInSentence(sentence, token){
  const normalizedToken = String(token || "").toLowerCase().replace(/’/g, "'");
  const match = wordMatches(sentence).find(candidate=>
    candidate[0].toLowerCase().replace(/’/g, "'") === normalizedToken
  );
  const idx = match ? match.index : -1;
  if(idx === -1) return escapeHtml(sentence);
  return escapeHtml(sentence.slice(0, idx)) +
    "<mark>" + escapeHtml(match[0]) + "</mark>" +
    escapeHtml(sentence.slice(idx + match[0].length));
}

/* ============================================================
   AI-ПЕРЕВОД И ТРАНСКРИПЦИЯ
   Перевод выполняется только через Cloudflare Workers AI. Успешные ответы
   кэшируются на время сессии; ошибки не кэшируются, чтобы запрос можно
   было повторить. Транскрипцию предоставляет Free Dictionary API.
   ============================================================ */
const contextualTranslationCache = {};
const transcriptionCache = {};
const TRANSCRIPTION_FALLBACKS = {
  constantine: "/ˈkɒnstəntaɪn/"
};

async function fetchWithTimeout(url, ms, options = {}){
  const controller = new AbortController();
  const timer = setTimeout(()=>controller.abort(), ms);
  try{
    return await fetch(url, {...options, signal: controller.signal});
  } finally {
    clearTimeout(timer);
  }
}

function aiContextTranslationEndpoint(){
  const endpoint = aiGeneratorEndpoint();
  return /\/generate\/?$/i.test(endpoint) ? endpoint.replace(/\/generate\/?$/i, "/translate-word") : "";
}

function aiSimpleWordEndpoint(){
  const endpoint = aiGeneratorEndpoint();
  return /\/generate\/?$/i.test(endpoint) ? endpoint.replace(/\/generate\/?$/i, "/translate-word-simple") : "";
}

async function fetchSimpleWordTranslation(word,sentence){
  const endpoint=aiSimpleWordEndpoint();
  if(!endpoint)return "";
  try{
    const response=await fetchWithTimeout(endpoint,18000,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({word,sentence})
    });
    if(!response.ok)return "";
    const data=await response.json();
    const value=typeof data.translation==="string"?data.translation.trim():"";
    return value.length<=160&&/[а-яё]/i.test(value)?value:"";
  }catch(e){return "";}
}

function normalizeContextCachePart(value){
  return String(value || "").replace(/\s+/g, " ").trim().toLocaleLowerCase("en");
}
function contextualTranslationCacheKey(word, sentence){
  return normalizeContextCachePart(word).replace(/’/g, "'") + "\n" + normalizeContextCachePart(sentence);
}
function cachedContextualTranslation(word, sentence){
  const cacheKey = contextualTranslationCacheKey(word, sentence);
  return Object.prototype.hasOwnProperty.call(contextualTranslationCache, cacheKey)
    ? contextualTranslationCache[cacheKey]
    : null;
}
function cacheContextualTranslation(word, sentence, contextual){
  if(!contextual || !contextual.translation || !contextual.sentenceTranslation) return false;
  contextualTranslationCache[contextualTranslationCacheKey(word, sentence)] = contextual;
  return true;
}

function ensureReaderCache(text){
  if(!text) return null;
  if(!state.readerCaches || typeof state.readerCaches !== "object") state.readerCaches = {};
  const fingerprint = readerTextFingerprint(text);
  let cache = state.readerCaches[text.id];
  if(!cache || cache.version !== READER_CACHE_VERSION || cache.fingerprint !== fingerprint){
    cache = {
      version:READER_CACHE_VERSION,
      fingerprint,
      updatedAt:Date.now(),
      sentences:[]
    };
    state.readerCaches[text.id] = cache;
  }
  return cache;
}

function trimReaderCaches(){
  const entries = Object.entries(state.readerCaches || {})
    .sort((a, b)=>(b[1].updatedAt || 0) - (a[1].updatedAt || 0));
  entries.slice(MAX_READER_CACHES).forEach(([textId])=>delete state.readerCaches[textId]);
}

function persistReaderCacheItems(text, items){
  if(!text || !Array.isArray(items) || !items.length) return;
  const cache = ensureReaderCache(text);
  let changed = false;
  items.forEach(item=>{
    const contextual = item.contextual || cachedContextualTranslation(item.token, item.sentence);
    if(!item.token || !item.sentence || !contextual || !contextual.translation || !contextual.sentenceTranslation) return;
    let sentenceEntry = cache.sentences.find(entry=>entry.source === item.sentence);
    if(!sentenceEntry){
      sentenceEntry = {source:item.sentence, translation:contextual.sentenceTranslation, words:{}};
      cache.sentences.push(sentenceEntry);
    }
    sentenceEntry.translation = contextual.sentenceTranslation;
    const wordKey = normalizeContextCachePart(item.token).replace(/’/g, "'");
    const transcription = transcriptionCache[wordKey];
    sentenceEntry.words[wordKey] = {
      word:item.token,
      translation:contextual.translation,
      matchedFragment:contextual.matchedFragment || "",
      ipa:transcription && transcription.ipa ? transcription.ipa : ""
    };
    changed = true;
  });
  if(!changed) return;
  cache.updatedAt = Date.now();
  trimReaderCaches();
  saveState();
}

function hydrateReaderCache(text){
  if(!text || !state.readerCaches) return 0;
  const cache = state.readerCaches[text.id];
  if(!cache) return 0;
  if(cache.version !== READER_CACHE_VERSION || cache.fingerprint !== readerTextFingerprint(text)){
    delete state.readerCaches[text.id];
    saveState();
    return 0;
  }
  let restored = 0;
  cache.sentences.forEach(sentence=>{
    Object.values(sentence.words || {}).forEach(word=>{
      if(cacheContextualTranslation(word.word, sentence.source, {
        translation:word.translation,
        sentenceTranslation:sentence.translation,
        matchedFragment:word.matchedFragment || "",
        source:"local-cache",
        model:""
      })) restored++;
      const tokenKey = normalizeContextCachePart(word.word).replace(/’/g, "'");
      if(word.ipa && !Object.prototype.hasOwnProperty.call(transcriptionCache, tokenKey)){
        transcriptionCache[tokenKey] = {ipa:word.ipa, audio:null};
      }
    });
  });
  cache.updatedAt = Date.now();
  return restored;
}

async function fetchContextualWordTranslation(word, sentence){
  const translationText = currentText;
  const cached = cachedContextualTranslation(word, sentence);
  if(cached) return cached;
  const endpoint = aiContextTranslationEndpoint();
  if(!endpoint) return null;
  let result = null;
  try{
    const response = await fetchWithTimeout(endpoint, 30000, {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({word, sentence})
    });
    if(response.status === 429) aiLimitHitAt = Date.now();
    if(response.ok){
      const data = await response.json();
      const translated = data && typeof data.translation === "string" ? data.translation.trim() : "";
      const sentenceTranslation = data && typeof data.sentenceTranslation === "string"
        ? data.sentenceTranslation.trim()
        : "";
      const matchedFragment = data && typeof data.matchedFragment === "string"
        ? data.matchedFragment.trim()
        : "";
      if(translated && /[а-яё]/i.test(translated)
        && !isSuspiciousContextualFragment(word, matchedFragment || translated)){
        result = {translation:translated, sentenceTranslation, matchedFragment};
      }
    }
  }catch(e){ /* интерфейс покажет ошибку и предложит повторить AI-запрос */ }
  if(result){
    cacheContextualTranslation(word, sentence, result);
    if(translationText){
      persistReaderCacheItems(translationText, [{token:word, sentence, contextual:result}]);
    }
  }
  return result;
}

function persistAiTranslation(key, sentence, contextual){
  const storedWord = state.userWords[key];
  if(!storedWord || !contextual) return;
  normalizeReviewState(storedWord);
  if(sentence){
    storedWord.contextTranslations[sentence] = contextual.translation;
    storedWord.contextSentenceTranslations[sentence] = contextual.sentenceTranslation;
    storedWord.contextMatchedFragments[sentence] = contextual.matchedFragment;
  }
  storedWord.translation = contextual.translation;
  storedWord.translationSource = "ai";
  saveState();
}

let pronunciationDataPromise = null;
const transcriptionRequests = new Map();
function loadPronunciationData(){
  if(!pronunciationDataPromise){
    pronunciationDataPromise = fetch('assets/pronunciations.json')
      .then(response=>{if(!response.ok) throw Error('pronunciation-data');return response.json();})
      .then(data=>data && typeof data.entries === 'object' ? data.entries : null)
      .catch(()=>{pronunciationDataPromise=null;return null;});
  }
  return pronunciationDataPromise;
}
function normalizeIpa(value){
  const text = typeof value === 'string' ? value.trim() : '';
  if(!text || text.length>120 || /[<>]/.test(text))return null;
  return text.startsWith('/') ? text : '/' + text.replace(/^\/+|\/+$/g,'') + '/';
}
async function fetchTranscription(word, timeoutMs = 3500, context = ''){
  const k=String(word||'').trim().toLowerCase().replace(/’/g,"'");
  if(!/^[a-z]+(?:['-][a-z]+)*$/.test(k))return null;
  if(Object.prototype.hasOwnProperty.call(transcriptionCache,k))return transcriptionCache[k];
  if(transcriptionRequests.has(k))return transcriptionRequests.get(k);
  const request=(async()=>{
    const entries=await loadPronunciationData();
    let local=entries && Object.prototype.hasOwnProperty.call(entries,k) ? normalizeIpa(entries[k]) : null;
    if(!local && entries && k.includes('-')){
      const parts=k.split('-').map(part=>Object.prototype.hasOwnProperty.call(entries,part) ? normalizeIpa(entries[part]) : null);
      if(parts.every(Boolean))local='/'+parts.map(part=>part.slice(1,-1)).join(' ')+'/';
    }
    if(local){const result={ipa:local,audio:null};transcriptionCache[k]=result;return result;}
    if(TRANSCRIPTION_FALLBACKS[k]){const result={ipa:TRANSCRIPTION_FALLBACKS[k],audio:null};transcriptionCache[k]=result;return result;}
    const aiEndpoint=aiGeneratorEndpoint().replace(/\/generate\/?$/i,'/pronunciation');
    if(/\/pronunciation$/i.test(aiEndpoint)){
      try{
        const response=await fetchWithTimeout(aiEndpoint,12000,{
          method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({word:k,context:String(context||'').slice(0,400)})
        });
        if(response.ok){
          const data=await response.json();
          const ipa=normalizeIpa(data.ipa);
          if(ipa){const result={ipa,audio:null,estimated:true};transcriptionCache[k]=result;return result;}
        }
      }catch(_){}
    }
    try{
      const response=await fetchWithTimeout('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(k),timeoutMs);
      if(!response.ok){if(response.status===404)transcriptionCache[k]=null;return null;}
      const data=await response.json();
      if(!Array.isArray(data))return null;
      for(const entry of data){
        const candidates=[entry.phonetic,...(Array.isArray(entry.phonetics)?entry.phonetics.map(item=>item.text):[])];
        const ipa=candidates.map(normalizeIpa).find(Boolean);
        const audio=Array.isArray(entry.phonetics)?entry.phonetics.find(item=>item.audio)?.audio:null;
        if(ipa){const result={ipa,audio:audio||null};transcriptionCache[k]=result;return result;}
      }
    }catch(_){}
    return null;
  })();
  transcriptionRequests.set(k,request);
  try{return await request}finally{transcriptionRequests.delete(k)}
}

let tooltipRequestId = 0;

function showTooltip(el, token, forcedSentence, preset){ if(LOCAL_ONLY) return showLocalWordTooltip(el, token, forcedSentence, preset);
  const reqId = ++tooltipRequestId;
  const lexicalInfo = lookupWord(token);
  const key = lexicalInfo ? lexicalInfo.key : token.toLowerCase();
  const layer = document.getElementById("tooltipLayer");
  const sIdx = el.dataset ? el.dataset.sidx : undefined;
  const sentence = forcedSentence || ((sIdx !== undefined && readerSentences[sIdx]) ? readerSentences[sIdx] : null);
  const savedWord = state.userWords[key];
  const savedContextualTranslation = sentence && savedWord && savedWord.contextTranslations
    ? savedWord.contextTranslations[sentence] || null
    : null;
  const savedContextSentenceTranslation = sentence && savedWord && savedWord.contextSentenceTranslations
    ? savedWord.contextSentenceTranslations[sentence] || null
    : null;
  const savedContextMatchedFragment = sentence && savedWord && savedWord.contextMatchedFragments
    ? savedWord.contextMatchedFragments[sentence] || null
    : null;
  const savedStandaloneTranslation = !sentence && savedWord && savedWord.translationSource === "ai"
    ? savedWord.translation || null
    : null;
  const preparedContextual = sentence ? cachedContextualTranslation(token, sentence) : null;
  const savedAiTranslation = (preparedContextual && preparedContextual.translation)
    || savedContextualTranslation
    || savedStandaloneTranslation;
  const presetSentence = preset && typeof preset.sentenceTranslation === "string" ? preset.sentenceTranslation.trim() : "";
  const initialSentenceTranslation = presetSentence
    || (preparedContextual && preparedContextual.sentenceTranslation)
    || savedContextSentenceTranslation;
  const initialMatchedFragment = (preparedContextual && preparedContextual.matchedFragment)
    || savedContextMatchedFragment;
  const hasSavedContext = sentence
    ? !!(preparedContextual || savedContextualTranslation)
    : !!savedStandaloneTranslation;
  const tokenCacheKey = token.toLowerCase().replace(/’/g, "'");
  const hasPreparedTranscription = Object.prototype.hasOwnProperty.call(transcriptionCache, tokenCacheKey);
  const preparedTranscription = hasPreparedTranscription ? transcriptionCache[tokenCacheKey] : null;

  const view = {
    info:{...(lexicalInfo || {}), key, translation:savedAiTranslation || ""},
    ipa: preparedTranscription ? preparedTranscription.ipa || null : null,
    ipaStatus: hasPreparedTranscription ? "done" : "loading",
    audioUrl: (preparedTranscription && preparedTranscription.audio) || null,
    contextualWordTranslation:savedAiTranslation,
    contextualMatchedFragment:initialMatchedFragment,
    contextTranslationStatus:hasSavedContext ? "done" : "loading",
    sentenceTranslation:initialSentenceTranslation,
    sentenceTranslationStatus:sentence
      ? (initialSentenceTranslation ? "done" : (hasSavedContext ? "skip" : "loading"))
      : "skip"
  };
  if(view.audioUrl) playAudioUrl(view.audioUrl, token); else speak(token);

  function paint(){
    if(reqId !== tooltipRequestId) return;
    const curKey = view.info.key;
    const existing = state.userWords[curKey];
    const translationLoading = view.contextTranslationStatus === "loading";
    const translationFailed = view.contextTranslationStatus === "failed";
    const translationReady = view.contextTranslationStatus === "done" && !!view.info.translation;

    let inner = `<button class="tt-close" id="ttClose" aria-label="Закрыть">✕</button>`;
    inner += `<div class="tt-word-row"><span class="tt-word">${escapeHtml(token)}</span>
      <button class="tt-speak" id="ttSpeak" aria-label="Произнести слово" title="Произнести слово">${SOUND_ICON}</button></div>`;
    if(view.info.key !== token.toLowerCase()){
      inner += `<div class="tt-lemma">словарная форма: ${escapeHtml(view.info.key)}</div>`;
    }
    if(view.ipaStatus === "loading"){
      inner += `<div class="tt-ipa loading">ищем транскрипцию…</div>`;
    } else if(view.ipa){
      inner += `<div class="tt-ipa">${escapeHtml(view.ipa)}</div>`;
    }

    if(translationLoading){
      inner += `<div class="tt-translation loading">AI переводит ${sentence ? "слово по контексту" : "слово"}…</div>`;
    } else if(translationReady){
      inner += `<div class="tt-translation">${escapeHtml(view.info.translation)}</div>`;
      inner += `<div class="tt-source">переведено с помощью AI${sentence ? " по контексту" : ""}</div>`;
    } else if(translationFailed){
      inner += `<div class="tt-translation error">${aiTranslationErrorText()}</div>
        <div class="tt-actions tt-retry-actions"><button class="primary" id="ttRetryTranslation">Повторить</button></div>`;
    }
    const freq = frequencyInfo(view.info.key);
    inner += `<div class="tt-freq">
      <span class="freq-bars" aria-hidden="true">
        <span class="fbar h1 ${freq.bars>=1?'on':''}"></span>
        <span class="fbar h2 ${freq.bars>=2?'on':''}"></span>
        <span class="fbar h3 ${freq.bars>=3?'on':''}"></span>
        <span class="fbar h4 ${freq.bars>=4?'on':''}"></span>
      </span>
      <span>${escapeHtml(freq.label)}</span>
    </div>`;
    if(sentence){
      inner += `<div class="tt-context-row">
        <div class="tt-context">${highlightInSentence(sentence, token)}</div>
        <button class="tt-speak tt-speak-sm" id="ttSpeakContext" aria-label="Прочитать предложение" title="Прочитать предложение">${SOUND_ICON}</button>
      </div>`;
      if(view.sentenceTranslationStatus === "loading"){
        inner += `<div class="tt-sentence-ru loading">переводим предложение…</div>`;
      } else if(view.sentenceTranslation){
        const matchedRu = view.contextualMatchedFragment;
        inner += `<div class="tt-sentence-ru">${matchedRu ? highlightInSentence(view.sentenceTranslation, matchedRu) : escapeHtml(view.sentenceTranslation)}</div>`;
      }
    }

    if(existing){
      if(existing.status === "learning"){
        inner += `<div class="tt-status">Статус: в изучении</div>
        <div class="tt-actions">
          <button id="ttMarkKnown">Отметить как изучено</button>
          <button class="danger" id="ttRemove">Убрать из словаря</button>
        </div>`;
      } else {
        inner += `<div class="tt-status">Статус: изучено</div>
        <div class="tt-actions">
          <button id="ttMarkLearning">Вернуть в изучение</button>
          <button class="danger" id="ttRemove">Убрать из словаря</button>
        </div>`;
      }
    } else if(translationReady){
        inner += `<div class="tt-actions">
          <button class="primary" id="ttAddLearning">+ В изучение</button>
          <button id="ttAddKnown">Уже знаю</button>
        </div>`;
    }

    layer.innerHTML = `<div class="tooltip" id="ttBox">${inner}</div>`;

    const box = document.getElementById("ttBox");
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.bottom + 8;
    let left = window.scrollX + rect.left;
    const minLeft = window.scrollX + 8;
    const maxLeft = window.scrollX + document.documentElement.clientWidth - box.offsetWidth - 8;
    left = Math.max(minLeft, Math.min(left, maxLeft));
    box.style.top = top + "px";
    box.style.left = left + "px";

    document.getElementById("ttClose").addEventListener("click", hideTooltip);
    document.getElementById("ttSpeak").addEventListener("click", ()=>{
      if(view.audioUrl) playAudioUrl(view.audioUrl, token); else speak(token);
    });
    const speakContext = document.getElementById("ttSpeakContext");
    if(speakContext) speakContext.addEventListener("click", ()=>speak(sentence));
    const retryTranslation = document.getElementById("ttRetryTranslation");
    if(retryTranslation) retryTranslation.addEventListener("click", loadAiTranslation);
    const addLearning = document.getElementById("ttAddLearning");
    if(addLearning) addLearning.addEventListener("click", ()=>{
      addWord(curKey, view.info.translation, "learning", sentence, {
        sentenceTranslation:view.sentenceTranslation,
        matchedFragment:view.contextualMatchedFragment,
        source:"ai"
      });
      showToast("Добавлено в «В изучении» ✓");
      paint();
    });
    const addKnown = document.getElementById("ttAddKnown");
    if(addKnown) addKnown.addEventListener("click", ()=>{
      addWord(curKey, view.info.translation, "known", sentence, {
        sentenceTranslation:view.sentenceTranslation,
        matchedFragment:view.contextualMatchedFragment,
        source:"ai"
      });
      showToast("Добавлено в «Изучено» ✓");
      paint();
    });
    const markKnown = document.getElementById("ttMarkKnown");
    if(markKnown) markKnown.addEventListener("click", ()=>{
      setStatus(curKey, "known");
      showToast("Отмечено как изучено ✓");
      paint();
    });
    const markLearning = document.getElementById("ttMarkLearning");
    if(markLearning) markLearning.addEventListener("click", ()=>{
      setStatus(curKey, "learning");
      showToast("Возвращено в «В изучении» ✓");
      paint();
    });
    const removeBtn = document.getElementById("ttRemove");
    if(removeBtn) removeBtn.addEventListener("click", ()=>{
      removeWord(curKey);
      showToast("Убрано из словаря");
      paint();
    });
  }

  function loadAiTranslation(){
    view.contextTranslationStatus = "loading";
    if(sentence && !presetSentence) view.sentenceTranslationStatus = "loading";
    paint();
    fetchContextualWordTranslation(token, sentence || token).then(contextual=>{
      if(reqId !== tooltipRequestId) return;
      if(!contextual){
        view.contextTranslationStatus = "failed";
        if(sentence) view.sentenceTranslationStatus = "failed";
        paint();
        return;
      }
      view.info.translation = contextual.translation;
      view.contextualWordTranslation = contextual.translation;
      view.contextualMatchedFragment = contextual.matchedFragment;
      view.contextTranslationStatus = "done";
      if(sentence && !presetSentence){
        view.sentenceTranslation = contextual.sentenceTranslation;
        view.sentenceTranslationStatus = contextual.sentenceTranslation ? "done" : "skip";
      }
      persistAiTranslation(key, sentence, contextual);
      paint();
    });
  }

  paint();

  // Транскрипция — пробуем для любого слова, локального или нет.
  if(!hasPreparedTranscription){
    fetchTranscription(token).then(result=>{
      view.ipaStatus = "done";
      view.ipa = result ? result.ipa : null;
      if(result && result.audio) view.audioUrl = result.audio;
      paint();
    });
  }
  if(!hasSavedContext) loadAiTranslation();
}

/* ============================================================
   ВЫДЕЛЕНИЕ НЕСКОЛЬКИХ СЛОВ (ФРАЗА)
   ============================================================ */
function showPhraseTooltip(range, text, sentence){ if(LOCAL_ONLY) return showLocalWordTooltip(range, text, sentence);
  const reqId = ++tooltipRequestId;
  const key = text.toLowerCase();
  const layer = document.getElementById("tooltipLayer");
  const savedPhrase = state.userWords[key];
  let translation = savedPhrase && savedPhrase.translationSource === "ai" ? savedPhrase.translation : "";
  let contextual = null;
  let translationStatus = translation ? "done" : "loading";

  speak(text);

  function paint(){
    if(reqId !== tooltipRequestId) return;
    const existing = state.userWords[key];
    let inner = `<button class="tt-close" id="ttClose" aria-label="Закрыть">✕</button>`;
    inner += `<div class="tt-word-row"><span class="tt-word" style="font-size:16px;">«${escapeHtml(text)}»</span>
      <button class="tt-speak" id="ttSpeak" aria-label="Произнести фразу" title="Произнести фразу">${SOUND_ICON}</button></div>`;
    inner += `<div class="tt-lemma">слова по отдельности (нажмите для перевода):</div>`;
    inner += `<div class="tt-phrase-words">${buildLineHtml(text)}</div>`;
    if(sentence && sentence.toLowerCase() !== text.toLowerCase()){
      inner += `<div class="tt-context-row">
        <div class="tt-context">${highlightInSentence(sentence, text)}</div>
        <button class="tt-speak tt-speak-sm" id="ttSpeakContext" aria-label="Прочитать предложение" title="Прочитать предложение">${SOUND_ICON}</button>
      </div>`;
    }
    if(translationStatus === "loading"){
      inner += `<div class="tt-translation loading">AI переводит фразу…</div>`;
    } else if(translationStatus === "failed"){
      inner += `<div class="tt-translation error">${aiTranslationErrorText()}</div>
        <div class="tt-actions tt-retry-actions"><button class="primary" id="ttPhraseRetry">Повторить</button></div>`;
    } else {
      inner += `<div class="tt-translation">${escapeHtml(translation)}</div>
        <div class="tt-source">переведено с помощью AI${sentence ? " по контексту" : ""}</div>`;
    }

    if(existing){
      inner += `<div class="tt-status">Сохранено как фраза, статус: ${existing.status==="known" ? "изучено" : "в изучении"}</div>
        <div class="tt-actions">
          <button id="ttPhraseToggle">${existing.status==="known" ? "Вернуть в изучение" : "Отметить как изучено"}</button>
          <button class="danger" id="ttPhraseRemove">Убрать из словаря</button>
        </div>`;
    } else if(translationStatus === "done"){
      inner += `<div class="tt-actions"><button class="primary" id="ttPhraseSave">Сохранить фразу</button></div>`;
    }

    layer.innerHTML = `<div class="tooltip wide" id="ttBox">${inner}</div>`;
    const box = document.getElementById("ttBox");
    const rect = range.getBoundingClientRect();
    const top = window.scrollY + rect.bottom + 8;
    let left = window.scrollX + rect.left;
    const minLeft = window.scrollX + 8;
    const maxLeft = window.scrollX + document.documentElement.clientWidth - box.offsetWidth - 8;
    left = Math.max(minLeft, Math.min(left, maxLeft));
    box.style.top = top + "px";
    box.style.left = left + "px";

    document.getElementById("ttClose").addEventListener("click", hideTooltip);
    document.getElementById("ttSpeak").addEventListener("click", ()=>speak(text));
    document.getElementById("ttSpeakContext")?.addEventListener("click", ()=>speak(sentence));
    document.getElementById("ttPhraseRetry")?.addEventListener("click", loadAiTranslation);
    document.getElementById("ttPhraseToggle")?.addEventListener("click", ()=>{
      const newStatus = existing.status === "known" ? "learning" : "known";
      setStatus(key, newStatus);
      showToast(newStatus === "known" ? "Отмечено как изучено ✓" : "Возвращено в «В изучении» ✓");
      paint();
    });
    document.getElementById("ttPhraseRemove")?.addEventListener("click", ()=>{
      removeWord(key);
      showToast("Убрано из словаря");
      paint();
    });
    document.getElementById("ttPhraseSave")?.addEventListener("click", ()=>{
      addPhrase(text, translation, sentence, {
        sentenceTranslation:contextual && contextual.sentenceTranslation,
        matchedFragment:contextual && contextual.matchedFragment,
        source:"ai"
      });
      showToast("Фраза добавлена в «В изучении» ✓");
      paint();
    });
  }

  function loadAiTranslation(){
    translationStatus = "loading";
    paint();
    fetchContextualWordTranslation(text, sentence || text).then(result=>{
      if(reqId !== tooltipRequestId) return;
      if(!result){
        translationStatus = "failed";
        paint();
        return;
      }
      contextual = result;
      translation = result.translation;
      translationStatus = "done";
      persistAiTranslation(key, sentence, result);
      paint();
    });
  }

  paint();
  if(!translation) loadAiTranslation();
}


/* ============================================================
   МОЙ СЛОВАРЬ
   ============================================================ */
function renderDictionary(){
  const due = Object.values(state.userWords).filter(word=>isReviewDue(word)).length;
  const review = document.getElementById("dictionaryReview");
  review.disabled = !due;
  review.textContent = due ? "Повторить "+wordCountLabel(due) : "На сегодня повторений нет";
  const content = document.getElementById("dictContent");
  let entries = Object.entries(state.userWords);
  if(currentFilter !== "all") entries = entries.filter(([,v])=>v.status===currentFilter);
  entries.sort((a,b)=>b[1].addedAt - a[1].addedAt);

  if(entries.length === 0){
    content.innerHTML = `<div class="empty-state">
      ${currentFilter==="all"
        ? "Словарь пока пуст. Откройте текст и нажимайте на слова, чтобы добавлять их сюда."
        : "Здесь пока ничего нет для этого фильтра."}
      <br><button class="btn" id="dictGoRead">Перейти к текстам</button>
    </div>`;
    const goRead = document.getElementById("dictGoRead");
    if(goRead) goRead.addEventListener("click", ()=>showView("library"));
    return;
  }

  content.innerHTML = `<div class="dict-grid">${entries.map(([key,v])=>`
    <div class="dict-chip" data-key="${escapeHtml(key)}">
      <div class="w-row" style="display:flex;align-items:baseline;justify-content:space-between;gap:6px;">
        <span class="w">${escapeHtml(key)}</span>
        <button class="tt-speak" data-speak="${escapeHtml(key)}" aria-label="Произнести" title="Произнести" style="width:22px;height:22px;font-size:11px;">${SOUND_ICON}</button>
      </div>
      <div class="dict-ipa loading" data-ipa-key="${escapeHtml(key)}">ищем транскрипцию…</div>
      <div class="t${translationForContext(v, v.example) ? "" : " pending"}">${escapeHtml(translationForContext(v, v.example) || "AI-перевод ещё не получен")}</div>
      ${translationForContext(v, v.example) ? "" : `<button class="dict-ai-translate" data-translate-key="${escapeHtml(key)}" type="button">Получить AI-перевод</button>`}
      ${v.example ? `<div class="ex-row">
        <div class="ex">${highlightInSentence(v.example, key)}</div>
        <button class="tt-speak tt-speak-sm" data-speak-example="${escapeHtml(v.example)}" aria-label="Прочитать предложение" title="Прочитать предложение">${SOUND_ICON}</button>
      </div>` : ""}
      <div class="dict-review ${isReviewDue(v) ? "due" : ""}">${reviewDueLabel(v)}</div>
      <span class="badge ${v.status}">${v.status==="known" ? "изучено" : "в изучении"}</span>
      ${v.type==="phrase" ? `<span class="badge" style="background:var(--amber-soft2);color:var(--ink-soft);">фраза</span>` : ""}
      <div class="chip-actions">
        ${v.status==="known"
          ? `<button data-act="learning">В изучение</button>`
          : `<button data-act="known">Изучено</button>`}
        <button data-act="remove">Удалить</button>
      </div>
    </div>`).join("")}</div>`;

  content.querySelectorAll(".dict-chip").forEach(chip=>{
    const key = chip.dataset.key;
    chip.querySelectorAll("button[data-act]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        if(btn.dataset.act === "remove") removeWord(key);
        else setStatus(key, btn.dataset.act);
        renderDictionary();
      });
    });
    const speakBtn = chip.querySelector("[data-speak]");
    if(speakBtn) speakBtn.addEventListener("click", ()=>speak(key));
    const speakExampleBtn = chip.querySelector("[data-speak-example]");
    if(speakExampleBtn) speakExampleBtn.addEventListener("click", ()=>speak(speakExampleBtn.dataset.speakExample));
    const translateBtn = chip.querySelector("[data-translate-key]");
    if(translateBtn) translateBtn.addEventListener("click", async ()=>{
      const word = state.userWords[key];
      if(!word) return;
      translateBtn.disabled = true;
      translateBtn.textContent = "AI переводит…";
      const contextual = await fetchContextualWordTranslation(key, word.example || key);
      if(!translateBtn.isConnected) return;
      if(!contextual){
        translateBtn.disabled = false;
        translateBtn.textContent = "Повторить";
        return;
      }
      persistAiTranslation(key, word.example || "", contextual);
      renderDictionary();
    });
  });

  content.querySelectorAll(".dict-ipa").forEach(ipaEl=>{
    fetchTranscription(ipaEl.dataset.ipaKey,3500,state.userWords[ipaEl.dataset.ipaKey]?.example||'').then(result=>{
      if(!ipaEl.isConnected) return;
      if(result && result.ipa){
        ipaEl.textContent = result.ipa+(result.estimated?' · вариант ИИ':'');
        ipaEl.classList.remove("loading");
      } else {
        ipaEl.textContent = 'Транскрипция пока недоступна';
        ipaEl.classList.remove('loading');
        ipaEl.classList.add('unavailable');
      }
    });
  });

}

/* ============================================================
   ТРЕНИРОВКА (ФЛЕШ-КАРТОЧКИ)
   ============================================================ */
function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]] = [arr[j],arr[i]];
  }
  return arr;
}

function translationForContext(word, context){
  if(context && word && word.contextTranslations && word.contextTranslations[context]){
    return word.contextTranslations[context];
  }
  return word ? word.translation || "" : "";
}

function sentenceTranslationForContext(word, context){
  const local = localContextTranslation(context); if(local) return local;
  return context && word && word.contextSentenceTranslations
    ? word.contextSentenceTranslations[context] || ""
    : "";
}

function matchedFragmentForContext(word, context){
  return context && word && word.contextMatchedFragments
    ? word.contextMatchedFragments[context] || ""
    : "";
}

function buildPracticeQueue(){
  practiceQueue = shuffle(Object.entries(state.userWords)
    .filter(([,v])=>isReviewDue(v))
    .map(([k,v])=>{
      const example = v.example || "";
      return {
        key:k,
        translation:translationForContext(v, example),
        example,
        sentenceTranslation:sentenceTranslationForContext(v, example),
        matchedFragment:matchedFragmentForContext(v, example),
        reviewLevel:v.reviewLevel
      };
    }));
  practiceIndex = 0;
  practiceRevealed = false;
}

function isQuizWord(key){
  return /^[A-Za-z]+(?:['-][A-Za-z]+)*$/.test(key);
}

function quizWordPattern(key){
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp("\\b" + escaped + "\\b", "i");
}

function buildQuizSentence(sentence, key){
  const match = quizWordPattern(key).exec(sentence);
  if(!match) return null;
  return escapeHtml(sentence.slice(0, match.index)) +
    `<span class="quiz-blank" aria-label="пропущенное слово">&nbsp;</span>` +
    escapeHtml(sentence.slice(match.index + match[0].length));
}

function buildQuizOptions(correct){
  const pool = [...new Set([...Object.keys(state.userWords), ...Object.keys(BASE_DICT)])]
    .filter(key=>key !== correct && isQuizWord(key));
  shuffle(pool);
  pool.sort((a,b)=>Math.abs(a.length - correct.length) - Math.abs(b.length - correct.length));
  return shuffle([correct, ...pool.slice(0, 3)]);
}

function quizContextsFor(key, word){
  const candidates = mergeContexts(word, word.example);
  allTexts().forEach(text=>{
    splitSentences(text.body).forEach(sentence=>{
      const clean = sentence.trim();
      if(clean.length >= 20 && clean.length <= 220 && quizWordPattern(key).test(clean)) candidates.push(clean);
    });
  });
  return [...new Set(candidates)].filter(sentence=>quizWordPattern(key).test(sentence));
}

function selectQuizContext(key, word){
  const contexts = quizContextsFor(key, word);
  if(!contexts.length) return null;
  const current = word.lastQuizContext || word.example;
  if(word.status === "known" && contexts.length > 1){
    const index = contexts.indexOf(current);
    return contexts[(index + 1 + contexts.length) % contexts.length];
  }
  return contexts.includes(word.example) ? word.example : contexts[0];
}

function buildQuizQueue(){
  quizQueue = shuffle(Object.entries(state.userWords)
    .filter(([key, value])=>isReviewDue(value) && isQuizWord(key))
    .map(([key, value])=>{
      const context = selectQuizContext(key, value);
      return context ? {
        key,
        translation:translationForContext(value, context),
        example:context,
        sentenceTranslation:sentenceTranslationForContext(value, context),
        matchedFragment:matchedFragmentForContext(value, context),
        options:buildQuizOptions(key),
        wasKnown:value.status === "known"
      } : null;
    })
    .filter(Boolean));
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
}

function resetPracticeSession(){
  if(practiceMode === "quiz") buildQuizQueue();
  else buildPracticeQueue();
  renderPractice();
}
let practiceRequestId = 0;
let practiceKeyHandler = null; // глобальный обработчик клавиш — нужно чистить при смене карточки

function renderPractice(){
  if(practiceMode === "quiz") renderQuiz();
  else renderFlashcards();
}

function renderFlashcards(){
  const reqId = ++practiceRequestId;
  const content = document.getElementById("practiceContent");

  // Убираем предыдущий обработчик клавиш
  if(practiceKeyHandler){ document.removeEventListener("keydown", practiceKeyHandler); practiceKeyHandler = null; }

  if(practiceQueue.length === 0){
    content.innerHTML = `<div class="empty-state">
      На сегодня повторений нет. ${escapeHtml(nextReviewSummary())}
      <br><button class="btn" id="practiceGoRead">Перейти к текстам</button>
    </div>`;
    const goRead = document.getElementById("practiceGoRead");
    if(goRead) goRead.addEventListener("click", ()=>showView("library"));
    return;
  }

  const item = practiceQueue[practiceIndex];
  practiceRevealed = false;

  // Вычисляем перевод слова (первое значение без уточнений) для подсветки
  const wordRu = item.matchedFragment
    || (item.translation ? item.translation.split(/[,，;(]/)[0].trim() : null);

  content.innerHTML = `
    <div class="practice-wrap">
      <div class="fc-progress">
        <span>Карточка ${practiceIndex + 1}&thinsp;/&thinsp;${practiceQueue.length}</span>
        <span>${reviewDueLabel(state.userWords[item.key])}</span>
      </div>

      <div class="fc-scene" id="fcScene" tabindex="0" role="button" aria-label="Нажмите, чтобы перевернуть карточку">
        <div class="fc-card" id="fcCard">

          <div class="fc-front">
            <div class="fc-side-label">🇬🇧 English</div>
            <div class="fc-word-row-en">
              <span class="fc-word-en">${escapeHtml(item.key)}</span>
              <button class="tt-speak" id="pSpeak" aria-label="Произнести" title="Произнести">${SOUND_ICON}</button>
            </div>
            <div class="fc-ipa loading" id="fcIpa"></div>
            ${item.example ? `
              <div class="fc-example-row">
                <div class="fc-example">${highlightInSentence(item.example, item.key)}</div>
                <button class="btn fc-listen" type="button" id="pSpeakEx">${SOUND_ICON}<span>Прослушать предложение</span></button>
              </div>
            ` : ""}
          </div>

          <div class="fc-back">
            <div class="fc-side-label">🇷🇺 Русский</div>
            <div class="fc-word-ru${item.translation ? "" : " loading"}" id="fcWordRu">${escapeHtml(item.translation || "AI переводит…")}</div>
            <div class="fc-ai-error hidden" id="fcAiError">
              <span id="fcAiErrorText">Не удалось получить AI-перевод.</span>
              <button type="button" id="fcRetryTranslation">Повторить</button>
            </div>
            ${item.example
              ? `<div class="fc-context-back${item.translation ? "" : " loading"}" id="fcContextBack">${
                  item.sentenceTranslation
                    ? (wordRu ? highlightInSentence(item.sentenceTranslation, wordRu) : escapeHtml(item.sentenceTranslation))
                    : (item.translation ? "" : "AI переводит контекст…")
                }</div>`
              : `<div class="fc-hint">нажмите, чтобы увидеть английское слово</div>`}
          </div>

        </div>
      </div>

      <div class="practice-actions hidden" id="practiceActions">
        <button class="btn-forgot" id="pForgot">✗ Забыл</button>
        <button class="btn-know" id="pRemember">✓ Помню</button>
      </div>
      <div class="practice-progress">К повторению: ${practiceQueue.length}</div>
      <div class="fc-keyboard-hint"><kbd class="kbd">Пробел</kbd> перевернуть &nbsp; <kbd class="kbd">→</kbd> помню &nbsp; <kbd class="kbd">←</kbd> забыл</div>
    </div>`;

  /* ── Переворачивание ─────────────────────────── */
  const scene  = document.getElementById("fcScene");
  const card   = document.getElementById("fcCard");
  const actions = document.getElementById("practiceActions");

  function flip(){
    practiceRevealed = !practiceRevealed;
    card.classList.toggle("flipped", practiceRevealed);
    actions.classList.toggle("hidden", !practiceRevealed);
    if(practiceRevealed) speak(item.key);
  }
  scene.addEventListener("click", flip);
  scene.addEventListener("keydown", e=>{ if(e.key === " " || e.key === "Enter"){ e.preventDefault(); flip(); } });

  /* ── Обработчик клавиш для кнопок после переворота ── */
  practiceKeyHandler = (e)=>{
    const inPractice = activeView === "practice";
    if(!inPractice || activeView !== "practice" || document.getElementById("lessonDialog")?.open){ return; }
    if(e.key === " " || e.key === "Enter"){ e.preventDefault(); flip(); }
    else if(e.key === "ArrowRight" && practiceRevealed){ document.getElementById("pRemember")?.click(); }
    else if(e.key === "ArrowLeft"  && practiceRevealed){ document.getElementById("pForgot")?.click(); }
  };
  document.addEventListener("keydown", practiceKeyHandler);

  /* ── Кнопки оценки ──────────────────────────── */
  document.getElementById("pRemember").addEventListener("click", ()=>{
    recordReview(item.key, true, item.example);
    practiceQueue.splice(practiceIndex, 1);
    afterPracticeStep();
  });
  document.getElementById("pForgot").addEventListener("click", ()=>{
    recordReview(item.key, false, item.example);
    practiceQueue.splice(practiceIndex, 1);
    afterPracticeStep();
  });

  /* ── Кнопки озвучки ─────────────────────────── */
  document.getElementById("pSpeak").addEventListener("click", e=>{ e.stopPropagation(); speak(item.key); });
  const speakEx = document.getElementById("pSpeakEx");
  if(speakEx) speakEx.addEventListener("click", e=>{ e.stopPropagation(); speak(item.example); });
  document.getElementById("fcRetryTranslation").addEventListener("click", event=>{
    event.stopPropagation();
    loadFlashcardAiTranslation();
  });

  /* ── Транскрипция ───────────────────────────── */
  fetchTranscription(item.key).then(result=>{
    if(reqId !== practiceRequestId) return;
    const ipaEl = document.getElementById("fcIpa");
    if(!ipaEl) return;
    if(result && result.ipa){ ipaEl.textContent = result.ipa; ipaEl.classList.remove("loading"); }
    else { ipaEl.remove(); }
  });

  /* ── AI-перевод слова и предложения ─────────── */
  function loadFlashcardAiTranslation(){
    const wordEl = document.getElementById("fcWordRu");
    const backEl = document.getElementById("fcContextBack");
    const errorEl = document.getElementById("fcAiError");
    if(wordEl){
      wordEl.textContent = "AI переводит…";
      wordEl.classList.add("loading");
    }
    if(backEl){
      backEl.textContent = "переводим предложение…";
      backEl.classList.add("loading");
    }
    if(errorEl) errorEl.classList.add("hidden");
    fetchContextualWordTranslation(item.key, item.example || item.key).then(contextual=>{
      if(reqId !== practiceRequestId) return;
      if(!contextual){
        if(wordEl){
          wordEl.textContent = "";
          wordEl.classList.remove("loading");
        }
        if(backEl){
          backEl.textContent = "";
          backEl.classList.remove("loading");
        }
        if(errorEl){
          const errorText = document.getElementById("fcAiErrorText");
          if(errorText) errorText.textContent = aiTranslationErrorText();
          errorEl.classList.remove("hidden");
        }
        return;
      }
      item.translation = contextual.translation;
      item.sentenceTranslation = contextual.sentenceTranslation;
      item.matchedFragment = contextual.matchedFragment;
      persistAiTranslation(item.key, item.example, contextual);
      if(wordEl){
        wordEl.textContent = contextual.translation;
        wordEl.classList.remove("loading");
      }
      if(backEl){
        backEl.innerHTML = highlightInSentence(contextual.sentenceTranslation, contextual.matchedFragment);
        backEl.classList.remove("loading");
      }
      if(errorEl) errorEl.classList.add("hidden");
    });
  }
  if(!item.translation) loadFlashcardAiTranslation();
}

function afterPracticeStep(){
  practiceRevealed = false;
  if(practiceKeyHandler){ document.removeEventListener("keydown", practiceKeyHandler); practiceKeyHandler = null; }
  if(practiceIndex >= practiceQueue.length) practiceIndex = 0;
  renderPractice();
}

function renderQuiz(){
  const content = document.getElementById("practiceContent");
  if(practiceKeyHandler){ document.removeEventListener("keydown", practiceKeyHandler); practiceKeyHandler = null; }

  if(quizQueue.length === 0){
    content.innerHTML = `<div class="empty-state">
      Сейчас нет вопросов для повторения. ${escapeHtml(nextReviewSummary())}
      <br><button class="btn" id="quizGoRead">Перейти к текстам</button>
    </div>`;
    document.getElementById("quizGoRead")?.addEventListener("click", ()=>showView("library"));
    return;
  }

  if(quizIndex >= quizQueue.length){
    const percent = Math.round((quizScore / quizQueue.length) * 100);
    content.innerHTML = `<div class="quiz-result">
      <div class="quiz-result-label">Квиз завершён</div>
      <strong>${quizScore}&thinsp;/&thinsp;${quizQueue.length}</strong>
      <p>${percent >= 80 ? "Отличный результат." : percent >= 50 ? "Хороший результат — попробуйте ещё раз." : "Повторите слова и пройдите квиз снова."}</p>
      <button class="btn" id="quizRestart">Пройти ещё раз</button>
    </div>`;
    document.getElementById("quizRestart").addEventListener("click", ()=>{
      buildQuizQueue();
      renderQuiz();
    });
    return;
  }

  const item = quizQueue[quizIndex];
  const sentence = buildQuizSentence(item.example, item.key);
  quizAnswered = false;

  content.innerHTML = `<div class="quiz-wrap">
    <div class="quiz-meta">
      <span>Вопрос ${quizIndex + 1}&thinsp;/&thinsp;${quizQueue.length}</span>
      <span>Верно: ${quizScore}</span>
    </div>
    <div class="quiz-question">
      <div class="quiz-label">${item.wasKnown ? "Новый контекст · повторение" : "Выберите пропущенное слово"}</div>
      <div class="quiz-sentence-row">
        <p class="quiz-sentence">${sentence}</p>
        <button class="tt-speak" id="quizSpeak" aria-label="Прослушать предложение" title="Прослушать предложение">${SOUND_ICON}</button>
      </div>
      <div class="quiz-options">
        ${item.options.map((option, index)=>`<button type="button" data-quiz-option="${escapeHtml(option)}">
          <span class="quiz-option-index">${index + 1}</span>
          <span>${escapeHtml(option)}</span>
        </button>`).join("")}
      </div>
      <div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div>
    </div>
    <button class="btn quiz-next hidden" id="quizNext">Следующий вопрос</button>
    <div class="fc-keyboard-hint"><kbd class="kbd">1–4</kbd> выбрать ответ &nbsp; <kbd class="kbd">Enter</kbd> дальше</div>
  </div>`;

  const optionButtons = [...content.querySelectorAll("[data-quiz-option]")];
  const feedback = document.getElementById("quizFeedback");
  const nextBtn = document.getElementById("quizNext");
  function loadQuizAiTranslation(){
    return fetchContextualWordTranslation(item.key, item.example).then(contextual=>{
      if(!contextual) return null;
      item.translation = contextual.translation;
      item.sentenceTranslation = contextual.sentenceTranslation;
      item.matchedFragment = contextual.matchedFragment;
      persistAiTranslation(item.key, item.example, contextual);
      return contextual;
    });
  }
  const contextualPromise = item.translation
    ? Promise.resolve(item)
    : loadQuizAiTranslation();

  function paintQuizFeedback(isCorrect){
    feedback.className = "quiz-feedback " + (isCorrect ? "success" : "error");
    const result = isCorrect
      ? `<strong>Верно.</strong>`
      : `<strong>Правильный ответ: ${escapeHtml(item.key)}.</strong>`;
    const translation = item.translation
      ? ` ${escapeHtml(item.translation)}`
      : ` <span class="quiz-ai-error">AI-перевод не получен. <button type="button" id="quizRetryTranslation">Повторить</button></span>`;
    feedback.innerHTML = `${result}${translation}<span class="quiz-review-note">${escapeHtml(reviewDueLabel(state.userWords[item.key]))}</span>`;
    document.getElementById("quizRetryTranslation")?.addEventListener("click", async ()=>{
      feedback.className = "quiz-feedback";
      feedback.textContent = "AI повторяет перевод по контексту…";
      await loadQuizAiTranslation();
      paintQuizFeedback(isCorrect);
    });
  }

  async function answer(selected, selectedButton){
    if(quizAnswered) return;
    quizAnswered = true;
    const isCorrect = selected === item.key;
    if(isCorrect) quizScore++;
    recordReview(item.key, isCorrect, item.example);

    optionButtons.forEach(button=>{
      button.disabled = true;
      if(button.dataset.quizOption === item.key) button.classList.add("correct");
    });
    if(!isCorrect) selectedButton.classList.add("wrong");

    if(!item.translation){
      feedback.className = "quiz-feedback";
      feedback.textContent = "AI переводит слово по контексту…";
      await contextualPromise;
    }
    paintQuizFeedback(isCorrect);
    nextBtn.classList.remove("hidden");
    nextBtn.focus();
  }

  optionButtons.forEach(button=>{
    button.addEventListener("click", ()=>answer(button.dataset.quizOption, button));
  });
  document.getElementById("quizSpeak").addEventListener("click", ()=>speak(item.example));
  nextBtn.addEventListener("click", ()=>{
    quizIndex++;
    renderQuiz();
  });

  practiceKeyHandler = (event)=>{
    const target = event.target;
    if(target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
    if(!quizAnswered && /^[1-4]$/.test(event.key)){
      event.preventDefault();
      optionButtons[Number(event.key) - 1]?.click();
    } else if(quizAnswered && event.key === "Enter"){
      event.preventDefault();
      nextBtn.click();
    }
  };
  document.addEventListener("keydown", practiceKeyHandler);
}


/* ============================================================
   ИНИЦИАЛИЗАЦИЯ
   ============================================================ */
function wireGlobalEvents(){
  const mobileSidebar=document.querySelector(".sidebar");
  let lastMobileScroll=window.scrollY,scrollAnchor=lastMobileScroll,scrollDirection=0;
  window.addEventListener("scroll",()=>{
    const current=Math.max(0,window.scrollY);
    const delta=current-lastMobileScroll;
    const direction=delta>0?1:delta<0?-1:scrollDirection;
    if(direction!==scrollDirection){scrollAnchor=lastMobileScroll;scrollDirection=direction;}
    if(window.innerWidth<=720&&mobileSidebar&&!document.getElementById("ttBox")){
      if(current<60||direction<0&&scrollAnchor-current>16){
        mobileSidebar.classList.remove("mobile-nav-hidden");scrollAnchor=current;
      }else if(direction>0&&current>80&&current-scrollAnchor>24){
        mobileSidebar.classList.add("mobile-nav-hidden");scrollAnchor=current;
      }
    }else if(window.innerWidth>720){
      mobileSidebar?.classList.remove("mobile-nav-hidden");
    }
    lastMobileScroll=current;
  },{passive:true});
  document.querySelectorAll(".nav button[data-view]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const view = btn.dataset.view;
      if(view === "reader" && !currentText) return;
      if(view !== "practice" && practiceKeyHandler){
        document.removeEventListener("keydown", practiceKeyHandler);
        practiceKeyHandler = null;
      }
      showView(view);
      if(view === "dictionary") renderDictionary();
      if(view === "practice") resetPracticeSession();
        });
  });

  document.querySelectorAll("[data-practice-mode]").forEach(button=>{
    button.addEventListener("click", ()=>{
      practiceMode = button.dataset.practiceMode;
      document.querySelectorAll("[data-practice-mode]").forEach(tab=>{
        const active = tab === button;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      resetPracticeSession();
    });
  });

  document.querySelectorAll("[data-library-view]").forEach(button=>{
    button.addEventListener("click", ()=>{
      libraryView = button.dataset.libraryView;
      closeCustomForm();
      renderLibrary();
    });
  });

  document.getElementById("readerBack").addEventListener("click", ()=>showView("library"));
  document.getElementById("readerPrepRetry").addEventListener("click", retryReaderPreparation);
  document.getElementById("resumeRead").onclick = ()=>{const text=resumableText(); if(text) openText(text);};
  document.getElementById("dictionaryReview").onclick = ()=>{
    showView("practice");
    document.querySelector('[data-practice-mode="flashcards"]').click();
  };
  document.getElementById("quickRead").onclick = ()=>openText(allTexts().find(t=>t.id==="era-first-day") || allTexts()[0]);
  document.getElementById("libraryCreate").onclick = ()=>toggleCustomForm(true);
  document.getElementById("finishRead").onclick = ()=>{
    if(!currentText || state.readTextIds.includes(currentText.id)) return;
    state.readTextIds.push(currentText.id);
    state.unfinished = (state.unfinished || []).filter(id=>id!==currentText.id);
    state.readingDates[currentText.id] = Date.now();
    saveState();
    updateStatsUI();
    document.getElementById("finishRead").classList.add("hidden");
    const next = document.getElementById("nextRead");
    next.classList.remove("hidden");
    next.focus();
  };
  document.getElementById("nextRead").onclick = ()=>{
    const texts = allTexts().filter(t=>t.id!==currentText.id && !state.archivedTextIds.includes(t.id));
    const next = texts.find(t=>!state.readTextIds.includes(t.id)) || texts[0];
    if(next) { openText(next); window.scrollTo(0,0); }
    else showView("library");
  };
  document.getElementById("archiveTextBtn").addEventListener("click", toggleCurrentTextArchive);
  document.getElementById("fontDecrease").addEventListener("click", ()=>changeFontSize(-FONT_STEP));
  document.getElementById("fontIncrease").addEventListener("click", ()=>changeFontSize(FONT_STEP));
  document.getElementById("readAloudBtn").addEventListener("click", ()=>{
    const btn = document.getElementById("readAloudBtn");
    if(btn.dataset.playing === "1"){
      stopReading();
    } else if(currentText){
      readTextAloud(currentText.body);
    }
  });
  document.getElementById("floatingStopBtn").addEventListener("click", stopReading);

  document.querySelectorAll(".dict-tabs button").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      currentFilter = btn.dataset.filter;
      document.querySelectorAll(".dict-tabs button").forEach(b=>b.classList.toggle("active", b===btn));
      renderDictionary();
    });
  });

  document.getElementById("exportBtn").addEventListener("click", exportData);
  document.getElementById("importBtn").addEventListener("click", ()=>{
    document.getElementById("importFile").click();
  });
  document.getElementById("importFile").addEventListener("change", (e)=>{
    const file = e.target.files && e.target.files[0];
    if(file) importDataFromFile(file);
    e.target.value = "";
  });
  document.getElementById("voiceSettingsBtn").addEventListener("click", (e)=>{
    e.stopPropagation();
      toggleVoicePanel();
  });
  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);

  const preserveReadingSession = ()=>{
    persistViewSession();
    clearTimeout(saveTimer);
    void persistState();
  };
  document.addEventListener("visibilitychange", ()=>{
    if(document.visibilityState === "hidden") preserveReadingSession();
  });
  window.addEventListener("pagehide", preserveReadingSession);

  document.addEventListener("click", (e)=>{
    if(!e.target.closest("#voicePanel, #voiceSettingsBtn")){
      if(document.getElementById("voicePanel")) closeSettingsPanel();
    }
    const sel = window.getSelection();
    if(sel && !sel.isCollapsed && sel.toString().trim().length > 0){
      return; // активное выделение обрабатывается через mouseup ниже
    }
    const wordEl = e.target.closest(".word");
    if(wordEl){
      if(wordEl.closest("#readerBody")){
        const sentence = readerSentences[Number(wordEl.dataset.sidx)];
        if(readerPreparation.status === "loading" && readerPreparation.cached === 0) return;
      }
      showTooltip(wordEl, wordEl.dataset.token);
      return;
    }
    if(!e.target.closest("#tooltipLayer")) hideTooltip();
  });
  document.addEventListener("keydown", (e)=>{
    if(e.key === "Escape"){
          closeSettingsPanel();
    }
  });

  // Мышью обрабатываем диапазон сразу после отпускания. На сенсорном экране
  // первое долгое нажатие обычно выделяет одно слово, поэтому не снимаем
  // диапазон: пользователь должен успеть растянуть нативные маркеры до фразы.
  let mousePointerActive = false;
  let activeTouches = 0;
  let lastTouchAt = 0;
  document.addEventListener("mousedown", ()=>{
    if(Date.now() - lastTouchAt < 1500) return;
    mousePointerActive = true;
  });
  document.addEventListener("mouseup", ()=>{
    if(Date.now() - lastTouchAt < 1500) return;
    mousePointerActive = false;
    setTimeout(handleSelectionUp, 30);
  });
  document.addEventListener("touchstart", (e)=>{
    lastTouchAt = Date.now();
    activeTouches = e.touches ? e.touches.length : 1;
  }, {passive:true});

  let selectionSettleTimer = null;
  const scheduleSettledTouchSelection = ()=>{
    clearTimeout(selectionSettleTimer);
    selectionSettleTimer = setTimeout(()=>{
      const sel = window.getSelection();
      if(!sel || sel.isCollapsed || !isSelectionInsideContent(sel)) return;
      const isCoarsePointer = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      const isTouchSelection = isCoarsePointer || Date.now() - lastTouchAt < 5000;
      if(isTouchSelection){
        if(activeTouches > 0 || wordTokens(sel.toString()).length < 2) return;
      } else if(mousePointerActive){
        return;
      }
      handleSelectionUp();
    }, 700);
  };
  document.addEventListener("touchend", (e)=>{
    lastTouchAt = Date.now();
    activeTouches = e.touches ? e.touches.length : 0;
    scheduleSettledTouchSelection();
  });
  document.addEventListener("touchcancel", ()=>{
    lastTouchAt = Date.now();
    activeTouches = 0;
  });
  document.addEventListener("selectionchange", ()=>{
    scheduleSettledTouchSelection();
  });

  document.addEventListener("keydown", (e)=>{
    if(e.key === "Escape"){ hideTooltip(); return; }
    if((e.key === "Enter" || e.key === " ") && e.target.classList.contains("word")){
      e.preventDefault();
      if(e.target.closest("#readerBody")){
        const sentence = readerSentences[Number(e.target.dataset.sidx)];
        if(readerPreparation.status === "loading" && readerPreparation.cached === 0) return;
      }
      showTooltip(e.target, e.target.dataset.token);
    }
  });
}

function isSelectionInsideContent(sel){
  if(!sel.rangeCount) return false;
  const range = sel.getRangeAt(0);
  const contentRoot = (node)=>{
    const el = node.nodeType === 1 ? node : node.parentElement;
    return el ? el.closest(".reader-body") : null;
  };
  const startRoot = contentRoot(range.startContainer);
  const endRoot = contentRoot(range.endContainer);
  return !!(startRoot && startRoot === endRoot);
}
// Находит предложение-контекст, в котором началось выделение, используя
// data-sidx ближайшего слова — тот же индекс, что заполняется при рендере текста.
function findContainingSentence(sel){
  if(!sel.rangeCount) return null;
  const range = sel.getRangeAt(0);
  const closestIndexedWord = (node)=>{
    const el = node.nodeType === 1 ? node : node.parentElement;
    return el ? el.closest(".word[data-sidx]") : null;
  };
  const root = (range.commonAncestorContainer.nodeType === 1
    ? range.commonAncestorContainer
    : range.commonAncestorContainer.parentElement)?.closest(".reader-body");
  if(root){
    const sentenceIndexes = Array.from(root.querySelectorAll(".word[data-sidx]"))
      .filter(word=>{
        try { return range.intersectsNode(word); } catch (_) { return false; }
      })
      .map(word=>Number(word.dataset.sidx))
      .filter(Number.isInteger);
    if(sentenceIndexes.length){
      const firstIndex = Math.min(...sentenceIndexes);
      const lastIndex = Math.max(...sentenceIndexes);
      return readerSentences.slice(firstIndex, lastIndex + 1).join(" ");
    }
  }
  const wordEl = closestIndexedWord(range.startContainer) || closestIndexedWord(range.endContainer);
  if(!wordEl) return null;
  const sidx = wordEl.dataset.sidx;
  return readerSentences[sidx] || null;
}
function handleSelectionUp(){
  const sel = window.getSelection();
  if(!sel || sel.isCollapsed) return;
  const text = sel.toString().trim();
  if(!text || !isSelectionInsideContent(sel)) return;
  const selectionElement = sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement;
  if(selectionElement && selectionElement.closest("#readerBody")
    && readerPreparation.status === "loading" && readerPreparation.cached === 0) return;
  // Запоминаем контекстное предложение и положение ДО того, как снимем
  // выделение — иначе данные о диапазоне будут потеряны.
  const sentence = findContainingSentence(sel);
  const rect = sel.getRangeAt(0).getBoundingClientRect();
  const anchor = { getBoundingClientRect: () => rect };
  // Снимаем нативное выделение — это убирает системное меню
  // (копировать/найти и т.п.), которое мешает на телефоне.
  sel.removeAllRanges();
  const tokens = wordTokens(text);
  if(tokens.length <= 1){
    // выделено фактически одно слово — показываем привычную подсказку для слова
    if(tokens.length === 1) showTooltip(anchor, tokens[0], sentence);
    return;
  }
  showPhraseTooltip(anchor, text, sentence);
}


async function init(){
  await loadState();
  applyTheme();
  applyFontSize();
  renderLibrary();
  updateStatsUI();
  wireGlobalEvents();
  restoreViewSession();
  const works = await checkStorageWorks();
  const indicator = document.getElementById("storageIndicator");
  if(indicator){
    if(storageBackend === "local"){
      indicator.textContent = works ? "· прогресс сохранён в браузере" : "· сохранение сейчас не работает";
    } else {
      indicator.textContent = works ? "· сохранение: через Claude" : "· сохранение сейчас не работает";
    }
  }
  if(!works) showStorageWarningBanner(); window.dispatchEvent(new Event("readfox:ready"));
}
function localContextTranslation(sentence){return window.ReadFoxLibrary?.translate(sentence)||window.ReadFoxAcademy?.translateContext?.(sentence)||"";}
function showLocalWordTooltip(anchor, token, forcedSentence, preset){
  if(localTooltipCleanup){localTooltipCleanup();localTooltipCleanup=null;}
  const requestId=++tooltipRequestId;
  const lexical=lookupWord(token), isPhrase=wordTokens(token).length>1;
  const key=isPhrase?token.trim().toLowerCase():lexical?.key||token.trim().toLowerCase();
  const sentence=forcedSentence||readerSentences[Number(anchor.dataset?.sidx)]||token;
  const textAtOpen=currentText;
  const previous=state.userWords[key];
  const cached=cachedContextualTranslation(token,sentence);
  const localMeaning=isPhrase?window.ReadFoxLibrary?.translate(token):window.ReadFoxLibrary?.word(token,sentence);
  const ownMeaning=previous?.translationSource==="manual"
    ?previous?.contextTranslations?.[sentence]||previous?.translation:"";
  let translation=ownMeaning||localMeaning||previous?.contextTranslations?.[sentence]
    ||cached?.translation||previous?.translation||lexical?.translation||"";
  const presetSentence=preset&&typeof preset.sentenceTranslation==="string"?preset.sentenceTranslation.trim():"";
  let contextTranslation=presetSentence||previous?.contextSentenceTranslations?.[sentence]
    ||cached?.sentenceTranslation||localContextTranslation(sentence);
  let source=ownMeaning?"manual":localMeaning?"dictionary":cached?"ai":"dictionary";
  let contextBusy=false,wordBusy=false,failed=false;
  const ipaKey=token.toLowerCase().replace(/’/g,"'");
  const knownPronunciation=Object.prototype.hasOwnProperty.call(transcriptionCache,ipaKey)
    ?transcriptionCache[ipaKey]:null;
  const knownIpa=knownPronunciation?.ipa||null;
  const layer=document.getElementById("tooltipLayer");
  const rect=anchor.getBoundingClientRect();
  layer.innerHTML='<div class="tooltip local-tooltip '+(isPhrase?"wide":"")+'" id="ttBox" role="dialog" aria-label="Перевод выделенного текста">'+
    '<button class="tt-close" id="ttClose" aria-label="Закрыть перевод">×</button><div class="tt-word-row"><strong class="tt-word">'+escapeHtml(token)+'</strong><button class="tt-speak" id="ttSpeak" aria-label="Произнести выделенное">'+SOUND_ICON+'</button></div>'+
    (!isPhrase?'<div class="tt-ipa'+(knownIpa?"":" loading")+'" id="localIpa">'+(knownIpa?escapeHtml(knownIpa)+(knownPronunciation.estimated?" · вариант ИИ":""):"ищем транскрипцию…")+'</div>':"")+
    '<div class="tt-translation hidden" id="localMeaning"></div>'+
    '<p class="tt-source hidden" id="localTranslationStatus" role="status"></p>'+
    '<button class="text-action hidden" id="retryLocalTranslation" type="button">Повторить перевод</button>'+
    '<label class="local-translation-label" for="localTranslation">Свой перевод или исправление</label>'+
    '<input id="localTranslation" class="lesson-input" type="text" inputmode="text" autocomplete="off" placeholder="Например: живот" maxlength="1200">'+
    '<div class="tt-actions"><button class="primary" id="localWordSave" type="button">'+(previous?"Сохранить перевод":"В мой словарь +")+'</button>'+
    (previous?'<button class="danger" id="localWordRemove" type="button">Убрать</button>':"")+'</div>'+
    (presetSentence?'<div class="tt-actions"><button class="primary" id="ttAddLearning" type="button">+ В изучение</button><button id="ttAddKnown" type="button">Уже знаю</button></div>':"")+
    '<div class="tt-context-row"><div class="tt-context">'+escapeHtml(sentence)+'</div><button class="tt-speak tt-speak-sm" id="ttSpeakContext" type="button" aria-label="Прочитать предложение" title="Прочитать предложение">'+SOUND_ICON+'</button></div>'+
    '<div class="tt-context-translation hidden" id="localContextMeaning"><span>Перевод контекста</span><span id="localContextText"></span></div></div>';
  const box=document.getElementById("ttBox");
  const input=document.getElementById("localTranslation");
  const save=document.getElementById("localWordSave");
  function layout(){
    if(requestId!==tooltipRequestId)return;
    if(window.matchMedia("(max-width:720px)").matches){
      const viewport=window.visualViewport;
      const width=viewport?.width||window.innerWidth;
      const height=viewport?.height||window.innerHeight;
      layer.classList.add("mobile-word-tooltip");
      document.querySelector(".sidebar")?.classList.add("mobile-nav-hidden");
      box.style.position="fixed";
      box.style.left=(viewport?.offsetLeft||0)+10+"px";
      box.style.top=(viewport?.offsetTop||0)+8+"px";
      box.style.width=Math.max(240,width-20)+"px";
      box.style.maxHeight=Math.max(180,height-16)+"px";
    }else{
      layer.classList.remove("mobile-word-tooltip");
      box.style.position="absolute";
      box.style.width="";
      box.style.maxHeight="";
      const width=document.documentElement.clientWidth;
      box.style.left=Math.max(10,Math.min(rect.left,width-box.offsetWidth-10))+window.scrollX+"px";
      const top=rect.bottom+8+box.offsetHeight>innerHeight-80&&rect.top>box.offsetHeight+15
        ?rect.top-box.offsetHeight-8:rect.bottom+8;
      box.style.top=Math.max(10,top+window.scrollY)+"px";
    }
  }
  function paint(){
    if(requestId!==tooltipRequestId)return;
    const meaning=document.getElementById("localMeaning");
    meaning.textContent=translation;
    meaning.classList.toggle("hidden",!translation);
    const context=document.getElementById("localContextMeaning");
    context.classList.toggle("hidden",!contextTranslation);
    document.getElementById("localContextText").textContent=contextTranslation||"";
    const status=document.getElementById("localTranslationStatus");
    const statusText=contextBusy
      ?(translation?"ИИ переводит предложение…":"ИИ ищет перевод слова…")
      :wordBusy&&!translation?"Запасной ИИ ищет перевод слова…"
      :failed?(translation?"Перевод предложения пока недоступен.":"ИИ не ответил. Можно вписать свой перевод."):"";
    status.textContent=statusText;
    status.classList.toggle("hidden",!statusText);
    document.getElementById("retryLocalTranslation").classList.toggle("hidden",!failed);
    const ready=!!(input.value.trim()||translation);
    save.disabled=!ready;
    const addLearning=document.getElementById("ttAddLearning");
    const addKnown=document.getElementById("ttAddKnown");
    if(addLearning) addLearning.disabled=!ready;
    if(addKnown) addKnown.disabled=!ready;
    layout();
  }
  localTooltipCleanup=()=>{
    window.visualViewport?.removeEventListener("resize",layout);
    window.visualViewport?.removeEventListener("scroll",layout);
    window.removeEventListener("resize",layout);
    layer.onclick=null;
  };
  window.visualViewport?.addEventListener("resize",layout);
  window.visualViewport?.addEventListener("scroll",layout);
  window.addEventListener("resize",layout);
  layer.onclick=event=>{if(event.target===layer)hideTooltip();};
  document.getElementById("ttClose").onclick=hideTooltip;
  document.getElementById("ttSpeak").onclick=()=>speak(token);
  document.getElementById("ttSpeakContext").onclick=()=>speak(sentence);
  input.addEventListener("input",paint);
  input.addEventListener("focus",layout);
  save.onclick=()=>{
    if(requestId!==tooltipRequestId)return;
    const manual=input.value.trim();
    const value=manual||translation;
    if(!value)return;
    addWord(key,value,previous?.status||"learning",sentence,{
      sentenceTranslation:contextTranslation,
      matchedFragment:manual?"":translation,
      source:manual?"manual":source
    });
    showToast(previous?"Перевод и контекст обновлены":"Слово добавлено в твой словарь");
    hideTooltip();
  };
  document.getElementById("localWordRemove")?.addEventListener("click",()=>{removeWord(key);hideTooltip();});
  const saveAs=status=>{
    if(requestId!==tooltipRequestId)return;
    const manual=input.value.trim();
    const value=manual||translation;
    if(!value)return;
    addWord(key,value,status,sentence,{
      sentenceTranslation:contextTranslation,
      matchedFragment:manual?"":translation,
      source:manual?"manual":source
    });
    showToast(status==="known"?"Добавлено в «Изучено» ✓":"Добавлено в «В изучении» ✓");
    hideTooltip();
  };
  document.getElementById("ttAddLearning")?.addEventListener("click",()=>saveAs("learning"));
  document.getElementById("ttAddKnown")?.addEventListener("click",()=>saveAs("known"));
  async function loadWord(){
    if(wordBusy||translation||requestId!==tooltipRequestId)return;
    wordBusy=true;paint();
    const value=await fetchSimpleWordTranslation(token,sentence);
    if(requestId!==tooltipRequestId||textAtOpen!==currentText)return;
    wordBusy=false;
    if(value&&!translation){translation=value;source="ai";}
    else if(!value&&!contextBusy&&!translation)failed=true;
    paint();
  }
  async function load(){
    if(contextBusy||requestId!==tooltipRequestId)return;
    contextBusy=true;failed=false;paint();
    if(!translation)void loadWord();
    const result=await fetchContextualWordTranslation(token,sentence);
    if(requestId!==tooltipRequestId||textAtOpen!==currentText)return;
    contextBusy=false;
    if(result?.translation){
      if(!translation){translation=result.translation;source="ai";}
      if(result.sentenceTranslation&&!presetSentence)contextTranslation=result.sentenceTranslation;
    }else if(!contextTranslation)failed=true;
    paint();
  }
  document.getElementById("retryLocalTranslation").onclick=()=>{
    if(!translation)void loadWord();
    void load();
  };
  paint();
  if(!translation||!contextTranslation)void load();
  if(!isPhrase&&!knownIpa){
    fetchTranscription(token,3500,sentence).then(result=>{
      if(requestId!==tooltipRequestId||textAtOpen!==currentText)return;
      const target=document.getElementById("localIpa");
      if(!target)return;
      target.classList.remove("loading");
      target.textContent=result?.ipa
        ?result.ipa+(result.estimated?" · вариант ИИ":"")
        :"Транскрипция пока недоступна";
      layout();
    });
  }
}

window.ReadFoxBridge=Object.freeze({
  transcribe:(word,context)=>fetchTranscription(word,3500,context),
  getWords:()=>Object.entries(state.userWords).map(([key,word])=>({key,...word})),
  wordCountLabel,
  getStats:()=>({learning:Object.values(state.userWords).filter(w=>w.status==="learning").length,known:Object.values(state.userWords).filter(w=>w.status==="known").length,texts:state.readTextIds.length,due:Object.values(state.userWords).filter(w=>isReviewDue(w)).length}),
  addWords(entries){ for(const entry of entries){ const key=String(entry.key||"").trim().toLowerCase(); if(!key || ["__proto__","constructor","prototype"].includes(key) || state.userWords[key]) continue; addWord(key,String(entry.translation||""),"learning",String(entry.example||""),{sentenceTranslation:entry.sentenceTranslation||localContextTranslation(entry.example||""),source:"dictionary"}); } },
  reviewWord(key,correct){recordReview(key,!!correct);},
  openView(name){showView(name);if(name==="dictionary")renderDictionary();if(name==="practice")resetPracticeSession();if(name==="library")renderLibrary();},
  toast:showToast,
  openWord(el, token, sentence, sentenceTranslation){
    if(!el || !token) return;
    showTooltip(el, String(token), sentence || "", {sentenceTranslation: sentenceTranslation || ""});
  },
  savePhrase(text, translation){
    const phrase = String(text || "").trim();
    const meaning = String(translation || "").trim();
    if(!phrase || !meaning) return false;
    addPhrase(phrase, meaning, phrase, {sentenceTranslation: meaning, source: "manual"});
    showToast("Фраза добавлена в «В изучении» ✓");
    return true;
  },
  speak,
  translateContext:localContextTranslation,
  exportData,
  importData:importDataFromFile
});
init();

})();

