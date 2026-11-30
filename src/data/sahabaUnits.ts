import { COMPANION_UNITS } from "./companionUnits";
import { hadith, siyar, type DeepUnit } from "./deepKit";

// Deeper lessons for ten more companions, each joining the companion's own unit in the Sahabah topic after its
// starter circles. Every lesson rests on a sahih hadith (Bukhari or Muslim), or a hadith of the Sunan graded sahih or
// hasan; stories from weak chains are left out.

const KHALID: DeepUnit = {
  key: "khalid",
  topicId: "sahabah",
  branchId: "sahabi-khalid-ibn-al-walid",
  name: "Khalid ibn al-Walid",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "sword-of-allah",
      title: "One of Allah's swords",
      line: "At Mu'tah, after three leaders fell, Khalid took the flag.",
      facts: ["This was said at the Battle of Mu'tah.", "Three leaders fell before him.", "Allah gave the Muslims victory."],
      source: hadith("bukhari", "3757", "Anas ibn Malik", "Sahih", "Zaid, Ja'far and Ibn Rawaha fell carrying the flag; then one of Allah's swords took it, and Allah gave victory."),
      difficulty: 2,
      questions: [
        { q: "What did the Prophet ﷺ call Khalid?", a: "One of the swords of Allah", wrong: ["The lion of Allah", "The trustworthy one", "The truthful one"], why: "He said a sword of Allah took the flag." },
        { q: "At which battle did Khalid take the flag?", a: "Mu'tah", wrong: ["Badr", "Uhud", "Khandaq"], why: "Mu'tah was fought far north, near Sham." },
        { q: "Who carried the flag first at Mu'tah?", a: "Zaid", wrong: ["Khalid", "Ja'far", "Ibn Rawaha"], why: "Zaid, then Ja'far, then Ibn Rawaha, then Khalid." },
        { q: "The Prophet ﷺ told the people about Mu'tah before the news arrived.", tf: true, why: "Allah let him know, and his eyes filled with tears." }
      ]
    },
    {
      slug: "nine-swords",
      title: "Nine broken swords",
      line: "At Mu'tah, nine swords broke in Khalid's hand.",
      facts: ["Only a Yemeni sword was left.", "He told this himself."],
      source: hadith("bukhari", "4265", "Khalid bin Al-Walid", "Sahih", "On the day of Mu'tah nine swords broke in my hand; only a Yemeni sword of mine was left."),
      difficulty: 3,
      questions: [
        { q: "How many swords broke in Khalid's hand at Mu'tah?", a: "Nine", wrong: ["Two", "Five", "Twenty"], why: "He said nine swords broke in his hand." },
        { q: "Which sword was left in his hand?", a: "A Yemeni sword", wrong: ["A sword from Rome", "The Prophet's ﷺ sword", "A wooden sword"], why: "Only his Yemeni sword was left." },
        { q: "What does this show about Khalid at Mu'tah?", a: "He stood firm in a very hard battle", wrong: ["He ran away early", "He did not fight", "He fought for money"], why: "Breaking nine swords means a long, hard fight." },
        { q: "Someone else told this story about Khalid.", tf: false, why: "Khalid told it about himself." }
      ]
    },
    {
      slug: "armor-for-allah",
      title: "Armor kept for Allah",
      line: "Khalid kept his armor and weapons for Allah's cause.",
      facts: ["The zakat collectors asked him for zakat.", "The Prophet ﷺ defended him."],
      source: hadith("bukhari", "1468", "Abu Hurairah", "Sahih", "You are unfair to Khalid: he has kept his armor and weapons for Allah's cause."),
      difficulty: 3,
      questions: [
        { q: "Why did the Prophet ﷺ say asking Khalid for zakat was unfair?", a: "His armor was kept for Allah's cause", wrong: ["Khalid was too poor", "Khalid was not a Muslim", "Khalid had paid twice"], why: "His armor was already given for Allah." },
        { q: "Who defended Khalid when the zakat collector complained?", a: "The Prophet ﷺ", wrong: ["Abu Bakr", "Umar", "No one"], why: "The Prophet ﷺ himself spoke up for him." },
        { q: "What had Khalid set aside for Allah's cause?", a: "His armor and weapons", wrong: ["His camels", "His house", "His gold"], why: "He kept them for the path of Allah." },
        { q: "Khalid used his armor to show off.", tf: false, why: "He kept it only for Allah's cause." }
      ]
    },
    {
      slug: "lizard",
      title: "Not haram, just disliked",
      line: "Khalid ate a dish the Prophet ﷺ disliked but did not forbid.",
      facts: ["It was in Maymunah's house.", "The dish was a roasted dabb lizard.", "The Prophet ﷺ watched him eat it."],
      source: hadith("bukhari", "5537", "Khalid bin Al-Walid", "Sahih", "It is not haram, but it is not found in my people's land, so I dislike it. Khalid ate it as the Prophet ﷺ watched."),
      difficulty: 4,
      questions: [
        { q: "Khalid asked if the roasted lizard was haram. What was the answer?", a: "No, but I dislike it", wrong: ["Yes, it is haram", "Only on Fridays", "Only for kids"], why: "Not haram, just not food of his people's land." },
        { q: "Why did the Prophet ﷺ not eat it?", a: "It was not found in his people's land", wrong: ["It was haram", "He was fasting", "It was too hot"], why: "He was not used to it, so he disliked it." },
        { q: "What does this teach about food?", a: "Disliking a food does not make it haram", wrong: ["Every disliked food is haram", "Never eat new food", "Only eat what others eat"], why: "Only Allah and His Messenger ﷺ make things haram." }
      ]
    }
  ]
};

