import { COMPANION_UNITS } from "./companionUnits";
import { hadith, quranQuote, siyar, type DeepUnit } from "./deepKit";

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
      slug: "son-of-al-mughirah",
      title: "Son of al-Mughirah",
      line: "Khalid was Abu Sulayman, of Banu Makhzum in Makkah.",
      facts: ["His kunyah: Abu Sulayman", "His clan: Makhzum of Quraysh", "His aunt: Maymunah, Mother of the Believers"],
      source: siyar(1, 366, "Khalid ibn al-Walid", "Adh-Dhahabi calls Khalid ibn al-Walid ibn al-Mughirah the Sword of Allah and the horseman of Islam: Abu Sulayman, of Quraysh, of Makhzum, of Makkah, and the son of the sister of Maymunah bint al-Harith, Mother of the Believers.", "أبو سليمان القرشي، المخزومي، المكي"),
      difficulty: 1,
      questions: [
        { q: "What was Khalid's kunyah?", a: "Abu Sulayman", wrong: ["Abu Hafs", "Abu Turab", "Abu Bakr"], why: "Adh-Dhahabi names him Abu Sulayman, of Quraysh." },
        { q: "Which clan of Quraysh was Khalid from?", a: "Makhzum", wrong: ["Hashim", "Umayyah", "Taym"], why: "He was Khalid ibn al-Walid ibn al-Mughirah, of Makhzum." },
        { q: "Which Mother of the Believers was Khalid's aunt?", a: "Maymunah bint al-Harith", wrong: ["Aishah", "Hafsah", "Sawdah"], why: "His mother was Maymunah's sister." },
        { q: "Khalid grew up in Madinah.", tf: false, why: "He was of Quraysh, from Makkah, adh-Dhahabi says." }
      ]
    },
    {
      slug: "at-usfan",
      title: "Facing the Muslims at Usfan",
      line: "At Usfan, Khalid led the idolaters against the Muslims.",
      facts: ["They wished they had struck during prayer", "Allah sent down the prayer of fear", "One row stood guard while one prostrated"],
      source: hadith("abudawud", "1236", "Abu Ayyash az-Zuraqi", "Hasan Sahih (Al-Albani)", "Abu Ayyash az-Zuraqi said: we were with the Messenger of Allah ﷺ at Usfan, and Khalid ibn al-Walid led the unbelievers. After we prayed Zuhr they said: we missed our chance; we should have attacked them while they prayed. Then the verse on shortening the prayer in fear came down, and at Asr the Muslims prayed in two rows, one row standing guard while the other prostrated.", "Khalid ibn al-Walid was the chief of unbelievers"),
      difficulty: 2,
      questions: [
        { q: "Who led the unbelievers at Usfan?", a: "Khalid ibn al-Walid", wrong: ["Abu Sufyan", "Ikrimah", "Safwan"], why: "Abu Ayyash said Khalid ibn al-Walid was their chief that day." },
        { q: "After Zuhr, what did the unbelievers wish they had done?", a: "Attacked during the prayer", wrong: ["Gone home", "Joined the Muslims", "Prayed with them"], why: "They said: we should have attacked them while they were praying." },
        { q: "What did Allah send down after that Zuhr at Usfan?", a: "The prayer in times of fear", wrong: ["The fast of Ramadan", "The rules of zakat", "The change of qiblah"], why: "The verse on praying in danger came down between Zuhr and Asr." },
        { q: "At Asr that day, every row prostrated at the same time.", tf: false, why: "One row stood guard while the row near him prostrated." }
      ]
    },
    {
      slug: "at-al-ghamim",
      title: "Horsemen at al-Ghamim",
      line: "On the way to Hudaybiyah, Khalid's horsemen waited at al-Ghamim.",
      facts: ["He ﷺ took the way on the right", "Khalid saw only the army's dust", "He rode back to warn Quraysh"],
      source: hadith("bukhari", "2731", "Al-Miswar and Marwan", "Sahih", "On the way to al-Hudaybiyah the Prophet ﷺ said: Khalid ibn al-Walid, at the head of Quraysh's horsemen, is at al-Ghamim, so take the way on the right. Khalid did not notice the Muslims until he saw the dust of the army, and he hurried back to warn Quraysh.", "Khalid bin Al-Walid leading the cavalry of Quraish constituting the front of the army, is at a place called Al-Ghamim"),
      difficulty: 2,
      questions: [
        { q: "Where were Khalid and the horsemen of Quraysh waiting?", a: "At al-Ghamim", wrong: ["At Badr", "At Uhud", "At Khaybar"], why: "He ﷺ said: Khalid is at a place called al-Ghamim." },
        { q: "To pass Khalid at al-Ghamim, what did he ﷺ tell the Muslims?", a: "Take the way on the right", wrong: ["Attack Khalid at once", "Go back to Madinah", "Wait for the night"], why: "He led them on another road, away from Khalid's horsemen." },
        { q: "How did Khalid learn the Muslims had passed?", a: "He saw the army's dust", wrong: ["A spy told him", "He heard the adhan", "He saw their fires"], why: "He did not notice them until the dust of the army reached him." },
        { q: "Khalid was already a Muslim at Hudaybiyah.", tf: false, why: "He still led Quraysh's horsemen, before he became Muslim." }
      ]
    },
    {
      slug: "came-in-safar",
      title: "A Muslim in Safar",
      line: "Khalid came to Madinah as a Muslim in Safar, year 8.",
      facts: ["He came in Safar", "It was the year 8", "Soon he rode out to Mu'tah"],
      source: siyar(1, 366, "Khalid ibn al-Walid", "Adh-Dhahabi says Khalid came to Madinah as a Muslim in Safar of the year 8, then went out to fight and was at the Battle of Mu'tah.", "هاجر مسلما في صفر، سنة ثمان"),
      difficulty: 2,
      questions: [
        { q: "In which year did Khalid come to Madinah as a Muslim?", a: "The year 8", wrong: ["The year 2", "The year 5", "The year 10"], why: "He came as a Muslim in the year 8, adh-Dhahabi says." },
        { q: "In which month did Khalid come as a Muslim?", a: "Safar", wrong: ["Ramadan", "Muharram", "Shawwal"], why: "He came in Safar of the year 8." },
        { q: "Which battle did Khalid go to soon after?", a: "Mu'tah", wrong: ["Badr", "Uhud", "Khandaq"], why: "He went out to fight and was at Mu'tah." },
        { q: "Khalid became Muslim after Makkah was opened.", tf: false, why: "He came as a Muslim in Safar of the year 8, before the opening of Makkah." }
      ]
    },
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
      slug: "no-one-named-him",
      title: "No one had named him",
      line: "At Mu'tah, Khalid took the flag unnamed as leader.",
      facts: ["Three leaders fell one after another", "Khalid was not named beforehand", "Allah gave victory through him"],
      source: hadith("bukhari", "1246", "Anas bin Malik", "Sahih", "The Prophet ﷺ said, with his eyes full of tears: Zaid took the flag and was martyred, then Ja'far, then Abdullah ibn Rawahah. Then Khalid ibn al-Walid took the flag without being named a leader before, and Allah gave him victory.", "Then Khalid bin Al-Walid took the flag without being nominated as a chief (before hand) and was blessed with victory"),
      difficulty: 3,
      questions: [
        { q: "Had Khalid been named as a leader before Mu'tah?", a: "No, he had not", wrong: ["Yes, as the first", "Yes, as the second", "Yes, as the third"], why: "He took the flag without being named a leader beforehand." },
        { q: "Who held the flag just before Khalid?", a: "Abdullah ibn Rawahah", wrong: ["Zaid", "Ja'far", "Usamah"], why: "Zaid, then Ja'far, then Ibn Rawahah fell before Khalid took it." },
        { q: "What came after Khalid took the flag?", a: "Victory from Allah", wrong: ["A long retreat", "A peace treaty", "His capture"], why: "He took the flag and was blessed with victory." }
      ]
    },
    {
      slug: "from-the-upper-side",
      title: "Into Makkah from above",
      line: "When Makkah was opened, Khalid came in from above.",
      facts: ["He ﷺ himself came in from Kuda", "Two of Khalid's horsemen were martyred", "Hubaysh and Kurz ibn Jabir"],
      source: hadith("bukhari", "4280", "Urwah", "Sahih", "On the day of the conquest the Messenger of Allah ﷺ ordered Khalid ibn al-Walid to enter Makkah from its upper part, from Kada, while he himself entered from Kuda. Two horsemen of Khalid's, Hubaysh ibn al-Ash'ar and Kurz ibn Jabir al-Fihri, were martyred that day.", "ordered Khalid bin Al-Walid to enter Mecca from its upper part"),
      difficulty: 3,
      questions: [
        { q: "From which side did Khalid enter Makkah on the day it was opened?", a: "From its upper part", wrong: ["From the sea", "From its lower part", "He stayed outside"], why: "He ﷺ ordered Khalid to enter from the upper part of Makkah." },
        { q: "How many of Khalid's horsemen were martyred that day?", a: "Two", wrong: ["None", "Ten", "Seventy"], why: "Hubaysh ibn al-Ash'ar and Kurz ibn Jabir were martyred." },
        { q: "Khalid and the Prophet ﷺ entered Makkah by the same road.", tf: false, why: "Khalid came in from the upper part, while he ﷺ came in from Kuda." }
      ]
    },
    {
      slug: "wound-at-hunayn",
      title: "A wound at Hunayn",
      line: "At Hunayn, the Prophet ﷺ came to see Khalid's wound.",
      facts: ["He ﷺ asked where Khalid's camp was", "He looked at the wound himself", "He blew on it, the narrator thought"],
      source: siyar(1, 370, "Khalid ibn al-Walid", "Az-Zuhri, from Abdur-Rahman ibn Azhar: I saw the Messenger of Allah ﷺ on the day of Hunayn going through the people, asking for Khalid's camp. He was shown it, looked at his wound, and I think he blew on it.", "يسأل عن رحل خالد، فدل عليه، فنظر إلى جرحه"),
      difficulty: 3,
      questions: [
        { q: "At which battle was Khalid wounded, in this report?", a: "Hunayn", wrong: ["Badr", "Uhud", "Mu'tah"], why: "Abdur-Rahman ibn Azhar saw this on the day of Hunayn." },
        { q: "At Hunayn, what was he ﷺ asking the people for?", a: "Khalid's camp", wrong: ["Water", "His sword", "The spoils"], why: "He went through the people asking for Khalid's camp." },
        { q: "What did he ﷺ do when he found Khalid's camp?", a: "Looked at his wound", wrong: ["Gave him a flag", "Sent him home", "Scolded him"], why: "He looked at his wound, and the narrator thought he blew on it." }
      ]
    },
    {
      slug: "excellent-servant",
      title: "An excellent servant of Allah",
      line: "As Khalid passed by, he ﷺ said: what an excellent servant!",
      facts: ["Abu Hurayrah named each passer-by", "He ﷺ praised some and not others", "Of Khalid: a sword of Allah's swords"],
      source: hadith("tirmidhi", "3846", "Abu Hurairah", "Sahih (Al-Albani)", "Abu Hurayrah said: we camped with the Messenger of Allah ﷺ and people passed by. He would ask: who is this? and I would tell him. When Khalid ibn al-Walid passed, he said: what an excellent servant of Allah is Khalid ibn al-Walid, a sword from among the swords of Allah.", "What an excellent slave of Allah is Khalid bin Al-Walid"),
      difficulty: 2,
      questions: [
        { q: "Who told the Prophet ﷺ the names of the people passing by?", a: "Abu Hurayrah", wrong: ["Anas", "Bilal", "Ibn Abbas"], why: "Abu Hurayrah said: he would ask who is this, and I would tell him." },
        { q: "What did he ﷺ say when Khalid passed?", a: "What an excellent servant of Allah", wrong: ["Here comes trouble", "Call him to me", "Let him lead the prayer"], why: "He said: what an excellent servant of Allah is Khalid ibn al-Walid." },
        { q: "What else did he ﷺ call Khalid then?", a: "A sword from Allah's swords", wrong: ["A shield of Islam", "The lion of Allah", "The trustworthy one"], why: "He added: a sword from among the swords of Allah." }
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
      slug: "ukaydir",
      title: "Sent to Ukaydir",
      line: "The Prophet ﷺ sent Khalid to Ukaydir, ruler of Dumah.",
      facts: ["Ukaydir was caught and brought back", "His life was spared", "Peace was made, and he paid the jizyah"],
      source: hadith("abudawud", "3037", "Anas ibn Malik", "Hasan (Al-Albani)", "The Prophet ﷺ sent Khalid ibn al-Walid to Ukaydir of Dumah. He was caught and brought to him; he spared his life and made peace with him on the condition that he pay the jizyah.", "The Prophet (ﷺ) sent Khalid ibn al-Walid to Ukaydir of Dumah"),
      difficulty: 3,
      questions: [
        { q: "To whom did the Prophet ﷺ send Khalid?", a: "Ukaydir of Dumah", wrong: ["The king of Persia", "Heraclius", "Musaylimah"], why: "He sent Khalid ibn al-Walid to Ukaydir of Dumah." },
        { q: "What happened to Ukaydir when he was brought in?", a: "His life was spared", wrong: ["He was killed", "He was jailed for life", "He was sold"], why: "He spared his life and made peace with him." },
        { q: "On what condition was peace made with Ukaydir?", a: "That he pay the jizyah", wrong: ["That he leave Dumah", "That he give his sons", "That he send soldiers"], why: "Peace was made on condition that he pay the jizyah." }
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
    },
    {
      slug: "milk-on-the-left",
      title: "Milk passed to the right",
      line: "Khalid sat on the left when milk was served in Maymunah's house.",
      facts: ["Ibn Abbas sat on the right", "The right has the first turn", "He ﷺ taught a dua for milk"],
      source: hadith("tirmidhi", "3455", "Ibn Abbas", "Hasan (Al-Albani)", "Ibn Abbas said: Khalid ibn al-Walid and I went in with the Messenger of Allah ﷺ to Maymunah, and she brought milk. He drank; I was on his right and Khalid on his left. He said to me: the turn is yours, but if you wish you may give it to Khalid. I said: I will not put anyone before me for what you leave. He taught: whoever is given milk, let him say: O Allah, bless it for us and give us more of it.", "I was upon his right and Khalid was upon left"),
      difficulty: 3,
      questions: [
        { q: "Who sat on the Prophet's ﷺ left when the milk came?", a: "Khalid", wrong: ["Ibn Abbas", "Abu Bakr", "Maymunah"], why: "Ibn Abbas said: I was on his right and Khalid was on his left." },
        { q: "In Maymunah's house, whose turn was it to drink next?", a: "Ibn Abbas, on the right", wrong: ["Khalid, the older one", "Maymunah, the host", "No one's"], why: "He ﷺ said to Ibn Abbas: the turn is yours." },
        { q: "What dua did he ﷺ teach for milk?", a: "O Allah, bless it for us and give us more of it", wrong: ["O Allah, forgive me", "In the name of Allah only", "Praise be to Allah, Lord of all"], why: "For milk, say: Allahumma barik lana fihi wa zidna minhu." },
        { q: "Ibn Abbas gave his turn to Khalid.", tf: false, why: "He said: I will not put anyone before me for what you leave." }
      ]
    },
    {
      slug: "woe-to-the-heels",
      title: "Complete the wudu",
      line: "Khalid was one of four men who heard: complete the wudu.",
      facts: ["With Yazid, Shurahbil and Amr", "Woe to the heels from the Fire", "All four heard it themselves"],
      source: hadith("ibnmajah", "455", "Khalid, Yazid, Shurahbil and Amr", "Sahih (Al-Albani)", "Khalid ibn al-Walid, Yazid ibn Abi Sufyan, Shurahbil ibn Hasanah and Amr ibn al-As all heard the Messenger of Allah ﷺ say: complete the wudu; woe to the heels from the Fire.", "Complete the ablution. Woe to the heels because of Hell-fire"),
      difficulty: 2,
      questions: [
        { q: "What did Khalid and three others hear the Prophet ﷺ say about wudu?", a: "Complete the wudu", wrong: ["Make it quick", "Wash once only", "Skip the feet"], why: "They heard: complete the ablution." },
        { q: "Which part of the body did he ﷺ warn about?", a: "The heels", wrong: ["The ears", "The elbows", "The hair"], why: "Woe to the heels because of the Fire, he ﷺ said." },
        { q: "Which of these heard it together with Khalid?", a: "Amr ibn al-As", wrong: ["Abu Jahl", "Musaylimah", "Ukaydir"], why: "Khalid, Yazid ibn Abi Sufyan, Shurahbil ibn Hasanah and Amr ibn al-As." }
      ]
    },
    {
      slug: "letter-to-persia",
      title: "A letter to the Persians",
      line: "Khalid wrote to Persia: my men love death as you love wine.",
      facts: ["Reported by Abu Wa'il", "Written to the Persians", "Death for Allah was dear to his men"],
      source: siyar(1, 374, "Khalid ibn al-Walid", "Abu Wa'il said: Khalid wrote to the Persians: with me is an army that loves being killed for Allah as Persia loves wine.", "إن معي جندا يحبون القتل كما تحب فارس الخمر"),
      difficulty: 3,
      questions: [
        { q: "To whom did Khalid write this letter?", a: "The Persians", wrong: ["The Romans", "The people of Makkah", "The Copts"], why: "Abu Wa'il said: Khalid wrote to the Persians." },
        { q: "What did Khalid say his soldiers loved?", a: "Being killed for Allah", wrong: ["Gold and silver", "Long journeys", "Fine horses"], why: "He wrote: with me is an army that loves being killed." },
        { q: "Khalid said his men love death as Persia loves what?", a: "Wine", wrong: ["Gold", "Fire", "Music"], why: "As Persia loves wine, he wrote." }
      ]
    },
    {
      slug: "five-nights",
      title: "Five nights across the desert",
      line: "Khalid crossed the desert from Iraq to Sham in five nights.",
      facts: ["Abu Bakr set him over all the leaders", "He fought the wars of Sham", "He opened Damascus with Abu Ubaydah"],
      source: siyar(1, 366, "Khalid ibn al-Walid", "Adh-Dhahabi says Khalid fought the apostates and Musaylimah, went into Iraq, then crossed the waterless desert from the edge of Iraq to the start of Sham in five nights with an army, and fought the wars of Sham.", "قطع المفازة من حد العراق إلى أول الشام في خمس ليال"),
      difficulty: 2,
      questions: [
        { q: "How many nights did Khalid's desert crossing take?", a: "Five", wrong: ["Fifty", "Two", "Thirty"], why: "He crossed from the edge of Iraq to Sham in five nights." },
        { q: "From where to where did Khalid cross the desert?", a: "From Iraq to Sham", wrong: ["From Makkah to Yemen", "From Sham to Egypt", "From Madinah to Makkah"], why: "From the edge of Iraq to the first of Sham, adh-Dhahabi says." },
        { q: "Which city did Khalid open with Abu Ubaydah?", a: "Damascus", source: siyar(1, 367, "Khalid ibn al-Walid", "Adh-Dhahabi says Abu Bakr made Khalid leader over all the leaders of the armies, and he besieged Damascus and opened it with Abu Ubaydah.", "وحاصر دمشق، فافتتحها هو وأبو عبيدة"), wrong: ["Baghdad", "Cairo", "Constantinople"], why: "He besieged Damascus and opened it with Abu Ubaydah." },
        { q: "Abu Bakr set Khalid over all the leaders of the armies.", tf: true, source: siyar(1, 367, "Khalid ibn al-Walid", "Adh-Dhahabi says Abu Bakr made Khalid leader over all the leaders of the armies, and he besieged Damascus and opened it with Abu Ubaydah.", "أمره الصديق على سائر أمراء الأجناد"), why: "Adh-Dhahabi says as-Siddiq made him leader over all the army leaders." }
      ]
    },
    {
      slug: "ibn-umars-horse",
      title: "Ibn Umar's horse",
      line: "Leading the army, Khalid gave back Ibn Umar's lost horse.",
      facts: ["Abu Bakr had made him the leader", "The enemy took the horse", "After victory it went back to its owner"],
      source: hadith("bukhari", "3069", "Ibn Umar", "Sahih", "Ibn Umar was riding a horse on the day the Muslims fought the Romans, and the leader of the Muslims was Khalid ibn al-Walid, whom Abu Bakr had appointed. The enemy took the horse, and when they were beaten Khalid gave it back to him.", "the commander of the Muslim army was Khalid bin Al-Walid who had been appointed by Abu Bakr"),
      difficulty: 3,
      questions: [
        { q: "Who had made Khalid leader of this army?", a: "Abu Bakr", wrong: ["Umar", "Uthman", "Abu Ubaydah"], why: "Ibn Umar says Khalid had been appointed by Abu Bakr." },
        { q: "Whose horse did the enemy take?", a: "Ibn Umar's", wrong: ["Khalid's", "Abu Bakr's", "Bilal's"], why: "Ibn Umar was riding it, and the enemy took it." },
        { q: "What did Khalid do with the horse after the victory?", a: "Gave it back to Ibn Umar", wrong: ["Kept it for himself", "Sold it", "Shared it in the spoils"], why: "When the enemy was beaten, Khalid returned it to him." }
      ]
    },
    {
      slug: "a-cold-night",
      title: "Better than a wedding night",
      line: "Khalid loved an icy night before battle over a wedding night.",
      facts: ["A cold, icy night in a raid", "The enemy reached at dawn", "Jihad kept him from much reading"],
      source: siyar(1, 375, "Khalid ibn al-Walid", "Khalid said: no night when a bride I love is brought to me is dearer to me than a very cold, icy night in a raid, reaching the enemy at dawn. Qays heard him say: jihad kept me from much reading.", "من ليلة شديدة البرد، كثيرة الجليد، في سرية أصبح فيها العدو"),
      difficulty: 3,
      questions: [
        { q: "What night did Khalid love more than a wedding night?", a: "An icy night before battle", wrong: ["A night of feasting", "A night at home", "A night in Makkah"], why: "A very cold, icy night in a raid, reaching the enemy at dawn." },
        { q: "What did Khalid say jihad kept him from?", a: "Much reading", wrong: ["Sleep", "Hajj", "His family"], why: "Qays heard him say: jihad kept me from much reading." },
        { q: "Who heard Khalid say jihad kept him from much reading?", a: "Qays ibn Abi Hazim", wrong: ["Ibn Abbas", "Abu Hurayrah", "Umar"], why: "Qays ibn Abi Hazim said: I heard Khalid say it." }
      ]
    },
    {
      slug: "best-of-the-clan",
      title: "Abu Ubaydah speaks of Khalid",
      line: "When Umar made him leader over Sham, Abu Ubaydah praised Khalid.",
      facts: ["Umar set Abu Ubaydah over Sham", "Khalid served on under him", "A sword of Allah, the best young man of the clan"],
      source: siyar(1, 373, "Khalid ibn al-Walid", "Ahmad reports from Abdul-Malik ibn Umayr: Umar made Abu Ubaydah leader over Sham and took the command from Khalid. Abu Ubaydah said: I heard the Messenger of Allah ﷺ say: Khalid is a sword of the swords of Allah, the best young man of the clan.", "خالد سيف من سيوف الله، نعم فتى العشيرة"),
      difficulty: 3,
      questions: [
        { q: "Whom did Umar make leader over Sham?", a: "Abu Ubaydah", wrong: ["Khalid", "Amr ibn al-As", "Sa'd"], why: "Umar made Abu Ubaydah leader over Sham." },
        { q: "What did Abu Ubaydah then say of Khalid?", a: "A sword of Allah's swords", wrong: ["He must go home", "He made mistakes", "He is too young"], why: "He said he heard: Khalid is a sword of the swords of Allah." },
        { q: "Abu Ubaydah called Khalid the best young man of what?", a: "The clan", wrong: ["Madinah", "The Ansar", "Persia"], why: "He said: the best young man of the clan." }
      ]
    },
    {
      slug: "not-to-alarm-you",
      title: "Kept to spare him",
      line: "Abu Ubaydah held back the news, not wanting to alarm Khalid.",
      facts: ["Khalid learned it from others", "May Allah have mercy on you, he said", "I disliked to alarm you, came the reply"],
      source: siyar(1, 380, "Khalid ibn al-Walid", "Zayd ibn Aslam from his father: Umar took the command from Khalid, and Abu Ubaydah did not tell him until he learned it from others. Khalid said: may Allah have mercy on you, why did you not tell me? He said: I disliked to alarm you.", "كرهت أن أروعك"),
      difficulty: 4,
      questions: [
        { q: "How did Khalid learn he no longer led the army?", a: "From other people", wrong: ["From a letter to him", "From Umar's own mouth", "In a dream"], why: "Abu Ubaydah did not tell him until he learned it from others." },
        { q: "What did Khalid say first to Abu Ubaydah?", a: "May Allah have mercy on you", wrong: ["You wronged me", "I am leaving", "Give me back the flag"], why: "He said: may Allah have mercy on you, why did you not tell me?" },
        { q: "Why had Abu Ubaydah kept quiet?", a: "He did not want to alarm Khalid", wrong: ["He forgot", "Umar told him to hide it", "He was afraid of Khalid"], why: "He said: I disliked to alarm you." },
        { q: "Khalid answered Abu Ubaydah in anger.", tf: false, why: "He began with: may Allah have mercy on you." }
      ]
    },
    {
      slug: "weapons-for-allah",
      title: "His weapons for Allah",
      line: "Dying, Khalid left his weapons and horse for Allah's cause.",
      facts: ["He had sought death in battle", "His best hope after tawhid: a rainy night on guard", "Umar walked at his funeral"],
      source: siyar(1, 381, "Khalid ibn al-Walid", "Abu Wa'il said: when death came to Khalid he said: I sought to be killed where it is found, but it was decreed that I die in my bed. After tawhid, nothing I did gives me more hope than a night I spent behind my shield, the sky pouring on me, waiting for dawn to attack the disbelievers. Then he said: when I die, look to my weapons and my horse, and make them ready for Allah's cause.", "فانظروا إلى سلاحي وفرسي، فاجعلوه عدة في سبيل الله"),
      difficulty: 4,
      questions: [
        { q: "What did Khalid ask to be done with his weapons and horse?", a: "Kept ready for Allah's cause", wrong: ["Buried with him", "Sold for his family", "Given to Umar"], why: "He said: make them ready for the path of Allah." },
        { q: "After tawhid, which deed gave Khalid the most hope?", a: "A rainy night on guard", wrong: ["His wealth", "Opening Damascus", "His big house"], why: "A night he spent behind his shield in the rain, waiting for dawn." },
        { q: "Where did Khalid say it was decreed for him to die?", a: "In his bed", wrong: ["In battle", "At sea", "In Makkah"], why: "He sought death in battle, but it was decreed he die in his bed." }
      ]
    },
    {
      slug: "as-we-thought",
      title: "As we thought of him",
      line: "Khalid left only his horse, his weapons and his servant.",
      facts: ["Told by Nafi", "Umar said: he was as we thought of him", "Tears are allowed, wailing is not, Umar said"],
      source: siyar(1, 383, "Khalid ibn al-Walid", "Nafi said: when Khalid died he left only his horse, his weapons and his servant. Umar said: may Allah have mercy on Abu Sulayman, he was as we thought of him.", "رحم الله أبا سليمان، كان على ما ظنناه به"),
      difficulty: 3,
      questions: [
        { q: "What did Khalid leave behind when he died?", a: "His horse, weapons and servant", wrong: ["Great palaces", "Chests of gold", "Many farms"], why: "Nafi said he left only his horse, his weapons and his servant." },
        { q: "What did Umar say of Khalid then?", a: "He was as we thought of him", wrong: ["He wasted his wealth", "He was too harsh", "He left debts"], why: "May Allah have mercy on Abu Sulayman, he was as we thought of him." },
        { q: "When the women of Banu al-Mughirah wept, what did Umar allow?", a: "Tears, with no wailing", wrong: ["Loud wailing", "Nothing at all", "Tearing clothes"], why: "No harm in their tears, as long as there is no dust on heads or shrieking." , source: siyar(1, 383, "Khalid ibn al-Walid", "Abu Wa'il said: the women of Banu al-Mughirah gathered in Khalid's house weeping for him. Umar said: there is no harm in their shedding tears, as long as there is no dust thrown on heads and no shrieking.", "ما عليهن أن يرقن من دموعهن، ما لم يكن نقعا أو لقلقة") }
      ]
    },
    {
      slug: "died-in-hims",
      title: "Back to his Lord in Hims",
      line: "Khalid passed away in Hims in the year 21.",
      facts: ["He lived about sixty years", "Duhaym said Madinah", "Adh-Dhahabi: Hims is correct"],
      source: siyar(1, 383, "Khalid ibn al-Walid", "Muhammad ibn Abdullah ibn Numayr, Ibrahim ibn al-Mundhir and Abu Ubayd said: Khalid died in Hims in the year 21. Duhaym said he died in Madinah.", "مات خالد بحمص، سنة إحدى وعشرين"),
      difficulty: 2,
      questions: [
        { q: "In which city did Khalid pass away?", a: "Hims", wrong: ["Makkah", "Damascus", "Kufa"], why: "He died in Hims, Abu Ubayd and others said." },
        { q: "In which year did Khalid pass away?", a: "The year 21", wrong: ["The year 8", "The year 11", "The year 40"], why: "He died in Hims in the year 21." },
        { q: "About how long did Khalid live?", a: "Sixty years", wrong: ["Thirty years", "Ninety years", "A hundred years"], why: "He lived sixty years, adh-Dhahabi says.", source: siyar(1, 367, "Khalid ibn al-Walid", "Adh-Dhahabi says Khalid lived sixty years, killed many champions, and died in his bed.", "عاش ستين سنة") },
        { q: "Adh-Dhahabi says the sound view is that Khalid died in Madinah.", tf: false, why: "He says: the sound view is that he died in Hims.", source: siyar(1, 384, "Khalid ibn al-Walid", "Adh-Dhahabi says: the sound view is that he died in Hims. He has two hadiths in the two Sahihs and seventy-one in the Musnad of Baqi.", "الصحيح موته بحمص") }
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
      slug: "of-fihr",
      title: "A man of Fihr",
      line: "Abu Ubaydah's line meets the Prophet's ﷺ line at Fihr.",
      facts: ["His own name: Amir", "His clan: Fihr of Quraysh", "One of the first to accept Islam"],
      source: siyar(1, 6, "Abu Ubaydah ibn al-Jarrah", "Adh-Dhahabi says Abu Ubaydah's line and the Prophet's ﷺ meet in Fihr. The Prophet ﷺ bore witness that he is in Paradise and named him the trustworthy one of the ummah. He has one hadith in Sahih Muslim.", "يجتمع في النسب هو والنبي"),
      difficulty: 1,
      questions: [
        { q: "What was Abu Ubaydah's own name?", a: "Amir ibn Abdullah", wrong: ["Abdullah ibn Amir", "Amr ibn Abdullah", "Ubaydah ibn Amir"], source: siyar(1, 5, "Abu Ubaydah ibn al-Jarrah", "Adh-Dhahabi: Abu Ubaydah ibn al-Jarrah is Amir ibn Abdullah ibn al-Jarrah, of Fihr of Quraysh, from Makkah. He was one of the first forerunners in Islam.", "عامر بن عبد الله"), why: "Adh-Dhahabi names him Amir ibn Abdullah ibn al-Jarrah." },
        { q: "Abu Ubaydah's line meets the Prophet's ﷺ line at which forefather?", a: "Fihr", wrong: ["Hashim", "Abd Manaf", "Qusayy"], why: "Adh-Dhahabi says the two lines meet at Fihr." },
        { q: "Adh-Dhahabi counts Abu Ubaydah among the first forerunners in Islam.", tf: true, source: siyar(1, 5, "Abu Ubaydah ibn al-Jarrah", "Adh-Dhahabi: Abu Ubaydah ibn al-Jarrah is Amir ibn Abdullah ibn al-Jarrah, of Fihr of Quraysh, from Makkah. He was one of the first forerunners in Islam.", "أحد السابقين الأولين"), why: "He calls him one of the first forerunners." },
        { q: "How many of Abu Ubaydah's hadiths are in Sahih Muslim, says adh-Dhahabi?", a: "One", wrong: ["Fifteen", "Ten", "None"], why: "Adh-Dhahabi says he has one hadith in Sahih Muslim." }
      ]
    },
    {
      slug: "brother-of-abu-talhah",
      title: "Brothers with Abu Talhah",
      line: "The Prophet ﷺ made Abu Ubaydah and Abu Talhah brothers.",
      facts: ["Brotherhood in faith, not by birth", "Abu Talhah was of the Ansar", "Anas reported it"],
      source: hadith("muslim", "2528", "Anas ibn Malik", "Sahih", "The Messenger of Allah ﷺ made a bond of brotherhood between Abu Ubaydah ibn al-Jarrah and Abu Talhah.", "established fraternity between Abu Ubaida b. Jarrah and Abu Talha"),
      difficulty: 1,
      questions: [
        { q: "Whom did the Prophet ﷺ make Abu Ubaydah's brother in faith?", a: "Abu Talhah", wrong: ["Umar", "Bilal", "Abu Hurayrah"], why: "Anas says he ﷺ joined Abu Ubaydah and Abu Talhah as brothers." },
        { q: "Who reported the bond between Abu Ubaydah and Abu Talhah?", a: "Anas ibn Malik", wrong: ["Jabir", "Ibn Abbas", "Aishah"], why: "It is Anas's report in Sahih Muslim." },
        { q: "Abu Ubaydah and Abu Talhah were brothers by birth.", tf: false, why: "The Prophet ﷺ made them brothers in faith." }
      ]
    },
    {
      slug: "poured-out",
      title: "When wine was forbidden",
      line: "Anas poured out their date drink when wine was forbidden.",
      facts: ["Anas was serving the drink", "With him: Abu Talhah and Ubayy", "They obeyed at once"],
      source: hadith("bukhari", "5582", "Anas ibn Malik", "Sahih", "Anas was serving Abu Ubaydah, Abu Talhah and Ubayy ibn Ka'b a drink of dates. A man came and said: wine has been forbidden. Abu Talhah said: get up, Anas, and pour it out.", "a drink prepared from ripe and unripe dates"),
      difficulty: 2,
      questions: [
        { q: "Anas was serving a drink to Abu Ubaydah and which two men?", a: "Abu Talhah and Ubayy ibn Ka'b", wrong: ["Abu Bakr and Umar", "Bilal and Salman", "Khalid and Amr"], why: "Anas served Abu Ubaydah, Abu Talhah and Ubayy ibn Ka'b." },
        { q: "What news did a man bring while they drank?", a: "Wine had been forbidden", wrong: ["An army was coming", "Rain had fallen", "A caravan had come"], why: "He said: alcoholic drinks have been forbidden." },
        { q: "What was done with the drink?", a: "It was poured out", wrong: ["They finished it", "It was sold", "It was kept for later"], why: "Abu Talhah said: get up, Anas, and pour it out." },
        { q: "They waited to ask questions before pouring the drink out.", tf: false, why: "Abu Talhah told Anas at once to pour it out." }
      ]
    },
    {
      slug: "gave-up-the-command",
      title: "He gave up the command",
      line: "At Dhat as-Salasil, Abu Ubaydah handed the command to Amr.",
      facts: ["Abu Bakr and Umar were in his group", "Amr said: you came to help me", "He followed the Prophet's ﷺ order"],
      source: siyar(1, 9, "Abu Ubaydah ibn al-Jarrah", "Musa ibn Uqbah: Amr ibn al-As asked for help at Dhat as-Salasil. The Prophet ﷺ sent leading Muhajirun, Abu Bakr and Umar among them, under Abu Ubaydah. Amr said: I am your leader. Abu Ubaydah, gentle and keeping to the Prophet's ﷺ order, handed the command to Amr.", "فسلم الإمارة لعمرو"),
      difficulty: 3,
      questions: [
        { q: "At Dhat as-Salasil, whose army did Abu Ubaydah bring help to?", a: "Amr ibn al-As", wrong: ["Khalid ibn al-Walid", "Zayd ibn Harithah", "Usamah ibn Zayd"], source: siyar(1, 8, "Abu Ubaydah ibn al-Jarrah", "Musa ibn Uqbah: the raid of Amr ibn al-As is the raid of Dhat as-Salasil, on the edges of Sham. Amr feared that side and asked the Prophet ﷺ for help.", "غزوة عمرو بن العاص هي غزوة ذات السلاسل"), why: "It was Amr ibn al-As's raid, and he asked for help." },
        { q: "Which two great men were in Abu Ubaydah's group of helpers?", a: "Abu Bakr and Umar", wrong: ["Talhah and Zubayr", "Khalid and Bilal", "Sa'd and Sa'id"], why: "He ﷺ called up Abu Bakr and Umar among the leading Muhajirun." },
        { q: "When Amr said 'I am your leader', what did Abu Ubaydah do?", a: "Handed him the command", wrong: ["Argued with him", "Went back to Madinah", "Split the army"], why: "He handed the command over to Amr." },
        { q: "Adh-Dhahabi's source calls Abu Ubaydah good-natured and gentle.", tf: true, why: "He was a man of good character and soft nature." }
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
      slug: "one-date-a-day",
      title: "One date a day",
      line: "Abu Ubaydah shared out one date a day to each man.",
      facts: ["A bag of dates was all their food", "The sea gave them al-Anbar", "He saw them as sent in Allah's path"],
      source: hadith("muslim", "1935", "Jabir ibn Abdullah", "Sahih", "Jabir: the Prophet ﷺ sent us under Abu Ubaydah with a bag of dates. Abu Ubaydah gave each of us one date a day. The sea gave us a huge creature called al-Anbar. Abu Ubaydah said: it is dead. Then he said: no, we were sent by the Messenger of Allah ﷺ in Allah's path and you are in need, so eat.", "Abu Ubaida gave each of us one date (everyday)"),
      difficulty: 3,
      questions: [
        { q: "How many dates did Abu Ubaydah give each man a day?", a: "One", wrong: ["Three", "Ten", "Seven"], why: "Jabir says: Abu Ubaydah gave each of us one date." },
        { q: "Finding the sea creature dead, why did Abu Ubaydah still say eat?", a: "They were in Allah's path and in need", wrong: ["It was still fresh", "He was too hungry to care", "Others had eaten first"], why: "He said: we were sent in Allah's path and you are in need, so eat." },
        { q: "How many men sat inside the creature's eye socket?", a: "Thirteen", wrong: ["Three", "Thirty", "Three hundred"], why: "Abu Ubaydah made thirteen men sit in its eye socket." },
        { q: "What did he ﷺ call the creature when they told him?", a: "Provision Allah brought out for you", wrong: ["Something to leave alone", "A test of patience", "Food only for the poor"], why: "He ﷺ said: that was provision Allah brought out for you." }
      ]
    },
    {
      slug: "riding-into-makkah",
      title: "Riding into Makkah",
      line: "At Makkah's opening, Abu Ubaydah was one of three on the horses.",
      facts: ["The other two: Zubayr and Khalid", "Whoever entered his house was safe", "Quraysh then pledged on Islam"],
      source: hadith("abudawud", "3024", "Abu Hurayrah", "Sahih", "When the Prophet ﷺ entered Makkah he put az-Zubayr, Abu Ubaydah and Khalid ibn al-Walid on the horses. He said: whoever enters a house is safe, whoever throws down his weapon is safe. Then the people pledged to him on Islam.", "he left Al Zubair bin Al Awwam, Abu ‘Ubaidah bin Al Jarrah and Khalid bin Al Walid on the horses"),
      difficulty: 2,
      questions: [
        { q: "Entering Makkah, he ﷺ put Abu Ubaydah on the horses with which two?", a: "Zubayr and Khalid", wrong: ["Hamzah and Ali", "Abu Bakr and Umar", "Sa'd and Talhah"], why: "He ﷺ put az-Zubayr, Abu Ubaydah and Khalid on the horses." },
        { q: "On the day Makkah opened, who did he ﷺ say was safe?", a: "Whoever entered a house", wrong: ["Only those in the Ka'bah", "No one of Quraysh", "Only the old"], why: "He ﷺ said: he who enters a house is safe." },
        { q: "Whom did he ﷺ tell to call the Ansar that day?", a: "Abu Hurayrah", wrong: ["Bilal", "Abu Ubaydah", "Anas"], why: "He ﷺ said: Abu Hurayrah, call the Ansar." }
      ]
    },
    {
      slug: "wealth-of-bahrain",
      title: "The wealth from Bahrain",
      line: "Abu Ubaydah brought the jizyah of Bahrain back to Madinah.",
      facts: ["Al-Ala al-Hadrami governed Bahrain", "The Ansar came to Fajr that day", "He ﷺ feared the world, not poverty"],
      source: hadith("bukhari", "3158", "Amr ibn Awf", "Sahih", "The Prophet ﷺ sent Abu Ubaydah to Bahrain to bring its jizyah. The Ansar heard he had come and prayed Fajr with the Prophet ﷺ. He smiled and said: rejoice. By Allah, it is not poverty I fear for you, but that the world opens to you as it did to those before you, and you compete for it.", "to Bahrain to collect the Jizya"),
      difficulty: 3,
      questions: [
        { q: "Where did he ﷺ send Abu Ubaydah to collect the jizyah?", a: "Bahrain", wrong: ["Yemen", "Najran", "Khaybar"], why: "He ﷺ sent Abu Ubaydah to Bahrain to bring its jizyah." },
        { q: "Who was governor of Bahrain when Abu Ubaydah was sent?", a: "Al-Ala ibn al-Hadrami", wrong: ["Mu'adh ibn Jabal", "Khalid ibn al-Walid", "Abu Musa"], why: "He ﷺ had made al-Ala ibn al-Hadrami its governor." },
        { q: "Hearing Abu Ubaydah had come, which prayer did the Ansar come to?", a: "Fajr", wrong: ["Isha", "Jumu'ah", "Asr"], why: "They came to the morning prayer with him ﷺ." },
        { q: "What did he ﷺ say he feared for them, more than poverty?", a: "The world opening to them", wrong: ["Hunger", "Their enemies", "Long journeys"], source: hadith("bukhari", "3158", "Amr ibn Awf", "Sahih", "The Prophet ﷺ sent Abu Ubaydah to Bahrain to bring its jizyah. The Ansar heard he had come and prayed Fajr with the Prophet ﷺ. He smiled and said: rejoice. By Allah, it is not poverty I fear for you, but that the world opens to you as it did to those before you, and you compete for it.", "I am not afraid of your poverty"), why: "He ﷺ said: I am not afraid of your poverty, but of a life of plenty." }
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
      slug: "teacher-for-yemen",
      title: "A teacher for Yemen",
      line: "Asked for a teacher, he ﷺ took Abu Ubaydah by the hand.",
      facts: ["Yemen asked for the Sunnah and Islam", "Anas reported it", "He called him the trusted one"],
      source: hadith("muslim", "2419", "Anas ibn Malik", "Sahih", "The people of Yemen came and said: send with us a man to teach us the Sunnah and Islam. He ﷺ took Abu Ubaydah by the hand and said: this is the trusted one of this ummah.", "caught hold of the hand of Ubaida"),
      difficulty: 2,
      questions: [
        { q: "Which people asked for a man to teach them the Sunnah and Islam?", a: "The people of Yemen", wrong: ["The people of Persia", "The people of Ta'if", "The people of Egypt"], why: "Anas says the people of Yemen came and asked." },
        { q: "What did he ﷺ do when they asked for a teacher?", a: "Took Abu Ubaydah by the hand", wrong: ["Sent them a letter", "Went with them himself", "Sent Bilal"], why: "He ﷺ took hold of Abu Ubaydah's hand." },
        { q: "Holding his hand, what did he ﷺ call Abu Ubaydah?", a: "The man of trust of this ummah", wrong: ["The sword of Allah", "The best reciter", "The first muezzin"], why: "He ﷺ said: he is the man of trust of this ummah." }
      ]
    },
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
      slug: "most-beloved",
      title: "Most loved, after two",
      line: "Aishah: after Abu Bakr and Umar, the most loved was Abu Ubaydah.",
      facts: ["Abdullah ibn Shaqiq asked her", "Then she said no more", "Muslim 2385 gives the same order"],
      source: hadith("tirmidhi", "3657", "Abdullah ibn Shaqiq", "Sahih", "I asked Aishah: which Companions were most beloved to the Messenger of Allah ﷺ? She said: Abu Bakr. I said: then who? She said: Umar. I said: then who? She said: Abu Ubaydah ibn al-Jarrah. Then she was silent.", "Then she was silent"),
      difficulty: 3,
      questions: [
        { q: "Asked who was most loved by the Prophet ﷺ, whom did Aishah name third?", a: "Abu Ubaydah", wrong: ["Khalid", "Salman", "Bilal"], why: "She said: Abu Bakr, then Umar, then Abu Ubaydah." },
        { q: "What did Aishah do after naming Abu Ubaydah?", a: "She was silent", wrong: ["She named many more", "She laughed", "She asked why"], why: "Abdullah ibn Shaqiq says: then she was silent." },
        { q: "In Muslim 2385, whom did Aishah name as his ﷺ choice after Umar?", a: "Abu Ubaydah", wrong: ["Khalid", "Mu'adh", "Sa'd"], source: hadith("muslim", "2385", "Ibn Abi Mulaykah", "Sahih", "Aishah was asked whom the Prophet ﷺ would have named to follow him, had he named anyone. She said: Abu Bakr; then Umar; then Abu Ubaydah ibn al-Jarrah. Then she said no more.", "She said: Abu `Ubaida b. al-Jarrah"), why: "She said: Abu Bakr, then Umar, then Abu Ubaydah." }
      ]
    },
    {
      slug: "excellent-man",
      title: "What an excellent man",
      line: "He ﷺ said: what an excellent man is Abu Ubaydah ibn al-Jarrah.",
      facts: ["Abu Hurayrah reported it", "Abu Bakr and Umar are named first", "Mu'adh and Usayd are named too"],
      source: hadith("tirmidhi", "3795", "Abu Hurayrah", "Sahih", "The Messenger of Allah ﷺ said: what an excellent man is Abu Bakr, what an excellent man is Umar, what an excellent man is Abu Ubaydah ibn al-Jarrah, and he named Usayd, Thabit ibn Qays, Mu'adh ibn Jabal and Mu'adh ibn Amr.", "Al-Jarrah, what an excellent man is Usaid bin Hudair"),
      difficulty: 2,
      questions: [
        { q: "In Tirmidhi 3795, who is named right after Abu Bakr and Umar?", a: "Abu Ubaydah", wrong: ["Uthman", "Usayd ibn Hudayr", "Mu'adh ibn Jabal"], why: "He ﷺ said: what an excellent man is Abu Ubaydah, third in the list." },
        { q: "Who reported 'what an excellent man is Abu Ubaydah'?", a: "Abu Hurayrah", wrong: ["Anas", "Aishah", "Jabir"], why: "It is Abu Hurayrah's report in Tirmidhi." },
        { q: "In the same hadith, Mu'adh ibn Jabal is praised as well.", tf: true, why: "He ﷺ also said: what an excellent man is Mu'adh ibn Jabal." }
      ]
    },
    {
      slug: "one-of-these-two",
      title: "One of these two",
      line: "At the Saqifah, Abu Bakr put forward Umar or Abu Ubaydah.",
      facts: ["The Saqifah of Banu Sa'idah", "Umar pledged to Abu Bakr instead", "Then the people pledged too"],
      source: hadith("bukhari", "3668", "Aishah", "Sahih", "At the Saqifah, Abu Bakr said: choose Umar or Abu Ubaydah ibn al-Jarrah as your ruler. Umar said: no, we pledge to you, for you are our chief, the best of us and the most loved of us by the Messenger of Allah ﷺ. Umar took his hand and pledged, and the people pledged.", "bin Al-Jarrah as your ruler"),
      difficulty: 3,
      questions: [
        { q: "At the Saqifah, which two men did Abu Bakr put forward?", a: "Umar and Abu Ubaydah", wrong: ["Khalid and Amr", "Sa'd and Talhah", "Bilal and Salman"], why: "He said: elect either Umar or Abu Ubaydah." },
        { q: "What did Umar say to Abu Bakr instead?", a: "We pledge to you", wrong: ["Choose Abu Ubaydah", "Let us wait a year", "Let the Ansar choose"], why: "Umar said: no, we pledge to you, for you are our chief." },
        { q: "Abu Bakr said at the Saqifah: I am pleased for you with one of two men.", tf: true, source: siyar(1, 8, "Abu Ubaydah ibn al-Jarrah", "Adh-Dhahabi: when the Messenger of Allah ﷺ died, Abu Bakr said at the Saqifah of Banu Sa'idah: I am pleased for you with one of these two men, Umar and Abu Ubaydah.", "قد رضيت لكم أحد هذين الرجلين"), why: "He said: I am pleased for you with one of these two: Umar and Abu Ubaydah." }
      ]
    },
    {
      slug: "sent-to-sham",
      title: "Sent to Sham",
      line: "Abu Bakr sent Abu Ubaydah to lead in Sham in year 13.",
      facts: ["First he looked after the Muslims' wealth", "Umar made the first treasury", "Umar then made him leader of all"],
      source: siyar(1, 15, "Abu Ubaydah ibn al-Jarrah", "Khalifah ibn Khayyat: Abu Bakr put Abu Ubaydah over the Muslims' wealth, then sent him to Sham as a leader in the year 13. That year Umar became caliph, removed Khalid and made Abu Ubaydah leader.", "ثم وجهه أبو بكر إلى الشام سنة ثلاث عشرة أميرا"),
      difficulty: 3,
      questions: [
        { q: "What did Abu Bakr first put Abu Ubaydah in charge of?", a: "The Muslims' wealth", wrong: ["The adhan", "Building the masjid", "The Hajj"], source: siyar(1, 15, "Abu Ubaydah ibn al-Jarrah", "Khalifah ibn Khayyat: Abu Bakr put Abu Ubaydah over the treasury. Adh-Dhahabi: he means the Muslims' wealth, for there was no treasury house yet; the first to set one up was Umar.", "وقد كان أبو بكر ولى أبا عبيدة بيت المال"), why: "Khalifah says Abu Bakr put him over the treasury, the Muslims' wealth." },
        { q: "Who first set up a treasury house, adh-Dhahabi says?", a: "Umar", wrong: ["Abu Bakr", "Abu Ubaydah", "Uthman"], source: siyar(1, 15, "Abu Ubaydah ibn al-Jarrah", "Khalifah ibn Khayyat: Abu Bakr put Abu Ubaydah over the treasury. Adh-Dhahabi: he means the Muslims' wealth, for there was no treasury house yet; the first to set one up was Umar.", "فأول من اتخذه عمر"), why: "Adh-Dhahabi says: the first to set one up was Umar." },
        { q: "In which year did Abu Bakr send Abu Ubaydah to Sham?", a: "The year 13", wrong: ["The year 8", "The year 18", "The year 21"], why: "Khalifah says he sent him as a leader in the year 13." }
      ]
    },
    {
      slug: "khalid-held-back",
      title: "Khalid would not go ahead",
      line: "Khalid would not lead the prayer ahead of Abu Ubaydah.",
      facts: ["At the siege of Damascus", "Jabir was in Khalid's army", "Khalid recalled the amin hadith"],
      source: siyar(1, 12, "Abu Ubaydah ibn al-Jarrah", "Jabir: I was in Khalid's army sent to help Abu Ubaydah at the siege of Damascus. Abu Ubaydah said to Khalid: go forward and lead the prayer, you have more right, for you came to help me. Khalid said: I would not go ahead of a man of whom I heard the Messenger of Allah ﷺ say: every nation has a trusted one, and the trusted one of this nation is Abu Ubaydah.", "ما كنت لأتقدم رجلا"),
      difficulty: 3,
      questions: [
        { q: "At Damascus, what did Abu Ubaydah ask Khalid to do?", a: "Lead the prayer", wrong: ["Take the army home", "Write to Umar", "Open the gate"], why: "He said: go forward and lead the prayer." },
        { q: "Why did Khalid refuse to go ahead of Abu Ubaydah?", a: "He was the trusted one of the ummah", wrong: ["He was older", "He was ill", "Umar had forbidden it"], why: "Khalid recalled: the trusted one of this nation is Abu Ubaydah." },
        { q: "Which Companion, in Khalid's army, reports this?", a: "Jabir", wrong: ["Anas", "Ibn Umar", "Abu Hurayrah"], why: "Jabir says: I was in the army with Khalid." }
      ]
    },
    {
      slug: "the-letter-at-yarmouk",
      title: "The letter at Yarmouk",
      line: "At Yarmouk, Umar made Abu Ubaydah the commander.",
      facts: ["Told by Iyad al-Ash'ari in Musnad Ahmad 344", "Five commanders, Abu Ubaydah over all", "He raced a young man after the battle"],
      source: hadith("ahmad", "344", "Iyad al-Ash'ari", "Hasan (Darussalam)", "Iyad al-Ash'ari said: I was at al-Yarmouk, and we had five commanders. Umar had said: if there is fighting, your commander is Abu Ubaydah. We wrote to Umar asking for more men. He wrote back: ask Allah for support, for Muhammad ﷺ was given victory at Badr with fewer than your number; fight without writing back to me. We fought and Allah gave us victory. Then Abu Ubaydah said: who will race me? A young man raced him and beat him, and I saw Abu Ubaydah's two braids flying as he rode behind him.", "fight them without referring back to me"),
      difficulty: 3,
      questions: [
        { q: "At which battle did Iyad al-Ash'ari say they had five commanders?", a: "Al-Yarmouk", wrong: ["Badr", "Uhud", "Tabuk"], source: hadith("ahmad", "344", "Iyad al-Ash'ari", "Hasan (Darussalam)", "Iyad al-Ash'ari said: I was at al-Yarmouk, and we had five commanders. Umar had said: if there is fighting, your commander is Abu Ubaydah. We wrote to Umar asking for more men. He wrote back: ask Allah for support, for Muhammad ﷺ was given victory at Badr with fewer than your number; fight without writing back to me. We fought and Allah gave us victory. Then Abu Ubaydah said: who will race me? A young man raced him and beat him, and I saw Abu Ubaydah's two braids flying as he rode behind him.", "i was present at al-Yarmouk and we had five commanders over us"), why: "I was present at al-Yarmouk, with five commanders over us, Iyad said." },
        { q: "Whom did Umar make commander if fighting broke out?", a: "Abu Ubaydah", wrong: ["Khalid ibn al-Walid", "Yazid ibn Abi Sufyan", "Iyad himself"], source: hadith("ahmad", "344", "Iyad al-Ash'ari", "Hasan (Darussalam)", "Iyad al-Ash'ari said: I was at al-Yarmouk, and we had five commanders. Umar had said: if there is fighting, your commander is Abu Ubaydah. We wrote to Umar asking for more men. He wrote back: ask Allah for support, for Muhammad ﷺ was given victory at Badr with fewer than your number; fight without writing back to me. We fought and Allah gave us victory. Then Abu Ubaydah said: who will race me? A young man raced him and beat him, and I saw Abu Ubaydah's two braids flying as he rode behind him.", "If fighting occurs, then your commander is"), why: "If fighting occurs, your commander is Abu Ubaydah, Umar said." },
        { q: "Which battle did Umar's letter recall, won with fewer men?", a: "Badr", wrong: ["Khandaq", "Hunayn", "Mu'tah"], source: hadith("ahmad", "344", "Iyad al-Ash'ari", "Hasan (Darussalam)", "Iyad al-Ash'ari said: I was at al-Yarmouk, and we had five commanders. Umar had said: if there is fighting, your commander is Abu Ubaydah. We wrote to Umar asking for more men. He wrote back: ask Allah for support, for Muhammad ﷺ was given victory at Badr with fewer than your number; fight without writing back to me. We fought and Allah gave us victory. Then Abu Ubaydah said: who will race me? A young man raced him and beat him, and I saw Abu Ubaydah's two braids flying as he rode behind him.", "was caused to prevail on the day of Badr with fewer than your numbers"), why: "He ﷺ prevailed at Badr with fewer than your numbers, Umar wrote." },
        { q: "What did Umar tell them to do when his letter came?", a: "Fight without writing back", wrong: ["Wait for more men", "Turn back to Madinah", "Make a peace treaty"], source: hadith("ahmad", "344", "Iyad al-Ash'ari", "Hasan (Darussalam)", "Iyad al-Ash'ari said: I was at al-Yarmouk, and we had five commanders. Umar had said: if there is fighting, your commander is Abu Ubaydah. We wrote to Umar asking for more men. He wrote back: ask Allah for support, for Muhammad ﷺ was given victory at Badr with fewer than your number; fight without writing back to me. We fought and Allah gave us victory. Then Abu Ubaydah said: who will race me? A young man raced him and beat him, and I saw Abu Ubaydah's two braids flying as he rode behind him.", "fight them without referring back to me"), why: "Fight them without referring back to me, Umar wrote." },
        { q: "After the battle a young man beat Abu Ubaydah in a horse race.", tf: true, source: hadith("ahmad", "344", "Iyad al-Ash'ari", "Hasan (Darussalam)", "Iyad al-Ash'ari said: I was at al-Yarmouk, and we had five commanders. Umar had said: if there is fighting, your commander is Abu Ubaydah. We wrote to Umar asking for more men. He wrote back: ask Allah for support, for Muhammad ﷺ was given victory at Badr with fewer than your number; fight without writing back to me. We fought and Allah gave us victory. Then Abu Ubaydah said: who will race me? A young man raced him and beat him, and I saw Abu Ubaydah's two braids flying as he rode behind him.", "Then he beat him, and I saw the two braids of"), why: "Yes. He beat him, and Iyad saw Abu Ubaydah's two braids flying." }
      ]
    },
    {
      slug: "kept-it-hidden",
      title: "He kept the letter hidden",
      line: "Made leader of all, Abu Ubaydah hid it until Damascus opened.",
      facts: ["Gentle and patient, says adh-Dhahabi", "Damascus opened by his hand", "He led the Muslims at Yarmuk"],
      source: siyar(1, 21, "Abu Ubaydah ibn al-Jarrah", "Adh-Dhahabi: Umar removed Khalid and set Abu Ubaydah over all. The letter of command came, and he hid it for a while, all from his religion, gentleness and patience. Damascus was opened by his hand.", "فجاءه التقليد، فكتمه مدة"),
      difficulty: 4,
      questions: [
        { q: "What did Abu Ubaydah do when Umar's letter of command came?", a: "Hid it for a while", wrong: ["Read it to all", "Sent it back", "Gave it to Khalid"], why: "Adh-Dhahabi says: the letter came, and he hid it for a while." },
        { q: "Adh-Dhahabi says this came from his religion, gentleness and what?", a: "Patience", wrong: ["Fear", "Pride", "Shyness"], why: "All of this was from his religion, his gentleness and his patience." },
        { q: "Which gate of Damascus opened to Abu Ubaydah in peace?", a: "Al-Jabiyah gate", wrong: ["The east gate", "The Yemen gate", "The Makkah gate"], source: siyar(1, 22, "Abu Ubaydah ibn al-Jarrah", "Adh-Dhahabi: the Romans opened the Jabiyah gate to Abu Ubaydah in peace, while Khalid took the city by force from the east gate; Abu Ubaydah kept the peace terms. Then Abu Ubaydah was the head of Islam at Yarmuk.", "ففتحوا له باب الجابية صلحا"), why: "They opened the Jabiyah gate to him in peace; Khalid came in from the east gate." },
        { q: "At which battle was Abu Ubaydah the head of the Muslims?", a: "Yarmuk", wrong: ["Qadisiyyah", "Mu'tah", "Nahawand"], source: siyar(1, 22, "Abu Ubaydah ibn al-Jarrah", "Adh-Dhahabi: the Romans opened the Jabiyah gate to Abu Ubaydah in peace, while Khalid took the city by force from the east gate; Abu Ubaydah kept the peace terms. Then Abu Ubaydah was the head of Islam at Yarmuk.", "ثم كان أبو عبيدة رأس الإسلام يوم وقعة اليرموك"), why: "Adh-Dhahabi says he was the head of Islam on the day of Yarmuk." }
      ]
    },
    {
      slug: "two-eases",
      title: "No hardship beats two eases",
      line: "Umar wrote to Abu Ubaydah: no hardship beats two eases.",
      facts: ["Abu Ubaydah was besieged in Sham", "Umar quoted Al Imran 200", "He answered with Al-Hadid 20"],
      source: siyar(1, 15, "Abu Ubaydah ibn al-Jarrah", "Zayd ibn Aslam from his father: Umar heard Abu Ubaydah was besieged in Sham. He wrote: no hardship comes to a believer but Allah brings relief after it, and one hardship will not beat two eases. Abu Ubaydah wrote back: Allah says, know that the life of this world is but play and amusement.", "وإنه لا يغلب عسر يسرين"),
      difficulty: 4,
      questions: [
        { q: "Umar wrote: one hardship will never beat how many eases?", a: "Two", wrong: ["Three", "Seven", "Ten"], why: "He wrote: one hardship will not overcome two eases." },
        { q: "What ayah did Abu Ubaydah send back to Umar?", a: "This world is but play and amusement", wrong: ["Allah is with the patient", "Help is near", "Fight in Allah's way"], why: "He wrote back with Al-Hadid 20: the life of this world is play and amusement." },
        { q: "What did Umar then tell the people of Madinah?", a: "Long for jihad", wrong: ["Go to your homes", "Send your money", "Pray for rain"], source: siyar(1, 16, "Abu Ubaydah ibn al-Jarrah", "Umar took Abu Ubaydah's letter and read it on the pulpit. He said: people of Madinah, Abu Ubaydah is hinting at you, or at me: long for jihad.", "ارغبوا في الجهاد"), why: "He said: Abu Ubaydah is hinting at you; long for jihad." },
        { q: "Umar read Abu Ubaydah's letter out on the pulpit.", tf: true, source: siyar(1, 16, "Abu Ubaydah ibn al-Jarrah", "Umar took Abu Ubaydah's letter and read it on the pulpit. He said: people of Madinah, Abu Ubaydah is hinting at you, or at me: long for jihad.", "فقرأه على المنبر"), why: "Umar went out with the letter and read it on the pulpit." }
      ]
    },
    {
      slug: "empty-house",
      title: "The governor's empty house",
      line: "Umar wept to see the governor of Sham's home almost empty.",
      facts: ["A felt mat, a bowl and a waterskin", "A few dry pieces of bread", "Enough to reach the midday rest"],
      source: siyar(1, 17, "Abu Ubaydah ibn al-Jarrah", "Ibn Umar: when Umar came to Sham he went to Abu Ubaydah's house and saw only a felt mat, a bowl and a waterskin. Abu Ubaydah brought out a few dry pieces of bread, and Umar wept. Umar said: the world has changed all of us except you, Abu Ubaydah.", "غيرتنا الدنيا كلنا، غيرك يا أبا عبيدة"),
      difficulty: 3,
      questions: [
        { q: "What food did Abu Ubaydah bring out for Umar?", a: "A few dry pieces of bread", wrong: ["A roasted lamb", "Dates and milk", "Meat and broth"], why: "He took a few dry pieces of bread from a basket." },
        { q: "What did Umar say the world had done to all of them but Abu Ubaydah?", a: "Changed them", wrong: ["Made them rich", "Made them weak", "Forgotten them"], why: "He said: the world has changed all of us except you." },
        { q: "What did Abu Ubaydah say was enough for him?", a: "What gets us to the midday rest", wrong: ["A house in Damascus", "A full storeroom", "A fine horse"], why: "He said: enough for you is what gets you to the midday rest." },
        { q: "In Urwah's report, what did Umar see in Abu Ubaydah's house?", a: "His sword, shield and saddle", wrong: ["Gold and silver", "Silk cushions", "Many servants"], source: siyar(1, 16, "Abu Ubaydah ibn al-Jarrah", "Urwah: Umar came to Sham and asked: where is my brother Abu Ubaydah? He came on a camel led by a rope, and Umar went with him to his home. He saw nothing in it but his sword, his shield and his saddle.", "فلم ير في بيته إلا سيفه وترسه ورحله"), why: "He saw nothing in his house but his sword, shield and saddle." }
      ]
    },
    {
      slug: "shared-it-out",
      title: "Shared out at once",
      line: "Umar sent Abu Ubaydah money, and he shared it all out.",
      facts: ["Umar told the messenger to watch", "Mu'adh did the same", "Umar praised Allah for such men"],
      source: siyar(1, 17, "Abu Ubaydah ibn al-Jarrah", "Malik: Umar sent Abu Ubaydah four thousand, or four hundred dinars, and told the messenger: see what he does with it. Abu Ubaydah shared it out. Umar sent the like to Mu'adh, and he shared it out too. Umar said: praise be to Allah, who put in Islam people who do this.", "فقسمها أبو عبيدة"),
      difficulty: 3,
      questions: [
        { q: "Sending money to Abu Ubaydah, what did Umar tell the messenger?", a: "See what he does with it", wrong: ["Bring it back", "Give it to his wife", "Hide it"], why: "He said: see what he does with it." },
        { q: "What did Abu Ubaydah do with Umar's money?", a: "Shared it out", wrong: ["Built a house", "Saved it", "Sent it back"], why: "Malik says: Abu Ubaydah shared it out." },
        { q: "Who was sent the same money next, and shared it out too?", a: "Mu'adh", wrong: ["Khalid", "Amr ibn al-As", "Yazid"], why: "Umar sent the like to Mu'adh, and he shared it out." },
        { q: "What did Umar say on hearing what they did?", a: "Praise Allah who put such men in Islam", wrong: ["They should have saved it", "I will send no more", "Bring it to me"], why: "He said: praise be to Allah, who put in Islam people who do this." }
      ]
    },
    {
      slug: "clean-clothes",
      title: "Clean clothes, stained faith",
      line: "Abu Ubaydah: many a man has clean clothes and stained faith.",
      facts: ["He said it walking through the camp", "Wipe old sins with new good deeds", "Taqwa, not tribe, makes one better"],
      source: siyar(1, 18, "Abu Ubaydah ibn al-Jarrah", "Imran ibn Nimran: Abu Ubaydah would walk through the camp saying: many a man whitens his clothes and soils his religion; many a man honours himself while he disgraces it. Hurry to wipe out old bad deeds with new good deeds.", "ألا رب مبيض لثيابه، مدنس لدينه"),
      difficulty: 4,
      questions: [
        { q: "Abu Ubaydah warned of a man who whitens his clothes but does what?", a: "Soils his religion", wrong: ["Skips his meals", "Loses his horse", "Forgets his family"], why: "He said: many whiten their clothes and soil their religion." },
        { q: "What did he tell the army to wipe old bad deeds with?", a: "New good deeds", wrong: ["Tears", "Fasting only", "Gold"], why: "He said: hurry to wipe old bad deeds with new good deeds." },
        { q: "Abu Ubaydah said: whoever beats me in taqwa, I wish I were in his what?", a: "Skin", wrong: ["House", "Army", "Place in the row"], source: siyar(1, 18, "Abu Ubaydah ibn al-Jarrah", "Thabit al-Bunani: Abu Ubaydah said: people, I am a man of Quraysh, and there is none of you, red or black, who beats me in taqwa but I wish I were in his skin.", "إلا وددت أني في مسلاخه"), why: "He said: red or black, whoever beats me in taqwa, I wish I were in his skin." }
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
    },
    {
      slug: "with-his-soldiers",
      title: "I will not leave my soldiers",
      line: "In the plague, Abu Ubaydah would not leave his soldiers.",
      facts: ["Umar wrote: come to me quickly", "He knew Umar wanted to save him", "Umar wept on reading his reply"],
      source: siyar(1, 18, "Abu Ubaydah ibn al-Jarrah", "Tariq ibn Shihab: in the plague Umar wrote to Abu Ubaydah: a need has come up and I cannot do without you, so come to me quickly. Abu Ubaydah said: I know what the Commander of the Believers needs; he wants to keep alive one who will not stay. He wrote: I am in one of the armies of the Muslims and I will not keep myself away from them.", "يريد أن يستبقي من ليس بباق"),
      difficulty: 4,
      questions: [
        { q: "In the plague, what did Umar write to Abu Ubaydah?", a: "Come to me quickly", wrong: ["Send me the army", "Stay where you are", "Make peace with Rome"], why: "He wrote: I have a need for you, so come to me quickly." },
        { q: "What did Abu Ubaydah understand Umar really wanted?", a: "To keep him alive", wrong: ["To punish him", "To give him wealth", "To make him caliph"], why: "He said: he wants to keep alive one who will not stay." },
        { q: "Why would Abu Ubaydah not leave Sham in the plague?", a: "He was one of the army", wrong: ["He was too ill", "He feared Umar", "Rome blocked the road"], source: siyar(1, 19, "Abu Ubaydah ibn al-Jarrah", "Abu Ubaydah wrote: I am in one of the armies of the Muslims and I will not keep myself away from them. Umar read it and wept. He was asked: has Abu Ubaydah died? He said: no, but it is as if he has. Abu Ubaydah died, and the plague lifted.", "لا أرغب بنفسي عنهم"), why: "He wrote: I am in an army of the Muslims and will not keep myself from them." },
        { q: "Umar wept at the reply. Asked if Abu Ubaydah had died, what did he say?", a: "No, but it is as if he has", wrong: ["Yes, he has died", "No, he will live long", "I do not know"], source: siyar(1, 19, "Abu Ubaydah ibn al-Jarrah", "Abu Ubaydah wrote: I am in one of the armies of the Muslims and I will not keep myself away from them. Umar read it and wept. He was asked: has Abu Ubaydah died? He said: no, but it is as if he has. Abu Ubaydah died, and the plague lifted.", "قال: لا، وكأن قد"), why: "He said: no, but it is as if he has." }
      ]
    },
    {
      slug: "fasting-is-a-shield",
      title: "Fasting is a shield",
      line: "Ill, Abu Ubaydah told his visitors: fasting is a shield.",
      facts: ["Iyad ibn Ghutayf visited him", "Spending in Allah's way: seven hundred", "Illness wipes away sins"],
      source: siyar(1, 19, "Abu Ubaydah ibn al-Jarrah", "Iyad ibn Ghutayf visited Abu Ubaydah in his illness. He said he heard the Messenger of Allah ﷺ say: whoever spends in Allah's way gets seven hundred; whoever spends on his family or visits the sick gets ten for each good deed; fasting is a shield as long as one does not tear it; and whoever Allah tests in his body, it wipes away his sins.", "من أنفق نفقة فاضلة في سبيل الله، فبسبع مائة"),
      difficulty: 4,
      questions: [
        { q: "Spending in Allah's way is rewarded how many times over, he ﷺ said?", a: "Seven hundred", wrong: ["Ten", "Seventy", "Two"], why: "He ﷺ said: whoever spends in Allah's way, seven hundred." },
        { q: "Fasting is a shield as long as one does not do what to it?", a: "Tear it", wrong: ["Break it at night", "Tell others of it", "Sleep through it"], source: siyar(1, 20, "Abu Ubaydah ibn al-Jarrah", "The hadith Abu Ubaydah told in his illness ends: fasting is a shield as long as one does not tear it, and whoever Allah tests in his body, it wipes away his sins.", "جنة ما لم يخرقها"), why: "He ﷺ said: fasting is a shield as long as one does not tear it." },
        { q: "Abu Ubaydah's hadith: what is a test in one's body?", a: "A wiping away of sins", wrong: ["A punishment only", "A sign of anger", "Bad luck"], source: siyar(1, 20, "Abu Ubaydah ibn al-Jarrah", "The hadith Abu Ubaydah told in his illness ends: fasting is a shield as long as one does not tear it, and whoever Allah tests in his body, it wipes away his sins.", "فهو له حطة"), why: "Whoever Allah tests in his body, it is a wiping away of sins for him." },
        { q: "Who visited Abu Ubaydah in his illness and reports this?", a: "Iyad ibn Ghutayf", wrong: ["Mu'adh ibn Jabal", "Umar", "Khalid"], why: "Iyad ibn Ghutayf says: I went in to Abu Ubaydah in his illness." }
      ]
    },
    {
      slug: "plague-of-amwas",
      title: "The plague of Amwas",
      line: "Al-Fallas: Abu Ubaydah passed away in year 18, aged fifty-eight.",
      facts: ["He left Mu'adh in charge", "Amwas: between ar-Ramlah and Jerusalem", "He was fifty-eight"],
      source: siyar(1, 23, "Abu Ubaydah ibn al-Jarrah", "Al-Fallas: Abu Ubaydah died in the year 18, aged fifty-eight. The plague of Amwas is named after the village of Amwas, between ar-Ramlah and Bayt al-Maqdis.", "توفي أبو عبيدة في سنة ثمان عشرة، وله ثمان وخمسون سنة"),
      difficulty: 3,
      questions: [
        { q: "In which year did Abu Ubaydah die?", a: "The year 18", wrong: ["The year 13", "The year 21", "The year 25"], why: "Al-Fallas says he died in the year 18." },
        { q: "How old was Abu Ubaydah when he died?", a: "Fifty-eight", wrong: ["Forty", "Seventy-five", "Thirty-five"], why: "He was fifty-eight, al-Fallas says." },
        { q: "Setting out for Bayt al-Maqdis, whom did he leave in charge?", a: "Mu'adh ibn Jabal", wrong: ["Khalid", "Amr ibn al-As", "Yazid"], source: siyar(1, 23, "Abu Ubaydah ibn al-Jarrah", "Abu Ubaydah set out from al-Jabiyah to Bayt al-Maqdis to pray, and left Mu'adh ibn Jabal in charge of the people. His end came at Fihl, near Baysan.", "فاستخلف على الناس معاذ بن جبل"), why: "He left Mu'adh ibn Jabal in charge of the people." },
        { q: "Where is the village that gave the plague of Amwas its name?", a: "Between ar-Ramlah and Jerusalem", wrong: ["Near Makkah", "In Iraq", "In Yemen"], why: "Amwas is between ar-Ramlah and Bayt al-Maqdis." }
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
      slug: "his-name",
      title: "Abu Muhammad of Banu Taym",
      line: "Talhah ibn Ubaydillah was a Qurashi of Banu Taym, from Makkah.",
      facts: ["His kunya was Abu Muhammad", "His clan was Taym ibn Murrah", "He was one of the ten promised Paradise"],
      source: siyar(1, 23, "Talhah ibn Ubaydillah", "Adh-Dhahabi begins the life of Talhah ibn Ubaydillah ibn Uthman at-Taymi: of Taym ibn Murrah ibn Ka'b of Quraysh, from Makkah, known as Abu Muhammad.", "القرشي، التيمي، المكي، أبو محمد"),
      difficulty: 1,
      questions: [
        { q: "What was Talhah ibn Ubaydillah's kunya?", a: "Abu Muhammad", wrong: ["Abu Ishaq", "Abu Hafs", "Abu Abdullah"], why: "Adh-Dhahabi calls him at-Taymi of Makkah, Abu Muhammad." },
        { q: "Which clan of Quraysh was Talhah from?", a: "Banu Taym", wrong: ["Banu Zuhrah", "Banu Hashim", "Banu Makhzum"], why: "He was Talhah ibn Ubaydillah at-Taymi, of Taym ibn Murrah." },
        { q: "What was the name of Talhah's father?", a: "Ubaydullah", wrong: ["Abdullah", "Ubaydah", "Uthman"], why: "His full name was Talhah ibn Ubaydillah ibn Uthman at-Taymi." },
        { q: "Talhah was one of the ten promised Paradise.", tf: true, source: siyar(1, 24, "Talhah ibn Ubaydillah", "One of the ten promised Paradise. He has thirty-eight hadith in the Musnad of Baqi ibn Makhlad: two agreed upon, two in Bukhari alone and three in Muslim alone. His sons Yahya, Musa and Isa, as-Sa'ib ibn Yazid, Malik ibn Aws, Abu Uthman an-Nahdi, Qays ibn Abi Hazim and al-Ahnaf ibn Qays narrated from him.", "أحد العشرة المشهود لهم بالجنة"), why: "Adh-Dhahabi: one of the ten who were promised Paradise." }
      ]
    },
    {
      slug: "early-muslim",
      title: "Early to Islam",
      line: "Talhah was an early Muslim, harmed for Allah, then made hijrah.",
      facts: ["He was one of the first to Islam", "He was harmed for the sake of Allah", "Then he made hijrah to Madinah"],
      source: siyar(1, 25, "Talhah ibn Ubaydillah", "Adh-Dhahabi: he was one of the first to Islam, was harmed for Allah, then made hijrah. He happened to be away from Badr on a trade journey in Sham and was pained to miss it, so the Messenger of Allah ﷺ gave him his share and his reward. Ibn Asakir: he was with Umar when he came to al-Jabiyah, and Umar put him over the Muhajirun.", "كان ممن سبق إلى الإسلام"),
      difficulty: 1,
      questions: [
        { q: "When did Talhah become Muslim?", a: "Among the very first", wrong: ["At the conquest of Makkah", "After Badr", "In the Year of Delegations"], why: "Adh-Dhahabi: he was one of those who came first to Islam." },
        { q: "What happened to Talhah in Makkah for his faith?", a: "He was harmed for Allah", wrong: ["He was made a chief", "He was given land", "He was left alone"], source: siyar(1, 25, "Talhah ibn Ubaydillah", "Adh-Dhahabi: he was one of the first to Islam, was harmed for Allah, then made hijrah. He happened to be away from Badr on a trade journey in Sham and was pained to miss it, so the Messenger of Allah ﷺ gave him his share and his reward. Ibn Asakir: he was with Umar when he came to al-Jabiyah, and Umar put him over the Muhajirun.", "وأوذي في الله، ثم هاجر"), why: "He was harmed for the sake of Allah, then made hijrah." },
        { q: "What did Talhah do after being harmed in Makkah?", a: "He made hijrah", wrong: ["He gave up Islam", "He hid in a cave for years", "He moved to Yemen"], source: siyar(1, 25, "Talhah ibn Ubaydillah", "Adh-Dhahabi: he was one of the first to Islam, was harmed for Allah, then made hijrah. He happened to be away from Badr on a trade journey in Sham and was pained to miss it, so the Messenger of Allah ﷺ gave him his share and his reward. Ibn Asakir: he was with Umar when he came to al-Jabiyah, and Umar put him over the Muhajirun.", "وأوذي في الله، ثم هاجر"), why: "He was harmed for Allah, then he made hijrah." },
        { q: "Talhah came to Islam only after Makkah was opened.", tf: false, why: "He was one of those who came first to Islam." }
      ]
    },
    {
      slug: "man-from-najd",
      title: "The man from Najd",
      line: "Talhah heard a man from Najd ask what Islam asks of him.",
      facts: ["Talhah tells this hadith himself", "Five prayers, Ramadan and zakat", "He will succeed if he is truthful"],
      source: hadith("bukhari", "46", "Talhah ibn Ubaydillah", "Sahih", "Talhah: a man from Najd with untidy hair came, and we heard his loud voice but could not understand him until he came near, asking about Islam. He ﷺ said: five prayers in a day and night, the fast of Ramadan and zakat. The man said: I will do no more and no less. He ﷺ said: he will succeed if he is truthful.", "we heard his loud voice but could not understand what he was saying"),
      difficulty: 2,
      questions: [
        { q: "Where was the man with untidy hair from?", a: "Najd", wrong: ["Yemen", "Sham", "Abyssinia"], why: "Talhah: a man from Najd with untidy hair came." },
        { q: "Which prayers did he ﷺ tell the man from Najd he must pray?", a: "Five prayers a day and night", wrong: ["Two prayers a day", "Ten prayers a day", "Only the Friday prayer"], why: "He ﷺ said: five prayers in a day and night." },
        { q: "Who tells the hadith of the man from Najd?", a: "Talhah ibn Ubaydillah", wrong: ["Sa'd ibn Abi Waqqas", "Anas ibn Malik", "Abu Musa"], why: "Talhah narrated it himself." },
        { q: "He ﷺ said the man from Najd would succeed if he was truthful.", tf: true, why: "He ﷺ said: he will be successful if he is truthful." }
      ]
    },
    {
      slug: "missed-badr",
      title: "Away on the day of Badr",
      line: "Talhah missed Badr on a trade journey, yet got his share.",
      facts: ["He was trading in Sham", "He was pained to miss Badr", "He ﷺ gave him his share and reward"],
      source: siyar(1, 25, "Talhah ibn Ubaydillah", "Adh-Dhahabi: he was one of the first to Islam, was harmed for Allah, then made hijrah. He happened to be away from Badr on a trade journey in Sham and was pained to miss it, so the Messenger of Allah ﷺ gave him his share and his reward. Ibn Asakir: he was with Umar when he came to al-Jabiyah, and Umar put him over the Muhajirun.", "غاب عن وقعة بدر في تجارة له بالشام"),
      difficulty: 2,
      questions: [
        { q: "Why was Talhah not at the Battle of Badr?", a: "He was away trading in Sham", wrong: ["He was ill in Madinah", "He was guarding Makkah", "He was in Abyssinia"], why: "He was away from Badr on a trade journey in Sham." },
        { q: "How did Talhah feel about missing Badr?", a: "He was pained by it", wrong: ["He was glad", "He did not care", "He blamed others"], why: "Adh-Dhahabi: he was pained to miss it." },
        { q: "What did he ﷺ give Talhah though he missed Badr?", a: "His share and his reward", wrong: ["Nothing at all", "A horse", "A command"], source: siyar(1, 25, "Talhah ibn Ubaydillah", "Adh-Dhahabi: he was one of the first to Islam, was harmed for Allah, then made hijrah. He happened to be away from Badr on a trade journey in Sham and was pained to miss it, so the Messenger of Allah ﷺ gave him his share and his reward. Ibn Asakir: he was with Umar when he came to al-Jabiyah, and Umar put him over the Muhajirun.", "فضرب له رسول الله -صلى الله عليه وسلم- بسهمه، وأجره"), why: "The Messenger of Allah ﷺ gave him his share and his reward." },
        { q: "Talhah was given a share of Badr though he was not there.", tf: true, source: siyar(1, 25, "Talhah ibn Ubaydillah", "Adh-Dhahabi: he was one of the first to Islam, was harmed for Allah, then made hijrah. He happened to be away from Badr on a trade journey in Sham and was pained to miss it, so the Messenger of Allah ﷺ gave him his share and his reward. Ibn Asakir: he was with Umar when he came to al-Jabiyah, and Umar put him over the Muhajirun.", "فضرب له رسول الله -صلى الله عليه وسلم- بسهمه، وأجره"), why: "He ﷺ gave him his share and his reward." }
      ]
    },
    {
      slug: "the-boulder",
      title: "Talhah made it binding",
      line: "At Uhud Talhah crouched so he ﷺ could climb onto a rock.",
      facts: ["He ﷺ wore two coats of mail", "He could not climb the rock", "Talhah crouched and lifted him up"],
      source: hadith("tirmidhi", "3738", "Az-Zubayr ibn al-Awwam", "Hasan", "Az-Zubayr: on the day of Uhud, the Messenger of Allah ﷺ wore two coats of mail. He tried to climb a rock but could not, so Talhah crouched under him and lifted him until he sat on the rock. He ﷺ said: Talhah has made it binding.", "He tried to get up on a boulder, but was not able to"),
      difficulty: 2,
      questions: [
        { q: "How many coats of mail did he ﷺ wear at Uhud?", a: "Two", wrong: ["One", "Three", "None"], why: "Az-Zubayr: he ﷺ wore two coats of mail." },
        { q: "What did Talhah do when he ﷺ could not climb the rock?", a: "Crouched and lifted him up", wrong: ["Brought a ladder", "Called for a horse", "Pulled him with a rope"], why: "Talhah crouched under him and lifted him onto the rock." },
        { q: "What did he ﷺ say of Talhah after the rock?", a: "Talhah has made it binding", wrong: ["Talhah is my brother", "Talhah is a poet", "Talhah is the strongest"], why: "He ﷺ said: it is binding for Talhah, meaning Paradise." },
        { q: "Who told of Talhah lifting him ﷺ onto the rock?", a: "Az-Zubayr", wrong: ["Sa'd", "Abu Bakr", "Anas"], why: "Az-Zubayr ibn al-Awwam narrated it." }
      ]
    },
    {
      slug: "the-eleven",
      title: "Who will face them?",
      line: "At Uhud eleven Ansar went before Talhah, then he fought alone.",
      facts: ["Twelve men stayed with him ﷺ", "Each time Talhah said: I will", "His fingers were cut fighting"],
      source: hadith("nasai", "3149", "Jabir ibn Abdullah", "Hasan", "Jabir: at Uhud the people fled and the Messenger of Allah ﷺ was with twelve men, one of them Talhah. Each time he said: who will face them? Talhah said: I will, and he said: stay where you are, and a man of the Ansar went and fought until he was killed. At last Talhah fought as the eleven had, until his fingers were cut off. He ﷺ said: had you said Bismillah, the angels would have lifted you while the people looked on.", "If you had said Bismillah (in the Name of Allah), the angels would have lifted you up with the people looking on"),
      difficulty: 3,
      questions: [
        { q: "How many men were with him ﷺ when the people fled at Uhud?", a: "Twelve", wrong: ["Three", "Forty", "A hundred"], why: "Jabir: he ﷺ was among twelve men, Talhah one of them." },
        { q: "What did Talhah say each time he ﷺ asked: who will face them?", a: "I will", wrong: ["Not me", "Send the archers", "Let us flee"], why: "Each time Talhah said: I will." },
        { q: "What happened to Talhah's fingers as he fought?", a: "They were cut", wrong: ["They were burned", "They were healed", "They were tied"], source: siyar(1, 27, "Talhah ibn Ubaydillah", "Jabir: at Uhud, when the people turned away, the Messenger of Allah ﷺ was with twelve men, Talhah among them. Each time he asked: who will face them? Talhah said: I will, and he said: stay as you are, and a man of the Ansar went and fought until he was killed. Then Talhah fought as the eleven had fought until his fingers were cut, and he said: hass. He ﷺ said: had you said Bismillah, the angels would have lifted you while the people looked on.", "فقاتل طلحة قتال الأحد عشر، حتى قطعت أصابعه"), why: "Talhah fought as the eleven had, until his fingers were cut." },
        { q: "Had Talhah said Bismillah, he ﷺ said the angels would have lifted him.", tf: true, why: "He ﷺ said: had you said Bismillah, the angels would have lifted you." }
      ]
    },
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
      slug: "walking-martyr",
      title: "A martyr walking",
      line: "He ﷺ said: to see a martyr walking, look at Talhah.",
      facts: ["Told by Jabir", "Talhah was still alive", "Allah later gave him martyrdom"],
      source: hadith("tirmidhi", "3739", "Jabir ibn Abdullah", "Sahih", "Jabir: the Messenger of Allah ﷺ said: whoever would be pleased to look at a martyr walking upon the face of the earth, let him look at Talhah ibn Ubaydillah.", "Whoever would be pleased to look at a martyr walking upon the face of the earth"),
      difficulty: 2,
      questions: [
        { q: "He ﷺ said whoever wants to see a walking martyr should look at whom?", a: "Talhah ibn Ubaydillah", wrong: ["Hamzah", "Mus'ab ibn Umayr", "Sa'd ibn Mu'adh"], why: "Look at Talhah ibn Ubaydillah, he ﷺ said." },
        { q: "What did he ﷺ call Talhah while Talhah was still alive?", a: "A martyr walking on the earth", wrong: ["A king of the Arabs", "The best of poets", "The sword of Allah"], why: "A martyr walking upon the face of the earth." },
        { q: "Who told the hadith of the walking martyr?", a: "Jabir ibn Abdullah", wrong: ["Abu Hurairah", "Aishah", "Ibn Abbas"], why: "Jabir ibn Abdullah narrated it." },
        { q: "Talhah had already died when he ﷺ called him a walking martyr.", tf: false, why: "He was walking on the earth, still alive." }
      ]
    },
    {
      slug: "fulfilled-vow",
      title: "One who fulfilled his vow",
      line: "He ﷺ pointed to Talhah: this is one who fulfilled his vow.",
      facts: ["A Bedouin asked about Al-Ahzab 33:23", "Talhah came in wearing green", "He ﷺ said: this one fulfilled his vow"],
      source: hadith("tirmidhi", "3742", "Talhah ibn Ubaydillah", "Hasan Sahih", "Talhah: the Companions told a Bedouin to ask him ﷺ who had fulfilled his vow, for they held him in too much awe to ask. He turned away three times. Then I came in at the door of the mosque wearing green, and he ﷺ said: where is the one who asked about who fulfilled his vow? This is one who fulfilled his vow.", "This is one who has fulfilled his vow"),
      difficulty: 3,
      questions: [
        { q: "Why did the Companions send a Bedouin to ask the question?", a: "They held him ﷺ in great awe", wrong: ["They did not speak Arabic", "They were not allowed in", "They had forgotten the ayah"], why: "They did not dare ask him, out of respect and awe." },
        { q: "What colour was Talhah wearing when he came into the mosque?", a: "Green", wrong: ["White", "Red", "Black"], why: "Talhah: I came in at the door of the mosque wearing green." },
        { q: "Pointing at Talhah, what did he ﷺ say to the Bedouin?", a: "This is one who fulfilled his vow", wrong: ["This is the best rider", "This is my cousin", "This is the richest man"], why: "This is one who has fulfilled his vow, he ﷺ said." },
        { q: "He ﷺ answered the Bedouin the first time he asked.", tf: false, why: "He turned away from him three times before answering." }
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
    },
    {
      slug: "two-men-of-bali",
      title: "The dream of two men",
      line: "Talhah dreamt the later of two men entered Paradise first.",
      facts: ["Two men of Bali became Muslim together", "One was martyred, one lived a year more", "He ﷺ said: did he not fast a Ramadan?"],
      source: hadith("ibnmajah", "3925", "Talhah ibn Ubaydillah", "Sahih", "Talhah: two men of Bali became Muslim together. The one who strove harder was martyred; the other lived a year more, then died. I saw in a dream that the later one entered Paradise first. He ﷺ said: did he not stay a year after him, fast Ramadan and pray so many prayers?", "I saw in a dream that I was at the gate of Paradise"),
      difficulty: 3,
      questions: [
        { q: "In Talhah's dream, who entered Paradise first?", a: "The one who died later", wrong: ["The martyr", "Both together", "Neither of them"], why: "The one who died last was let in before the martyr." },
        { q: "How much longer did the second man live after the martyr?", a: "A year", wrong: ["A week", "Ten years", "A month"], why: "The other one stayed for a year longer, then passed away." },
        { q: "What did he ﷺ say raised the second man?", a: "He fasted a Ramadan and prayed", wrong: ["He was richer", "He was older", "He was a poet"], why: "Did not Ramadan come and he fasted, and prayed so many prayers?" },
        { q: "Talhah saw himself at the gate of Paradise in the dream.", tf: true, why: "Talhah: I saw in a dream that I was at the gate of Paradise." }
      ]
    },
    {
      slug: "date-palms",
      title: "The date palms",
      line: "With Talhah, he ﷺ passed people pollinating date palms.",
      facts: ["Talhah was with him ﷺ", "He ﷺ said it was his own opinion", "What he says from Allah must be taken"],
      source: hadith("muslim", "2361", "Talhah ibn Ubaydillah", "Sahih", "Talhah: I passed with the Messenger of Allah ﷺ by people at the date palms who were pollinating them. He ﷺ said: I do not think it helps. They left it, and the yield fell. He ﷺ said: if it helps them, let them do it; it was only my own opinion. But when I tell you something from Allah, take it, for I never lie about Allah.", "when I say to you anything on behalf of Allah, then do accept it"),
      difficulty: 3,
      questions: [
        { q: "What were the people doing to the date palms?", a: "Pollinating them", wrong: ["Cutting them down", "Burning them", "Selling them"], why: "They were pollinating the trees to get more fruit." },
        { q: "What did he ﷺ say his first word on the palms was?", a: "Only his own opinion", wrong: ["A revelation", "An order from Jibril", "A rule of zakat"], why: "It was just a personal opinion of mine, he ﷺ said." },
        { q: "What must be taken from him ﷺ without doubt?", a: "What he says from Allah", wrong: ["Every guess about farming", "His view of the weather", "Nothing at all"], why: "When I tell you anything from Allah, then take it." },
        { q: "Talhah was with him ﷺ when he passed the date palms.", tf: true, why: "Talhah: I and the Messenger of Allah ﷺ passed by the people." }
      ]
    },
    {
      slug: "saddle-back",
      title: "Like the back of a saddle",
      line: "A sutrah like a saddle back is enough, he ﷺ said.",
      facts: ["His son Musa narrated it from him", "A sutrah as high as a saddle back", "Then no harm in who passes beyond it"],
      source: hadith("muslim", "499a", "Talhah ibn Ubaydillah", "Sahih", "Talhah: the Messenger of Allah ﷺ said: when one of you puts in front of him something like the back of a saddle, let him pray, and not mind who passes beyond it.", "he should pray without caring who passes on the other side of it"),
      difficulty: 3,
      questions: [
        { q: "How high did he ﷺ say a sutrah in front of you should be?", a: "Like the back of a saddle", wrong: ["As high as a wall", "As tall as a man", "As high as a palm tree"], why: "Something like the back of a saddle, he ﷺ said." },
        { q: "With a sutrah in place, what about those who pass beyond it?", a: "Do not mind them", wrong: ["Stop the prayer", "Start again", "Call them back"], why: "Let him pray, not caring who passes on the other side of it." },
        { q: "Who narrated the hadith of the saddle-back sutrah?", a: "Talhah ibn Ubaydillah", wrong: ["Abu Dharr", "Bilal", "Az-Zubayr"], why: "Musa ibn Talhah narrated it from his father." },
        { q: "A sutrah is placed in front of the one praying.", tf: true, why: "When one of you places in front of him something like a saddle back." }
      ]
    },
    {
      slug: "salah-on-him",
      title: "How to send salah on him",
      line: "Talhah's question taught us how to send salah on him ﷺ.",
      facts: ["They asked: how do we send salah on you?", "As on the family of Ibrahim", "You are Praised, Glorious"],
      source: hadith("nasai", "1290", "Talhah ibn Ubaydillah", "Sahih", "Talhah: we said: O Messenger of Allah, how should we send salah upon you? He ﷺ said: say: O Allah, send salah on Muhammad and the family of Muhammad as You sent salah on the family of Ibrahim, and bless Muhammad and the family of Muhammad as You blessed the family of Ibrahim among the worlds; You are Praised and Glorious.", "how should we send salah upon you"),
      difficulty: 2,
      questions: [
        { q: "What did Talhah and the others ask him ﷺ?", a: "How to send salah on him", wrong: ["How to pray Eid", "How to give zakat", "How to make wudu"], why: "We said: how should we send salah upon you?" },
        { q: "The salah on him ﷺ is likened to the salah on whose family?", a: "Ibrahim's", wrong: ["Musa's", "Nuh's", "Isa's"], why: "As You sent salah upon the family of Ibrahim." },
        { q: "How does the salah on him ﷺ end?", a: "You are Praised and Glorious", wrong: ["You are the Most Forgiving", "You are the King", "You are the All-Hearing"], why: "Innaka hamidun majid: You are Praised and Glorious." },
        { q: "The salah on him ﷺ asks blessings for his family too.", tf: true, why: "Send salah on Muhammad and on the family of Muhammad." }
      ]
    },
    {
      slug: "his-people",
      title: "Wealth that worried him",
      line: "Worried by his wealth, Talhah gave 400,000 to his people.",
      facts: ["Told by his wife Su'da bint Awf", "He said: wealth I have worried me", "He shared it among his people"],
      source: siyar(1, 32, "Talhah ibn Ubaydillah", "Su'da bint Awf: I came in on Talhah one day and found him heavy-hearted. He said: wealth I have has worried me. I said: give it to your people. He said: boy, call my people for me, and he shared it among them. I asked the keeper how much he gave. He said: four hundred thousand.", "يا غلام! ادع لي قومي، فقسمه فيهم"),
      difficulty: 2,
      questions: [
        { q: "Why was Talhah heavy-hearted that day?", a: "Wealth he had worried him", wrong: ["His family had upset him", "He was ill", "He had lost a battle"], why: "He said: wealth I have has worried me." },
        { q: "What did Su'da tell Talhah to do with the wealth?", a: "Give it to his people", wrong: ["Bury it", "Buy land", "Keep it for his sons"], why: "She said: give it to your people." },
        { q: "How much did Talhah give his people that day?", a: "Four hundred thousand", wrong: ["Four thousand", "Forty", "Four million"], source: siyar(1, 32, "Talhah ibn Ubaydillah", "Su'da bint Awf: I came in on Talhah one day and found him heavy-hearted. He said: wealth I have has worried me. I said: give it to your people. He said: boy, call my people for me, and he shared it among them. I asked the keeper how much he gave. He said: four hundred thousand.", "قال: أربع مائة ألف"), why: "The keeper said: four hundred thousand." },
        { q: "Talhah kept the wealth that worried him.", tf: false, why: "He called his people and shared it among them." }
      ]
    },
    {
      slug: "al-jabiyah",
      title: "With Umar at al-Jabiyah",
      line: "Umar put Talhah over the Muhajirun when he came to al-Jabiyah.",
      facts: ["Al-Jabiyah is in Sham", "Talhah travelled with Umar", "He was placed over the Muhajirun"],
      source: siyar(1, 25, "Talhah ibn Ubaydillah", "Adh-Dhahabi: he was one of the first to Islam, was harmed for Allah, then made hijrah. He happened to be away from Badr on a trade journey in Sham and was pained to miss it, so the Messenger of Allah ﷺ gave him his share and his reward. Ibn Asakir: he was with Umar when he came to al-Jabiyah, and Umar put him over the Muhajirun.", "كان مع عمر لما قدم الجابية، وجعله على المهاجرين"),
      difficulty: 3,
      questions: [
        { q: "Whom did Talhah travel with to al-Jabiyah?", a: "Umar", wrong: ["Abu Bakr", "Khalid", "Sa'd"], why: "He was with Umar when he came to al-Jabiyah." },
        { q: "Over whom did Umar put Talhah at al-Jabiyah?", a: "The Muhajirun", wrong: ["The Ansar", "The horses", "The treasury"], why: "Umar put him over the Muhajirun." },
        { q: "In which land is al-Jabiyah?", a: "Sham", wrong: ["Yemen", "Iraq", "Egypt"], why: "Al-Jabiyah was Umar's camp in Sham." },
        { q: "Umar trusted Talhah to lead the Muhajirun on his journey.", tf: true, why: "He put him over the Muhajirun at al-Jabiyah." }
      ]
    },
    {
      slug: "one-of-six",
      title: "One of the six",
      line: "Umar named Talhah among the six to choose the next caliph.",
      facts: ["Umar chose six of the Companions", "Talhah gave his right to Uthman", "Uthman became the caliph"],
      source: hadith("bukhari", "3700", "Amr ibn Maimun", "Sahih", "Umar named six to choose the caliph: Ali, Uthman, az-Zubayr, Talhah, Sa'd and Abdur-Rahman. After his burial, az-Zubayr gave his right to Ali, Talhah gave his right to Uthman and Sa'd gave his right to Abdur-Rahman.", "Reduce the candidates for rulership to three of you"),
      difficulty: 3,
      questions: [
        { q: "How many did Umar name to choose the next caliph?", a: "Six", wrong: ["Two", "Ten", "Forty"], why: "Umar named six, Talhah among them." },
        { q: "To whom did Talhah give his right in the shura?", a: "Uthman", wrong: ["Ali", "Sa'd", "Az-Zubayr"], why: "Talhah said: I give my right to Uthman." },
        { q: "Who became caliph after the six had chosen?", a: "Uthman", wrong: ["Talhah", "Sa'd", "Az-Zubayr"], why: "Uthman was chosen as caliph." },
        { q: "Talhah was one of the six of the shura.", tf: true, why: "Umar named Talhah among the six." }
      ]
    },
    {
      slug: "his-students",
      title: "Those who learned from him",
      line: "His sons Yahya, Musa and Isa narrated from Talhah.",
      facts: ["His sons Yahya, Musa and Isa", "As-Sa'ib ibn Yazid and Malik ibn Aws", "Qays ibn Abi Hazim and al-Ahnaf"],
      source: siyar(1, 24, "Talhah ibn Ubaydillah", "One of the ten promised Paradise. He has thirty-eight hadith in the Musnad of Baqi ibn Makhlad: two agreed upon, two in Bukhari alone and three in Muslim alone. His sons Yahya, Musa and Isa, as-Sa'ib ibn Yazid, Malik ibn Aws, Abu Uthman an-Nahdi, Qays ibn Abi Hazim and al-Ahnaf ibn Qays narrated from him.", "حدث عنه: بنوه؛ يحيى، وموسى، وعيسى"),
      difficulty: 3,
      questions: [
        { q: "Which of these sons narrated from Talhah?", a: "Musa", wrong: ["Ibrahim", "Amir", "Mus'ab"], why: "His sons Yahya, Musa and Isa narrated from him." },
        { q: "Which Tabi'i who saw Talhah's hand also narrated from him?", a: "Qays ibn Abi Hazim", wrong: ["Amr ibn Maimun", "Ibrahim an-Nakha'i", "Sa'id ibn Jubayr"], why: "Qays ibn Abi Hazim is among those who narrated from him." },
        { q: "Which leader of Banu Tamim narrated from Talhah?", a: "Al-Ahnaf ibn Qays", wrong: ["Qays ibn Asim", "Al-Aqra ibn Habis", "Az-Zibriqan"], why: "Al-Ahnaf ibn Qays at-Tamimi narrated from him." },
        { q: "Three of Talhah's sons passed on his hadith.", tf: true, why: "His sons Yahya, Musa and Isa narrated from him." }
      ]
    },
    {
      slug: "his-hadith",
      title: "His hadith",
      line: "Talhah has thirty-eight hadith in the Musnad of Baqi.",
      facts: ["Thirty-eight in Baqi's Musnad", "Two agreed upon", "Two in Bukhari alone, three in Muslim alone"],
      source: siyar(1, 24, "Talhah ibn Ubaydillah", "One of the ten promised Paradise. He has thirty-eight hadith in the Musnad of Baqi ibn Makhlad: two agreed upon, two in Bukhari alone and three in Muslim alone. His sons Yahya, Musa and Isa, as-Sa'ib ibn Yazid, Malik ibn Aws, Abu Uthman an-Nahdi, Qays ibn Abi Hazim and al-Ahnaf ibn Qays narrated from him.", "له حديثان متفق عليهما، وانفرد له البخاري بحديثين، ومسلم بثلاثة أحاديث"),
      difficulty: 4,
      questions: [
        { q: "How many of Talhah's hadith are in Baqi's Musnad?", a: "Thirty-eight", wrong: ["Two hundred", "Eight", "Five hundred"], source: siyar(1, 24, "Talhah ibn Ubaydillah", "One of the ten promised Paradise. He has thirty-eight hadith in the Musnad of Baqi ibn Makhlad: two agreed upon, two in Bukhari alone and three in Muslim alone. His sons Yahya, Musa and Isa, as-Sa'ib ibn Yazid, Malik ibn Aws, Abu Uthman an-Nahdi, Qays ibn Abi Hazim and al-Ahnaf ibn Qays narrated from him.", "بالمكرر: ثمانية وثلاثون حديثا"), why: "His hadith in the Musnad of Baqi ibn Makhlad: thirty-eight." },
        { q: "How many of Talhah's hadith are agreed upon by both Sahihs?", a: "Two", wrong: ["Ten", "Fifteen", "Twenty"], why: "He has two agreed upon." },
        { q: "How many of Talhah's hadith are in Muslim alone?", a: "Three", wrong: ["Thirty", "Eighteen", "Nine"], why: "Muslim alone has three of his hadith." },
        { q: "Bukhari alone has two hadith of Talhah.", tf: true, why: "Bukhari has two of his hadith alone." }
      ]
    },
    {
      slug: "as-sajjad",
      title: "His son as-Sajjad",
      line: "Talhah's best son was Muhammad as-Sajjad, a young worshipper.",
      facts: ["Talhah had noble children", "Muhammad was called as-Sajjad", "He was born in the Prophet's ﷺ lifetime"],
      source: siyar(1, 40, "Talhah ibn Ubaydillah", "Talhah was martyred in the year 36, aged sixty-two or about that, and his grave is outside Basra. Talhah had noble children, the best of them Muhammad as-Sajjad: a good young man, a worshipper, devoted to Allah, born in the lifetime of the Prophet ﷺ.", "ولطلحة أولاد نجباء، أفضلهم: محمد السجاد"),
      difficulty: 3,
      questions: [
        { q: "Who was the best of Talhah's children, says adh-Dhahabi?", a: "Muhammad as-Sajjad", wrong: ["Musa", "Yahya", "Isa"], why: "The best of them was Muhammad as-Sajjad." },
        { q: "What kind of young man was Muhammad as-Sajjad?", a: "A good worshipper of Allah", wrong: ["A famous poet", "A rich trader", "A ship captain"], source: siyar(1, 40, "Talhah ibn Ubaydillah", "Talhah was martyred in the year 36, aged sixty-two or about that, and his grave is outside Basra. Talhah had noble children, the best of them Muhammad as-Sajjad: a good young man, a worshipper, devoted to Allah, born in the lifetime of the Prophet ﷺ.", "كان شابا، خيرا، عابدا، قانتا لله"), why: "He was a good young man, a worshipper, devoted to Allah." },
        { q: "When was Muhammad as-Sajjad born?", a: "In the Prophet's ﷺ lifetime", wrong: ["After Umar's death", "Before the hijrah of Abyssinia", "In the year 60"], why: "He was born in the lifetime of the Prophet ﷺ." },
        { q: "As-Sajjad means the one who prostrates much.", tf: true, why: "He was called as-Sajjad for his worship." }
      ]
    },
    {
      slug: "his-death",
      title: "Martyred in the year 36",
      line: "Talhah was martyred in the year 36, about sixty-two years old.",
      facts: ["He was about sixty-two", "His grave is outside Basra", "He ﷺ had called him a martyr"],
      source: siyar(1, 40, "Talhah ibn Ubaydillah", "Talhah was martyred in the year 36, aged sixty-two or about that, and his grave is outside Basra. Talhah had noble children, the best of them Muhammad as-Sajjad: a good young man, a worshipper, devoted to Allah, born in the lifetime of the Prophet ﷺ.", "وهو ابن ثنتين وستين سنة، أو نحوها"),
      difficulty: 3,
      questions: [
        { q: "In which year was Talhah martyred?", a: "The year 36", wrong: ["The year 10", "The year 60", "The year 90"], source: siyar(1, 40, "Talhah ibn Ubaydillah", "Talhah was martyred in the year 36, aged sixty-two or about that, and his grave is outside Basra. Talhah had noble children, the best of them Muhammad as-Sajjad: a good young man, a worshipper, devoted to Allah, born in the lifetime of the Prophet ﷺ.", "وكان قتله في سنة ست وثلاثين"), why: "Adh-Dhahabi: he was killed in the year 36." },
        { q: "About how old was Talhah when he died?", a: "About sixty-two", wrong: ["About thirty", "About ninety", "About a hundred"], why: "He was sixty-two years old, or about that." },
        { q: "Where is Talhah's grave?", a: "Outside Basra", wrong: ["In al-Baqi", "In Makkah", "In Damascus"], source: siyar(1, 40, "Talhah ibn Ubaydillah", "Talhah was martyred in the year 36, aged sixty-two or about that, and his grave is outside Basra. Talhah had noble children, the best of them Muhammad as-Sajjad: a good young man, a worshipper, devoted to Allah, born in the lifetime of the Prophet ﷺ.", "وقبره بظاهر البصرة"), why: "His grave is on the outskirts of Basra." },
        { q: "He ﷺ had foretold that Talhah would be a martyr.", tf: true, why: "He ﷺ called him a martyr walking upon the earth." }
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
      slug: "his-name",
      title: "Abu Abdullah, son of Safiyyah",
      line: "Az-Zubayr was the son of the Prophet's ﷺ aunt Safiyyah.",
      facts: ["His kunya was Abu Abdullah", "His clan was Banu Asad of Quraysh", "One of the ten promised Paradise"],
      source: siyar(1, 41, "Az-Zubayr ibn al-Awwam", "Adh-Dhahabi begins the life of Az-Zubayr ibn al-Awwam ibn Khuwaylid ibn Asad of Quraysh: the hawari of the Messenger of Allah ﷺ and the son of his aunt Safiyyah bint Abd al-Muttalib, one of the ten promised Paradise, one of the six of the shura, and the first to draw a sword for Allah. Abu Abdullah became Muslim young, aged sixteen. Urwah: he became Muslim at eight. A whisper of Shaytan spread that the Messenger of Allah ﷺ had been seized, and Az-Zubayr, a boy of twelve, came out with a sword in his hand.", "وابن عمته صفية بنت عبد المطلب"),
      difficulty: 1,
      questions: [
        { q: "Who was Az-Zubayr's mother?", a: "Safiyyah bint Abd al-Muttalib", wrong: ["Asma bint Abi Bakr", "Fatimah bint Asad", "Umm Ayman"], why: "Adh-Dhahabi: the son of his ﷺ aunt, Safiyyah bint Abd al-Muttalib." },
        { q: "What was Az-Zubayr's kunya?", a: "Abu Abdullah", wrong: ["Abu Muhammad", "Abu Ishaq", "Abu Hafs"], source: siyar(1, 41, "Az-Zubayr ibn al-Awwam", "Adh-Dhahabi begins the life of Az-Zubayr ibn al-Awwam ibn Khuwaylid ibn Asad of Quraysh: the hawari of the Messenger of Allah ﷺ and the son of his aunt Safiyyah bint Abd al-Muttalib, one of the ten promised Paradise, one of the six of the shura, and the first to draw a sword for Allah. Abu Abdullah became Muslim young, aged sixteen. Urwah: he became Muslim at eight. A whisper of Shaytan spread that the Messenger of Allah ﷺ had been seized, and Az-Zubayr, a boy of twelve, came out with a sword in his hand.", "أبو عبد الله -رضي الله عنه-"), why: "Adh-Dhahabi calls him Abu Abdullah." },
        { q: "How was Az-Zubayr related to the Prophet ﷺ?", a: "He was the son of his aunt", wrong: ["He was his uncle", "He was his foster brother", "He was his grandson"], why: "His mother Safiyyah was the Prophet's ﷺ aunt." },
        { q: "Az-Zubayr was one of the six of the shura.", tf: true, source: siyar(1, 41, "Az-Zubayr ibn al-Awwam", "Adh-Dhahabi begins the life of Az-Zubayr ibn al-Awwam ibn Khuwaylid ibn Asad of Quraysh: the hawari of the Messenger of Allah ﷺ and the son of his aunt Safiyyah bint Abd al-Muttalib, one of the ten promised Paradise, one of the six of the shura, and the first to draw a sword for Allah. Abu Abdullah became Muslim young, aged sixteen. Urwah: he became Muslim at eight. A whisper of Shaytan spread that the Messenger of Allah ﷺ had been seized, and Az-Zubayr, a boy of twelve, came out with a sword in his hand.", "وأحد (1) الستة أهل الشورى"), why: "Adh-Dhahabi: one of the six people of the shura." }
      ]
    },
    {
      slug: "a-young-muslim",
      title: "Muslim as a boy",
      line: "Az-Zubayr was sixteen, or even eight, when he became Muslim.",
      facts: ["Adh-Dhahabi: he was sixteen", "Urwah said he was eight", "Ali, Talhah and Sa'd were his age"],
      source: siyar(1, 41, "Az-Zubayr ibn al-Awwam", "Adh-Dhahabi begins the life of Az-Zubayr ibn al-Awwam ibn Khuwaylid ibn Asad of Quraysh: the hawari of the Messenger of Allah ﷺ and the son of his aunt Safiyyah bint Abd al-Muttalib, one of the ten promised Paradise, one of the six of the shura, and the first to draw a sword for Allah. Abu Abdullah became Muslim young, aged sixteen. Urwah: he became Muslim at eight. A whisper of Shaytan spread that the Messenger of Allah ﷺ had been seized, and Az-Zubayr, a boy of twelve, came out with a sword in his hand.", "أسلم وهو حدث، له ست (2) عشرة سنة"),
      difficulty: 1,
      questions: [
        { q: "How old was Az-Zubayr when he became Muslim, says adh-Dhahabi?", a: "Sixteen", wrong: ["Thirty", "Forty", "Twenty-five"], why: "He became Muslim young, aged sixteen." },
        { q: "What age does Urwah give for Az-Zubayr's Islam?", a: "Eight", wrong: ["Twenty", "Thirty", "Fifty"], source: siyar(1, 41, "Az-Zubayr ibn al-Awwam", "Adh-Dhahabi begins the life of Az-Zubayr ibn al-Awwam ibn Khuwaylid ibn Asad of Quraysh: the hawari of the Messenger of Allah ﷺ and the son of his aunt Safiyyah bint Abd al-Muttalib, one of the ten promised Paradise, one of the six of the shura, and the first to draw a sword for Allah. Abu Abdullah became Muslim young, aged sixteen. Urwah: he became Muslim at eight. A whisper of Shaytan spread that the Messenger of Allah ﷺ had been seized, and Az-Zubayr, a boy of twelve, came out with a sword in his hand.", "أسلم الزبير ابن ثمان سنين"), why: "Urwah: Az-Zubayr became Muslim at eight." },
        { q: "Who were born in the same year as Az-Zubayr, says Musa ibn Talhah?", a: "Ali, Talhah and Sa'd", wrong: ["Abu Bakr, Umar and Uthman", "Bilal, Ammar and Suhayb", "Hamzah, Abbas and Ja'far"], source: siyar(1, 44, "Az-Zubayr ibn al-Awwam", "Amir ibn Abdullah from his father: I said to my father: why do you not narrate from the Messenger of Allah ﷺ as Ibn Mas'ud does? He said: I never left him since I became Muslim, but I heard him say: whoever lies about me on purpose, let him take his seat in the Fire. Bukhari, Abu Dawud, an-Nasa'i and Ibn Majah recorded it. Musa ibn Talhah: Ali, az-Zubayr, Talhah and Sa'd were born in the same year. Al-Mada'ini: Talhah, az-Zubayr and Ali were of one age. Urwah: az-Zubayr made hijrah at eighteen. His uncle would hang him up and smoke him, and he would say: I will never go back to disbelief.", "كان علي، والزبير، وطلحة، وسعد، عذار عام واحد"), why: "Ali, az-Zubayr, Talhah and Sa'd were born in one year." },
        { q: "At whose hands did Az-Zubayr become Muslim, says Ibn Ishaq?", a: "Abu Bakr", wrong: ["Umar", "Abbas", "Hamzah"], source: siyar(1, 45, "Az-Zubayr ibn al-Awwam", "Urwah: Az-Zubayr came with his sword, and the Prophet ﷺ said: what is wrong? He said: I was told you had been seized. He ﷺ said: and what would you have done? He said: I would have struck with it whoever seized you. So he ﷺ made dua for him and for his sword. Hisham from Urwah: az-Zubayr was tall; his feet drew lines on the ground when he rode. Ibn Ishaq: az-Zubayr, Uthman, Talhah, Abdur-Rahman and Sa'd became Muslim at the hands of Abu Bakr.", "على يد أبي بكر: الزبير"), why: "Ibn Ishaq: az-Zubayr, Uthman, Talhah, Abdur-Rahman and Sa'd, at the hands of Abu Bakr." }
      ]
    },
    {
      slug: "never-back",
      title: "Never back to disbelief",
      line: "His uncle smoked him, but he said: I will never go back.",
      facts: ["His uncle tried to turn him from Islam", "He hung him up and smoked him", "Az-Zubayr held firm to Islam"],
      source: siyar(1, 44, "Az-Zubayr ibn al-Awwam", "Amir ibn Abdullah from his father: I said to my father: why do you not narrate from the Messenger of Allah ﷺ as Ibn Mas'ud does? He said: I never left him since I became Muslim, but I heard him say: whoever lies about me on purpose, let him take his seat in the Fire. Bukhari, Abu Dawud, an-Nasa'i and Ibn Majah recorded it. Musa ibn Talhah: Ali, az-Zubayr, Talhah and Sa'd were born in the same year. Al-Mada'ini: Talhah, az-Zubayr and Ali were of one age. Urwah: az-Zubayr made hijrah at eighteen. His uncle would hang him up and smoke him, and he would say: I will never go back to disbelief.", "لا أرجع إلى الكفر أبدا"),
      difficulty: 2,
      questions: [
        { q: "Who tried to turn Az-Zubayr away from Islam with smoke?", a: "His uncle", wrong: ["His mother", "His son", "His wife"], source: siyar(1, 44, "Az-Zubayr ibn al-Awwam", "Amir ibn Abdullah from his father: I said to my father: why do you not narrate from the Messenger of Allah ﷺ as Ibn Mas'ud does? He said: I never left him since I became Muslim, but I heard him say: whoever lies about me on purpose, let him take his seat in the Fire. Bukhari, Abu Dawud, an-Nasa'i and Ibn Majah recorded it. Musa ibn Talhah: Ali, az-Zubayr, Talhah and Sa'd were born in the same year. Al-Mada'ini: Talhah, az-Zubayr and Ali were of one age. Urwah: az-Zubayr made hijrah at eighteen. His uncle would hang him up and smoke him, and he would say: I will never go back to disbelief.", "وكان عمه يعلقه، ويدخن عليه"), why: "His uncle would hang him up and smoke him." },
        { q: "What did Az-Zubayr say under the smoke?", a: "I will never go back to disbelief", wrong: ["Let me go and I will leave Islam", "I will think about it", "Ask my mother first"], why: "He would say: I will never go back to disbelief." },
        { q: "How old was Az-Zubayr at his hijrah, says Urwah?", a: "Eighteen", wrong: ["Forty", "Ten", "Thirty"], source: siyar(1, 44, "Az-Zubayr ibn al-Awwam", "Amir ibn Abdullah from his father: I said to my father: why do you not narrate from the Messenger of Allah ﷺ as Ibn Mas'ud does? He said: I never left him since I became Muslim, but I heard him say: whoever lies about me on purpose, let him take his seat in the Fire. Bukhari, Abu Dawud, an-Nasa'i and Ibn Majah recorded it. Musa ibn Talhah: Ali, az-Zubayr, Talhah and Sa'd were born in the same year. Al-Mada'ini: Talhah, az-Zubayr and Ali were of one age. Urwah: az-Zubayr made hijrah at eighteen. His uncle would hang him up and smoke him, and he would say: I will never go back to disbelief.", "هاجر الزبير، وهو ابن ثمان عشرة سنة"), why: "Az-Zubayr made hijrah at eighteen." },
        { q: "Az-Zubayr gave up Islam when his uncle smoked him.", tf: false, why: "He said: I will never go back to disbelief." }
      ]
    },
    {
      slug: "first-sword",
      title: "The first sword for Allah",
      line: "At twelve, he ran out with his sword to defend him ﷺ.",
      facts: ["A false rumour said he ﷺ had been seized", "Az-Zubayr came with his sword in his hand", "He ﷺ made dua for him and his sword"],
      source: siyar(1, 45, "Az-Zubayr ibn al-Awwam", "Urwah: Az-Zubayr came with his sword, and the Prophet ﷺ said: what is wrong? He said: I was told you had been seized. He ﷺ said: and what would you have done? He said: I would have struck with it whoever seized you. So he ﷺ made dua for him and for his sword. Hisham from Urwah: az-Zubayr was tall; his feet drew lines on the ground when he rode. Ibn Ishaq: az-Zubayr, Uthman, Talhah, Abdur-Rahman and Sa'd became Muslim at the hands of Abu Bakr.", "فدعا له ولسيفه"),
      difficulty: 2,
      questions: [
        { q: "What first does adh-Dhahabi give Az-Zubayr?", a: "First to draw a sword for Allah", wrong: ["First to give the adhan", "First to recite aloud in Makkah", "First to make hijrah"], source: siyar(1, 41, "Az-Zubayr ibn al-Awwam", "Adh-Dhahabi begins the life of Az-Zubayr ibn al-Awwam ibn Khuwaylid ibn Asad of Quraysh: the hawari of the Messenger of Allah ﷺ and the son of his aunt Safiyyah bint Abd al-Muttalib, one of the ten promised Paradise, one of the six of the shura, and the first to draw a sword for Allah. Abu Abdullah became Muslim young, aged sixteen. Urwah: he became Muslim at eight. A whisper of Shaytan spread that the Messenger of Allah ﷺ had been seized, and Az-Zubayr, a boy of twelve, came out with a sword in his hand.", "وأول من سل سيفه في سبيل الله"), why: "Adh-Dhahabi: the first to draw his sword in the path of Allah." },
        { q: "What rumour made the boy Az-Zubayr run out with his sword?", a: "That he ﷺ had been seized", wrong: ["That Makkah was on fire", "That his uncle was ill", "That a caravan had come"], why: "A whisper of Shaytan spread that he ﷺ had been seized." },
        { q: "What did Az-Zubayr say he came to do?", a: "Strike whoever seized him ﷺ", wrong: ["Run away from Makkah", "Call his uncle", "Hide in the Ka'bah"], why: "I would have struck with it whoever seized you." },
        { q: "How did the Prophet ﷺ answer the boy?", a: "He made dua for him and his sword", wrong: ["He took his sword away", "He sent him home angry", "He gave him a horse"], why: "So he ﷺ made dua for him and for his sword." }
      ]
    },
    {
      slug: "tall-rider",
      title: "Feet on the ground",
      line: "Az-Zubayr was so tall his feet drew lines on the ground riding.",
      facts: ["He was a tall man", "His beard was light", "His feet touched the ground when he rode"],
      source: siyar(1, 42, "Az-Zubayr ibn al-Awwam", "Az-Zubayr came with his sword to the Prophet ﷺ, who said: what is wrong, Zubayr? He said: I came to strike with my sword whoever seized you. Az-Zubayr was a tall man; when he rode, his feet drew lines on the ground, and his beard was light. He narrated few hadith. His sons Abdullah, Mus'ab, Urwah and Ja'far, Malik ibn Aws, al-Ahnaf ibn Qays and others narrated from him. Bukhari and Muslim agreed on two of his hadith, Bukhari has four alone and Muslim one.", "إذا ركب خطت رجلاه الأرض"),
      difficulty: 1,
      questions: [
        { q: "What happened to Az-Zubayr's feet when he rode?", a: "They drew lines on the ground", wrong: ["They hung far above the ground", "They were tied to the saddle", "They were wrapped in silk"], why: "When he rode, his feet drew lines on the ground." },
        { q: "How was Az-Zubayr's beard described?", a: "Light", wrong: ["Very thick", "Long to his chest", "Dyed red"], source: siyar(1, 42, "Az-Zubayr ibn al-Awwam", "Az-Zubayr came with his sword to the Prophet ﷺ, who said: what is wrong, Zubayr? He said: I came to strike with my sword whoever seized you. Az-Zubayr was a tall man; when he rode, his feet drew lines on the ground, and his beard was light. He narrated few hadith. His sons Abdullah, Mus'ab, Urwah and Ja'far, Malik ibn Aws, al-Ahnaf ibn Qays and others narrated from him. Bukhari and Muslim agreed on two of his hadith, Bukhari has four alone and Muslim one.", "وكان خفيف اللحية والعارضين"), why: "His beard was light, on the chin and cheeks." },
        { q: "Az-Zubayr was a short man.", tf: false, why: "He was a tall man; his feet touched the ground when he rode." }
      ]
    },
    {
      slug: "abyssinia",
      title: "To Abyssinia",
      line: "Az-Zubayr made the hijrah to Abyssinia, but did not stay long.",
      facts: ["Musa ibn Uqbah and Ibn Ishaq report it", "He did not stay there long", "Later he made hijrah to Madinah"],
      source: siyar(1, 47, "Az-Zubayr ibn al-Awwam", "Az-Zubayr was among those who made hijrah to Abyssinia, as Musa ibn Uqbah and Ibn Ishaq reported, and he did not stay there long. Aishah to Urwah: your fathers, az-Zubayr and Abu Bakr, were of those who answered Allah and the Messenger after being wounded. After Uhud the Prophet ﷺ feared the idolaters would return, and Abu Bakr and az-Zubayr went out among seventy on their tracks.", "وهو ممن هاجر إلى الحبشة"),
      difficulty: 1,
      questions: [
        { q: "Where did Az-Zubayr make his first hijrah?", a: "Abyssinia", wrong: ["Yemen", "Ta'if", "Sham"], why: "He was among those who made hijrah to Abyssinia." },
        { q: "How long did Az-Zubayr stay in Abyssinia?", a: "Not long", wrong: ["Twenty years", "All his life", "Until Khaybar"], source: siyar(1, 47, "Az-Zubayr ibn al-Awwam", "Az-Zubayr was among those who made hijrah to Abyssinia, as Musa ibn Uqbah and Ibn Ishaq reported, and he did not stay there long. Aishah to Urwah: your fathers, az-Zubayr and Abu Bakr, were of those who answered Allah and the Messenger after being wounded. After Uhud the Prophet ﷺ feared the idolaters would return, and Abu Bakr and az-Zubayr went out among seventy on their tracks.", "ولم يطول الإقامة بها"), why: "He did not stay there long." },
        { q: "Az-Zubayr was one of those who went to Abyssinia.", tf: true, why: "Musa ibn Uqbah and Ibn Ishaq both report it." }
      ]
    },
    {
      slug: "with-asma",
      title: "A camel and a horse",
      line: "When he married Asma, he had only a camel and a horse.",
      facts: ["Asma was Abu Bakr's daughter", "She fed his horse and carried date stones", "He had a strong sense of protective honour"],
      source: hadith("bukhari", "5224", "Asma bint Abi Bakr", "Sahih", "Asma: when Az-Zubayr married me, he had no property, no slave and nothing else except a camel that drew water and his horse. I fed his horse, drew water and carried date stones on my head from the land the Messenger of Allah ﷺ had given Az-Zubayr, until Abu Bakr sent me a servant to look after the horse.", "he had no real property or any slave or anything else except a camel"),
      difficulty: 2,
      questions: [
        { q: "What did Az-Zubayr own when he married Asma?", a: "A camel and his horse", wrong: ["Many houses", "A garden of palms", "A herd of sheep"], why: "Asma: he had nothing except a camel that drew water and his horse." },
        { q: "Whose daughter was Asma, Az-Zubayr's wife?", a: "Abu Bakr", wrong: ["Umar", "Uthman", "Abbas"], why: "Asma bint Abi Bakr told it herself." },
        { q: "Who gave Az-Zubayr the land where Asma gathered date stones?", a: "The Messenger of Allah ﷺ", wrong: ["Abu Sufyan", "The king of Abyssinia", "Her father"], why: "It was land the Messenger of Allah ﷺ had given him." },
        { q: "Who sent Asma a servant to look after the horse?", a: "Abu Bakr", wrong: ["Az-Zubayr", "Umar", "Aishah"], why: "Until Abu Bakr sent me a servant, Asma said." }
      ]
    },
    {
      slug: "the-spear",
      title: "The spear from Badr",
      line: "The Prophet ﷺ asked Az-Zubayr for his spear from Badr.",
      facts: ["He gave it, then took it back after he ﷺ died", "Abu Bakr, Umar and Uthman each asked for it", "Told by his son Urwah"],
      source: hadith("bukhari", "3998", "Urwah", "Sahih", "Urwah: the Messenger of Allah ﷺ asked Az-Zubayr for the spear he used at Badr, and he gave it to him. When he ﷺ died, Az-Zubayr took it back. Then Abu Bakr asked for it and he gave it, then Umar, then Uthman.", "asked Az-Zubair for the spear and he gave it to him"),
      difficulty: 3,
      questions: [
        { q: "Who first asked Az-Zubayr for his spear from Badr?", a: "The Messenger of Allah ﷺ", wrong: ["Abu Sufyan", "Khalid", "Hamzah"], why: "The Messenger of Allah ﷺ asked him for it and he gave it." },
        { q: "After Abu Bakr, who asked Az-Zubayr for the spear?", a: "Umar", wrong: ["Ali", "Mu'awiyah", "Talhah"], why: "Then Umar asked for it and he gave it to him." },
        { q: "Which caliph asked for the spear after Umar?", a: "Uthman", wrong: ["Abu Bakr", "Ali", "Mu'awiyah"], why: "Then Uthman asked him for it and he gave it." },
        { q: "Az-Zubayr fought at the Battle of Badr.", tf: true, why: "He took the spear on the day of Badr." }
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
    },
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
      slug: "hawari-means",
      title: "What hawari means",
      line: "A hawari is a helper, pure and close, said the scholars.",
      facts: ["Adh-Dhahabi: the helper", "Mus'ab: the purest of everything", "Al-Kalbi: the close friend"],
      source: siyar(1, 49, "Az-Zubayr ibn al-Awwam", "Adh-Dhahabi on the word hawari: it means the helper. Mus'ab az-Zubayri: the hawari is the purest of everything. Al-Kalbi: the hawari is the close friend.", "والحواري: الناصر"),
      difficulty: 2,
      questions: [
        { q: "What does hawari mean, says adh-Dhahabi?", a: "The helper", wrong: ["The scribe", "The judge", "The trader"], why: "Adh-Dhahabi: the hawari is the helper." },
        { q: "Al-Kalbi said the hawari is what?", a: "The close friend", wrong: ["The enemy", "The servant", "The stranger"], source: siyar(1, 49, "Az-Zubayr ibn al-Awwam", "Adh-Dhahabi on the word hawari: it means the helper. Mus'ab az-Zubayri: the hawari is the purest of everything. Al-Kalbi: the hawari is the close friend.", "وقال الكلبي: الحواري: الخليل"), why: "Al-Kalbi: the hawari is the close friend." },
        { q: "Jabir: he ﷺ called Az-Zubayr the son of his aunt and his what?", a: "His hawari from his Ummah", wrong: ["His imam after him", "His scribe of the Quran", "His caller to prayer"], source: siyar(1, 48, "Az-Zubayr ibn al-Awwam", "Jabir: the Messenger of Allah ﷺ said: az-Zubayr is the son of my aunt, and my hawari from my Ummah. Az-Zubayr: the Messenger of Allah ﷺ took my hand and said: every prophet has a hawari, and my hawari is az-Zubayr, and the son of my aunt.", "الزبير ابن عمتي، وحواري من أمتي"), why: "Az-Zubayr is the son of my aunt, and my hawari from my Ummah." },
        { q: "The Prophet ﷺ took Az-Zubayr's hand when he called him his hawari.", tf: true, source: siyar(1, 48, "Az-Zubayr ibn al-Awwam", "Jabir: the Messenger of Allah ﷺ said: az-Zubayr is the son of my aunt, and my hawari from my Ummah. Az-Zubayr: the Messenger of Allah ﷺ took my hand and said: every prophet has a hawari, and my hawari is az-Zubayr, and the son of my aunt.", "أخذ رسول الله -صلى الله عليه وسلم- بيدي"), why: "Az-Zubayr: he ﷺ took my hand and said it." }
      ]
    },
    {
      slug: "the-water",
      title: "Water, then your neighbour",
      line: "He ﷺ judged between Az-Zubayr and an Ansari over the water.",
      facts: ["They disagreed over watering date palms", "He ﷺ told Az-Zubayr to water, then let it pass", "Az-Zubayr linked it to an ayah of an-Nisa"],
      source: hadith("bukhari", "2359", "Abdullah bin Az-Zubair", "Sahih", "An Ansari man disputed with Az-Zubayr over the water channels of al-Harrah used for the palms. The Prophet ﷺ said: O Zubayr, water your land, then let the water pass to your neighbour. Az-Zubayr said: I think this ayah came down about it: but no, by your Lord, they will not believe until they make you judge in what they dispute.", "and then let the water pass to your neighbor"),
      difficulty: 3,
      questions: [
        { q: "What were Az-Zubayr and the Ansari disputing over?", a: "Water for their date palms", wrong: ["A horse", "A house in Makkah", "A share of spoils"], why: "They disputed over the water channels used for the palms." },
        { q: "What did he ﷺ first tell Az-Zubayr to do?", a: "Water his land, then let it pass on", wrong: ["Give all the water away", "Close the channel", "Sell the land"], why: "O Zubayr, water, then let the water pass to your neighbour." },
        { q: "Which surah has the ayah Az-Zubayr linked to this case?", a: "An-Nisa", wrong: ["Al-Baqarah", "Al-Anfal", "At-Tawbah"], why: "But no, by your Lord, they will not believe: an-Nisa 4:65." },
        { q: "The ayah says true faith means taking the Prophet ﷺ as judge.", tf: true, why: "They will not believe until they make you judge in their disputes." }
      ]
    },
    {
      slug: "rawdat-khakh",
      title: "The ride to Rawdat Khakh",
      line: "He ﷺ sent Ali, Az-Zubayr and al-Miqdad to stop a letter.",
      facts: ["A woman carried a letter to Makkah", "They rode at full speed to Rawdat Khakh", "They brought the letter back to him ﷺ"],
      source: hadith("bukhari", "3007", "Ali ibn Abi Talib", "Sahih", "Ali: the Messenger of Allah ﷺ sent me, Az-Zubayr and al-Miqdad and said: go until you reach Rawdat Khakh; there is a woman with a letter, take it from her. Our horses ran at full pace until we found her, and we brought the letter to the Messenger of Allah ﷺ.", "Proceed till you reach Rawdat Khakh. There you will find a lady with a letter"),
      difficulty: 3,
      questions: [
        { q: "Whom did he ﷺ send with Ali and Az-Zubayr to Rawdat Khakh?", a: "Al-Miqdad", wrong: ["Abu Bakr", "Bilal", "Salman"], why: "Ali: he ﷺ sent me, Az-Zubayr and al-Miqdad." },
        { q: "What were they sent to take?", a: "A letter carried by a woman", wrong: ["A stolen camel", "A bag of gold", "A sword"], why: "There is a woman with a letter; take it from her." },
        { q: "Where did they find the woman?", a: "Rawdat Khakh", wrong: ["Badr", "Uhud", "Quba"], why: "Go until you reach Rawdat Khakh." },
        { q: "They brought the letter back to the Messenger of Allah ﷺ.", tf: true, why: "We brought the letter to the Messenger of Allah ﷺ, Ali said." }
      ]
    },
    {
      slug: "the-flag",
      title: "His flag at al-Hajun",
      line: "When Makkah was opened, Az-Zubayr carried the Prophet's ﷺ flag.",
      facts: ["He rode in the Prophet's ﷺ own group", "The flag was planted at al-Hajun", "Al-Abbas asked him about the spot"],
      source: hadith("bukhari", "4280", "Urwah", "Sahih", "In the year of the conquest, the Prophet's ﷺ flag was carried by Az-Zubayr ibn al-Awwam, and he ﷺ ordered that his flag be fixed at al-Hajun. Al-Abbas asked Az-Zubayr: O Abu Abdullah, did he ﷺ order you to fix the flag here?", "was carried by Az-Zubair bin Al Awwam"),
      difficulty: 2,
      questions: [
        { q: "Who carried the Prophet's ﷺ flag when Makkah was opened?", a: "Az-Zubayr", wrong: ["Sa'd ibn Ubadah", "Khalid", "Abu Sufyan"], why: "The flag of the Prophet ﷺ was carried by Az-Zubayr ibn al-Awwam." },
        { q: "Where was his ﷺ flag fixed?", a: "Al-Hajun", wrong: ["Mount Uhud", "Quba", "Mina"], why: "He ﷺ ordered that his flag be fixed at al-Hajun." },
        { q: "Who asked Az-Zubayr if he ﷺ chose that spot for the flag?", a: "Al-Abbas", wrong: ["Abu Bakr", "Bilal", "Ali"], why: "Al-Abbas: O Abu Abdullah, did he ﷺ order you to fix the flag at this spot?" }
      ]
    },
    {
      slug: "silk-shirt",
      title: "Leave for silk",
      line: "He ﷺ let Az-Zubayr wear silk because of an itching skin.",
      facts: ["Abdur-Rahman ibn Awf was allowed too", "It was for a skin disease that itched", "Silk is otherwise forbidden for men"],
      source: hadith("bukhari", "2919", "Anas", "Sahih", "Anas: the Prophet ﷺ allowed Abdur-Rahman ibn Awf and Az-Zubayr to wear silk shirts because they had a skin disease that made them itch.", "to wear silken shirts because they had a skin disease causing itching"),
      difficulty: 2,
      questions: [
        { q: "Why was Az-Zubayr allowed to wear silk?", a: "An itching skin disease", wrong: ["Because it was Eid", "Because he was rich", "Because he was a leader"], why: "They had a skin disease that made them itch." },
        { q: "Who else was given the same leave for silk?", a: "Abdur-Rahman ibn Awf", wrong: ["Abu Bakr", "Bilal", "Ali"], why: "He ﷺ allowed Abdur-Rahman ibn Awf and Az-Zubayr." },
        { q: "Who narrated the leave for silk?", a: "Anas", wrong: ["Aishah", "Abu Hurairah", "Ibn Umar"], why: "Anas narrated it." }
      ]
    },
    {
      slug: "never-stayed-behind",
      title: "Never stayed behind",
      line: "Az-Zubayr: I never stayed behind from a battle of the Muslims.",
      facts: ["Ath-Thawri named three bravest Companions", "Hamzah, Ali and Az-Zubayr", "He bore sword wounds from Badr and Yarmuk"],
      source: siyar(1, 52, "Az-Zubayr ibn al-Awwam", "Az-Zubayr: I never stayed behind from a battle the Muslims went out to. Ath-Thawri: these three were the bravest of the Companions: Hamzah, Ali and az-Zubayr. Urwah: az-Zubayr carried three sword wounds, one on his shoulder I could put my fingers in: two from Badr and one from Yarmuk.", "ما تخلفت عن غزوة غزاها المسلمون"),
      difficulty: 2,
      questions: [
        { q: "What did Az-Zubayr say about the battles of the Muslims?", a: "He never stayed behind from one", wrong: ["He fought only at Badr", "He always stayed in Madinah", "He went only once"], why: "I never stayed behind from a battle the Muslims went out to." },
        { q: "Ath-Thawri named which three as the bravest Companions?", a: "Hamzah, Ali and Az-Zubayr", wrong: ["Abu Bakr, Umar and Uthman", "Bilal, Salman and Suhayb", "Anas, Jabir and Abu Hurairah"], source: siyar(1, 52, "Az-Zubayr ibn al-Awwam", "Az-Zubayr: I never stayed behind from a battle the Muslims went out to. Ath-Thawri: these three were the bravest of the Companions: Hamzah, Ali and az-Zubayr. Urwah: az-Zubayr carried three sword wounds, one on his shoulder I could put my fingers in: two from Badr and one from Yarmuk.", "حمزة، وعلي، والزبير"), why: "Ath-Thawri: these three were the bravest: Hamzah, Ali and az-Zubayr." },
        { q: "How many sword wounds did Az-Zubayr carry, says Urwah?", a: "Three", wrong: ["One", "Ten", "None"], source: siyar(1, 52, "Az-Zubayr ibn al-Awwam", "Az-Zubayr: I never stayed behind from a battle the Muslims went out to. Ath-Thawri: these three were the bravest of the Companions: Hamzah, Ali and az-Zubayr. Urwah: az-Zubayr carried three sword wounds, one on his shoulder I could put my fingers in: two from Badr and one from Yarmuk.", "كان في الزبير ثلاث ضربات بالسيف"), why: "Urwah: three sword wounds, two from Badr and one from Yarmuk." }
      ]
    },
    {
      slug: "few-hadith",
      title: "Why so few hadith?",
      line: "He narrated little, fearing to say what he ﷺ did not say.",
      facts: ["His son Abdullah asked him why", "He never left him ﷺ since Islam", "Bukhari records it too"],
      source: siyar(1, 44, "Az-Zubayr ibn al-Awwam", "Amir ibn Abdullah from his father: I said to my father: why do you not narrate from the Messenger of Allah ﷺ as Ibn Mas'ud does? He said: I never left him since I became Muslim, but I heard him say: whoever lies about me on purpose, let him take his seat in the Fire. Bukhari, Abu Dawud, an-Nasa'i and Ibn Majah recorded it. Musa ibn Talhah: Ali, az-Zubayr, Talhah and Sa'd were born in the same year. Al-Mada'ini: Talhah, az-Zubayr and Ali were of one age. Urwah: az-Zubayr made hijrah at eighteen. His uncle would hang him up and smoke him, and he would say: I will never go back to disbelief.", "أما إني لم أفارقه منذ أسلمت"),
      difficulty: 2,
      questions: [
        { q: "Who asked Az-Zubayr why he narrated so little?", a: "His son Abdullah", wrong: ["Umar", "Aishah", "Abu Hurairah"], why: "His son Abdullah asked why he did not narrate as Ibn Mas'ud did." },
        { q: "Did Az-Zubayr narrate little because he was rarely with him ﷺ?", a: "No, he was always with him", wrong: ["Yes, he was mostly away", "Yes, he met him only once", "Yes, he lived in Yemen"], why: "He said he never left him ﷺ since he became Muslim." },
        { q: "What warning made Az-Zubayr careful?", a: "Whoever lies about me, his seat is the Fire", wrong: ["Whoever narrates little is sinful", "Whoever forgets a hadith is sinful", "Whoever asks questions is sinful"], why: "He heard him ﷺ say: whoever lies about me, let him take his seat in the Fire." },
        { q: "How many hadith does Az-Zubayr have in Baqi's Musnad?", a: "Thirty-eight", wrong: ["Five thousand", "Two thousand", "Eight hundred"], source: siyar(1, 67, "Az-Zubayr ibn al-Awwam", "Az-Zubayr has thirty-eight hadith in the Musnad of Baqi ibn Makhlad: two of them in both Sahihs, and seven in Bukhari alone.", "ثمانية وثلاثون حديثا"), why: "Thirty-eight hadith in the Musnad of Baqi ibn Makhlad." }
      ]
    },
    {
      slug: "racing-waswas",
      title: "Racing the whispers",
      line: "Asked why their prayer was light, he said: we race the waswas.",
      facts: ["A man noticed their short prayers", "Az-Zubayr explained it", "They finished before whispers came in"],
      source: siyar(1, 55, "Az-Zubayr ibn al-Awwam", "Az-Zubayr is a pillar of the pillars of the religion. Urwah: seven Companions left their wills to az-Zubayr, among them Uthman, Ibn Mas'ud and Abdur-Rahman. He would spend on their heirs from his own wealth and guard their wealth for them. Abu Raja al-Utaridi: a man said to az-Zubayr: why are you, the Companions of the Messenger of Allah, the lightest of people in prayer? He said: we race ahead of the waswas.", "نبادر الوسواس"),
      difficulty: 2,
      questions: [
        { q: "What did a man notice about the Companions' prayer?", a: "It was the lightest of all", wrong: ["It was the longest of all", "It was always at night", "It was always silent"], source: siyar(1, 55, "Az-Zubayr ibn al-Awwam", "Az-Zubayr is a pillar of the pillars of the religion. Urwah: seven Companions left their wills to az-Zubayr, among them Uthman, Ibn Mas'ud and Abdur-Rahman. He would spend on their heirs from his own wealth and guard their wealth for them. Abu Raja al-Utaridi: a man said to az-Zubayr: why are you, the Companions of the Messenger of Allah, the lightest of people in prayer? He said: we race ahead of the waswas.", "أراكم أخف الناس صلاة"), why: "He asked: why are you the lightest of people in prayer?" },
        { q: "How did Az-Zubayr explain their light prayer?", a: "We race ahead of the waswas", wrong: ["We are always busy", "We are too tired", "We do not know it well"], why: "He said: we race ahead of the waswas." },
        { q: "Who saw Az-Zubayr answer this, by his report?", a: "Abu Raja al-Utaridi", wrong: ["Urwah", "Anas", "Abu Hurairah"], why: "Abu Raja al-Utaridi: I saw az-Zubayr one day." }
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
      slug: "the-sword-dent",
      title: "The dent from Badr",
      line: "Az-Zubayr's sword kept a dent from the day of Badr.",
      facts: ["Told by his son Urwah", "Two of his wounds were from Badr", "One wound was from Yarmuk"],
      source: hadith("bukhari", "3973", "Urwah", "Sahih", "Urwah: Az-Zubayr had three sword wounds, one on his shoulder I used to put my fingers in: two from Badr and one from Yarmuk. Abdul-Malik asked me: do you know the sword of Az-Zubayr? What is on it? I said: it has a dent in its edge from the day of Badr.", "It has a dent in its sharp edge which was caused in it on the day of Badr"),
      difficulty: 3,
      questions: [
        { q: "What mark did Az-Zubayr's sword carry?", a: "A dent from Badr", wrong: ["His name in gold", "A ruby in the hilt", "A broken handle"], why: "It has a dent in its edge from the day of Badr, Urwah said." },
        { q: "Where did Az-Zubayr get two of his three sword wounds?", a: "Badr", wrong: ["Uhud", "Hunayn", "Tabuk"], why: "He received two of them on the day of Badr." },
        { q: "Where did Az-Zubayr get his third sword wound?", a: "Yarmuk", wrong: ["Khaybar", "Mu'tah", "Badr"], why: "And one on the day of Yarmuk." },
        { q: "Urwah could put his fingers in one of his father's scars.", tf: true, why: "One was on his shoulder; I used to put my fingers in it." }
      ]
    },
    {
      slug: "off-the-register",
      title: "Off the register",
      line: "When Umar died, Az-Zubayr wiped his own name off the stipends.",
      facts: ["The diwan listed who got a stipend", "He took himself off it", "His son Abdullah did the same after Uthman"],
      source: siyar(1, 57, "Az-Zubayr ibn al-Awwam", "Juwayriyah ibn Asma: az-Zubayr sold a house of his for six hundred thousand. He was told: O Abu Abdullah, you were cheated. He said: never, it is for the sake of Allah. Hisham ibn Urwah: when Umar died, az-Zubayr wiped his own name off the stipend register.", "أن الزبير لما قتل عمر، محا نفسه من الديوان"),
      difficulty: 3,
      questions: [
        { q: "What did Az-Zubayr do after Umar died?", a: "Wiped his name off the stipends", wrong: ["Asked for a bigger stipend", "Became a governor", "Left for Abyssinia"], why: "He wiped his own name off the diwan." },
        { q: "What was the diwan?", a: "The register of stipends", wrong: ["A book of poems", "A mosque", "A battlefield"], why: "It listed those who were paid from the treasury." },
        { q: "Who did the same after Uthman was killed?", a: "His son Abdullah", wrong: ["His son Urwah", "Talhah", "Sa'd"], why: "His son Abdullah, when Uthman was killed, wiped himself off too." }
      ]
    },
    {
      slug: "the-trustee",
      title: "Seven wills to him",
      line: "Seven Companions left their wills to Az-Zubayr.",
      facts: ["Among them Uthman, Ibn Mas'ud and Abdur-Rahman", "He spent on their heirs from his own wealth", "He guarded the orphans' money"],
      source: siyar(1, 55, "Az-Zubayr ibn al-Awwam", "Az-Zubayr is a pillar of the pillars of the religion. Urwah: seven Companions left their wills to az-Zubayr, among them Uthman, Ibn Mas'ud and Abdur-Rahman. He would spend on their heirs from his own wealth and guard their wealth for them. Abu Raja al-Utaridi: a man said to az-Zubayr: why are you, the Companions of the Messenger of Allah, the lightest of people in prayer? He said: we race ahead of the waswas.", "أوصى إلى الزبير سبعة من الصحابة"),
      difficulty: 3,
      questions: [
        { q: "How many Companions left their wills to Az-Zubayr?", a: "Seven", wrong: ["Two", "Forty", "One"], why: "Urwah: seven Companions left their wills to az-Zubayr." },
        { q: "Which of these left his will to Az-Zubayr?", a: "Ibn Mas'ud", wrong: ["Abu Jahl", "Abu Lahab", "Umayyah ibn Khalaf"], source: siyar(1, 55, "Az-Zubayr ibn al-Awwam", "Az-Zubayr is a pillar of the pillars of the religion. Urwah: seven Companions left their wills to az-Zubayr, among them Uthman, Ibn Mas'ud and Abdur-Rahman. He would spend on their heirs from his own wealth and guard their wealth for them. Abu Raja al-Utaridi: a man said to az-Zubayr: why are you, the Companions of the Messenger of Allah, the lightest of people in prayer? He said: we race ahead of the waswas.", "منهم: عثمان، وابن مسعود، وعبد الرحمن"), why: "Among them: Uthman, Ibn Mas'ud and Abdur-Rahman." },
        { q: "How did he look after the heirs?", a: "Spent on them from his own wealth", wrong: ["Took a share of their money", "Sent them away", "Sold their houses"], source: siyar(1, 55, "Az-Zubayr ibn al-Awwam", "Az-Zubayr is a pillar of the pillars of the religion. Urwah: seven Companions left their wills to az-Zubayr, among them Uthman, Ibn Mas'ud and Abdur-Rahman. He would spend on their heirs from his own wealth and guard their wealth for them. Abu Raja al-Utaridi: a man said to az-Zubayr: why are you, the Companions of the Messenger of Allah, the lightest of people in prayer? He said: we race ahead of the waswas.", "فكان ينفق على الورثة من ماله"), why: "He spent on the heirs from his own wealth and kept theirs safe." }
      ]
    },
    {
      slug: "it-is-for-allah",
      title: "For the sake of Allah",
      line: "A thousand slaves paid him, and he gave it all away.",
      facts: ["None of it entered his house", "He sold a house for 600,000", "Told he was cheated: it is for Allah"],
      source: siyar(1, 56, "Az-Zubayr ibn al-Awwam", "Mughith ibn Sumay: az-Zubayr ibn al-Awwam had a thousand slaves who paid him their earnings, and he never took any of it into his house. Sa'id ibn Abd al-Aziz added: rather, he gave all of it away in charity.", "بل يتصدق بها كلها"),
      difficulty: 3,
      questions: [
        { q: "How many slaves paid Az-Zubayr their earnings?", a: "A thousand", wrong: ["Ten", "Fifty", "A hundred"], source: siyar(1, 56, "Az-Zubayr ibn al-Awwam", "Mughith ibn Sumay: az-Zubayr ibn al-Awwam had a thousand slaves who paid him their earnings, and he never took any of it into his house. Sa'id ibn Abd al-Aziz added: rather, he gave all of it away in charity.", "ألف مملوك يؤدون إليه الخراج"), why: "He had a thousand slaves who paid him their earnings." },
        { q: "What did he do with their payments?", a: "Gave it all in charity", wrong: ["Built a palace", "Kept it in his house", "Bought more horses for show"], why: "Rather, he gave all of it away in charity." },
        { q: "Told he was cheated selling a house, what did he say?", a: "It is for the sake of Allah", wrong: ["I will sell it again", "Bring the buyer back", "I need the money"], source: siyar(1, 57, "Az-Zubayr ibn al-Awwam", "Juwayriyah ibn Asma: az-Zubayr sold a house of his for six hundred thousand. He was told: O Abu Abdullah, you were cheated. He said: never, it is for the sake of Allah. Hisham ibn Urwah: when Umar died, az-Zubayr wiped his own name off the stipend register.", "كلا، هي في سبيل الله"), why: "He said: never, it is for the sake of Allah." },
        { q: "For how much did Az-Zubayr sell that house?", a: "Six hundred thousand", wrong: ["Six thousand", "Sixty", "Six million"], source: siyar(1, 57, "Az-Zubayr ibn al-Awwam", "Juwayriyah ibn Asma: az-Zubayr sold a house of his for six hundred thousand. He was told: O Abu Abdullah, you were cheated. He said: never, it is for the sake of Allah. Hisham ibn Urwah: when Umar died, az-Zubayr wiped his own name off the stipend register.", "باع الزبير دارا له بست مائة ألف"), why: "He sold a house of his for six hundred thousand." }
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
      slug: "his-wives",
      title: "His household",
      line: "His wives included Asma bint Abi Bakr and Atikah bint Zayd.",
      facts: ["Asma was the daughter of Abu Bakr", "Atikah was Sa'id ibn Zayd's sister", "He had four wives at his death"],
      source: siyar(1, 64, "Az-Zubayr ibn al-Awwam", "Al-Bukhari and others: he was martyred in Rajab, in the year 36. Wadi as-Siba is seven farsakh from Basra. Al-Waqidi and Ibn Numayr: he was sixty-four; others said in his fifties, which adh-Dhahabi thought more likely. Al-Qahdhami: his wives were Asma bint Abi Bakr, Atikah the sister of Sa'id ibn Zayd, Umm Khalid bint Khalid ibn Sa'id and Umm Mus'ab al-Kalbiyyah.", "كانت تحته أسماء بنت أبي بكر"),
      difficulty: 2,
      questions: [
        { q: "Which daughter of Abu Bakr was Az-Zubayr's wife?", a: "Asma", wrong: ["Aishah", "Umm Kulthum", "Hafsah"], why: "Al-Qahdhami: his wives included Asma bint Abi Bakr." },
        { q: "Atikah, his wife, was the sister of which Companion?", a: "Sa'id ibn Zayd", wrong: ["Sa'd ibn Abi Waqqas", "Zayd ibn Thabit", "Abu Ubaydah"], source: siyar(1, 64, "Az-Zubayr ibn al-Awwam", "Al-Bukhari and others: he was martyred in Rajab, in the year 36. Wadi as-Siba is seven farsakh from Basra. Al-Waqidi and Ibn Numayr: he was sixty-four; others said in his fifties, which adh-Dhahabi thought more likely. Al-Qahdhami: his wives were Asma bint Abi Bakr, Atikah the sister of Sa'id ibn Zayd, Umm Khalid bint Khalid ibn Sa'id and Umm Mus'ab al-Kalbiyyah.", "وعاتكة أخت سعيد بن زيد"), why: "Atikah, the sister of Sa'id ibn Zayd." },
        { q: "Whose daughter was his wife Umm Khalid?", a: "Khalid ibn Sa'id", wrong: ["Khalid ibn al-Walid", "Sa'id ibn Zayd", "Abu Bakr"], source: siyar(1, 64, "Az-Zubayr ibn al-Awwam", "Al-Bukhari and others: he was martyred in Rajab, in the year 36. Wadi as-Siba is seven farsakh from Basra. Al-Waqidi and Ibn Numayr: he was sixty-four; others said in his fifties, which adh-Dhahabi thought more likely. Al-Qahdhami: his wives were Asma bint Abi Bakr, Atikah the sister of Sa'id ibn Zayd, Umm Khalid bint Khalid ibn Sa'id and Umm Mus'ab al-Kalbiyyah.", "وأم خالد بنت خالد بن سعيد"), why: "Umm Khalid bint Khalid ibn Sa'id." }
      ]
    },
    {
      slug: "his-students",
      title: "Who learned from him",
      line: "His sons Abdullah, Urwah and Mus'ab narrated from him.",
      facts: ["Ja'far, another son, did too", "Al-Ahnaf ibn Qays narrated from him", "Malik ibn Aws narrated from him"],
      source: siyar(1, 42, "Az-Zubayr ibn al-Awwam", "Az-Zubayr came with his sword to the Prophet ﷺ, who said: what is wrong, Zubayr? He said: I came to strike with my sword whoever seized you. Az-Zubayr was a tall man; when he rode, his feet drew lines on the ground, and his beard was light. He narrated few hadith. His sons Abdullah, Mus'ab, Urwah and Ja'far, Malik ibn Aws, al-Ahnaf ibn Qays and others narrated from him. Bukhari and Muslim agreed on two of his hadith, Bukhari has four alone and Muslim one.", "حدث عنه بنوه: عبد الله، ومصعب، وعروة، وجعفر"),
      difficulty: 2,
      questions: [
        { q: "Which of these sons narrated from Az-Zubayr?", a: "Urwah", wrong: ["Hasan", "Salim", "Nafi"], why: "His sons Abdullah, Mus'ab, Urwah and Ja'far narrated from him." },
        { q: "Which famous Tabi'i also narrated from him?", a: "Al-Ahnaf ibn Qays", wrong: ["Abu Jahl", "Abu Lahab", "Musaylimah"], source: siyar(1, 42, "Az-Zubayr ibn al-Awwam", "Az-Zubayr came with his sword to the Prophet ﷺ, who said: what is wrong, Zubayr? He said: I came to strike with my sword whoever seized you. Az-Zubayr was a tall man; when he rode, his feet drew lines on the ground, and his beard was light. He narrated few hadith. His sons Abdullah, Mus'ab, Urwah and Ja'far, Malik ibn Aws, al-Ahnaf ibn Qays and others narrated from him. Bukhari and Muslim agreed on two of his hadith, Bukhari has four alone and Muslim one.", "والأحنف بن قيس"), why: "Al-Ahnaf ibn Qays narrated from him." },
        { q: "How many of his hadith did Bukhari and Muslim both record?", a: "Two", wrong: ["Two hundred", "Fifty", "None"], source: siyar(1, 42, "Az-Zubayr ibn al-Awwam", "Az-Zubayr came with his sword to the Prophet ﷺ, who said: what is wrong, Zubayr? He said: I came to strike with my sword whoever seized you. Az-Zubayr was a tall man; when he rode, his feet drew lines on the ground, and his beard was light. He narrated few hadith. His sons Abdullah, Mus'ab, Urwah and Ja'far, Malik ibn Aws, al-Ahnaf ibn Qays and others narrated from him. Bukhari and Muslim agreed on two of his hadith, Bukhari has four alone and Muslim one.", "اتفقا له على حديثين"), why: "They agreed on two of his hadith." }
      ]
    },
    {
      slug: "my-master",
      title: "O Master of Az-Zubayr",
      line: "Cannot pay my debt? Then ask my Master, he told his son.",
      facts: ["His biggest worry was his debt", "His Master was Allah", "Abdullah called on Him, and it was paid"],
      source: hadith("bukhari", "3129", "Abdullah bin Az-Zubair", "Sahih", "Az-Zubayr said to his son Abdullah: my biggest worry is my debt. If you cannot pay any of it, ask my Master to help you. Abdullah: I did not know what he meant until I asked: father, who is your Master? He said: Allah. By Allah, whenever I was in difficulty over his debt I said: O Master of Az-Zubayr, pay his debt, and He paid it.", "appeal to my Master to help you"),
      difficulty: 3,
      questions: [
        { q: "What was Az-Zubayr's biggest worry at the end?", a: "His debt", wrong: ["His horses", "His houses", "His fame"], why: "He said: my biggest worry is my debts." },
        { q: "Whom did Az-Zubayr mean by my Master?", a: "Allah", wrong: ["Abu Bakr", "Hakim ibn Hizam", "His eldest son"], why: "He replied: Allah is my Master." },
        { q: "What did Abdullah say whenever the debt was hard?", a: "O Master of Az-Zubayr, pay his debt", wrong: ["O people, lend me money", "O Mu'awiyah, help me", "O Hakim, pay it"], why: "And Allah would help him pay it." },
        { q: "Az-Zubayr asked his son to pay his debts before anything else.", tf: true, why: "Sell our property and pay my debts, he said." }
      ]
    },
    {
      slug: "a-loan-not-a-trust",
      title: "A loan, not a trust",
      line: "He took deposits as loans, so the owners could not lose them.",
      facts: ["People brought money to keep with him", "He said: it is a loan, I fear it may be lost", "He was never a governor or tax collector"],
      source: hadith("bukhari", "3129", "Abdullah bin Az-Zubair", "Sahih", "The source of his debt: when someone brought money to leave with him, Az-Zubayr would say: no, it is a loan, for I fear it may be lost. Az-Zubayr was never a governor or a collector of kharaj; his wealth came from the battles he fought with the Prophet ﷺ, Abu Bakr, Umar and Uthman.", "but I take it as a debt, for I am afraid it might be lost"),
      difficulty: 4,
      questions: [
        { q: "Why did Az-Zubayr take deposits as loans?", a: "He feared they might be lost", wrong: ["He wanted interest", "He wanted to keep them", "He disliked the owners"], why: "I take it as a debt, for I am afraid it might be lost." },
        { q: "Where did his wealth come from, says his son?", a: "Battles with him ﷺ and the caliphs", wrong: ["Being a governor", "Collecting taxes", "Selling slaves"], source: hadith("bukhari", "3129", "Abdullah bin Az-Zubair", "Sahih", "The source of his debt: when someone brought money to leave with him, Az-Zubayr would say: no, it is a loan, for I fear it may be lost. Az-Zubayr was never a governor or a collector of kharaj; his wealth came from the battles he fought with the Prophet ﷺ, Abu Bakr, Umar and Uthman.", "was never appointed governor or collector of the tax of Kharaj"), why: "He was never a governor or tax collector; it came from the battles." },
        { q: "How much did his debt come to?", a: "Two million two hundred thousand", wrong: ["Two hundred", "Twenty thousand", "Fifty million"], why: "Abdullah counted it: two million two hundred thousand." },
        { q: "Az-Zubayr was a governor who collected the kharaj tax.", tf: false, why: "He was never a governor or a collector of kharaj." }
      ]
    },
    {
      slug: "his-death",
      title: "Rajab of the year 36",
      line: "Az-Zubayr was martyred in Rajab of the year 36.",
      facts: ["He was buried at Wadi as-Siba", "Wadi as-Siba is near Basra", "He was sixty-four, or in his fifties"],
      source: siyar(1, 64, "Az-Zubayr ibn al-Awwam", "Al-Bukhari and others: he was martyred in Rajab, in the year 36. Wadi as-Siba is seven farsakh from Basra. Al-Waqidi and Ibn Numayr: he was sixty-four; others said in his fifties, which adh-Dhahabi thought more likely. Al-Qahdhami: his wives were Asma bint Abi Bakr, Atikah the sister of Sa'id ibn Zayd, Umm Khalid bint Khalid ibn Sa'id and Umm Mus'ab al-Kalbiyyah.", "قتل في رجب، سنة ست وثلاثين"),
      difficulty: 2,
      questions: [
        { q: "In which year was Az-Zubayr martyred?", a: "The year 36", wrong: ["The year 3", "The year 60", "The year 100"], why: "Al-Bukhari and others: he was martyred in Rajab, in the year 36." },
        { q: "In which month did Az-Zubayr die?", a: "Rajab", wrong: ["Ramadan", "Shawwal", "Muharram"], why: "He was killed in Rajab." },
        { q: "Near which city is Wadi as-Siba?", a: "Basra", wrong: ["Makkah", "Damascus", "Sana'a"], source: siyar(1, 64, "Az-Zubayr ibn al-Awwam", "Al-Bukhari and others: he was martyred in Rajab, in the year 36. Wadi as-Siba is seven farsakh from Basra. Al-Waqidi and Ibn Numayr: he was sixty-four; others said in his fifties, which adh-Dhahabi thought more likely. Al-Qahdhami: his wives were Asma bint Abi Bakr, Atikah the sister of Sa'id ibn Zayd, Umm Khalid bint Khalid ibn Sa'id and Umm Mus'ab al-Kalbiyyah.", "وادي السباع: على سبعة فراسخ من البصرة"), why: "Wadi as-Siba is seven farsakh from Basra." },
        { q: "Ash-Sha'bi met five hundred Companions who said Az-Zubayr is in Paradise.", tf: true, source: siyar(1, 62, "Az-Zubayr ibn al-Awwam", "Ash-Sha'bi: I met five hundred or more of the Companions, all saying: Ali, Uthman, Talhah and az-Zubayr are in Paradise. Adh-Dhahabi: because they are of the ten promised Paradise, of the people of Badr, of the pledge of Ridwan, and of the first forerunners with whom Allah is pleased.", "علي، وعثمان، وطلحة، والزبير في الجنة"), why: "They said: Ali, Uthman, Talhah and az-Zubayr are in Paradise." }
      ]
    },
    {
      slug: "four-hajj-seasons",
      title: "Four Hajj seasons",
      line: "His son called out at Hajj for four years for anyone owed.",
      facts: ["Only then did he share the inheritance", "Al-Ghabah land paid most of the debt", "Each wife received 1.2 million"],
      source: hadith("bukhari", "3129", "Abdullah bin Az-Zubair", "Sahih", "When the debt was paid, Az-Zubayr's sons said: share our inheritance. Abdullah said: no, by Allah, not until I announce for four Hajj seasons: whoever is owed by Az-Zubayr, let him come to us. After four years he shared it out; each of his four wives received one million two hundred thousand.", "till I announce in four successive Hajj seasons"),
      difficulty: 4,
      questions: [
        { q: "For how many Hajj seasons did Abdullah call out?", a: "Four", wrong: ["One", "Ten", "Two"], why: "Not until I announce for four Hajj seasons." },
        { q: "What did he call out at the Hajj?", a: "Whoever Az-Zubayr owes, come to us", wrong: ["Come buy our land", "Come to our feast", "Come join our army"], why: "Whoever has a claim on Az-Zubayr, let him come so we pay him." },
        { q: "Which land did Abdullah sell to pay the debt?", a: "Al-Ghabah", wrong: ["Khaybar", "Fadak", "Ta'if"], source: hadith("bukhari", "3129", "Abdullah bin Az-Zubair", "Sahih", "Az-Zubayr had bought al-Ghabah for one hundred and seventy thousand, and his son Abdullah sold it for one million six hundred thousand to pay the debt.", "sold it for one million and six hundred thousand"), why: "Abdullah sold al-Ghabah for one million six hundred thousand." },
        { q: "How much did each of his four wives receive?", a: "One million two hundred thousand", wrong: ["One hundred", "Ten thousand", "Fifty million"], why: "Each of his wives received one million two hundred thousand." }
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
      slug: "his-name",
      title: "Abu Ishaq of Banu Zuhrah",
      line: "Sa'd ibn Malik was a Qurashi of Banu Zuhrah, from Makkah.",
      facts: ["His kunya was Abu Ishaq", "Abu Waqqas was his father, Malik ibn Uhayb", "He became Muslim at seventeen"],
      source: siyar(1, 93, "Sa'd ibn Abi Waqqas", "The commander, Abu Ishaq al-Qurashi az-Zuhri of Makkah: one of the ten, one of the first to Islam, at Badr and al-Hudaybiyah, and one of the six of the shura. He has fifteen hadith in both Sahihs, five in Bukhari alone and eighteen in Muslim alone. Ibn Umar, Aishah, Ibn Abbas and his children Amir, Umar, Muhammad, Mus'ab, Ibrahim and Aishah narrated from him.", "الأمير، أبو إسحاق القرشي، الزهري، المكي"),
      difficulty: 1,
      questions: [
        { q: "What was Sa'd ibn Abi Waqqas's kunya?", a: "Abu Ishaq", wrong: ["Abu Hafs", "Abu Hamzah", "Abu Sulayman"], why: "Adh-Dhahabi calls him Abu Ishaq al-Qurashi az-Zuhri." },
        { q: "What was the real name of Abu Waqqas, Sa'd's father?", a: "Malik ibn Uhayb", wrong: ["Malik ibn an-Nadr", "Uhayb ibn Malik", "Waqqas ibn Zuhrah"], source: siyar(1, 92, "Sa'd ibn Abi Waqqas", "Adh-Dhahabi begins the life of Sa'd ibn Abi Waqqas: Malik ibn Uhayb az-Zuhri. The name of Abu Waqqas was Malik ibn Uhayb ibn Abd Manaf ibn Zuhrah ibn Kilab.", "واسم أبي وقاص: مالك بن أهيب بن عبد مناف بن زهرة"), why: "The name of Abu Waqqas was Malik ibn Uhayb." },
        { q: "How old was Sa'd when he became Muslim?", a: "Seventeen", wrong: ["Ten", "Thirty", "Forty"], source: siyar(1, 96, "Sa'd ibn Abi Waqqas", "Ibn Mandah: Sa'd became Muslim at seventeen.", "أسلم سعد ابن سبع عشرة سنة"), why: "Ibn Mandah: Sa'd became Muslim at seventeen." },
        { q: "The Prophet's ﷺ mother Aminah was also of Banu Zuhrah, like Sa'd.", tf: true, source: siyar(1, 110, "Sa'd ibn Abi Waqqas", "Adh-Dhahabi: the Prophet's ﷺ mother was of Banu Zuhrah: Aminah bint Wahb ibn Abd Manaf, the cousin of Abu Waqqas.", "وهي: آمنة بنت وهب بن عبد مناف، ابنة عم أبي وقاص"), why: "Aminah bint Wahb was the cousin of Abu Waqqas." }
      ]
    },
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
      slug: "the-six",
      title: "Do not drive them away",
      line: "Sa'd was one of six poor believers the Quraysh wanted sent away.",
      facts: ["Ibn Mas'ud was one of them", "The idolaters wanted them kept away", "Allah revealed Surah al-An'am 6:52 about them"],
      source: hadith("muslim", "2413a", "Sa'd ibn Abi Waqqas", "Sahih", "Sa'd: this ayah came down about six people, and Ibn Mas'ud and I were among them. The idolaters said to the Prophet ﷺ: do not keep these people near you. Then Allah revealed: do not drive away those who call on their Lord morning and evening, seeking His face.", "This verse was revealed in relation to six persons"),
      difficulty: 2,
      questions: [
        { q: "How many people did Sa'd say the ayah came down about?", a: "Six", wrong: ["Two", "Ten", "Forty"], why: "Sa'd: it came down about six people." },
        { q: "Which famous reciter was one of the six with Sa'd?", a: "Ibn Mas'ud", wrong: ["Ubayy ibn Ka'b", "Zayd ibn Thabit", "Mu'adh ibn Jabal"], why: "Sa'd: Ibn Mas'ud and I were among them." },
        { q: "The Quraysh chiefs wanted Sa'd and five others kept where?", a: "Keep them away from him", wrong: ["Send them to Abyssinia", "Make them leaders", "Give them wealth"], why: "They said: do not keep these people near you." },
        { q: "The ayah told the Prophet ﷺ not to drive away those who call on their Lord.", tf: true, why: "Do not drive away those who call on their Lord morning and evening." }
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
      slug: "the-sword",
      title: "The sword from the spoils",
      line: "Sa'd asked for a sword, and Allah revealed the ayah of spoils.",
      facts: ["He found a sword among the spoils", "He asked the Prophet ﷺ to give it to him", "Allah revealed: they ask you about the spoils"],
      source: hadith("muslim", "1748a", "Sa'd ibn Abi Waqqas", "Sahih", "Mus'ab ibn Sa'd: my father took a sword from the khums and brought it to the Prophet ﷺ and said: give it to me. He refused, and Allah revealed: they ask you about the spoils; say: the spoils are for Allah and the Messenger.", "My father took a sword from Khums and brought it to the Prophet"),
      difficulty: 2,
      questions: [
        { q: "What did Sa'd take from the spoils and ask to keep?", a: "A sword", wrong: ["A horse", "A shield", "A camel"], why: "He took a sword from the khums and brought it to the Prophet ﷺ." },
        { q: "Which surah's ayah came down about the spoils after Sa'd asked?", a: "Al-Anfal", wrong: ["Al-Baqarah", "At-Tawbah", "Al-Hashr"], why: "They ask you about the spoils: Surah al-Anfal 8:1." },
        { q: "Who tells the story of Sa'd and the sword?", a: "His son Mus'ab", wrong: ["His son Umar", "Ibn Abbas", "Abu Hurairah"], why: "Mus'ab ibn Sa'd heard it from his father." },
        { q: "The ayah said the spoils belong to Allah and the Messenger ﷺ.", tf: true, why: "Say: the spoils are for Allah and the Messenger ﷺ." }
      ]
    },
    {
      slug: "men-in-white",
      title: "Two men in white",
      line: "At Uhud Sa'd saw two men in white fighting for him ﷺ.",
      facts: ["They fought on his right and on his left", "They fought as hard as anyone could", "Sa'd never saw them before or after"],
      source: hadith("bukhari", "4054", "Sa'd ibn Abi Waqqas", "Sahih", "Sa'd: on the day of Uhud I saw the Messenger of Allah ﷺ with two men fighting for him. They wore white and fought as hard as possible. I had never seen them before, nor did I see them after.", "accompanied by two men fighting on his behalf"),
      difficulty: 2,
      questions: [
        { q: "What colour were the clothes of the two men at Uhud?", a: "White", wrong: ["Green", "Black", "Red"], why: "They wore white and fought hard." },
        { q: "Had Sa'd seen the two men before Uhud?", a: "Never, before or after", wrong: ["Yes, in Makkah", "Yes, at Badr", "Only once after"], why: "I had never seen them before, nor did I see them after." },
        { q: "For whom were the two men fighting at Uhud?", a: "The Messenger of Allah ﷺ", wrong: ["Hamzah", "The archers", "Talhah"], why: "Two men fighting for him ﷺ." },
        { q: "Sa'd says the two men fought weakly and soon left.", tf: false, why: "They fought as hard as possible." }
      ]
    },
    {
      slug: "the-quiver",
      title: "He emptied his quiver",
      line: "At Uhud he ﷺ emptied his quiver for Sa'd to shoot.",
      facts: ["He ﷺ took out his quiver for Sa'd", "He said: shoot, my father and mother be your ransom", "Sa'd was a fine archer"],
      source: hadith("bukhari", "4055", "Sa'd ibn Abi Waqqas", "Sahih", "Sa'd: on the day of Uhud the Prophet ﷺ emptied his quiver for me and said: shoot, may my father and mother be your ransom.", "for me on the day of Uhud and said"),
      difficulty: 2,
      questions: [
        { q: "What did the Prophet ﷺ take out for Sa'd at Uhud?", a: "His quiver of arrows", wrong: ["His sword", "His shield", "His bow string"], why: "He took out his quiver for me on the day of Uhud." },
        { q: "Whom did he ﷺ name as Sa'd's ransom at Uhud?", a: "His father and mother", wrong: ["His uncle Hamzah", "His wealth", "His tribe"], source: hadith("bukhari", "3725", "Sa'd ibn Abi Waqqas", "Sahih", "Sa'd: on the day of Uhud the Prophet ﷺ named both his parents for me."), why: "Shoot, may my father and mother be your ransom." },
        { q: "What did the Prophet ﷺ tell Sa'd to do with the arrows?", a: "Shoot", wrong: ["Keep them", "Share them", "Break them"], why: "He said: shoot!" },
        { q: "The Prophet ﷺ handed his own arrows to Sa'd at Uhud.", tf: true, why: "He emptied his quiver for me on the day of Uhud." }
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
    },
    {
      slug: "the-weak",
      title: "Through your weak",
      line: "Sa'd thought himself above others; he ﷺ pointed to the poor.",
      facts: ["Sa'd felt he was better than those below him", "He ﷺ said: you are given victory through your poor", "And your provision too comes through them"],
      source: hadith("bukhari", "2896", "Mus'ab ibn Sa'd", "Sahih", "Mus'ab ibn Sa'd: Sa'd thought he was better than those below him. The Prophet ﷺ said: you are given victory and provision only through the poor among you.", "You gain no victory or livelihood except through"),
      difficulty: 2,
      questions: [
        { q: "What did Sa'd once think about those below him?", a: "That he was better than them", wrong: ["That they were richer", "That they were braver", "That they should lead"], why: "He thought he was better than those below him." },
        { q: "Through whom did the Prophet ﷺ say victory and provision come?", a: "The poor among you", wrong: ["The leaders", "The rich", "The strong fighters"], why: "You are given victory and provision only through your poor." },
        { q: "Who reports this lesson about his father Sa'd?", a: "Mus'ab ibn Sa'd", wrong: ["Amir ibn Sa'd", "Aishah bint Sa'd", "Umar ibn Sa'd"], why: "Mus'ab ibn Sa'd tells it." },
        { q: "He ﷺ taught Sa'd that the weak are a reason for victory.", tf: true, why: "Victory and provision come through your poor." }
      ]
    },
    {
      slug: "cool-hand",
      title: "The cool of his hand",
      line: "Sa'd felt the cool of the Prophet's ﷺ hand all his life.",
      facts: ["The Prophet ﷺ visited him when he was ill", "He wiped his face and made dua for his healing", "Sa'd still felt the coolness of his hand"],
      source: hadith("bukhari", "5659", "Sa'd ibn Abi Waqqas", "Sahih", "Sa'd: I fell very ill in Makkah and the Prophet ﷺ visited me. He put his hand on my forehead, passed it over my face and stomach, and said: O Allah, cure Sa'd and complete his hijrah. I still feel the coolness of his hand on my liver.", "I feel as if I have been feeling the coldness of his hand on my liver ever since"),
      difficulty: 2,
      questions: [
        { q: "Where did Sa'd fall very ill when the Prophet ﷺ visited him?", a: "In Makkah", wrong: ["In Madinah", "At Khaybar", "In Kufa"], why: "I fell very ill in Makkah and he ﷺ visited me." },
        { q: "What did the Prophet ﷺ ask Allah for Sa'd?", a: "Cure him and complete his hijrah", wrong: ["Give him a long life only", "Give him many children", "Make him a leader"], why: "O Allah, cure Sa'd and complete his hijrah." },
        { q: "What did Sa'd say he still felt on his liver?", a: "The coolness of his hand", wrong: ["The pain of the illness", "A heavy weight", "The heat of a fever"], why: "I still feel the coolness of his hand on my liver." },
        { q: "The Prophet ﷺ wiped Sa'd's face and stomach.", tf: true, why: "He passed his hand over my face and stomach." }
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
      slug: "people-benefit",
      title: "Some will benefit from you",
      line: "He ﷺ told sick Sa'd he might live on to help people.",
      facts: ["Sa'd feared being left behind in Makkah", "He ﷺ said: perhaps you will live long", "Some would benefit from him, others be harmed"],
      source: hadith("bukhari", "1295", "Sa'd ibn Abi Waqqas", "Sahih", "Sa'd asked: will I be left behind after my companions? He ﷺ said: if you are left behind, every good deed will raise you higher. Perhaps you will live long, so that some people will benefit from you and others be harmed by you.", "perhaps you will have a long life so that some people will be benefited by you while others will be harmed by you"),
      difficulty: 3,
      questions: [
        { q: "What did ill Sa'd fear when his companions left Makkah?", a: "Being left behind", wrong: ["Losing his wealth", "His children", "A battle"], why: "Will I be left behind after my companions?" },
        { q: "What did the Prophet ﷺ say Sa'd's good deeds would do if he stayed?", a: "Raise him higher", wrong: ["Be lost", "Count for less", "Go to his heirs"], why: "Every good deed will raise you higher." },
        { q: "What did he ﷺ say might happen if Sa'd lived long?", a: "Some would benefit, others be harmed", wrong: ["He would lose his sight", "He would rule Makkah", "He would leave Islam"], why: "Some people will benefit from you and others be harmed." },
        { q: "Sa'd recovered and lived for many years after that illness.", tf: true, source: siyar(1, 123, "Sa'd ibn Abi Waqqas", "Amir ibn Sa'd: Sa'd was the last of the Muhajirun to die. Al-Mada'ini, Abu Ubaydah and others: he died in the year 55.", "كان سعد آخر المهاجرين وفاة"), why: "He lived on and was the last of the Muhajirun to die." }
      ]
    },
    {
      slug: "the-morsel",
      title: "Even a morsel",
      line: "Sa'd learned that a bite put in his wife's mouth earns reward.",
      facts: ["Spending for Allah's sake earns reward", "Even food put in a wife's mouth counts", "He ﷺ told Sa'd this when he was ill"],
      source: hadith("bukhari", "1295", "Sa'd ibn Abi Waqqas", "Sahih", "He ﷺ told Sa'd: you will be rewarded for whatever you spend for the sake of Allah, even for what you put in your wife's mouth.", "You will get a reward for whatever you spend"),
      difficulty: 1,
      questions: [
        { q: "Even what Sa'd put in whose mouth would bring reward?", a: "His wife's", wrong: ["A guest's", "A beggar's only", "A traveller's"], why: "Even for what you put in your wife's mouth." },
        { q: "What earns reward, he ﷺ told Sa'd?", a: "Whatever you spend for Allah's sake", wrong: ["Only gold given away", "Only zakat", "Only food for the poor"], why: "You will be rewarded for whatever you spend for Allah's sake." },
        { q: "When did Sa'd hear this from the Prophet ﷺ?", a: "During his illness", wrong: ["At Badr", "On the hijrah", "At his wedding"], why: "He ﷺ said it when visiting Sa'd in his illness." },
        { q: "Feeding your own family is never a good deed.", tf: false, why: "Even what you put in your wife's mouth earns reward." }
      ]
    },
    {
      slug: "dhun-nun",
      title: "The dua of Dhun-Nun",
      line: "Sa'd told Uthman the dua of Yunus that Allah always answers.",
      facts: ["Uthman missed Sa'd's salam deep in thought", "He was trying to recall a dua", "Sa'd knew it: the dua of Dhun-Nun"],
      source: siyar(1, 95, "Sa'd ibn Abi Waqqas", "Sa'd: he ﷺ said: yes, the dua of Dhun-Nun: there is no god but You, glory be to You, I was among the wrongdoers. No Muslim ever calls his Lord with it for anything but He answers him.", "نعم، دعوة ذي النون"),
      difficulty: 2,
      questions: [
        { q: "Whom did Sa'd greet in the mosque without a reply?", a: "Uthman", wrong: ["Ali", "Abu Bakr", "Talhah"], source: siyar(1, 94, "Sa'd ibn Abi Waqqas", "Sa'd: I passed Uthman in the mosque and greeted him, but he did not return my greeting, so I went to Umar. Umar sent for Uthman, who remembered: he had been thinking of a word he heard from the Messenger of Allah ﷺ. Sa'd said: I will tell you what it is.", "مررت بعثمان في المسجد، فسلمت عليه"), why: "I passed Uthman in the mosque and greeted him." },
        { q: "Why had Uthman not answered Sa'd's salam?", a: "He was thinking of a word of the Prophet ﷺ", wrong: ["He was angry with Sa'd", "He did not hear well", "He was reciting aloud"], source: siyar(1, 94, "Sa'd ibn Abi Waqqas", "Sa'd: I passed Uthman in the mosque and greeted him, but he did not return my greeting, so I went to Umar. Umar sent for Uthman, who remembered: he had been thinking of a word he heard from the Messenger of Allah ﷺ. Sa'd said: I will tell you what it is.", "وأنا أحدث نفسي بكلمة سمعتها من رسول الله"), why: "He was thinking of a word he heard from the Messenger ﷺ." },
        { q: "Whose dua did Sa'd tell Uthman about?", a: "Dhun-Nun, Prophet Yunus", wrong: ["Prophet Musa", "Prophet Ibrahim", "Prophet Ayyub"], why: "Yes, the dua of Dhun-Nun." },
        { q: "No Muslim calls with that dua for anything but Allah answers.", tf: true, source: hadith("tirmidhi", "3505", "Sa'd ibn Abi Waqqas", "Sahih", "The dua of Dhun-Nun in the belly of the whale: there is no god but You, glory be to You, I was among the wrongdoers. No Muslim calls with it for anything but Allah answers him.", "no Muslim man supplicates with it for anything, ever, except Allah responds to him"), why: "No Muslim calls with it for anything but Allah answers him." }
      ]
    },
    {
      slug: "taught-his-sons",
      title: "As a teacher teaches writing",
      line: "Sa'd drilled his sons in a dua for after every prayer.",
      facts: ["He taught it like a teacher teaches writing", "Refuge from cowardice and a weak old age", "And from the trials of the world and the grave"],
      source: hadith("bukhari", "2822", "Amr ibn Maimun", "Sahih", "Sa'd taught his sons these words as a teacher teaches children writing, and said the Messenger of Allah ﷺ sought refuge with them after every prayer: O Allah, I seek refuge in You from cowardice, from being returned to the worst of old age, from the trials of this world, and from the punishment of the grave.", "used to teach his sons the following words as a teacher teaches his students the skill of writing"),
      difficulty: 2,
      questions: [
        { q: "How did Sa'd teach his sons this dua?", a: "As a teacher teaches writing", wrong: ["Once, at his death", "Only in Ramadan", "By letter from Kufa"], why: "As a teacher teaches children writing." },
        { q: "When did the Prophet ﷺ seek refuge with these words?", a: "After every prayer", wrong: ["Only at night", "Before battle only", "On Fridays only"], why: "He ﷺ sought refuge with them after every prayer." },
        { q: "Which of these is in the dua Sa'd taught?", a: "Refuge from cowardice", wrong: ["Refuge from poverty only", "Refuge from the cold", "Refuge from travel"], why: "O Allah, I seek refuge in You from cowardice." },
        { q: "The dua also seeks refuge from the punishment of the grave.", tf: true, why: "And from the punishment of the grave." }
      ]
    },
    {
      slug: "the-ten",
      title: "Named among the ten",
      line: "Sa'd was named among the ten given glad news of Paradise.",
      facts: ["Abdur-Rahman ibn Awf narrated the ten names", "Sa'd ibn Abi Waqqas is in Paradise", "Adh-Dhahabi calls him one of the ten"],
      source: hadith("tirmidhi", "3747", "Abdur-Rahman ibn Awf", "Sahih", "The Messenger of Allah ﷺ said: Abu Bakr is in Paradise, Umar is in Paradise, Uthman, Ali, Talhah, az-Zubayr, Abdur-Rahman ibn Awf, Sa'd ibn Abi Waqqas, Sa'id ibn Zayd and Abu Ubaydah ibn al-Jarrah are in Paradise."),
      difficulty: 1,
      questions: [
        { q: "In how many named people of Paradise is Sa'd counted?", a: "Ten", wrong: ["Seven", "Twelve", "Forty"], why: "He is one of the ten given glad news of Paradise." },
        { q: "Which of the ten narrated the list that names Sa'd?", a: "Abdur-Rahman ibn Awf", wrong: ["Abu Hurairah", "Anas ibn Malik", "Jabir ibn Abdullah"], why: "Abdur-Rahman ibn Awf narrated the ten names." },
        { q: "Which of these is also named among the ten with Sa'd?", a: "Abu Ubaydah ibn al-Jarrah", wrong: ["Bilal ibn Rabah", "Mu'adh ibn Jabal", "Khalid ibn al-Walid"], why: "Abu Ubaydah ibn al-Jarrah is in Paradise." },
        { q: "Adh-Dhahabi calls Sa'd one of the ten and one of the first Muslims.", tf: true, source: siyar(1, 93, "Sa'd ibn Abi Waqqas", "The commander, Abu Ishaq al-Qurashi az-Zuhri of Makkah: one of the ten, one of the first to Islam, at Badr and al-Hudaybiyah, and one of the six of the shura. He has fifteen hadith in both Sahihs, five in Bukhari alone and eighteen in Muslim alone. Ibn Umar, Aishah, Ibn Abbas and his children Amir, Umar, Muhammad, Mus'ab, Ibrahim and Aishah narrated from him.", "أحد العشرة، وأحد السابقين الأولين"), why: "One of the ten, and one of the first to Islam." }
      ]
    },
    {
      slug: "qadisiyyah",
      title: "Commander at al-Qadisiyyah",
      line: "Sa'd led the armies at al-Qadisiyyah, and Iraq was opened.",
      facts: ["The battle was in the year 15", "Sa'd commanded the Muslims", "The opening of Iraq came at his hands"],
      source: siyar(1, 115, "Sa'd ibn Abi Waqqas", "Among the virtues of Sa'd: the conquest of Iraq came at his hands. He led the armies at the battle of al-Qadisiyyah, and Allah gave His religion victory. Sa'd settled at al-Mada'in, then led the people at Jalula, and the victory came at his hands.", "ومن مناقب سعد أن فتح العراق كان على يدي سعد"),
      difficulty: 2,
      questions: [
        { q: "Which great battle did Sa'd command for the Muslims?", a: "Al-Qadisiyyah", wrong: ["Yarmuk", "Mu'tah", "Nahawand"], source: siyar(1, 115, "Sa'd ibn Abi Waqqas", "Among the virtues of Sa'd: the conquest of Iraq came at his hands. He led the armies at the battle of al-Qadisiyyah, and Allah gave His religion victory. Sa'd settled at al-Mada'in, then led the people at Jalula, and the victory came at his hands.", "وهو كان مقدم الجيوش يوم وقعة القادسية"), why: "He led the armies at the battle of al-Qadisiyyah." },
        { q: "In which year was al-Qadisiyyah, per Khalifah ibn Khayyat?", a: "The year 15", wrong: ["The year 8", "The year 30", "The year 40"], source: siyar(1, 117, "Sa'd ibn Abi Waqqas", "Khalifah ibn Khayyat: the battle of al-Qadisiyyah was in the year 15, with Sa'd leading the Muslims. In the year 21 the people of Kufa complained about their governor Sa'd to Umar, and he removed him.", "وفي سنة خمس عشرة وقعة القادسية، وعلى المسلمين سعد"), why: "In the year 15 was al-Qadisiyyah, with Sa'd leading." },
        { q: "Which land was opened at Sa'd's hands?", a: "Iraq", wrong: ["Egypt", "Sham", "Yemen"], why: "The conquest of Iraq came at his hands." },
        { q: "Adh-Dhahabi counts the opening of Iraq among Sa'd's virtues.", tf: true, why: "Among the virtues of Sa'd: Iraq was opened at his hands." }
      ]
    },
    {
      slug: "jalula",
      title: "The conquest of conquests",
      line: "From al-Mada'in, Sa'd led the Muslims to victory at Jalula.",
      facts: ["Sa'd settled at al-Mada'in", "Jalula was opened in the year 19", "Abu Wa'il said it was called the conquest of conquests"],
      source: siyar(1, 118, "Sa'd ibn Abi Waqqas", "Al-Layth: Jalula was opened in the year 19; Sa'd ibn Abi Waqqas opened it. Abu Wa'il: Jalula was called the conquest of conquests.", "كان فتح جلولاء سنة تسع عشرة، افتتحها سعد بن أبي وقاص"),
      difficulty: 2,
      questions: [
        { q: "Where did Sa'd settle after al-Qadisiyyah?", a: "Al-Mada'in", wrong: ["Damascus", "Makkah", "Basra"], source: siyar(1, 115, "Sa'd ibn Abi Waqqas", "Among the virtues of Sa'd: the conquest of Iraq came at his hands. He led the armies at the battle of al-Qadisiyyah, and Allah gave His religion victory. Sa'd settled at al-Mada'in, then led the people at Jalula, and the victory came at his hands.", "ونزل سعد بالمدائن، ثم كان أمير الناس يوم جلولاء"), why: "Sa'd settled at al-Mada'in, then led the people at Jalula." },
        { q: "What was Jalula called, per Abu Wa'il?", a: "The conquest of conquests", wrong: ["The battle of the chains", "The day of the camel", "The year of grief"], source: siyar(1, 118, "Sa'd ibn Abi Waqqas", "Al-Layth: Jalula was opened in the year 19; Sa'd ibn Abi Waqqas opened it. Abu Wa'il: Jalula was called the conquest of conquests.", "سميت جلولاء: فتح الفتوح"), why: "Jalula was called the conquest of conquests." },
        { q: "In which year was Jalula opened, per al-Layth?", a: "The year 19", wrong: ["The year 2", "The year 25", "The year 50"], why: "Jalula was opened in the year 19." },
        { q: "Sa'd ibn Abi Waqqas opened Jalula.", tf: true, why: "Sa'd ibn Abi Waqqas opened it." }
      ]
    },
    {
      slug: "kufa-prayer",
      title: "The prayer he would not cut",
      line: "Accused in Kufa, Sa'd showed he prayed as the Prophet ﷺ prayed.",
      facts: ["Some of Kufa complained to Umar about him", "They even said he did not pray well", "Sa'd: I lengthen the first two, shorten the last two"],
      source: hadith("bukhari", "755", "Jabir ibn Samurah", "Sahih", "The people of Kufa complained about Sa'd to Umar and even said he did not pray well. Sa'd said: by Allah, I prayed with them the prayer of the Messenger of Allah ﷺ and left nothing out. I lengthened the first two rak'ahs of Isha and shortened the last two. Umar said: that is what I thought of you, O Abu Ishaq.", "I used to pray with them a prayer similar to that of"),
      difficulty: 2,
      questions: [
        { q: "What did some people of Kufa claim about Sa'd's prayer?", a: "That he did not pray well", wrong: ["That he prayed too long", "That he skipped Fajr", "That he prayed alone"], why: "They even said he did not pray well." },
        { q: "Which rak'ahs did Sa'd lengthen?", a: "The first two", wrong: ["The last two", "Only the last one", "All four equally"], why: "I lengthened the first two and shortened the last two." },
        { q: "Whose prayer did Sa'd say he followed?", a: "The Messenger of Allah's ﷺ", wrong: ["Umar's", "The people of Kufa's", "Abu Bakr's"], why: "I prayed with them the prayer of the Messenger ﷺ." },
        { q: "Umar said: that is what I thought of you, O Abu Ishaq.", tf: true, why: "Umar said: that is what I thought of you, O Abu Ishaq." }
      ]
    },
    {
      slug: "no-need-to-ask-another",
      title: "No need to ask another",
      line: "Umar said: when Sa'd tells a hadith, ask no one else.",
      facts: ["Told by Abdullah ibn Umar in Bukhari 202", "Sa'd told of wiping over the khuffs", "Umar trusted Sa'd's word fully"],
      source: hadith("bukhari", "202", "Abdullah ibn Umar", "Sahih", "Sa'd ibn Abi Waqqas said: the Prophet ﷺ passed wet hands over his khuffs. Abdullah ibn Umar asked Umar about it, and Umar said yes, and added: whenever Sa'd tells you a hadith from the Prophet ﷺ, do not ask anyone else about it.", "there is no need to ask anyone else about it"),
      difficulty: 2,
      questions: [
        { q: "Whom did Ibn Umar ask about Sa'd's report on the khuffs?", a: "His father Umar", wrong: ["Abu Hurairah", "Aishah", "Anas"], source: hadith("bukhari", "202", "Abdullah ibn Umar", "Sahih", "Sa'd ibn Abi Waqqas said: the Prophet ﷺ passed wet hands over his khuffs. Abdullah ibn Umar asked Umar about it, and Umar said yes, and added: whenever Sa'd tells you a hadith from the Prophet ﷺ, do not ask anyone else about it.", "Umar replied in the affirmative and added"), why: "Ibn Umar asked Umar, and Umar said yes." },
        { q: "What did Umar say about Sa'd's report?", a: "He confirmed it", wrong: ["He doubted it", "He forbade it", "He had not heard it"], source: hadith("bukhari", "202", "Abdullah ibn Umar", "Sahih", "Sa'd ibn Abi Waqqas said: the Prophet ﷺ passed wet hands over his khuffs. Abdullah ibn Umar asked Umar about it, and Umar said yes, and added: whenever Sa'd tells you a hadith from the Prophet ﷺ, do not ask anyone else about it.", "Umar replied in the affirmative and added"), why: "Umar replied in the affirmative." },
        { q: "When Sa'd narrates from the Prophet ﷺ, there is no need to?", a: "Ask anyone else", wrong: ["Write it down", "Repeat it twice", "Wait a year"], source: hadith("bukhari", "202", "Abdullah ibn Umar", "Sahih", "Sa'd ibn Abi Waqqas said: the Prophet ﷺ passed wet hands over his khuffs. Abdullah ibn Umar asked Umar about it, and Umar said yes, and added: whenever Sa'd tells you a hadith from the Prophet ﷺ, do not ask anyone else about it.", "narrates a Hadith from the Prophet, there is no need to ask anyone else about it"), why: "There is no need to ask anyone else about it, Umar said." },
        { q: "Umar told his son to check Sa'd's hadith with others.", tf: false, source: hadith("bukhari", "202", "Abdullah ibn Umar", "Sahih", "Sa'd ibn Abi Waqqas said: the Prophet ﷺ passed wet hands over his khuffs. Abdullah ibn Umar asked Umar about it, and Umar said yes, and added: whenever Sa'd tells you a hadith from the Prophet ﷺ, do not ask anyone else about it.", "narrates a Hadith from the Prophet, there is no need to ask anyone else about it"), why: "No. He said there is no need to ask anyone else." }
      ]
    },
    {
      slug: "abu-sadah",
      title: "The answered dua",
      line: "Sa'd made dua against a false accuser, and it came true.",
      facts: ["Umar sent men to ask about Sa'd in every mosque", "All praised him but one man, Abu Sa'dah", "Sa'd's dua against him came true"],
      source: hadith("bukhari", "755", "Jabir ibn Samurah", "Sahih", "Umar's men asked in every mosque of Kufa and all praised Sa'd until one man, Abu Sa'dah, accused him. Sa'd said: O Allah, if this servant of Yours is lying and stood up to show off, give him a long life, increase his poverty and expose him to trials. Later the man would say: an old man tried by trials; the dua of Sa'd struck me.", "give him a long life, increase his poverty and put him to trials"),
      difficulty: 3,
      questions: [
        { q: "What did the people in Kufa's mosques say about Sa'd?", a: "They praised him", wrong: ["They complained", "They stayed silent", "They asked for Ammar"], why: "They asked in every mosque and all praised him." },
        { q: "What was the kunya of the man who accused Sa'd?", a: "Abu Sa'dah", wrong: ["Abu Sa'id", "Abu Sufyan", "Abu Talhah"], why: "One man, Abu Sa'dah, accused him." },
        { q: "What did Sa'd ask for the man, if he was lying?", a: "Long life, poverty and trials", wrong: ["Sudden death", "Exile from Kufa", "Loss of his horse"], why: "Give him a long life, increase his poverty, expose him to trials." },
        { q: "The man later said the dua of Sa'd had struck him.", tf: true, why: "An old man tried by trials; the dua of Sa'd struck me." }
      ]
    },
    {
      slug: "not-for-weakness",
      title: "Not for weakness",
      line: "Umar said he removed Sa'd not for weakness or betrayal.",
      facts: ["Umar named Sa'd among the six of the shura", "If Sa'd leads, that is good, he said", "Otherwise, let the new caliph seek his help"],
      source: hadith("bukhari", "3700", "Amr ibn Maimun", "Sahih", "Umar named Ali, Uthman, az-Zubayr, Talhah, Sa'd and Abdur-Rahman, and said: if Sa'd becomes the ruler, that is good; otherwise whoever rules should seek his help, for I did not remove him for weakness or dishonesty.", "as I have not dismissed him because of disability or dishonesty"),
      difficulty: 3,
      questions: [
        { q: "Why did Umar say he had removed Sa'd from Kufa?", a: "Not for weakness or betrayal", wrong: ["For weakness", "For taking wealth", "For a lost battle"], why: "I did not remove him for weakness or dishonesty." },
        { q: "What did Umar tell the next caliph about Sa'd?", a: "Seek his help", wrong: ["Keep him away", "Send him to Sham", "Give him the treasury"], why: "Whoever rules should seek his help." },
        { q: "In which year did Umar remove Sa'd from Kufa?", a: "The year 21", wrong: ["The year 15", "The year 35", "The year 9"], source: siyar(1, 117, "Sa'd ibn Abi Waqqas", "Khalifah ibn Khayyat: the battle of al-Qadisiyyah was in the year 15, with Sa'd leading the Muslims. In the year 21 the people of Kufa complained about their governor Sa'd to Umar, and he removed him.", "وفي سنة إحدى وعشرين شكا أهل الكوفة سعدا أميرهم إلى عمر، فعزله"), why: "In the year 21 the people of Kufa complained, and Umar removed him." },
        { q: "Umar said: if Sa'd becomes the ruler, that is good.", tf: true, why: "If Sa'd becomes the ruler, that is good." }
      ]
    },
    {
      slug: "shura",
      title: "One of the six",
      line: "In the shura, Sa'd gave his share to Abdur-Rahman ibn Awf.",
      facts: ["Umar left the choice to six Companions", "Abdur-Rahman said: narrow it to three of you", "Sa'd gave his right to Abdur-Rahman"],
      source: hadith("bukhari", "3700", "Amr ibn Maimun", "Sahih", "After Umar was buried, the six met. Abdur-Rahman said: reduce it to three of you. Az-Zubayr gave his right to Ali, Talhah to Uthman, and Sa'd to Abdur-Rahman ibn Awf.", "Reduce the candidates for rulership to three of you"),
      difficulty: 3,
      questions: [
        { q: "To whom did Sa'd give his right in the shura?", a: "Abdur-Rahman ibn Awf", wrong: ["Uthman", "Ali", "Talhah"], why: "Sa'd gave his right to Abdur-Rahman ibn Awf." },
        { q: "How many did Abdur-Rahman ask to narrow the choice to?", a: "Three", wrong: ["Two", "Four", "One"], why: "Reduce it to three of you." },
        { q: "How many Companions were in Umar's shura?", a: "Six", wrong: ["Four", "Ten", "Twelve"], source: siyar(1, 93, "Sa'd ibn Abi Waqqas", "The commander, Abu Ishaq al-Qurashi az-Zuhri of Makkah: one of the ten, one of the first to Islam, at Badr and al-Hudaybiyah, and one of the six of the shura. He has fifteen hadith in both Sahihs, five in Bukhari alone and eighteen in Muslim alone. Ibn Umar, Aishah, Ibn Abbas and his children Amir, Umar, Muhammad, Mus'ab, Ibrahim and Aishah narrated from him.", "وأحد الستة أهل الشورى"), why: "Sa'd was one of the six of the shura." },
        { q: "Talhah gave his right to Uthman in the shura.", tf: true, why: "Talhah gave his right to Uthman." }
      ]
    },
    {
      slug: "hidden-servant",
      title: "With his camels",
      line: "Sa'd lived quietly with his camels, far from the disputes.",
      facts: ["His son Umar found him among his camels", "Sa'd told him to be quiet", "Allah loves the God-fearing, content, hidden servant"],
      source: hadith("muslim", "2965", "Amir ibn Sa'd", "Sahih", "Sa'd was with his camels when his son Umar came and said: you stay with your camels and sheep while people dispute over rule? Sa'd struck his chest and said: be quiet. I heard the Messenger of Allah ﷺ say: Allah loves the servant who is God-fearing, free of need, and hidden.", "Allah loves the servant who is God-conscious and is free from want and is hidden"),
      difficulty: 3,
      questions: [
        { q: "Where was Sa'd when his son Umar came to him?", a: "Among his camels", wrong: ["In the mosque of Kufa", "In the market", "At the Kaaba"], why: "Sa'd was with his camels when his son came." },
        { q: "Which servant did Sa'd say Allah loves?", a: "The God-fearing, content, hidden one", wrong: ["The famous and strong", "The one who rules", "The richest one"], why: "Allah loves the servant who is God-fearing, free of need and hidden." },
        { q: "What did Sa'd tell his son?", a: "Be quiet", wrong: ["Go to Kufa", "Bring my sword", "Call the people"], why: "Sa'd struck his chest and said: be quiet." },
        { q: "Sa'd chose a quiet life away from the people's disputes.", tf: true, why: "He stayed with his camels and quoted the hidden servant hadith." }
      ]
    },
    {
      slug: "his-students",
      title: "Those who learned from him",
      line: "Ibn Umar, Aishah and Ibn Abbas narrated from Sa'd.",
      facts: ["Companions narrated from him too", "His sons Amir, Mus'ab and Ibrahim narrated", "So did his daughter Aishah bint Sa'd"],
      source: siyar(1, 93, "Sa'd ibn Abi Waqqas", "The commander, Abu Ishaq al-Qurashi az-Zuhri of Makkah: one of the ten, one of the first to Islam, at Badr and al-Hudaybiyah, and one of the six of the shura. He has fifteen hadith in both Sahihs, five in Bukhari alone and eighteen in Muslim alone. Ibn Umar, Aishah, Ibn Abbas and his children Amir, Umar, Muhammad, Mus'ab, Ibrahim and Aishah narrated from him.", "حدث عنه: ابن عمر، وعائشة، وابن عباس"),
      difficulty: 2,
      questions: [
        { q: "Which of these Companions narrated from Sa'd?", a: "Ibn Abbas", wrong: ["Hamzah", "Mus'ab ibn Umayr", "Ja'far ibn Abi Talib"], why: "Ibn Umar, Aishah and Ibn Abbas narrated from him." },
        { q: "Which of these women narrated from Sa'd?", a: "Aishah", wrong: ["Khadijah", "Fatimah", "Zaynab bint Khuzaymah"], why: "Ibn Umar, Aishah and Ibn Abbas narrated from him." },
        { q: "Which of these is a son of Sa'd who narrated from him?", a: "Amir ibn Sa'd", wrong: ["Salim ibn Abdullah", "Nafi' the freedman", "Ikrimah"], why: "His sons Amir, Umar, Muhammad, Mus'ab and Ibrahim." },
        { q: "Only his family narrated from Sa'd.", tf: false, why: "Ibn Umar, Aishah and Ibn Abbas narrated from him too." }
      ]
    },
    {
      slug: "his-hadith",
      title: "His hadith",
      line: "Sa'd has fifteen hadith in both Sahihs, says adh-Dhahabi.",
      facts: ["Fifteen are in both Bukhari and Muslim", "Five in Bukhari alone, eighteen in Muslim alone", "Two hundred and seventy in Baqi's Musnad"],
      source: siyar(1, 93, "Sa'd ibn Abi Waqqas", "The commander, Abu Ishaq al-Qurashi az-Zuhri of Makkah: one of the ten, one of the first to Islam, at Badr and al-Hudaybiyah, and one of the six of the shura. He has fifteen hadith in both Sahihs, five in Bukhari alone and eighteen in Muslim alone. Ibn Umar, Aishah, Ibn Abbas and his children Amir, Umar, Muhammad, Mus'ab, Ibrahim and Aishah narrated from him.", "وانفرد له البخاري بخمسة أحاديث، ومسلم بثمانية عشر حديثا"),
      difficulty: 3,
      questions: [
        { q: "How many of Sa'd's hadith are in both Sahihs?", a: "Fifteen", wrong: ["Five", "Fifty", "One hundred"], why: "He has fifteen hadith in both Sahihs." },
        { q: "How many hadith of Sa'd are in Muslim alone?", a: "Eighteen", wrong: ["Two", "Eighty", "Forty"], why: "Eighteen in Muslim alone." },
        { q: "How many hadith of Sa'd are in the Musnad of Baqi ibn Makhlad?", a: "Two hundred and seventy", wrong: ["Twenty-seven", "Seven hundred", "Two thousand"], source: siyar(1, 124, "Sa'd ibn Abi Waqqas", "Adh-Dhahabi: Sa'd has two hundred and seventy hadith in the Musnad of Baqi ibn Makhlad, thirty-eight of them in the Sahih.", "مائتان وسبعون حديثا"), why: "Two hundred and seventy hadith in Baqi's Musnad." },
        { q: "Bukhari alone has five hadith of Sa'd.", tf: true, why: "Five in Bukhari alone." }
      ]
    },
    {
      slug: "head-in-lap",
      title: "Do not weep",
      line: "Dying, Sa'd told his son: I am of the people of Paradise.",
      facts: ["His head lay in his son Mus'ab's lap", "Mus'ab wept to see him so", "Sa'd: do not weep, I am of the people of Paradise"],
      source: siyar(1, 122, "Sa'd ibn Abi Waqqas", "Mus'ab ibn Sa'd: my father's head was in my lap as he was dying, and I wept. He said: do not weep, for Allah will never punish me, and I am of the people of Paradise.", "لا تبك، فإن الله لا يعذبني أبدا، وإني من أهل الجنة"),
      difficulty: 2,
      questions: [
        { q: "Whose lap held Sa'd's head as he was dying?", a: "His son Mus'ab's", wrong: ["His wife's", "Aishah's", "Ibn Umar's"], source: siyar(1, 122, "Sa'd ibn Abi Waqqas", "Mus'ab ibn Sa'd: my father's head was in my lap as he was dying, and I wept. He said: do not weep, for Allah will never punish me, and I am of the people of Paradise.", "كان رأس أبي في حجري، وهو يقضي، فبكيت"), why: "My father's head was in my lap as he was dying." },
        { q: "What did Sa'd tell his weeping son?", a: "Do not weep", wrong: ["Call the people", "Bring a doctor", "Read to me"], why: "Do not weep, for Allah will never punish me." },
        { q: "Among which people did Sa'd say he was?", a: "The people of Paradise", wrong: ["The people of Kufa", "The people of the bench", "The people of Badr only"], why: "I am of the people of Paradise." },
        { q: "Sa'd trusted the glad news the Prophet ﷺ gave him.", tf: true, why: "He was one of the ten given glad news of Paradise." }
      ]
    },
    {
      slug: "last-muhajir",
      title: "The last of the Muhajirun",
      line: "Sa'd was the last Muhajir to die, in the year 55.",
      facts: ["He died in his palace at al-Aqiq", "Al-Aqiq is seven miles from Madinah", "He was carried to Madinah for burial"],
      source: siyar(1, 123, "Sa'd ibn Abi Waqqas", "Amir ibn Sa'd: Sa'd was the last of the Muhajirun to die. Al-Mada'ini, Abu Ubaydah and others: he died in the year 55.", "كان سعد آخر المهاجرين وفاة"),
      difficulty: 2,
      questions: [
        { q: "Sa'd was the last of which group to die?", a: "The Muhajirun", wrong: ["The Ansar", "The people of Kufa", "The archers"], why: "Sa'd was the last of the Muhajirun to die." },
        { q: "In which year did Sa'd die, per al-Mada'ini and others?", a: "The year 55", wrong: ["The year 11", "The year 32", "The year 70"], source: siyar(1, 123, "Sa'd ibn Abi Waqqas", "Amir ibn Sa'd: Sa'd was the last of the Muhajirun to die. Al-Mada'ini, Abu Ubaydah and others: he died in the year 55.", "توفي سنة خمس وخمسين"), why: "Al-Mada'ini and others: he died in the year 55." },
        { q: "Where did Sa'd die?", a: "His palace at al-Aqiq", wrong: ["The mosque of Kufa", "Makkah", "Al-Mada'in"], source: siyar(1, 97, "Sa'd ibn Abi Waqqas", "Sa'd died in his palace at al-Aqiq, seven miles from Madinah, and was carried to Madinah.", "توفي بالعقيق في قصره، على سبعة أميال من المدينة"), why: "He died in his palace at al-Aqiq, seven miles from Madinah." },
        { q: "Sa'd's body was carried to Madinah after he died.", tf: true, why: "He was carried to Madinah." }
      ]
    },
    {
      slug: "janazah",
      title: "Prayed over in the mosque",
      line: "Aishah had Sa'd's bier brought into the mosque to pray for him.",
      facts: ["The wives of the Prophet ﷺ asked for it", "Some people objected", "Aishah: he ﷺ prayed over Suhayl in the mosque"],
      source: hadith("muslim", "973a", "Abbad ibn Abdullah", "Sahih", "Aishah ordered that the bier of Sa'd ibn Abi Waqqas be brought into the mosque so she could pray for him. People objected. She said: how quickly people forget that the Messenger of Allah ﷺ prayed the funeral prayer of Suhayl ibn al-Bayda only in the mosque.", "to be brought into the mosque so that she should pray for him"),
      difficulty: 2,
      questions: [
        { q: "Who had Sa'd's bier brought into the mosque?", a: "Aishah", wrong: ["Marwan", "His son Amir", "Ibn Umar"], why: "Aishah ordered the bier be brought into the mosque." },
        { q: "Why did Aishah want Sa'd's bier in the mosque?", a: "To pray for him", wrong: ["To bury him there", "To show the people", "To read his will"], why: "So that she could pray for him." },
        { q: "Whose funeral did the Prophet ﷺ pray in the mosque, Aishah said?", a: "Suhayl ibn al-Bayda", wrong: ["Hamzah", "An-Najashi", "Ja'far ibn Abi Talib"], why: "He ﷺ prayed over Suhayl ibn al-Bayda in the mosque." },
        { q: "Everyone agreed at once when the bier was brought in.", tf: false, why: "People objected, and Aishah answered them." }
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
      slug: "keeper-of-the-fire",
      title: "Keeper of the fire",
      line: "Salman grew up near Isfahan, keeping his people's fire alight.",
      facts: ["His village: Jayy, near Isfahan", "His father was the village chief", "He never let the fire die down"],
      source: siyar(1, 506, "Salman al-Farisi", "Salman told Ibn Abbas: I was a Persian from Isfahan, from a village called Jayy, where my father was the chief. He loved me more than anyone and kept me at home like a girl is kept. I worked hard in the fire religion until I was the one who kept the fire lit, never letting it die down for an hour.", "وكان أبي دهقانها، وكنت أحب خلق الله إليه"),
      difficulty: 1,
      questions: [
        { q: "Near which city did Salman grow up?", a: "Isfahan", wrong: ["Damascus", "Makkah", "Baghdad"], why: "I was a Persian from Isfahan, from a village called Jayy, Salman said." },
        { q: "What was Salman's father in their village?", a: "Its chief", wrong: ["Its blacksmith", "Its poet", "Its shepherd"], why: "My father was the dihqan, the chief of the village, Salman said." },
        { q: "What was Salman's task in his people's fire religion?", a: "Keeping the fire burning", wrong: ["Reading their book", "Leading their army", "Selling their goods"], why: "He kept the fire lit and never let it die down for an hour." },
        { q: "Salman's father loved him so much that he kept him at home.", tf: true, why: "He loved me most and kept me in his house, Salman said." }
      ]
    },
    {
      slug: "the-church",
      title: "Prayers in a church",
      line: "Salman heard Christians praying and liked it over fire worship.",
      facts: ["He stayed with them until sunset", "They said: the religion began in Sham", "His father put iron on his feet"],
      source: siyar(1, 507, "Salman al-Farisi", "His father sent him to their farm. On the way Salman passed a church, heard the people praying, went in and liked their prayer. He stayed until sunset and asked where the religion came from; they said Sham. When he told his father that it was better than their religion, his father feared for him, chained his feet and kept him in the house.", "فوالله ما تركتهم حتى غربت الشمس"),
      difficulty: 1,
      questions: [
        { q: "Where was Salman going when he passed the church?", a: "To his father's farm", wrong: ["To the market", "To a wedding", "To the fire temple"], why: "His father was busy building, so he sent Salman to see to the farm." },
        { q: "How long did Salman stay with the praying Christians?", a: "Until the sun set", wrong: ["One hour", "Three days", "Until noon"], why: "By Allah, I did not leave them until the sun set, Salman said." },
        { q: "Where did they say their religion came from?", a: "Sham", wrong: ["Egypt", "Yemen", "Persia"], why: "Salman asked where its root was, and they said: in Sham." },
        { q: "What did Salman's father do when Salman praised that religion?", a: "Put iron on his feet", wrong: ["Sent him to Sham", "Gave him a gift", "Made him a chief"], why: "He feared for me, chained my feet and kept me in his house, Salman said." }
      ]
    },
    {
      slug: "to-sham",
      title: "Off to Sham",
      line: "Salman threw off his chains and left with a caravan for Sham.",
      facts: ["The Christians sent word of a caravan", "He went with traders from Sham", "He asked to serve the bishop"],
      source: siyar(1, 507, "Salman al-Farisi", "Salman sent word to the Christians: when traders come from Sham, tell me. When the caravan was about to go home, they told him. He threw the iron off his feet and went with them to Sham. There he asked who was best in that religion; they said the bishop, so he asked to serve him, learn from him and pray with him.", "فألقيت الحديد من رجلي، ثم خرجت معهم حتى قدمت الشام"),
      difficulty: 2,
      questions: [
        { q: "How did Salman learn that a caravan from Sham had come?", a: "The Christians told him", wrong: ["His father told him", "He saw it from the roof", "A dream showed him"], why: "He had asked them to tell him when traders came from Sham." },
        { q: "What did Salman do with the iron on his feet?", a: "Threw it off", wrong: ["Sold it", "Wore it to Sham", "Gave it to his father"], why: "I threw the iron off my feet and went with them, Salman said." },
        { q: "In Sham, whom did Salman ask to serve?", a: "The bishop of the church", wrong: ["The governor", "A rich merchant", "A soldier"], why: "They said the best of them was the bishop, so Salman went to him." },
        { q: "Salman asked the bishop to let him serve, learn and pray with him.", tf: true, why: "I want to be with you, serve you, learn from you and pray with you, he said." }
      ]
    },
    {
      slug: "two-bishops",
      title: "Two bishops",
      line: "The first bishop hid the charity; the next one was truly good.",
      facts: ["He hid seven jars of gold and silver", "Salman showed the people his store", "Salman loved the next bishop dearly"],
      source: siyar(1, 508, "Salman al-Farisi", "The bishop told people to give charity, then kept it for himself and gave nothing to the poor, until he had seven jars of gold and silver. When he died, Salman showed the people the jars, and they would not bury him with honour. The man they put in his place was devoted day and night and wanted nothing of this world; Salman loved him more than anything before.", "حتى جمع سبع قلال من ذهب وورق"),
      difficulty: 2,
      questions: [
        { q: "What did the first bishop do with the charity?", a: "Kept it for himself", wrong: ["Gave it to the poor", "Built a church with it", "Sent it to Rome"], why: "He hoarded it and gave nothing to the poor, Salman said." },
        { q: "How many jars of gold and silver had the bishop stored?", a: "Seven", wrong: ["Three", "Ten", "Forty"], why: "He gathered seven jars of gold and silver, Salman said." },
        { q: "Who showed the people where the bishop hid his store?", a: "Salman", wrong: ["The new bishop", "A thief", "His servant"], why: "Salman showed them the place of the seven full jars." },
        { q: "Salman loved the bishop who came next more than anything before him.", tf: true, why: "I never loved anything as I loved him, Salman said of the second bishop." }
      ]
    },
    {
      slug: "teacher-to-teacher",
      title: "From teacher to teacher",
      line: "Each dying teacher sent Salman on to the next good man.",
      facts: ["Sham, then Mosul", "Then Nusaybin", "Then Amuriyah, in the land of Rum"],
      source: siyar(1, 508, "Salman al-Farisi", "When the good bishop was dying, Salman asked whom to go to. He said: I know only a man in Mosul. Salman stayed with him until his death, and he sent him to a man in Nusaybin, who at his death sent him to a man of Amuriyah in the land of the Romans.", "ما أعلمه إلا رجلا بالموصل"),
      difficulty: 2,
      questions: [
        { q: "To whom did the good bishop of Sham send Salman?", a: "A man in Mosul", wrong: ["A man in Makkah", "A man in Persia", "A man in Egypt"], why: "I know only a man in Mosul, go to him, the bishop said." },
        { q: "Where did the man of Mosul send Salman?", a: "Nusaybin", wrong: ["Baghdad", "Jerusalem", "Aden"], why: "I know only a man in Nusaybin, the man of Mosul said." },
        { q: "In which land was Amuriyah, the town of his last teacher?", a: "The land of the Romans", wrong: ["Persia", "Abyssinia", "Yemen"], why: "He sent him to a man of Amuriyah in the land of Rum." },
        { q: "Salman stayed with each teacher until that teacher died.", tf: true, why: "Each time he stayed until death came, then asked whom to go to next." }
      ]
    },
    {
      slug: "the-signs",
      title: "Signs of a coming prophet",
      line: "His last teacher told Salman the signs of a prophet to come.",
      facts: ["Sent from the Haram", "He moves to a land of palms", "He eats a gift, not charity"],
      source: siyar(1, 509, "Salman al-Farisi", "The man of Amuriyah said: I know no one left on our way, but the time of a prophet is near. He will be sent from the Haram and move to a land of palms between two lava fields. His signs are clear: the seal of prophethood between his shoulders, and he eats a gift but not charity.", "بين كتفيه خاتم النبوة، يأكل الهدية، ولا يأكل الصدقة"),
      difficulty: 3,
      questions: [
        { q: "From where would the coming prophet be sent, the teacher said?", a: "From the Haram", wrong: ["From Rome", "From Persia", "From Egypt"], why: "A prophet will be sent from the Haram, the man of Amuriyah said." },
        { q: "To what land would that prophet move?", a: "A land of palms between two lava fields", wrong: ["A land of snow", "An island in the sea", "A city of towers"], why: "He moves to a salty land of palms between two harrahs, he said." },
        { q: "What would be between the prophet's shoulders?", a: "The seal of prophethood", wrong: ["A scar from battle", "A written name", "A silver ring"], why: "Between his shoulders is the seal of prophethood, the teacher said." },
        { q: "Which would that prophet eat, a gift or charity?", a: "A gift, not charity", wrong: ["Charity, not a gift", "Both of them", "Neither of them"], why: "He eats a gift and does not eat charity, the teacher said." }
      ]
    },
    {
      slug: "sold-at-wadi-al-qura",
      title: "Sold at Wadi al-Qura",
      line: "Traders of Kalb broke their word and sold Salman as a slave.",
      facts: ["He paid them all he had", "A man of Qurayzah bought him", "He knew Madinah from its signs"],
      source: siyar(1, 509, "Salman al-Farisi", "Salman gave traders of Kalb all he had to take him to Arabia. At Wadi al-Qura they wronged him and sold him as a slave to a Jewish man. Then a man of Banu Qurayzah bought him and took him to Madinah, and as soon as Salman saw it he knew it was the land he had been told of.", "حتى إذا جاؤوا بي وادي القرى ظلموني"),
      difficulty: 2,
      questions: [
        { q: "What did Salman pay the traders of Kalb to take him?", a: "All that he owned", wrong: ["Nothing at all", "A sack of gold", "His father's sword"], why: "He gave them his small flock and herd so they would carry him." },
        { q: "Where did the traders wrong Salman and sell him?", a: "At Wadi al-Qura", wrong: ["In Makkah", "In Damascus", "In Ta'if"], why: "When they brought me to Wadi al-Qura they wronged me, Salman said." },
        { q: "Who bought Salman next and took him to Madinah?", a: "A man of Banu Qurayzah", wrong: ["A man of Quraysh", "A Persian trader", "A Roman soldier"], why: "A man of Banu Qurayzah bought him and took him to Madinah." },
        { q: "When Salman saw Madinah, he knew it from the signs.", tf: true, why: "As soon as I saw it, I knew it from what I was told, Salman said." }
      ]
    },
    {
      slug: "news-at-quba",
      title: "News at Quba",
      line: "At work in a palm, Salman heard of the Prophet ﷺ at Quba.",
      facts: ["People gathered at Quba", "Salman shook all over", "His master struck him"],
      source: siyar(1, 509, "Salman al-Farisi", "Salman was up a palm working for his master when a cousin came and said: the Ansar are gathered at Quba around a man from Makkah who says he is a prophet. Salman shook so much he thought he would fall on his master. He climbed down asking about the news, and his master struck him and told him to get back to work.", "حتى ظننت لأسقطن على صاحبي"),
      difficulty: 2,
      questions: [
        { q: "Where were people gathered around the man from Makkah?", a: "At Quba", wrong: ["At Badr", "At Uhud", "At Khaybar"], why: "They are gathered at Quba around a man from Makkah, the cousin said." },
        { q: "How did Salman feel when he heard the news?", a: "He shook so much he nearly fell", wrong: ["He laughed aloud", "He felt nothing", "He fell asleep"], why: "A shiver took me, until I thought I would fall on my master, Salman said." },
        { q: "What did Salman's master do when Salman asked about it?", a: "Struck him hard", wrong: ["Set him free", "Took him to Quba", "Gave him food"], why: "My master raised his hand and struck me hard, Salman said." },
        { q: "Salman's master told him to mind his own work.", tf: true, why: "What is this to you? Get on with your work, his master said." }
      ]
    },
    {
      slug: "charity-and-gift",
      title: "Charity, then a gift",
      line: "Salman tested two signs: charity first, then a gift.",
      facts: ["At Quba he brought charity", "In Madinah he brought a gift", "Two signs, Salman said to himself"],
      source: siyar(1, 510, "Salman al-Farisi", "In the evening Salman took some food to the Prophet ﷺ at Quba and said: this is charity. He ﷺ held back and told his companions to eat. Later in Madinah Salman brought more and said: I saw you do not eat charity, and this is a gift. He ﷺ ate, and his companions ate. Salman said to himself: that is two signs.", "إني قد رأيتك لا تأكل الصدقة، وهذه هدية"),
      difficulty: 2,
      questions: [
        { q: "What did the Prophet ﷺ do with the charity Salman brought?", a: "Gave it to his companions", wrong: ["Ate it all", "Threw it away", "Sent it back to him"], why: "He held back and told his companions: eat." },
        { q: "What did Salman bring the next time, in Madinah?", a: "A gift", wrong: ["More charity", "A letter", "A sword"], why: "I saw you do not eat charity, and this is a gift, Salman said." },
        { q: "Who ate from Salman's gift?", a: "He ﷺ and his companions", wrong: ["Only his companions", "No one at all", "Only Salman"], why: "The Messenger of Allah ﷺ ate, and his companions ate." },
        { q: "He ﷺ ate from the charity Salman brought at Quba.", tf: false, why: "He held back from the charity and told his companions to eat it." }
      ]
    },
    {
      slug: "the-seal",
      title: "The seal of prophethood",
      line: "Salman saw the seal of prophethood and wept as he kissed it.",
      facts: ["He ﷺ was following a funeral", "He let his cloak fall from his back", "Slavery kept Salman from Badr and Uhud"],
      source: siyar(1, 510, "Salman al-Farisi", "Salman came while the Prophet ﷺ was following a funeral and walked round to look at his back. He ﷺ knew what Salman was looking for and let his cloak fall from his back. Salman saw the seal, knew it, and bent over it kissing it and weeping. Then he told his story. Being a slave, he missed Badr and Uhud.", "فنظرت إلى الخاتم، فعرفته، فانكببت عليه أقبله وأبكي"),
      difficulty: 3,
      questions: [
        { q: "Where was the Prophet ﷺ when Salman looked for the seal?", a: "Following a funeral", wrong: ["In the masjid", "At the market", "On a journey"], why: "I came while he was following a funeral among his companions, Salman said." },
        { q: "What did he ﷺ do when he saw Salman looking?", a: "Let his cloak fall from his back", wrong: ["Turned to face him", "Walked away", "Called for Bilal"], why: "He knew what I sought, so he let his cloak drop from his back, Salman said." },
        { q: "What did Salman do when he saw the seal?", a: "Kissed it and wept", wrong: ["Ran home", "Laughed aloud", "Said nothing"], why: "I bent over it, kissing it and weeping, Salman said." },
        { q: "Which battles did Salman miss while still a slave?", a: "Badr and Uhud", wrong: ["Khandaq and Khaybar", "Hunayn and Tabuk", "Makkah and Ta'if"], why: "Slavery kept Salman busy until he missed Badr and Uhud." }
      ]
    },
    {
      slug: "three-hundred-palms",
      title: "Three hundred palms",
      line: "The Prophet ﷺ planted 300 young palms to free Salman.",
      facts: ["He ﷺ said: help your brother", "Friends gave 30, 20 or 15 shoots each", "Not one shoot died"],
      source: siyar(1, 511, "Salman al-Farisi", "Salman agreed with his master to plant 300 palms and pay forty uqiyah. The Prophet ﷺ told his companions: help your brother. They gave young palms, thirty, twenty or fifteen each, until there were 300. Salman dug the holes, and he ﷺ set each one in the ground with his own hand. By the One in whose hand is Salman's soul, not one of them died.", "فوالذي نفس سلمان بيده، ما ماتت منها ودية واحدة"),
      difficulty: 2,
      questions: [
        { q: "How many young palms did Salman agree to plant for his master?", a: "300", wrong: ["30", "100", "1,000"], why: "He made his deal of freedom for three hundred palms, Salman said." },
        { q: "What did he ﷺ tell his companions about Salman?", a: "Help your brother", wrong: ["Leave him be", "Buy him yourselves", "Wait for next year"], why: "Help your brother, he ﷺ told his companions." },
        { q: "Who set the young palms in the ground?", a: "He ﷺ, with his own hand", wrong: ["Salman alone", "Salman's master", "The Ansar's children"], why: "Salman dug, and he ﷺ placed each shoot with his own hand." },
        { q: "Some of the young palms died that year.", tf: false, why: "By the One who holds my soul, not one of them died, Salman said." }
      ]
    },
    {
      slug: "gold-like-an-egg",
      title: "Gold like an egg",
      line: "A lump of gold like an egg paid Salman's last debt.",
      facts: ["He still owed forty uqiyah", "He ﷺ said: Allah will pay it for you", "Free, he was at al-Khandaq"],
      source: siyar(1, 511, "Salman al-Farisi", "The palms were paid but the money was left. Gold the size of a hen's egg was brought to the Prophet ﷺ from a campaign, and he said: take it and pay what you owe. Salman asked: how far will this go? He ﷺ said: take it, Allah will pay your debt with it. Salman weighed out forty uqiyah from it, was set free, and was at al-Khandaq as a free man, then missed no battle with him.", "بمثل بيضة دجاجة من ذهب"),
      difficulty: 3,
      questions: [
        { q: "Besides the palms, how much did Salman still owe?", a: "Forty uqiyah", wrong: ["Four uqiyah", "Ten camels", "A house"], why: "His deal was 300 palms and forty uqiyah, Salman said." },
        { q: "How big was the gold he ﷺ gave Salman?", a: "Like a hen's egg", wrong: ["Like a date stone", "Like a man's fist", "Like a small coin"], why: "Gold like a hen's egg was brought from one of the campaigns." },
        { q: "Salman feared it was too little. What did he ﷺ say?", a: "Allah will pay your debt with it", wrong: ["Then sell it", "Ask Abu Bakr for more", "Keep it for later"], why: "Take it, for Allah will pay it off for you, he ﷺ said." },
        { q: "Which battle was Salman's first as a free man?", a: "Al-Khandaq", wrong: ["Badr", "Uhud", "Khaybar"], why: "I was at al-Khandaq as a free man, then missed no battle, Salman said." }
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
      slug: "even-the-smallest-things",
      title: "Taught even the smallest things",
      line: "Told the Prophet ﷺ taught them everything, Salman said: yes.",
      facts: ["Some said: he teaches you even the toilet", "Salman answered with pride: yes", "Do not face the qiblah there"],
      source: hadith("abudawud", "7", "Salman al-Farisi", "Sahih (Al-Albani)", "It was said to Salman: your Prophet teaches you everything, even about relieving yourselves. He said: yes. He forbade us to face the qiblah when relieving ourselves, to clean with the right hand, to clean with less than three stones, or to clean with dung or bone.", "Your Prophet teaches you everything, even about excrement"),
      difficulty: 2,
      questions: [
        { q: "What was said to Salman about the Prophet ﷺ?", a: "He teaches you everything", wrong: ["He teaches only the Quran", "He teaches only the rich", "He teaches only in Makkah"], source: hadith("abudawud", "7", "Salman al-Farisi", "Sahih (Al-Albani)", "It was said to Salman: your Prophet teaches you everything, even about relieving yourselves. He said: yes. He forbade us to face the qiblah when relieving ourselves, to clean with the right hand, to clean with less than three stones, or to clean with dung or bone.", "Your Prophet teaches you everything, even about excrement"), why: "Your Prophet teaches you everything, even about the toilet." },
        { q: "How did Salman answer them?", a: "Yes, and he named what was taught", wrong: ["He stayed silent", "He said they were wrong", "He walked away angry"], source: hadith("abudawud", "7", "Salman al-Farisi", "Sahih (Al-Albani)", "It was said to Salman: your Prophet teaches you everything, even about relieving yourselves. He said: yes. He forbade us to face the qiblah when relieving ourselves, to clean with the right hand, to clean with less than three stones, or to clean with dung or bone.", "He has forbidden us to face the qiblah at the time of easing or urinating"), why: "He said yes, and then listed what they were taught." },
        { q: "Which way must one not face when relieving oneself?", a: "The qiblah", wrong: ["The sunrise", "The mountains", "The market"], source: hadith("abudawud", "7", "Salman al-Farisi", "Sahih (Al-Albani)", "It was said to Salman: your Prophet teaches you everything, even about relieving yourselves. He said: yes. He forbade us to face the qiblah when relieving ourselves, to clean with the right hand, to clean with less than three stones, or to clean with dung or bone.", "He has forbidden us to face the qiblah at the time of easing or urinating"), why: "He forbade us to face the qiblah at the time of easing." },
        { q: "Which hand must not be used for cleaning?", a: "The right hand", wrong: ["The left hand", "Either hand", "Both hands"], source: hadith("abudawud", "7", "Salman al-Farisi", "Sahih (Al-Albani)", "It was said to Salman: your Prophet teaches you everything, even about relieving yourselves. He said: yes. He forbade us to face the qiblah when relieving ourselves, to clean with the right hand, to clean with less than three stones, or to clean with dung or bone.", "and cleansing with right hand, and cleansing with less than three stones"), why: "He forbade cleaning with the right hand." },
        { q: "How many stones at least, if stones are used?", a: "Three", wrong: ["One", "Two", "Seven"], source: hadith("abudawud", "7", "Salman al-Farisi", "Sahih (Al-Albani)", "It was said to Salman: your Prophet teaches you everything, even about relieving yourselves. He said: yes. He forbade us to face the qiblah when relieving ourselves, to clean with the right hand, to clean with less than three stones, or to clean with dung or bone.", "and cleansing with right hand, and cleansing with less than three stones"), why: "He forbade cleaning with less than three stones." },
        { q: "Dung and bone must not be used for cleaning.", tf: true, source: hadith("abudawud", "7", "Salman al-Farisi", "Sahih (Al-Albani)", "It was said to Salman: your Prophet teaches you everything, even about relieving yourselves. He said: yes. He forbade us to face the qiblah when relieving ourselves, to clean with the right hand, to clean with less than three stones, or to clean with dung or bone.", "cleansing with less than three stones, or cleansing with dung or bone"), why: "Yes. He forbade cleaning with dung or bone." }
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
    },
    {
      slug: "four-to-learn-from",
      title: "Four to learn from",
      line: "Dying, Mu'adh named Salman among four men to learn from.",
      facts: ["Told by Yazid ibn Umayrah", "Also named: Abu ad-Darda", "And Ibn Mas'ud, and Abdullah ibn Salam"],
      source: hadith("tirmidhi", "3804", "Yazid ibn Umayrah", "Sahih (Al-Albani)", "When death came to Mu'adh ibn Jabal, people asked him for advice. He said: knowledge and faith stay in their place; whoever seeks them will find them. Seek knowledge from four men: Abu ad-Darda, Salman al-Farisi, Abdullah ibn Mas'ud and Abdullah ibn Salam.", "Indeed, knowledge and faith are at their place, whoever desires them shall find them"),
      difficulty: 3,
      questions: [
        { q: "Who, as he was dying, told people to seek knowledge from Salman?", a: "Mu'adh ibn Jabal", wrong: ["Umar ibn al-Khattab", "Abu Bakr", "Anas ibn Malik"], why: "When death came to Mu'adh ibn Jabal, he named four teachers." },
        { q: "How many teachers did Mu'adh name?", a: "Four", wrong: ["Two", "Seven", "Ten"], why: "Seek knowledge from four men, Mu'adh said." },
        { q: "Which of these did Mu'adh also name with Salman?", a: "Ibn Mas'ud", wrong: ["Khalid ibn al-Walid", "Abu Sufyan", "Amr ibn al-As"], why: "Abu ad-Darda, Salman, Ibn Mas'ud and Abdullah ibn Salam were the four." },
        { q: "Mu'adh said knowledge and faith can still be found by whoever seeks them.", tf: true, why: "Knowledge and faith are in their place; whoever wants them finds them, he said." }
      ]
    },
    {
      slug: "governor-in-a-cloak",
      title: "A governor in one cloak",
      line: "Leading thirty thousand, Salman gave away all he was paid.",
      facts: ["His stipend: five thousand", "Half his cloak was his mat", "He ate from his own handwork"],
      source: siyar(1, 547, "Salman al-Farisi", "Al-Hasan said: Salman's stipend was five thousand, and he was over thirty thousand people. He gave the khutbah in one cloak, half of it spread under him and half of it worn. When his stipend came out he gave it away, and he ate from the work of his own hands.", "يخطب في عباءة، يفرش نصفها، ويلبس نصفها"),
      difficulty: 3,
      questions: [
        { q: "What was Salman's stipend as governor, al-Hasan said?", a: "Five thousand", wrong: ["Five hundred", "Fifty thousand", "Nothing at all"], why: "Salman's stipend was five thousand, al-Hasan said." },
        { q: "How many people was Salman in charge of?", a: "Thirty thousand", wrong: ["Three hundred", "Three thousand", "A million"], why: "He was over thirty thousand people, al-Hasan said." },
        { q: "What did Salman do with his stipend?", a: "Gave it all away", wrong: ["Saved it", "Built a house", "Bought horses"], why: "When his stipend came out he spent it all on others, al-Hasan said." },
        { q: "Salman ate from the stipend he was paid as governor.", tf: false, why: "He gave his stipend away and ate from the work of his own hands." }
      ]
    },
    {
      slug: "walking-to-sham",
      title: "Walking to Sham",
      line: "Salman walked from al-Mada'in to Sham to visit Abu ad-Darda.",
      facts: ["Told by Umm ad-Darda in Al-Adab al-Mufrad 346", "He came on foot in plain clothes", "The real good is in the Hereafter"],
      source: hadith("adab", "346", "Umm ad-Darda", "Hasan (Al-Albani)", "Umm ad-Darda said: Salman came from al-Mada'in to Sham to visit us on foot, wearing a plain cloak and trousers. Ibn Shawdhab said: Salman was seen with his head shaved and his ears showing. He was told: you have made yourself look plain. He said: the real good is the good of the Hereafter.", "to Syria to visit us on foot wearing a shirt"),
      difficulty: 3,
      questions: [
        { q: "Whom did Salman walk to Sham to visit?", a: "Abu ad-Darda's family", wrong: ["The governor of Sham", "His old teachers", "The army at the frontier"], source: hadith("adab", "346", "Umm ad-Darda", "Hasan (Al-Albani)", "Umm ad-Darda said: Salman came from al-Mada'in to Sham to visit us on foot, wearing a plain cloak and trousers. Ibn Shawdhab said: Salman was seen with his head shaved and his ears showing. He was told: you have made yourself look plain. He said: the real good is the good of the Hereafter.", "to Syria to visit us on foot wearing a shirt"), why: "He came to Sham to visit us, Umm ad-Darda said." },
        { q: "How did Salman travel from al-Mada'in to Sham?", a: "On foot", wrong: ["On a fine horse", "With a big caravan", "By ship"], source: hadith("adab", "346", "Umm ad-Darda", "Hasan (Al-Albani)", "Umm ad-Darda said: Salman came from al-Mada'in to Sham to visit us on foot, wearing a plain cloak and trousers. Ibn Shawdhab said: Salman was seen with his head shaved and his ears showing. He was told: you have made yourself look plain. He said: the real good is the good of the Hereafter.", "to Syria to visit us on foot wearing a shirt"), why: "He came to visit us on foot, she said." },
        { q: "Salman came to Sham dressed in fine silk.", tf: false, source: hadith("adab", "346", "Umm ad-Darda", "Hasan (Al-Albani)", "Umm ad-Darda said: Salman came from al-Mada'in to Sham to visit us on foot, wearing a plain cloak and trousers. Ibn Shawdhab said: Salman was seen with his head shaved and his ears showing. He was told: you have made yourself look plain. He said: the real good is the good of the Hereafter.", "to Syria to visit us on foot wearing a shirt"), why: "No. He came on foot in a plain cloak and trousers." },
        { q: "What did Salman say when told he looked plain?", a: "The real good is the Hereafter's", wrong: ["Looks come back later", "I have no mirror at home", "Plain clothes are cooler"], source: hadith("adab", "346", "Umm ad-Darda", "Hasan (Al-Albani)", "Umm ad-Darda said: Salman came from al-Mada'in to Sham to visit us on foot, wearing a plain cloak and trousers. Ibn Shawdhab said: Salman was seen with his head shaved and his ears showing. He was told: you have made yourself look plain. He said: the real good is the good of the Hereafter.", "The real good is the good of the Next World"), why: "The real good is the good of the Next World, he said." }
      ]
    },
    {
      slug: "the-frontier-guards",
      title: "Cheering the frontier guards",
      line: "Salman found a garrison in hardship and gave them good news.",
      facts: ["Shurahbil ibn as-Simt led the garrison", "His men were in hardship", "Salman told them a hadith on guarding"],
      source: hadith("tirmidhi", "1665", "Salman al-Farisi", "Sahih (Al-Albani)", "Muhammad ibn al-Munkadir said: Salman al-Farisi passed by Shurahbil ibn as-Simt in a garrison where he and his companions were in hardship. He said: shall I tell you a hadith I heard from the Messenger of Allah ﷺ? Guarding the frontier for a day in the cause of Allah is better than fasting a month and standing it in prayer; and whoever dies in it is protected from the trial of the grave, and his deeds keep growing until the Day of Resurrection.", "Salman Al-Farisi passed by Shurahbil bin As-Simt while he was in garrison"),
      difficulty: 3,
      questions: [
        { q: "Whose garrison did Salman pass by?", a: "Shurahbil ibn as-Simt's", wrong: ["Khalid ibn al-Walid's", "Sa'd ibn Abi Waqqas's", "Amr ibn al-As's"], source: hadith("tirmidhi", "1665", "Salman al-Farisi", "Sahih (Al-Albani)", "Muhammad ibn al-Munkadir said: Salman al-Farisi passed by Shurahbil ibn as-Simt in a garrison where he and his companions were in hardship. He said: shall I tell you a hadith I heard from the Messenger of Allah ﷺ? Guarding the frontier for a day in the cause of Allah is better than fasting a month and standing it in prayer; and whoever dies in it is protected from the trial of the grave, and his deeds keep growing until the Day of Resurrection.", "Salman Al-Farisi passed by Shurahbil bin As-Simt while he was in garrison"), why: "Salman passed by Shurahbil ibn as-Simt in his garrison." },
        { q: "How were the men of the garrison doing?", a: "They were in hardship", wrong: ["They were feasting", "They were asleep", "They were going home"], source: hadith("tirmidhi", "1665", "Salman al-Farisi", "Sahih (Al-Albani)", "Muhammad ibn al-Munkadir said: Salman al-Farisi passed by Shurahbil ibn as-Simt in a garrison where he and his companions were in hardship. He said: shall I tell you a hadith I heard from the Messenger of Allah ﷺ? Guarding the frontier for a day in the cause of Allah is better than fasting a month and standing it in prayer; and whoever dies in it is protected from the trial of the grave, and his deeds keep growing until the Day of Resurrection.", "in which he and his companions were suffering from difficulties"), why: "He and his companions were suffering hardship." },
        { q: "A day guarding the frontier is better than what?", a: "Fasting a month and praying its nights", wrong: ["A year of trade", "A trip to Sham", "Building a house"], source: hadith("tirmidhi", "1665", "Salman al-Farisi", "Sahih (Al-Albani)", "Muhammad ibn al-Munkadir said: Salman al-Farisi passed by Shurahbil ibn as-Simt in a garrison where he and his companions were in hardship. He said: shall I tell you a hadith I heard from the Messenger of Allah ﷺ? Guarding the frontier for a day in the cause of Allah is better than fasting a month and standing it in prayer; and whoever dies in it is protected from the trial of the grave, and his deeds keep growing until the Day of Resurrection.", "Guarding the frontier for a day in the cause of Allah is more virtuous"), why: "Better than fasting a month and standing in prayer for it." },
        { q: "From what is one who dies guarding protected?", a: "The trials of the grave", wrong: ["Hunger", "Old age", "Losing wealth"], source: hadith("tirmidhi", "1665", "Salman al-Farisi", "Sahih (Al-Albani)", "Muhammad ibn al-Munkadir said: Salman al-Farisi passed by Shurahbil ibn as-Simt in a garrison where he and his companions were in hardship. He said: shall I tell you a hadith I heard from the Messenger of Allah ﷺ? Guarding the frontier for a day in the cause of Allah is better than fasting a month and standing it in prayer; and whoever dies in it is protected from the trial of the grave, and his deeds keep growing until the Day of Resurrection.", "And whoever dies in it, he is protected from the trials of the grave"), why: "Whoever dies in it is protected from the trials of the grave." },
        { q: "Who told this story of Salman?", a: "Muhammad ibn al-Munkadir", wrong: ["Abu Uthman an-Nahdi", "Ahnaf ibn Qays", "Zayd ibn Wahb"], source: hadith("tirmidhi", "1665", "Salman al-Farisi", "Sahih (Al-Albani)", "Muhammad ibn al-Munkadir said: Salman al-Farisi passed by Shurahbil ibn as-Simt in a garrison where he and his companions were in hardship. He said: shall I tell you a hadith I heard from the Messenger of Allah ﷺ? Guarding the frontier for a day in the cause of Allah is better than fasting a month and standing it in prayer; and whoever dies in it is protected from the trial of the grave, and his deeds keep growing until the Day of Resurrection.", "Salman Al-Farisi passed by Shurahbil bin As-Simt while he was in garrison"), why: "Muhammad ibn al-Munkadir told it." },
        { q: "Salman cheered the guards with a hadith he had heard.", tf: true, source: hadith("tirmidhi", "1665", "Salman al-Farisi", "Sahih (Al-Albani)", "Muhammad ibn al-Munkadir said: Salman al-Farisi passed by Shurahbil ibn as-Simt in a garrison where he and his companions were in hardship. He said: shall I tell you a hadith I heard from the Messenger of Allah ﷺ? Guarding the frontier for a day in the cause of Allah is better than fasting a month and standing it in prayer; and whoever dies in it is protected from the trial of the grave, and his deeds keep growing until the Day of Resurrection.", "Guarding the frontier for a day in the cause of Allah is more virtuous"), why: "Yes. He told them what he heard from the Messenger of Allah ﷺ." }
      ]
    },
    {
      slug: "palm-leaf-baskets",
      title: "One dirham, three dirhams",
      line: "Salman wove palm leaves and split what he earned three ways.",
      facts: ["Seen at work in al-Mada'in", "Leaves for one dirham, sold for three", "One back to work, one family, one charity"],
      source: siyar(1, 547, "Salman al-Farisi", "An-Nu'man ibn Humayd said: I went with my uncle to Salman in al-Mada'in while he was weaving palm leaves. He said: I buy leaves for a dirham, work them and sell them for three dirhams. I put one dirham back into it, spend one on my family and give one in charity. Even if Umar forbade me, I would not stop.", "أشتري خوصا بدرهم، فأعمله، فأبيعه بثلاثة دراهم"),
      difficulty: 3,
      questions: [
        { q: "Where did an-Nu'man ibn Humayd find Salman weaving?", a: "In al-Mada'in", wrong: ["In Makkah", "In Damascus", "In Isfahan"], why: "I went with my uncle to Salman in al-Mada'in, an-Nu'man said." },
        { q: "For how much did Salman sell what he made from one dirham of leaves?", a: "Three dirhams", wrong: ["Two dirhams", "Ten dirhams", "One dirham"], why: "I buy leaves for a dirham and sell them for three, Salman said." },
        { q: "What did Salman do with one of the three dirhams?", a: "Gave it in charity", wrong: ["Hid it away", "Paid a servant", "Bought perfume"], why: "One went back into the work, one to his family, one in charity." },
        { q: "Salman said he would stop weaving if Umar forbade it.", tf: false, why: "Even if Umar forbade me, I would not stop, Salman said." }
      ]
    },
    {
      slug: "no-house",
      title: "A house he could touch",
      line: "Salman had no house and sat in the shade wherever it moved.",
      facts: ["Told by Imam Malik", "He agreed to a tiny house", "Standing, his head would touch its roof"],
      source: siyar(1, 547, "Salman al-Farisi", "Malik said: Salman would sit in the shade wherever it moved, and he had no house. He was asked: shall we build you a house to shelter in? He said yes. Then he asked how it would be built. The man said: if you stand, it touches your head; if you lie down, it touches your feet.", "كان يستظل بالفيء حيث ما دار، ولم يكن له بيت"),
      difficulty: 2,
      questions: [
        { q: "Having no house, where did Salman sit?", a: "In the shade, wherever it moved", wrong: ["In the masjid only", "In a rented room", "In the governor's palace"], why: "He sat in the shade wherever it went, and had no house, Malik said." },
        { q: "What kind of house did Salman agree to?", a: "One his head and feet would touch", wrong: ["A large stone house", "A house with a garden", "A tent of silk"], why: "Stand, and it touches your head; lie down, and it touches your feet." },
        { q: "Who tells of Salman having no house?", a: "Imam Malik", wrong: ["Imam Ahmad", "Ibn Abbas", "Abu Hurairah"], why: "Adh-Dhahabi gives it from Ma'n, from Malik." }
      ]
    },
    {
      slug: "be-humble",
      title: "Be humble, Jarir",
      line: "Salman told Jarir: whoever is humble, Allah raises him.",
      facts: ["Jarir found him asleep in the sun", "Rolled in a cloak, food under his head", "The darkness of the Fire: wronging people"],
      source: siyar(1, 548, "Salman al-Farisi", "Jarir ibn Abdullah stopped on a hot day and found a man asleep in the sun under a tree, rolled in a cloak with his food bag under his head. He had him shaded, and it was Salman. Salman said: Jarir, be humble in this world, for whoever is humble, Allah raises him on the Day of Resurrection. Do you know the darkness of the Fire? It is wronging people.", "تواضع في الدنيا، فإنه من تواضع يرفعه الله يوم القيامة"),
      difficulty: 3,
      questions: [
        { q: "How did Jarir find Salman on a hot day?", a: "Asleep in the sun in a cloak", wrong: ["Praying in a tent", "Riding a horse", "Eating with soldiers"], why: "A man slept in the heat, rolled in a cloak, and it was Salman, Jarir said." },
        { q: "What did Salman say Allah does to whoever is humble?", a: "Raises him on the Day of Resurrection", wrong: ["Makes him rich", "Makes him a ruler", "Gives him a long life"], why: "Whoever is humble, Allah raises him on the Day of Resurrection, Salman said." },
        { q: "What is the darkness of the Fire, Salman told Jarir?", a: "Wronging people", wrong: ["Missing a prayer", "Telling a joke", "Sleeping late"], why: "Do you know the darkness of the Fire? It is wronging people, Salman said." }
      ]
    },
    {
      slug: "first-into-the-market",
      title: "First into the market",
      line: "Salman said: do not be first into the market, or last out.",
      facts: ["Told by Salman in Muslim 2451", "Do not be first in or last out", "Shaytan sets his banner there"],
      source: hadith("muslim", "2451", "Salman al-Farisi", "Sahih", "Salman said: if you can, do not be the first to enter the market or the last to leave it, for it is the place of noise and strife, and there Shaytan sets up his banner.", "because there is a bustle and the standard of Satan is set there"),
      difficulty: 2,
      questions: [
        { q: "What did Salman say not to be the first to enter?", a: "The market", wrong: ["The masjid", "The river", "The garden"], source: hadith("muslim", "2451", "Salman al-Farisi", "Sahih", "Salman said: if you can, do not be the first to enter the market or the last to leave it, for it is the place of noise and strife, and there Shaytan sets up his banner.", "be one to enter the bazar first and the last to get out of that"), why: "Do not be one to enter the market first, Salman said." },
        { q: "Why did Salman warn about the market?", a: "Shaytan sets his banner there", wrong: ["Prices are too high", "Thieves wait there", "The sun is too hot"], source: hadith("muslim", "2451", "Salman al-Farisi", "Sahih", "Salman said: if you can, do not be the first to enter the market or the last to leave it, for it is the place of noise and strife, and there Shaytan sets up his banner.", "because there is a bustle and the standard of Satan is set there"), why: "The standard of Shaytan is set there, Salman said." },
        { q: "Salman said it is good to be the last to leave the market.", tf: false, source: hadith("muslim", "2451", "Salman al-Farisi", "Sahih", "Salman said: if you can, do not be the first to enter the market or the last to leave it, for it is the place of noise and strife, and there Shaytan sets up his banner.", "be one to enter the bazar first and the last to get out of that"), why: "No. He said do not be the last to get out of it." },
        { q: "Salman gave the advice for when it is in your power.", tf: true, source: hadith("muslim", "2451", "Salman al-Farisi", "Sahih", "Salman said: if you can, do not be the first to enter the market or the last to leave it, for it is the place of noise and strife, and there Shaytan sets up his banner.", "In case it lies in your power"), why: "Yes. If it lies in your power, he said." }
      ]
    },
    {
      slug: "land-makes-no-one-holy",
      title: "No land makes you holy",
      line: "Salman wrote: no land makes anyone holy; deeds make him holy.",
      facts: ["From the Muwatta of Malik", "Abu ad-Darda invited him to Sham", "Abu ad-Darda then judged with more care"],
      source: siyar(1, 549, "Salman al-Farisi", "Abu ad-Darda wrote to Salman: come to the Holy Land. Salman wrote back: no land makes anyone holy; a man is made holy by his deeds. I hear you have been made a healer: if you truly heal, good for you, but if you only pretend, beware of harming someone. After that, when Abu ad-Darda judged between two men, he would call them back and say: tell me your case again.", "إن الأرض لا تقدس أحدا، وإنما يقدس المرء عمله"),
      difficulty: 4,
      questions: [
        { q: "To which land did Abu ad-Darda invite Salman?", a: "The Holy Land", wrong: ["Persia", "Yemen", "Egypt"], why: "Come to the Holy Land, Abu ad-Darda wrote to Salman." },
        { q: "What makes a person holy, Salman wrote?", a: "His own deeds", wrong: ["The land he lives in", "His family name", "His wealth"], why: "No land makes anyone holy; a man is made holy by his deeds, he wrote." },
        { q: "After Salman's letter, Abu ad-Darda judged with more care.", tf: true, why: "He would call two men back and say: tell me your case again." }
      ]
    },
    {
      slug: "three-at-night",
      title: "Three kinds at night",
      line: "Salman taught Tariq: keep to the middle way in worship.",
      facts: ["Told by Tariq ibn Shihab", "Salman slept, then prayed before dawn", "The five prayers wipe out sins between them"],
      source: siyar(1, 550, "Salman al-Farisi", "Salman said: at night people are three: one who gains and loses nothing, who prays while others sleep; one who loses, who walks in sin in the dark; and one who neither gains nor loses, who sleeps till morning. Tariq ibn Shihab travelled with him and saw him sleep, remember Allah, then pray four rak'ahs before dawn. Salman told him: the five prayers wipe out what is between them; keep to the middle way, for it goes furthest.", "عليك بالقصد، فإنه أبلغ"),
      difficulty: 4,
      questions: [
        { q: "Into how many kinds did Salman divide people at night?", a: "Three", wrong: ["Two", "Five", "Seven"], why: "At night people are in three places, Salman said." },
        { q: "Who gains at night and loses nothing, Salman said?", a: "One who prays while others sleep", wrong: ["One who sleeps all night", "One who walks in the dark", "One who eats late"], why: "He uses the people's sleep and the dark to pray, so it is for him." },
        { q: "Who travelled with Salman and watched how he spent the night?", a: "Tariq ibn Shihab", wrong: ["Jarir ibn Abdullah", "Abu ad-Darda", "Sa'd ibn Abi Waqqas"], why: "Tariq said: I will keep this man company, and went out with him." },
        { q: "What advice did Salman give Tariq at the end?", a: "Keep to the middle way", wrong: ["Never sleep at night", "Fast every day", "Pray only alone"], why: "Keep to the middle way, for it reaches furthest, Salman told Tariq." }
      ]
    },
    {
      slug: "good-news-for-the-sick",
      title: "Good news for the sick",
      line: "Salman visited a sick man in Kindah and gave him good news.",
      facts: ["Told in Al-Adab al-Mufrad 493", "He began with: good news", "Illness wipes away the believer's sins"],
      source: hadith("adab", "493", "Sa'id, father of Abd ar-Rahman", "Sahih (Al-Albani)", "Sa'id said: I was with Salman when he visited a sick man in Kindah. He went in and said: good news! Allah makes the illness of the believer an expiation and a chance to turn back, but the illness of the wicked is like a camel its owners tie up and then let go: it does not know why it was tied or why it was freed.", "Allah makes the illness of the believer an expiation for him and a restoration"),
      difficulty: 3,
      questions: [
        { q: "Among which people did Salman visit a sick man?", a: "Kindah", wrong: ["Thaqif", "Ghifar", "Aslam"], source: hadith("adab", "493", "Sa'id, father of Abd ar-Rahman", "Sahih (Al-Albani)", "Sa'id said: I was with Salman when he visited a sick man in Kindah. He went in and said: good news! Allah makes the illness of the believer an expiation and a chance to turn back, but the illness of the wicked is like a camel its owners tie up and then let go: it does not know why it was tied or why it was freed.", "when he visited a sick person in Kinda. When he went in, he said"), why: "He visited a sick person in Kindah." },
        { q: "What did Salman say first when he went in?", a: "Good news!", wrong: ["Be patient!", "Have you eaten?", "Who did this?"], source: hadith("adab", "493", "Sa'id, father of Abd ar-Rahman", "Sahih (Al-Albani)", "Sa'id said: I was with Salman when he visited a sick man in Kindah. He went in and said: good news! Allah makes the illness of the believer an expiation and a chance to turn back, but the illness of the wicked is like a camel its owners tie up and then let go: it does not know why it was tied or why it was freed.", "when he visited a sick person in Kinda. When he went in, he said"), why: "When he went in he said: good news!" },
        { q: "What does Allah make the believer's illness?", a: "An expiation for him", wrong: ["A punishment only", "A sign of anger", "A waste of days"], source: hadith("adab", "493", "Sa'id, father of Abd ar-Rahman", "Sahih (Al-Albani)", "Sa'id said: I was with Salman when he visited a sick man in Kindah. He went in and said: good news! Allah makes the illness of the believer an expiation and a chance to turn back, but the illness of the wicked is like a camel its owners tie up and then let go: it does not know why it was tied or why it was freed.", "Allah makes the illness of the believer an expiation for him and a restoration"), why: "Allah makes the illness of the believer an expiation for him." },
        { q: "Salman likened the wicked man's illness to what?", a: "A camel tied up, then let go", wrong: ["A bird in a cage", "A horse in a race", "A sheep in a storm"], source: hadith("adab", "493", "Sa'id, father of Abd ar-Rahman", "Sahih (Al-Albani)", "Sa'id said: I was with Salman when he visited a sick man in Kindah. He went in and said: good news! Allah makes the illness of the believer an expiation and a chance to turn back, but the illness of the wicked is like a camel its owners tie up and then let go: it does not know why it was tied or why it was freed.", "is like a camel whose people hobble it"), why: "Like a camel whose owners tie it up, then let it go." },
        { q: "The tied camel knows why it was tied and why it was freed.", tf: false, source: hadith("adab", "493", "Sa'id, father of Abd ar-Rahman", "Sahih (Al-Albani)", "Sa'id said: I was with Salman when he visited a sick man in Kindah. He went in and said: good news! Allah makes the illness of the believer an expiation and a chance to turn back, but the illness of the wicked is like a camel its owners tie up and then let go: it does not know why it was tied or why it was freed.", "It does not know why it was hobbled or released"), why: "No. It does not know why it was tied or released." }
      ]
    },
    {
      slug: "in-al-madain",
      title: "Back to his Lord in al-Mada'in",
      line: "Salman's last days were in al-Mada'in, in the time of Uthman.",
      facts: ["Al-Waqidi: in Uthman's caliphate", "Abu Ubayd: the year 36", "Adh-Dhahabi: likely in his seventies"],
      source: siyar(1, 554, "Salman al-Farisi", "Al-Waqidi said: Salman died in the caliphate of Uthman in al-Mada'in, and so said Ibn Zanjawayh. Abu Ubayd and others said he died in the year 36 in al-Mada'in.", "مات سلمان في خلافة عثمان بالمدائن"),
      difficulty: 3,
      questions: [
        { q: "Where did Salman pass away?", a: "Al-Mada'in", wrong: ["Madinah", "Isfahan", "Damascus"], why: "Salman died in al-Mada'in, al-Waqidi said." },
        { q: "In whose caliphate did Salman pass away, al-Waqidi says?", a: "Uthman's", wrong: ["Abu Bakr's", "Umar's", "Abdul-Malik's"], why: "Salman died in the caliphate of Uthman, al-Waqidi said." },
        { q: "Which year does Abu Ubayd give for Salman's death?", a: "The year 36", wrong: ["The year 11", "The year 60", "The year 100"], why: "Abu Ubayd and others said he died in the year 36 in al-Mada'in." },
        { q: "Adh-Dhahabi accepts the story that Salman lived 250 years.", tf: false, source: siyar(1, 556, "Salman al-Farisi", "Adh-Dhahabi says: I wrote in my big history that he lived 250 years, but now I do not accept that or call it sound. Salman seems to have been in his seventies or eighties.", "وأنا الساعة لا أرتضي ذلك، ولا أصححه"), why: "I do not accept that now, nor call it sound, adh-Dhahabi says." }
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
      slug: "with-those-you-love",
      title: "With those you love",
      line: "Abu Dharr asked about loving those whose deeds he cannot match.",
      facts: ["Told by Abu Dharr to Abdullah ibn as-Samit", "He asked about loving good people", "The answer was said twice"],
      source: hadith("abudawud", "5126", "Abu Dharr", "Sahih (Al-Albani)", "Abu Dharr said: Messenger of Allah, a man loves some people, but he cannot do deeds like theirs. He ﷺ said: you, Abu Dharr, will be with those whom you love. Abu Dharr said it again, and the Messenger of Allah ﷺ said it again.", "A man loves some people, but he cannot do work like their work"),
      difficulty: 2,
      questions: [
        { q: "What did Abu Dharr ask about a man who loves some people?", a: "He cannot do deeds like theirs", wrong: ["They do not love him back", "He lives far from them", "He has never met them"], source: hadith("abudawud", "5126", "Abu Dharr", "Sahih (Al-Albani)", "Abu Dharr said: Messenger of Allah, a man loves some people, but he cannot do deeds like theirs. He ﷺ said: you, Abu Dharr, will be with those whom you love. Abu Dharr said it again, and the Messenger of Allah ﷺ said it again.", "A man loves some people, but he cannot do work like their work"), why: "He asked: a man loves some people, but cannot do work like theirs." },
        { q: "What did the Prophet ﷺ tell Abu Dharr?", a: "You will be with those you love", wrong: ["Work harder to reach them", "Love only your family", "Stay away from them"], source: hadith("abudawud", "5126", "Abu Dharr", "Sahih (Al-Albani)", "Abu Dharr said: Messenger of Allah, a man loves some people, but he cannot do deeds like theirs. He ﷺ said: you, Abu Dharr, will be with those whom you love. Abu Dharr said it again, and the Messenger of Allah ﷺ said it again.", "He replied; Yes, Abu Dharr, will be with those whom you love"), why: "He ﷺ replied: you, Abu Dharr, will be with those whom you love." },
        { q: "Who heard this from Abu Dharr?", a: "Abdullah ibn as-Samit", wrong: ["Ahnaf ibn Qays", "Abu Uthman an-Nahdi", "Ma'rur ibn Suwayd"], source: hadith("abudawud", "5126", "Abu Dharr", "Sahih (Al-Albani)", "Abu Dharr said: Messenger of Allah, a man loves some people, but he cannot do deeds like theirs. He ﷺ said: you, Abu Dharr, will be with those whom you love. Abu Dharr said it again, and the Messenger of Allah ﷺ said it again.", "told that Abu Dharr said :Messenger of Allah! A man loves some people"), why: "Abdullah ibn as-Samit told it from Abu Dharr." },
        { q: "What happened when Abu Dharr asked a second time?", a: "He ﷺ gave the same answer", wrong: ["He ﷺ stayed silent", "He ﷺ changed the answer", "He ﷺ asked him to leave"], source: hadith("abudawud", "5126", "Abu Dharr", "Sahih (Al-Albani)", "Abu Dharr said: Messenger of Allah, a man loves some people, but he cannot do deeds like theirs. He ﷺ said: you, Abu Dharr, will be with those whom you love. Abu Dharr said it again, and the Messenger of Allah ﷺ said it again.", "Abu Dharr then repeated it. The Messenger of Allah"), why: "Abu Dharr repeated it, and he ﷺ repeated his answer too." },
        { q: "Abu Dharr was told he would be with those he loves.", tf: true, source: hadith("abudawud", "5126", "Abu Dharr", "Sahih (Al-Albani)", "Abu Dharr said: Messenger of Allah, a man loves some people, but he cannot do deeds like theirs. He ﷺ said: you, Abu Dharr, will be with those whom you love. Abu Dharr said it again, and the Messenger of Allah ﷺ said it again.", "He replied; Yes, Abu Dharr, will be with those whom you love"), why: "Yes. You, Abu Dharr, will be with those whom you love." }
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
      slug: "leaving-egypt",
      title: "Leaving Egypt",
      line: "He ﷺ foretold Egypt, and Abu Dharr kept his advice there.",
      facts: ["Egypt was known as the land of the qirat", "Its people have a tie of kinship", "Leave if men fight over a brick's space"],
      source: hadith("muslim", "2543b", "Abu Dharr", "Sahih", "The Prophet ﷺ said: you will soon conquer Egypt, a land known for the qirat. When you conquer it, treat its people well, for they have a right of protection and a tie of kinship. And when you see two men disputing over the space of a brick, then leave it. Abu Dharr said: I saw Abd ar-Rahman ibn Shurahbil ibn Hasanah and his brother Rabi'ah disputing over the space of a brick, so I left.", "So when you conquer it, treat its inhabitants well"),
      difficulty: 3,
      questions: [
        { q: "Which land did the Prophet ﷺ say they would soon conquer?", a: "Egypt", wrong: ["Yemen", "Abyssinia", "Khurasan"], source: hadith("muslim", "2543b", "Abu Dharr", "Sahih", "The Prophet ﷺ said: you will soon conquer Egypt, a land known for the qirat. When you conquer it, treat its people well, for they have a right of protection and a tie of kinship. And when you see two men disputing over the space of a brick, then leave it. Abu Dharr said: I saw Abd ar-Rahman ibn Shurahbil ibn Hasanah and his brother Rabi'ah disputing over the space of a brick, so I left.", "You would soon conquer Egypt and that is a land which is known"), why: "He ﷺ said: you would soon conquer Egypt." },
        { q: "What was Egypt known as, in the hadith?", a: "The land of the qirat", wrong: ["The land of gold", "The land of palms", "The land of horses"], source: hadith("muslim", "2543b", "Abu Dharr", "Sahih", "The Prophet ﷺ said: you will soon conquer Egypt, a land known for the qirat. When you conquer it, treat its people well, for they have a right of protection and a tie of kinship. And when you see two men disputing over the space of a brick, then leave it. Abu Dharr said: I saw Abd ar-Rahman ibn Shurahbil ibn Hasanah and his brother Rabi'ah disputing over the space of a brick, so I left.", "You would soon conquer Egypt and that is a land which is known"), why: "A land known as the land of al-qirat." },
        { q: "How did he ﷺ tell them to treat Egypt's people?", a: "Treat them well", wrong: ["Keep away from them", "Take their land", "Tax them heavily"], source: hadith("muslim", "2543b", "Abu Dharr", "Sahih", "The Prophet ﷺ said: you will soon conquer Egypt, a land known for the qirat. When you conquer it, treat its people well, for they have a right of protection and a tie of kinship. And when you see two men disputing over the space of a brick, then leave it. Abu Dharr said: I saw Abd ar-Rahman ibn Shurahbil ibn Hasanah and his brother Rabi'ah disputing over the space of a brick, so I left.", "So when you conquer it, treat its inhabitants well"), why: "When you conquer it, treat its people well." },
        { q: "Why did Egypt's people have a right on them?", a: "A tie of kinship", wrong: ["They paid the most", "They were the bravest", "They had many scholars"], source: hadith("muslim", "2543b", "Abu Dharr", "Sahih", "The Prophet ﷺ said: you will soon conquer Egypt, a land known for the qirat. When you conquer it, treat its people well, for they have a right of protection and a tie of kinship. And when you see two men disputing over the space of a brick, then leave it. Abu Dharr said: I saw Abd ar-Rahman ibn Shurahbil ibn Hasanah and his brother Rabi'ah disputing over the space of a brick, so I left.", "For there lies upon you the responsibility because of blood-tie or relationship of marriage"), why: "There lies on you a duty because of a tie of blood or marriage." },
        { q: "What sign told Abu Dharr to leave Egypt?", a: "Two men disputing over a brick's space", wrong: ["A great flood of the Nile", "A letter from Madinah", "A dream he saw at night"], source: hadith("muslim", "2543b", "Abu Dharr", "Sahih", "The Prophet ﷺ said: you will soon conquer Egypt, a land known for the qirat. When you conquer it, treat its people well, for they have a right of protection and a tie of kinship. And when you see two men disputing over the space of a brick, then leave it. Abu Dharr said: I saw Abd ar-Rahman ibn Shurahbil ibn Hasanah and his brother Rabi'ah disputing over the space of a brick, so I left.", "And when you see two persons falling into dispute amongst themselves for the space of a brick"), why: "When you see two men disputing over the space of a brick, leave." },
        { q: "Whose two sons did Abu Dharr see disputing?", a: "Shurahbil ibn Hasanah's", wrong: ["Amr ibn al-As's", "Khalid ibn al-Walid's", "Abu Ubaydah's"], source: hadith("muslim", "2543b", "Abu Dharr", "Sahih", "The Prophet ﷺ said: you will soon conquer Egypt, a land known for the qirat. When you conquer it, treat its people well, for they have a right of protection and a tie of kinship. And when you see two men disputing over the space of a brick, then leave it. Abu Dharr said: I saw Abd ar-Rahman ibn Shurahbil ibn Hasanah and his brother Rabi'ah disputing over the space of a brick, so I left.", "I saw Abd al-Rahman b. Shurahbil b. Hasana and his brother"), why: "Abd ar-Rahman and Rabi'ah, the sons of Shurahbil ibn Hasanah." },
        { q: "Abu Dharr stayed on in Egypt after seeing the dispute.", tf: false, source: hadith("muslim", "2543b", "Abu Dharr", "Sahih", "The Prophet ﷺ said: you will soon conquer Egypt, a land known for the qirat. When you conquer it, treat its people well, for they have a right of protection and a tie of kinship. And when you see two men disputing over the space of a brick, then leave it. Abu Dharr said: I saw Abd ar-Rahman ibn Shurahbil ibn Hasanah and his brother Rabi'ah disputing over the space of a brick, so I left.", "disputing with one another for the space of a brick. So I left that"), why: "No. He saw the dispute in Egypt, so he left that land." }
      ]
    },
    {
      slug: "the-hoarders",
      title: "A warning to the hoarders",
      line: "Abu Dharr warned the Quraysh nobles against hoarding wealth.",
      facts: ["Ahnaf ibn Qays heard him in Madinah", "He said he only told what the Prophet ﷺ said", "Take a gift while it is a help"],
      source: hadith("muslim", "992b", "Abu Dharr", "Sahih", "Ahnaf ibn Qays said: I was with some nobles of Quraysh when Abu Dharr came, saying: give the hoarders of riches news of branding on their backs and foreheads. He went and sat down, and I asked who he was; they said: Abu Dharr. I went to him and asked about what he had said. He said: I said only what I heard from their Prophet ﷺ. I asked: what do you say about this gift? He said: take it, for today it is a help; but when it becomes a price for your religion, leave it.", "Give glad tidings to the hoarders of riches that their backs would be branded"),
      difficulty: 3,
      questions: [
        { q: "Who heard Abu Dharr warn the nobles of Quraysh?", a: "Ahnaf ibn Qays", wrong: ["Abdullah ibn as-Samit", "Ma'rur ibn Suwayd", "Abu Uthman an-Nahdi"], source: hadith("muslim", "992b", "Abu Dharr", "Sahih", "Ahnaf ibn Qays said: I was with some nobles of Quraysh when Abu Dharr came, saying: give the hoarders of riches news of branding on their backs and foreheads. He went and sat down, and I asked who he was; they said: Abu Dharr. I went to him and asked about what he had said. He said: I said only what I heard from their Prophet ﷺ. I asked: what do you say about this gift? He said: take it, for today it is a help; but when it becomes a price for your religion, leave it.", "While I was in the company of the"), why: "Ahnaf ibn Qays was sitting with the nobles of Quraysh." },
        { q: "Whom did Abu Dharr warn of branding?", a: "The hoarders of riches", wrong: ["The poets", "The traders of Sham", "The travellers"], source: hadith("muslim", "992b", "Abu Dharr", "Sahih", "Ahnaf ibn Qays said: I was with some nobles of Quraysh when Abu Dharr came, saying: give the hoarders of riches news of branding on their backs and foreheads. He went and sat down, and I asked who he was; they said: Abu Dharr. I went to him and asked about what he had said. He said: I said only what I heard from their Prophet ﷺ. I asked: what do you say about this gift? He said: take it, for today it is a help; but when it becomes a price for your religion, leave it.", "Give glad tidings to the hoarders of riches that their backs would be branded"), why: "Give the hoarders of riches news that their backs would be branded." },
        { q: "Where did Abu Dharr say his warning came from?", a: "What he heard from the Prophet ﷺ", wrong: ["His own opinion", "A dream he saw", "A book of the Romans"], source: hadith("muslim", "992b", "Abu Dharr", "Sahih", "Ahnaf ibn Qays said: I was with some nobles of Quraysh when Abu Dharr came, saying: give the hoarders of riches news of branding on their backs and foreheads. He went and sat down, and I asked who he was; they said: Abu Dharr. I went to him and asked about what he had said. He said: I said only what I heard from their Prophet ﷺ. I asked: what do you say about this gift? He said: take it, for today it is a help; but when it becomes a price for your religion, leave it.", "I said nothing but only that which I heard from their Prophet"), why: "I said nothing but what I heard from their Prophet ﷺ." },
        { q: "What did Abu Dharr say about taking the gift?", a: "Take it, for today it is a help", wrong: ["Never take any gift", "Take it and keep it all", "Give it back at once"], source: hadith("muslim", "992b", "Abu Dharr", "Sahih", "Ahnaf ibn Qays said: I was with some nobles of Quraysh when Abu Dharr came, saying: give the hoarders of riches news of branding on their backs and foreheads. He went and sat down, and I asked who he was; they said: Abu Dharr. I went to him and asked about what he had said. He said: I said only what I heard from their Prophet ﷺ. I asked: what do you say about this gift? He said: take it, for today it is a help; but when it becomes a price for your religion, leave it.", "He said: Take it, for today it is a help"), why: "Take it, for today it is a help, he said." },
        { q: "When should the gift be left, he said?", a: "When it becomes a price for your religion", wrong: ["When it is too small", "When you grow old", "When you travel"], source: hadith("muslim", "992b", "Abu Dharr", "Sahih", "Ahnaf ibn Qays said: I was with some nobles of Quraysh when Abu Dharr came, saying: give the hoarders of riches news of branding on their backs and foreheads. He went and sat down, and I asked who he was; they said: Abu Dharr. I went to him and asked about what he had said. He said: I said only what I heard from their Prophet ﷺ. I asked: what do you say about this gift? He said: take it, for today it is a help; but when it becomes a price for your religion, leave it.", "But when it becomes a price for your religion, then abandon it"), why: "When it becomes a price for your religion, then leave it." },
        { q: "Abu Dharr told Ahnaf to refuse every gift.", tf: false, source: hadith("muslim", "992b", "Abu Dharr", "Sahih", "Ahnaf ibn Qays said: I was with some nobles of Quraysh when Abu Dharr came, saying: give the hoarders of riches news of branding on their backs and foreheads. He went and sat down, and I asked who he was; they said: Abu Dharr. I went to him and asked about what he had said. He said: I said only what I heard from their Prophet ﷺ. I asked: what do you say about this gift? He said: take it, for today it is a help; but when it becomes a price for your religion, leave it.", "He said: Take it, for today it is a help"), why: "No. He said take the gift, for today it is a help." }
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
      slug: "the-white-days",
      title: "Three days each month",
      line: "At ar-Rabadhah, Abu Dharr taught the best days to fast.",
      facts: ["Musa ibn Talhah heard him at ar-Rabadhah", "Fast the 13th, 14th and 15th", "For whoever wants to fast in a month"],
      source: hadith("nasai", "2424", "Abu Dharr", "Hasan (Al-Albani)", "Musa ibn Talhah said: I heard Abu Dharr at ar-Rabadhah saying: the Messenger of Allah ﷺ said: if you want to fast at any time during the month, then fast the thirteenth, fourteenth and fifteenth.", "then fast on the thirteenth, fourteenth and fifteenth"),
      difficulty: 2,
      questions: [
        { q: "Where did Musa ibn Talhah hear Abu Dharr teach this?", a: "At ar-Rabadhah", wrong: ["In Damascus", "In Makkah", "In Basrah"], source: hadith("nasai", "2424", "Abu Dharr", "Hasan (Al-Albani)", "Musa ibn Talhah said: I heard Abu Dharr at ar-Rabadhah saying: the Messenger of Allah ﷺ said: if you want to fast at any time during the month, then fast the thirteenth, fourteenth and fifteenth.", "I heard Abu Dharr, at Ar-Rabadhah, saying"), why: "I heard Abu Dharr at ar-Rabadhah, Musa ibn Talhah said." },
        { q: "Which days did he ﷺ say to fast in a month?", a: "The 13th, 14th and 15th", wrong: ["The 1st, 2nd and 3rd", "The last three days", "Every tenth day"], source: hadith("nasai", "2424", "Abu Dharr", "Hasan (Al-Albani)", "Musa ibn Talhah said: I heard Abu Dharr at ar-Rabadhah saying: the Messenger of Allah ﷺ said: if you want to fast at any time during the month, then fast the thirteenth, fourteenth and fifteenth.", "then fast on the thirteenth, fourteenth and fifteenth"), why: "Then fast on the thirteenth, fourteenth and fifteenth." },
        { q: "Who narrated it from Abu Dharr?", a: "Musa ibn Talhah", wrong: ["Ahnaf ibn Qays", "Abdullah ibn as-Samit", "Zayd ibn Wahb"], source: hadith("nasai", "2424", "Abu Dharr", "Hasan (Al-Albani)", "Musa ibn Talhah said: I heard Abu Dharr at ar-Rabadhah saying: the Messenger of Allah ﷺ said: if you want to fast at any time during the month, then fast the thirteenth, fourteenth and fifteenth.", "I heard Abu Dharr, at Ar-Rabadhah, saying"), why: "Musa ibn Talhah said: I heard Abu Dharr." },
        { q: "How many days a month does the hadith name?", a: "Three", wrong: ["Five", "Seven", "Ten"], source: hadith("nasai", "2424", "Abu Dharr", "Hasan (Al-Albani)", "Musa ibn Talhah said: I heard Abu Dharr at ar-Rabadhah saying: the Messenger of Allah ﷺ said: if you want to fast at any time during the month, then fast the thirteenth, fourteenth and fifteenth.", "then fast on the thirteenth, fourteenth and fifteenth"), why: "The thirteenth, fourteenth and fifteenth: three days." },
        { q: "The hadith names the 15th of the month for fasting.", tf: true, source: hadith("nasai", "2424", "Abu Dharr", "Hasan (Al-Albani)", "Musa ibn Talhah said: I heard Abu Dharr at ar-Rabadhah saying: the Messenger of Allah ﷺ said: if you want to fast at any time during the month, then fast the thirteenth, fourteenth and fifteenth.", "then fast on the thirteenth, fourteenth and fifteenth"), why: "Yes. The thirteenth, fourteenth and fifteenth." }
      ]
    },
    {
      slug: "three-fasts-a-month",
      title: "Three fasts a month",
      line: "A guest found Abu Dharr fasting and eating, and asked why.",
      facts: ["Told by Nu'aym ibn Qa'nab in Al-Adab al-Mufrad 747", "He brought water home on two camels", "Three fasts a month, its reward written"],
      source: hadith("adab", "747", "Nu'aym ibn Qa'nab", "Hasan (Al-Albani)", "Nu'aym said: I went to Abu Dharr and he was out; his wife said he was fetching things for the house. He came with two camels, each with a waterskin on its neck. I told him I had feared and hoped to meet him because of a sin from before Islam. He said: Allah has forgiven what was done before. He asked for food, then said: eat, I am fasting, and he prayed, then ate with me. I said: you told me you were fasting. He said: I have not told a lie since I met you; I fasted three days this month, so its reward is written for me and food is lawful for me.", "Ever since I have met you, I have not spoken a lie"),
      difficulty: 4,
      questions: [
        { q: "Where was Abu Dharr when Nu'aym came?", a: "Fetching things for the house", wrong: ["Teaching in the masjid", "Out with the army", "Selling in the market"], source: hadith("adab", "747", "Nu'aym ibn Qa'nab", "Hasan (Al-Albani)", "Nu'aym said: I went to Abu Dharr and he was out; his wife said he was fetching things for the house. He came with two camels, each with a waterskin on its neck. I told him I had feared and hoped to meet him because of a sin from before Islam. He said: Allah has forgiven what was done before. He asked for food, then said: eat, I am fasting, and he prayed, then ate with me. I said: you told me you were fasting. He said: I have not told a lie since I met you; I fasted three days this month, so its reward is written for me and food is lawful for me.", "Fetching some things for the house. He will be back presently"), why: "Fetching some things for the house, his wife said." },
        { q: "What did Abu Dharr come back with?", a: "Two camels with waterskins", wrong: ["A sack of dates", "A load of firewood", "Two goats from the flock"], source: hadith("adab", "747", "Nu'aym ibn Qa'nab", "Hasan (Al-Albani)", "Nu'aym said: I went to Abu Dharr and he was out; his wife said he was fetching things for the house. He came with two camels, each with a waterskin on its neck. I told him I had feared and hoped to meet him because of a sin from before Islam. He said: Allah has forgiven what was done before. He asked for food, then said: eat, I am fasting, and he prayed, then ate with me. I said: you told me you were fasting. He said: I have not told a lie since I met you; I fasted three days this month, so its reward is written for me and food is lawful for me.", "each of the camels had a waterskin on its neck"), why: "Each of the camels had a waterskin on its neck." },
        { q: "What did Abu Dharr say about sins before Islam?", a: "Allah has forgiven them", wrong: ["They can never be forgiven", "They must be paid in gold", "The tribe must judge them"], source: hadith("adab", "747", "Nu'aym ibn Qa'nab", "Hasan (Al-Albani)", "Nu'aym said: I went to Abu Dharr and he was out; his wife said he was fetching things for the house. He came with two camels, each with a waterskin on its neck. I told him I had feared and hoped to meet him because of a sin from before Islam. He said: Allah has forgiven what was done before. He asked for food, then said: eat, I am fasting, and he prayed, then ate with me. I said: you told me you were fasting. He said: I have not told a lie since I met you; I fasted three days this month, so its reward is written for me and food is lawful for me.", "Allah has forgiven the sins committed earlier"), why: "Allah has forgiven the sins done earlier, he said." },
        { q: "What did Abu Dharr do before he ate?", a: "He stood and prayed", wrong: ["He read a letter", "He fed the camels", "He went to sleep"], source: hadith("adab", "747", "Nu'aym ibn Qa'nab", "Hasan (Al-Albani)", "Nu'aym said: I went to Abu Dharr and he was out; his wife said he was fetching things for the house. He came with two camels, each with a waterskin on its neck. I told him I had feared and hoped to meet him because of a sin from before Islam. He said: Allah has forgiven what was done before. He asked for food, then said: eat, I am fasting, and he prayed, then ate with me. I said: you told me you were fasting. He said: I have not told a lie since I met you; I fasted three days this month, so its reward is written for me and food is lawful for me.", "he stood up to offer prayers and hurried to the bowing posture"), why: "He stood up to pray, then he ate." },
        { q: "How was Abu Dharr fasting yet eating?", a: "He had fasted three days that month", wrong: ["He forgot he was fasting", "It was already sunset", "He was told to break it"], source: hadith("adab", "747", "Nu'aym ibn Qa'nab", "Hasan (Al-Albani)", "Nu'aym said: I went to Abu Dharr and he was out; his wife said he was fetching things for the house. He came with two camels, each with a waterskin on its neck. I told him I had feared and hoped to meet him because of a sin from before Islam. He said: Allah has forgiven what was done before. He asked for food, then said: eat, I am fasting, and he prayed, then ate with me. I said: you told me you were fasting. He said: I have not told a lie since I met you; I fasted three days this month, so its reward is written for me and food is lawful for me.", "I have kept three fasts in this month so that the reward for it is written down for me"), why: "I fasted three days this month, so its reward is written for me." },
        { q: "Abu Dharr said he had not told a lie since he met Nu'aym.", tf: true, source: hadith("adab", "747", "Nu'aym ibn Qa'nab", "Hasan (Al-Albani)", "Nu'aym said: I went to Abu Dharr and he was out; his wife said he was fetching things for the house. He came with two camels, each with a waterskin on its neck. I told him I had feared and hoped to meet him because of a sin from before Islam. He said: Allah has forgiven what was done before. He asked for food, then said: eat, I am fasting, and he prayed, then ate with me. I said: you told me you were fasting. He said: I have not told a lie since I met you; I fasted three days this month, so its reward is written for me and food is lawful for me.", "Ever since I have met you, I have not spoken a lie"), why: "Yes. Ever since I met you, I have not spoken a lie." }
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
      slug: "ally-of-zuhrah",
      title: "Ally of Banu Zuhrah",
      line: "In Makkah, Ibn Mas'ud was an ally of Banu Zuhrah.",
      facts: ["His kunya: Abu Abd ar-Rahman", "Adh-Dhahabi: the faqih of the ummah", "At Yarmuk he was over the spoils"],
      source: siyar(1, 461, "Abdullah ibn Mas'ud", "Adh-Dhahabi: Abdullah ibn Mas'ud, the imam, the scholar, the faqih of the ummah, Abu Abd ar-Rahman, from Makkah, an ally of Banu Zuhrah. He was one of the first forerunners, was at Badr, made both hijrahs, and at Yarmuk was over the spoils.", "حليف بني زهرة"),
      difficulty: 1,
      questions: [
        { q: "In Makkah, Ibn Mas'ud was the ally of which clan?", a: "Banu Zuhrah", wrong: ["Banu Hashim", "Banu Makhzum", "Banu Umayyah"], why: "Adh-Dhahabi calls him the ally of Banu Zuhrah." },
        { q: "Who gave Ibn Mas'ud the kunya Abu Abd ar-Rahman?", a: "The Prophet ﷺ", wrong: ["Abu Bakr", "His mother", "Umar"], source: siyar(1, 462, "Abdullah ibn Mas'ud", "Qays ibn Abi Hazim: I saw him brown and light of flesh. Ubaydullah: Abdullah was thin, short, deep brown, and did not change his gray hair. Ibrahim: he was gentle and sharp. Adh-Dhahabi: he was counted among the clever scholars. Ibn Sa'd: his mother is Umm Abd bint Abd Wudd, of Banu Zuhrah. Abdullah: the Prophet ﷺ gave me the kunya Abu Abd ar-Rahman, before a child was born to me.", "كناني النبي"), why: "Ibn Mas'ud said: the Prophet ﷺ named me Abu Abd ar-Rahman." },
        { q: "What was Ibn Mas'ud's mother called?", a: "Umm Abd", wrong: ["Umm Ayman", "Umm Sulaym", "Umm Salamah"], source: siyar(1, 462, "Abdullah ibn Mas'ud", "Qays ibn Abi Hazim: I saw him brown and light of flesh. Ubaydullah: Abdullah was thin, short, deep brown, and did not change his gray hair. Ibrahim: he was gentle and sharp. Adh-Dhahabi: he was counted among the clever scholars. Ibn Sa'd: his mother is Umm Abd bint Abd Wudd, of Banu Zuhrah. Abdullah: the Prophet ﷺ gave me the kunya Abu Abd ar-Rahman, before a child was born to me.", "أمه: هي أم عبد"), why: "Ibn Sa'd: his mother was Umm Abd bint Abd Wudd." },
        { q: "What was Ibn Mas'ud in charge of at Yarmuk?", a: "The spoils", wrong: ["The right wing", "The water", "The horses"], why: "Adh-Dhahabi: at Yarmuk he was over the spoils." },
        { q: "Ibn Mas'ud made both hijrahs and was at Badr.", tf: true, source: siyar(1, 461, "Abdullah ibn Mas'ud", "Adh-Dhahabi: Abdullah ibn Mas'ud, the imam, the scholar, the faqih of the ummah, Abu Abd ar-Rahman, from Makkah, an ally of Banu Zuhrah. He was one of the first forerunners, was at Badr, made both hijrahs, and at Yarmuk was over the spoils.", "شهد بدرا، وهاجر الهجرتين"), why: "He was at Badr and made the two hijrahs, says adh-Dhahabi." }
      ]
    },
    {
      slug: "how-he-looked",
      title: "Small and sharp",
      line: "Ibn Mas'ud was thin and short, and left his gray hair undyed.",
      facts: ["His skin was a deep brown", "Ibrahim: gentle and sharp-witted", "Counted among the clever scholars"],
      source: siyar(1, 462, "Abdullah ibn Mas'ud", "Qays ibn Abi Hazim: I saw him brown and light of flesh. Ubaydullah: Abdullah was thin, short, deep brown, and did not change his gray hair. Ibrahim: he was gentle and sharp. Adh-Dhahabi: he was counted among the clever scholars. Ibn Sa'd: his mother is Umm Abd bint Abd Wudd, of Banu Zuhrah. Abdullah: the Prophet ﷺ gave me the kunya Abu Abd ar-Rahman, before a child was born to me.", "كان عبد الله رجلا نحيفا، قصيرا"),
      difficulty: 1,
      questions: [
        { q: "How does Ubaydullah describe Ibn Mas'ud's build?", a: "Thin and short", wrong: ["Tall and broad", "Heavy and tall", "Plump, of middle height"], why: "He says: Abdullah was a thin, short man." },
        { q: "What did Ibn Mas'ud do with his gray hair?", a: "Left it as it was", wrong: ["Dyed it with henna", "Dyed it black", "Shaved it off"], why: "Ubaydullah says he did not change his gray hair." },
        { q: "Adh-Dhahabi counts Ibn Mas'ud among which scholars?", a: "The clever ones", wrong: ["The slow ones", "The poets", "The traders"], source: siyar(1, 462, "Abdullah ibn Mas'ud", "Qays ibn Abi Hazim: I saw him brown and light of flesh. Ubaydullah: Abdullah was thin, short, deep brown, and did not change his gray hair. Ibrahim: he was gentle and sharp. Adh-Dhahabi: he was counted among the clever scholars. Ibn Sa'd: his mother is Umm Abd bint Abd Wudd, of Banu Zuhrah. Abdullah: the Prophet ﷺ gave me the kunya Abu Abd ar-Rahman, before a child was born to me.", "كان معدودا في أذكياء العلماء"), why: "Adh-Dhahabi: he was counted among the clever scholars." },
        { q: "His freed man said Ibn Mas'ud wore fine white clothes and smelled good.", tf: true, source: siyar(1, 463, "Abdullah ibn Mas'ud", "Nuwayfi, Ibn Mas'ud's freed man: Abdullah wore the finest white clothes of the people, and had the best scent.", "من أجود الناس ثوبا أبيض"), why: "Nuwayfi said he wore the finest white clothes and smelled best." }
      ]
    },
    {
      slug: "a-taught-boy",
      title: "A boy who is taught",
      line: "The Prophet ﷺ called the young shepherd a boy who is taught.",
      facts: ["He herded for Uqbah ibn Abi Mu'ayt", "He said: I am trusted with them", "Adh-Dhahabi: its chain is sound"],
      source: siyar(1, 465, "Abdullah ibn Mas'ud", "Ibn Mas'ud: I was herding sheep for Uqbah ibn Abi Mu'ayt. The Prophet ﷺ and Abu Bakr passed and asked: boy, is there milk? I said: yes, but I am trusted with them. He asked for a ewe no male had covered, wiped her udder, and milk came down. He drank and gave Abu Bakr, then told the udder: shrink, and it shrank. Later I said: teach me this saying. He wiped my head and said: may Allah have mercy on you, you are a little boy who is taught. Adh-Dhahabi: its chain is sound.", "إنك غليم معلم"),
      difficulty: 2,
      questions: [
        { q: "Why did young Ibn Mas'ud first say he could not give milk?", a: "He was trusted with the sheep", wrong: ["The sheep were dry", "He was fasting", "The milk was sold"], why: "He said: yes, but I am trusted with them." },
        { q: "Which ewe did the Prophet ﷺ ask for?", a: "One no male had covered", wrong: ["The fattest one", "The oldest one", "One with a lamb"], why: "He asked for a ewe no male had covered." },
        { q: "After drinking, what did he ﷺ tell the udder?", a: "Shrink back", wrong: ["Grow bigger", "Stay full", "Give more"], why: "He told the udder: shrink, and it shrank." },
        { q: "What did Ibn Mas'ud ask when he came again?", a: "Teach me this saying", wrong: ["Give me a ewe", "Take me with you", "Make me rich"], why: "He said: Messenger of Allah, teach me this saying." },
        { q: "He ﷺ wiped Ibn Mas'ud's head and prayed for mercy on him.", tf: true, why: "He wiped his head and said: may Allah have mercy on you." }
      ]
    },
    {
      slug: "among-the-first",
      title: "Before Dar al-Arqam",
      line: "Ibn Mas'ud became Muslim before the Prophet ﷺ used Dar al-Arqam.",
      facts: ["Ibn Ishaq: after twenty-two people", "Yazid ibn Ruman: before Dar al-Arqam"],
      source: siyar(1, 464, "Abdullah ibn Mas'ud", "Ibn Mas'ud: I saw myself the sixth of six, with no other Muslim on earth. Ibn Ishaq: Ibn Mas'ud became Muslim after twenty-two people. Yazid ibn Ruman: Abdullah became Muslim before the Prophet ﷺ entered Dar al-Arqam.", "أسلم عبد الله قبل دخول النبي"),
      difficulty: 2,
      questions: [
        { q: "Ibn Ishaq says Ibn Mas'ud became Muslim after how many people?", a: "Twenty-two", wrong: ["Forty", "Seven", "A hundred"], source: siyar(1, 464, "Abdullah ibn Mas'ud", "Ibn Mas'ud: I saw myself the sixth of six, with no other Muslim on earth. Ibn Ishaq: Ibn Mas'ud became Muslim after twenty-two people. Yazid ibn Ruman: Abdullah became Muslim before the Prophet ﷺ entered Dar al-Arqam.", "أسلم ابن مسعود بعد اثنين وعشرين نفسا"), why: "Ibn Ishaq: he became Muslim after twenty-two people." },
        { q: "Yazid ibn Ruman says Ibn Mas'ud became Muslim before what?", a: "The Prophet ﷺ entered Dar al-Arqam", wrong: ["The hijrah to Abyssinia", "The Battle of Badr", "The Night Journey"], why: "Before the Prophet ﷺ entered Dar al-Arqam, says Yazid." },
        { q: "Ibn Mas'ud was one of the last people of Makkah to become Muslim.", tf: false, why: "He was among the very first: before Dar al-Arqam." }
      ]
    },
    {
      slug: "do-not-drive-away",
      title: "Do not drive them away",
      line: "Quraysh said: send these poor men away. Allah revealed 6:52.",
      facts: ["Told by Sa'd ibn Abi Waqqas", "They were six men", "Ibn Mas'ud was one of them"],
      quote: quranQuote(6, 52),
      source: siyar(1, 466, "Abdullah ibn Mas'ud", "Sa'd: we were six with the Messenger of Allah ﷺ. The idolaters said: drive these away from you, so they do not dare against us. I was one, with Ibn Mas'ud, a man of Hudhayl and two others. Allah revealed: Do not drive away those who call upon their Lord morning and evening (6:52).", "اطرد هؤلاء عنك"),
      difficulty: 2,
      questions: [
        { q: "What did the idolaters ask the Prophet ﷺ to do with the six?", a: "Drive them away", wrong: ["Make them leaders", "Send them to Abyssinia", "Pay them"], why: "They said: drive these away from you." },
        { q: "Who reported it, being one of the six?", a: "Sa'd ibn Abi Waqqas", wrong: ["Abu Hurayrah", "Anas ibn Malik", "Ibn Abbas"], why: "Sa'd said: we were six, and I was one, with Ibn Mas'ud." },
        { q: "What did Allah reveal about them?", a: "Do not drive away those who call upon their Lord", wrong: ["Leave the poor to themselves", "Seat the chiefs first", "Fight those who mock"], why: "Allah revealed 6:52: do not drive away those who call upon their Lord." },
        { q: "Do not drive away those who call on their Lord: in which surah?", a: "Al-An'am", wrong: ["Al-Baqarah", "Al-Anfal", "Abasa"], why: "It is ayah 52 of Surah al-An'am." }
      ]
    },
    {
      slug: "camel-entrails",
      title: "Too weak to help",
      line: "Ibn Mas'ud watched Quraysh harm him ﷺ, too weak to stop them.",
      facts: ["At the Ka'bah, in Makkah", "Fatimah cleared it away", "He wished he had people to defend him"],
      source: hadith("bukhari", "240", "Abdullah ibn Mas'ud", "Sahih", "As the Prophet ﷺ prostrated at the Ka'bah, one of Abu Jahl's men put a camel's entrails on his back. Ibn Mas'ud said: I was watching but could do nothing; I wish I had people to stand up to them. Fatimah came and threw it off. Later I saw those men dead in the well of Badr.", "I was watching but could not do any thing"),
      difficulty: 2,
      questions: [
        { q: "Where was the Prophet ﷺ praying when this happened?", a: "At the Ka'bah", wrong: ["In his house", "In Ta'if", "At Quba"], why: "He ﷺ was praying at the Ka'bah." },
        { q: "Why could Ibn Mas'ud not stop them?", a: "He had no people to defend him", wrong: ["He was not there", "He was asleep", "He agreed with them"], why: "He said: I wish I had people to stand up to them." },
        { q: "Who came and threw it off his ﷺ back?", a: "Fatimah", wrong: ["Khadijah", "Abu Bakr", "Hamzah"], why: "Fatimah came and threw it away from his back." },
        { q: "Ibn Mas'ud later saw those men dead in the well of Badr.", tf: true, why: "He said: I saw their bodies in the well of Badr." }
      ]
    },
    {
      slug: "to-abyssinia",
      title: "To Abyssinia and back",
      line: "Ibn Mas'ud went to Abyssinia, came back, then moved to Madinah.",
      facts: ["Abyssinia's ruler: an-Najashi", "Then he made the hijrah to Madinah"],
      source: hadith("bukhari", "1199", "Abdullah ibn Mas'ud", "Sahih", "We used to greet the Prophet ﷺ while he prayed, and he answered. When we returned from an-Najashi, we greeted him and he did not answer, and said after: in the prayer one is busy.", "When we returned from An-Najashi"),
      difficulty: 3,
      questions: [
        { q: "Back from an-Najashi, what changed when they greeted him ﷺ in prayer?", a: "He no longer answered", wrong: ["He answered aloud", "He stopped praying", "He waved to them"], why: "When we returned from an-Najashi, he did not answer us." },
        { q: "Why did he ﷺ not answer during the prayer?", a: "The prayer keeps one busy", wrong: ["He did not hear", "He was upset", "It was too late"], why: "He said: in the prayer one is busy." },
        { q: "Musa ibn Uqbah says Ibn Mas'ud came back to Makkah from which hijrah?", a: "The first hijrah to Abyssinia", wrong: ["The hijrah to Ta'if", "The hijrah to Yemen", "The hijrah to Madinah"], source: siyar(1, 467, "Abdullah ibn Mas'ud", "Abu Dawud in his Sunan, from Anas: the Prophet ﷺ made az-Zubayr and Ibn Mas'ud brothers. Adh-Dhahabi: most of those he ﷺ made brothers were a Muhajir and an Ansari. Musa ibn Uqbah: among those who came back to the Messenger of Allah ﷺ in Makkah from the first hijrah to Abyssinia was Abdullah ibn Mas'ud; then he made the hijrah to Madinah.", "عبد الله بن مسعود، ثم هاجر إلى المدينة"), why: "Musa ibn Uqbah names him among those back from the first hijrah to Abyssinia." },
        { q: "After coming back, Ibn Mas'ud later made the hijrah to Madinah.", tf: true, source: siyar(1, 467, "Abdullah ibn Mas'ud", "Abu Dawud in his Sunan, from Anas: the Prophet ﷺ made az-Zubayr and Ibn Mas'ud brothers. Adh-Dhahabi: most of those he ﷺ made brothers were a Muhajir and an Ansari. Musa ibn Uqbah: among those who came back to the Messenger of Allah ﷺ in Makkah from the first hijrah to Abyssinia was Abdullah ibn Mas'ud; then he made the hijrah to Madinah.", "عبد الله بن مسعود، ثم هاجر إلى المدينة"), why: "Musa ibn Uqbah: then he made the hijrah to Madinah." }
      ]
    },
    {
      slug: "moon-split",
      title: "The moon split",
      line: "Ibn Mas'ud saw the moon split while they were at Mina.",
      facts: ["He ﷺ said: be witnesses", "A piece went toward the mountain"],
      source: hadith("bukhari", "3869", "Abdullah ibn Mas'ud", "Sahih", "The moon was split while we were with the Prophet ﷺ at Mina. He said: be witnesses. Then a piece of the moon went toward the mountain.", "went towards the mountain"),
      difficulty: 2,
      questions: [
        { q: "Where was Ibn Mas'ud with him ﷺ when the moon split?", a: "Mina", wrong: ["Badr", "Ta'if", "Madinah"], why: "We were with the Prophet ﷺ at Mina." },
        { q: "What did he ﷺ tell those at Mina as the moon split?", a: "Be witnesses", wrong: ["Do not look", "Go home", "Hide yourselves"], why: "He said: be witnesses." },
        { q: "Where did a piece of the moon go?", a: "Toward the mountain", wrong: ["Into the sea", "Over Madinah", "Behind the Ka'bah"], why: "A piece of the moon went toward the mountain." },
        { q: "Ibn Mas'ud saw the moon split with his own eyes.", tf: true, why: "He tells it as one who was there with him ﷺ at Mina." }
      ]
    },
    {
      slug: "night-of-the-jinn",
      title: "The worst night",
      line: "They lost him ﷺ one night and searched the valleys till dawn.",
      facts: ["Alqamah asked: was Ibn Mas'ud with him?", "He ﷺ came at dawn from near Hira", "He had gone to recite to the jinn"],
      source: hadith("muslim", "450", "Alqamah, from Ibn Mas'ud", "Sahih", "Ibn Mas'ud was not with him ﷺ on the night of the jinn. They missed him one night and searched the valleys and hills; it was the worst night people could spend. At dawn he came from near Hira and said: a caller came from the jinn, and I went and recited the Quran to them. Do not clean yourselves with bones and dung, for they are the food of your brothers.", "We spent the worst night which people could ever spend"),
      difficulty: 3,
      questions: [
        { q: "Was Ibn Mas'ud with him ﷺ on the night of the jinn?", a: "No, they had lost him", wrong: ["Yes, he held his hand", "Yes, he led the way", "No, he was in Abyssinia"], why: "He said: no, but we missed him one night." },
        { q: "How did they spend that night, Ibn Mas'ud said?", a: "The worst night people could spend", wrong: ["In deep sleep", "In a feast", "In battle"], why: "We spent the worst night people could ever spend." },
        { q: "From which side did he ﷺ come at dawn?", a: "From near Hira", wrong: ["From Ta'if", "From Quba", "From the sea"], why: "At dawn they saw him coming from the side of Hira." },
        { q: "Why had he ﷺ gone that night?", a: "To recite the Quran to the jinn", wrong: ["To meet a caravan", "To pray at the Ka'bah", "To visit Ta'if"], why: "A caller came from the jinn, and he recited the Quran to them." },
        { q: "What did he ﷺ say not to clean oneself with?", a: "Bones and dung", wrong: ["Water", "Stones", "Leaves"], why: "They are the food of your brothers, the jinn, he said." }
      ]
    },
    {
      slug: "brother-of-zubayr",
      title: "Brothers with az-Zubayr",
      line: "He ﷺ made az-Zubayr and Ibn Mas'ud brothers in faith.",
      facts: ["Told by Anas, in Abu Dawud", "Most pairs joined a Muhajir and an Ansari"],
      source: siyar(1, 467, "Abdullah ibn Mas'ud", "Abu Dawud in his Sunan, from Anas: the Prophet ﷺ made az-Zubayr and Ibn Mas'ud brothers. Adh-Dhahabi: most of those he ﷺ made brothers were a Muhajir and an Ansari. Musa ibn Uqbah: among those who came back to the Messenger of Allah ﷺ in Makkah from the first hijrah to Abyssinia was Abdullah ibn Mas'ud; then he made the hijrah to Madinah.", "آخى بين الزبير وابن مسعود"),
      difficulty: 3,
      questions: [
        { q: "Whom did he ﷺ make Ibn Mas'ud's brother in faith?", a: "Az-Zubayr ibn al-Awwam", wrong: ["Abu Talhah", "Salman", "Mu'adh ibn Jabal"], why: "Anas: he ﷺ made az-Zubayr and Ibn Mas'ud brothers." },
        { q: "What were most of the pairs he ﷺ made, says adh-Dhahabi?", a: "A Muhajir with an Ansari", wrong: ["Two men of one tribe", "A father and a son", "Two Ansar"], source: siyar(1, 467, "Abdullah ibn Mas'ud", "Abu Dawud in his Sunan, from Anas: the Prophet ﷺ made az-Zubayr and Ibn Mas'ud brothers. Adh-Dhahabi: most of those he ﷺ made brothers were a Muhajir and an Ansari. Musa ibn Uqbah: among those who came back to the Messenger of Allah ﷺ in Makkah from the first hijrah to Abyssinia was Abdullah ibn Mas'ud; then he made the hijrah to Madinah.", "أكثر من آخى النبي"), why: "Most pairs were a Muhajir and an Ansari." },
        { q: "Az-Zubayr and Ibn Mas'ud were both Muhajirun from Makkah.", tf: true, why: "Both came from Makkah, though most pairs joined a Muhajir and an Ansari." }
      ]
    },
    {
      slug: "the-curtain",
      title: "Come in when the curtain is up",
      line: "His sign to come in: the curtain raised, or his quiet voice.",
      facts: ["Until I forbid you, he ﷺ said", "Sawad: his private talk", "He was called the keeper of the secret"],
      source: hadith("muslim", "2169", "Abdullah ibn Mas'ud", "Sahih", "The Messenger of Allah ﷺ said to me: your sign of permission to come in is that the curtain is raised, or that you hear me speaking quietly, until I forbid you.", "the curtain is raised"),
      difficulty: 3,
      questions: [
        { q: "What was Ibn Mas'ud's sign that he could come in?", a: "The curtain raised", wrong: ["A knock answered", "A servant's call", "The door open at noon"], why: "He ﷺ said: your sign is that the curtain is raised." },
        { q: "Until when did this permission last?", a: "Until he ﷺ forbade him", wrong: ["Until Badr", "For one year", "Until he married"], why: "He said: until I forbid you." },
        { q: "Ibn Mas'ud had to ask each time before coming in.", tf: false, why: "No. A raised curtain, or his quiet voice, was his permission." },
        { q: "Ibn Mas'ud was called the keeper of his ﷺ sawad. What does it mean?", a: "His secret", wrong: ["His sword", "His camel", "His money"], source: siyar(1, 469, "Abdullah ibn Mas'ud", "Ubaydullah ibn Abdullah: Ibn Mas'ud was the keeper of the Messenger's sawad, meaning his secret, and of his pillow, his siwak, his sandals and his water for washing; this was on journeys. Al-Qasim: Abdullah would put the sandals on the Messenger of Allah ﷺ, then walk ahead of him with the staff. At his sitting place he took off his sandals, put them in his arm, and gave him the staff.", "صاحب سواد رسول الله"), why: "Ubaydullah: the keeper of his sawad, meaning his secret." }
      ]
    },
    {
      slug: "sandals-and-staff",
      title: "Keeper of the sandals",
      line: "Ibn Mas'ud carried his ﷺ sandals, siwak, pillow and water.",
      facts: ["He put the sandals on him ﷺ", "Then walked ahead with the staff", "This was on journeys"],
      source: siyar(1, 469, "Abdullah ibn Mas'ud", "Ubaydullah ibn Abdullah: Ibn Mas'ud was the keeper of the Messenger's sawad, meaning his secret, and of his pillow, his siwak, his sandals and his water for washing; this was on journeys. Al-Qasim: Abdullah would put the sandals on the Messenger of Allah ﷺ, then walk ahead of him with the staff. At his sitting place he took off his sandals, put them in his arm, and gave him the staff.", "يلبس رسول الله"),
      difficulty: 2,
      questions: [
        { q: "What did Ibn Mas'ud carry as he walked ahead of him ﷺ?", a: "The staff", wrong: ["The flag", "A lamp", "A sword"], why: "He walked ahead of him with the staff." },
        { q: "At the sitting place, where did he keep the sandals?", a: "In his arm", wrong: ["By the door", "In a bag", "On a shelf"], why: "He took off the sandals and put them in his arm." },
        { q: "Besides the sandals, what else did he look after?", a: "His siwak, pillow and water", wrong: ["His sword and shield", "His camels", "The treasury"], source: siyar(1, 469, "Abdullah ibn Mas'ud", "Ubaydullah ibn Abdullah: Ibn Mas'ud was the keeper of the Messenger's sawad, meaning his secret, and of his pillow, his siwak, his sandals and his water for washing; this was on journeys. Al-Qasim: Abdullah would put the sandals on the Messenger of Allah ﷺ, then walk ahead of him with the staff. At his sitting place he took off his sandals, put them in his arm, and gave him the staff.", "وهذا يكون في السفر"), why: "He kept his pillow, siwak, sandals and water, on journeys." },
        { q: "Abu ad-Darda called Ibn Mas'ud the keeper of the sandals and pillow.", tf: true, source: siyar(1, 495, "Abdullah ibn Mas'ud", "Zayd ibn Wahb: I saw with my own eyes two black marks from weeping in Abdullah's eyes. When people crowded him one day, he said: by Allah, if you knew what I know, you would throw dust on my head. Alqamah: Abu ad-Darda asked me where I was from. I said: Kufa. He said: is not Ibn Umm Abd among you, the keeper of the sandals, the pillow and the water jug?", "صاحب النعلين، والوساد، والمطهرة"), why: "Abu ad-Darda: is not Ibn Umm Abd among you, keeper of the sandals and pillow?" }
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
      slug: "abu-jahl",
      title: "Abu Jahl at Badr",
      line: "At Badr, Ibn Mas'ud found Abu Jahl struck down by Afra's sons.",
      facts: ["The day of Badr, year 2", "He took him by the beard", "Told by Anas"],
      source: hadith("bukhari", "3962", "Anas ibn Malik", "Sahih", "The Prophet ﷺ said: who will go and see what happened to Abu Jahl? Ibn Mas'ud went and found that the two sons of Afra had struck him down. He took him by the beard and said: are you Abu Jahl?", "Who will go and see what has happened to Abu Jahl"),
      difficulty: 2,
      questions: [
        { q: "Who went to see what had happened to Abu Jahl?", a: "Ibn Mas'ud", wrong: ["Zayd ibn Harithah", "Mus'ab ibn Umayr", "Sa'd ibn Mu'adh"], why: "Ibn Mas'ud went, Anas says." },
        { q: "Who had struck Abu Jahl down?", a: "The two sons of Afra", wrong: ["Hamzah and Ubaydah", "Bilal and Ammar", "Abu Bakr and Umar"], why: "He found that the two sons of Afra had struck him." },
        { q: "Who asked who would go and see?", a: "The Prophet ﷺ", wrong: ["Abu Bakr", "Umar", "Hamzah"], why: "The Prophet ﷺ said: who will go and see what happened to Abu Jahl?" },
        { q: "Ibn Mas'ud took Abu Jahl by the beard and asked: are you Abu Jahl?", tf: true, why: "He took him by the beard and asked him." }
      ]
    },
    {
      slug: "heavier-than-uhud",
      title: "Heavier than Uhud",
      line: "They laughed at his thin shins; he ﷺ said: heavier than Uhud.",
      facts: ["He had climbed a tree for him ﷺ", "In the Scale on the Day of Resurrection", "Told by Ali, and by Qurrah"],
      source: siyar(1, 478, "Abdullah ibn Mas'ud", "Ali: the Messenger of Allah ﷺ told Ibn Mas'ud to climb a tree and bring him something. His companions saw his shins and laughed at how thin they were. He ﷺ said: why do you laugh? Abdullah's leg is heavier in the Scale on the Day of Resurrection than Uhud.", "عبد الله أثقل في الميزان يوم القيامة من أحد"),
      difficulty: 2,
      questions: [
        { q: "Why had Ibn Mas'ud climbed the tree?", a: "To bring him ﷺ something", wrong: ["To hide", "To pick dates for himself", "To look for the enemy"], why: "He ﷺ told him to climb it and bring him something." },
        { q: "What made the Companions laugh?", a: "His thin shins", wrong: ["His torn clothes", "His fall", "His voice"], why: "They laughed at how thin his shins were." },
        { q: "His leg will be heavier in the Scale than what?", a: "The mountain of Uhud", wrong: ["The Ka'bah", "Mount Hira", "Mount Sinai"], why: "He ﷺ said: heavier in the Scale than Uhud." },
        { q: "In Allah's Scale, a man is weighed by the size of his body.", tf: false, why: "No. He ﷺ said those thin legs weigh more than Uhud." }
      ]
    },
    {
      slug: "one-of-them",
      title: "You are one of them",
      line: "About 5:93, he ﷺ told Ibn Mas'ud: you are one of them.",
      facts: ["The ayah is in Surah al-Ma'idah", "About those who believe and do good"],
      quote: quranQuote(5, 93),
      source: hadith("muslim", "2459", "Abdullah ibn Mas'ud", "Sahih", "When this ayah came down: there is no blame on those who believe and do good for what they ate before (5:93), the Messenger of Allah ﷺ said to me: you are one of them.", "You are one amongst them"),
      difficulty: 3,
      questions: [
        { q: "What did he ﷺ tell Ibn Mas'ud about ayah 5:93?", a: "You are one of them", wrong: ["Learn it by heart", "Teach it in Kufa", "Write it down"], why: "He said to me: you are one of them." },
        { q: "Ayah 5:93 speaks of whom?", a: "Those who believe and do good", wrong: ["Those who fled Badr", "The People of the Book", "The hypocrites"], why: "No blame is on those who believe and do good deeds." },
        { q: "Ayah 5:93 is in which surah?", a: "Al-Ma'idah", wrong: ["Al-Baqarah", "An-Nisa", "Al-Anfal"], why: "It is ayah 93 of Surah al-Ma'idah." },
        { q: "The Prophet ﷺ counted Ibn Mas'ud among the believers who do good.", tf: true, why: "He said: you are one of them." }
      ]
    },
    {
      slug: "ask-and-be-given",
      title: "Ask, it will be given",
      line: "Ibn Mas'ud prayed, and he ﷺ said: ask, it will be given.",
      facts: ["Abu Bakr and Umar were with him ﷺ", "Abu Bakr brought the good news first", "Umar: you are quick to good"],
      source: siyar(1, 475, "Abdullah ibn Mas'ud", "Zirr from Abdullah: the Prophet ﷺ passed between Abu Bakr and Umar while Abdullah stood praying. Then Abdullah made dua, and he ﷺ kept saying: ask, it will be given. Among his duas: O Allah, I ask You faith that does not turn back, bliss that does not end, and the company of Your Prophet Muhammad ﷺ in the highest Gardens of eternity. Umar went to tell him, found Abu Bakr had gone first, and said: you are quick to good.", "إيمانا لا يرتد"),
      difficulty: 3,
      questions: [
        { q: "What did he ﷺ keep saying as Ibn Mas'ud made dua?", a: "Ask, it will be given", wrong: ["Say it again", "Make it short", "Say amin"], why: "He kept saying: ask, it will be given." },
        { q: "Which faith did Ibn Mas'ud ask Allah for?", a: "Faith that does not turn back", wrong: ["Faith with no trials", "Faith like the angels", "Faith that grows rich"], why: "O Allah, I ask You faith that does not turn back." },
        { q: "Whose company did he ask for in the highest Gardens?", a: "The Prophet's ﷺ", wrong: ["Ibrahim's", "The angels'", "His mother's"], why: "He asked for the company of Your Prophet Muhammad ﷺ." },
        { q: "What did Umar tell Abu Bakr, who had brought the news first?", a: "You are quick to good", wrong: ["You took my place", "You should have waited", "You are a true friend"], source: siyar(1, 475, "Abdullah ibn Mas'ud", "Zirr from Abdullah: the Prophet ﷺ passed between Abu Bakr and Umar while Abdullah stood praying. Then Abdullah made dua, and he ﷺ kept saying: ask, it will be given. Among his duas: O Allah, I ask You faith that does not turn back, bliss that does not end, and the company of Your Prophet Muhammad ﷺ in the highest Gardens of eternity. Umar went to tell him, found Abu Bakr had gone first, and said: you are quick to good.", "إنك لسباق بالخير"), why: "Umar said: you are quick to good." },
        { q: "Umar said he never raced Abu Bakr to any good without Abu Bakr beating him.", tf: true, source: siyar(1, 500, "Abdullah ibn Mas'ud", "Umar: in the morning I went to give him the good news, and he said: Abu Bakr beat you to it. I never raced him to any good but he beat me to it.", "وما سابقته إلى خير قط، إلا سبقني إليه"), why: "Umar: I never raced him to any good but he beat me." }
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
      slug: "idols-fall",
      title: "The idols fall",
      line: "On Makkah's opening, Ibn Mas'ud saw the 360 idols struck down.",
      facts: ["He ﷺ struck them with a stick", "He recited: the truth has come", "Year 8"],
      source: hadith("bukhari", "2478", "Abdullah ibn Mas'ud", "Sahih", "The Prophet ﷺ entered Makkah, and around the Ka'bah were three hundred and sixty idols. He struck them with a stick in his hand, reciting: the truth has come and falsehood has vanished.", "three hundred-and-sixty idols"),
      difficulty: 2,
      questions: [
        { q: "How many idols stood around the Ka'bah?", a: "Three hundred and sixty", wrong: ["Forty", "One hundred", "Seven"], why: "There were three hundred and sixty idols, says Ibn Mas'ud." },
        { q: "What did he ﷺ strike them with?", a: "A stick in his hand", wrong: ["A sword", "Stones", "His foot"], why: "He struck them with a stick he had in his hand." },
        { q: "What did he ﷺ recite as he struck the 360 idols?", a: "The truth has come and falsehood has vanished", wrong: ["Allah is the Greatest", "Say: He is Allah, One", "Victory is from Allah"], why: "He recited: the truth has come and falsehood has vanished." },
        { q: "Ibn Mas'ud was in Makkah when the idols were struck down.", tf: true, why: "He tells what he saw as the Prophet ﷺ entered Makkah." }
      ]
    },
    {
      slug: "the-fever",
      title: "A double fever",
      line: "Visiting him ﷺ in fever, Ibn Mas'ud learned of double reward.",
      facts: ["As much fever as two men", "Even a thorn takes away sins", "Sins fall like leaves from a tree"],
      source: hadith("bukhari", "5648", "Abdullah ibn Mas'ud", "Sahih", "I visited the Messenger of Allah ﷺ in a high fever. He said: yes, I have as much fever as two of you. I said: is it because you get a double reward? He said: yes. No Muslim is struck by harm, even the prick of a thorn, but Allah takes away his sins as a tree sheds its leaves.", "I have as much fever as two men of you"),
      difficulty: 3,
      questions: [
        { q: "How strong was his ﷺ fever?", a: "As much as two men's", wrong: ["Very light", "As much as ten men's", "Only at night"], why: "He said: I have as much fever as two men of you." },
        { q: "Why, Ibn Mas'ud asked, was it so strong?", a: "For a double reward", wrong: ["For a long life", "Because of the heat", "To test the Companions"], why: "He asked: is it because you will have a double reward? He said: yes." },
        { q: "Even the prick of a thorn does what for a Muslim?", a: "Allah takes away his sins by it", wrong: ["Nothing at all", "Makes him weak", "Lowers his reward"], why: "Allah takes away his sins because of it." },
        { q: "Sins fall from the patient Muslim like what?", a: "Leaves from a tree", wrong: ["Rain from a cloud", "Sand in the wind", "Water from a jug"], why: "As a tree sheds its leaves, he ﷺ said." }
      ]
    },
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
      slug: "most-knowing",
      title: "None knew the Book better",
      line: "Abu Mas'ud: none left knew Allah's Book better than Ibn Mas'ud.",
      facts: ["They were with Abu Musa, at a mushaf", "He knew where each ayah came down", "He would ride far to learn more"],
      source: siyar(1, 471, "Abdullah ibn Mas'ud", "Abu al-Ahwas: I came to Abu Musa, and with him were Abdullah and Abu Mas'ud al-Ansari, looking at a mushaf. Abdullah got up and left. Abu Mas'ud said: by Allah, I do not know that the Prophet ﷺ left anyone more knowing of Allah's Book than this man standing. Ibn Mas'ud said: by Him besides whom there is no god, if I knew anyone more knowing of Allah's Book than me whom camels could reach, I would go to him.", "أعلم بكتاب الله من هذا القائم"),
      difficulty: 4,
      questions: [
        { q: "Who said it as Ibn Mas'ud got up and left?", a: "Abu Mas'ud al-Ansari", wrong: ["Abu Musa", "Hudhayfah", "Abu ad-Darda"], why: "Abu Mas'ud said: he left none more knowing of Allah's Book than this man." },
        { q: "What would Ibn Mas'ud do if he knew someone who knew more?", a: "Ride to him by camel", wrong: ["Write him a letter", "Wait for him to come", "Send his students"], why: "If camels could reach him, I would go to him, he said." },
        { q: "What did Ibn Mas'ud know about every ayah?", a: "Where and about what it came down", wrong: ["Only how to read it", "Who wrote it first", "How many letters it had"], source: siyar(1, 472, "Abdullah ibn Mas'ud", "Abdullah ibn Mirdas: Abdullah gave us a talk every Thursday, standing on his feet, and we wished he would go on. Ibn Mas'ud: if you knew my sins, not two men would walk behind me. Masruq from Abdullah: not an ayah of Allah's Book came down but I know where it came down and about what.", "إلا وأنا أعلم أين نزلت"), why: "He said: I know where it came down and about what." },
        { q: "Abu Mas'ud said many still knew the Book better than Ibn Mas'ud.", tf: false, why: "No. He said he knew none more knowing of Allah's Book." }
      ]
    },
    {
      slug: "bag-of-knowledge",
      title: "A bag full of knowledge",
      line: "Umar said of Ibn Mas'ud: a little bag filled with knowledge.",
      facts: ["Seated men nearly hid him, so short was he", "Umar's face lit up as they talked", "Umar sent him to teach in Kufa"],
      source: siyar(1, 491, "Abdullah ibn Mas'ud", "Zayd ibn Wahb: I sat with Umar when Ibn Mas'ud came; the seated men nearly hid him, he was so short. Umar laughed when he saw him, talked with him with a bright face, then watched him go and said: a little bag filled with knowledge. Amir: Abdullah had settled in Hims; Umar moved him to Kufa and wrote to them: by Allah, I have put you before myself with him, so take from him.", "كنيف ملئ علما"),
      difficulty: 3,
      questions: [
        { q: "Why could the seated men nearly hide Ibn Mas'ud?", a: "He was so short", wrong: ["He sat behind them", "It was dark", "He wore dark clothes"], why: "The seated men nearly hid him, so short was he." },
        { q: "How did Umar greet Ibn Mas'ud?", a: "He laughed and talked with a bright face", wrong: ["He turned away", "He scolded him", "He stayed silent"], why: "Umar laughed, and talked with him, his face shining." },
        { q: "What did Umar call him as he left?", a: "A little bag filled with knowledge", wrong: ["The best reader of all", "A sword of Allah", "A lamp of Madinah"], why: "Umar said: a little bag filled with knowledge." },
        { q: "Umar told the people of Kufa: with him I put you before whom?", a: "Myself", wrong: ["The people of Sham", "The people of Makkah", "My own sons"], source: siyar(1, 491, "Abdullah ibn Mas'ud", "Zayd ibn Wahb: I sat with Umar when Ibn Mas'ud came; the seated men nearly hid him, he was so short. Umar laughed when he saw him, talked with him with a bright face, then watched him go and said: a little bag filled with knowledge. Amir: Abdullah had settled in Hims; Umar moved him to Kufa and wrote to them: by Allah, I have put you before myself with him, so take from him.", "آثرتكم به على نفسي"), why: "Umar wrote: I have put you before myself with him." }
      ]
    },
    {
      slug: "every-thursday",
      title: "Teaching every Thursday",
      line: "Ibn Mas'ud taught once a week so people would not grow bored.",
      facts: ["His talk was every Thursday", "A man asked for a talk each day", "He followed the Prophet's ﷺ way"],
      source: hadith("bukhari", "70", "Abu Wa'il", "Sahih", "Abdullah gave the people a talk every Thursday. A man said: I wish you would teach us every day. He said: what stops me is that I hate to bore you. I choose the time for you as the Prophet ﷺ did with us, fearing we would grow bored.", "used to give a religious talk to the people on every Thursday"),
      difficulty: 2,
      questions: [
        { q: "On which day of the week did Ibn Mas'ud teach the people?", a: "Thursday", wrong: ["Friday", "Monday", "Saturday"], why: "He gave the people a talk every Thursday." },
        { q: "Why would he not teach every day?", a: "He hated to bore them", wrong: ["He was too busy", "He was too old", "Umar forbade it"], why: "He said: I hate to bore you." },
        { q: "Whose way was he following in this?", a: "The Prophet's ﷺ", wrong: ["Umar's", "Abu Bakr's", "The Ansar's"], why: "He chose the time as the Prophet ﷺ did with us." },
        { q: "His listeners wished his talks were longer.", tf: true, source: siyar(1, 472, "Abdullah ibn Mas'ud", "Abdullah ibn Mirdas: Abdullah gave us a talk every Thursday, standing on his feet, and we wished he would go on. Ibn Mas'ud: if you knew my sins, not two men would walk behind me. Masruq from Abdullah: not an ayah of Allah's Book came down but I know where it came down and about what.", "يخطبنا كل خمس على رجليه"), why: "Ibn Mirdas: we wished he would say more." }
      ]
    },
    {
      slug: "ten-ayahs",
      title: "Ten ayahs at a time",
      line: "They learned ten ayahs, and moved on only once they knew them.",
      facts: ["Knowing means the knowledge in them", "Ali: he read the Quran and kept to it"],
      source: siyar(1, 490, "Abdullah ibn Mas'ud", "Abdullah: when we learned ten ayahs from the Prophet ﷺ, we did not learn the ten after them until we knew what was in them. Ali was asked about Ibn Mas'ud and said: he read the Quran, then stopped at its limits, and that is enough.", "لم نتعلم من العشر التي نزلت بعدها"),
      difficulty: 3,
      questions: [
        { q: "How many ayahs did they learn at a time?", a: "Ten", wrong: ["Three", "Fifty", "A whole surah"], why: "When we learned ten ayahs, we did not go on to the next ten." },
        { q: "When did they move on to the next ten?", a: "Once they knew what was in them", wrong: ["The next morning", "After a week", "When they could recite fast"], why: "Not until we knew what was in them, he said." },
        { q: "What did Ali say about Ibn Mas'ud?", a: "He read the Quran and stopped at its limits", wrong: ["He read it fastest", "He wrote the first mushaf", "He never left Madinah"], source: siyar(1, 490, "Abdullah ibn Mas'ud", "Abdullah: when we learned ten ayahs from the Prophet ﷺ, we did not learn the ten after them until we knew what was in them. Ali was asked about Ibn Mas'ud and said: he read the Quran, then stopped at its limits, and that is enough.", "قرأ القرآن، ثم وقف عنده"), why: "Ali: he read the Quran, then stopped at it, and that is enough." }
      ]
    },
    {
      slug: "learned-man",
      title: "This learned man",
      line: "Abu Musa: do not ask me while this learned man is here.",
      facts: ["A question of inheritance", "Ibn Mas'ud gave the Prophet's ﷺ ruling", "Told by Huzayl ibn Shurahbil"],
      source: hadith("bukhari", "6736", "Huzayl ibn Shurahbil", "Sahih", "Abu Musa was asked about a daughter, a son's daughter and a sister, and gave half to the daughter and half to the sister. Ibn Mas'ud said: I will judge as the Prophet ﷺ did: half for the daughter, a sixth for the son's daughter, and the rest for the sister. Abu Musa said: do not ask me while this learned man is among you.", "as long as this learned man is among you"),
      difficulty: 4,
      questions: [
        { q: "Whose answer did Ibn Mas'ud set right?", a: "Abu Musa's", wrong: ["Umar's", "Zayd's", "Mu'adh's"], why: "Abu Musa had answered first; Ibn Mas'ud gave the Prophet's ﷺ ruling." },
        { q: "By his ruling, what did the son's daughter get?", a: "One sixth", wrong: ["One half", "Nothing", "One third"], why: "Half for the daughter, a sixth for the son's daughter." },
        { q: "Whose ruling did Ibn Mas'ud follow?", a: "The Prophet's ﷺ", wrong: ["Abu Bakr's", "Umar's", "His own view"], why: "He said: I will judge as the Prophet ﷺ did." },
        { q: "What did Abu Musa say when he heard it?", a: "Do not ask me while he is among you", wrong: ["I will not change my answer", "Ask Umar instead", "We are both right"], why: "Do not ask me as long as this learned man is among you." },
        { q: "Abu Musa said one sitting with Ibn Mas'ud was surer to him than a year's deeds.", tf: true, source: siyar(1, 493, "Abdullah ibn Mas'ud", "Abu Ubaydah: I heard Abu Musa say: a sitting I used to sit with Ibn Mas'ud is surer in my heart than a year of deeds.", "أوثق في نفسي من عمل سنة"), why: "Abu Musa: a sitting with Ibn Mas'ud is surer to me than a year's deeds." }
      ]
    },
    {
      slug: "trembling",
      title: "He trembled to say it",
      line: "Ibn Mas'ud shook with fear when he said: the Prophet ﷺ said.",
      facts: ["Then he added: like this, or near it", "He was careful with every word", "At night he hummed like bees"],
      source: siyar(1, 494, "Abdullah ibn Mas'ud", "Amr ibn Maymun: I was with Abdullah eighteen months, and heard him tell from the Messenger of Allah ﷺ only one hadith. I saw him tremble, then he said: like this, or close to it. Ubaydullah: when eyes were still, Abdullah rose, and I heard a hum from him like the hum of bees.", "صحبت عبد الله ثمانية عشر شهرا"),
      difficulty: 4,
      questions: [
        { q: "How long was Amr ibn Maymun with Ibn Mas'ud?", a: "Eighteen months", wrong: ["Three days", "Five years", "Ten years"], why: "Amr: I was with Abdullah eighteen months." },
        { q: "How many hadiths did Amr hear him tell in that time?", a: "Only one", wrong: ["Hundreds", "Seventy", "None"], why: "He heard him tell only one hadith from him ﷺ." },
        { q: "After trembling, what did he add?", a: "Like this, or close to it", wrong: ["Write it down", "I am sure of every word", "Tell no one"], why: "He said: like this, or close to it." },
        { q: "What did Ubaydullah hear from him at night?", a: "A hum like bees", wrong: ["Loud weeping", "Snoring", "Poetry"], source: siyar(1, 494, "Abdullah ibn Mas'ud", "Amr ibn Maymun: I was with Abdullah eighteen months, and heard him tell from the Messenger of Allah ﷺ only one hadith. I saw him tremble, then he said: like this, or close to it. Ubaydullah: when eyes were still, Abdullah rose, and I heard a hum from him like the hum of bees.", "دويا كدوي النحل"), why: "When eyes were still, he rose, and hummed like bees." }
      ]
    },
    {
      slug: "marks-of-tears",
      title: "Tears that marked his face",
      line: "Ibn Mas'ud's weeping left two dark marks by his eyes.",
      facts: ["Seen by Zayd ibn Wahb", "He said: if you knew my sins", "His dua: fearful, seeking refuge"],
      source: siyar(1, 495, "Abdullah ibn Mas'ud", "Zayd ibn Wahb: I saw with my own eyes two black marks from weeping in Abdullah's eyes. When people crowded him one day, he said: by Allah, if you knew what I know, you would throw dust on my head. Alqamah: Abu ad-Darda asked me where I was from. I said: Kufa. He said: is not Ibn Umm Abd among you, the keeper of the sandals, the pillow and the water jug?", "أثرين أسودين من البكاء"),
      difficulty: 4,
      questions: [
        { q: "What had weeping left by his eyes?", a: "Two dark marks", wrong: ["A scar", "Wrinkles only", "Nothing"], why: "Zayd: two black marks from weeping." },
        { q: "If people knew his sins, he said, what would they not do?", a: "Walk behind him", wrong: ["Greet him", "Pray with him", "Visit him"], source: siyar(1, 472, "Abdullah ibn Mas'ud", "Abdullah ibn Mirdas: Abdullah gave us a talk every Thursday, standing on his feet, and we wished he would go on. Ibn Mas'ud: if you knew my sins, not two men would walk behind me. Masruq from Abdullah: not an ayah of Allah's Book came down but I know where it came down and about what.", "لو تعلمون ذنوبي ما وطئ عقبي رجلان"), why: "He said: not two men would walk behind me." },
        { q: "When crowds gathered, he said they would throw what on his head?", a: "Dust", wrong: ["Flowers", "Water", "Perfume"], why: "If you knew what I know, you would throw dust on my head." },
        { q: "His dua: fearful and seeking refuge, repenting and seeking forgiveness.", tf: true, source: siyar(1, 496, "Abdullah ibn Mas'ud", "Al-Qasim: Ibn Mas'ud would say in his dua: fearful, seeking refuge; repenting, seeking forgiveness; hoping, afraid.", "خائف مستجير، تائب مستغفر"), why: "Al-Qasim: so he used to say in his dua." }
      ]
    },
    {
      slug: "richest-of-people",
      title: "The richest of people",
      line: "Ibn Mas'ud: be content with Allah's share and be the richest.",
      facts: ["Avoid the forbidden: be most careful", "Do the duties: be the best worshipper", "The God-fearing are masters"],
      source: siyar(1, 497, "Abdullah ibn Mas'ud", "Ibn Mas'ud would say when he sat: you pass through night and day, with lives cut short and deeds kept. The God-fearing are masters, the scholars are leaders, and sitting with them is increase. Abdullah: be content with what Allah has shared out, and you will be among the richest of people; keep away from the forbidden, and you will be among the most careful; do your duties, and you will be among the best worshippers. Amir ibn Abdullah ibn az-Zubayr: Ibn Mas'ud wrote in his will: my will is to Allah, to az-Zubayr ibn al-Awwam and to his son Abdullah.", "ارض بما قسم الله تكن من أغنى الناس"),
      difficulty: 3,
      questions: [
        { q: "Being content with Allah's share makes you what?", a: "Among the richest of people", wrong: ["Among the poorest", "A leader", "Well known"], why: "Be content and you will be among the richest of people." },
        { q: "What makes you among the best worshippers, he said?", a: "Doing what is made a duty", wrong: ["Fasting every day", "Never sleeping", "Living alone"], why: "Do your duties and you will be among the best worshippers." },
        { q: "Keeping away from what makes you most careful?", a: "The forbidden", wrong: ["People", "Wealth", "The market"], why: "Keep away from the forbidden, and you will be most careful." },
        { q: "He said: the God-fearing are masters, the scholars are what?", a: "Leaders", wrong: ["Servants", "Traders", "Poets"], source: siyar(1, 497, "Abdullah ibn Mas'ud", "Ibn Mas'ud would say when he sat: you pass through night and day, with lives cut short and deeds kept. The God-fearing are masters, the scholars are leaders, and sitting with them is increase. Abdullah: be content with what Allah has shared out, and you will be among the richest of people; keep away from the forbidden, and you will be among the most careful; do your duties, and you will be among the best worshippers. Amir ibn Abdullah ibn az-Zubayr: Ibn Mas'ud wrote in his will: my will is to Allah, to az-Zubayr ibn al-Awwam and to his son Abdullah.", "المتقون سادة، والفقهاء قادة"), why: "The God-fearing are masters, the scholars are leaders." }
      ]
    },
    {
      slug: "first-to-open",
      title: "Not the first to open trials",
      line: "Called by the caliph, Ibn Mas'ud went: I owe him obedience.",
      facts: ["The people of Kufa offered to protect him", "He sent them back and set out"],
      source: siyar(1, 489, "Abdullah ibn Mas'ud", "Zayd ibn Wahb: when Uthman sent for Ibn Mas'ud to come to Madinah, the people gathered and said: stay, and we will keep from you anything you dislike. He said: he has a right of obedience over me. There will be troubles and trials, and I do not want to be the first to open them. He sent the people back and went to him.", "إن له علي طاعة"),
      difficulty: 5,
      questions: [
        { q: "When the caliph called him to Madinah, what did the people offer?", a: "To keep him and protect him", wrong: ["To pay his journey", "To go with him", "To write to the caliph"], why: "They said: stay, and we will keep from you what you dislike." },
        { q: "What did he say he owed the caliph?", a: "Obedience", wrong: ["Money", "An apology", "Nothing"], why: "He said: he has a right of obedience over me." },
        { q: "What did he not want to be the first to do?", a: "Open the door to trials", wrong: ["Leave Kufa", "Speak to the caliph", "Teach in Madinah"], why: "There will be trials, and I do not want to be the first to open them." },
        { q: "Ibn Mas'ud stayed in Kufa, as the people asked.", tf: false, why: "No. He sent the people back and went to the caliph." }
      ]
    },
    {
      slug: "his-will",
      title: "His will",
      line: "Ibn Mas'ud left his will to az-Zubayr and his son Abdullah.",
      facts: ["First of all, his will was to Allah", "Az-Zubayr was his brother in faith"],
      source: siyar(1, 497, "Abdullah ibn Mas'ud", "Ibn Mas'ud would say when he sat: you pass through night and day, with lives cut short and deeds kept. The God-fearing are masters, the scholars are leaders, and sitting with them is increase. Abdullah: be content with what Allah has shared out, and you will be among the richest of people; keep away from the forbidden, and you will be among the most careful; do your duties, and you will be among the best worshippers. Amir ibn Abdullah ibn az-Zubayr: Ibn Mas'ud wrote in his will: my will is to Allah, to az-Zubayr ibn al-Awwam and to his son Abdullah.", "إن وصيتي إلى الله، وإلى الزبير"),
      difficulty: 4,
      questions: [
        { q: "After Allah, to whom did Ibn Mas'ud leave his will?", a: "Az-Zubayr and his son Abdullah", wrong: ["Umar and his son", "Abu Musa and Hudhayfah", "His brother Utbah"], why: "My will is to Allah, to az-Zubayr and to his son Abdullah." },
        { q: "Whom did he ask to lead his funeral prayer?", a: "Az-Zubayr", wrong: ["Abu Musa", "Ammar", "Abu ad-Darda"], source: siyar(1, 499, "Abdullah ibn Mas'ud", "Abu Ishaq: Ibn Mas'ud asked az-Zubayr in his will to pray over him. Ubaydullah: Ibn Mas'ud died in Madinah and was buried in al-Baqi in the year 32; he was thin, short and deep brown. Awn and others: he lived sixty-some years. Yahya ibn Abi Utbah: he lived sixty-three years.", "أوصى إلى الزبير أن يصلي عليه"), why: "He asked az-Zubayr in his will to pray over him." },
        { q: "The man he trusted at the end was the one the Prophet ﷺ made his brother.", tf: true, why: "Az-Zubayr, his brother in faith, held his will." }
      ]
    },
    {
      slug: "al-baqi",
      title: "Buried in al-Baqi",
      line: "Ibn Mas'ud passed away in Madinah in year 32, buried in al-Baqi.",
      facts: ["He lived sixty-some years", "Yahya ibn Abi Utbah: sixty-three"],
      source: siyar(1, 499, "Abdullah ibn Mas'ud", "Abu Ishaq: Ibn Mas'ud asked az-Zubayr in his will to pray over him. Ubaydullah: Ibn Mas'ud died in Madinah and was buried in al-Baqi in the year 32; he was thin, short and deep brown. Awn and others: he lived sixty-some years. Yahya ibn Abi Utbah: he lived sixty-three years.", "ودفن بالبقيع سنة اثنتين وثلاثين"),
      difficulty: 5,
      questions: [
        { q: "Where was Ibn Mas'ud buried?", a: "Al-Baqi", wrong: ["Kufa", "Uhud", "Hims"], why: "He was buried in al-Baqi, says Ubaydullah." },
        { q: "In which year did Ibn Mas'ud pass away?", a: "32", wrong: ["18", "40", "11"], why: "He died in the year 32, in Madinah." },
        { q: "How long did he live, says Yahya ibn Abi Utbah?", a: "Sixty-three years", wrong: ["Forty years", "Eighty years", "Fifty years"], source: siyar(1, 499, "Abdullah ibn Mas'ud", "Abu Ishaq: Ibn Mas'ud asked az-Zubayr in his will to pray over him. Ubaydullah: Ibn Mas'ud died in Madinah and was buried in al-Baqi in the year 32; he was thin, short and deep brown. Awn and others: he lived sixty-some years. Yahya ibn Abi Utbah: he lived sixty-three years.", "عاش ثلاثا وستين سنة"), why: "Yahya ibn Abi Utbah: he lived sixty-three years." },
        { q: "Ibn Mas'ud died in Kufa.", tf: false, why: "No. He died in Madinah and was buried in al-Baqi." }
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
      slug: "his-name",
      title: "Abu Hamzah of Banu an-Najjar",
      line: "Anas ibn Malik was an Ansari of Banu an-Najjar.",
      facts: ["His kunya was Abu Hamzah", "His mother was Umm Sulaym bint Milhan", "Adh-Dhahabi calls him the narrator of Islam"],
      source: siyar(3, 395, "Anas ibn Malik", "Adh-Dhahabi begins the life of Anas ibn Malik ibn an-Nadr ibn Damdam al-Ansari, of Banu an-Najjar.", "أنس بن مالك بن النضر بن ضمضم الأنصاري"),
      difficulty: 1,
      questions: [
        { q: "What was Anas ibn Malik's kunya?", a: "Abu Hamzah", wrong: ["Abu Hurairah", "Abu Talhah", "Abu Ayyub"], source: siyar(3, 396, "Anas ibn Malik", "The imam, the mufti, the reciter, the hadith scholar, the narrator of Islam: Abu Hamzah al-Ansari of the Khazraj and Banu an-Najjar, of Madinah, the servant of the Messenger of Allah ﷺ. He narrated much knowledge from the Prophet ﷺ, and from Abu Bakr, Umar, Uthman, Mu'adh, Abu Talhah, his mother Umm Sulaym bint Milhan and his maternal aunt Umm Haram.", "أبو حمزة الأنصاري، الخزرجي، النجاري"), why: "Abu Hamzah al-Ansari, of the Khazraj and Banu an-Najjar." },
        { q: "Which clan of the Ansar was Anas from?", a: "Banu an-Najjar", wrong: ["Banu Abd al-Ashhal", "Banu Salimah", "Banu Zafar"], source: siyar(3, 396, "Anas ibn Malik", "The imam, the mufti, the reciter, the hadith scholar, the narrator of Islam: Abu Hamzah al-Ansari of the Khazraj and Banu an-Najjar, of Madinah, the servant of the Messenger of Allah ﷺ. He narrated much knowledge from the Prophet ﷺ, and from Abu Bakr, Umar, Uthman, Mu'adh, Abu Talhah, his mother Umm Sulaym bint Milhan and his maternal aunt Umm Haram.", "أبو حمزة الأنصاري، الخزرجي، النجاري"), why: "Al-Khazraji, an-Najjari: of Banu an-Najjar." },
        { q: "Who was Anas's mother?", a: "Umm Sulaym bint Milhan", wrong: ["Umm Haram bint Milhan", "Umm Ayman", "Umm Salamah"], source: siyar(3, 396, "Anas ibn Malik", "The imam, the mufti, the reciter, the hadith scholar, the narrator of Islam: Abu Hamzah al-Ansari of the Khazraj and Banu an-Najjar, of Madinah, the servant of the Messenger of Allah ﷺ. He narrated much knowledge from the Prophet ﷺ, and from Abu Bakr, Umar, Uthman, Mu'adh, Abu Talhah, his mother Umm Sulaym bint Milhan and his maternal aunt Umm Haram.", "وأمه أم سليم بنت ملحان، وخالته أم حرام"), why: "His mother Umm Sulaym bint Milhan; Umm Haram was his aunt." },
        { q: "Adh-Dhahabi calls Anas the narrator of Islam.", tf: true, source: siyar(3, 396, "Anas ibn Malik", "The imam, the mufti, the reciter, the hadith scholar, the narrator of Islam: Abu Hamzah al-Ansari of the Khazraj and Banu an-Najjar, of Madinah, the servant of the Messenger of Allah ﷺ. He narrated much knowledge from the Prophet ﷺ, and from Abu Bakr, Umar, Uthman, Mu'adh, Abu Talhah, his mother Umm Sulaym bint Milhan and his maternal aunt Umm Haram.", "الإمام، المفتي، المقرئ، المحدث، راوية الإسلام"), why: "The imam, the mufti, the reciter, the narrator of Islam." }
      ]
    },
    {
      slug: "ten-years-old",
      title: "Ten years old",
      line: "Anas's mother and aunts kept urging the young boy on.",
      facts: ["He was twenty when the Prophet ﷺ died", "His mother and aunts urged him to serve", "So he served him for ten years"],
      source: hadith("bukhari", "5166", "Anas ibn Malik", "Sahih", "Anas: I was ten years old when the Messenger of Allah ﷺ arrived in Madinah. My mother and aunts urged me to serve the Prophet ﷺ, and I served him for ten years. When he died I was twenty.", "My mother and aunts used to urge me to serve the Prophet"),
      difficulty: 1,
      questions: [
        { q: "How old was Anas when the Prophet ﷺ came to Madinah?", a: "Ten", wrong: ["Five", "Fifteen", "Twenty"], why: "I was ten years old when he arrived at Madinah." },
        { q: "How old was Anas when the Prophet ﷺ died?", a: "Twenty", wrong: ["Ten", "Thirty", "Forty"], source: siyar(3, 397, "Anas ibn Malik", "Adh-Dhahabi: the author of at-Tahdhib listed about two hundred people who narrated from Anas. Anas: the Messenger of Allah ﷺ came to Madinah when I was ten and died when I was twenty, and my mothers urged me to serve him. He went on campaigns with him more than once and gave the pledge under the tree.", "المدينة وأنا ابن عشر، ومات وأنا ابن عشرين"), why: "He came when I was ten and died when I was twenty." },
        { q: "Who urged young Anas to keep serving the Prophet ﷺ?", a: "His mother and aunts", wrong: ["His older brothers", "The Muhajirun", "His teachers"], why: "My mother and aunts used to urge me to serve him." },
        { q: "Anas served the Prophet ﷺ for about ten years.", tf: true, why: "He came at ten and the Prophet ﷺ died when Anas was twenty." }
      ]
    },
    {
      slug: "half-khimar",
      title: "Half of her headcover",
      line: "Umm Sulaym dressed Anas in her own headcover to serve.",
      facts: ["She cut a garment from half her khimar", "She called him Unays, little Anas", "She asked the Prophet ﷺ to make dua for him"],
      source: hadith("muslim", "2481b", "Anas ibn Malik", "Sahih", "Anas: my mother came to the Messenger of Allah ﷺ. She had made my lower garment from half of her headcover and covered me with the other half. She said: this is my son Unays, I have brought him to serve you, so make dua for him.", "she prepared my lower garment out of the half of her headdress"),
      difficulty: 2,
      questions: [
        { q: "What did Umm Sulaym make Anas's garment from?", a: "Half of her headcover", wrong: ["Her husband's cloak", "A gift from Khadijah", "A new robe she bought"], why: "She prepared my lower garment out of half of her headdress." },
        { q: "What name did Umm Sulaym use for her son?", a: "Unays", wrong: ["Hamzah", "Umayr", "Malik"], source: siyar(3, 398, "Anas ibn Malik", "Anas: Umm Sulaym brought me to the Messenger of Allah ﷺ. She had made me a lower garment from half of her headcover and covered my top with the rest. She said: O Messenger of Allah, this is Unays, my son; I have brought him to serve you, so make dua for him. He said: O Allah, give him much wealth and many children. Anas: by Allah, my wealth is great, and my children and grandchildren number about a hundred today.", "هذا أنيس ابني، أتيتك به يخدمك، فادع الله له"), why: "This is Unays, my son; I brought him to serve you." },
        { q: "Why did Umm Sulaym bring Anas to the Prophet ﷺ?", a: "To serve him", wrong: ["To learn trade", "To be his scribe", "To join the army"], why: "I have brought him to you to serve you." },
        { q: "Umm Sulaym used her own headcover to dress Anas.", tf: true, source: siyar(3, 398, "Anas ibn Malik", "Anas: Umm Sulaym brought me to the Messenger of Allah ﷺ. She had made me a lower garment from half of her headcover and covered my top with the rest. She said: O Messenger of Allah, this is Unays, my son; I have brought him to serve you, so make dua for him. He said: O Allah, give him much wealth and many children. Anas: by Allah, my wealth is great, and my children and grandchildren number about a hundred today.", "قد أزرتني بنصف خمارها، وردتني ببعضه"), why: "She used half her khimar as his lower garment and the rest on top." }
      ]
    },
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
      slug: "fasting-visit",
      title: "I am fasting",
      line: "He ﷺ visited Umm Sulaym while fasting and made dua for Anas.",
      facts: ["She brought dates and butter", "He ﷺ prayed a voluntary prayer in her house", "Her special request: your servant Anas"],
      source: hadith("bukhari", "1982", "Anas ibn Malik", "Sahih", "The Prophet ﷺ visited Umm Sulaym and she brought him dates and butter. He said: put the butter and dates back in their containers, for I am fasting. Then he prayed a voluntary prayer in her house and made dua for her and her family. She said: I have a special request: your servant Anas. He left nothing good of this world or the next without asking it for me.", "Replace the ghee and dates in their respective containers for I am fasting"),
      difficulty: 2,
      questions: [
        { q: "What did Umm Sulaym offer the Prophet ﷺ on his visit?", a: "Dates and butter", wrong: ["Bread and meat", "Milk and honey", "Barley soup"], why: "She placed before him dates and ghee." },
        { q: "Why did the Prophet ﷺ not eat Umm Sulaym's dates?", a: "He was fasting", wrong: ["He was full", "They were not ripe", "He was travelling"], why: "Put them back in their containers, for I am fasting." },
        { q: "What was Umm Sulaym's special request?", a: "A dua for her son Anas", wrong: ["A house near the mosque", "A share of booty", "A wife for Anas"], why: "I have a special request: your servant Anas." },
        { q: "He ﷺ asked for only worldly good for Anas.", tf: false, why: "He left nothing good of this world or the next that he did not ask for him." }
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
      slug: "a-hundred",
      title: "Over a hundred",
      line: "The dua came true: Anas had great wealth and many children.",
      facts: ["His children and grandchildren were about a hundred", "He was among the Ansar with the most wealth", "His vineyard bore fruit twice a year"],
      source: siyar(3, 398, "Anas ibn Malik", "Anas: Umm Sulaym brought me to the Messenger of Allah ﷺ. She had made me a lower garment from half of her headcover and covered my top with the rest. She said: O Messenger of Allah, this is Unays, my son; I have brought him to serve you, so make dua for him. He said: O Allah, give him much wealth and many children. Anas: by Allah, my wealth is great, and my children and grandchildren number about a hundred today.", "فوالله إن مالي لكثير، وإن ولدي وولد ولدي يتعادون على نحو من مائة اليوم"),
      difficulty: 2,
      questions: [
        { q: "About how many children and grandchildren did Anas have?", a: "About a hundred", wrong: ["About ten", "About twenty", "About forty"], why: "My children and grandchildren number about a hundred today." },
        { q: "Among the Ansar, where did Anas stand in wealth?", a: "Among the richest", wrong: ["Among the poorest", "In the middle", "He had no wealth"], source: hadith("bukhari", "1982", "Anas ibn Malik", "Sahih", "Anas: so I am one of the richest of the Ansar.", "I am one of the richest among the Ansar"), why: "I am one of the richest among the Ansar." },
        { q: "How often did Anas's vineyard bear fruit?", a: "Twice a year", wrong: ["Once a year", "Every other year", "Every month"], source: siyar(3, 399, "Anas ibn Malik", "Anas: Allah gave me much wealth, so that a vineyard of mine bore fruit twice a year. The Prophet ﷺ visited Umm Sulaym, and she brought him dates and butter. He said: put your dates back in their container and your butter in its skin, for I am fasting. Then he prayed a voluntary prayer and made dua for her household. She said: I have a special one: your servant Anas. He left no good of this world or the next without asking it for me. Anas: I am among the Ansar with the most wealth.", "حتى إن كرما لي لتحمل في السنة مرتين"), why: "A vineyard of mine bore fruit twice a year." },
        { q: "Anas swore by Allah that his wealth had become great.", tf: true, why: "By Allah, my wealth is great." }
      ]
    },
    {
      slug: "fruit-twice",
      title: "Basil like musk",
      line: "Abu al-Aliyah described the blessed garden of Anas.",
      facts: ["Anas served the Prophet ﷺ ten years", "The Prophet ﷺ made dua for him", "His garden's basil smelled of musk"],
      source: siyar(3, 400, "Anas ibn Malik", "Abu al-Aliyah: Anas served him ten years and he made dua for him; he had a garden that gave fruit twice a year, with basil in it that smelled of musk. Musa ibn Anas: Anas went on eight campaigns. Abu Hurairah: I have not seen anyone whose prayer was more like the prayer of the Messenger of Allah ﷺ than the son of Umm Sulaym. Anas ibn Sirin: Anas had the best prayer of people, at home and on journeys. Thabit: the keeper of Anas's land came and said: your land is thirsty. Anas went out to the open land, prayed and made dua. A cloud rose, covered his land and rained until it filled his water tank, and that was in summer.", "وكان فيها ريحان يجيء منه ريح المسك"),
      difficulty: 3,
      questions: [
        { q: "What did the basil in Anas's garden smell like?", a: "Musk", wrong: ["Roses", "Rain", "Fresh bread"], why: "There was basil in it that smelled of musk." },
        { q: "Who described Anas's garden with basil like musk?", a: "Abu al-Aliyah", wrong: ["Abu Hurairah", "Thabit al-Bunani", "Ibn Sirin"], why: "Abu al-Aliyah: he served him ten years, and he made dua for him." },
        { q: "Abu al-Aliyah was asked whether Anas heard from the Prophet ﷺ. His answer?", a: "He served him ten years", wrong: ["He met him once", "He only saw him", "He heard from others"], why: "He served him ten years and he made dua for him." },
        { q: "Thumamah also said Anas's vineyard bore fruit twice a year.", tf: true, source: siyar(3, 403, "Anas ibn Malik", "Ibn Sirin and others describe Anas's turban and ring. Thumamah: the vineyard of Anas bore fruit twice a year. Sulayman at-Taymi: I heard Anas say: no one is left who prayed toward both qiblahs except me. Al-Muthanna: I heard Anas say: there is no night but I see my beloved in it, then he would weep. Someone said to Anas: won't you tell us hadith? He said: my son, whoever speaks too much rambles.", "كان كرم أنس يحمل في السنة مرتين"), why: "Thumamah: the vineyard of Anas bore fruit twice a year." }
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
      slug: "unays-errand",
      title: "Unays, did you go?",
      line: "Anas stopped by children playing, and he ﷺ only smiled.",
      facts: ["He sent Anas on an errand", "Anas stopped by children playing", "He ﷺ held his neck from behind, smiling"],
      source: hadith("muslim", "2310a", "Anas ibn Malik", "Sahih", "Anas: he ﷺ sent me on an errand. I said: by Allah I will not go, though in myself I meant to go. I went out and came upon children playing in the street. Then he ﷺ took hold of the back of my neck from behind. I looked at him and he was smiling. He said: Unays, did you go where I told you? I said: yes, I am going, O Messenger of Allah.", "I found him smiling"),
      difficulty: 2,
      questions: [
        { q: "What did Anas stop to do on his errand?", a: "Watch children playing", wrong: ["Buy dates", "Sleep in the shade", "Visit his mother"], why: "I came across children who were playing in the street." },
        { q: "How did the Prophet ﷺ look when he found Anas?", a: "Smiling", wrong: ["Angry", "Tired", "Sad"], why: "As I looked toward him I found him smiling." },
        { q: "What did he ﷺ ask the boy he found playing?", a: "Unays, did you go?", wrong: ["Why are you late?", "Who are your friends?", "Are you hungry?"], why: "Unays, did you go where I commanded you to go?" },
        { q: "The Prophet ﷺ scolded Anas in front of the children.", tf: false, why: "He held his neck gently from behind, smiling, and asked if he had gone." }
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
    },
    {
      slug: "abu-umayr",
      title: "Abu Umayr's little bird",
      line: "He ﷺ joked with Anas's little brother about his bird.",
      facts: ["The Prophet ﷺ mixed with the family", "Anas's younger brother was Abu Umayr", "An-nughayr: a small bird"],
      source: hadith("bukhari", "6129", "Anas ibn Malik", "Sahih", "Anas: the Prophet ﷺ used to mix with us, so much that he would say to a younger brother of mine: O Abu Umayr, what did the nughayr do?", "he would say to a younger brother of mine"),
      difficulty: 1,
      questions: [
        { q: "Whom did the Prophet ﷺ ask about the nughayr?", a: "Anas's younger brother", wrong: ["Anas's son", "Abu Talhah", "A boy of Makkah"], why: "He would say to a younger brother of mine: O Abu Umayr." },
        { q: "What was the nughayr?", a: "A small bird", wrong: ["A toy sword", "A little goat", "A wooden horse"], why: "What did the nughayr, a kind of bird, do?" },
        { q: "What did the Prophet ﷺ call Anas's little brother?", a: "Abu Umayr", wrong: ["Abu Hamzah", "Abu Bakr", "Abu Hurairah"], why: "O Abu Umayr, what did the nughayr do?" },
        { q: "The Prophet ﷺ was kind and playful with children.", tf: true, why: "He used to mix with us and joke with Anas's little brother." }
      ]
    },
    {
      slug: "uhud-water",
      title: "Water at Uhud",
      line: "At Uhud, Anas saw Aishah and his mother carrying water.",
      facts: ["Some people had moved back from the Prophet ﷺ", "Aishah and Umm Sulaym hurried with waterskins", "They poured water into people's mouths"],
      source: hadith("bukhari", "2880", "Anas ibn Malik", "Sahih", "Anas: on the day of Uhud, when some people moved back from the Prophet ﷺ, I saw Aishah bint Abi Bakr and Umm Sulaym hurrying with their waterskins. They poured water into the people's mouths, then went back to fill them again.", "pour the water in the mouths of the people"),
      difficulty: 2,
      questions: [
        { q: "Which two women did Anas see carrying water at Uhud?", a: "Aishah and Umm Sulaym", wrong: ["Hafsah and Zaynab", "Fatimah and Asma", "Umm Haram and Sawdah"], why: "I saw Aishah bint Abi Bakr and Umm Sulaym." },
        { q: "What were Aishah and Umm Sulaym carrying at Uhud?", a: "Waterskins", wrong: ["Swords", "Arrows", "Bread"], why: "Hurrying with their water skins." },
        { q: "What did the two women do with the water at Uhud?", a: "Poured it into people's mouths", wrong: ["Washed the horses", "Saved it for later", "Put out a fire"], why: "They would pour the water in the mouths of the people." },
        { q: "They gave water once and then left the field.", tf: false, why: "They went back to fill the waterskins again and came back." }
      ]
    },
    {
      slug: "the-hijab",
      title: "When the hijab came down",
      line: "Anas knew best how the verses of the hijab came down.",
      facts: ["It was at the wedding of Zaynab bint Jahsh", "Some guests stayed long after the meal", "He ﷺ drew a curtain between him and Anas"],
      source: hadith("bukhari", "5166", "Anas ibn Malik", "Sahih", "Anas: I knew best of all people about the hijab when it came down. It came down when the Messenger of Allah ﷺ married Zaynab bint Jahsh. He invited people to a meal; some stayed long. He went out and I with him, then came back. When they had left, he drew a curtain between me and him, and the verses of the hijab came down.", "drew a curtain between me and him"),
      difficulty: 3,
      questions: [
        { q: "At whose wedding did the verses of the hijab come down?", a: "Zaynab bint Jahsh", wrong: ["Aishah bint Abi Bakr", "Hafsah bint Umar", "Safiyyah bint Huyayy"], why: "It was revealed when he married Zaynab bint Jahsh." },
        { q: "What did the Prophet ﷺ do once the guests had left?", a: "Drew a curtain between him and Anas", wrong: ["Closed the mosque", "Sent Anas home", "Asked for more food"], why: "The Prophet ﷺ drew a curtain between me and him." },
        { q: "What did Anas say he knew best of all people?", a: "How the hijab came down", wrong: ["The battles of Badr", "The rules of zakat", "The house of Abu Bakr"], why: "I knew about the order of the hijab more than anyone." },
        { q: "All the guests left right after eating.", tf: false, why: "A few stayed with the Prophet ﷺ for a long time." }
      ]
    },
    {
      slug: "two-ears",
      title: "O you with two ears",
      line: "The Prophet ﷺ joked with Anas: O you with two ears.",
      facts: ["Dhul-udhunayn: the one with two ears", "Abu Usamah: he only meant it as a joke", "He ﷺ was kind and light with Anas"],
      source: hadith("abudawud", "5002", "Anas ibn Malik", "Sahih", "Anas: the Prophet ﷺ called me: O you with the two ears.", "O you with the two ears"),
      difficulty: 1,
      questions: [
        { q: "What did the Prophet ﷺ playfully call Anas?", a: "O you with two ears", wrong: ["O little lion", "O son of the desert", "O sleepy one"], why: "The Prophet ﷺ addressed me as: O you with the two ears." },
        { q: "Ya dha al-udhunayn: what does it mean?", a: "O you with two ears", wrong: ["O you with two hands", "O you with two names", "O you with two homes"], source: siyar(3, 402, "Anas ibn Malik", "The Prophet ﷺ said to Anas: O you with two ears. Anas was present at the opening of Tustar and brought its ruler, al-Hurmuzan, to Umar; al-Hurmuzan became Muslim and his Islam was good.", "يا ذا الأذنين"), why: "He said to Anas: O you with two ears." },
        { q: "The Prophet ﷺ said it to Anas as a joke.", tf: true, source: hadith("tirmidhi", "1992", "Anas ibn Malik", "Sahih", "He said: O possessor of two ears. Abu Usamah said: he only meant it as a joke.", "He only meant it as a joke"), why: "Abu Usamah said: he only meant it as a joke." }
      ]
    },
    {
      slug: "eight-campaigns",
      title: "Eight campaigns",
      line: "Anas went out on eight campaigns and pledged under the tree.",
      facts: ["His son Musa counted eight campaigns", "He gave the pledge under the tree", "He stayed with the Prophet ﷺ from hijrah to death"],
      source: siyar(3, 400, "Anas ibn Malik", "Abu al-Aliyah: Anas served him ten years and he made dua for him; he had a garden that gave fruit twice a year, with basil in it that smelled of musk. Musa ibn Anas: Anas went on eight campaigns. Abu Hurairah: I have not seen anyone whose prayer was more like the prayer of the Messenger of Allah ﷺ than the son of Umm Sulaym. Anas ibn Sirin: Anas had the best prayer of people, at home and on journeys. Thabit: the keeper of Anas's land came and said: your land is thirsty. Anas went out to the open land, prayed and made dua. A cloud rose, covered his land and rained until it filled his water tank, and that was in summer.", "أن أنسا غزا ثمان غزوات"),
      difficulty: 2,
      questions: [
        { q: "How many campaigns did Anas go on, says his son Musa?", a: "Eight", wrong: ["Two", "Twenty", "Forty"], why: "Musa ibn Anas: Anas went on eight campaigns." },
        { q: "Which pledge did Anas take part in?", a: "The pledge under the tree", wrong: ["The first Aqabah", "The pledge of women", "No pledge at all"], source: siyar(3, 397, "Anas ibn Malik", "Adh-Dhahabi: the author of at-Tahdhib listed about two hundred people who narrated from Anas. Anas: the Messenger of Allah ﷺ came to Madinah when I was ten and died when I was twenty, and my mothers urged me to serve him. He went on campaigns with him more than once and gave the pledge under the tree.", "وغزا معه غير مرة، وبايع تحت الشجرة"), why: "He went on campaigns with him more than once and pledged under the tree." },
        { q: "Who reports the number of Anas's campaigns?", a: "His son Musa", wrong: ["Abu Hurairah", "His mother", "Umar"], why: "Musa ibn Anas: Anas went on eight campaigns." },
        { q: "Anas stayed close to the Prophet ﷺ from the hijrah to his death.", tf: true, source: siyar(3, 397, "Anas ibn Malik", "Adh-Dhahabi: the author of at-Tahdhib listed about two hundred people who narrated from Anas. Anas: the Messenger of Allah ﷺ came to Madinah when I was ten and died when I was twenty, and my mothers urged me to serve him. He went on campaigns with him more than once and gave the pledge under the tree.", "ولازمه أكمل الملازمة منذ هاجر، وإلى أن مات"), why: "He kept with him from the hijrah until he died." }
      ]
    },
    {
      slug: "last-look",
      title: "The last look",
      line: "On his last Monday, he ﷺ lifted the curtain and smiled.",
      facts: ["Abu Bakr was leading the prayer", "His face was like a page of the mushaf", "He ﷺ died that same day"],
      source: hadith("bukhari", "680", "Anas ibn Malik", "Sahih", "Anas: Abu Bakr led the people in prayer in the Prophet's ﷺ last illness. On Monday, while they stood in rows, the Prophet ﷺ lifted the curtain of his room and looked at us. His face was like a page of the mushaf, and he smiled. He signalled us to finish our prayer, let the curtain fall, and died that same day.", "he smiled cheerfully"),
      difficulty: 3,
      questions: [
        { q: "Who was leading the prayer in the Prophet's ﷺ last illness?", a: "Abu Bakr", wrong: ["Umar", "Ali", "Bilal"], why: "Abu Bakr used to lead the people in prayer in his last illness." },
        { q: "On which day did the Prophet ﷺ lift the curtain?", a: "Monday", wrong: ["Friday", "Thursday", "Saturday"], why: "Till it was Monday, when the people were in rows." },
        { q: "What did the Prophet ﷺ do as he looked at the rows?", a: "Smiled", wrong: ["Wept", "Called Abu Bakr", "Gave a talk"], why: "He smiled cheerfully." },
        { q: "The Prophet ﷺ died on the same day.", tf: true, why: "He let the curtain fall and died on that same day." }
      ]
    },
    {
      slug: "to-bahrain",
      title: "Sent to Bahrain",
      line: "Abu Bakr sent young Anas to collect zakat in Bahrain.",
      facts: ["Abu Bakr worried he was young", "Umar: he is sharp and can write", "Abu Bakr wrote him the zakat letter"],
      source: hadith("bukhari", "1454", "Anas ibn Malik", "Sahih", "Anas: when Abu Bakr sent me to Bahrain, he wrote this to me: these are the rules of zakat which the Messenger of Allah ﷺ made obligatory on the Muslims.", "he wrote to me the following"),
      difficulty: 3,
      questions: [
        { q: "Where did Abu Bakr send Anas to collect zakat?", a: "Bahrain", wrong: ["Yemen", "Syria", "Egypt"], why: "When Abu Bakr sent me to Bahrain, he wrote to me." },
        { q: "What did Abu Bakr give Anas for Bahrain?", a: "A written letter on zakat", wrong: ["An army", "A sword", "A ship"], why: "He wrote to me the rules of zakat." },
        { q: "What did Umar say to convince Abu Bakr to send Anas?", a: "He is sharp and can write", wrong: ["He is rich", "He is strong", "He is from Quraysh"], source: siyar(3, 401, "Anas ibn Malik", "Adh-Dhahabi: this is a clear karamah, proven by two chains. Abu Bakr wanted to send Anas to Bahrain to collect zakat, and said: he is a young man. Umar said: send him, for he is sharp and can write. When Abu Bakr died, Anas came to Umar, who said: bring what you have. Anas said: O Commander of the Believers, the pledge first. Umar stretched out his hand. Umar told him to keep the riding camels he brought: it is yours. It was four thousand. Anas: I travelled with Jarir ibn Abdullah and he served me.", "قال: ابعثه، فإنه لبيب كاتب"), why: "Send him, for he is sharp and a writer." },
        { q: "Abu Bakr first hesitated because Anas was young.", tf: true, source: siyar(3, 401, "Anas ibn Malik", "Adh-Dhahabi: this is a clear karamah, proven by two chains. Abu Bakr wanted to send Anas to Bahrain to collect zakat, and said: he is a young man. Umar said: send him, for he is sharp and can write. When Abu Bakr died, Anas came to Umar, who said: bring what you have. Anas said: O Commander of the Believers, the pledge first. Umar stretched out his hand. Umar told him to keep the riding camels he brought: it is yours. It was four thousand. Anas: I travelled with Jarir ibn Abdullah and he served me.", "إني أردت أن أبعث هذا على البحرين، وهو فتى شاب"), why: "I wanted to send this one to Bahrain, and he is a young man." }
      ]
    },
    {
      slug: "pledge-first",
      title: "The pledge first",
      line: "Back from Bahrain, Anas gave Umar his pledge first.",
      facts: ["Abu Bakr had died while Anas was away", "Umar asked for what he had brought", "Anas said: the pledge first"],
      source: siyar(3, 401, "Anas ibn Malik", "Adh-Dhahabi: this is a clear karamah, proven by two chains. Abu Bakr wanted to send Anas to Bahrain to collect zakat, and said: he is a young man. Umar said: send him, for he is sharp and can write. When Abu Bakr died, Anas came to Umar, who said: bring what you have. Anas said: O Commander of the Believers, the pledge first. Umar stretched out his hand. Umar told him to keep the riding camels he brought: it is yours. It was four thousand. Anas: I travelled with Jarir ibn Abdullah and he served me.", "قال: يا أمير المؤمنين، البيعة أولا"),
      difficulty: 3,
      questions: [
        { q: "When Anas came back, who had become caliph?", a: "Umar", wrong: ["Abu Bakr", "Uthman", "Ali"], why: "When Abu Bakr died, Anas came to Umar." },
        { q: "Umar asked Anas for what he brought. Anas said first?", a: "The pledge first", wrong: ["Count it first", "Let me rest first", "Pay me first"], why: "O Commander of the Believers, the pledge first." },
        { q: "What did Umar do when Anas asked for the pledge?", a: "Stretched out his hand", wrong: ["Refused it", "Sent him away", "Called the people"], why: "So he stretched out his hand." },
        { q: "Anas gave the zakat before giving his pledge to Umar.", tf: false, why: "He said: the pledge first, and Umar stretched out his hand." }
      ]
    },
    {
      slug: "four-thousand",
      title: "It is yours",
      line: "Umar let Anas keep the camels: four thousand.",
      facts: ["Anas brought riding camels from his work", "Umar said: the wealth is yours", "It came to four thousand"],
      source: siyar(3, 401, "Anas ibn Malik", "Adh-Dhahabi: this is a clear karamah, proven by two chains. Abu Bakr wanted to send Anas to Bahrain to collect zakat, and said: he is a young man. Umar said: send him, for he is sharp and can write. When Abu Bakr died, Anas came to Umar, who said: bring what you have. Anas said: O Commander of the Believers, the pledge first. Umar stretched out his hand. Umar told him to keep the riding camels he brought: it is yours. It was four thousand. Anas: I travelled with Jarir ibn Abdullah and he served me.", "قال: وإن كان، فهو لك"),
      difficulty: 3,
      questions: [
        { q: "What did Umar ask if Anas had brought back?", a: "Riding camels", wrong: ["Gold coins", "Prisoners", "Books"], why: "Umar: Anas, did you bring us riding camels? I said: yes." },
        { q: "What did Umar decide about the camels Anas brought?", a: "They are yours", wrong: ["Sell them", "Give them to the army", "Send them back"], why: "Bring them, and the wealth is yours." },
        { q: "How much did Umar's gift to Anas come to?", a: "Four thousand", wrong: ["Four hundred", "Forty", "Forty thousand"], why: "And it was four thousand." },
        { q: "Umar took it back when he heard it was a lot.", tf: false, why: "I said it is more than that. He said: even so, it is yours." }
      ]
    },
    {
      slug: "at-tustar",
      title: "At Tustar",
      line: "Anas brought al-Hurmuzan from Tustar to Umar.",
      facts: ["Anas was present at the opening of Tustar", "Al-Hurmuzan was its ruler", "He became Muslim, and his Islam was good"],
      source: siyar(3, 402, "Anas ibn Malik", "The Prophet ﷺ said to Anas: O you with two ears. Anas was present at the opening of Tustar and brought its ruler, al-Hurmuzan, to Umar; al-Hurmuzan became Muslim and his Islam was good.", "وقد شهد أنس فتح تستر، فقدم على عمر بصاحبها الهرمزان"),
      difficulty: 3,
      questions: [
        { q: "Which city's opening did Anas witness?", a: "Tustar", wrong: ["Damascus", "Alexandria", "Makkah"], why: "Anas was present at the opening of Tustar." },
        { q: "Whom did Anas bring from Tustar to Umar?", a: "Its ruler, al-Hurmuzan", wrong: ["Its judge", "Its poet", "Its treasurer"], why: "He brought its ruler al-Hurmuzan to Umar." },
        { q: "What happened to al-Hurmuzan after meeting Umar?", a: "He became Muslim", wrong: ["He fled", "He went back to Persia", "He was sold"], why: "He became Muslim and his Islam was good." },
        { q: "Al-Hurmuzan's Islam was good.", tf: true, why: "Fa-aslama wa hasuna islamuh: he became Muslim and did well." }
      ]
    },
    {
      slug: "jarir-served",
      title: "Jarir served him",
      line: "Jarir served Anas because of how the Ansar served the Prophet ﷺ.",
      facts: ["Anas travelled with Jarir ibn Abdullah", "Jarir was older than Anas", "He vowed to serve any Ansari he travelled with"],
      source: hadith("muslim", "2513", "Anas ibn Malik", "Sahih", "Anas: I set out on a journey with Jarir ibn Abdullah, and he served me. I said: do not. He said: I saw the Ansar do something for the Messenger of Allah ﷺ, and I swore that whenever I travel with one of the Ansar I will serve him.", "he used to serve me"),
      difficulty: 3,
      questions: [
        { q: "Who served Anas on a journey?", a: "Jarir ibn Abdullah", wrong: ["Abu Musa", "Salman", "Bilal"], why: "I set out with Jarir ibn Abdullah and he used to serve me." },
        { q: "Why did Jarir serve Anas?", a: "He saw how the Ansar served the Prophet ﷺ", wrong: ["Anas paid him", "Anas was ill", "Umar told him to"], why: "I saw the Ansar doing this with the Messenger of Allah ﷺ." },
        { q: "Who was older, Jarir or Anas?", a: "Jarir", wrong: ["Anas", "They were the same age", "No one knows"], why: "Jarir was older than Anas." },
        { q: "Anas told Jarir not to serve him.", tf: true, why: "I said to him: don't do that." }
      ]
    },
    {
      slug: "his-prayer",
      title: "A prayer like his ﷺ",
      line: "Abu Hurairah: no one's prayer was more like the Prophet's ﷺ.",
      facts: ["Abu Hurairah praised the son of Umm Sulaym", "Anas ibn Sirin: best prayer at home and travel", "He stood long in prayer"],
      source: siyar(3, 400, "Anas ibn Malik", "Abu al-Aliyah: Anas served him ten years and he made dua for him; he had a garden that gave fruit twice a year, with basil in it that smelled of musk. Musa ibn Anas: Anas went on eight campaigns. Abu Hurairah: I have not seen anyone whose prayer was more like the prayer of the Messenger of Allah ﷺ than the son of Umm Sulaym. Anas ibn Sirin: Anas had the best prayer of people, at home and on journeys. Thabit: the keeper of Anas's land came and said: your land is thirsty. Anas went out to the open land, prayed and made dua. A cloud rose, covered his land and rained until it filled his water tank, and that was in summer.", "ما رأيت أحدا أشبه بصلاة رسول الله -صلى الله عليه وسلم - من ابن أم سليم"),
      difficulty: 3,
      questions: [
        { q: "Whose prayer did Abu Hurairah find most like the Prophet's ﷺ?", a: "The son of Umm Sulaym", wrong: ["The son of Umar", "The son of Abbas", "The son of Mas'ud"], why: "No one prayed more like him ﷺ than the son of Umm Sulaym, Anas." },
        { q: "Who said Anas had the best prayer at home and on journeys?", a: "Anas ibn Sirin", wrong: ["Abu Hurairah", "Umar", "Thabit"], source: siyar(3, 400, "Anas ibn Malik", "Abu al-Aliyah: Anas served him ten years and he made dua for him; he had a garden that gave fruit twice a year, with basil in it that smelled of musk. Musa ibn Anas: Anas went on eight campaigns. Abu Hurairah: I have not seen anyone whose prayer was more like the prayer of the Messenger of Allah ﷺ than the son of Umm Sulaym. Anas ibn Sirin: Anas had the best prayer of people, at home and on journeys. Thabit: the keeper of Anas's land came and said: your land is thirsty. Anas went out to the open land, prayed and made dua. A cloud rose, covered his land and rained until it filled his water tank, and that was in summer.", "كان أنس بن مالك أحسن الناس صلاة في الحضر والسفر"), why: "Anas ibn Sirin: he had the best prayer, at home and on journeys." },
        { q: "Ibn Umm Sulaym: whom did Abu Hurairah mean?", a: "Anas", wrong: ["Abu Talhah", "Al-Bara", "Abu Umayr"], why: "The son of Umm Sulaym, meaning Anas." },
        { q: "Anas prayed well only at home, not on journeys.", tf: false, why: "He had the best prayer at home and on journeys." }
      ]
    },
    {
      slug: "rain-cloud",
      title: "The cloud over his land",
      line: "Anas prayed for his thirsty land, and a cloud rained on it.",
      facts: ["It was in the summer", "Rain filled his water tank", "Adh-Dhahabi: a clear karamah, from two chains"],
      source: siyar(3, 400, "Anas ibn Malik", "Abu al-Aliyah: Anas served him ten years and he made dua for him; he had a garden that gave fruit twice a year, with basil in it that smelled of musk. Musa ibn Anas: Anas went on eight campaigns. Abu Hurairah: I have not seen anyone whose prayer was more like the prayer of the Messenger of Allah ﷺ than the son of Umm Sulaym. Anas ibn Sirin: Anas had the best prayer of people, at home and on journeys. Thabit: the keeper of Anas's land came and said: your land is thirsty. Anas went out to the open land, prayed and made dua. A cloud rose, covered his land and rained until it filled his water tank, and that was in summer.", "فثارت سحابة، وغشيت أرضه، ومطرت، حتى ملأت صهريجه"),
      difficulty: 3,
      questions: [
        { q: "What did the keeper of Anas's land tell him?", a: "Your land is thirsty", wrong: ["Your land was sold", "Your trees burned", "Your camels ran off"], source: siyar(3, 400, "Anas ibn Malik", "Abu al-Aliyah: Anas served him ten years and he made dua for him; he had a garden that gave fruit twice a year, with basil in it that smelled of musk. Musa ibn Anas: Anas went on eight campaigns. Abu Hurairah: I have not seen anyone whose prayer was more like the prayer of the Messenger of Allah ﷺ than the son of Umm Sulaym. Anas ibn Sirin: Anas had the best prayer of people, at home and on journeys. Thabit: the keeper of Anas's land came and said: your land is thirsty. Anas went out to the open land, prayed and made dua. A cloud rose, covered his land and rained until it filled his water tank, and that was in summer.", "جاء قيم أرض أنس، فقال: عطشت أرضوك"), why: "The keeper came and said: your land is thirsty." },
        { q: "What did Anas do when told his land was dry?", a: "Prayed and made dua", wrong: ["Dug a new well", "Bought water", "Moved away"], why: "He went out to the open land, prayed and made dua." },
        { q: "What did the rain fill on Anas's land?", a: "His water tank", wrong: ["The river", "The mosque", "The market wells"], why: "It rained until it filled his water tank." },
        { q: "Adh-Dhahabi doubted the story of the cloud.", tf: false, source: siyar(3, 401, "Anas ibn Malik", "Adh-Dhahabi: this is a clear karamah, proven by two chains. Abu Bakr wanted to send Anas to Bahrain to collect zakat, and said: he is a young man. Umar said: send him, for he is sharp and can write. When Abu Bakr died, Anas came to Umar, who said: bring what you have. Anas said: O Commander of the Believers, the pledge first. Umar stretched out his hand. Umar told him to keep the riding camels he brought: it is yours. It was four thousand. Anas: I travelled with Jarir ibn Abdullah and he served me.", "قلت: هذه كرامة بينة ثبتت بإسنادين"), why: "He said: a clear karamah, proven by two chains." }
      ]
    },
    {
      slug: "both-qiblahs",
      title: "Both qiblahs",
      line: "Anas outlived everyone who prayed toward both qiblahs.",
      facts: ["The first qiblah was Jerusalem", "Then the qiblah turned to the Kaaba", "Anas: none is left but me"],
      source: hadith("bukhari", "4489", "Anas ibn Malik", "Sahih", "Anas: none remains of those who prayed toward both qiblahs, Jerusalem and Makkah, except me.", "None remains of those who prayed facing both Qiblas"),
      difficulty: 2,
      questions: [
        { q: "Anas was the last left of those who prayed toward what?", a: "Both qiblahs", wrong: ["The Kaaba only", "Jerusalem only", "No qiblah"], why: "None remains of those who prayed facing both qiblas except me." },
        { q: "Which two qiblahs did Anas pray toward?", a: "Jerusalem and the Kaaba", wrong: ["Ta'if and Makkah", "Quba and Madinah", "Yemen and Sham"], why: "Both qiblas, that is Jerusalem and Makkah." },
        { q: "Ma baqiya ahad salla al-qiblatayn ghayri: who said it?", a: "Anas", wrong: ["Abu Bakr", "Bilal", "Abu Musa"], source: siyar(3, 403, "Anas ibn Malik", "Ibn Sirin and others describe Anas's turban and ring. Thumamah: the vineyard of Anas bore fruit twice a year. Sulayman at-Taymi: I heard Anas say: no one is left who prayed toward both qiblahs except me. Al-Muthanna: I heard Anas say: there is no night but I see my beloved in it, then he would weep. Someone said to Anas: won't you tell us hadith? He said: my son, whoever speaks too much rambles.", "ما بقي أحد صلى القبلتين غيري"), why: "Sulayman at-Taymi heard Anas say it." },
        { q: "Anas prayed toward Jerusalem before the qiblah changed.", tf: true, why: "He was among those who prayed facing both qiblas." }
      ]
    },
    {
      slug: "my-beloved",
      title: "Every night",
      line: "Anas: there is no night but I see my beloved in it.",
      facts: ["He said it in his old age", "Then he would weep", "Al-Muthanna ibn Sa'id heard it"],
      source: siyar(3, 403, "Anas ibn Malik", "Ibn Sirin and others describe Anas's turban and ring. Thumamah: the vineyard of Anas bore fruit twice a year. Sulayman at-Taymi: I heard Anas say: no one is left who prayed toward both qiblahs except me. Al-Muthanna: I heard Anas say: there is no night but I see my beloved in it, then he would weep. Someone said to Anas: won't you tell us hadith? He said: my son, whoever speaks too much rambles.", "ما من ليلة إلا وأنا أرى فيها حبيبي"),
      difficulty: 3,
      questions: [
        { q: "How often did Anas say he saw his beloved?", a: "Every night", wrong: ["Once a year", "Every Friday", "Only in Ramadan"], why: "There is no night but I see my beloved in it." },
        { q: "What did Anas do after saying he saw his beloved?", a: "Wept", wrong: ["Laughed", "Slept", "Wrote it down"], why: "Then he would weep." },
        { q: "Who heard Anas speak of seeing his beloved each night?", a: "Al-Muthanna ibn Sa'id", wrong: ["Abu Hurairah", "Umar", "Jarir"], why: "Al-Muthanna ibn Sa'id: I heard Anas say it." },
        { q: "Anas loved the Prophet ﷺ deeply long after he died.", tf: true, why: "He saw his beloved every night, then wept." }
      ]
    },
    {
      slug: "speak-less",
      title: "Whoever speaks too much",
      line: "Asked for more hadith, Anas warned against speaking too much.",
      facts: ["They asked: won't you tell us hadith?", "He said: my son", "Whoever speaks too much rambles"],
      source: siyar(3, 403, "Anas ibn Malik", "Ibn Sirin and others describe Anas's turban and ring. Thumamah: the vineyard of Anas bore fruit twice a year. Sulayman at-Taymi: I heard Anas say: no one is left who prayed toward both qiblahs except me. Al-Muthanna: I heard Anas say: there is no night but I see my beloved in it, then he would weep. Someone said to Anas: won't you tell us hadith? He said: my son, whoever speaks too much rambles.", "يا بني، إنه من يكثر يهجر"),
      difficulty: 3,
      questions: [
        { q: "What did Anas warn happens to one who speaks too much?", a: "He rambles", wrong: ["He gets rich", "He is loved", "He sleeps less"], why: "My son, whoever speaks too much rambles." },
        { q: "What were the people asking Anas for?", a: "To tell them hadith", wrong: ["Money", "A house", "A wife"], why: "It was said to him: won't you tell us hadith?" },
        { q: "How did Anas begin his answer?", a: "My son", wrong: ["My brother", "O people", "O Commander"], why: "He said: O my son, whoever speaks too much rambles." },
        { q: "Anas was careful about narrating too much.", tf: true, why: "He warned that whoever speaks too much rambles." }
      ]
    },
    {
      slug: "ready-to-shake-hands",
      title: "Ready to shake hands",
      line: "Anas shook hands warmly and kept his hand scented for it.",
      facts: ["Told in Al-Adab al-Mufrad 966 and 1012", "He stroked a young man's head three times", "He oiled his hand each morning"],
      source: hadith("adab", "966", "Salamah ibn Wardan", "Hasan (Al-Albani)", "Salamah ibn Wardan said: I saw Anas ibn Malik shaking hands with people. He asked me: who are you? I said: a freed man of Banu Layth. He stroked my head three times and said: may Allah bless you.", "He stroked my head three times and said"),
      difficulty: 2,
      questions: [
        { q: "What did Salamah see Anas doing with people?", a: "Shaking hands", wrong: ["Selling dates", "Reading letters", "Leading a prayer"], source: hadith("adab", "966", "Salamah ibn Wardan", "Hasan (Al-Albani)", "Salamah ibn Wardan said: I saw Anas ibn Malik shaking hands with people. He asked me: who are you? I said: a freed man of Banu Layth. He stroked my head three times and said: may Allah bless you.", "I saw Anas ibn Malik shake hands with some people and he asked me"), why: "I saw Anas ibn Malik shake hands with some people." },
        { q: "What did Anas ask Salamah?", a: "Who he was", wrong: ["Where he prayed", "How old he was", "What he had eaten"], source: hadith("adab", "966", "Salamah ibn Wardan", "Hasan (Al-Albani)", "Salamah ibn Wardan said: I saw Anas ibn Malik shaking hands with people. He asked me: who are you? I said: a freed man of Banu Layth. He stroked my head three times and said: may Allah bless you.", "I saw Anas ibn Malik shake hands with some people and he asked me"), why: "He asked me: and who are you?" },
        { q: "How many times did Anas stroke Salamah's head?", a: "Three", wrong: ["Once", "Twice", "Seven"], source: hadith("adab", "966", "Salamah ibn Wardan", "Hasan (Al-Albani)", "Salamah ibn Wardan said: I saw Anas ibn Malik shaking hands with people. He asked me: who are you? I said: a freed man of Banu Layth. He stroked my head three times and said: may Allah bless you.", "He stroked my head three times and said"), why: "He stroked my head three times, Salamah said." },
        { q: "What did Anas say as he stroked his head?", a: "May Allah bless you", wrong: ["Learn the Quran", "Go home now", "Greet your people"], source: hadith("adab", "966", "Salamah ibn Wardan", "Hasan (Al-Albani)", "Salamah ibn Wardan said: I saw Anas ibn Malik shaking hands with people. He asked me: who are you? I said: a freed man of Banu Layth. He stroked my head three times and said: may Allah bless you.", "He stroked my head three times and said"), why: "He stroked my head three times and said: may Allah bless you." },
        { q: "What did Anas put on his hand each morning?", a: "Scented oil", wrong: ["Henna", "Ink", "Ash"], source: hadith("adab", "1012", "Thabit al-Bunani", "Sahih (Al-Albani)", "Thabit said: every morning Anas would put scented oil on his hand, so it was ready for shaking hands with his brothers.", "Anas used to oil his hand with scented oil in the morning for the sake of shaking hands with his brothers"), why: "Anas used to oil his hand with scented oil in the morning." },
        { q: "Anas oiled his hand each morning for shaking hands with his brothers.", tf: true, source: hadith("adab", "1012", "Thabit al-Bunani", "Sahih (Al-Albani)", "Thabit said: every morning Anas would put scented oil on his hand, so it was ready for shaking hands with his brothers.", "Anas used to oil his hand with scented oil in the morning for the sake of shaking hands with his brothers"), why: "Yes. It was for the sake of shaking hands with his brothers." }
      ]
    },
    {
      slug: "dua-for-his-brothers",
      title: "A dua for his brothers",
      line: "Visitors from Basra asked Anas to make dua for them.",
      facts: ["Told by Anas in Al-Adab al-Mufrad 633", "Good in this world and the next", "Gifts bring love, Anas said"],
      source: hadith("adab", "633", "Anas ibn Malik", "Sahih (Al-Albani)", "Anas was told: your brothers have come to you from Basra, wanting you to make dua for them. He said: O Allah, forgive them and have mercy on them, give them good in this world and good in the next, and protect them from the punishment of the Fire. They asked for more and he said the same. He said: if you are given this, you have been given the good of this world and the next.", "If you are given this, you have been given the good of this world and the Next"),
      difficulty: 2,
      questions: [
        { q: "Where had Anas's visiting brothers come from?", a: "Basra", wrong: ["Kufa", "Makkah", "Damascus"], source: hadith("adab", "633", "Anas ibn Malik", "Sahih (Al-Albani)", "Anas was told: your brothers have come to you from Basra, wanting you to make dua for them. He said: O Allah, forgive them and have mercy on them, give them good in this world and good in the next, and protect them from the punishment of the Fire. They asked for more and he said the same. He said: if you are given this, you have been given the good of this world and the next.", "Your brothers have come to you from Basra"), why: "Your brothers have come to you from Basra, Anas was told." },
        { q: "What did the visitors want from Anas?", a: "A dua for them", wrong: ["A loan of money", "A camel to ride", "A letter to the caliph"], source: hadith("adab", "633", "Anas ibn Malik", "Sahih (Al-Albani)", "Anas was told: your brothers have come to you from Basra, wanting you to make dua for them. He said: O Allah, forgive them and have mercy on them, give them good in this world and good in the next, and protect them from the punishment of the Fire. They asked for more and he said the same. He said: if you are given this, you have been given the good of this world and the next.", "wanting for you to make supplication to Allah for them"), why: "They wanted him to make supplication to Allah for them." },
        { q: "What did Anas ask Allah to protect them from?", a: "The punishment of the Fire", wrong: ["Hunger and thirst", "Long journeys", "Cold winters"], source: hadith("adab", "633", "Anas ibn Malik", "Sahih (Al-Albani)", "Anas was told: your brothers have come to you from Basra, wanting you to make dua for them. He said: O Allah, forgive them and have mercy on them, give them good in this world and good in the next, and protect them from the punishment of the Fire. They asked for more and he said the same. He said: if you are given this, you have been given the good of this world and the next.", "Give them good in this world and good in the Next World and protect them from the punishment of the Fire"), why: "Protect them from the punishment of the Fire, Anas prayed." },
        { q: "When they asked for more, Anas made a new and longer dua.", tf: false, source: hadith("adab", "633", "Anas ibn Malik", "Sahih (Al-Albani)", "Anas was told: your brothers have come to you from Basra, wanting you to make dua for them. He said: O Allah, forgive them and have mercy on them, give them good in this world and good in the next, and protect them from the punishment of the Fire. They asked for more and he said the same. He said: if you are given this, you have been given the good of this world and the next.", "They asked him to say more and he said repeated the same thing"), why: "No. He repeated the same thing." },
        { q: "What did Anas say that dua gives a person?", a: "The good of this world and the next", wrong: ["A long life only", "Wealth only", "Many children only"], source: hadith("adab", "633", "Anas ibn Malik", "Sahih (Al-Albani)", "Anas was told: your brothers have come to you from Basra, wanting you to make dua for them. He said: O Allah, forgive them and have mercy on them, give them good in this world and good in the next, and protect them from the punishment of the Fire. They asked for more and he said the same. He said: if you are given this, you have been given the good of this world and the next.", "If you are given this, you have been given the good of this world and the Next"), why: "If you are given this, you have the good of this world and the next." },
        { q: "What did Anas say exchanging gifts brings?", a: "Love between you", wrong: ["Debts between you", "Pride in the giver", "Envy in the house"], source: hadith("adab", "595", "Thabit al-Bunani", "Sahih (Al-Albani)", "Anas said: my son, exchange gifts, it will bring about love between you.", "exchange gifts, it will bring about love between you"), why: "Exchange gifts, it will bring about love between you, Anas said." }
      ]
    },
    {
      slug: "tharid",
      title: "A bowl for thirty",
      line: "Too weak to fast, Anas fed thirty poor people.",
      facts: ["He grew too old and weak to fast", "He made a big bowl of tharid", "He invited thirty poor people"],
      source: siyar(3, 405, "Anas ibn Malik", "Ayyub: Anas became too weak to fast, so he made a large bowl of tharid, invited thirty poor people and fed them. Adh-Dhahabi: it is established that Anas was born ten years before the year of the hijrah.", "ضعف أنس عن الصوم، فصنع جفنة من ثريد، ودعا ثلاثين مسكينا، فأطعمهم"),
      difficulty: 2,
      questions: [
        { q: "What did Anas do when he was too weak to fast?", a: "Fed poor people", wrong: ["Fasted anyway", "Paid a soldier", "Gave nothing"], why: "He made a bowl of tharid and fed thirty poor people." },
        { q: "How many poor people did Anas feed?", a: "Thirty", wrong: ["Three", "Seven", "Three hundred"], why: "He invited thirty poor people and fed them." },
        { q: "What food did Anas make for the poor?", a: "Tharid", wrong: ["Dates only", "Milk", "Honey"], why: "He made a large bowl of tharid." },
        { q: "Anas fed the poor because he was too weak to fast.", tf: true, why: "Anas became too weak to fast, so he fed them." }
      ]
    },
    {
      slug: "his-hadith",
      title: "2,286 hadith",
      line: "Anas is one of the great narrators of hadith.",
      facts: ["About two hundred people narrated from him", "His Musnad has 2,286 hadith", "Bukhari and Muslim agree on 180"],
      source: siyar(3, 406, "Anas ibn Malik", "The most correct view, held by many: Anas died in the year 93, so his age was one hundred and three. His hadith in his Musnad number 2,286. Bukhari and Muslim agree on 180 of them; Bukhari alone has 80 and Muslim alone 90.", "(مسنده) : ألفان ومائتان وستة وثمانون"),
      difficulty: 4,
      questions: [
        { q: "How many hadith are in Anas's Musnad?", a: "2,286", wrong: ["286", "1,286", "3,286"], why: "His Musnad: two thousand two hundred and eighty-six." },
        { q: "On how many of Anas's hadith do Bukhari and Muslim agree?", a: "180", wrong: ["18", "80", "1,800"], source: siyar(3, 406, "Anas ibn Malik", "The most correct view, held by many: Anas died in the year 93, so his age was one hundred and three. His hadith in his Musnad number 2,286. Bukhari and Muslim agree on 180 of them; Bukhari alone has 80 and Muslim alone 90.", "اتفق له: البخاري، ومسلم على مائة وثمانين حديثا"), why: "Bukhari and Muslim agree on 180 hadith." },
        { q: "About how many people narrated from Anas, per at-Tahdhib?", a: "About two hundred", wrong: ["About twenty", "About two thousand", "Only five"], source: siyar(3, 397, "Anas ibn Malik", "Adh-Dhahabi: the author of at-Tahdhib listed about two hundred people who narrated from Anas. Anas: the Messenger of Allah ﷺ came to Madinah when I was ten and died when I was twenty, and my mothers urged me to serve him. He went on campaigns with him more than once and gave the pledge under the tree.", "وقد سرد صاحب (التهذيب) نحو مائتي نفس من الرواة عن أنس"), why: "At-Tahdhib lists about two hundred narrators from Anas." },
        { q: "Abu Bakr, Umar and Uthman are among those Anas narrated from.", tf: true, source: siyar(3, 396, "Anas ibn Malik", "The imam, the mufti, the reciter, the hadith scholar, the narrator of Islam: Abu Hamzah al-Ansari of the Khazraj and Banu an-Najjar, of Madinah, the servant of the Messenger of Allah ﷺ. He narrated much knowledge from the Prophet ﷺ, and from Abu Bakr, Umar, Uthman, Mu'adh, Abu Talhah, his mother Umm Sulaym bint Milhan and his maternal aunt Umm Haram.", "وعن: أبي بكر، وعمر، وعثمان، ومعاذ"), why: "He narrated from Abu Bakr, Umar, Uthman and Mu'adh." }
      ]
    },
    {
      slug: "his-end",
      title: "A hundred and three years",
      line: "Anas died in the year 93, at about one hundred and three.",
      facts: ["He was born ten years before the hijrah", "He died in 93 on the most correct view", "His age then: one hundred and three"],
      source: siyar(3, 406, "Anas ibn Malik", "The most correct view, held by many: Anas died in the year 93, so his age was one hundred and three. His hadith in his Musnad number 2,286. Bukhari and Muslim agree on 180 of them; Bukhari alone has 80 and Muslim alone 90.", "وقال عدة - وهو الأصح -: مات سنة ثلاث وتسعين"),
      difficulty: 3,
      questions: [
        { q: "When was Anas born, says adh-Dhahabi?", a: "Ten years before the hijrah", wrong: ["The year of the hijrah", "Ten years after the hijrah", "The year of Badr"], source: siyar(3, 405, "Anas ibn Malik", "Ayyub: Anas became too weak to fast, so he made a large bowl of tharid, invited thirty poor people and fed them. Adh-Dhahabi: it is established that Anas was born ten years before the year of the hijrah.", "قلت: ثبت مولد أنس قبل عام الهجرة بعشر سنين"), why: "Anas was born ten years before the year of the hijrah." },
        { q: "In which year did Anas die, on the most correct view?", a: "The year 93", wrong: ["The year 40", "The year 60", "The year 120"], why: "Many said, and it is the most correct: he died in the year 93." },
        { q: "How old was Anas when he died, on that view?", a: "One hundred and three", wrong: ["Sixty-three", "Eighty", "One hundred and twenty"], source: siyar(3, 406, "Anas ibn Malik", "The most correct view, held by many: Anas died in the year 93, so his age was one hundred and three. His hadith in his Musnad number 2,286. Bukhari and Muslim agree on 180 of them; Bukhari alone has 80 and Muslim alone 90.", "فيكون عمره على هذا: مائة وثلاث سنين"), why: "So his age on this view was one hundred and three years." },
        { q: "Anas lived to more than a hundred years.", tf: true, why: "On the most correct view he died at one hundred and three." }
      ]
    }
  ]
};

// The companions with a unit of their own (companionUnits.ts) come after those joining a starter unit.
export const SAHABA_UNITS: DeepUnit[] = [KHALID, BILAL, ABU_UBAYDAH, TALHAH, ZUBAYR, SAD, SALMAN, ABU_DHARR, IBN_MASUD, ANAS, ...COMPANION_UNITS];