const BILAL: DeepUnit = {
  key: "bilal",
  topicId: "sahabah",
  branchId: "sahabi-bilal-ibn-rabah",
  name: "Bilal",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "under-his-arm",
      title: "Food under Bilal's arm",
      line: "He ﷺ and Bilal had only what Bilal could hide under his arm.",
      facts: ["Told by Anas ibn Malik", "No one was harmed for Allah as he ﷺ was", "Bilal was with him in those hungry days"],
      source: hadith("ibnmajah", "151", "Anas ibn Malik", "Hasan (Darussalam)", "Anas ibn Malik said: the Messenger of Allah ﷺ said: I have been harmed for the sake of Allah as no one else has, and I have feared for the sake of Allah as no one else has. There were days when Bilal and I had no food that any living being could eat, except what could be hidden under the armpit of Bilal.", "could be concealed in the armpit of Bilal"),
      difficulty: 3,
      questions: [
        { q: "Where did Bilal carry the little food they had?", a: "Under his arm", wrong: ["In a clay jar", "In a leather bag", "In his sandal"], why: "No food but what could be hidden under the armpit of Bilal, he ﷺ said." },
        { q: "What did he ﷺ say he went through for Allah, as no one else had?", a: "Harm and fear", wrong: ["Wealth and ease", "Rest and comfort", "Feasts and gifts"], why: "I have been harmed and made to fear for Allah as no one else has, he ﷺ said." },
        { q: "Bilal shared hard, hungry days with him ﷺ.", tf: true, why: "Bilal and I had no food that any living being could eat, he ﷺ said." }
      ]
    },
    {
      slug: "bought-under-stones",
      title: "Bought from under the stones",
      line: "Abu Bakr bought Bilal while he was held down under stones.",
      facts: ["Told by Qays ibn Abi Hazim", "The price: five uqiyah of gold", "Adh-Dhahabi calls its chain strong"],
      source: siyar(1, 353, "Bilal ibn Rabah", "Qays ibn Abi Hazim said: Abu Bakr bought Bilal while he was buried under stones, for five uqiyah of gold. They said: had you offered only one uqiyah, we would have sold him to you. He said: had you asked a hundred, I would have taken him. Adh-Dhahabi says its chain is strong.", "اشترى أبو بكر بلالا وهو مدفون في الحجارة"),
      difficulty: 2,
      questions: [
        { q: "When Abu Bakr bought Bilal, where was Bilal?", a: "Held down under stones", wrong: ["Asleep in his house", "Out in the market", "Away on a trade trip"], why: "He was buried under stones when Abu Bakr bought him, Qays said." },
        { q: "What did Abu Bakr pay for Bilal?", a: "Five uqiyah of gold", wrong: ["One silver coin", "Two sheep", "A load of wheat"], why: "He bought him for five uqiyah of gold, Qays said." },
        { q: "The sellers said they would have sold Bilal for just one uqiyah.", tf: true, why: "Had you offered only one uqiyah, we would have sold him, they told Abu Bakr." },
        { q: "What did Abu Bakr answer the sellers?", a: "He would have paid a hundred", wrong: ["He asked for a lower price", "He paid with camels instead", "He went home to think"], why: "Had you asked a hundred uqiyah, I would have taken him, Abu Bakr said." }
      ]
    },
    {
      slug: "our-master",
      title: "\"Our master\"",
      line: "Umar called Bilal 'our master', freed by Abu Bakr.",
      facts: ["Abu Bakr bought Bilal and freed him.", "Islam honors people for their taqwa."],
      source: hadith("bukhari", "3754", "Jabir bin Abdullah", "Sahih", "Umar used to say: Abu Bakr is our master, and he freed our master, meaning Bilal."),
      difficulty: 3,
      questions: [
        { q: "What did Umar call Bilal?", a: "Our master", wrong: ["Our servant", "Our guest", "Our helper"], why: "Umar called him 'our master', a great honor." },
        { q: "Who freed Bilal?", a: "Abu Bakr", wrong: ["Umar", "Uthman", "Abu Sufyan"], why: "Abu Bakr freed him, so Umar praised both." },
        { q: "What does Umar's saying teach?", a: "Faith, not birth, gives honor", wrong: ["Rich people are better", "Freed people stay low", "Only Arabs are honored"], why: "A freed man was called 'our master'." },
        { q: "Umar was the one who told this.", tf: true, why: "Jabir heard Umar say it." }
      ]
    },
    {
      slug: "first-adhan",
      title: "Bilal, stand and call!",
      line: "In Madinah, Bilal was told: stand and call to prayer.",
      facts: ["Before, people guessed the prayer time.", "Bells and horns were turned down.", "Umar suggested a man who calls out."],
      source: hadith("bukhari", "604", "Ibn Umar", "Sahih", "The Muslims in Madinah discussed how to call to prayer; the Prophet ﷺ said: O Bilal, stand and call to prayer."),
      difficulty: 2,
      questions: [
        { q: "Whom did the Prophet ﷺ tell to call the adhan?", a: "Bilal", wrong: ["Umar", "Anas", "Abu Hurairah"], why: "He said: O Bilal, get up and call." },
        { q: "Before the adhan, how did Muslims know the prayer time?", a: "They guessed it", wrong: ["Ringing a bell", "Blowing a horn", "Lighting a fire"], why: "They gathered by guessing the time." },
        { q: "Which ideas did the Muslims NOT choose?", a: "A bell or a horn", wrong: ["A man calling", "Bilal's voice", "Calling aloud"], why: "They chose a human voice, not a bell or horn." },
        { q: "Who first suggested that a man should call people to prayer?", a: "Umar", wrong: ["Bilal", "Uthman", "Ali"], why: "Umar suggested it; then Bilal was chosen." }
      ]
    },
    {
      slug: "louder-voice",
      title: "A louder voice",
      line: "Abdullah ibn Zayd saw the adhan in a dream and taught Bilal.",
      facts: ["Told by Abdullah ibn Zayd", "He ﷺ called it a true dream", "Umar had seen the same"],
      source: hadith("abudawud", "499", "Abdullah ibn Zayd", "Hasan Sahih (Al-Albani)", "Abdullah ibn Zayd saw in a dream a man with a bell, who taught him the words of the adhan and the iqamah. The Prophet ﷺ said: it is a true dream; teach it to Bilal, for his voice is louder than yours. Umar heard the adhan and came out saying he had seen the same.", "for he has a louder voice than you have"),
      difficulty: 3,
      questions: [
        { q: "Why was Bilal the one to call the words of the dream?", a: "His voice was louder", wrong: ["He was the oldest", "He was the richest", "He had seen the dream"], why: "Teach it to Bilal, for he has a louder voice than you, he ﷺ said." },
        { q: "What did he ﷺ call Abdullah ibn Zayd's dream?", a: "A genuine vision", wrong: ["Just a wish", "A bad dream", "A story to forget"], why: "It is a genuine vision, he ﷺ told Abdullah ibn Zayd." },
        { q: "In the dream, what was the man carrying?", a: "A bell", wrong: ["A drum", "A horn", "A lamp"], why: "A man carrying a bell appeared, and Abdullah asked to buy it." },
        { q: "Umar said he had seen the same words.", tf: true, why: "Umar came out trailing his cloak and said he had seen the same." }
      ]
    },
    {
      slug: "at-badr",
      title: "From the first days to Badr",
      line: "Bilal was an early Muslim, harmed for Allah, and fought at Badr.",
      facts: ["Adh-Dhahabi on Bilal", "He ﷺ named Bilal for Paradise", "Bilal was his ﷺ caller to prayer"],
      source: siyar(1, 347, "Bilal ibn Rabah", "Adh-Dhahabi says Bilal was the caller to prayer of the Messenger of Allah ﷺ, one of the first Muslims who were harmed for Allah, that he was at Badr, and that the Prophet ﷺ named him as one of the people of Paradise.", "من السابقين الأولين الذين عذبوا في الله"),
      difficulty: 2,
      questions: [
        { q: "Bilal was at the Battle of Badr.", tf: true, why: "He was one of the first Muslims, and he was at Badr, adh-Dhahabi says." },
        { q: "What did he ﷺ say Bilal would have?", a: "Paradise", wrong: ["A big house in Makkah", "A lot of wealth", "Rule over Sham"], why: "He ﷺ named Bilal as one of the people of Paradise, adh-Dhahabi says." },
        { q: "Adh-Dhahabi counts Bilal among which Muslims?", a: "The first ones, harmed for Allah", wrong: ["Those who came late to Islam", "The rulers of Sham", "The poets of Makkah"], why: "He was one of the first Muslims, who were harmed for Allah." }
      ]
    },
    {
      slug: "two-callers",
      title: "Before Fajr",
      line: "Bilal called before dawn; eat until the second adhan.",
      facts: ["Madinah had two callers to prayer.", "Eat until Ibn Umm Maktum calls."],
      source: hadith("bukhari", "617", "Abdullah bin Umar", "Sahih", "Bilal calls the adhan at night, so eat and drink until Ibn Umm Maktum calls."),
      difficulty: 4,
      questions: [
        { q: "Bilal called an adhan at night. What were people told?", a: "Keep eating until the second adhan", wrong: ["Stop eating at once", "Pray Fajr now", "Go back to sleep"], why: "The second caller marked true Fajr." },
        { q: "Who called the adhan at true Fajr?", a: "Ibn Umm Maktum", wrong: ["Bilal", "Abu Mahdhurah", "Umar"], why: "His adhan meant the fast had begun." },
        { q: "How many callers to prayer did Madinah have, by Bukhari 617?", a: "Two", wrong: ["One", "Four", "Ten"], why: "Bilal and Ibn Umm Maktum." }
      ]
    },
    {
      slug: "footsteps",
      title: "Footsteps in Paradise",
      line: "Bilal prayed after every wudu, a deed heard in Paradise.",
      facts: ["He prayed after every wudu.", "He was asked at the Fajr prayer."],
      source: hadith("bukhari", "1149", "Abu Hurairah", "Sahih", "I heard your footsteps before me in Paradise. Bilal said: whenever I made wudu, I prayed after it."),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ hear in Paradise?", a: "Bilal's footsteps", wrong: ["Bilal's adhan", "Bilal's voice reciting", "Bilal's laugh"], why: "He heard his footsteps ahead of him." },
        { q: "Which deed did Bilal say he did?", a: "Praying after every wudu", wrong: ["Fasting every day", "Giving all his money", "Reading all night"], why: "Whenever he made wudu, he prayed after it." },
        { q: "A small habit, done always, can be very great.", tf: true, why: "Bilal's steady habit was praised." },
        { q: "When did the Prophet ﷺ ask Bilal about this?", a: "At the Fajr prayer", wrong: ["At Isha", "On Eid", "In Ramadan"], why: "He asked him at the time of Fajr." }
      ]
    },
    {
      slug: "two-for-one",
      title: "Two for one",
      line: "Bilal swapped poor dates two for one, and learned it was riba.",
      facts: ["Told by Abu Sa'id al-Khudri", "Barni: a fine kind of dates", "The right way: sell, then buy"],
      source: hadith("bukhari", "2312", "Abu Sa'id al-Khudri", "Sahih", "Bilal brought the Prophet ﷺ good Barni dates. He had swapped two sa' of poor dates for one sa' of them, to give the Prophet ﷺ to eat. He ﷺ said: this is riba itself; do not do it. Sell the poor dates for money, then buy the good ones with it.", "I had some inferior type of dates and exchanged two Sas of it for one Sa of Barni dates"),
      difficulty: 3,
      questions: [
        { q: "What did Bilal give to get the good Barni dates?", a: "Two sa' of poor dates", wrong: ["One silver coin", "A sheep", "A load of wheat"], why: "He swapped two sa' of poor dates for one sa' of Barni, Bilal said." },
        { q: "What did he ﷺ call the two-for-one swap?", a: "Riba", wrong: ["Charity", "A fair trade", "A gift"], why: "This is definitely riba, he ﷺ said; do not do so." },
        { q: "What is the right way to get the better dates?", a: "Sell the poor dates, then buy", wrong: ["Swap three for one", "Ask for them as a gift", "Mix the two kinds"], why: "Sell the poor dates for money, then buy the good ones with it, he ﷺ said." },
        { q: "Bilal got the Barni dates for the Prophet ﷺ to eat.", tf: true, why: "He swapped them in order to give the Prophet ﷺ to eat, Bilal said." }
      ]
    },
    {
      slug: "wedding-mats",
      title: "Mats for the wedding feast",
      line: "After Khaybar, Bilal spread the mats for his ﷺ wedding feast.",
      facts: ["Told by Anas ibn Malik", "He ﷺ married Safiyyah on the way back", "No meat or bread, only simple food"],
      source: hadith("bukhari", "4213", "Anas ibn Malik", "Sahih", "On the way back from Khaybar the Prophet ﷺ married Safiyyah. At the wedding feast there was no meat or bread; he told Bilal to spread leather mats, and dates, dried yogurt and butter were put on them.", "the Prophet ordered Bilal to spread the leather mats"),
      difficulty: 3,
      questions: [
        { q: "What did he ﷺ ask Bilal to spread at the wedding feast?", a: "Leather mats", wrong: ["Silk carpets", "Palm leaves", "Woolen cloaks"], why: "He ﷺ ordered Bilal to spread the leather mats, Anas said." },
        { q: "What food was put on the mats?", a: "Dates, dried yogurt and butter", wrong: ["Meat and bread", "Roast lamb", "Honey cakes"], why: "There was neither meat nor bread; dates, dried yogurt and butter were put on them." },
        { q: "Whom did he ﷺ marry on the way back from Khaybar?", a: "Safiyyah bint Huyayy", wrong: ["Khadijah", "Sawdah", "Hafsah"], why: "He ﷺ stayed three nights between Khaybar and Madinah and married Safiyyah." },
        { q: "There was plenty of meat at that wedding feast.", tf: false, why: "No. There was neither meat nor bread at that wedding feast, Anas said." }
      ]
    },
    {
      slug: "good-news",
      title: "Good news at Al-Ji'ranah",
      line: "At Al-Ji'ranah, Bilal and Abu Musa took the good news he ﷺ gave.",
      facts: ["Told by Abu Musa al-Ash'ari", "A Bedouin turned the good news down", "He ﷺ gave them blessed water"],
      source: hadith("bukhari", "4328", "Abu Musa al-Ash'ari", "Sahih", "At Al-Ji'ranah a Bedouin turned down the good news the Prophet ﷺ gave him. He ﷺ said to Abu Musa and Bilal: he has refused the good news, so you two accept it. They said: we accept. He washed his hands and face in a bowl of water and told them to drink from it, and Umm Salamah asked them to leave some for her.", "The bedouin has refused the good tidings, so you both accept them"),
      difficulty: 3,
      questions: [
        { q: "Which two did he ﷺ tell to accept the good news?", a: "Bilal and Abu Musa", wrong: ["Abu Bakr and Umar", "Ali and Uthman", "Anas and Jabir"], why: "He ﷺ turned to Abu Musa and Bilal: so you both accept them." },
        { q: "Who had turned the good news down?", a: "A Bedouin", wrong: ["Abu Sufyan", "A trader from Sham", "A man of Quraysh"], why: "The Bedouin has refused the good tidings, he ﷺ said." },
        { q: "Who asked them to leave some of the water for her?", a: "Umm Salamah", wrong: ["Aishah", "Fatimah", "Asma"], why: "Umm Salamah called from behind a screen: keep some for your mother." },
        { q: "Bilal and Abu Musa said: we accept them.", tf: true, why: "Bilal and I said: we accept them, Abu Musa said." }
      ]
    },
    {
      slug: "short-spear",
      title: "The short spear at Al-Abtah",
      line: "At Al-Abtah, Bilal set a short spear before him ﷺ for prayer.",
      facts: ["Told by Abu Juhayfah", "The spear marked the place in front of him ﷺ", "Then Bilal called the iqamah"],
      source: hadith("bukhari", "633", "Abu Juhayfah", "Sahih", "Abu Juhayfah saw the Prophet ﷺ at Al-Abtah. Bilal came and told him the prayer had come, then brought out a short spear, planted it in front of him ﷺ and called the iqamah.", "Bilal came and informed him about the prayer and then came out with a short spear"),
      difficulty: 4,
      questions: [
        { q: "What did Bilal plant in front of him ﷺ at Al-Abtah?", a: "A short spear", wrong: ["A palm branch", "A flag", "A big stone"], why: "Bilal came out with a short spear and planted it in front of him ﷺ." },
        { q: "What did Bilal call after planting the spear?", a: "The iqamah", wrong: ["A poem", "A war cry", "The market news"], why: "He planted it in front of him ﷺ and pronounced the iqamah." },
        { q: "What did Bilal tell him ﷺ first?", a: "That the prayer had come", wrong: ["That a guest had come", "That rain was coming", "That the army was ready"], why: "Bilal came and informed him about the prayer, Abu Juhayfah said." }
      ]
    },
    {
      slug: "adhan-in-sham",
      title: "One more adhan in Sham",
      line: "When Umar came to Sham, Bilal called the adhan, and people wept.",
      facts: ["Told by Aslam, who came with Umar", "The people remembered the Prophet ﷺ", "Aslam never saw a day of more tears"],
      source: siyar(1, 357, "Bilal ibn Rabah", "Aslam, the freed man of Umar, said: we came to Sham with Umar, and Bilal called the adhan. The people remembered the Prophet ﷺ, and I never saw a day with more weeping.", "قدمنا الشام مع عمر، فأذن بلال"),
      difficulty: 3,
      questions: [
        { q: "Bilal called the adhan in Sham when which caliph came?", a: "Umar", wrong: ["Abu Bakr", "Uthman", "Umar ibn Abdul-Aziz"], why: "We came to Sham with Umar, and Bilal called the adhan, Aslam said." },
        { q: "Whom did the people remember when they heard Bilal?", a: "The Prophet ﷺ", wrong: ["Their old homes", "Their lost trade", "Their old battles"], why: "The people remembered the Prophet ﷺ, and many wept, Aslam said." },
        { q: "Aslam never saw a day with more weeping than that one.", tf: true, why: "I never saw a day with more people weeping, Aslam said." }
      ]
    },
    {
      slug: "in-damascus",
      title: "Back to his Lord in Sham",
      line: "Bilal passed away in Damascus in the year 20 after the Hijrah.",
      facts: ["Ibn Ishaq and others say so", "He was in his sixties", "Forty-four hadiths came from him"],
      source: siyar(1, 359, "Bilal ibn Rabah", "Muhammad ibn Ibrahim at-Taymi, Ibn Ishaq and others say Bilal passed away in Damascus in the year 20; al-Waqidi says he was in his sixties.", "توفي بلال سنة عشرين بدمشق"),
      difficulty: 4,
      questions: [
        { q: "In which land did Bilal pass away?", a: "Sham", wrong: ["Yemen", "Iraq", "Egypt"], why: "Bilal passed away in Damascus, in Sham, in the year 20, adh-Dhahabi says." },
        { q: "In which year after the Hijrah did Bilal pass away, most say?", a: "The year 20", wrong: ["The year 1", "The year 11", "The year 60"], why: "Ibn Ishaq and others say Bilal passed away in the year 20." },
        { q: "How many hadiths came from Bilal, adh-Dhahabi says?", a: "Forty-four", wrong: ["Five thousand", "Only two", "One thousand"], why: "Forty-four hadiths came from Bilal, four of them in the two Sahihs.", source: siyar(1, 360, "Bilal ibn Rabah", "Adh-Dhahabi says forty-four hadiths came from Bilal, four of them in the two Sahih books.", "جاء عنه: أربعة وأربعون حديثا") }
      ]
    }
  ]
};

const ABU_UBAYDAH: DeepUnit = {
  key: "abuubaydah",
  topicId: "sahabah",
  branchId: "sahabi-abu-ubaydah-ibn-al-jarrah",
  name: "Abu Ubaydah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "amin",
      title: "The trustworthy one",
      line: "Every nation has a trustworthy one; ours is Abu Ubaydah.",
      facts: ["Amin: trustworthy", "He was one of the ten promised Paradise."],
      source: hadith("bukhari", "3744", "Anas ibn Malik", "Sahih", "Every nation has an amin, a trustworthy one, and the amin of this nation is Abu Ubaydah ibn al-Jarrah."),
      difficulty: 2,
      questions: [
        { q: "What title did the Prophet ﷺ give Abu Ubaydah?", a: "The trustworthy one of this nation", wrong: ["The sword of Allah", "The first muezzin", "The best reciter"], why: "He called him the amin of this nation." },
        { q: "What does amin mean?", a: "Trustworthy", wrong: ["Brave", "Rich", "Fast"], why: "Amin: someone you can trust fully." },
        { q: "Abu Ubaydah is one of the ten given good news of Paradise.", tf: true, why: "Tirmidhi 3747 names him among the ten." }
      ]
    },
    {
      slug: "najran",
      title: "Sent to Najran",
      line: "Najran asked for an honest man; the Prophet ﷺ chose Abu Ubaydah.",
      facts: ["Every companion hoped to be chosen.", "Najran: a land south of Makkah"],
      source: hadith("bukhari", "4380", "Hudhaifah", "Sahih", "Najran's leaders asked for a trustworthy man; the Prophet ﷺ said: get up, Abu Ubaydah. This is the trustworthy one of this nation."),
      difficulty: 3,
      questions: [
        { q: "What kind of man did the people of Najran ask for?", a: "A trustworthy, honest man", wrong: ["A strong fighter", "A rich trader", "A poet"], why: "They wanted only an honest man." },
        { q: "How did the companions feel before he chose?", a: "Each hoped to be chosen", wrong: ["No one wanted to go", "They were scared", "They did not care"], why: "Everyone wished for that honor." },
        { q: "Whom did the Prophet ﷺ send?", a: "Abu Ubaydah", wrong: ["Khalid", "Umar", "Bilal"], why: "He said: get up, O Abu Ubaydah." }
      ]
    },
    {
      slug: "khabat",
      title: "The army of leaves",
      line: "Abu Ubaydah led 300 riders so hungry they ate tree leaves.",
      facts: ["Jaysh al-Khabat: army of leaves", "The sea gave them a huge fish."],
      source: hadith("bukhari", "4361", "Jabir bin Abdullah", "Sahih", "Three hundred riders under Abu Ubaydah grew so hungry they ate leaves; then the sea threw out a huge fish and they ate from it for half a month."),
      difficulty: 3,
      questions: [
        { q: "How many riders did Abu Ubaydah lead?", a: "300", wrong: ["30", "1,000", "12"], why: "Jabir said they were three hundred riders." },
        { q: "Why was it called the army of leaves?", a: "They were so hungry they ate leaves", wrong: ["They hid in trees", "They wore leaves", "They camped in a forest"], why: "Khabat means leaves beaten off trees." },
        { q: "How did Allah feed them at last?", a: "The sea threw out a huge fish", wrong: ["A caravan came", "Rain made grass grow", "They found dates"], why: "They ate from it for half a month." },
        { q: "The leader of the army was Abu Bakr.", tf: false, why: "Abu Ubaydah was the commander." }
      ]
    },
    {
      slug: "decree",
      title: "From decree to decree",
      line: "Umar to Abu Ubaydah: we go from Allah's decree to His decree.",
      facts: ["A sickness had spread in Sham.", "Umar chose to go back.", "Abu Ubaydah led the army in Sham."],
      source: hadith("bukhari", "5729", "Abdullah ibn Abbas", "Sahih", "Abu Ubaydah asked: are you running from Allah's decree? Umar said: yes, from Allah's decree to Allah's decree."),
      difficulty: 5,
      questions: [
        { q: "Why did Umar decide not to enter Sham?", a: "A sickness had spread there", wrong: ["The roads were closed", "It was winter", "He was ill"], why: "An epidemic broke out in Sham." },
        { q: "What did Abu Ubaydah ask Umar?", a: "Are you running from Allah's decree?", wrong: ["Why are you late?", "Who will lead us?", "Where is the army?"], why: "He questioned turning back." },
        { q: "What was Umar's answer?", a: "From Allah's decree to Allah's decree", wrong: ["Decree does not matter", "We will never return", "We will fight it"], why: "Taking care is also by Allah's decree." }
      ]
    }
  ]
};

const TALHAH: DeepUnit = {
  key: "talhah",
  topicId: "sahabah",
  branchId: "sahabi-talhah-ibn-ubaydillah",
  name: "Talhah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "shield-hand",
      title: "The hand that shielded",
      line: "Talhah's hand stayed weak after he shielded the Prophet ﷺ.",
      facts: ["It was at the Battle of Uhud.", "He guarded him with his own hand."],
      source: hadith("bukhari", "3724", "Qais ibn Abi Hazim", "Sahih", "I saw Talhah's paralyzed hand, with which he had shielded the Prophet ﷺ."),
      difficulty: 2,
      questions: [
        { q: "What did Talhah protect at Uhud?", a: "The Prophet ﷺ", wrong: ["The camels", "The flag", "The water"], why: "He shielded the Prophet ﷺ with his hand." },
        { q: "What happened to Talhah's hand?", a: "It stayed weak", wrong: ["It was fine", "It grew stronger", "He lost his sword"], why: "Qais saw his paralyzed hand later." },
        { q: "Talhah put the Prophet's ﷺ safety before his own.", tf: true, why: "He used his own hand as a shield." }
      ]
    },
    {
      slug: "two-left",
      title: "Two stayed with him",
      line: "At one hard moment of Uhud, only Talhah and Sa'd stayed.",
      facts: ["It was the hardest moment of Uhud.", "Sa'd: Sa'd ibn Abi Waqqas"],
      source: hadith("bukhari", "4060", "Abu Uthman", "Sahih", "On the day of Uhud, none remained with the Prophet ﷺ except Talhah and Sa'd."),
      difficulty: 3,
      questions: [
        { q: "Which two stayed with the Prophet ﷺ at that moment at Uhud?", a: "Talhah and Sa'd", wrong: ["Abu Bakr and Umar", "Bilal and Anas", "Khalid and Zubayr"], why: "Only Talhah and Sa'd remained then." },
        { q: "In which battle did this happen?", a: "Uhud", wrong: ["Badr", "Khaybar", "Hunayn"], why: "It was the hard day of Uhud." },
        { q: "What does it show about Talhah?", a: "He stood firm when it was hardest", wrong: ["He liked to be alone", "He arrived late", "He was a guard by job"], why: "He stayed when most were scattered." }
      ]
    },
    {
      slug: "hira",
      title: "Be still, Hira",
      line: "Hira shook, and he ﷺ said: be still, martyrs are on you.",
      facts: ["With him were Abu Bakr, Umar and Uthman.", "Ali, Talhah and Zubayr were there too."],
      source: hadith("muslim", "2417", "Abu Hurairah", "Sahih", "Hira shook; the Prophet ﷺ said: be still, there is none on you but a prophet, a siddiq and martyrs. Talhah and Zubayr were with him."),
      difficulty: 4,
      questions: [
        { q: "Which mountain shook under them?", a: "Hira", wrong: ["Safa", "Thawr", "Arafah"], why: "They were on Mount Hira." },
        { q: "What did the Prophet ﷺ tell the mountain?", a: "Be still", wrong: ["Grow taller", "Move away", "Speak"], why: "He told it to be calm." },
        { q: "What did he say was on the mountain?", a: "A prophet, a siddiq and martyrs", wrong: ["Only kings", "Only traders", "Only angels"], why: "Talhah and Zubayr were among the martyrs." }
      ]
    }
  ]
};

const ZUBAYR: DeepUnit = {
  key: "zubayr",
  topicId: "sahabah",
  branchId: "sahabi-az-zubayr-ibn-al-awwam",
  name: "Az-Zubayr",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "disciple",
      title: "My disciple",
      line: "Every prophet has a disciple, and my disciple is Az-Zubayr.",
      facts: ["Hawari: a close, loyal helper", "He said it at the Battle of the Trench."],
      source: hadith("bukhari", "2846", "Jabir", "Sahih", "Who will bring me news of the enemy? Az-Zubayr said: I will. The Prophet ﷺ said: every prophet has a disciple, and mine is Az-Zubayr."),
      difficulty: 2,
      questions: [
        { q: "What did the Prophet ﷺ call Az-Zubayr?", a: "His disciple", wrong: ["His scribe", "His guard", "His cook"], why: "He said: my hawari is Az-Zubayr." },
        { q: "What did the Prophet ﷺ ask for at the Trench?", a: "Someone to bring news of the enemy", wrong: ["Someone to dig a well", "Someone to cook", "Someone to recite"], why: "Az-Zubayr answered: I will." },
        { q: "How many times did Az-Zubayr say 'I will'?", a: "More than once", wrong: ["Never", "Only once", "Only after others"], why: "He answered each time the call came." }
      ]
    },
    {
      slug: "ransom",
      title: "My father and mother for you",
      line: "He ﷺ told Az-Zubayr: may my parents be your ransom.",
      facts: ["His son Abdullah saw him ride out.", "It was a scouting trip to Banu Qurayzah."],
      source: hadith("bukhari", "3720", "Abdullah bin Az-Zubair", "Sahih", "Az-Zubayr went to bring news of Banu Qurayzah; on his return the Prophet ﷺ named both his parents for him."),
      difficulty: 3,
      questions: [
        { q: "Who saw Az-Zubayr riding back and forth?", a: "His son Abdullah", wrong: ["His wife", "His father", "Abu Bakr"], why: "Young Abdullah was kept back with the women." },
        { q: "What did the Prophet ﷺ say to him on his return?", a: "May my father and mother be your ransom", wrong: ["You were too slow", "Go home now", "Stay behind next time"], why: "It is a phrase of great love." },
        { q: "Az-Zubayr went to bring news of Banu Qurayzah.", tf: true, why: "He went two or three times." }
      ]
    },
    {
      slug: "best-of-them",
      title: "\"The best of them\"",
      line: "Uthman said: Az-Zubayr is the best of them, as I know.",
      facts: ["People named him to lead next.", "He was the dearest of them to the Prophet ﷺ."],
      source: hadith("bukhari", "3717", "Marwan bin Al-Hakam", "Sahih", "Uthman said of Az-Zubayr: by Him in whose hand my soul is, he is the best of them as I know, and the most beloved to the Prophet ﷺ."),
      difficulty: 4,
      questions: [
        { q: "Who praised Az-Zubayr as 'the best of them'?", a: "Uthman", wrong: ["Umar", "Abu Bakr", "Ali"], why: "Uthman said it when people spoke of a leader." },
        { q: "What else did Uthman say about him?", a: "He was most beloved to the Prophet ﷺ", wrong: ["He was the richest", "He was the oldest", "He was the tallest"], why: "He said he was most beloved to him." },
        { q: "Where was Az-Zubayr when the mountain shook beneath them?", a: "On Mount Hira", wrong: ["On Mount Uhud", "On Mount Thawr", "On Mount Arafah"], why: "Muslim 2417 names him with the others." }
      ]
    },
    {
      slug: "the-charge-at-yarmuk",
      title: "The charge at Yarmuk",
      line: "At Yarmuk, Az-Zubayr charged right through the enemy lines.",
      facts: ["Told by his son Urwah", "Yarmuk was fought against the Byzantines", "Urwah played with his scars as a child"],
      source: hadith("bukhari", "3975", "Urwah ibn az-Zubayr", "Sahih", "Urwah said: on the day of Yarmuk, the Companions of the Messenger of Allah ﷺ said to Az-Zubayr: will you charge at the enemy, so that we charge with you? So he charged at them and pierced through their lines, and went beyond them, with none of his companions with him. Then he came back, and the enemy took hold of his horse's bridle and struck him two blows on his shoulder. Between those two wounds was the scar of a blow he had received on the day of Badr. When I was a child, I used to play with those scars, putting my fingers in them.", "pierced through their lines"),
      difficulty: 3,
      questions: [
        { q: "At which battle did Az-Zubayr pierce the enemy lines?", a: "Yarmuk", wrong: ["Mu'tah", "Qadisiyyah", "Nahawand"], why: "On the day of Yarmuk, Az-Zubayr charged at the enemy and broke through, Urwah said." },
        { q: "When he turned back, what did the enemy take hold of?", a: "His horse's bridle", wrong: ["His spear", "His helmet", "His turban"], why: "Then he returned, and the enemy got hold of the bridle of his horse, Urwah said." },
        { q: "Az-Zubayr bore an old scar from the day of Badr.", tf: true, why: "Between his two new wounds was a scar from a blow he had received at Badr, Urwah said." }
      ]
    },
    {
      slug: "your-two-fathers",
      title: "Your two fathers",
      line: "Wounded, Abu Bakr and Az-Zubayr still answered Allah's call.",
      facts: ["Told by Urwah, son of Az-Zubayr", "Aishah said it to him", "His two fathers: Az-Zubayr and Abu Bakr"],
      source: hadith("ibnmajah", "124", "Aishah", "Sahih (Darussalam)", "Urwah said: Aishah said to me: O Urwah, your two fathers were of those who answered the call of Allah and the Messenger ﷺ after being wounded: Abu Bakr and Az-Zubayr.", "your two fathers were of those who answered"),
      difficulty: 3,
      questions: [
        { q: "Whom did Aishah call Urwah's two fathers?", a: "Abu Bakr and Az-Zubayr", wrong: ["Umar and Uthman", "Bilal and Ammar", "Anas and Abu Hurairah"], why: "Your two fathers were of those who answered, she told Urwah: Abu Bakr and Az-Zubayr." },
        { q: "When did they answer the call of Allah and the Messenger ﷺ?", a: "After being wounded", wrong: ["After they had healed", "After a long rest", "After a year had passed"], why: "Even after being wounded they answered the call, Aishah told Urwah." },
        { q: "Aishah told Urwah that his two fathers answered the call after being wounded.", tf: true, why: "O Urwah, your two fathers were of those who answered, Aishah said." }
      ]
    }
  ]
};

const SAD: DeepUnit = {
  key: "sad",
  topicId: "sahabah",
  branchId: "sahabi-sad-ibn-abi-waqqas",
  name: "Sa'd ibn Abi Waqqas",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "third",
      title: "A third of Islam",
      line: "Sa'd said: for seven days I was one third of the Muslims.",
      facts: ["He was one of the earliest Muslims.", "He told this himself."],
      source: hadith("bukhari", "3727", "Sa'd ibn Abi Waqqas", "Sahih", "No one became Muslim before the day I did, and for seven days I was one third of Islam."),
      difficulty: 2,
      questions: [
        { q: "Sa'd said he was what part of the Muslims for seven days?", a: "One third", wrong: ["One half", "One tenth", "All of them"], why: "He said he was a third of Islam." },
        { q: "What does it show about Sa'd?", a: "He was one of the very first Muslims", wrong: ["He became Muslim last", "He never met the Prophet ﷺ", "He came from Yemen"], why: "Few Muslims existed then." },
        { q: "For how many days did Sa'd say this lasted?", a: "Seven", wrong: ["Three", "Forty", "One"], why: "He said seven days." }
      ]
    },
    {
      slug: "first-arrow",
      title: "The first arrow",
      line: "In hungry early days, Sa'd shot the first Arab arrow for Allah.",
      facts: ["The early days were very hungry.", "They ate tree leaves."],
      source: hadith("bukhari", "3728", "Qais", "Sahih", "I was the first of the Arabs to shoot an arrow for Allah's cause; we had nothing to eat but leaves."),
      difficulty: 3,
      questions: [
        { q: "What was Sa'd the first Arab to do for Allah's cause?", a: "Shoot an arrow", wrong: ["Build a masjid", "Write the Quran", "Call the adhan"], why: "He said it of himself." },
        { q: "What did they eat in those hard early days?", a: "Leaves of trees", wrong: ["Meat every day", "Bread and honey", "Rice"], why: "They had nothing else to eat." },
        { q: "Early Muslims had an easy, comfortable life.", tf: false, why: "They were very hungry and poor." }
      ]
    },
    {
      slug: "shoot",
      title: "Shoot, Sa'd!",
      line: "At Uhud he ﷺ told Sa'd: shoot, may my parents be your ransom!",
      facts: ["Sa'd was a famous archer.", "Ali reported these words too."],
      source: hadith("bukhari", "4059", "Ali", "Sahih", "On the day of Uhud I heard him say: O Sa'd, shoot! May my father and mother be your ransom."),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ tell Sa'd to do at Uhud?", a: "Shoot arrows", wrong: ["Go home", "Carry water", "Guard the camels"], why: "He handed him arrows and said: shoot." },
        { q: "Which kind words did he say with it?", a: "May my father and mother be your ransom", wrong: ["You are late", "Try harder", "Be quiet"], why: "Words of great love and honor." },
        { q: "Sa'd was known for his skill with the bow.", tf: true, why: "He was the first Arab to shoot for Allah." }
      ]
    },
    {
      slug: "mother",
      title: "Kind, but not in shirk",
      line: "Sa'd's mother refused food to turn him; Allah sent ayahs.",
      facts: ["Quran 29:8 and 31:15", "Be kind to your parents.", "But do not obey them in shirk."],
      source: hadith("muslim", "1748c", "Sa'd", "Sahih", "Sa'd's mother swore not to eat or drink until he left Islam; Allah revealed: if they push you to shirk, do not obey, but keep them company kindly."),
      difficulty: 4,
      questions: [
        { q: "What did Sa'd's mother do to make him leave Islam?", a: "Refused to eat or drink", wrong: ["Left Makkah", "Took his money", "Burned his house"], why: "She swore not to eat or drink." },
        { q: "What did Allah reveal about her?", a: "Do not obey parents in shirk, but be kind", wrong: ["Obey parents in everything", "Leave your parents", "Never speak to them"], why: "Quran 31:15: keep them company kindly." },
        { q: "What should you do if a parent orders shirk?", a: "Refuse, and stay kind to them", wrong: ["Obey them", "Shout at them", "Cut them off"], why: "Allah said: do not obey, but be kind." }
      ]
    },
    {
      slug: "a-third",
      title: "A third is much",
      line: "Sa'd's will: a third, and even a third is much.",
      facts: ["He was very ill on the last Hajj.", "Leave your heirs rich, not poor."],
      source: hadith("bukhari", "1295", "Sa'd ibn Abi Waqqas", "Sahih", "Two thirds? No. Half? No. A third, and a third is much. Better to leave your heirs rich than poor."),
      difficulty: 5,
      questions: [
        { q: "How much did the Prophet ﷺ allow Sa'd to give away in his will?", a: "One third", wrong: ["Two thirds", "Half", "All of it"], why: "He said: a third, and a third is much." },
        { q: "Why not give away more?", a: "Better to leave heirs rich than poor", wrong: ["Charity is bad", "Wealth must be hidden", "Gifts are not rewarded"], why: "Heirs should not be left to beg." },
        { q: "When was Sa'd very ill?", a: "In the year of the last Hajj", wrong: ["At Badr", "In his childhood", "After Uhud"], why: "The Prophet ﷺ visited him then." }
      ]
    },
    {
      slug: "guard-me-tonight",
      title: "A guard for the night",
      line: "Sa'd came by night to guard the Prophet ﷺ in Madinah.",
      facts: ["Told by Aishah", "They heard the clatter of weapons", "Then the Prophet ﷺ slept"],
      quote: { text: "لَيْتَ رَجُلاً مِنْ أَصْحَابِي صَالِحًا يَحْرُسُنِي اللَّيْلَةَ", reference: "Sahih al-Bukhari 2885" },
      source: hadith("bukhari", "2885", "Aishah", "Sahih", "Aishah said: the Prophet ﷺ stayed awake one night, and when he came to Madinah he said: if only a righteous man of my Companions would guard me tonight. Then we heard the clatter of weapons. He ﷺ said: who is this? He said: I am Sa'd ibn Abi Waqqas, and I have come to guard you. Then the Prophet ﷺ slept.", "Would that a pious man from my companions guard me tonight"),
      difficulty: 2,
      questions: [
        { q: "What did he ﷺ wish for that night?", a: "A righteous man to guard him", wrong: ["A guide to show the road", "A rider to bring news", "A guest to eat with him"], why: "Would that a pious man from my companions guard me tonight, he ﷺ said." },
        { q: "What did they hear in the night?", a: "The clatter of weapons", wrong: ["The bleating of sheep", "The singing of birds", "The barking of dogs"], why: "Suddenly we heard the clatter of arms, and it was Sa'd ibn Abi Waqqas, Aishah said." },
        { q: "After Sa'd came to guard him, the Prophet ﷺ slept.", tf: true, why: "Sa'd said he had come to guard him, and so the Prophet ﷺ slept that night." }
      ]
    }
  ]
};

const SALMAN: DeepUnit = {
  key: "salman",
  topicId: "sahabah",
  branchId: "sahabi-salman-al-farisi",
  name: "Salman",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "pleiades",
      title: "Faith at the stars",
      line: "Faith at the far stars? Salman's people would reach it.",
      facts: ["He put his hand on Salman's shoulder.", "Pleiades: a far star group", "He said it when Surah Al-Jumu'ah came down."],
      source: hadith("bukhari", "4897", "Abu Hurairah", "Sahih", "The Prophet ﷺ put his hand on Salman and said: if faith were at the Pleiades, men from these people would reach it."),
      difficulty: 2,
      questions: [
        { q: "Where did the Prophet ﷺ put his hand as he spoke of the Pleiades?", a: "On Salman", wrong: ["On Abu Hurairah", "On the Ka'bah", "On a book"], why: "He put his hand on Salman al-Farisi." },
        { q: "What did he say Salman's people would reach?", a: "Faith, even at the stars", wrong: ["Gold", "Rome", "The sea"], why: "Even far as the Pleiades, they would reach it." },
        { q: "Salman came from Persia.", tf: true, why: "Al-Farisi means the Persian." }
      ]
    },
    {
      slug: "rights",
      title: "Every right its due",
      line: "Salman: your Lord, body and family each have a right.",
      facts: ["His brother-in-faith: Abu ad-Darda", "The Prophet ﷺ said: Salman is right."],
      source: hadith("bukhari", "1968", "Abu Juhaifa", "Sahih", "Your Lord has a right on you, your soul has a right on you, and your family has a right on you. The Prophet ﷺ said: Salman spoke the truth."),
      difficulty: 3,
      questions: [
        { q: "Who was Salman's brother in faith in Madinah?", a: "Abu ad-Darda", wrong: ["Abu Bakr", "Bilal", "Anas"], why: "The Prophet ﷺ made them brothers." },
        { q: "What was Abu ad-Darda doing too much of?", a: "Fasting and night prayer", wrong: ["Sleeping", "Trading", "Traveling"], why: "He left no rest for his body or family." },
        { q: "Which three have rights on you, Salman said?", a: "Your Lord, your body, your family", wrong: ["Your money, house, horse", "Your friends only", "Only your Lord"], why: "Give each its due." },
        { q: "The Prophet ﷺ said Salman was wrong.", tf: false, why: "He said: Salman spoke the truth." }
      ]
    },
    {
      slug: "six-hundred",
      title: "Between Isa and Muhammad ﷺ",
      line: "Salman said: between Isa and Muhammad ﷺ there were 600 years.",
      facts: ["Salman searched a long time for the truth.", "He knew the people of the earlier books."],
      source: hadith("bukhari", "3948", "Salman", "Sahih", "The time between Isa and Muhammad ﷺ was six hundred years."),
      difficulty: 4,
      questions: [
        { q: "How many years were between Isa and Muhammad ﷺ, Salman said?", a: "600", wrong: ["60", "1,000", "100"], why: "He said six hundred years." },
        { q: "Which prophet came just before Muhammad ﷺ?", a: "Isa", wrong: ["Musa", "Ibrahim", "Nuh"], why: "Isa was the last before him." },
        { q: "Who reported the 600 years between Isa and Muhammad ﷺ?", a: "Salman", wrong: ["Abu Hurairah", "Anas", "Aishah"], why: "Bukhari 3948 is narrated from Salman." }
      ]
    }
  ]
};

const ABU_DHARR: DeepUnit = {
  key: "abudharr",
  topicId: "sahabah",
  branchId: "sahabi-abu-dharr-al-ghifari",
  name: "Abu Dharr",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "prayed-before",
      title: "Praying before he met him ﷺ",
      line: "Before he met the Prophet ﷺ, Abu Dharr already prayed to Allah.",
      facts: ["Told by Abu Dharr to Abdullah ibn as-Samit", "His tribe, Ghifar, broke the sacred months", "He faced where Allah turned him"],
      source: hadith("muslim", "2473a", "Abu Dharr", "Sahih", "Abu Dharr said: we left our tribe Ghifar, who made the sacred months lawful. He said: I prayed for years before I met the Messenger of Allah ﷺ. I asked: for whom? He said: for Allah. I asked: which way did you face? He said: wherever my Lord turned me.", "I used to observe prayer three years before my meeting"),
      difficulty: 2,
      questions: [
        { q: "Before he met the Prophet ﷺ, to whom did Abu Dharr pray?", a: "To Allah", wrong: ["To the idols of Makkah", "To the sun", "To no one"], why: "For whom did you pray? For Allah, Abu Dharr said." },
        { q: "Which way did Abu Dharr face when he prayed back then?", a: "Wherever Allah turned him", wrong: ["Toward the sunrise", "Toward Jerusalem", "Toward his tent"], why: "I turned my face as Allah directed me to turn it, Abu Dharr said." },
        { q: "What did Abu Dharr's tribe, Ghifar, do with the sacred months?", a: "Made them lawful", wrong: ["Kept them carefully", "Fasted in them", "Went to Hajj in them"], why: "We set out from our tribe Ghifar, who took the sacred months as lawful." }
      ]
    },
    {
      slug: "unays",
      title: "What his brother heard",
      line: "His brother Unays, a poet, said: he is truthful, they are liars.",
      facts: ["Unays was one of the poets", "Makkah called him ﷺ a poet or a kahin", "Unays said: not like poetry at all"],
      source: hadith("muslim", "2473a", "Abu Dharr", "Sahih", "Abu Dharr's brother Unays went to Makkah and came back saying: I met a man there on your religion, who says Allah sent him. People call him a poet, a kahin or a magician. I know the words of kahins and of poets, and his words are like neither. By Allah, he is truthful and they are liars.", "By Allah, he is truthful and they are liars"),
      difficulty: 2,
      questions: [
        { q: "What was Unays, Abu Dharr's brother, known as?", a: "One of the poets", wrong: ["A rich trader", "A judge", "A soldier"], why: "Unays was himself one of the poets, Abu Dharr said." },
        { q: "What did Unays say of the man in Makkah and his enemies?", a: "He is truthful, they are liars", wrong: ["He is a poet like me", "He is a kahin", "No one can tell"], why: "By Allah, he is truthful and they are liars, Unays said." },
        { q: "Unays said the Prophet's ﷺ words were just like poetry.", tf: false, why: "No. Unays said his words could not be uttered by any poet." }
      ]
    },
    {
      slug: "search",
      title: "Looking for the truth",
      line: "Abu Dharr sought the Prophet ﷺ in Makkah; Ali led him.",
      facts: ["He sent his brother first.", "Ali hosted him for three nights."],
      source: hadith("bukhari", "3861", "Ibn Abbas", "Sahih", "Abu Dharr came to Makkah, Ali guided him to the Prophet ﷺ, and he became Muslim on the spot."),
      difficulty: 2,
      questions: [
        { q: "Whom did Abu Dharr send to Makkah first?", a: "His brother", wrong: ["His son", "His father", "A trader"], why: "His brother's report did not satisfy him." },
        { q: "Who led Abu Dharr to the Prophet ﷺ?", a: "Ali", wrong: ["Abu Bakr", "Abu Jahl", "Umar"], why: "Ali hosted him and took him there." },
        { q: "What did Abu Dharr do after hearing the Prophet ﷺ?", a: "Became Muslim on the spot", wrong: ["Went home quietly", "Argued with him", "Asked for money"], why: "He accepted Islam right away." }
      ]
    },
    {
      slug: "zamzam",
      title: "Thirty days on Zamzam",
      line: "In Makkah, Abu Dharr lived on Zamzam alone for thirty days.",
      facts: ["He was hurt for asking about the Prophet ﷺ", "He felt no hunger at all", "He ﷺ said: it is blessed, and it is food"],
      source: hadith("muslim", "2473a", "Abu Dharr", "Sahih", "Abu Dharr stayed in Makkah for thirty days and nights with no food but the water of Zamzam. He grew fat and felt no hunger. The Prophet ﷺ asked: who has been feeding you? He said: only Zamzam. He ﷺ said: it is blessed, and it is food.", "There has been no food for me but the water of Zamzam"),
      difficulty: 3,
      questions: [
        { q: "How long did Abu Dharr live on Zamzam water in Makkah?", a: "Thirty days and nights", wrong: ["Three days", "One night", "A whole year"], why: "I have been here for thirty nights or days, Abu Dharr said." },
        { q: "What did he ﷺ say about Zamzam water?", a: "It is blessed, and it is food", wrong: ["It is only for wudu", "It is too salty", "It is for the sick only"], why: "It is blessed water, and it also serves as food, he ﷺ said." },
        { q: "Abu Dharr felt hungry all through those days on Zamzam.", tf: false, why: "No. He grew fat and did not feel any hunger, Abu Dharr said." }
      ]
    },
    {
      slug: "first-salam",
      title: "The first to say salam to him ﷺ",
      line: "Abu Dharr was the first to greet him ﷺ with the salam.",
      facts: ["He ﷺ had just prayed at the Ka'bah", "He ﷺ asked: where are you from?", "Abu Bakr hosted him with raisins of Ta'if"],
      source: hadith("muslim", "2473a", "Abu Dharr", "Sahih", "When the Messenger of Allah ﷺ finished his prayer at the Ka'bah, Abu Dharr said: I was the first to greet him with the greeting of peace. He ﷺ replied: and upon you, and the mercy of Allah. Who are you? I said: from Ghifar. Abu Bakr asked to host me that night and gave me raisins of Ta'if, the first food I ate there.", "I was the first to greet him with the salutation of peace"),
      difficulty: 3,
      questions: [
        { q: "What was Abu Dharr the first person to do?", a: "Greet him ﷺ with the salam", wrong: ["Write down the Quran", "Pray in the Masjid of Madinah", "Call the adhan"], why: "I was the first to greet him with the salutation of peace, Abu Dharr said." },
        { q: "Who asked to host Abu Dharr that night?", a: "Abu Bakr", wrong: ["Abu Jahl", "Abu Lahab", "Al-Abbas"], why: "Let me host him tonight, Abu Bakr said." },
        { q: "What was the first food Abu Dharr ate in Makkah?", a: "Raisins of Ta'if", wrong: ["Roast meat", "Barley bread", "Fresh fish"], why: "Abu Bakr brought us raisins of Ta'if, the first food I ate there." }
      ]
    },
    {
      slug: "aloud",
      title: "Said out loud",
      line: "Abu Dharr declared the shahadah aloud in the Masjid al-Haram.",
      facts: ["The Prophet ﷺ said: go tell your people.", "Al-Abbas protected him."],
      source: hadith("bukhari", "3861", "Ibn Abbas", "Sahih", "Abu Dharr declared the shahadah loudly in the Masjid; the people attacked him and al-Abbas protected him."),
      difficulty: 3,
      questions: [
        { q: "Where did Abu Dharr declare his Islam aloud?", a: "In the Masjid al-Haram", wrong: ["In his tent", "In Madinah", "In Sham"], why: "He went to the Masjid in Makkah." },
        { q: "Who protected him from the angry people?", a: "Al-Abbas", wrong: ["Abu Lahab", "Abu Sufyan", "Khalid"], why: "Al-Abbas reminded them his tribe was on their trade road." },
        { q: "The Prophet ﷺ first told him to go back to his people.", tf: true, why: "He said: go back and tell them." }
      ]
    },
    {
      slug: "half-of-ghifar",
      title: "Half of Ghifar, then the rest",
      line: "Half of Ghifar became Muslim through Abu Dharr; the rest later.",
      facts: ["His brother and mother came first", "The rest waited for Madinah", "Then Aslam came too"],
      source: hadith("muslim", "2473a", "Abu Dharr", "Sahih", "He ﷺ told Abu Dharr: will you take my message to your people? His brother Unays and his mother became Muslim, then half of Ghifar. The other half said: when he comes to Madinah. When he ﷺ came to Madinah, they became Muslim too, and so did Aslam.", "and half of the tribe embraced Islam and their chief"),
      difficulty: 3,
      questions: [
        { q: "Who became Muslim first, after Abu Dharr came home?", a: "His brother and his mother", wrong: ["His uncle's whole tribe", "The chief of Quraysh", "No one at all"], why: "Unays embraced Islam, then our mother, Abu Dharr said." },
        { q: "How much of Ghifar became Muslim at first?", a: "Half of the tribe", wrong: ["All of it", "One man only", "None"], why: "We came to our tribe, and half of the tribe embraced Islam." },
        { q: "When did the other half of Ghifar become Muslim?", a: "When he ﷺ came to Madinah", wrong: ["After the Battle of Badr", "Before Abu Dharr came", "Never"], why: "When he ﷺ came to Madinah, the other half also embraced Islam." }
      ]
    },
    {
      slug: "to-madinah",
      title: "With his people, then Madinah",
      line: "Abu Dharr stayed with his people, then came to Madinah for good.",
      facts: ["He stayed home as he ﷺ told him", "After the Hijrah he came to Madinah", "He stayed close to him ﷺ and fought with him"],
      source: siyar(2, 46, "Abu Dharr al-Ghifari", "Adh-Dhahabi says Abu Dharr went back to his people's land and stayed there as the Prophet ﷺ told him. When the Prophet ﷺ made the Hijrah, Abu Dharr came to him, kept close to him and fought with him.", "ثم إنه رد إلى بلاد قومه، فأقام بها بأمر النبي"),
      difficulty: 3,
      questions: [
        { q: "After becoming Muslim, where did Abu Dharr stay at first?", a: "With his own people", wrong: ["In Abyssinia", "In Abu Bakr's house", "In Sham"], why: "He went back to his people's land and stayed there, as he ﷺ told him." },
        { q: "When did Abu Dharr come to live in Madinah?", a: "After the Hijrah", wrong: ["Before the Hijrah", "After the Prophet ﷺ died", "Never"], why: "When the Prophet ﷺ made the Hijrah, Abu Dharr went to him." },
        { q: "In Madinah, Abu Dharr stayed close to him ﷺ and fought with him.", tf: true, why: "He kept close to him ﷺ and fought with him, adh-Dhahabi says." }
      ]
    },
    {
      slug: "brothers",
      title: "Your servants are your brothers",
      line: "Feed them from what you eat; dress them as you dress.",
      facts: ["Abu Dharr wore the same cloak as his servant.", "He had once insulted a man's mother."],
      source: hadith("bukhari", "30", "Al-Ma'rur", "Sahih", "You still have some ignorance in you. Your servants are your brothers: feed them what you eat and dress them as you dress."),
      difficulty: 3,
      questions: [
        { q: "Why was Abu Dharr wearing the same cloak as his servant?", a: "He was told: dress them as you dress", wrong: ["They were twins", "It was cheap", "It was Eid"], why: "He followed the Prophet's ﷺ words." },
        { q: "What had Abu Dharr done wrong?", a: "Insulted a man's mother", wrong: ["Missed a prayer", "Stolen food", "Lied in trade"], why: "He was told this was ignorance." },
        { q: "What should you do if a worker's task is too hard?", a: "Help them with it", wrong: ["Shout at them", "Pay them less", "Ignore it"], why: "If you ask much, then help them." },
        { q: "Islam lets you mock a person's family.", tf: false, why: "It was called a trait of ignorance." }
      ]
    },
    {
      slug: "trust",
      title: "Leadership is a trust",
      line: "Asked to lead, Abu Dharr heard: leadership is a trust.",
      facts: ["It can bring regret on Judgment Day.", "Unless it is done rightly."],
      source: hadith("muslim", "1825", "Abu Dharr", "Sahih", "Abu Dharr, you are weak, and leadership is a trust; on the Day of Judgment it brings shame and regret, except for one who takes it rightly."),
      difficulty: 4,
      questions: [
        { q: "What did Abu Dharr ask the Prophet ﷺ for?", a: "A post as a leader", wrong: ["Money", "A horse", "A wife"], why: "He asked to be appointed." },
        { q: "What did the Prophet ﷺ call leadership?", a: "A trust", wrong: ["A prize", "A right for all", "A reward"], why: "A trust that must be fulfilled." },
        { q: "Leadership brings regret on Judgment Day, except for whom?", a: "One who does it rightly", wrong: ["The richest", "The oldest", "No exception"], why: "Unless one fulfils its duties." }
      ]
    },
    {
      slug: "not-even-two",
      title: "Not even over two",
      line: "He ﷺ told Abu Dharr: do not lead even two people.",
      facts: ["He ﷺ said: I love for you what I love for myself", "Nor look after an orphan's wealth", "Advice given out of love"],
      source: hadith("muslim", "1826", "Abu Dharr", "Sahih", "The Messenger of Allah ﷺ said: Abu Dharr, I see that you are weak, and I love for you what I love for myself. Do not rule over even two people, and do not take charge of an orphan's wealth.", "I like for thee what I like for myself"),
      difficulty: 3,
      questions: [
        { q: "Over how many people did he ﷺ tell Abu Dharr not to rule?", a: "Not even two", wrong: ["Not more than ten", "Not over his tribe", "Not over a city"], why: "Do not rule over even two persons, he ﷺ told Abu Dharr." },
        { q: "Whose wealth did he ﷺ tell Abu Dharr not to look after?", a: "An orphan's", wrong: ["A trader's", "His own tribe's", "The masjid's"], why: "Do not manage the property of an orphan, he ﷺ said." },
        { q: "He ﷺ said: I love for you what I love for myself.", tf: true, why: "I like for you what I like for myself, he ﷺ told Abu Dharr." }
      ]
    },
    {
      slug: "smile",
      title: "Even a cheerful face",
      line: "Never belittle any good, even a cheerful face.",
      facts: ["He told this to Abu Dharr.", "A smile is a good deed."],
      source: hadith("muslim", "2626", "Abu Dharr", "Sahih", "Do not think little of any good deed, even meeting your brother with a cheerful face."),
      difficulty: 2,
      questions: [
        { q: "Which small good deed is named in the hadith?", a: "Meeting your brother with a cheerful face", wrong: ["Building a masjid", "Giving gold", "Fasting a year"], why: "Even a cheerful face counts." },
        { q: "What should we never think little of?", a: "Any good deed", wrong: ["Any sin", "Any game", "Any meal"], why: "Small good deeds still matter." },
        { q: "A smile can be a good deed.", tf: true, why: "A cheerful face is named as good." }
      ]
    },
    {
      slug: "on-time",
      title: "Pray it on time",
      line: "If rulers delay prayer, pray on time, he ﷺ told Abu Dharr.",
      facts: ["Told by Abu Dharr", "Leaders after him ﷺ would delay it", "Praying with them again is extra reward"],
      source: hadith("muslim", "648b", "Abu Dharr", "Sahih", "The Messenger of Allah ﷺ said: Abu Dharr, after me there will be rulers who let the prayer die. Pray it at its time. If you then pray with them, it is an extra prayer for you; if not, you have kept your prayer safe.", "you would soon find after me rulers who would make their prayers dead"),
      difficulty: 4,
      questions: [
        { q: "What would some rulers after him ﷺ do with the prayer?", a: "Delay it past its time", wrong: ["Make it longer", "Pray it in the street", "Add a new prayer"], why: "After me there will be rulers who would make their prayers dead, he ﷺ said." },
        { q: "What did he ﷺ tell Abu Dharr to do then?", a: "Pray at its proper time", wrong: ["Stop going to the masjid", "Pray only at home", "Wait for the rulers"], why: "Say the prayer at its prescribed time, he ﷺ told Abu Dharr." },
        { q: "If he then prayed with them, what would that prayer be?", a: "An extra prayer for him", wrong: ["A wasted prayer", "A sin", "His only prayer"], why: "If you pray with them, it would be a supererogatory prayer for you." }
      ]
    },
    {
      slug: "seven-things",
      title: "Seven things he was told",
      line: "Abu Dharr's beloved friend ﷺ told him to love the poor and more.",
      facts: ["Look at those below you, not above", "Say the truth, even when bitter", "Say often: la hawla wa la quwwata illa billah"],
      source: siyar(2, 64, "Abu Dharr al-Ghifari", "Abu Dharr said: my beloved friend ﷺ told me seven things: to love the poor and be close to them, to look at those below me, to ask no one for anything, to keep ties of kin even when they turn away, to say the truth even if it is bitter, not to fear blame for Allah, and to say often: la hawla wa la quwwata illa billah, a treasure from under the Throne.", "أمرني بحب المساكين، والدنو منهم"),
      difficulty: 4,
      questions: [
        { q: "Whom was Abu Dharr told to love and stay close to?", a: "The poor", wrong: ["The rich", "The rulers", "The poets"], why: "He ﷺ told me to love the poor and be close to them, Abu Dharr said." },
        { q: "At whom was Abu Dharr told to look, to stay thankful?", a: "Those below him", wrong: ["Those above him", "The kings", "The traders"], why: "He ﷺ told me to look at those below me, Abu Dharr said." },
        { q: "How was Abu Dharr told to say the truth?", a: "Even if it is bitter", wrong: ["Only when it is easy", "Only in secret", "Only to friends"], why: "He ﷺ told me to say the truth even if it is bitter, Abu Dharr said." },
        { q: "Abu Dharr was told to keep ties of kin only with those who are kind to him.", tf: false, why: "No. He was told to keep ties of kin even when they turn away." }
      ]
    },
    {
      slug: "teacher",
      title: "Teaching under three caliphs",
      line: "Abu Dharr answered questions on the deen under three caliphs.",
      facts: ["People came to him with their questions", "He was there when Jerusalem was opened", "He was a leader in truth and simple living"],
      source: siyar(2, 46, "Abu Dharr al-Ghifari", "Adh-Dhahabi says Abu Dharr gave fatwa, answers on the deen, in the caliphates of Abu Bakr, Umar and Uthman.", "وكان يفتي في خلافة أبي بكر، وعمر، وعثمان"),
      difficulty: 4,
      questions: [
        { q: "Under which caliphs did Abu Dharr give answers on the deen?", a: "Abu Bakr, Umar and Uthman", wrong: ["Only Ali", "No caliph at all", "Only the Abbasids"], why: "He gave fatwa in the caliphates of Abu Bakr, Umar and Uthman, adh-Dhahabi says." },
        { q: "Which city's opening did Abu Dharr see with Umar?", a: "Jerusalem", wrong: ["Constantinople", "Cairo", "Samarkand"], why: "He was there when Bayt al-Maqdis was opened, with Umar, adh-Dhahabi says.", source: siyar(2, 47, "Abu Dharr al-Ghifari", "Adh-Dhahabi says Abu Dharr was there, with Umar, when Bayt al-Maqdis (Jerusalem) was opened.", "وقد شهد فتح بيت المقدس مع عمر") },
        { q: "Adh-Dhahabi calls Abu Dharr a leader in simple living and truthfulness.", tf: true, why: "He was a leader in zuhd, truthfulness, knowledge and deeds, adh-Dhahabi says.", source: siyar(2, 47, "Abu Dharr al-Ghifari", "Adh-Dhahabi says Abu Dharr was a leader in zuhd (simple living), truthfulness, knowledge and deeds, saying the truth and fearing no blame for Allah.", "وكان رأسا في الزهد، والصدق، والعلم، والعمل") }
      ]
    },
    {
      slug: "ar-rabadhah",
      title: "His few camels at ar-Rabadhah",
      line: "Abu Dharr chose to live at ar-Rabadhah with his few camels.",
      facts: ["Told by Abdullah ibn as-Samit", "Uthman asked him to live near him in Madinah", "He turned down camels from the charity"],
      source: siyar(2, 67, "Abu Dharr al-Ghifari", "Abdullah ibn as-Samit said: Uthman told Abu Dharr: we sent for you so you would live near us in Madinah. He said: I have no need of that; let me go to ar-Rabadhah. Uthman said yes, and offered him camels from the charity. He said: I have no need of them; Abu Dharr's few camels are enough for him.", "يكفي أبا ذر صريمته"),
      difficulty: 4,
      questions: [
        { q: "Where did Abu Dharr ask to go and live?", a: "Ar-Rabadhah", wrong: ["Damascus", "Kufah", "Yemen"], why: "Let me go to ar-Rabadhah, Abu Dharr told Uthman." },
        { q: "What did Uthman offer him for his new home?", a: "Camels from the charity", wrong: ["A big house", "A post as governor", "A bag of gold"], why: "Uthman said yes, and offered him camels from the charity." },
        { q: "Abu Dharr said his own few camels were enough for him.", tf: true, why: "Abu Dharr's few camels are enough for him, he told Uthman." }
      ]
    },
    {
      slug: "his-death",
      title: "Back to his Lord at ar-Rabadhah",
      line: "Abu Dharr passed away at ar-Rabadhah in the year 32.",
      facts: ["Al-Fallas and others give the year", "Some say it was in Dhul-Hijjah", "Two hundred and eighty-one hadiths came from him"],
      source: siyar(2, 74, "Abu Dharr al-Ghifari", "Al-Fallas, al-Haytham ibn Adi and others say Abu Dharr passed away in the year 32; some say in Dhul-Hijjah.", "مات سنة اثنتين وثلاثين"),
      difficulty: 4,
      questions: [
        { q: "In which year after the Hijrah did Abu Dharr pass away?", a: "The year 32", wrong: ["The year 3", "The year 60", "The year 11"], why: "Al-Fallas and others say Abu Dharr passed away in the year 32." },
        { q: "Where were Abu Dharr's last days?", a: "Ar-Rabadhah", wrong: ["Makkah", "Damascus", "Basrah"], why: "He passed away at ar-Rabadhah, where he had asked to live.", source: siyar(2, 67, "Abu Dharr al-Ghifari", "Abdullah ibn as-Samit said: Abu Dharr asked Uthman to let him go to ar-Rabadhah, and Uthman said yes.", "ائذن لي إلى الربذة") },
        { q: "How many hadiths came from Abu Dharr, adh-Dhahabi says?", a: "Two hundred and eighty-one", wrong: ["Forty-four", "Five thousand", "Only ten"], why: "Two hundred and eighty-one hadiths came from him, twelve in both Sahihs.", source: siyar(2, 75, "Abu Dharr al-Ghifari", "Adh-Dhahabi says two hundred and eighty-one hadiths came from Abu Dharr; al-Bukhari and Muslim agree on twelve of them.", "وله مائتا حديث وأحد وثمانون حديثا") }
      ]
    }
  ]
};

const IBN_MASUD: DeepUnit = {
  key: "ibnmasud",
  topicId: "sahabah",
  branchId: "sahabi-abdullah-ibn-masud",
  name: "Ibn Mas'ud",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "learn-from-four",
      title: "Learn the Quran from four",
      line: "Learn the Quran from four; Ibn Mas'ud was named first.",
      facts: ["The others were Salim, Ubayy and Mu'adh.", "Reported by Ibn Amr"],
      source: hadith("bukhari", "3758", "Masruq", "Sahih", "Learn the Quran from four: Abdullah ibn Mas'ud, Salim, Ubayy ibn Ka'b and Mu'adh ibn Jabal."),
      difficulty: 2,
      questions: [
        { q: "Who was named first of the four to learn the Quran from?", a: "Abdullah ibn Mas'ud", wrong: ["Abu Hurairah", "Khalid", "Bilal"], why: "The Prophet ﷺ began with Ibn Mas'ud." },
        { q: "Which of these was also one of the four?", a: "Mu'adh ibn Jabal", wrong: ["Abu Jahl", "Abu Sufyan", "Khalid"], why: "The four: Ibn Mas'ud, Salim, Ubayy, Mu'adh." },
        { q: "How many teachers of the Quran did the Prophet ﷺ name?", a: "Four", wrong: ["Two", "Seven", "Ten"], why: "He said: learn it from four." }
      ]
    },
    {
      slug: "recite-to-me",
      title: "Recite to me",
      line: "He ﷺ wept as Ibn Mas'ud recited An-Nisa to him.",
      facts: ["He recited Surah An-Nisa.", "He stopped at ayah 4:41."],
      source: hadith("bukhari", "4582", "Abdullah bin Mas'ud", "Sahih", "Recite to me. I like to hear it from others. He recited An-Nisa until 4:41, and the Prophet's ﷺ eyes were full of tears."),
      difficulty: 3,
      questions: [
        { q: "Why did the Prophet ﷺ ask Ibn Mas'ud to recite?", a: "He liked to hear the Quran from others", wrong: ["He forgot it", "To test him", "He was tired"], why: "He said: I like to hear it from others." },
        { q: "Which surah did Ibn Mas'ud recite?", a: "An-Nisa", wrong: ["Al-Baqarah", "Yasin", "Al-Mulk"], why: "He reached ayah 41 of An-Nisa." },
        { q: "What happened to the Prophet ﷺ at ayah 41?", a: "His eyes filled with tears", wrong: ["He laughed", "He fell asleep", "He left"], why: "The ayah speaks of him as witness." },
        { q: "Listening to the Quran is also a Sunnah.", tf: true, why: "The Prophet ﷺ loved to listen to it." }
      ]
    },
    {
      slug: "seventy",
      title: "Seventy surahs from his mouth",
      line: "Ibn Mas'ud learned 70+ surahs from the Prophet's ﷺ mouth.",
      facts: ["He knew the Book well.", "Yet he said: I am not the best of them."],
      source: hadith("bukhari", "5000", "Shaqiq bin Salamah", "Sahih", "By Allah, I learned over seventy surahs directly from the Prophet ﷺ; I know the Book well, yet I am not the best of them."),
      difficulty: 4,
      questions: [
        { q: "How many surahs did Ibn Mas'ud learn straight from the Prophet ﷺ?", a: "Over seventy", wrong: ["Ten", "Three", "All 114 in a day"], why: "He said seventy and more." },
        { q: "What did he add, to stay humble?", a: "I am not the best of them", wrong: ["I am the best", "No one knows more", "I never forget"], why: "Knowledge made him more humble." },
        { q: "What did knowing the Quran well make Ibn Mas'ud?", a: "More humble", wrong: ["Proud", "Lazy", "Rich"], why: "He said he was not the best of them." }
      ]
    },
    {
      slug: "family",
      title: "Like family",
      line: "Visitors thought Ibn Mas'ud was from the Prophet's ﷺ family.",
      facts: ["Told by Abu Musa", "He and his mother came in often."],
      source: hadith("bukhari", "3763", "Abu Musa Al-Ash'ari", "Sahih", "We thought Ibn Mas'ud was of the Prophet's ﷺ family, as he and his mother went in so often."),
      difficulty: 3,
      questions: [
        { q: "What did Abu Musa first think about Ibn Mas'ud?", a: "He was from the Prophet's ﷺ family", wrong: ["He was a trader", "He was from Yemen", "He was a guard"], why: "He was in the house so often." },
        { q: "Who came into the house with Ibn Mas'ud?", a: "His mother", wrong: ["His son", "His teacher", "His wife"], why: "He and his mother came in often." },
        { q: "Ibn Mas'ud was very close to the Prophet ﷺ.", tf: true, why: "He was always around him." }
      ]
    },
    {
      slug: "fresh-as-revealed",
      title: "As fresh as it came down",
      line: "He ﷺ said Ibn Mas'ud recited as fresh as when it came down.",
      facts: ["Ibn Umm Abd: Ibn Mas'ud, son of Umm Abd", "Abu Bakr and Umar gave him the good news", "Fresh: just as it was first revealed"],
      source: hadith("ibnmajah", "138", "Abdullah ibn Mas'ud", "Sahih (Darussalam)", "Abdullah ibn Mas'ud said that Abu Bakr and Umar gave him the good news that the Messenger of Allah ﷺ had said: whoever would like to recite the Quran as fresh as when it was revealed, let him recite it like Ibn Umm Abd.", "as fresh as when it was revealed"),
      difficulty: 3,
      questions: [
        { q: "Who was Ibn Umm Abd?", a: "Abdullah ibn Mas'ud", wrong: ["Abdullah ibn Umar", "Abdullah ibn Abbas", "Abdullah ibn Amr"], why: "His mother was Umm Abd, so he was called Ibn Umm Abd." },
        { q: "Who brought Ibn Mas'ud the good news?", a: "Abu Bakr and Umar", wrong: ["Bilal and Salman", "Anas and Abu Hurairah", "Khalid and Abu Ubaydah"], why: "Abu Bakr and Umar gave him the glad tidings of what he ﷺ had said." },
        { q: "Ibn Mas'ud recited the Quran as fresh as when it was revealed.", tf: true, why: "Whoever would like to recite it fresh, let him recite like Ibn Umm Abd, he ﷺ said." }
      ]
    }
  ]
};

const ANAS: DeepUnit = {
  key: "anas",
  topicId: "sahabah",
  branchId: "sahabi-anas-ibn-malik",
  name: "Anas",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "brought",
      title: "A wise boy",
      line: "Abu Talhah brought young Anas to serve the Prophet ﷺ.",
      facts: ["Abu Talhah: his stepfather", "He served at home and on trips."],
      source: hadith("bukhari", "2768", "Anas", "Sahih", "Abu Talhah took me to the Prophet ﷺ: Anas is a wise boy, let him serve you. So I served him at home and on journeys."),
      difficulty: 2,
      questions: [
        { q: "Who brought Anas to serve the Prophet ﷺ?", a: "Abu Talhah", wrong: ["Abu Bakr", "Umar", "Bilal"], why: "His stepfather took him." },
        { q: "How did Abu Talhah describe Anas?", a: "A wise boy", wrong: ["A fast runner", "A strong man", "A rich boy"], why: "He said: Anas is a wise boy." },
        { q: "Anas served the Prophet ﷺ only at home.", tf: false, why: "He served at home and on journeys." }
      ]
    },
    {
      slug: "never-uff",
      title: "Never once \"uff\"",
      line: "He ﷺ never said 'uff' or 'why did you?' to Anas.",
      facts: ["Uff: a word of annoyance", "Never 'why did you do that?'"],
      source: hadith("bukhari", "6038", "Anas", "Sahih", "I served the Prophet ﷺ for ten years, and he never said 'uff' to me, nor 'why did you do this?'"),
      difficulty: 2,
      questions: [
        { q: "How long did Anas serve the Prophet ﷺ?", a: "Ten years", wrong: ["One year", "Three years", "Forty years"], why: "Anas said ten years." },
        { q: "What did the Prophet ﷺ never say to him?", a: "Uff", wrong: ["Salam", "Thank you", "Bismillah"], why: "Not even a small word of annoyance." },
        { q: "What can we learn for those who help us?", a: "Be gentle and patient with them", wrong: ["Blame them for everything", "Never thank them", "Shout to be quick"], why: "This was his gentle way." }
      ]
    },
    {
      slug: "dua",
      title: "A du'a for Anas",
      line: "His du'a for Anas: more wealth, more children, and blessing.",
      facts: ["His mother asked for this du'a.", "Umm Sulaym: Anas's mother"],
      source: hadith("bukhari", "6344", "Anas", "Sahih", "My mother said: make du'a for your servant. He said: O Allah, increase his wealth and children, and bless what You give him."),
      difficulty: 3,
      questions: [
        { q: "Who asked the Prophet ﷺ to make du'a for Anas?", a: "His mother", wrong: ["Anas himself", "Abu Bakr", "A neighbor"], why: "She said: make du'a for your servant." },
        { q: "What did he ask Allah to increase for Anas?", a: "His wealth and children", wrong: ["His height", "His fame", "His age only"], why: "And to bless what Allah gave him." },
        { q: "He also asked Allah to bless what He gave Anas.", tf: true, why: "Blessing makes a little go far." }
      ]
    },
    {
      slug: "secret",
      title: "Keeping a secret",
      line: "Anas kept the Prophet's ﷺ secret, even from his own mother.",
      facts: ["He was sent on an errand while playing.", "His mother said: keep it secret."],
      source: hadith("muslim", "2482", "Anas", "Sahih", "He sent me on an errand; my mother asked what it was. I said: a secret. She said: then never tell the secret of Allah's Messenger ﷺ."),
      difficulty: 4,
      questions: [
        { q: "What was Anas doing when the Prophet ﷺ sent him on an errand?", a: "Playing with friends", wrong: ["Sleeping", "Praying", "Eating"], why: "He was playing with other boys." },
        { q: "Whom did Anas refuse to tell the secret?", a: "His own mother", wrong: ["No one asked", "The Prophet ﷺ", "Abu Bakr"], why: "He kept it even from her." },
        { q: "What did his mother say about the secret?", a: "Never tell it to anyone", wrong: ["Tell me now", "Tell your friends", "Write it down"], why: "She taught him to keep trusts." }
      ]
    }
  ]
};

// The companions with a unit of their own (companionUnits.ts) come after those joining a starter unit.
export const SAHABA_UNITS: DeepUnit[] = [KHALID, BILAL, ABU_UBAYDAH, TALHAH, ZUBAYR, SAD, SALMAN, ABU_DHARR, IBN_MASUD, ANAS, ...COMPANION_UNITS];
