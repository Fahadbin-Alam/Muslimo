import { hadith, quran, quranQuote, siyar, type DeepUnit } from "./deepKit";

// More companions, each a unit of its own in the Sahabah topic, told in the order their lives happened. Every
// lesson rests on a sahih hadith from Bukhari or Muslim, a sahih or hasan hadith of the Sunan, or an ayah of
// the Quran, with the words on the sunnah.com page lit up. Stories from weak chains, and anything the scholars differ on, are left out.

// Ka'b ibn Malik tells his own story of Tabuk (Sahih al-Bukhari 4418), from the night of Al-Aqabah to the
// day Allah accepted his repentance.
const KAB: DeepUnit = {
  key: "kab",
  topicId: "sahabah",
  branchId: "sahabi-kab-ibn-malik",
  branch: { title: "Ka'b ibn Malik", description: "The companion who stayed behind from Tabuk, told the truth, and was forgiven by Allah." },
  name: "Ka'b ibn Malik",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "aqabah",
      title: "The night of Al-Aqabah",
      line: "Ka'b pledged to the Prophet ﷺ on the night of Al-Aqabah.",
      facts: ["Ka'b was one of the Ansar of Madinah.", "He loved that night more than the Battle of Badr.", "He was not at Badr, and no one was blamed for missing it."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "Ka'b said: I was at the night of Al-Aqabah when we pledged for Islam, and I would not swap it for Badr, though Badr is better known among the people.", "when we pledged for Islam"),
      difficulty: 2,
      questions: [
        { q: "Which night did Ka'b see with the Prophet ﷺ?", a: "The night of Al-Aqabah", wrong: ["The night of the Hijrah", "The night of Badr", "The night of Isra"], why: "He pledged for Islam on that night." },
        { q: "Which did Ka'b love more: Al-Aqabah or Badr?", a: "Al-Aqabah", wrong: ["Badr", "He loved neither", "Uhud"], why: "He said he would not swap Al-Aqabah for Badr." },
        { q: "Ka'b was blamed for missing the Battle of Badr.", tf: false, why: "Allah did not blame anyone who missed Badr." }
      ]
    },
    {
      slug: "strongest",
      title: "Never stronger, never richer",
      line: "When Tabuk came, Ka'b had two camels and was never stronger.",
      facts: ["It was his first time owning two she-camels.", "Tabuk was far away, in great heat, against a big army.", "The Prophet ﷺ told everyone clearly where they were going."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "Ka'b said: I had never been stronger or richer than when I stayed behind from Tabuk; I owned two she-camels for the first time. The march was in great heat, over a long desert, against a large enemy.", "I had never been stronger or wealthier than I was when I remained behind"),
      difficulty: 2,
      questions: [
        { q: "How many she-camels did Ka'b own before Tabuk?", a: "Two", wrong: ["None", "Ten", "One hundred"], why: "It was the first time he had two." },
        { q: "What was the weather when the army left for Tabuk?", a: "Very hot", wrong: ["Snowy", "Rainy and cold", "Mild spring"], why: "Tabuk was fought in severe heat." },
        { q: "Ka'b stayed behind because he was too poor to go.", tf: false, why: "He was never stronger or richer than then." },
        { q: "For Tabuk, the Prophet ﷺ said clearly where the army was going.", tf: true, why: "So that the Muslims could get ready for the long trip." }
      ]
    },
    {
      slug: "delay",
      title: "\"I can do it tomorrow\"",
      line: "Ka'b kept saying \"later\" until the army had gone.",
      facts: ["Each morning he went out to get ready and came back with nothing done.", "He told himself he would catch up in a day or two.", "Putting off a good deed can make you miss it."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "Ka'b said: I would tell myself, I can do that, and I kept delaying, until the people had left and I had prepared nothing.", "So I kept on delaying it every now and then till the people got ready"),
      difficulty: 2,
      questions: [
        { q: "Why did Ka'b miss the army leaving for Tabuk?", a: "He kept putting it off", wrong: ["He was sick", "He was told to stay", "He had no camel"], why: "He kept delaying until they left." },
        { q: "What did Ka'b tell himself each time?", a: "I can do that", wrong: ["I will never go", "I am afraid", "It is too hot"], why: "He was sure he could catch up later." },
        { q: "What does Ka'b's delay teach us?", a: "Do a good deed now, not later", wrong: ["Wait for the perfect day", "Good deeds can always wait", "Never travel in summer"], why: "Putting it off made him miss it." }
      ]
    },
    {
      slug: "at-tabuk",
      title: "\"What did Ka'b do?\"",
      line: "At Tabuk, Mu'adh spoke up for the absent Ka'b.",
      facts: ["A man said Ka'b stayed home proud of his fine clothes.", "Mu'adh ibn Jabal said: we know only good about him.", "In Madinah, Ka'b saw only the excused and those accused of hypocrisy."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "At Tabuk the Prophet ﷺ asked: what did Ka'b do? A man blamed his fine clothes. Mu'adh ibn Jabal said: what a bad thing you said! We know nothing about him but good.", "We know nothing about him but good"),
      difficulty: 3,
      questions: [
        { q: "Who spoke up for Ka'b at Tabuk?", a: "Mu'adh ibn Jabal", wrong: ["Abu Bakr", "Khalid ibn al-Walid", "Abu Hurairah"], why: "He said: we know nothing about him but good." },
        { q: "What did Mu'adh say about Ka'b?", a: "We know nothing but good about him", wrong: ["He is a hypocrite", "He is lazy", "He is proud"], why: "He would not let a brother be spoken badly of." },
        { q: "Who did Ka'b see left behind in Madinah?", a: "The excused and those accused of hypocrisy", wrong: ["Only the scholars", "All the young men", "The whole army"], why: "It grieved him to see who stayed back." },
        { q: "Defending an absent brother's honor is a good deed.", tf: true, why: "Mu'adh did it, and Ka'b never forgot it." }
      ]
    },
    {
      slug: "truth",
      title: "Only the truth",
      line: "More than eighty men made up excuses. Ka'b told the truth.",
      facts: ["The Prophet ﷺ accepted their words and left their hearts to Allah.", "Ka'b said: I had no excuse.", "The Prophet ﷺ said: this man has told the truth."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "Ka'b said: I knew a lie would never save me, so I decided to speak the truth. Over eighty men gave excuses with oaths. I said: by Allah, I had no excuse. The Prophet ﷺ said: as for this man, he has told the truth.", "Then I decided firmly to speak the truth"),
      difficulty: 3,
      questions: [
        { q: "About how many men gave excuses after Tabuk?", a: "Over eighty", wrong: ["Three", "Ten", "Over a thousand"], why: "Something over eighty men came with excuses." },
        { q: "What did Ka'b decide to tell the Prophet ﷺ?", a: "The plain truth", wrong: ["A clever excuse", "Nothing at all", "That he was sick"], why: "He knew a lie could never save him." },
        { q: "What did the Prophet ﷺ say about Ka'b?", a: "He has told the truth", wrong: ["He is lying", "He is excused", "He must leave Madinah"], why: "Then he told him to wait for Allah's decision." },
        { q: "Ka'b said he had a good excuse for staying behind.", tf: false, why: "He said: by Allah, I had no excuse." }
      ]
    },
    {
      slug: "three",
      title: "The three",
      line: "Ka'b was not alone: Murarah and Hilal had told the truth too.",
      facts: ["Murarah ibn ar-Rabi and Hilal ibn Umayyah were good men.", "Both had fought at Badr.", "People told Ka'b to go back and make an excuse, but he stayed firm."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "People from his tribe blamed Ka'b for not giving an excuse. He asked if anyone else was in his place. They said: Murarah ibn ar-Rabi and Hilal ibn Umayyah, two righteous men who fought at Badr.", "two pious men who had attended the Ghazwa (Battle) of Badr"),
      difficulty: 3,
      questions: [
        { q: "Who were the other two who told the truth?", a: "Murarah and Hilal", wrong: ["Abu Bakr and Umar", "Talhah and Zubayr", "Khalid and Bilal"], why: "Murarah ibn ar-Rabi and Hilal ibn Umayyah." },
        { q: "Which battle had Murarah and Hilal fought in?", a: "Badr", wrong: ["Mu'tah", "Hunayn", "Yarmuk"], why: "They were two pious men of Badr." },
        { q: "Ka'b went back and made an excuse after people blamed him.", tf: false, why: "When he heard of the other two, he stayed firm." }
      ]
    },
    {
      slug: "fifty-nights",
      title: "Fifty silent nights",
      line: "For fifty nights, no one in Madinah spoke to the three.",
      facts: ["Ka'b still prayed with the Muslims and greeted the Prophet ﷺ.", "Even Abu Qatadah, his dear cousin, did not answer him.", "Abu Qatadah only said: Allah and His Messenger know best."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "The Prophet ﷺ told the Muslims not to speak to the three. We stayed like that for fifty nights. Ka'b climbed his cousin Abu Qatadah's wall and greeted him, but he did not answer.", "We remained in that condition for fifty nights"),
      difficulty: 3,
      questions: [
        { q: "How long did people not speak to the three?", a: "Fifty nights", wrong: ["Three nights", "Seven nights", "One year"], why: "We remained in that condition for fifty nights." },
        { q: "During those nights, Ka'b kept praying with the Muslims.", tf: true, why: "He went to the prayers and greeted the Prophet ﷺ." },
        { q: "Which cousin did Ka'b visit over the wall?", a: "Abu Qatadah", wrong: ["Abu Hurairah", "Abu Dharr", "Abu Talhah"], why: "He was the dearest person to Ka'b." },
        { q: "What did Abu Qatadah finally say to him?", a: "Allah and His Messenger know best", wrong: ["Go away", "I forgive you", "Leave Madinah"], why: "Ka'b's eyes filled with tears." }
      ]
    },
    {
      slug: "kings-letter",
      title: "A letter from a king",
      line: "A king offered Ka'b a home. Ka'b burned the letter.",
      facts: ["The letter came from the king of Ghassan.", "It said: come to us, we will comfort you.", "Ka'b said: this is another test."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "A man from Sham brought Ka'b a letter from the king of Ghassan inviting him to come and be comforted. Ka'b said: this too is a test, and put it in the oven.", "This is also a sort of a test"),
      difficulty: 3,
      questions: [
        { q: "Who sent Ka'b the letter?", a: "The king of Ghassan", wrong: ["The king of Persia", "The Negus", "Abu Sufyan"], why: "He wanted Ka'b to leave the Muslims." },
        { q: "What did Ka'b do with the letter?", a: "Burned it in the oven", wrong: ["Wrote back yes", "Kept it in secret", "Showed it off"], why: "He said: this is also a test." },
        { q: "Ka'b left Madinah to join the king.", tf: false, why: "He burned the letter and stayed." }
      ]
    },
    {
      slug: "be-happy",
      title: "\"O Ka'b, be happy!\"",
      line: "On the fiftieth morning, a voice called: O Ka'b, good news!",
      facts: ["The call came from the mountain of Sala'.", "Ka'b fell into sujud to Allah.", "He gave his only clothes to the man with the good news."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "After Fajr on the fiftieth morning, a man on the mountain of Sala' called: O Ka'b ibn Malik, be happy! I fell down in prostration, knowing relief had come.", "I fell down in prostration before Allah"),
      difficulty: 3,
      questions: [
        { q: "What did Ka'b do when he heard the good news?", a: "He fell into sujud", wrong: ["He ran away", "He shouted back", "He slept"], why: "He fell down in prostration before Allah." },
        { q: "After which prayer did the good news come?", a: "Fajr", wrong: ["Dhuhr", "Asr", "Isha"], why: "On the fiftieth morning, after Fajr." },
        { q: "What did Ka'b give the man who brought the news?", a: "His clothes", wrong: ["A camel", "Gold", "His house"], why: "They were the only clothes he owned that day." }
      ]
    },
    {
      slug: "best-day",
      title: "The best day of your life",
      line: "Talhah ran to greet him, and the Prophet ﷺ smiled with joy.",
      facts: ["Talhah stood up, shook his hand and congratulated him.", "The Prophet's ﷺ face shone like a piece of the moon.", "He said the forgiveness came from Allah."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "Talhah ibn Ubaydillah rushed to shake my hand. The Prophet ﷺ, his face bright with joy, said: be happy with the best day you have had since your mother gave birth to you.", "Be happy with the best day that you have got ever since your mother delivered you"),
      difficulty: 3,
      questions: [
        { q: "Which Muhajir stood up to congratulate Ka'b?", a: "Talhah", wrong: ["Umar", "Ali", "Bilal"], why: "Ka'b said he would never forget this for Talhah." },
        { q: "What did the Prophet ﷺ call that day for Ka'b?", a: "His best day since he was born", wrong: ["A sad day", "A normal day", "His last day"], why: "The best day since your mother gave birth to you." },
        { q: "Ka'b's forgiveness came from Allah.", tf: true, why: "The Prophet ﷺ said: no, it is from Allah." }
      ]
    },
    {
      slug: "allah-forgave",
      title: "Allah forgave the three",
      line: "Allah sent down: and the three who were left behind.",
      facts: ["The earth felt narrow to them, wide as it was.", "They knew there was no escape from Allah but to Him.", "Then Allah turned to them so they could repent."],
      quote: quranQuote(9, 118),
      source: quran(9, 118, "And to the three who were left behind, until the earth closed in on them despite its vastness, and they knew there was no refuge from Allah except in Him. Then He turned to them so they could repent. Allah is the Accepting of repentance, the Merciful."),
      difficulty: 4,
      questions: [
        { q: "In which surah are the three mentioned?", a: "At-Tawbah", wrong: ["Al-Baqarah", "Al-Kahf", "Yasin"], why: "Quran 9:118, in Surah At-Tawbah." },
        { q: "How did the earth feel to the three?", a: "Narrow, wide as it was", wrong: ["Very wide", "Cold", "Full of friends"], why: "The earth closed in on them despite its vastness." },
        { q: "Where did they learn the only refuge from Allah is?", a: "In Allah Himself", wrong: ["In a king", "In their tribe", "In their wealth"], why: "There was no refuge from Allah except in Him." }
      ]
    },
    {
      slug: "truth-forever",
      title: "Truthful for life",
      line: "Truth saved Ka'b, so he promised to tell only the truth.",
      facts: ["He wanted to give all his wealth away; he was told to keep some.", "Allah said: be with those who are truthful.", "Ka'b never meant to lie again."],
      source: hadith("bukhari", "4418", "Ka'b ibn Malik", "Sahih", "Ka'b said: Allah saved me for telling the truth, so part of my repentance is to speak only the truth as long as I live. Then Allah revealed: and be with those who are truthful (9:119).", "it is a part of my repentance not to tell but the truth as long as I am alive"),
      difficulty: 4,
      questions: [
        { q: "What did Ka'b promise after his repentance?", a: "To tell only the truth", wrong: ["To never travel", "To give up prayer at night", "To stay silent"], why: "As long as he was alive." },
        { q: "The Prophet ﷺ told Ka'b to keep some of his wealth.", tf: true, why: "Keep some of your wealth; it is better for you." },
        { q: "Which ayah came down with Ka'b's story?", a: "Be with those who are truthful", wrong: ["Read in the name of your Lord", "Allah is One", "By time"], why: "Quran 9:119, after the three were forgiven." },
        { q: "What saved Ka'b in the end?", a: "Telling the truth", wrong: ["A clever excuse", "His wealth", "His tribe"], why: "He said Allah saved him for telling the truth." }
      ]
    }
  ]
};

// Abu Hurairah, who came at Khaybar, stayed close to the Prophet ﷺ, and carried more of his hadith than anyone.
const ABU_HURAIRAH: DeepUnit = {
  key: "abu-hurairah",
  topicId: "sahabah",
  branchId: "sahabi-abu-hurairah",
  branch: { title: "Abu Hurairah", description: "The poor man of the Suffah who stayed close to the Prophet ﷺ and kept his words for us." },
  name: "Abu Hurairah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "his-name",
      title: "Abd ar-Rahman of Daws",
      line: "His name was most likely Abd ar-Rahman ibn Sakhr.",
      facts: ["He was of the tribe of Daws", "Daws is a clan of al-Azd, in Yemen", "Adh-Dhahabi: master of the firm memorizers"],
      source: siyar(2, 578, "Abu Hurairah", "Adh-Dhahabi: the imam, the jurist, the hafiz, the Companion of the Messenger of Allah ﷺ, Abu Hurairah ad-Dawsi of Yemen, master of the firm memorizers. People differ much over his name; the strongest view is Abd ar-Rahman ibn Sakhr. His line goes back through Daws to al-Azd.", "أرجحها: عبد الرحمن بن صخر"),
      difficulty: 2,
      questions: [
        { q: "Adh-Dhahabi: what is the strongest view of Abu Hurairah's name?", a: "Abd ar-Rahman ibn Sakhr", wrong: ["Abdullah ibn Umar", "Amr ibn al-As", "Sa'id ibn Zayd"], why: "People differ much over his name; the strongest is Abd ar-Rahman ibn Sakhr." },
        { q: "Which tribe was Abu Hurairah from?", a: "Daws", wrong: ["Quraysh", "Thaqif", "Khazraj"], source: siyar(2, 578, "Abu Hurairah", "Adh-Dhahabi: the imam, the jurist, the hafiz, the Companion of the Messenger of Allah ﷺ, Abu Hurairah ad-Dawsi of Yemen, master of the firm memorizers. People differ much over his name; the strongest view is Abd ar-Rahman ibn Sakhr. His line goes back through Daws to al-Azd.", "أبو هريرة الدوسي"), why: "Adh-Dhahabi calls him Abu Hurairah ad-Dawsi." },
        { q: "From which land did Abu Hurairah come?", a: "Yemen", wrong: ["Sham", "Iraq", "Egypt"], source: siyar(2, 578, "Abu Hurairah", "Adh-Dhahabi: the imam, the jurist, the hafiz, the Companion of the Messenger of Allah ﷺ, Abu Hurairah ad-Dawsi of Yemen, master of the firm memorizers. People differ much over his name; the strongest view is Abd ar-Rahman ibn Sakhr. His line goes back through Daws to al-Azd.", "الدوسي، اليماني"), why: "Adh-Dhahabi: ad-Dawsi, al-Yamani, of Yemen." },
        { q: "What title does adh-Dhahabi give Abu Hurairah?", a: "Master of the firm memorizers", wrong: ["Sword of Allah", "Trustee of the Ummah", "Man of the two hijrahs"], source: siyar(2, 578, "Abu Hurairah", "Adh-Dhahabi: the imam, the jurist, the hafiz, the Companion of the Messenger of Allah ﷺ, Abu Hurairah ad-Dawsi of Yemen, master of the firm memorizers. People differ much over his name; the strongest view is Abd ar-Rahman ibn Sakhr. His line goes back through Daws to al-Azd.", "سيد الحفاظ الأثبات"), why: "He calls him the master of the firm memorizers." },
        { q: "All the scholars agree on one name for Abu Hurairah.", tf: false, source: siyar(2, 578, "Abu Hurairah", "Adh-Dhahabi: the imam, the jurist, the hafiz, the Companion of the Messenger of Allah ﷺ, Abu Hurairah ad-Dawsi of Yemen, master of the firm memorizers. People differ much over his name; the strongest view is Abd ar-Rahman ibn Sakhr. His line goes back through Daws to al-Azd.", "اختلف في اسمه على أقوال جمة"), why: "They differ over his name with many views." }
      ]
    },
    {
      slug: "little-cat",
      title: "The boy with a little cat",
      line: "As a shepherd boy he played with a little cat.",
      facts: ["He grazed his family's sheep", "So people called him Abu Hurairah", "The Prophet ﷺ called him Abu Hirr"],
      source: siyar(2, 588, "Abu Hurairah", "Abdullah ibn Rafi: I asked Abu Hurairah: why did they give you the kunya Abu Hurairah? He said: I used to graze my family's sheep, and I had a little cat I played with, so they named me after it.", "فكانت لي هريرة ألعب بها"),
      difficulty: 1,
      questions: [
        { q: "What work did Abu Hurairah do as a boy?", a: "Grazed his family's sheep", wrong: ["Sold dates", "Built houses", "Sailed boats"], source: siyar(2, 588, "Abu Hurairah", "Abdullah ibn Rafi: I asked Abu Hurairah: why did they give you the kunya Abu Hurairah? He said: I used to graze my family's sheep, and I had a little cat I played with, so they named me after it.", "كنت أرعى غنما لأهلي"), why: "He said: I used to graze my family's sheep." },
        { q: "What did the young Abu Hurairah play with?", a: "A little cat", wrong: ["A young camel", "A small bird", "A lamb"], why: "He had a little cat he played with." },
        { q: "Why was he given the kunya Abu Hurairah?", a: "After his little cat", wrong: ["After his son", "After his father", "After a mountain"], source: siyar(2, 588, "Abu Hurairah", "Abdullah ibn Rafi: I asked Abu Hurairah: why did they give you the kunya Abu Hurairah? He said: I used to graze my family's sheep, and I had a little cat I played with, so they named me after it.", "فكنوني بها"), why: "He played with a little cat, so they named him after it." },
        { q: "What did the Prophet ﷺ call him?", a: "Abu Hirr", wrong: ["Abu Bakr", "Abu Dharr", "Abu Hafs"], source: siyar(2, 587, "Abu Hurairah", "Muhammad ibn Qays: Abu Hurairah used to say: do not call me Abu Hurairah. The Messenger of Allah ﷺ called me Abu Hirr, and the male is better than the female. Al-Walid ibn Rabah: Abu Hurairah said: the Prophet ﷺ used to call me Abu Hirr.", "كناني رسول الله -صلى الله عليه وسلم- أبا هر"), why: "He said: the Messenger of Allah ﷺ called me Abu Hirr." },
        { q: "Abu Hurairah preferred the name Abu Hirr.", tf: true, source: siyar(2, 587, "Abu Hurairah", "Muhammad ibn Qays: Abu Hurairah used to say: do not call me Abu Hurairah. The Messenger of Allah ﷺ called me Abu Hirr, and the male is better than the female. Al-Walid ibn Rabah: Abu Hurairah said: the Prophet ﷺ used to call me Abu Hirr.", "لا تكنوني أبا هريرة"), why: "He said: do not call me Abu Hurairah; the Prophet ﷺ called me Abu Hirr." }
      ]
    },
    {
      slug: "orphan",
      title: "An orphan, a poor emigrant",
      line: "He grew up an orphan and came to Madinah poor.",
      facts: ["He said it of himself", "He had no family wealth", "Later Allah gave him much"],
      source: siyar(2, 628, "Abu Hurairah", "Abu Hurairah said: I grew up an orphan and emigrated a poor man.", "نشأت يتيما، وهاجرت مسكينا"),
      difficulty: 1,
      questions: [
        { q: "How did Abu Hurairah describe his childhood?", a: "I grew up an orphan", wrong: ["I grew up a prince", "I grew up a trader", "I grew up in Makkah"], why: "He said: I grew up an orphan." },
        { q: "How did Abu Hurairah come to Madinah?", a: "As a poor emigrant", wrong: ["As a rich trader", "As a chief of Daws", "As a captive"], why: "He said: I emigrated a poor man." },
        { q: "Abu Hurairah said he grew up with a rich father.", tf: false, why: "He said: I grew up an orphan and emigrated poor." }
      ]
    },
    {
      slug: "long-night",
      title: "A long and weary night",
      line: "On the way, he lost his servant, then freed him.",
      facts: ["He set out to become Muslim", "His servant found him with the Prophet ﷺ", "He said a line of poetry on the road"],
      source: hadith("bukhari", "2530", "Qays ibn Abi Hazim", "Sahih", "Qays: Abu Hurairah set out with his servant to become Muslim, and they lost each other on the way. The servant came while Abu Hurairah sat with the Prophet ﷺ, who said: Abu Hurairah, your servant has come. He said: be my witness that I have freed him. On the road he had said: what a long, weary night, yet it brought us out of the land of disbelief.", "I would like you to witness that I have manumitted him"),
      difficulty: 2,
      questions: [
        { q: "Abu Hurairah set out to become Muslim with whom?", a: "His servant", wrong: ["His brother", "His father", "His wife"], source: hadith("bukhari", "2530", "Qays ibn Abi Hazim", "Sahih", "Qays: Abu Hurairah set out with his servant to become Muslim, and they lost each other on the way. The servant came while Abu Hurairah sat with the Prophet ﷺ, who said: Abu Hurairah, your servant has come. He said: be my witness that I have freed him. On the road he had said: what a long, weary night, yet it brought us out of the land of disbelief.", "When Abu Huraira accompanied by his slave set out intending to embrace Islam"), why: "He set out with his servant, meaning to become Muslim." },
        { q: "What happened to the two on the way?", a: "They lost each other", wrong: ["They were robbed", "They got sick", "They met an army"], source: hadith("bukhari", "2530", "Qays ibn Abi Hazim", "Sahih", "Qays: Abu Hurairah set out with his servant to become Muslim, and they lost each other on the way. The servant came while Abu Hurairah sat with the Prophet ﷺ, who said: Abu Hurairah, your servant has come. He said: be my witness that I have freed him. On the road he had said: what a long, weary night, yet it brought us out of the land of disbelief.", "they lost each other on the way"), why: "They lost each other on the way." },
        { q: "When his servant came back, what did Abu Hurairah do?", a: "Freed him", wrong: ["Sold him", "Sent him home", "Gave him a horse"], why: "He said: be my witness that I have freed him." },
        { q: "Abu Hurairah's line of poetry: the long night brought them out of what?", a: "The land of disbelief", wrong: ["The desert of Najd", "The city of Makkah", "The sea of Yemen"], source: hadith("bukhari", "2530", "Qays ibn Abi Hazim", "Sahih", "Qays: Abu Hurairah set out with his servant to become Muslim, and they lost each other on the way. The servant came while Abu Hurairah sat with the Prophet ﷺ, who said: Abu Hurairah, your servant has come. He said: be my witness that I have freed him. On the road he had said: what a long, weary night, yet it brought us out of the land of disbelief.", "it has delivered us From the land of Kufr"), why: "He said the night brought them out of the land of disbelief." },
        { q: "Abu Hurairah asked the Prophet ﷺ to witness his freeing of the servant.", tf: true, why: "He said: I would like you to witness that I have freed him." }
      ]
    },
    {
      slug: "khaybar",
      title: "He came at Khaybar",
      line: "Abu Hurairah reached the Prophet ﷺ at Khaybar.",
      facts: ["Khaybar had just fallen to the Muslims.", "He asked the Prophet ﷺ for a share of Khaybar.", "From then on he stayed close to the Prophet ﷺ."],
      source: hadith("bukhari", "2827", "Abu Hurairah", "Sahih", "Abu Hurairah said: I came to the Messenger of Allah ﷺ while he was at Khaybar, after it had fallen to the Muslims.", "while he was at Khaibar after it had fallen"),
      difficulty: 2,
      questions: [
        { q: "Where did Abu Hurairah reach the Prophet ﷺ?", a: "At Khaybar", wrong: ["At Badr", "In the cave of Hira", "At Taif"], why: "He came while the Prophet ﷺ was at Khaybar." },
        { q: "Was Khaybar already conquered when he came?", a: "Yes, it had just fallen", wrong: ["No, not yet", "It was never conquered", "It was years later"], why: "He came after it had fallen to the Muslims." },
        { q: "Abu Hurairah was one of the first Muslims in Makkah.", tf: false, why: "He came later, at the time of Khaybar." }
      ]
    },
    {
      slug: "fajr-in-madinah",
      title: "Fajr in Madinah",
      line: "He reached Madinah while the Prophet ﷺ was at Khaybar.",
      facts: ["He prayed Fajr behind Siba ibn Urfutah", "Siba was left in charge of Madinah", "He heard Maryam and al-Mutaffifin"],
      source: siyar(2, 589, "Abu Hurairah", "Abu Hurairah: the Prophet ﷺ went out to Khaybar, and I came to Madinah as an emigrant. I prayed Fajr behind Siba ibn Urfutah, whom he had left in charge. He recited Maryam in the first rak'ah and Woe to the defrauders in the second. Qays: Abu Hurairah told us: I was with the Messenger of Allah ﷺ three years. Humayd ibn Abd ar-Rahman said: four years.", "وقدمت المدينة مهاجرا"),
      difficulty: 3,
      questions: [
        { q: "Where was the Prophet ﷺ when Abu Hurairah reached Madinah?", a: "At Khaybar", wrong: ["At Tabuk", "At Makkah", "At Hunayn"], source: siyar(2, 589, "Abu Hurairah", "Abu Hurairah: the Prophet ﷺ went out to Khaybar, and I came to Madinah as an emigrant. I prayed Fajr behind Siba ibn Urfutah, whom he had left in charge. He recited Maryam in the first rak'ah and Woe to the defrauders in the second. Qays: Abu Hurairah told us: I was with the Messenger of Allah ﷺ three years. Humayd ibn Abd ar-Rahman said: four years.", "خرج النبي -صلى الله عليه وسلم- إلى خيبر"), why: "The Prophet ﷺ had gone out to Khaybar." },
        { q: "Behind whom did Abu Hurairah pray his first Fajr in Madinah?", a: "Siba ibn Urfutah", wrong: ["Ibn Umm Maktum", "Abu Bakr", "Uthman"], source: siyar(2, 589, "Abu Hurairah", "Abu Hurairah: the Prophet ﷺ went out to Khaybar, and I came to Madinah as an emigrant. I prayed Fajr behind Siba ibn Urfutah, whom he had left in charge. He recited Maryam in the first rak'ah and Woe to the defrauders in the second. Qays: Abu Hurairah told us: I was with the Messenger of Allah ﷺ three years. Humayd ibn Abd ar-Rahman said: four years.", "فصليت الصبح خلف سباع بن عرفطة"), why: "He prayed Fajr behind Siba ibn Urfutah, who was left in charge." },
        { q: "Which surah did Siba recite in the first rak'ah?", a: "Maryam", wrong: ["Al-Kahf", "Yusuf", "Ta Ha"], source: siyar(2, 589, "Abu Hurairah", "Abu Hurairah: the Prophet ﷺ went out to Khaybar, and I came to Madinah as an emigrant. I prayed Fajr behind Siba ibn Urfutah, whom he had left in charge. He recited Maryam in the first rak'ah and Woe to the defrauders in the second. Qays: Abu Hurairah told us: I was with the Messenger of Allah ﷺ three years. Humayd ibn Abd ar-Rahman said: four years.", "فقرأ في السجدة الأولى: بسورة مريم"), why: "In the first he recited Surah Maryam." },
        { q: "Which surah did Siba recite in the second rak'ah?", a: "Al-Mutaffifin", wrong: ["Al-Ikhlas", "Al-Asr", "Al-Fil"], source: siyar(2, 589, "Abu Hurairah", "Abu Hurairah: the Prophet ﷺ went out to Khaybar, and I came to Madinah as an emigrant. I prayed Fajr behind Siba ibn Urfutah, whom he had left in charge. He recited Maryam in the first rak'ah and Woe to the defrauders in the second. Qays: Abu Hurairah told us: I was with the Messenger of Allah ﷺ three years. Humayd ibn Abd ar-Rahman said: four years.", "وفي الآخرة: ويل للمطففين"), why: "In the second: Woe to the defrauders, al-Mutaffifin." },
        { q: "Abu Hurairah first met the Prophet ﷺ in Makkah.", tf: false, why: "He came to Madinah as an emigrant while the Prophet ﷺ was at Khaybar." }
      ]
    },
    {
      slug: "four-years",
      title: "Four years at his side",
      line: "He stayed with the Prophet ﷺ about four years.",
      facts: ["He came at the start of year seven", "Qays heard him say three years", "Adh-Dhahabi: four is more correct"],
      source: siyar(2, 590, "Abu Hurairah", "Adh-Dhahabi: four years is more correct, for from the conquest of Khaybar to his death ﷺ was four years and some nights. Abu Hurairah went hungry and in need, and he kept to the mosque.", "فمن فتوح خيبر إلى الوفاة أربعة أعوام"),
      difficulty: 3,
      questions: [
        { q: "In which year did Abu Hurairah come and become Muslim?", a: "Year seven", wrong: ["Year two", "Year five", "Year nine"], source: siyar(2, 586, "Abu Hurairah", "Al-Bukhari: eight hundred or more narrated from him. Others say he came and became Muslim at the start of the year seven, the year of Khaybar.", "كان مقدمه وإسلامه في أول سنة سبع"), why: "He came at the start of the year seven, the year of Khaybar." },
        { q: "Qays: how long did Abu Hurairah say he was with the Prophet ﷺ?", a: "Three years", wrong: ["One year", "Ten years", "Twenty years"], source: siyar(2, 589, "Abu Hurairah", "Abu Hurairah: the Prophet ﷺ went out to Khaybar, and I came to Madinah as an emigrant. I prayed Fajr behind Siba ibn Urfutah, whom he had left in charge. He recited Maryam in the first rak'ah and Woe to the defrauders in the second. Qays: Abu Hurairah told us: I was with the Messenger of Allah ﷺ three years. Humayd ibn Abd ar-Rahman said: four years.", "صحبت رسول الله ثلاث سنين"), why: "He told Qays: I was with the Messenger of Allah ﷺ three years." },
        { q: "Adh-Dhahabi says which count is more correct?", a: "Four years", wrong: ["Two years", "Six years", "Eight years"], why: "From Khaybar to his death ﷺ was four years and some nights." },
        { q: "After coming, where did the poor Abu Hurairah stay?", a: "In the mosque", wrong: ["In the market", "In Quba", "In a palm garden"], source: siyar(2, 590, "Abu Hurairah", "Adh-Dhahabi: four years is more correct, for from the conquest of Khaybar to his death ﷺ was four years and some nights. Abu Hurairah went hungry and in need, and he kept to the mosque.", "ولزم المسجد"), why: "He went hungry and in need and kept to the mosque." },
        { q: "Abu Hurairah was with the Prophet ﷺ for more than ten years.", tf: false, why: "From Khaybar to his death ﷺ was about four years." }
      ]
    },
    {
      slug: "his-mother",
      title: "A dua for his mother",
      line: "The Prophet ﷺ made dua, and his mother accepted Islam.",
      facts: ["Abu Hurairah came to the Prophet ﷺ crying.", "He ran home and found the door closed; she was washing.", "He came back crying again, this time from joy."],
      source: hadith("muslim", "2491", "Abu Hurairah", "Sahih", "Abu Hurairah said: I invited my mother to Islam and she refused. The Prophet ﷺ prayed: O Allah, guide the mother of Abu Hurairah. When I got home she bore witness that there is no god but Allah and that Muhammad is His slave and Messenger.", "O Allah, set the mother of Abu Huraira on the right path"),
      difficulty: 2,
      questions: [
        { q: "What did Abu Hurairah ask the Prophet ﷺ?", a: "To make dua for his mother", wrong: ["To give him money", "To let him travel", "To teach him poetry"], why: "His mother had refused Islam." },
        { q: "What happened when he got home?", a: "His mother became Muslim", wrong: ["She was not there", "She was angry", "She left Madinah"], why: "She said the Shahadah at the door." },
        { q: "Abu Hurairah cried a second time, from joy.", tf: true, why: "He shed tears of joy at Allah's answer." },
        { q: "What does this teach about our parents?", a: "Keep making dua for them", wrong: ["Give up on them", "Leave them alone", "Argue with them"], why: "Abu Hurairah asked for dua, and Allah answered." }
      ]
    },
    {
      slug: "loved",
      title: "Loved by the believers",
      line: "A dua that the believers love him and his mother.",
      facts: ["Abu Hurairah asked for this dua himself.", "He said: every believer who hears of me loves me.", "Loving the believers is part of faith."],
      source: hadith("muslim", "2491", "Abu Hurairah", "Sahih", "The Prophet ﷺ prayed: O Allah, make these servants of Yours, Abu Hurairah and his mother, loved by the believers, and make the believers loved by them.", "let there be love of these servants of yours"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ pray for Abu Hurairah and his mother?", a: "That the believers love them", wrong: ["That they become rich", "That they live long", "That they become kings"], why: "And that they love the believers too." },
        { q: "Who asked for this dua?", a: "Abu Hurairah", wrong: ["His mother", "Umar", "Aishah"], why: "He asked right after his mother became Muslim." },
        { q: "Abu Hurairah said believers who hear of him love him.", tf: true, why: "He said the dua was answered that well." }
      ]
    },
    {
      slug: "hunger",
      title: "A stone for hunger",
      line: "Abu Hurairah was so hungry he tied a stone over his stomach.",
      facts: ["He waited by the road, hoping someone would feed him.", "He asked Abu Bakr and Umar about an ayah; they walked on.", "The Prophet ﷺ smiled: he knew what was in his heart."],
      source: hadith("bukhari", "6452", "Abu Hurairah", "Sahih", "Abu Hurairah said: I used to tie a stone over my belly from hunger. One day I sat by the road. The Prophet ﷺ passed, smiled when he saw me, for he knew what was in my heart and on my face, and said: follow me.", "he smiled when he saw me"),
      difficulty: 2,
      questions: [
        { q: "What did Abu Hurairah tie over his stomach?", a: "A stone", wrong: ["A rope", "A cloth of gold", "A leather bag"], why: "Because of hunger." },
        { q: "What did the Prophet ﷺ do when he saw him?", a: "He smiled and said: follow me", wrong: ["He walked past", "He scolded him", "He sent him away"], why: "He knew what was on his face and in his heart." },
        { q: "Who walked past before the Prophet ﷺ came?", a: "Abu Bakr and Umar", wrong: ["Uthman and Ali", "Khalid and Bilal", "No one"], why: "He asked them about an ayah, hoping they would feed him." }
      ]
    },
    {
      slug: "milk-bowl",
      title: "One bowl of milk",
      line: "One bowl of milk filled all the people of the Suffah.",
      facts: ["The Suffah were poor guests of Islam with no family or money.", "Abu Hurairah served them one by one.", "Then he drank until full, and the Prophet ﷺ drank last."],
      source: hadith("bukhari", "6452", "Abu Hurairah", "Sahih", "The Prophet ﷺ told me to call the people of the Suffah. I gave the one bowl to each man until all had drunk their fill. He said: there remain you and I. Drink. I drank until I had no room, and he drank what was left.", "There remain you and I"),
      difficulty: 3,
      questions: [
        { q: "Who were the people of the Suffah?", a: "Poor guests of Islam", wrong: ["Rich traders", "Soldiers of Rome", "The Prophet's ﷺ family"], why: "They had no family, no money and no one to rely on." },
        { q: "How many bowls of milk were there?", a: "One", wrong: ["Ten", "One for each man", "Seventy"], why: "One bowl filled them all, by Allah's blessing." },
        { q: "Who drank last?", a: "The Prophet ﷺ", wrong: ["Abu Hurairah", "Abu Bakr", "The youngest man"], why: "He drank what remained, after everyone." },
        { q: "Abu Hurairah drank before the people of the Suffah.", tf: false, why: "He served them all first." }
      ]
    },
    {
      slug: "fainting",
      title: "Fainting from hunger",
      line: "Hunger made him fall between the minbar and Aishah's room.",
      facts: ["People thought he had lost his mind", "It was only hunger", "Years later he wore linen"],
      source: hadith("bukhari", "7324", "Muhammad ibn Sirin", "Sahih", "Ibn Sirin: we were with Abu Hurairah in two linen garments. He wiped his nose on one and said: well done, Abu Hurairah wipes his nose on linen! I remember falling down between the minbar of the Messenger of Allah ﷺ and Aishah's room, and a passer-by would put his foot on my neck thinking I was mad. I was not mad; it was nothing but hunger.", "I suffered nothing but hunger"),
      difficulty: 2,
      questions: [
        { q: "Where would Abu Hurairah fall down from hunger?", a: "Between the minbar and Aishah's room", wrong: ["At the gate of Madinah", "In the market", "By the well of Rumah"], source: hadith("bukhari", "7324", "Muhammad ibn Sirin", "Sahih", "Ibn Sirin: we were with Abu Hurairah in two linen garments. He wiped his nose on one and said: well done, Abu Hurairah wipes his nose on linen! I remember falling down between the minbar of the Messenger of Allah ﷺ and Aishah's room, and a passer-by would put his foot on my neck thinking I was mad. I was not mad; it was nothing but hunger.", "between the pulpit of Allah"), why: "He fell between the minbar and Aishah's room." },
        { q: "What did passers-by think was wrong with him?", a: "That he was mad", wrong: ["That he was asleep", "That he was sick with fever", "That he was praying"], source: hadith("bukhari", "7324", "Muhammad ibn Sirin", "Sahih", "Ibn Sirin: we were with Abu Hurairah in two linen garments. He wiped his nose on one and said: well done, Abu Hurairah wipes his nose on linen! I remember falling down between the minbar of the Messenger of Allah ﷺ and Aishah's room, and a passer-by would put his foot on my neck thinking I was mad. I was not mad; it was nothing but hunger.", "considering me a mad man"), why: "They put a foot on his neck, thinking him mad." },
        { q: "What was really wrong with him?", a: "Hunger", wrong: ["Fever", "Sorrow", "A wound"], why: "He said: I had no madness; it was nothing but hunger." },
        { q: "Years later, what was Abu Hurairah wearing when he told it?", a: "Linen", wrong: ["Wool", "Silk", "Leather"], source: hadith("bukhari", "7324", "Muhammad ibn Sirin", "Sahih", "Ibn Sirin: we were with Abu Hurairah in two linen garments. He wiped his nose on one and said: well done, Abu Hurairah wipes his nose on linen! I remember falling down between the minbar of the Messenger of Allah ﷺ and Aishah's room, and a passer-by would put his foot on my neck thinking I was mad. I was not mad; it was nothing but hunger.", "two linen garments"), why: "He was wearing two linen garments." },
        { q: "Ibn Sirin was the one who heard Abu Hurairah tell it.", tf: true, why: "Muhammad ibn Sirin said: we were with Abu Hurairah." }
      ]
    },
    {
      slug: "two-dates",
      title: "A date kept for his mother",
      line: "Given two dates, he saved one for his mother.",
      facts: ["The Prophet ﷺ gave each man two dates", "Two dates with water for the day", "He ﷺ gave him two more for her"],
      source: siyar(2, 592, "Abu Hurairah", "Abu Hurairah: I went out one day from hunger and found others who had gone out for the same. We went in to the Messenger of Allah ﷺ. He called for a plate of dates and gave each of us two dates, and said: eat these two dates and drink water after them, for they will be enough for you this day. I ate one and put the other away. He said: Abu Hurairah, why did you keep it?", "فأعطى كل رجل منا تمرتين"),
      difficulty: 2,
      questions: [
        { q: "Why did Abu Hurairah and the others go out that day?", a: "Hunger", wrong: ["A battle", "A funeral", "A wedding"], source: siyar(2, 592, "Abu Hurairah", "Abu Hurairah: I went out one day from hunger and found others who had gone out for the same. We went in to the Messenger of Allah ﷺ. He called for a plate of dates and gave each of us two dates, and said: eat these two dates and drink water after them, for they will be enough for you this day. I ate one and put the other away. He said: Abu Hurairah, why did you keep it?", "ما أخرجنا إلا الجوع"), why: "They said: nothing brought us out but hunger." },
        { q: "How many dates did he ﷺ give each man?", a: "Two", wrong: ["One", "Seven", "Ten"], why: "He gave each of us two dates." },
        { q: "What did he ﷺ tell them to drink with the dates?", a: "Water", wrong: ["Milk", "Honey", "Nabidh"], source: siyar(2, 592, "Abu Hurairah", "Abu Hurairah: I went out one day from hunger and found others who had gone out for the same. We went in to the Messenger of Allah ﷺ. He called for a plate of dates and gave each of us two dates, and said: eat these two dates and drink water after them, for they will be enough for you this day. I ate one and put the other away. He said: Abu Hurairah, why did you keep it?", "واشربوا عليهما من الماء"), why: "Eat these two dates and drink water after them." },
        { q: "For whom did Abu Hurairah keep one date?", a: "His mother", wrong: ["His wife", "A poor man", "His servant"], source: siyar(2, 593, "Abu Hurairah", "Abu Hurairah said: I kept it for my mother. He ﷺ said: eat it, and we will give you two dates for her. At-Tufawi: I stayed with Abu Hurairah in Madinah six months, and I saw none of the Companions of the Messenger of Allah ﷺ more hard-working or more caring for a guest than Abu Hurairah.", "قلت: لأمي"), why: "He said: I kept it for my mother." },
        { q: "The Prophet ﷺ told him to eat it and promised two more for his mother.", tf: true, source: siyar(2, 593, "Abu Hurairah", "Abu Hurairah said: I kept it for my mother. He ﷺ said: eat it, and we will give you two dates for her. At-Tufawi: I stayed with Abu Hurairah in Madinah six months, and I saw none of the Companions of the Messenger of Allah ﷺ more hard-working or more caring for a guest than Abu Hurairah.", "كلها، فسنعطيك لها تمرتين"), why: "He said: eat it, and we will give you two dates for her." }
      ]
    },
    {
      slug: "never-forgot",
      title: "He never forgot",
      line: "Abu Hurairah spread his cloak, and after that he never forgot.",
      facts: ["He told the Prophet ﷺ: I hear many hadith and forget them.", "The Prophet ﷺ moved his hands as if filling the cloak.", "Abu Hurairah wrapped it to himself."],
      source: hadith("bukhari", "119", "Abu Hurairah", "Sahih", "I said: I hear many things from you but I forget them. He said: spread your cloak. I spread it, he moved his hands as if filling it, and said: wrap it around you. After that I never forgot anything.", "after that I never forgot any thing"),
      difficulty: 3,
      questions: [
        { q: "What was Abu Hurairah's problem?", a: "He forgot the hadith he heard", wrong: ["He could not read", "He had no clothes", "He lived too far"], why: "He told the Prophet ﷺ he forgot them." },
        { q: "What did the Prophet ﷺ tell him to spread?", a: "His cloak", wrong: ["His hands", "A prayer mat", "A scroll"], why: "Then he told him to wrap it around himself." },
        { q: "After that day, Abu Hurairah never forgot anything.", tf: true, why: "After that I never forgot any thing." }
      ]
    },
    {
      slug: "eager",
      title: "The keen student",
      line: "He asked who is luckiest with the intercession.",
      facts: ["The Prophet ﷺ knew he would be the first to ask.", "It was because of his love for hadith.", "The answer: whoever says la ilaha illallah sincerely from the heart."],
      source: hadith("bukhari", "99", "Abu Hurairah", "Sahih", "The Prophet ﷺ said: O Abu Hurairah, I thought no one would ask me this before you, as I know your eagerness for hadith. The luckiest with my intercession is whoever says la ilaha illallah sincerely from his heart.", "I have thought that none will ask me about it before you"),
      difficulty: 3,
      questions: [
        { q: "Why did the Prophet ﷺ expect Abu Hurairah to ask first?", a: "His love for hadith", wrong: ["He was the oldest", "He was his cousin", "He asked every day"], why: "I know your eagerness for hadith." },
        { q: "Who is luckiest with the Prophet's ﷺ intercession?", a: "Whoever says la ilaha illallah sincerely", wrong: ["Whoever is richest", "Whoever lives longest", "Whoever is from Makkah"], why: "Sincerely, from the bottom of the heart." },
        { q: "Asking good questions is part of seeking knowledge.", tf: true, why: "The Prophet ﷺ praised his eagerness." }
      ]
    },
    {
      slug: "three-things",
      title: "Three things for life",
      line: "Three deeds the Prophet ﷺ taught him, kept for life.",
      facts: ["Fast three days every month.", "Pray the Duha prayer.", "Pray witr before sleeping."],
      source: hadith("bukhari", "1178", "Abu Hurairah", "Sahih", "My friend ﷺ advised me to do three things, and I will not leave them until I die: fasting three days every month, the Duha prayer, and witr before sleeping.", "To fast three days every month"),
      difficulty: 2,
      questions: [
        { q: "How many days a month did he fast on this advice?", a: "Three", wrong: ["One", "Ten", "Fifteen"], why: "Fast three days every month." },
        { q: "Which prayer did he pray in the late morning?", a: "Duha", wrong: ["Tahajjud", "Eid", "Janazah"], why: "The Duha prayer was one of the three." },
        { q: "When did he pray witr?", a: "Before sleeping", wrong: ["After Fajr", "Only in Ramadan", "At noon"], why: "Witr before sleeping." },
        { q: "Abu Hurairah stopped these deeds when he grew old.", tf: false, why: "He said he would not leave them until he died." }
      ]
    },
    {
      slug: "the-host",
      title: "The best of hosts",
      line: "A guest stayed six months and never saw a better host.",
      facts: ["At-Tufawi stayed with him in Madinah", "None worked harder in worship", "None cared more for a guest"],
      source: siyar(2, 593, "Abu Hurairah", "Abu Hurairah said: I kept it for my mother. He ﷺ said: eat it, and we will give you two dates for her. At-Tufawi: I stayed with Abu Hurairah in Madinah six months, and I saw none of the Companions of the Messenger of Allah ﷺ more hard-working or more caring for a guest than Abu Hurairah.", "نزلت على أبي هريرة بالمدينة ستة أشهر"),
      difficulty: 2,
      questions: [
        { q: "How long did at-Tufawi stay as Abu Hurairah's guest?", a: "Six months", wrong: ["Three days", "One week", "Two years"], why: "He said: I stayed with Abu Hurairah in Madinah six months." },
        { q: "At-Tufawi: none of the Companions was more caring toward whom?", a: "A guest", wrong: ["An orphan", "A soldier", "A ruler"], source: siyar(2, 594, "Abu Hurairah", "At-Tufawi: none of the Companions was more hard-working, or more caring for a guest, than Abu Hurairah.", "أقوم على ضيف من أبي هريرة"), why: "None was more caring for a guest than Abu Hurairah." },
        { q: "At-Tufawi saw no Companion more hard-working than Abu Hurairah.", tf: true, source: siyar(2, 593, "Abu Hurairah", "Abu Hurairah said: I kept it for my mother. He ﷺ said: eat it, and we will give you two dates for her. At-Tufawi: I stayed with Abu Hurairah in Madinah six months, and I saw none of the Companions of the Messenger of Allah ﷺ more hard-working or more caring for a guest than Abu Hurairah.", "رجلا أشد تشميرا"), why: "He saw none more hard-working or more caring for a guest." }
      ]
    },
    {
      slug: "night-in-thirds",
      title: "The night in three parts",
      line: "He, his wife and his servant shared the night in prayer.",
      facts: ["Each prayed a third, then woke the next", "Abu Uthman was his guest seven days", "He fasted three days each month"],
      source: hadith("bukhari", "5441", "Abu Uthman an-Nahdi", "Sahih", "Abu Uthman: I was a guest of Abu Hurairah for seven days. He, his wife and his servant took turns through the night in thirds; each prayed, then woke the next. I heard him say: the Messenger of Allah ﷺ shared out dates, and I got seven, one of them a hard dried date.", "remain awake for one-third of the night by turns"),
      difficulty: 2,
      questions: [
        { q: "How long was Abu Uthman an-Nahdi a guest of Abu Hurairah?", a: "Seven days", wrong: ["Three days", "A month", "A year"], source: hadith("bukhari", "5441", "Abu Uthman an-Nahdi", "Sahih", "Abu Uthman: I was a guest of Abu Hurairah for seven days. He, his wife and his servant took turns through the night in thirds; each prayed, then woke the next. I heard him say: the Messenger of Allah ﷺ shared out dates, and I got seven, one of them a hard dried date.", "I was a guest of Abu Huraira for seven days"), why: "He said: I was a guest of Abu Hurairah for seven days." },
        { q: "Into how many parts did the household divide the night?", a: "Three", wrong: ["Two", "Four", "Seven"], why: "They took the night by turns in thirds." },
        { q: "Who shared the night prayer with Abu Hurairah?", a: "His wife and his servant", wrong: ["His sons", "The people of the Suffah", "His mother"], source: hadith("bukhari", "5441", "Abu Uthman an-Nahdi", "Sahih", "Abu Uthman: I was a guest of Abu Hurairah for seven days. He, his wife and his servant took turns through the night in thirds; each prayed, then woke the next. I heard him say: the Messenger of Allah ﷺ shared out dates, and I got seven, one of them a hard dried date.", "Abu Huraira, his wife and his slave"), why: "Abu Hurairah, his wife and his servant took turns." },
        { q: "Asked how he fasted, what did Abu Hurairah say?", a: "Three days from the start of each month", wrong: ["Every other day", "Only in Ramadan", "The whole of Sha'ban"], source: siyar(2, 609, "Abu Hurairah", "Abu Uthman an-Nahdi: I was a guest of Abu Hurairah seven days. He, his wife and his servant took the night in thirds: one prayed, then woke the next. I asked: how do you fast? He said: I fast three days from the start of each month.", "أصوم من أول الشهر ثلاثا"), why: "He said: I fast three days from the start of the month." },
        { q: "Shurahbil says Abu Hurairah fasted Monday and Thursday.", tf: true, source: siyar(2, 610, "Abu Hurairah", "Shurahbil: Abu Hurairah used to fast Monday and Thursday. Ikrimah: Abu Hurairah glorified Allah twelve thousand times each day. Humayd ibn Malik: I sat with Abu Hurairah on his land at al-Aqiq when guests came. He sent me to his mother, who put three loaves with some oil and salt on a dish. When it was set before them, he said Allahu akbar and: praise be to Allah who filled us with bread after our food was only the two black things, dates and water. Then he said: nephew, be good to your sheep, wipe their noses, keep their pen clean and pray near them, for they are of the animals of Paradise.", "كان يصوم الاثنين والخميس"), why: "Abu Hurairah used to fast Monday and Thursday." }
      ]
    },
    {
      slug: "twelve-thousand",
      title: "Twelve thousand glorifications",
      line: "Each day he glorified Allah twelve thousand times.",
      facts: ["Ikrimah reports it", "He said subhan Allah through the day", "Dhikr was part of his day"],
      source: siyar(2, 610, "Abu Hurairah", "Shurahbil: Abu Hurairah used to fast Monday and Thursday. Ikrimah: Abu Hurairah glorified Allah twelve thousand times each day. Humayd ibn Malik: I sat with Abu Hurairah on his land at al-Aqiq when guests came. He sent me to his mother, who put three loaves with some oil and salt on a dish. When it was set before them, he said Allahu akbar and: praise be to Allah who filled us with bread after our food was only the two black things, dates and water. Then he said: nephew, be good to your sheep, wipe their noses, keep their pen clean and pray near them, for they are of the animals of Paradise.", "يسبح كل يوم اثني عشر ألف تسبيحة"),
      difficulty: 2,
      questions: [
        { q: "Ikrimah: how many times a day did Abu Hurairah glorify Allah?", a: "Twelve thousand", wrong: ["One hundred", "One thousand", "Thirty-three"], why: "He glorified Allah twelve thousand times each day." },
        { q: "Who reports Abu Hurairah's daily glorification?", a: "Ikrimah", wrong: ["Ibn Sirin", "Al-Hasan", "Ata"], why: "Ikrimah: Abu Hurairah glorified Allah twelve thousand times a day." },
        { q: "Abu Hurairah glorified Allah only on Fridays.", tf: false, why: "Ikrimah says he did it every day." }
      ]
    },
    {
      slug: "busrah",
      title: "The hired man and Busrah",
      line: "He once worked for Busrah; later Allah made her his wife.",
      facts: ["He drove for them when they rode", "He served them when they stopped", "At night he said Allahu akbar in thanks"],
      source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "فزوجنيها الله، فهي امرأتي"),
      difficulty: 3,
      questions: [
        { q: "Mudarib heard a man saying takbir at night. Who was it?", a: "Abu Hurairah", wrong: ["Bilal", "Abu Dharr", "Salman"], source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "قال: أبو هريرة"), why: "He asked who it was, and he said: Abu Hurairah." },
        { q: "Why was Abu Hurairah saying Allahu akbar that night?", a: "To give thanks", wrong: ["To call the adhan", "To scare a wolf", "To start a battle"], source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "قال: شكر"), why: "Asked what the takbir was, he said: thanks." },
        { q: "What did he once work for Busrah bint Ghazwan for?", a: "His food and turns riding", wrong: ["A bag of gold", "A share of land", "A sword"], source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "بعقبة رجلي، وطعام بطني"), why: "He worked for her for his food and his turns on the mount." },
        { q: "What did Abu Hurairah do when Busrah's people stopped?", a: "Served them", wrong: ["Slept", "Went hunting", "Sold their goods"], source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "وإذا نزلوا خدمتهم"), why: "When they rode he drove for them, and when they stopped he served them." },
        { q: "Allah later married Busrah bint Ghazwan to Abu Hurairah.", tf: true, why: "He said: then Allah married me to her, and she is my wife." }
      ]
    },
    {
      slug: "why-so-many",
      title: "Why so many hadith?",
      line: "Others traded and farmed; he stayed by the Prophet ﷺ.",
      facts: ["The Muhajirun were busy in the markets.", "The Ansar were busy with their farms.", "He was happy with just enough food to fill his stomach."],
      source: hadith("bukhari", "118", "Abu Hurairah", "Sahih", "People say Abu Hurairah narrates a lot. Were it not for two ayahs (2:159-160) I would not narrate a single hadith. My brothers were busy in the markets and the farms, while I stayed with the Prophet ﷺ, content with what filled my stomach.", "contented with what will fill my stomach"),
      difficulty: 3,
      questions: [
        { q: "Why do we have so many hadith from Abu Hurairah?", a: "He stayed close to the Prophet ﷺ", wrong: ["He wrote books", "He lived in Makkah", "He was a king"], why: "He was there when others were busy." },
        { q: "What kept the Ansar busy?", a: "Their farms", wrong: ["The market", "Travel", "Poetry"], why: "And the Muhajirun were busy trading." },
        { q: "Ayahs of the Quran warn against hiding knowledge.", tf: true, why: "Abu Hurairah said those ayahs (2:159-160) made him narrate." }
      ]
    },
    {
      slug: "the-qirat",
      title: "Aishah confirms the qirat",
      line: "Questioned on a hadith, he took Ibn Umar to Aishah.",
      facts: ["Whoever follows a funeral has a qirat", "Aishah said: by Allah, yes", "Ibn Umar praised him after"],
      source: siyar(2, 616, "Abu Hurairah", "Ibn Umar passed Abu Hurairah as he was narrating: whoever follows a funeral has a qirat. He said: look at what you narrate from the Messenger of Allah ﷺ. Abu Hurairah stood, took him by the hand to Aishah, and asked her: by Allah, did you hear the Messenger of Allah ﷺ say: whoever follows a funeral? She said: by Allah, yes.", "فقالت: اللهم نعم"),
      difficulty: 3,
      questions: [
        { q: "Which hadith did Ibn Umar question?", a: "Whoever follows a funeral has a qirat", wrong: ["Whoever fasts Ramadan is forgiven", "Prayer is the key of Paradise", "Smiling is charity"], source: siyar(2, 616, "Abu Hurairah", "Ibn Umar passed Abu Hurairah as he was narrating: whoever follows a funeral has a qirat. He said: look at what you narrate from the Messenger of Allah ﷺ. Abu Hurairah stood, took him by the hand to Aishah, and asked her: by Allah, did you hear the Messenger of Allah ﷺ say: whoever follows a funeral? She said: by Allah, yes.", "من تبع جنازة، فله قيراط"), why: "Abu Hurairah was narrating: whoever follows a funeral has a qirat." },
        { q: "To whom did Abu Hurairah take Ibn Umar?", a: "Aishah", wrong: ["Umar", "Ali", "Hafsah"], source: siyar(2, 616, "Abu Hurairah", "Ibn Umar passed Abu Hurairah as he was narrating: whoever follows a funeral has a qirat. He said: look at what you narrate from the Messenger of Allah ﷺ. Abu Hurairah stood, took him by the hand to Aishah, and asked her: by Allah, did you hear the Messenger of Allah ﷺ say: whoever follows a funeral? She said: by Allah, yes.", "فأخذ بيده إلى عائشة"), why: "He took him by the hand to Aishah." },
        { q: "What did Aishah answer?", a: "By Allah, yes", wrong: ["I do not know", "Ask Umar", "No, never"], why: "She said: by Allah, yes." },
        { q: "What did Abu Hurairah seek from the Prophet ﷺ instead of trade?", a: "A word to learn or a bite to eat", wrong: ["A post to govern", "A share of spoils", "A horse to ride"], source: siyar(2, 617, "Abu Hurairah", "Abu Hurairah said: planting palm saplings and trading in the markets did not keep me from the Messenger of Allah ﷺ. I only sought a word he would teach me or a bite he would feed me. Ibn Umar said: you stayed closest of us to the Messenger of Allah ﷺ and knew his hadith best. Muhammad ibn Umarah sat in a gathering with Abu Hurairah and some ten elder Companions. Abu Hurairah told them a hadith and some did not know it, then they went over it until they knew it, again and again. He said: I knew that day that he was the best memorizer of the Messenger of Allah ﷺ. Umar asked Abu Hurairah: how did you find being governor? He said: you sent me while I was unwilling,", "كلمة يعلمنيها، أو أكلة يطعمنيها"), why: "He sought a word he would teach me or a bite he would feed me." },
        { q: "Afterwards, Ibn Umar said Abu Hurairah stayed closest to the Prophet ﷺ.", tf: true, source: siyar(2, 617, "Abu Hurairah", "Abu Hurairah said: planting palm saplings and trading in the markets did not keep me from the Messenger of Allah ﷺ. I only sought a word he would teach me or a bite he would feed me. Ibn Umar said: you stayed closest of us to the Messenger of Allah ﷺ and knew his hadith best. Muhammad ibn Umarah sat in a gathering with Abu Hurairah and some ten elder Companions. Abu Hurairah told them a hadith and some did not know it, then they went over it until they knew it, again and again. He said: I knew that day that he was the best memorizer of the Messenger of Allah ﷺ. Umar asked Abu Hurairah: how did you find being governor? He said: you sent me while I was unwilling,", "كنت ألزمنا لرسول الله"), why: "Ibn Umar: you stayed closest of us and knew his hadith best." }
      ]
    },
    {
      slug: "talhah-speaks",
      title: "Talhah vouches for him",
      line: "Talhah said: he heard what we did not hear.",
      facts: ["We had houses, flocks and work", "He was a guest at the Prophet's ﷺ door", "Abu Ayyub narrated from him too"],
      source: siyar(2, 606, "Abu Hurairah", "Talhah ibn Ubaydullah was asked whether Abu Hurairah knew more of the hadith than them. He said: that he heard what we did not hear, I do not doubt. We were people of houses, flocks and work, and came to the Messenger of Allah ﷺ at the two ends of the day. He was a poor man, a guest at the door of the Messenger of Allah ﷺ, his hand with his hand. Ash'ath's father found Abu Ayyub in Madinah narrating from Abu Hurairah from the Prophet ﷺ, and Abu Ayyub said: he has heard.", "أما أن يكون سمع ما لم نسمع، فلا أشك"),
      difficulty: 3,
      questions: [
        { q: "Which Companion was asked if Abu Hurairah knew more than them?", a: "Talhah ibn Ubaydullah", wrong: ["Az-Zubayr", "Sa'd", "Abd ar-Rahman ibn Awf"], source: siyar(2, 605, "Abu Hurairah", "A man came to Talhah ibn Ubaydullah and asked whether Abu Hurairah knew the hadith better than them.", "جاء رجل إلى طلحة بن عبيد الله"), why: "A man came to Talhah ibn Ubaydullah and asked him." },
        { q: "What did Talhah say had kept them busy?", a: "Houses, flocks and work", wrong: ["Wars and journeys", "Poems and markets", "Farms in Sham"], source: siyar(2, 606, "Abu Hurairah", "Talhah ibn Ubaydullah was asked whether Abu Hurairah knew more of the hadith than them. He said: that he heard what we did not hear, I do not doubt. We were people of houses, flocks and work, and came to the Messenger of Allah ﷺ at the two ends of the day. He was a poor man, a guest at the door of the Messenger of Allah ﷺ, his hand with his hand. Ash'ath's father found Abu Ayyub in Madinah narrating from Abu Hurairah from the Prophet ﷺ, and Abu Ayyub said: he has heard.", "إنا كنا أهل بيوتات وغنم وعمل"), why: "We were people of houses, flocks and work." },
        { q: "When did Talhah and others come to the Prophet ﷺ?", a: "At the two ends of the day", wrong: ["Only on Fridays", "Only at night", "Once a month"], source: siyar(2, 606, "Abu Hurairah", "Talhah ibn Ubaydullah was asked whether Abu Hurairah knew more of the hadith than them. He said: that he heard what we did not hear, I do not doubt. We were people of houses, flocks and work, and came to the Messenger of Allah ﷺ at the two ends of the day. He was a poor man, a guest at the door of the Messenger of Allah ﷺ, his hand with his hand. Ash'ath's father found Abu Ayyub in Madinah narrating from Abu Hurairah from the Prophet ﷺ, and Abu Ayyub said: he has heard.", "طرفي النهار"), why: "We came to him at the two ends of the day." },
        { q: "Which Companion narrated in Madinah from Abu Hurairah?", a: "Abu Ayyub", wrong: ["Abu Bakr", "Umar", "Bilal"], source: siyar(2, 606, "Abu Hurairah", "Talhah ibn Ubaydullah was asked whether Abu Hurairah knew more of the hadith than them. He said: that he heard what we did not hear, I do not doubt. We were people of houses, flocks and work, and came to the Messenger of Allah ﷺ at the two ends of the day. He was a poor man, a guest at the door of the Messenger of Allah ﷺ, his hand with his hand. Ash'ath's father found Abu Ayyub in Madinah narrating from Abu Hurairah from the Prophet ﷺ, and Abu Ayyub said: he has heard.", "فإذا أبو أيوب يحدث عن أبي هريرة"), why: "Abu Ayyub was narrating from Abu Hurairah from the Prophet ﷺ." },
        { q: "Talhah said Abu Hurairah was a guest at the door of the Prophet ﷺ.", tf: true, source: siyar(2, 606, "Abu Hurairah", "Talhah ibn Ubaydullah was asked whether Abu Hurairah knew more of the hadith than them. He said: that he heard what we did not hear, I do not doubt. We were people of houses, flocks and work, and came to the Messenger of Allah ﷺ at the two ends of the day. He was a poor man, a guest at the door of the Messenger of Allah ﷺ, his hand with his hand. Ash'ath's father found Abu Ayyub in Madinah narrating from Abu Hurairah from the Prophet ﷺ, and Abu Ayyub said: he has heard.", "ضيفا على باب رسول الله"), why: "He was a poor man, a guest at the door of the Messenger ﷺ." }
      ]
    },
    {
      slug: "the-elders",
      title: "Among the elder Companions",
      line: "Elders forgot hadith he told, then came to remember them.",
      facts: ["Some ten elder Companions sat with him", "This happened again and again", "Muhammad ibn Umarah saw it"],
      source: siyar(2, 617, "Abu Hurairah", "Abu Hurairah said: planting palm saplings and trading in the markets did not keep me from the Messenger of Allah ﷺ. I only sought a word he would teach me or a bite he would feed me. Ibn Umar said: you stayed closest of us to the Messenger of Allah ﷺ and knew his hadith best. Muhammad ibn Umarah sat in a gathering with Abu Hurairah and some ten elder Companions. Abu Hurairah told them a hadith and some did not know it, then they went over it until they knew it, again and again. He said: I knew that day that he was the best memorizer of the Messenger of Allah ﷺ. Umar asked Abu Hurairah: how did you find being governor? He said: you sent me while I was unwilling,", "فعرفت يومئذ أنه أحفظ الناس"),
      difficulty: 3,
      questions: [
        { q: "About how many elder Companions sat with Abu Hurairah?", a: "Some ten", wrong: ["Two", "Fifty", "A hundred"], source: siyar(2, 617, "Abu Hurairah", "Abu Hurairah said: planting palm saplings and trading in the markets did not keep me from the Messenger of Allah ﷺ. I only sought a word he would teach me or a bite he would feed me. Ibn Umar said: you stayed closest of us to the Messenger of Allah ﷺ and knew his hadith best. Muhammad ibn Umarah sat in a gathering with Abu Hurairah and some ten elder Companions. Abu Hurairah told them a hadith and some did not know it, then they went over it until they knew it, again and again. He said: I knew that day that he was the best memorizer of the Messenger of Allah ﷺ. Umar asked Abu Hurairah: how did you find being governor? He said: you sent me while I was unwilling,", "بضعة عشر رجلا"), why: "There were some ten-odd elder Companions." },
        { q: "When some did not know his hadith, what happened?", a: "They went over it and remembered", wrong: ["They left angrily", "They wrote to Umar", "They told him to stop"], source: siyar(2, 617, "Abu Hurairah", "Abu Hurairah said: planting palm saplings and trading in the markets did not keep me from the Messenger of Allah ﷺ. I only sought a word he would teach me or a bite he would feed me. Ibn Umar said: you stayed closest of us to the Messenger of Allah ﷺ and knew his hadith best. Muhammad ibn Umarah sat in a gathering with Abu Hurairah and some ten elder Companions. Abu Hurairah told them a hadith and some did not know it, then they went over it until they knew it, again and again. He said: I knew that day that he was the best memorizer of the Messenger of Allah ﷺ. Umar asked Abu Hurairah: how did you find being governor? He said: you sent me while I was unwilling,", "ثم يتراجعون فيه، فيعرفه بعضهم"), why: "They went over it until some of them knew it." },
        { q: "What did Muhammad ibn Umarah learn that day?", a: "He was the best memorizer", wrong: ["He was the oldest", "He was the richest", "He was a poet"], why: "I knew that day he was the best memorizer of the Messenger's ﷺ words." },
        { q: "The elders forgot and remembered only once that day.", tf: false, source: siyar(2, 617, "Abu Hurairah", "Abu Hurairah said: planting palm saplings and trading in the markets did not keep me from the Messenger of Allah ﷺ. I only sought a word he would teach me or a bite he would feed me. Ibn Umar said: you stayed closest of us to the Messenger of Allah ﷺ and knew his hadith best. Muhammad ibn Umarah sat in a gathering with Abu Hurairah and some ten elder Companions. Abu Hurairah told them a hadith and some did not know it, then they went over it until they knew it, again and again. He said: I knew that day that he was the best memorizer of the Messenger of Allah ﷺ. Umar asked Abu Hurairah: how did you find being governor? He said: you sent me while I was unwilling,", "حتى فعل ذلك مرارا"), why: "He did that again and again." }
      ]
    },
    {
      slug: "bahrain",
      title: "Governor of Bahrain",
      line: "Umar made him governor of Bahrain and checked his wealth.",
      facts: ["He came back with ten thousand", "It came from horses, servants and gifts", "They checked and found it true"],
      source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "استعمل أبا هريرة على البحرين"),
      difficulty: 3,
      questions: [
        { q: "Which land did Umar make Abu Hurairah governor of?", a: "Bahrain", wrong: ["Yemen", "Egypt", "Kufa"], why: "Umar made Abu Hurairah governor of Bahrain." },
        { q: "How much did Abu Hurairah bring back from Bahrain?", a: "Ten thousand", wrong: ["One thousand", "A hundred thousand", "Nothing"], source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "فقدم بعشرة آلاف"), why: "He came back with ten thousand." },
        { q: "Where did he say his wealth came from?", a: "Horses that bred, servants' earnings and gifts", wrong: ["The zakat of Bahrain", "A treasure he found", "Selling his house"], source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "خيل نتجت، وغلة رقيق لي، وأعطية تتابعت"), why: "Horses that bred, earnings of my servants, and gifts one after another." },
        { q: "How did Abu Hurairah sum up being governor, to Umar?", a: "Sent unwilling, removed when he loved it", wrong: ["Easy and sweet", "A burden he never felt", "Better than the Suffah"], source: siyar(2, 617, "Abu Hurairah", "Abu Hurairah said: planting palm saplings and trading in the markets did not keep me from the Messenger of Allah ﷺ. I only sought a word he would teach me or a bite he would feed me. Ibn Umar said: you stayed closest of us to the Messenger of Allah ﷺ and knew his hadith best. Muhammad ibn Umarah sat in a gathering with Abu Hurairah and some ten elder Companions. Abu Hurairah told them a hadith and some did not know it, then they went over it until they knew it, again and again. He said: I knew that day that he was the best memorizer of the Messenger of Allah ﷺ. Umar asked Abu Hurairah: how did you find being governor? He said: you sent me while I was unwilling,", "بعثتني وأنا كاره"), why: "He said: you sent me unwilling, and removed me when I had come to love it." },
        { q: "When they looked into his wealth, they found it as he said.", tf: true, source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "فنظروا، فوجدوه كما قال"), why: "They looked and found it as he said." }
      ]
    },
    {
      slug: "five-fears",
      title: "Five things he feared",
      line: "Asked to govern again, he refused for five fears.",
      facts: ["Umar reminded him of Yusuf", "He said: Yusuf was a prophet", "He feared for his knowledge and honor"],
      source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "أخشى أن أقول بغير علم"),
      difficulty: 4,
      questions: [
        { q: "When Umar called him to govern again, what did he do?", a: "He refused", wrong: ["He agreed at once", "He asked for Kufa", "He sent his son"], source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "دعاه عمر ليوليه، فأبى"), why: "Umar called him to govern again, and he refused." },
        { q: "Which prophet did Umar say had asked for a post?", a: "Yusuf", wrong: ["Musa", "Dawud", "Sulayman"], source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "يوسف -عليه السلام-"), why: "Umar said: one better than you asked for a post, Yusuf." },
        { q: "What was the first thing Abu Hurairah feared?", a: "Speaking without knowledge", wrong: ["Getting rich", "Growing old", "Losing his memory"], why: "He said: I fear to speak without knowledge." },
        { q: "What did he fear in judging?", a: "Judging without forbearance", wrong: ["Judging too slowly", "Judging the rich", "Judging in Arabic"], source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "وأقضي بغير حلم"), why: "He feared to judge without forbearance." },
        { q: "He also feared his honor being insulted.", tf: true, source: siyar(2, 612, "Abu Hurairah", "Mudarib ibn Hazn: I was riding at night when a man was saying Allahu akbar. It was Abu Hurairah. I asked: what is this takbir? He said: thanks. I used to work for Busrah bint Ghazwan for my food and turns riding. When they rode I drove for them, and when they stopped I served them. Then Allah married me to her, and she is my wife. Ibn Sirin: Umar made Abu Hurairah governor of Bahrain. He came back with ten thousand. Umar asked where it came from. He said: horses that bred, earnings of my servants, and gifts that came one after another. They looked and found it as he said. Later Umar called him to govern again and he refused, saying: I fear to speak without knowledge, to judge without forbearance, and that my back be struck, my wealth taken and my honor insulted.", "ويشتم عرضي"), why: "He feared his back struck, his wealth taken and his honor insulted." }
      ]
    },
    {
      slug: "the-warning",
      title: "He began with a warning",
      line: "He opened his hadith with: whoever lies about me...",
      facts: ["Let him take his seat in the Fire", "The Prophet ﷺ warned of lying on purpose", "Kulayb heard him"],
      source: siyar(2, 603, "Abu Hurairah", "Kulayb heard Abu Hurairah, who used to begin his hadith by saying: the Messenger of Allah ﷺ said: whoever lies about me on purpose, let him take his seat in the Fire.", "وكان يبتدئ حديثه بأن يقول"),
      difficulty: 2,
      questions: [
        { q: "How did Abu Hurairah begin his hadith?", a: "With the warning against lying", wrong: ["With a poem", "With his family line", "With a joke"], why: "He would begin: whoever lies about me on purpose, let him take his seat in the Fire." },
        { q: "Whoever lies about the Prophet ﷺ on purpose takes his seat where?", a: "In the Fire", wrong: ["In the back row", "Outside the mosque", "Far from the ruler"], source: siyar(2, 603, "Abu Hurairah", "Kulayb heard Abu Hurairah, who used to begin his hadith by saying: the Messenger of Allah ﷺ said: whoever lies about me on purpose, let him take his seat in the Fire.", "فليتبوأ مقعده من النار"), why: "Let him take his seat in the Fire." },
        { q: "Kulayb heard Abu Hurairah start with the warning.", tf: true, why: "Kulayb heard Abu Hurairah begin his hadith so." }
      ]
    },
    {
      slug: "best-memorizer",
      title: "The best memorizer of his time",
      line: "Ash-Shafi'i: the best memorizer of hadith in his time.",
      facts: ["He knew none who remembered more", "Eight hundred or more learned from him", "His hadith reached the whole Ummah"],
      source: siyar(2, 599, "Abu Hurairah", "Ash-Shafi'i: Abu Hurairah was the best memorizer of all who narrated hadith in his time. Abdullah ibn Shaqiq: Abu Hurairah said: I know of no one among the Companions of the Messenger of Allah ﷺ who remembers his hadith better than I do.", "أبو هريرة أحفظ من روى الحديث في دهره"),
      difficulty: 3,
      questions: [
        { q: "Which imam called Abu Hurairah the best memorizer of his time?", a: "Ash-Shafi'i", wrong: ["Malik", "Abu Hanifah", "Ahmad"], why: "Ash-Shafi'i: Abu Hurairah was the best memorizer of all who narrated in his time." },
        { q: "Al-Bukhari: how many people narrated from Abu Hurairah?", a: "Eight hundred or more", wrong: ["About fifty", "About a hundred", "Ten thousand"], source: siyar(2, 586, "Abu Hurairah", "Al-Bukhari: eight hundred or more narrated from him. Others say he came and became Muslim at the start of the year seven, the year of Khaybar.", "روى عنه ثمان مائة أو أكثر"), why: "Al-Bukhari: eight hundred or more narrated from him." },
        { q: "Abu Hurairah said he knew none who remembered the hadith better than him.", tf: true, source: siyar(2, 599, "Abu Hurairah", "Ash-Shafi'i: Abu Hurairah was the best memorizer of all who narrated hadith in his time. Abdullah ibn Shaqiq: Abu Hurairah said: I know of no one among the Companions of the Messenger of Allah ﷺ who remembers his hadith better than I do.", "أحفظ لحديثه مني"), why: "He said: I know of none of the Companions who remembers his hadith better than I." }
      ]
    },
    {
      slug: "hard-question",
      title: "A hard question at Aishah's",
      line: "Ibn Abbas said: answer him, Abu Hurairah.",
      facts: ["They were at Aishah's house", "Ibn Abbas called it a hard question", "Ibn Abbas then said the same"],
      source: siyar(2, 607, "Abu Hurairah", "A man asked about one who divorced three times before the marriage was lived. He was sent to Abu Hurairah and Ibn Abbas, who were with Aishah. Ibn Abbas said to Abu Hurairah: give him the answer, Abu Hurairah, for a hard question has come to you. He answered, and Ibn Abbas said the same.", "أفته يا أبا هريرة، فقد جاءتك معضلة"),
      difficulty: 3,
      questions: [
        { q: "Where were Abu Hurairah and Ibn Abbas when the man came?", a: "With Aishah", wrong: ["In the market", "At Quba", "In Bahrain"], source: siyar(2, 607, "Abu Hurairah", "A man asked about one who divorced three times before the marriage was lived. He was sent to Abu Hurairah and Ibn Abbas, who were with Aishah. Ibn Abbas said to Abu Hurairah: give him the answer, Abu Hurairah, for a hard question has come to you. He answered, and Ibn Abbas said the same.", "وكانا عند عائشة"), why: "They were with Aishah." },
        { q: "Whom did Ibn Abbas ask to answer first?", a: "Abu Hurairah", wrong: ["Aishah", "Ibn Umar", "The man himself"], why: "Ibn Abbas said: give him the answer, Abu Hurairah." },
        { q: "After Abu Hurairah answered, Ibn Abbas said the same.", tf: true, source: siyar(2, 607, "Abu Hurairah", "A man asked about one who divorced three times before the marriage was lived. He was sent to Abu Hurairah and Ibn Abbas, who were with Aishah. Ibn Abbas said to Abu Hurairah: give him the answer, Abu Hurairah, for a hard question has come to you. He answered, and Ibn Abbas said the same.", "وقال ابن عباس مثله"), why: "Ibn Abbas said the like of it." }
      ]
    },
    {
      slug: "the-test",
      title: "Tested after a year",
      line: "A year later he told the same hadith, word for word.",
      facts: ["A scribe wrote behind the couch", "A year later he was asked again", "Nothing added and nothing missing"],
      source: siyar(2, 598, "Abu Hurairah", "Abu az-Zu'ayzi'ah, the scribe of Marwan: Marwan sent for Abu Hurairah and began asking him, and sat me behind the couch writing. At the end of the year he called him again, seated him behind a curtain, and asked him about what was written. He added nothing and left nothing out, and put nothing before or after. Adh-Dhahabi: this is how memory should be.", "فما زاد ولا نقص"),
      difficulty: 3,
      questions: [
        { q: "Where did the scribe sit while writing Abu Hurairah's words?", a: "Behind the couch", wrong: ["On the roof", "In the market", "Beside the door"], source: siyar(2, 598, "Abu Hurairah", "Abu az-Zu'ayzi'ah, the scribe of Marwan: Marwan sent for Abu Hurairah and began asking him, and sat me behind the couch writing. At the end of the year he called him again, seated him behind a curtain, and asked him about what was written. He added nothing and left nothing out, and put nothing before or after. Adh-Dhahabi: this is how memory should be.", "وأجلسني خلف السرير"), why: "He sat me behind the couch, writing." },
        { q: "How long until Abu Hurairah was asked again?", a: "A year", wrong: ["A day", "A week", "Ten years"], source: siyar(2, 598, "Abu Hurairah", "Abu az-Zu'ayzi'ah, the scribe of Marwan: Marwan sent for Abu Hurairah and began asking him, and sat me behind the couch writing. At the end of the year he called him again, seated him behind a curtain, and asked him about what was written. He added nothing and left nothing out, and put nothing before or after. Adh-Dhahabi: this is how memory should be.", "حتى إذا كان رأس الحول"), why: "At the end of the year he called him again." },
        { q: "What did Abu Hurairah add or leave out the second time?", a: "Nothing", wrong: ["One word", "Half of it", "The chains"], why: "He added nothing and left nothing out." },
        { q: "What did adh-Dhahabi say of the test?", a: "This is how memory should be", wrong: ["The test was unfair", "He used a book", "Anyone could do it"], source: siyar(2, 598, "Abu Hurairah", "Abu az-Zu'ayzi'ah, the scribe of Marwan: Marwan sent for Abu Hurairah and began asking him, and sat me behind the couch writing. At the end of the year he called him again, seated him behind a curtain, and asked him about what was written. He added nothing and left nothing out, and put nothing before or after. Adh-Dhahabi: this is how memory should be.", "هكذا فليكن الحفظ"), why: "Adh-Dhahabi: this is how memory should be." },
        { q: "The second time, he changed the order of the hadith.", tf: false, source: siyar(2, 598, "Abu Hurairah", "Abu az-Zu'ayzi'ah, the scribe of Marwan: Marwan sent for Abu Hurairah and began asking him, and sat me behind the couch writing. At the end of the year he called him again, seated him behind a curtain, and asked him about what was written. He added nothing and left nothing out, and put nothing before or after. Adh-Dhahabi: this is how memory should be.", "ولا قدم ولا أخر"), why: "He put nothing before or after." }
      ]
    },
    {
      slug: "make-way",
      title: "Make way for the amir",
      line: "Standing in as governor, he carried his own firewood.",
      facts: ["He rode a donkey with a plain saddle-cloth", "He joked: the road! The amir has come", "He carried firewood through the market"],
      source: siyar(2, 614, "Abu Hurairah", "Abu Rafi: when Abu Hurairah stood in for the governor of Madinah, he would ride a donkey with a simple saddle-cloth and a rope of palm fiber on its head, and when he met a man he would say: the road! The amir has come. Tha'labah: Abu Hurairah came through the market carrying a bundle of firewood, while he was the deputy, and said: make room on the road for the amir.", "أوسع الطريق للأمير"),
      difficulty: 2,
      questions: [
        { q: "What did Abu Hurairah ride while standing in as governor of Madinah?", a: "A donkey", wrong: ["A fine horse", "A camel litter", "A mule with silver"], source: siyar(2, 614, "Abu Hurairah", "Abu Rafi: when Abu Hurairah stood in for the governor of Madinah, he would ride a donkey with a simple saddle-cloth and a rope of palm fiber on its head, and when he met a man he would say: the road! The amir has come. Tha'labah: Abu Hurairah came through the market carrying a bundle of firewood, while he was the deputy, and said: make room on the road for the amir.", "فيركب حمارا ببرذعة"), why: "He rode a donkey with a simple saddle-cloth." },
        { q: "What was on the donkey's head?", a: "A rope of palm fiber", wrong: ["A silver bridle", "A silk cloth", "A bell"], source: siyar(2, 614, "Abu Hurairah", "Abu Rafi: when Abu Hurairah stood in for the governor of Madinah, he would ride a donkey with a simple saddle-cloth and a rope of palm fiber on its head, and when he met a man he would say: the road! The amir has come. Tha'labah: Abu Hurairah came through the market carrying a bundle of firewood, while he was the deputy, and said: make room on the road for the amir.", "وفي رأسه خلبة من ليف"), why: "On its head was a rope of palm fiber." },
        { q: "What did he carry through the market as deputy governor?", a: "A bundle of firewood", wrong: ["A bag of coins", "A jar of honey", "A sword"], source: siyar(2, 614, "Abu Hurairah", "Abu Rafi: when Abu Hurairah stood in for the governor of Madinah, he would ride a donkey with a simple saddle-cloth and a rope of palm fiber on its head, and when he met a man he would say: the road! The amir has come. Tha'labah: Abu Hurairah came through the market carrying a bundle of firewood, while he was the deputy, and said: make room on the road for the amir.", "يحمل حزمة حطب"), why: "He came through the market carrying a bundle of firewood." },
        { q: "What did he call out with the firewood on his back?", a: "Make room for the amir", wrong: ["Buy my wood", "Help me, people", "Prayer is near"], why: "He said: make room on the road for the amir." },
        { q: "Abu Hurairah rode out with guards as governor.", tf: false, why: "He rode a donkey with a palm-fiber rope and carried his own wood." }
      ]
    },
    {
      slug: "bread-at-last",
      title: "Bread after dates and water",
      line: "Filled with bread, he praised Allah for the days of hunger.",
      facts: ["Three loaves with oil and salt", "Once his food was dates and water", "He told Humayd to care for his sheep"],
      source: siyar(2, 610, "Abu Hurairah", "Shurahbil: Abu Hurairah used to fast Monday and Thursday. Ikrimah: Abu Hurairah glorified Allah twelve thousand times each day. Humayd ibn Malik: I sat with Abu Hurairah on his land at al-Aqiq when guests came. He sent me to his mother, who put three loaves with some oil and salt on a dish. When it was set before them, he said Allahu akbar and: praise be to Allah who filled us with bread after our food was only the two black things, dates and water. Then he said: nephew, be good to your sheep, wipe their noses, keep their pen clean and pray near them, for they are of the animals of Paradise.", "الحمد لله الذي أشبعنا من الخبز"),
      difficulty: 3,
      questions: [
        { q: "Where was Abu Hurairah's land, where guests came to him?", a: "Al-Aqiq", wrong: ["Khaybar", "Ta'if", "Quba"], source: siyar(2, 610, "Abu Hurairah", "Shurahbil: Abu Hurairah used to fast Monday and Thursday. Ikrimah: Abu Hurairah glorified Allah twelve thousand times each day. Humayd ibn Malik: I sat with Abu Hurairah on his land at al-Aqiq when guests came. He sent me to his mother, who put three loaves with some oil and salt on a dish. When it was set before them, he said Allahu akbar and: praise be to Allah who filled us with bread after our food was only the two black things, dates and water. Then he said: nephew, be good to your sheep, wipe their noses, keep their pen clean and pray near them, for they are of the animals of Paradise.", "في أرضه بالعقيق"), why: "Humayd sat with him on his land at al-Aqiq." },
        { q: "What did his mother send out for the guests?", a: "Three loaves with oil and salt", wrong: ["A roasted sheep", "A bowl of milk", "Honey and butter"], source: siyar(2, 610, "Abu Hurairah", "Shurahbil: Abu Hurairah used to fast Monday and Thursday. Ikrimah: Abu Hurairah glorified Allah twelve thousand times each day. Humayd ibn Malik: I sat with Abu Hurairah on his land at al-Aqiq when guests came. He sent me to his mother, who put three loaves with some oil and salt on a dish. When it was set before them, he said Allahu akbar and: praise be to Allah who filled us with bread after our food was only the two black things, dates and water. Then he said: nephew, be good to your sheep, wipe their noses, keep their pen clean and pray near them, for they are of the animals of Paradise.", "فوضعت ثلاثة أقراص في الصحفة"), why: "She put three loaves with some oil and salt on a dish." },
        { q: "What were the two black things that were once his only food?", a: "Dates and water", wrong: ["Olives and bread", "Raisins and milk", "Barley and salt"], source: siyar(2, 610, "Abu Hurairah", "Shurahbil: Abu Hurairah used to fast Monday and Thursday. Ikrimah: Abu Hurairah glorified Allah twelve thousand times each day. Humayd ibn Malik: I sat with Abu Hurairah on his land at al-Aqiq when guests came. He sent me to his mother, who put three loaves with some oil and salt on a dish. When it was set before them, he said Allahu akbar and: praise be to Allah who filled us with bread after our food was only the two black things, dates and water. Then he said: nephew, be good to your sheep, wipe their noses, keep their pen clean and pray near them, for they are of the animals of Paradise.", "الأسودين: التمر والماء"), why: "Our food was only the two black things: dates and water." },
        { q: "Abu Hurairah said sheep are of the animals of what?", a: "Paradise", wrong: ["The desert", "The prophets", "The poor"], source: siyar(2, 610, "Abu Hurairah", "Shurahbil: Abu Hurairah used to fast Monday and Thursday. Ikrimah: Abu Hurairah glorified Allah twelve thousand times each day. Humayd ibn Malik: I sat with Abu Hurairah on his land at al-Aqiq when guests came. He sent me to his mother, who put three loaves with some oil and salt on a dish. When it was set before them, he said Allahu akbar and: praise be to Allah who filled us with bread after our food was only the two black things, dates and water. Then he said: nephew, be good to your sheep, wipe their noses, keep their pen clean and pray near them, for they are of the animals of Paradise.", "فإنها من دواب الجنة"), why: "Be good to your sheep, for they are of the animals of Paradise." },
        { q: "He told Humayd to keep his sheep's pen clean and pray near them.", tf: true, source: siyar(2, 610, "Abu Hurairah", "Shurahbil: Abu Hurairah used to fast Monday and Thursday. Ikrimah: Abu Hurairah glorified Allah twelve thousand times each day. Humayd ibn Malik: I sat with Abu Hurairah on his land at al-Aqiq when guests came. He sent me to his mother, who put three loaves with some oil and salt on a dish. When it was set before them, he said Allahu akbar and: praise be to Allah who filled us with bread after our food was only the two black things, dates and water. Then he said: nephew, be good to your sheep, wipe their noses, keep their pen clean and pray near them, for they are of the animals of Paradise.", "وأطب مراحها، وصل في ناحيتها"), why: "Keep their pen clean and pray near them." }
      ]
    },
    {
      slug: "morning-evening",
      title: "When a funeral passed",
      line: "Seeing a funeral, he said: we are coming after you.",
      facts: ["Go in the morning, we go in the evening", "Al-Hasan reports it", "He kept death close in mind"],
      source: siyar(2, 615, "Abu Hurairah", "Al-Hasan: when a funeral passed Abu Hurairah, he would say: go in the morning, for we are going in the evening; go in the evening, for we are going in the morning.", "اغدوا، فإنا رائحون"),
      difficulty: 2,
      questions: [
        { q: "What would Abu Hurairah say when a funeral passed?", a: "Go now, we are going after you", wrong: ["Hurry, the sun is setting", "Hurry and bury him", "Who was he?"], why: "Go in the morning, for we are going in the evening." },
        { q: "Who reports Abu Hurairah's words at a funeral?", a: "Al-Hasan", wrong: ["Ikrimah", "Ibn Sirin", "Ash-Sha'bi"], why: "Al-Hasan: when a funeral passed him, he would say so." },
        { q: "His words reminded people that they too would follow soon.", tf: true, why: "Go in the evening, for we are going in the morning." }
      ]
    },
    {
      slug: "friday-minbar",
      title: "Before the Friday khutbah",
      line: "On Fridays he stood at the minbar telling hadith.",
      facts: ["He held the two knobs of the minbar", "The truthful, the believed told us", "He sat when the imam came out"],
      source: siyar(2, 623, "Abu Hurairah", "Muhammad ibn Zayd: I saw Abu Hurairah come out on Friday, hold the two knobs of the minbar standing, and say: Abu al-Qasim ﷺ, the truthful and the believed, told us. He kept narrating until he heard the door open for the imam to come out, then he sat.", "فيقبض على رمانتي المنبر قائما"),
      difficulty: 3,
      questions: [
        { q: "What did Abu Hurairah hold on Fridays as he narrated?", a: "The two knobs of the minbar", wrong: ["His staff", "A book", "A bow"], why: "He held the two knobs of the minbar, standing." },
        { q: "How did Abu Hurairah open his Friday narrating?", a: "Abu al-Qasim, the truthful, the believed, told us", wrong: ["O people of Madinah, listen", "I swear by my mother", "Write what I say"], source: siyar(2, 623, "Abu Hurairah", "Muhammad ibn Zayd: I saw Abu Hurairah come out on Friday, hold the two knobs of the minbar standing, and say: Abu al-Qasim ﷺ, the truthful and the believed, told us. He kept narrating until he heard the door open for the imam to come out, then he sat.", "حدثنا أبو القاسم -صلى الله عليه وسلم- الصادق المصدوق"), why: "He said: Abu al-Qasim ﷺ, the truthful, the believed, told us." },
        { q: "When did Abu Hurairah stop and sit down?", a: "When the imam's door opened", wrong: ["At sunrise", "When the adhan of Asr came", "After one hour"], source: siyar(2, 623, "Abu Hurairah", "Muhammad ibn Zayd: I saw Abu Hurairah come out on Friday, hold the two knobs of the minbar standing, and say: Abu al-Qasim ﷺ, the truthful and the believed, told us. He kept narrating until he heard the door open for the imam to come out, then he sat.", "حتى يسمع فتح باب المقصورة لخروج الإمامة"), why: "He kept narrating until he heard the door open for the imam." },
        { q: "Abu Hurairah gave the Friday khutbah himself every week.", tf: false, why: "He narrated before it and sat when the imam came out." }
      ]
    },
    {
      slug: "quran-teacher",
      title: "Reader of the Quran",
      line: "He read the Quran to Ubayy, and al-A'raj read to him.",
      facts: ["His teacher in the Quran was Ubayy ibn Ka'b", "Al-A'raj and Abu Ja'far took from him", "A leader in Quran, Sunnah and fiqh"],
      source: siyar(2, 627, "Abu Hurairah", "Others say the year fifty-eight or fifty-nine. Al-Walid ibn Utbah, the governor, led his funeral prayer after Asr. Ibn Umar and Abu Sa'id walked with it, and he was buried in al-Baqi. He read the Quran to Ubayy ibn Ka'b, and al-A'raj and Abu Ja'far took it from him. Adh-Dhahabi: he was a leader in the Quran, the Sunnah and fiqh.", "وأنه قرأ على أبي بن كعب"),
      difficulty: 3,
      questions: [
        { q: "To whom did Abu Hurairah read the Quran?", a: "Ubayy ibn Ka'b", wrong: ["Ibn Mas'ud", "Zayd ibn Thabit", "Mu'adh ibn Jabal"], why: "He read the Quran to Ubayy ibn Ka'b." },
        { q: "Which reader of Madinah took the Quran from Abu Hurairah?", a: "Al-A'raj", wrong: ["Asim", "Hamzah", "Al-Kisa'i"], source: siyar(2, 627, "Abu Hurairah", "Others say the year fifty-eight or fifty-nine. Al-Walid ibn Utbah, the governor, led his funeral prayer after Asr. Ibn Umar and Abu Sa'id walked with it, and he was buried in al-Baqi. He read the Quran to Ubayy ibn Ka'b, and al-A'raj and Abu Ja'far took it from him. Adh-Dhahabi: he was a leader in the Quran, the Sunnah and fiqh.", "أخذ عنه: الأعرج، وأبو جعفر"), why: "Al-A'raj, Abu Ja'far and a group took it from him." },
        { q: "Adh-Dhahabi: in what was Abu Hurairah a leader?", a: "The Quran, the Sunnah and fiqh", wrong: ["Poetry and war", "Trade and farming", "Medicine and stars"], source: siyar(2, 627, "Abu Hurairah", "Others say the year fifty-eight or fifty-nine. Al-Walid ibn Utbah, the governor, led his funeral prayer after Asr. Ibn Umar and Abu Sa'id walked with it, and he was buried in al-Baqi. He read the Quran to Ubayy ibn Ka'b, and al-A'raj and Abu Ja'far took it from him. Adh-Dhahabi: he was a leader in the Quran, the Sunnah and fiqh.", "فهو رأس في القرآن، وفي السنة، وفي الفقه"), why: "He was a leader in the Quran, the Sunnah and fiqh." },
        { q: "Abu Hurairah knew only hadith and not the Quran.", tf: false, why: "He read the Quran to Ubayy and taught it to others." }
      ]
    },
    {
      slug: "last-tears",
      title: "Tears for the long journey",
      line: "Dying, he wept for his far journey and little provision.",
      facts: ["Not for this world, he said", "The way down leads to Paradise or the Fire", "He did not know which it would be"],
      source: siyar(2, 625, "Abu Hurairah", "Salm ibn Bashir: Abu Hurairah wept in his last illness. He was asked: why do you weep? He said: I do not weep for this world of yours, but for how far my journey is and how little my provision. I have come up a slope whose way down leads to Paradise or the Fire, and I do not know which I will be taken to. Al-Maqburi: Marwan visited Abu Hurairah in his illness and said: may Allah cure you. He said: O Allah, I love to meet You, so love to meet me.", "ولكن على بعد سفري، وقلة زادي"),
      difficulty: 3,
      questions: [
        { q: "Abu Hurairah said he did not weep for what?", a: "This world", wrong: ["His sins", "His journey", "The Hereafter"], source: siyar(2, 625, "Abu Hurairah", "Salm ibn Bashir: Abu Hurairah wept in his last illness. He was asked: why do you weep? He said: I do not weep for this world of yours, but for how far my journey is and how little my provision. I have come up a slope whose way down leads to Paradise or the Fire, and I do not know which I will be taken to. Al-Maqburi: Marwan visited Abu Hurairah in his illness and said: may Allah cure you. He said: O Allah, I love to meet You, so love to meet me.", "ما أبكي على دنياكم هذه"), why: "He said: I do not weep for this world of yours." },
        { q: "What two things made him weep in his last illness?", a: "A far journey and little provision", wrong: ["Debt and hunger", "His children and wife", "Pain and old age"], why: "He wept for how far my journey is and how little my provision." },
        { q: "His slope's way down leads where, he said?", a: "To Paradise or the Fire", wrong: ["To Makkah or Madinah", "To his grave only", "To his family"], source: siyar(2, 625, "Abu Hurairah", "Salm ibn Bashir: Abu Hurairah wept in his last illness. He was asked: why do you weep? He said: I do not weep for this world of yours, but for how far my journey is and how little my provision. I have come up a slope whose way down leads to Paradise or the Fire, and I do not know which I will be taken to. Al-Maqburi: Marwan visited Abu Hurairah in his illness and said: may Allah cure you. He said: O Allah, I love to meet You, so love to meet me.", "ومهبطه على جنة أو نار"), why: "A slope whose way down leads to Paradise or the Fire." },
        { q: "He said he was sure which way he would be taken.", tf: false, source: siyar(2, 625, "Abu Hurairah", "Salm ibn Bashir: Abu Hurairah wept in his last illness. He was asked: why do you weep? He said: I do not weep for this world of yours, but for how far my journey is and how little my provision. I have come up a slope whose way down leads to Paradise or the Fire, and I do not know which I will be taken to. Al-Maqburi: Marwan visited Abu Hurairah in his illness and said: may Allah cure you. He said: O Allah, I love to meet You, so love to meet me.", "فلا أدري أيهما يؤخذ بي"), why: "He said: I do not know which of the two I will be taken to." }
      ]
    },
    {
      slug: "love-to-meet",
      title: "I love to meet You",
      line: "His last dua: O Allah, I love to meet You.",
      facts: ["Marwan visited him in his illness", "He prayed: so love to meet me", "He died soon after"],
      source: siyar(2, 625, "Abu Hurairah", "Salm ibn Bashir: Abu Hurairah wept in his last illness. He was asked: why do you weep? He said: I do not weep for this world of yours, but for how far my journey is and how little my provision. I have come up a slope whose way down leads to Paradise or the Fire, and I do not know which I will be taken to. Al-Maqburi: Marwan visited Abu Hurairah in his illness and said: may Allah cure you. He said: O Allah, I love to meet You, so love to meet me.", "اللهم إني أحب لقاءك، فأحب لقائي"),
      difficulty: 2,
      questions: [
        { q: "Who visited Abu Hurairah in his last illness and wished him a cure?", a: "Marwan", wrong: ["Mu'awiyah", "Ibn Umar", "Abu Sa'id"], source: siyar(2, 625, "Abu Hurairah", "Salm ibn Bashir: Abu Hurairah wept in his last illness. He was asked: why do you weep? He said: I do not weep for this world of yours, but for how far my journey is and how little my provision. I have come up a slope whose way down leads to Paradise or the Fire, and I do not know which I will be taken to. Al-Maqburi: Marwan visited Abu Hurairah in his illness and said: may Allah cure you. He said: O Allah, I love to meet You, so love to meet me.", "دخل مروان على أبي هريرة في شكواه"), why: "Marwan visited him in his illness and said: may Allah cure you." },
        { q: "Finish his dua: O Allah, I love to meet You, so...", a: "Love to meet me", wrong: ["Give me more years", "Cure my body", "Forgive Marwan"], why: "He said: O Allah, I love to meet You, so love to meet me." },
        { q: "Abu Hurairah asked Allah for a long life at the end.", tf: false, why: "He said: O Allah, I love to meet You." }
      ]
    },
    {
      slug: "al-baqi",
      title: "Laid to rest in al-Baqi",
      line: "He died about the year fifty-seven and lies in al-Baqi.",
      facts: ["Hisham: he and Aishah died in 57", "Others say 58 or 59", "Ibn Umar and Abu Sa'id walked with him"],
      source: siyar(2, 627, "Abu Hurairah", "Others say the year fifty-eight or fifty-nine. Al-Walid ibn Utbah, the governor, led his funeral prayer after Asr. Ibn Umar and Abu Sa'id walked with it, and he was buried in al-Baqi. He read the Quran to Ubayy ibn Ka'b, and al-A'raj and Abu Ja'far took it from him. Adh-Dhahabi: he was a leader in the Quran, the Sunnah and fiqh.", "ودفن بالبقيع"),
      difficulty: 3,
      questions: [
        { q: "Hisham ibn Urwah: in which year did Abu Hurairah die?", a: "Fifty-seven", wrong: ["Forty", "Sixty-five", "Thirty"], source: siyar(2, 626, "Abu Hurairah", "Hisham ibn Urwah: Aishah and Abu Hurairah both died in the year fifty-seven.", "ماتا سنة سبع وخمسين"), why: "Aishah and Abu Hurairah both died in the year fifty-seven." },
        { q: "Who died the same year, says Hisham ibn Urwah?", a: "Aishah", wrong: ["Ali", "Umar", "Bilal"], source: siyar(2, 626, "Abu Hurairah", "Hisham ibn Urwah: Aishah and Abu Hurairah both died in the year fifty-seven.", "أن عائشة، وأبا هريرة ماتا"), why: "Aishah and Abu Hurairah died in fifty-seven." },
        { q: "Which two Companions walked with his funeral?", a: "Ibn Umar and Abu Sa'id", wrong: ["Abu Bakr and Umar", "Talhah and Zubayr", "Bilal and Salman"], source: siyar(2, 627, "Abu Hurairah", "Others say the year fifty-eight or fifty-nine. Al-Walid ibn Utbah, the governor, led his funeral prayer after Asr. Ibn Umar and Abu Sa'id walked with it, and he was buried in al-Baqi. He read the Quran to Ubayy ibn Ka'b, and al-A'raj and Abu Ja'far took it from him. Adh-Dhahabi: he was a leader in the Quran, the Sunnah and fiqh.", "وشيعه ابن عمر، وأبو سعيد"), why: "Ibn Umar and Abu Sa'id walked with it." },
        { q: "Where was Abu Hurairah buried?", a: "Al-Baqi", wrong: ["Uhud", "Quba", "Daws"], why: "He was buried in al-Baqi." },
        { q: "His funeral prayer was after Asr.", tf: true, source: siyar(2, 627, "Abu Hurairah", "Others say the year fifty-eight or fifty-nine. Al-Walid ibn Utbah, the governor, led his funeral prayer after Asr. Ibn Umar and Abu Sa'id walked with it, and he was buried in al-Baqi. He read the Quran to Ubayy ibn Ka'b, and al-A'raj and Abu Ja'far took it from him. Adh-Dhahabi: he was a leader in the Quran, the Sunnah and fiqh.", "بعد العصر"), why: "Al-Walid ibn Utbah led his funeral prayer after Asr." }
      ]
    },
    {
      slug: "his-hadith",
      title: "5,374 hadith",
      line: "His musnad holds 5,374 hadith.",
      facts: ["Al-Bukhari and Muslim share 326", "Al-Bukhari alone has 93", "Muslim alone has 98"],
      source: siyar(2, 632, "Abu Hurairah", "His musnad: five thousand three hundred and seventy-four hadith. Al-Bukhari and Muslim agree on three hundred and twenty-six of them. Al-Bukhari alone has ninety-three, and Muslim alone ninety-eight.", "مسنده: خمسة آلاف وثلاث مائة وأربعة وسبعون حديثا"),
      difficulty: 4,
      questions: [
        { q: "How many hadith are in Abu Hurairah's musnad?", a: "5,374", wrong: ["374", "1,000", "12,000"], why: "His musnad: five thousand three hundred and seventy-four hadith." },
        { q: "How many of his hadith do al-Bukhari and Muslim both have?", a: "326", wrong: ["26", "93", "1,326"], source: siyar(2, 632, "Abu Hurairah", "His musnad: five thousand three hundred and seventy-four hadith. Al-Bukhari and Muslim agree on three hundred and twenty-six of them. Al-Bukhari alone has ninety-three, and Muslim alone ninety-eight.", "ثلاث مائة وستة وعشرون"), why: "They agree on three hundred and twenty-six." },
        { q: "How many of his hadith are in al-Bukhari alone?", a: "93", wrong: ["98", "326", "9"], source: siyar(2, 632, "Abu Hurairah", "His musnad: five thousand three hundred and seventy-four hadith. Al-Bukhari and Muslim agree on three hundred and twenty-six of them. Al-Bukhari alone has ninety-three, and Muslim alone ninety-eight.", "وانفرد البخاري: بثلاثة وتسعين حديثا"), why: "Al-Bukhari alone has ninety-three." },
        { q: "How many of his hadith are in Muslim alone?", a: "98", wrong: ["93", "326", "8"], source: siyar(2, 632, "Abu Hurairah", "His musnad: five thousand three hundred and seventy-four hadith. Al-Bukhari and Muslim agree on three hundred and twenty-six of them. Al-Bukhari alone has ninety-three, and Muslim alone ninety-eight.", "ومسلم: بثمانية وتسعين حديثا"), why: "Muslim alone has ninety-eight." },
        { q: "Muslim alone has fewer of his hadith than al-Bukhari alone.", tf: false, why: "Muslim alone has 98, al-Bukhari alone 93." }
      ]
    }
  ]
};

// Ja'far ibn Abi Talib, the Prophet's ﷺ cousin: the Muslims' leader in Abyssinia, the father of the poor, and a
// leader at Mu'tah.
const JAFAR: DeepUnit = {
  key: "jafar",
  topicId: "sahabah",
  branchId: "sahabi-jafar-ibn-abi-talib",
  branch: { title: "Ja'far ibn Abi Talib", description: "The Prophet's ﷺ cousin who led the Muslims in Abyssinia and fell at Mu'tah." },
  name: "Ja'far ibn Abi Talib",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "his-name",
      title: "Abu Abdullah of Banu Hashim",
      line: "Ja'far was the Prophet's ﷺ cousin and Ali's brother.",
      facts: ["His kunya was Abu Abdullah", "He was ten years older than Ali", "Adh-Dhahabi calls him a banner of those who strive"],
      source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "ابن عم رسول الله -صلى الله عليه وسلم-"),
      difficulty: 1,
      questions: [
        { q: "What was Ja'far ibn Abi Talib's kunya?", a: "Abu Abdullah", wrong: ["Abu Muhammad", "Abu Hafs", "Abu Sulayman"], source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "علم المجاهدين، أبو عبد الله"), why: "Adh-Dhahabi calls him Abu Abdullah." },
        { q: "How was Ja'far related to the Prophet ﷺ?", a: "His cousin", wrong: ["His uncle", "His brother-in-law only", "His foster brother"], why: "Ja'far's father Abu Talib was the Prophet's ﷺ uncle." },
        { q: "How much older than Ali was Ja'far?", a: "Ten years", wrong: ["One year", "Twenty years", "Forty years"], source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "وهو أسن من علي بعشر سنين"), why: "Adh-Dhahabi: he was ten years older than Ali." },
        { q: "Ja'far and Ali were brothers.", tf: true, why: "Adh-Dhahabi: Ja'far, the brother of Ali ibn Abi Talib." }
      ]
    },
    {
      slug: "his-mother",
      title: "Son of Fatimah bint Asad",
      line: "Ja'far's mother was Fatimah bint Asad of Banu Hashim.",
      facts: ["Ali and Aqil had the same mother", "She was from Banu Hashim too", "So Ja'far was Hashimi on both sides"],
      source: siyar(1, 216, "Ja'far ibn Abi Talib", "Ja'far said yes, and recited the opening of Surah Kaf Ha Ya Ayn Sad. The Negus wept until his beard was wet, and his bishops wept until their scrolls were wet. He said: this speech comes from the same lamp Musa brought; go in safety, by Allah I will not hand them over to you. Ali, Ja'far and Aqil were sons of Fatimah bint Asad. Al-Waqidi: Ja'far went to Abyssinia with his wife Asma bint Umays, and there she bore Abdullah, Awn and Muhammad. Ibn Ishaq: Ja'far became Muslim after thirty-one people.", "أمهم: فاطمة بنت أسد بن هاشم بن عبد مناف"),
      difficulty: 1,
      questions: [
        { q: "Who was Ja'far's mother?", a: "Fatimah bint Asad", wrong: ["Aminah bint Wahb", "Safiyyah bint Abd al-Muttalib", "Halimah as-Sa'diyyah"], why: "Shabab: their mother was Fatimah bint Asad." },
        { q: "Which brothers shared Ja'far's mother, says Shabab?", a: "Ali and Aqil", wrong: ["Hamzah and Abbas", "Zayd and Usamah", "Abu Lahab and Abu Jahl"], why: "Ali, Ja'far and Aqil: their mother was Fatimah bint Asad." },
        { q: "Fatimah bint Asad was from Banu Hashim.", tf: true, why: "She was Fatimah bint Asad ibn Hashim ibn Abd Manaf." }
      ]
    },
    {
      slug: "an-early-muslim",
      title: "Muslim after thirty-one people",
      line: "Ibn Ishaq says Ja'far became Muslim after thirty-one people.",
      facts: ["He was one of the first Muslims in Makkah", "He believed while Islam was still secret", "Later he made both hijrahs"],
      source: siyar(1, 216, "Ja'far ibn Abi Talib", "Ja'far said yes, and recited the opening of Surah Kaf Ha Ya Ayn Sad. The Negus wept until his beard was wet, and his bishops wept until their scrolls were wet. He said: this speech comes from the same lamp Musa brought; go in safety, by Allah I will not hand them over to you. Ali, Ja'far and Aqil were sons of Fatimah bint Asad. Al-Waqidi: Ja'far went to Abyssinia with his wife Asma bint Umays, and there she bore Abdullah, Awn and Muhammad. Ibn Ishaq: Ja'far became Muslim after thirty-one people.", "أسلم جعفر بعد أحد وثلاثين نفسا"),
      difficulty: 2,
      questions: [
        { q: "After how many people did Ja'far become Muslim, says Ibn Ishaq?", a: "Thirty-one", wrong: ["Three", "Three hundred", "One thousand"], why: "Ibn Ishaq: Ja'far became Muslim after thirty-one people." },
        { q: "Ja'far became Muslim only after the Conquest of Makkah.", tf: false, why: "He was among the first Muslims; he was in Abyssinia long before the Conquest." },
        { q: "How many hijrahs did Ja'far make?", a: "Two", wrong: ["One", "None", "Five"], source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "هاجر الهجرتين، وهاجر من الحبشة إلى المدينة"), why: "Adh-Dhahabi: he made both hijrahs, to Abyssinia and from it to Madinah." }
      ]
    },
    {
      slug: "a-king-who-wrongs-no-one",
      title: "A king who wrongs no one",
      line: "He ﷺ said: in Abyssinia is a king who wrongs no one.",
      facts: ["Makkah had become hard for the Muslims", "He ﷺ told them to go there until Allah gave relief", "Umm Salamah: we found the best home and best neighbor"],
      source: siyar(1, 208, "Ja'far ibn Abi Talib", "Umm Salamah said: when Makkah became hard for us and the Companions were harmed, the Messenger of Allah ﷺ said: in the land of Abyssinia there is a king under whom no one is wronged, so go to his land until Allah gives you relief and a way out. So we went in groups and stayed in the best home with the best neighbor, safe in our religion. Abu Qatadah said: the Messenger of Allah ﷺ sent the army of the leaders and said: Zayd leads you; if he falls, then Ja'far; if Ja'far falls, then Ibn Rawahah.", "إن بأرض الحبشة ملكا لا يظلم أحد عنده"),
      difficulty: 2,
      questions: [
        { q: "Why did the Prophet ﷺ send the Muslims to Abyssinia?", a: "Its king wronged no one", wrong: ["It was close to Makkah", "Its people were Muslim", "It had much gold"], why: "In the land of Abyssinia is a king under whom no one is wronged." },
        { q: "How long were they to stay, in the Prophet's ﷺ words?", a: "Until Allah gives relief and a way out", wrong: ["Forty days", "One year", "Until the king dies"], source: siyar(1, 208, "Ja'far ibn Abi Talib", "Umm Salamah said: when Makkah became hard for us and the Companions were harmed, the Messenger of Allah ﷺ said: in the land of Abyssinia there is a king under whom no one is wronged, so go to his land until Allah gives you relief and a way out. So we went in groups and stayed in the best home with the best neighbor, safe in our religion. Abu Qatadah said: the Messenger of Allah ﷺ sent the army of the leaders and said: Zayd leads you; if he falls, then Ja'far; if Ja'far falls, then Ibn Rawahah.", "حتى يجعل الله لكم فرجا ومخرجا"), why: "Go to his land until Allah gives you relief and a way out." },
        { q: "How did Umm Salamah describe their stay in Abyssinia?", a: "The best home with the best neighbor", wrong: ["A hard and hungry life", "A prison", "A short visit"], source: siyar(1, 208, "Ja'far ibn Abi Talib", "Umm Salamah said: when Makkah became hard for us and the Companions were harmed, the Messenger of Allah ﷺ said: in the land of Abyssinia there is a king under whom no one is wronged, so go to his land until Allah gives you relief and a way out. So we went in groups and stayed in the best home with the best neighbor, safe in our religion. Abu Qatadah said: the Messenger of Allah ﷺ sent the army of the leaders and said: Zayd leads you; if he falls, then Ja'far; if Ja'far falls, then Ibn Rawahah.", "فنزلنا بخير دار إلى خير جار أمنا على ديننا"), why: "We stayed in the best home with the best neighbor, safe in our religion." },
        { q: "The Muslims went to Abyssinia because Makkah became hard for them.", tf: true, why: "Umm Salamah: when Makkah became hard for us and the Companions were harmed." }
      ]
    },
    {
      slug: "eighty-men",
      title: "About eighty men",
      line: "Ibn Mas'ud said: about eighty of us were sent to the Negus.",
      facts: ["Ja'far and Ibn Mas'ud were among them", "So was Uthman ibn Maz'un", "Quraysh sent two men with a gift after them"],
      source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "إلى النجاشي ثمانين رجلا"),
      difficulty: 2,
      questions: [
        { q: "About how many men went to the Negus, says Ibn Mas'ud?", a: "Eighty", wrong: ["Eight", "Eight hundred", "Three"], why: "Ibn Mas'ud: he ﷺ sent us to the Negus, eighty men." },
        { q: "Who sent the Muslims to the Negus?", a: "The Messenger of Allah ﷺ", wrong: ["Abu Talib", "Quraysh", "The Negus himself"], why: "Ibn Mas'ud: the Messenger of Allah ﷺ sent us to the Negus." },
        { q: "Whom did Quraysh send after them, in Ibn Mas'ud's report?", a: "Amr ibn al-As and Umarah ibn al-Walid", wrong: ["Abu Jahl and Abu Lahab", "Abu Sufyan and Hind", "Khalid and Ikrimah"], source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "وبعثت قريش عمرو بن العاص، وعمارة بن الوليد بهدية"), why: "Quraysh sent the two with a gift." },
        { q: "Ibn Mas'ud was among the Muslims sent to the Negus.", tf: true, why: "He said: me, Ja'far and others." }
      ]
    },
    {
      slug: "send-them-back",
      title: "Send them back!",
      line: "Quraysh asked the Negus to send the Muslims back to Makkah.",
      facts: ["They brought gifts for him and his generals", "The generals said: they speak the truth", "The Negus said: not before I speak with them"],
      source: siyar(1, 215, "Ja'far ibn Abi Talib", "Umm Salamah tells of their hijrah to the Negus: Quraysh sent Amr ibn al-As and Abdullah ibn Abi Rabi'ah with gifts for him and his generals, asking him to send the young men back. The Negus grew angry: no, by Allah, I will not send them back until I speak with them; a people who sought refuge in my land and chose to live near me. The one who spoke to him was Ja'far ibn Abi Talib. He said: O king, we were a people of shirk; we worshipped idols, ate dead meat and treated neighbors badly. Then Allah sent us a Prophet from among ourselves whose loyalty, truthfulness and trust we knew. He called us to worship Allah alone, keep the ties of kinship, be good to neighbors, pray and fast. The king asked: do you have anything of what he brought?", "لا أردهم إليهم حتى أكلمهم"),
      difficulty: 2,
      questions: [
        { q: "In Umm Salamah's report, whom did Quraysh send to the Negus?", a: "Amr ibn al-As and Abdullah ibn Abi Rabi'ah", wrong: ["Abu Jahl and Utbah", "Abu Sufyan and Suhayl", "Umayyah and Ubayy"], source: siyar(1, 215, "Ja'far ibn Abi Talib", "Umm Salamah tells of their hijrah to the Negus: Quraysh sent Amr ibn al-As and Abdullah ibn Abi Rabi'ah with gifts for him and his generals, asking him to send the young men back. The Negus grew angry: no, by Allah, I will not send them back until I speak with them; a people who sought refuge in my land and chose to live near me. The one who spoke to him was Ja'far ibn Abi Talib. He said: O king, we were a people of shirk; we worshipped idols, ate dead meat and treated neighbors badly. Then Allah sent us a Prophet from among ourselves whose loyalty, truthfulness and trust we knew. He called us to worship Allah alone, keep the ties of kinship, be good to neighbors, pray and fast. The king asked: do you have anything of what he brought?", "فبعثوا عمرو بن العاص، وعبد الله بن أبي ربيعة"), why: "Umm Salamah: they sent Amr ibn al-As and Abdullah ibn Abi Rabi'ah." },
        { q: "What did the envoys bring for the Negus and his generals?", a: "Gifts", wrong: ["An army", "A letter from Rome", "Nothing at all"], source: siyar(1, 215, "Ja'far ibn Abi Talib", "Umm Salamah tells of their hijrah to the Negus: Quraysh sent Amr ibn al-As and Abdullah ibn Abi Rabi'ah with gifts for him and his generals, asking him to send the young men back. The Negus grew angry: no, by Allah, I will not send them back until I speak with them; a people who sought refuge in my land and chose to live near me. The one who spoke to him was Ja'far ibn Abi Talib. He said: O king, we were a people of shirk; we worshipped idols, ate dead meat and treated neighbors badly. Then Allah sent us a Prophet from among ourselves whose loyalty, truthfulness and trust we knew. He called us to worship Allah alone, keep the ties of kinship, be good to neighbors, pray and fast. The king asked: do you have anything of what he brought?", "فجمعوا هدايا له، ولبطارقته"), why: "They gathered gifts for him and his generals." },
        { q: "What did the Negus say before deciding?", a: "Not until I speak with them", wrong: ["Take them at once", "I do not care", "Pay me more"], why: "No, by Allah, I will not send them back until I speak with them." },
        { q: "The Negus was pleased with the envoys' request.", tf: false, why: "He grew angry and refused to hand them over unheard." }
      ]
    },
    {
      slug: "i-will-speak-for-you",
      title: "\"I will speak for you\"",
      line: "Ja'far told the Muslims: I will speak for you before the king.",
      facts: ["He came in and gave greetings of peace", "He would not prostrate to the king", "He said: we prostrate to none but Allah"],
      source: siyar(1, 207, "Ja'far ibn Abi Talib", "The two envoys told the Negus: some of our people have settled in your land and left our religion. He sent for them, and Ja'far said: I will speak for you. He came in and greeted, and they said: why do you not prostrate to the king? He said: we prostrate to none but Allah; Allah sent us a Messenger who told us to prostrate only to Allah, and told us to pray and give zakat. Asked about the son of Maryam and his mother, Ja'far said: we say as Allah says, the spirit of Allah and His word, which He cast to the virgin whom no man had touched. The Negus said: I bear witness that he is the Messenger of Allah, the one Isa foretold in the Injil. He told them: stay wherever you wish, and he sent back the gift of the other two.", "فقال جعفر: أنا خطيبكم"),
      difficulty: 2,
      questions: [
        { q: "Who spoke for the Muslims before the Negus?", a: "Ja'far", wrong: ["Uthman ibn Maz'un", "Ibn Mas'ud", "Abu Musa"], why: "Ja'far said: I am your speaker." },
        { q: "Why did Ja'far not prostrate to the king?", a: "We prostrate to none but Allah", wrong: ["He was too tired", "He did not see him", "The king forbade it"], source: siyar(1, 207, "Ja'far ibn Abi Talib", "The two envoys told the Negus: some of our people have settled in your land and left our religion. He sent for them, and Ja'far said: I will speak for you. He came in and greeted, and they said: why do you not prostrate to the king? He said: we prostrate to none but Allah; Allah sent us a Messenger who told us to prostrate only to Allah, and told us to pray and give zakat. Asked about the son of Maryam and his mother, Ja'far said: we say as Allah says, the spirit of Allah and His word, which He cast to the virgin whom no man had touched. The Negus said: I bear witness that he is the Messenger of Allah, the one Isa foretold in the Injil. He told them: stay wherever you wish, and he sent back the gift of the other two.", "إنا لا نسجد إلا لله"), why: "He said: we prostrate to none but Allah." },
        { q: "What else did Ja'far say their Messenger ﷺ told them?", a: "To pray and give zakat", wrong: ["To fight the king", "To leave Abyssinia", "To bring gifts"], source: siyar(1, 207, "Ja'far ibn Abi Talib", "The two envoys told the Negus: some of our people have settled in your land and left our religion. He sent for them, and Ja'far said: I will speak for you. He came in and greeted, and they said: why do you not prostrate to the king? He said: we prostrate to none but Allah; Allah sent us a Messenger who told us to prostrate only to Allah, and told us to pray and give zakat. Asked about the son of Maryam and his mother, Ja'far said: we say as Allah says, the spirit of Allah and His word, which He cast to the virgin whom no man had touched. The Negus said: I bear witness that he is the Messenger of Allah, the one Isa foretold in the Injil. He told them: stay wherever you wish, and he sent back the gift of the other two.", "وأمرنا بالصلاة، والزكاة"), why: "And he told us to pray and give zakat." },
        { q: "Ja'far greeted the king when he came in.", tf: true, why: "Ibn Mas'ud: he came in and gave the greeting." }
      ]
    },
    {
      slug: "what-we-were",
      title: "\"We were a people of shirk\"",
      line: "Before the Negus, Ja'far set out how Islam changed his people.",
      facts: ["We worshipped idols and ate dead meat", "Allah sent a Prophet whose truthfulness we knew", "He called us to worship Allah alone"],
      source: siyar(1, 215, "Ja'far ibn Abi Talib", "Umm Salamah tells of their hijrah to the Negus: Quraysh sent Amr ibn al-As and Abdullah ibn Abi Rabi'ah with gifts for him and his generals, asking him to send the young men back. The Negus grew angry: no, by Allah, I will not send them back until I speak with them; a people who sought refuge in my land and chose to live near me. The one who spoke to him was Ja'far ibn Abi Talib. He said: O king, we were a people of shirk; we worshipped idols, ate dead meat and treated neighbors badly. Then Allah sent us a Prophet from among ourselves whose loyalty, truthfulness and trust we knew. He called us to worship Allah alone, keep the ties of kinship, be good to neighbors, pray and fast. The king asked: do you have anything of what he brought?", "أيها الملك! كنا قوما على الشرك، نعبد الأوثان"),
      difficulty: 3,
      questions: [
        { q: "What did Ja'far say his people once worshipped?", a: "Idols", wrong: ["The sun", "Fire", "Kings"], why: "We were a people of shirk; we worshipped idols." },
        { q: "What did Ja'far say they knew about their Prophet ﷺ?", a: "His loyalty, truthfulness and trust", wrong: ["Only his wealth", "Only his strength", "Nothing before"], source: siyar(1, 215, "Ja'far ibn Abi Talib", "Umm Salamah tells of their hijrah to the Negus: Quraysh sent Amr ibn al-As and Abdullah ibn Abi Rabi'ah with gifts for him and his generals, asking him to send the young men back. The Negus grew angry: no, by Allah, I will not send them back until I speak with them; a people who sought refuge in my land and chose to live near me. The one who spoke to him was Ja'far ibn Abi Talib. He said: O king, we were a people of shirk; we worshipped idols, ate dead meat and treated neighbors badly. Then Allah sent us a Prophet from among ourselves whose loyalty, truthfulness and trust we knew. He called us to worship Allah alone, keep the ties of kinship, be good to neighbors, pray and fast. The king asked: do you have anything of what he brought?", "نعرف وفاءه وصدقه وأمانته"), why: "A Prophet from among us whose loyalty, truthfulness and trust we knew." },
        { q: "What did the Prophet ﷺ call them to, said Ja'far?", a: "Worship Allah alone, keep family ties", wrong: ["Gather wealth", "Fight their neighbors", "Obey the idols"], source: siyar(1, 215, "Ja'far ibn Abi Talib", "Umm Salamah tells of their hijrah to the Negus: Quraysh sent Amr ibn al-As and Abdullah ibn Abi Rabi'ah with gifts for him and his generals, asking him to send the young men back. The Negus grew angry: no, by Allah, I will not send them back until I speak with them; a people who sought refuge in my land and chose to live near me. The one who spoke to him was Ja'far ibn Abi Talib. He said: O king, we were a people of shirk; we worshipped idols, ate dead meat and treated neighbors badly. Then Allah sent us a Prophet from among ourselves whose loyalty, truthfulness and trust we knew. He called us to worship Allah alone, keep the ties of kinship, be good to neighbors, pray and fast. The king asked: do you have anything of what he brought?", "فدعانا إلى أن نعبد الله وحده، ونصل الرحم"), why: "Worship Allah alone, keep ties of kinship, be good to neighbors, pray and fast." },
        { q: "Ja'far said they used to treat neighbors badly before Islam.", tf: true, why: "We treated neighbors badly; Islam taught us to be good to them." }
      ]
    },
    {
      slug: "kaf-ha-ya-ayn-sad",
      title: "Kaf Ha Ya Ayn Sad",
      line: "Ja'far recited the start of Surah Maryam, and the Negus wept.",
      facts: ["The king asked: have you anything he brought?", "The Negus wept until his beard was wet", "His bishops wept too"],
      source: siyar(1, 216, "Ja'far ibn Abi Talib", "Ja'far said yes, and recited the opening of Surah Kaf Ha Ya Ayn Sad. The Negus wept until his beard was wet, and his bishops wept until their scrolls were wet. He said: this speech comes from the same lamp Musa brought; go in safety, by Allah I will not hand them over to you. Ali, Ja'far and Aqil were sons of Fatimah bint Asad. Al-Waqidi: Ja'far went to Abyssinia with his wife Asma bint Umays, and there she bore Abdullah, Awn and Muhammad. Ibn Ishaq: Ja'far became Muslim after thirty-one people.", "فقرأ عليهم صدرا من سورة"),
      difficulty: 3,
      questions: [
        { q: "Which surah did Ja'far recite to the Negus?", a: "Maryam, Kaf Ha Ya Ayn Sad", wrong: ["Al-Fatihah", "Al-Baqarah", "Yasin"], why: "He recited the opening of Kaf Ha Ya Ayn Sad, Surah Maryam." },
        { q: "How much did the Negus weep?", a: "Until his beard was wet", wrong: ["He did not weep", "One tear", "He laughed"], source: siyar(1, 216, "Ja'far ibn Abi Talib", "Ja'far said yes, and recited the opening of Surah Kaf Ha Ya Ayn Sad. The Negus wept until his beard was wet, and his bishops wept until their scrolls were wet. He said: this speech comes from the same lamp Musa brought; go in safety, by Allah I will not hand them over to you. Ali, Ja'far and Aqil were sons of Fatimah bint Asad. Al-Waqidi: Ja'far went to Abyssinia with his wife Asma bint Umays, and there she bore Abdullah, Awn and Muhammad. Ibn Ishaq: Ja'far became Muslim after thirty-one people.", "فبكى - والله - النجاشي، حتى أخضل لحيته"), why: "The Negus wept until his beard was wet." },
        { q: "What did the Negus say of the words Ja'far recited?", a: "From the same lamp Musa brought", wrong: ["Old stories", "Poetry", "Magic"], source: siyar(1, 216, "Ja'far ibn Abi Talib", "Ja'far said yes, and recited the opening of Surah Kaf Ha Ya Ayn Sad. The Negus wept until his beard was wet, and his bishops wept until their scrolls were wet. He said: this speech comes from the same lamp Musa brought; go in safety, by Allah I will not hand them over to you. Ali, Ja'far and Aqil were sons of Fatimah bint Asad. Al-Waqidi: Ja'far went to Abyssinia with his wife Asma bint Umays, and there she bore Abdullah, Awn and Muhammad. Ibn Ishaq: Ja'far became Muslim after thirty-one people.", "ليخرج من المشكاة التي جاء بها موسى"), why: "This speech comes from the same lamp Musa brought." },
        { q: "The bishops wept until their scrolls were wet.", tf: true, why: "His bishops wept until their scrolls were wet." }
      ]
    },
    {
      slug: "the-word-of-allah",
      title: "The word of Allah",
      line: "Ja'far said of Isa: we say what Allah says.",
      facts: ["Amr said: they differ from you on Isa", "Ja'far: the word Allah cast to the virgin Maryam", "The Negus let the Muslims stay where they wished"],
      source: siyar(1, 207, "Ja'far ibn Abi Talib", "The two envoys told the Negus: some of our people have settled in your land and left our religion. He sent for them, and Ja'far said: I will speak for you. He came in and greeted, and they said: why do you not prostrate to the king? He said: we prostrate to none but Allah; Allah sent us a Messenger who told us to prostrate only to Allah, and told us to pray and give zakat. Asked about the son of Maryam and his mother, Ja'far said: we say as Allah says, the spirit of Allah and His word, which He cast to the virgin whom no man had touched. The Negus said: I bear witness that he is the Messenger of Allah, the one Isa foretold in the Injil. He told them: stay wherever you wish, and he sent back the gift of the other two.", "نقول كما قال الله: روح الله، وكلمته"),
      difficulty: 3,
      questions: [
        { q: "What did Ja'far say about Isa son of Maryam?", a: "We say as Allah says", wrong: ["We do not know him", "He was a king", "We do not speak of him"], why: "We say as Allah says: the spirit of Allah and His word." },
        { q: "Who tried to turn the king against the Muslims over Isa?", a: "Amr ibn al-As", wrong: ["Ja'far", "The bishops", "Ibn Mas'ud"], source: siyar(1, 207, "Ja'far ibn Abi Talib", "The two envoys told the Negus: some of our people have settled in your land and left our religion. He sent for them, and Ja'far said: I will speak for you. He came in and greeted, and they said: why do you not prostrate to the king? He said: we prostrate to none but Allah; Allah sent us a Messenger who told us to prostrate only to Allah, and told us to pray and give zakat. Asked about the son of Maryam and his mother, Ja'far said: we say as Allah says, the spirit of Allah and His word, which He cast to the virgin whom no man had touched. The Negus said: I bear witness that he is the Messenger of Allah, the one Isa foretold in the Injil. He told them: stay wherever you wish, and he sent back the gift of the other two.", "فقال عمرو: إنهم يخالفونك"), why: "Amr said: they differ from you about the son of Maryam and his mother." },
        { q: "What did the Negus tell the Muslims after hearing Ja'far?", a: "Stay wherever you wish", wrong: ["Leave my land", "Go back to Makkah", "Stay in prison"], source: siyar(1, 207, "Ja'far ibn Abi Talib", "The two envoys told the Negus: some of our people have settled in your land and left our religion. He sent for them, and Ja'far said: I will speak for you. He came in and greeted, and they said: why do you not prostrate to the king? He said: we prostrate to none but Allah; Allah sent us a Messenger who told us to prostrate only to Allah, and told us to pray and give zakat. Asked about the son of Maryam and his mother, Ja'far said: we say as Allah says, the spirit of Allah and His word, which He cast to the virgin whom no man had touched. The Negus said: I bear witness that he is the Messenger of Allah, the one Isa foretold in the Injil. He told them: stay wherever you wish, and he sent back the gift of the other two.", "وقال: انزلوا حيث شئتم"), why: "He said: settle wherever you wish." },
        { q: "The Negus kept the gift of the two envoys.", tf: false, why: "He ordered their gift sent back to them." }
      ]
    },
    {
      slug: "sons-in-abyssinia",
      title: "Three sons born in Abyssinia",
      line: "Ja'far went with his wife Asma bint Umays; three sons were born.",
      facts: ["Their names: Abdullah, Awn and Muhammad", "All three were born in Abyssinia", "Asma made the hijrah with Ja'far"],
      source: siyar(1, 216, "Ja'far ibn Abi Talib", "Ja'far said yes, and recited the opening of Surah Kaf Ha Ya Ayn Sad. The Negus wept until his beard was wet, and his bishops wept until their scrolls were wet. He said: this speech comes from the same lamp Musa brought; go in safety, by Allah I will not hand them over to you. Ali, Ja'far and Aqil were sons of Fatimah bint Asad. Al-Waqidi: Ja'far went to Abyssinia with his wife Asma bint Umays, and there she bore Abdullah, Awn and Muhammad. Ibn Ishaq: Ja'far became Muslim after thirty-one people.", "هاجر جعفر إلى الحبشة بزوجته أسماء بنت عميس"),
      difficulty: 2,
      questions: [
        { q: "Who was Ja'far's wife in Abyssinia?", a: "Asma bint Umays", wrong: ["Umm Salamah", "Ruqayyah", "Sawdah"], why: "Al-Waqidi: Ja'far went to Abyssinia with his wife Asma bint Umays." },
        { q: "Which sons of Ja'far were born in Abyssinia?", a: "Abdullah, Awn and Muhammad", wrong: ["Hasan and Husayn", "Zayd and Usamah", "Ali and Aqil"], source: siyar(1, 216, "Ja'far ibn Abi Talib", "Ja'far said yes, and recited the opening of Surah Kaf Ha Ya Ayn Sad. The Negus wept until his beard was wet, and his bishops wept until their scrolls were wet. He said: this speech comes from the same lamp Musa brought; go in safety, by Allah I will not hand them over to you. Ali, Ja'far and Aqil were sons of Fatimah bint Asad. Al-Waqidi: Ja'far went to Abyssinia with his wife Asma bint Umays, and there she bore Abdullah, Awn and Muhammad. Ibn Ishaq: Ja'far became Muslim after thirty-one people.", "فولدت هناك: عبد الله، وعونا، ومحمدا"), why: "There she bore Abdullah, Awn and Muhammad." },
        { q: "Ja'far's sons were born in Makkah.", tf: false, why: "They were born in Abyssinia." }
      ]
    },
    {
      slug: "abyssinia",
      title: "Far away in Abyssinia",
      line: "Ja'far led the Muslims who lived with the Negus in Abyssinia.",
      facts: ["The Prophet ﷺ had told them to stay there.", "Abu Musa's people came by ship from Yemen and found him.", "Ja'far told them: stay with us."],
      source: hadith("bukhari", "3136", "Abu Musa al-Ash'ari", "Sahih", "Abu Musa said: our ship took us to the Negus in Abyssinia, and there we found Ja'far and his companions. Ja'far said: the Messenger of Allah ﷺ sent us here and told us to stay, so stay with us.", "has sent us here and ordered us to stay here"),
      difficulty: 2,
      questions: [
        { q: "Where did Ja'far live for years?", a: "Abyssinia", wrong: ["Persia", "Rome", "Yemen"], why: "With the Negus, the just king." },
        { q: "Who told Ja'far to stay in Abyssinia?", a: "The Prophet ﷺ", wrong: ["The Negus", "Abu Sufyan", "His father"], why: "He said: the Messenger of Allah ﷺ sent us here." },
        { q: "How did Abu Musa's people reach Abyssinia?", a: "By ship", wrong: ["On horses", "On foot", "By camel caravan"], why: "Their ship took them to the Negus." }
      ]
    },
    {
      slug: "khaybar",
      title: "Home at Khaybar",
      line: "Ja'far came back just as Khaybar was won, and got a share.",
      facts: ["The people of the ship came with him.", "They had not fought at Khaybar.", "The Prophet ﷺ still gave them a share."],
      source: hadith("bukhari", "3136", "Abu Musa al-Ash'ari", "Sahih", "We stayed until we all left and met the Prophet ﷺ when he had conquered Khaybar. He gave shares only to those who fought, except the people of our ship, with Ja'far and his companions.", "except the people of our ship"),
      difficulty: 3,
      questions: [
        { q: "When did Ja'far return to the Prophet ﷺ?", a: "When Khaybar was conquered", wrong: ["Before Badr", "At the Hijrah", "After the Prophet ﷺ died"], why: "They met him at the conquest of Khaybar." },
        { q: "Ja'far's group got a share of Khaybar though they did not fight.", tf: true, why: "The people of the ship were the only exception." },
        { q: "Who came back with Ja'far?", a: "The people of the ship", wrong: ["The army of Rome", "The Quraysh", "The people of Taif"], why: "Abu Musa and his people came with him." }
      ]
    },
    {
      slug: "two-hijrahs",
      title: "You have two hijrahs",
      line: "He ﷺ told the people of the boat: you have two hijrahs.",
      facts: ["Umar told Asma: we made hijrah before you", "Asma told the Prophet ﷺ what he said", "Abu Musa's people asked her to repeat it again and again"],
      source: hadith("bukhari", "4231", "Abu Musa al-Ash'ari", "Sahih", "When Asma told the Prophet ﷺ what Umar had said, he said: he has no more right to me than you; he and his companions have one hijrah, and you, the people of the boat, have two hijrahs.", "you, the people of the boat, have"),
      difficulty: 3,
      questions: [
        { q: "How many hijrahs did the Prophet ﷺ give the people of the boat?", a: "Two", wrong: ["One", "None", "Three"], why: "You, the people of the boat, have two hijrahs." },
        { q: "Who told Asma bint Umays: we made hijrah before you?", a: "Umar", wrong: ["Abu Bakr", "Ali", "Abu Hurairah"], source: hadith("bukhari", "4230", "Abu Musa al-Ash'ari", "Sahih", "Umar came to Hafsah while Asma bint Umays was with her and said: we made hijrah before you, so we have more right to the Messenger of Allah ﷺ than you.", "so we have got more right than you over Allah"), why: "Umar said it in Hafsah's house." },
        { q: "Where were the people of the boat while the others were with the Prophet ﷺ?", a: "Far away in Abyssinia", wrong: ["In Madinah", "In Yemen", "In Sham"], source: hadith("bukhari", "4230", "Abu Musa al-Ash'ari", "Sahih", "Asma said: you were with the Messenger of Allah ﷺ, who fed your hungry and taught your ignorant, while we were in the far-off hated land of Abyssinia, all for the sake of the Messenger of Allah ﷺ.", "we were in the far-off hated land of Ethiopia"), why: "Asma: we were in the far land of Abyssinia, for the sake of the Messenger of Allah ﷺ." },
        { q: "The people of the boat were overjoyed by what the Prophet ﷺ said.", tf: true, why: "Nothing in the world made them happier, said Asma." }
      ]
    },
    {
      slug: "a-few-months-in-madinah",
      title: "A few months in Madinah",
      line: "After Khaybar, Ja'far stayed in Madinah only a few months.",
      facts: ["He reached the Muslims at Khaybar after it was taken", "Then he was sent with the army to Mu'tah", "Mu'tah was near al-Karak"],
      source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "فأقام بالمدينة أشهرا"),
      difficulty: 3,
      questions: [
        { q: "How long did Ja'far stay in Madinah after Khaybar?", a: "Some months", wrong: ["Ten years", "One day", "Twenty years"], why: "Adh-Dhahabi: he stayed in Madinah some months." },
        { q: "Near which place was Mu'tah, says adh-Dhahabi?", a: "Al-Karak", wrong: ["Ta'if", "Badr", "Khaybar"], source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "على جيش غزوة مؤتة بناحية الكرك"), why: "The army of Mu'tah, in the area of al-Karak." },
        { q: "How did the Prophet ﷺ feel when Ja'far came back?", a: "Very glad", wrong: ["Angry", "He did not notice", "Worried"], source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "وقد سر رسول الله -صلى الله عليه وسلم- كثيرا بقدومه"), why: "The Prophet ﷺ was very glad at his coming." }
      ]
    },
    {
      slug: "like-me",
      title: "\"You look like me\"",
      line: "The Prophet ﷺ told Ja'far: you resemble me in looks and manners.",
      facts: ["Ali, Ja'far and Zayd each wanted to care for Hamzah's daughter.", "She went to her aunt, Ja'far's wife.", "The Prophet ﷺ said: the aunt is like the mother."],
      source: hadith("bukhari", "4251", "Al-Bara ibn Azib", "Sahih", "The Prophet ﷺ gave Hamzah's daughter to her aunt, saying: the aunt is like the mother. He said to Ali: you are from me and I am from you; to Ja'far: you resemble me in appearance and character; and to Zayd: you are our brother.", "You resemble me in appearance and character"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ tell Ja'far?", a: "You resemble me in looks and manners", wrong: ["You are the bravest", "You are the richest", "You are the oldest"], why: "In appearance and character." },
        { q: "Who got to care for Hamzah's daughter?", a: "Her aunt, Ja'far's wife", wrong: ["Ali", "Zayd", "Abu Bakr"], why: "The aunt is like the mother." },
        { q: "The Prophet ﷺ spoke kindly to all three cousins.", tf: true, why: "Each one heard a sweet word from him." }
      ]
    },
    {
      slug: "the-aunt-is-like-the-mother",
      title: "Three cousins and one girl",
      line: "Ja'far said: she is my cousin, and her aunt is my wife.",
      facts: ["Zayd had brought Hamzah's daughter from Makkah", "Ali and Zayd wanted her too", "The Prophet ﷺ decided for Ja'far"],
      source: hadith("abudawud", "2278", "Ali ibn Abi Talib", "Sahih", "Ali said: Zayd brought Hamzah's daughter from Makkah. Ja'far said: I have more right to her; she is my uncle's daughter and her aunt is my wife. The Prophet ﷺ said: I decide for Ja'far; she will live with her aunt, and the aunt is like the mother.", "She will live with her maternal aunt. The maternal aunt is like mother"),
      difficulty: 3,
      questions: [
        { q: "Why did Ja'far say he had more right to Hamzah's daughter?", a: "Her aunt was his wife", wrong: ["He was the oldest", "He was the richest", "He found her first"], why: "She is my uncle's daughter and her maternal aunt is my wife." },
        { q: "Who brought Hamzah's daughter out of Makkah, in Ali's report?", a: "Zayd ibn Harithah", wrong: ["Ja'far", "Abu Bakr", "Khalid"], why: "Ali: Zayd ibn Harithah went out to Makkah and brought her." },
        { q: "For whom did the Prophet ﷺ decide about the girl?", a: "Ja'far", wrong: ["Ali", "Zayd", "Abbas"], why: "As for the girl, I decide in favour of Ja'far." },
        { q: "Ali's report says the girl would live with her maternal aunt.", tf: true, why: "She will live with her maternal aunt; the aunt is like the mother." }
      ]
    },
    {
      slug: "the-poor",
      title: "Best to the poor",
      line: "Ja'far was the most generous of all people to the poor.",
      facts: ["He took the poor to his home.", "He gave them whatever he had.", "Once he even split a butter skin so they could lick it."],
      source: hadith("bukhari", "3708", "Abu Hurairah", "Sahih", "Abu Hurairah said: the most generous of people to the poor was Ja'far ibn Abi Talib. He took us to his home and fed us what he had, even an empty butter skin, which we split open and licked.", "the most generous of all the people to the poor"),
      difficulty: 3,
      questions: [
        { q: "Who was the most generous to the poor, said Abu Hurairah?", a: "Ja'far", wrong: ["Abu Sufyan", "Abu Jahl", "No one"], why: "He took the poor to his home." },
        { q: "What did Ja'far split open for the poor?", a: "An empty butter skin", wrong: ["A watermelon", "A bag of gold", "A loaf of bread"], why: "So they could lick what was left inside." },
        { q: "Ja'far gave even when he had very little.", tf: true, why: "He offered whatever was in his home." }
      ]
    },
    {
      slug: "he-fed-abu-hurairah",
      title: "He fed Abu Hurairah",
      line: "Ja'far took hungry Abu Hurairah home and fed him what he had.",
      facts: ["Abu Hurairah tied stones on his belly from hunger", "Ja'far was very kind to the poor", "If nothing was left, he gave them the empty skin"],
      source: hadith("bukhari", "5432", "Abu Hurairah", "Sahih", "Abu Hurairah said: I used to tie stones on my belly from hunger. Ja'far ibn Abi Talib was very kind to the poor; he took us and fed us whatever was in his house.", "was very kind to the poor, and he used to take us and feed us"),
      difficulty: 3,
      questions: [
        { q: "What did Abu Hurairah tie on his belly from hunger?", a: "Stones", wrong: ["A belt of gold", "Leaves", "A rope of dates"], why: "I used to bind stones over my belly." },
        { q: "What did Ja'far feed the poor he took home?", a: "Whatever was in his house", wrong: ["Only meat", "Nothing", "Food he bought from Rome"], why: "He fed us with whatever was available in his house." },
        { q: "Ja'far was very kind to the poor, says Abu Hurairah.", tf: true, why: "Ja'far ibn Abi Talib was very kind to the poor." }
      ]
    },
    {
      slug: "the-army-of-the-leaders",
      title: "The army of the leaders",
      line: "He ﷺ said: Zayd leads; if he falls, Ja'far, then Ibn Rawahah.",
      facts: ["This army was called the army of the leaders", "Ja'far was named second", "He ﷺ said: you do not know which is better"],
      source: siyar(1, 208, "Ja'far ibn Abi Talib", "Umm Salamah said: when Makkah became hard for us and the Companions were harmed, the Messenger of Allah ﷺ said: in the land of Abyssinia there is a king under whom no one is wronged, so go to his land until Allah gives you relief and a way out. So we went in groups and stayed in the best home with the best neighbor, safe in our religion. Abu Qatadah said: the Messenger of Allah ﷺ sent the army of the leaders and said: Zayd leads you; if he falls, then Ja'far; if Ja'far falls, then Ibn Rawahah.", "عليكم زيد، فإن أصيب، فجعفر"),
      difficulty: 3,
      questions: [
        { q: "What was the army of Mu'tah called, says Abu Qatadah?", a: "The army of the leaders", wrong: ["The army of hardship", "The army of the poor", "The army of the ship"], source: siyar(1, 208, "Ja'far ibn Abi Talib", "Umm Salamah said: when Makkah became hard for us and the Companions were harmed, the Messenger of Allah ﷺ said: in the land of Abyssinia there is a king under whom no one is wronged, so go to his land until Allah gives you relief and a way out. So we went in groups and stayed in the best home with the best neighbor, safe in our religion. Abu Qatadah said: the Messenger of Allah ﷺ sent the army of the leaders and said: Zayd leads you; if he falls, then Ja'far; if Ja'far falls, then Ibn Rawahah.", "بعث رسول الله -صلى الله عليه وسلم- جيش الأمراء"), why: "Jaysh al-Umara: the army of the leaders." },
        { q: "Who was named to lead after Ja'far?", a: "Abdullah ibn Rawahah", wrong: ["Khalid ibn al-Walid", "Umar", "Usamah"], why: "If Ja'far falls, then Ibn Rawahah." },
        { q: "What did the Prophet ﷺ tell Ja'far about the order?", a: "You do not know which is better", wrong: ["You will lead first", "Stay in Madinah", "Take my sword"], source: siyar(1, 209, "Ja'far ibn Abi Talib", "The Prophet ﷺ said to Ja'far: go on, for you do not know which of that is better. Later he ﷺ climbed the minbar and told them: they met the enemy; Zayd was martyred, so ask forgiveness for him; then Ja'far took the banner and pressed on until he was killed; then Ibn Rawahah took it and stood firm until he was martyred; then Khalid took the banner.", "امضوا، فإنك لا تدري أي ذلك خير"), why: "Go on, for you do not know which of that is better." },
        { q: "Ja'far was named first to lead at Mu'tah.", tf: false, why: "Zayd first, then Ja'far, then Ibn Rawahah." }
      ]
    },
    {
      slug: "mutah",
      title: "Second to carry the flag",
      line: "At Mu'tah, the Prophet ﷺ named Ja'far to lead after Zayd.",
      facts: ["Zayd ibn Harithah led first.", "Then Ja'far, then Abdullah ibn Rawahah.", "All three were martyred carrying the flag."],
      source: hadith("bukhari", "4262", "Anas ibn Malik", "Sahih", "The Prophet ﷺ told the people of the deaths of Zayd, Ja'far and Ibn Rawahah before the news arrived, his eyes full of tears. Then a sword of Allah took the flag and Allah gave victory.", "had informed the people of the martyrdom of Zaid"),
      difficulty: 3,
      questions: [
        { q: "Who led the army at Mu'tah first?", a: "Zayd ibn Harithah", wrong: ["Ja'far", "Khalid", "Umar"], why: "Then Ja'far, then Ibn Rawahah." },
        { q: "How did the people of Madinah first hear the news?", a: "The Prophet ﷺ told them", wrong: ["A letter came", "A traveler", "They saw it"], why: "He told them before the news arrived." },
        { q: "The Prophet ﷺ cried when he told of their deaths.", tf: true, why: "His eyes were shedding tears." }
      ]
    },
    {
      slug: "how-lovely-is-paradise",
      title: "How lovely is Paradise",
      line: "At Mu'tah Ja'far said: how lovely is Paradise and its nearness!",
      facts: ["He said it as he went into battle", "Pure, and cool is its drink", "Ibn Ishaq recorded his words"],
      source: siyar(1, 210, "Ja'far ibn Abi Talib", "Ibn Ishaq records the words Ja'far said at Mu'tah: how lovely is Paradise and its nearness, pure, and cool is its drink.", "يا حبذا الجنة واقترابها"),
      difficulty: 3,
      questions: [
        { q: "What did Ja'far praise as he fought at Mu'tah?", a: "Paradise and its nearness", wrong: ["His horse", "His tribe", "Gold and silver"], why: "How lovely is Paradise and its nearness." },
        { q: "How did Ja'far describe the drink of Paradise?", a: "Cool", wrong: ["Hot", "Bitter", "Salty"], source: siyar(1, 210, "Ja'far ibn Abi Talib", "Ibn Ishaq records the words Ja'far said at Mu'tah: how lovely is Paradise and its nearness, pure, and cool is its drink.", "طيبة وبارد شرابها"), why: "Pure, and cool is its drink." },
        { q: "Who recorded Ja'far's words at Mu'tah, says adh-Dhahabi?", a: "Ibn Ishaq", wrong: ["Al-Bukhari", "Malik", "Ibn Kathir"], why: "Adh-Dhahabi quotes Ibn Ishaq for these words." }
      ]
    },
    {
      slug: "he-pressed-on",
      title: "He pressed on",
      line: "He ﷺ said: Ja'far took the banner and pressed on until killed.",
      facts: ["He ﷺ told them from the minbar", "He said: ask forgiveness for Zayd", "Then Ibn Rawahah stood firm, then Khalid took it"],
      source: siyar(1, 209, "Ja'far ibn Abi Talib", "The Prophet ﷺ said to Ja'far: go on, for you do not know which of that is better. Later he ﷺ climbed the minbar and told them: they met the enemy; Zayd was martyred, so ask forgiveness for him; then Ja'far took the banner and pressed on until he was killed; then Ibn Rawahah took it and stood firm until he was martyred; then Khalid took the banner.", "ثم أخذ اللواء جعفر، فشد على الناس حتى قتل"),
      difficulty: 3,
      questions: [
        { q: "Where did the Prophet ﷺ stand to give the news of Mu'tah?", a: "On the minbar", wrong: ["On Mount Uhud", "At the Ka'bah", "At the market"], source: siyar(1, 209, "Ja'far ibn Abi Talib", "The Prophet ﷺ said to Ja'far: go on, for you do not know which of that is better. Later he ﷺ climbed the minbar and told them: they met the enemy; Zayd was martyred, so ask forgiveness for him; then Ja'far took the banner and pressed on until he was killed; then Ibn Rawahah took it and stood firm until he was martyred; then Khalid took the banner.", "ثم إن رسول الله -صلى الله عليه وسلم- صعد المنبر"), why: "He climbed the minbar and had it called: prayer in congregation." },
        { q: "What did Ja'far do with the banner, in the Prophet's ﷺ words?", a: "Pressed on until he was killed", wrong: ["Gave it to Khalid", "Ran with it", "Dropped it"], why: "Ja'far took the banner and pressed on until he was killed." },
        { q: "What did the Prophet ﷺ tell them to do for Zayd?", a: "Ask forgiveness for him", wrong: ["Avenge him", "Forget him", "Bring him home"], source: siyar(1, 209, "Ja'far ibn Abi Talib", "The Prophet ﷺ said to Ja'far: go on, for you do not know which of that is better. Later he ﷺ climbed the minbar and told them: they met the enemy; Zayd was martyred, so ask forgiveness for him; then Ja'far took the banner and pressed on until he was killed; then Ibn Rawahah took it and stood firm until he was martyred; then Khalid took the banner.", "فأصيب زيد شهيدا، فاستغفروا له"), why: "Zayd was martyred, so ask forgiveness for him." },
        { q: "Khalid took the banner after Ibn Rawahah.", tf: true, why: "Then Khalid took the banner." }
      ]
    },
    {
      slug: "wounds",
      title: "No wound in his back",
      line: "Ja'far had fifty wounds, and not one was in his back.",
      facts: ["Ibn Umar stood by him and counted them.", "Every wound was in front.", "He never turned his back to run."],
      source: hadith("bukhari", "4260", "Abdullah ibn Umar", "Sahih", "Ibn Umar said that on the day of Mu'tah he stood beside Ja'far, who had been killed, and counted fifty wounds from stabs and blows, and none of them was in his back.", "none of those wounds was in his back"),
      difficulty: 4,
      questions: [
        { q: "How many wounds did Ibn Umar count on Ja'far?", a: "Fifty", wrong: ["Two", "Ten", "Five hundred"], why: "Fifty wounds, from stabs and blows." },
        { q: "Where were none of his wounds?", a: "In his back", wrong: ["In his chest", "In his arms", "On his face"], why: "He faced the enemy and never ran." },
        { q: "Who counted the wounds?", a: "Ibn Umar", wrong: ["Abu Hurairah", "Khalid", "Anas"], why: "He stood beside Ja'far that day." }
      ]
    },
    {
      slug: "grief-in-his-face",
      title: "Grief in his face",
      line: "When news of Ja'far came, grief showed on the Prophet's ﷺ face.",
      facts: ["He sat down in the mosque", "Aishah watched through a gap in the door", "Zayd and Ibn Rawahah fell the same day"],
      source: hadith("abudawud", "3122", "Aishah", "Sahih", "When Zayd ibn Harithah, Ja'far and Abdullah ibn Rawahah were killed, the Messenger of Allah ﷺ sat down in the mosque and grief was visible in his face.", "sat down in the mosque and grief was visible in his face"),
      difficulty: 3,
      questions: [
        { q: "Where did the Prophet ﷺ sit when the news of Mu'tah came?", a: "In the mosque", wrong: ["In the market", "On a mountain", "On his camel"], why: "He sat down in the mosque and grief was visible in his face." },
        { q: "What did Aishah see in the Prophet's ﷺ face at the news of Ja'far?", a: "Grief", wrong: ["Anger", "Laughter", "Nothing"], source: siyar(1, 212, "Ja'far ibn Abi Talib", "Aishah said: when the news of Ja'far's death came, we saw grief in the face of the Prophet ﷺ. It is said that Ja'far lived some thirty-odd years.", "عرفنا في وجه النبي -صلى الله عليه وسلم- الحزن"), why: "Aishah: we saw grief in the face of the Prophet ﷺ." },
        { q: "From where did Aishah watch him, in al-Bukhari's report?", a: "Through a gap in the door", wrong: ["From the roof", "From the market", "She was not there"], source: hadith("bukhari", "1305", "Aishah", "Sahih", "When the news of Zayd, Ja'far and Abdullah ibn Rawahah came, the Prophet ﷺ sat down looking sad, and Aishah was looking through a gap in the door.", "the Prophet sat down looking sad, and I was looking through the chink of the door"), why: "I was looking through the chink of the door." }
      ]
    },
    {
      slug: "they-would-not-wish-to-be-back",
      title: "They would not wish to be back",
      line: "He ﷺ said the martyrs would not wish to be back.",
      facts: ["He ﷺ told it in a sermon with tears", "Zayd, Ja'far and Ibn Rawahah were martyred", "What they found with Allah is better"],
      source: hadith("bukhari", "2798", "Anas ibn Malik", "Sahih", "The Prophet ﷺ gave a sermon: Zayd took the flag and was martyred, then Ja'far took it and was martyred, then Abdullah ibn Rawahah. Then he said, with tears: it would not please them to be with us.", "It would not please them to be with us"),
      difficulty: 4,
      questions: [
        { q: "What did the Prophet ﷺ say the martyrs of Mu'tah would not want?", a: "To be back with us", wrong: ["To be remembered", "To be buried", "To be named"], why: "It would not please them to be with us." },
        { q: "How did the Prophet ﷺ speak of them, in Ayyub's words?", a: "Shedding tears", wrong: ["Laughing", "Shouting", "In silence"], why: "Ayyub: or he said, shedding tears: it would not please them to be with us." },
        { q: "Khalid had been named a leader before the battle.", tf: false, why: "He took the flag though he was not appointed." }
      ]
    },
    {
      slug: "food-for-his-family",
      title: "Make food for Ja'far's family",
      line: "He ﷺ said: prepare food for Ja'far's family; they are kept busy.",
      facts: ["His son Abdullah narrated it", "Grief had come upon the family", "Feeding a grieving family is a Sunnah"],
      source: hadith("tirmidhi", "998", "Abdullah ibn Ja'far", "Hasan", "When the news of Ja'far's death came, the Prophet ﷺ said: prepare some food for the family of Ja'far, for something has come to them that keeps them busy.", "for indeed something has happened to them that will keep them busy"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ say to do for Ja'far's family?", a: "Prepare food for them", wrong: ["Leave them alone", "Ask them for food", "Move them to Makkah"], why: "Prepare some food for the family of Ja'far." },
        { q: "Why did Ja'far's family need food made for them?", a: "Their grief kept them busy", wrong: ["They were travelling", "They were fasting", "They had guests"], why: "Something has come to them that keeps them busy." },
        { q: "Who narrated the order to cook for Ja'far's family?", a: "His son Abdullah", wrong: ["Abu Hurairah", "Umar", "Anas"], why: "Abdullah ibn Ja'far narrated it." }
      ]
    },
    {
      slug: "do-not-weep-for-my-brother",
      title: "\"Do not weep for my brother after today\"",
      line: "He ﷺ said: do not weep for my brother after today.",
      facts: ["He ﷺ gave the family three days", "He called Ja'far's boys: my brother's sons", "Abdullah: we were brought like little chicks"],
      source: hadith("abudawud", "4192", "Abdullah ibn Ja'far", "Sahih", "The Prophet ﷺ gave the family of Ja'far three days, then came to them and said: do not weep over my brother after this day. Call me the children of my brother. We were brought to him like little chicks.", "Do not weep over my brother after this day"),
      difficulty: 4,
      questions: [
        { q: "How long did the Prophet ﷺ give Ja'far's family before visiting?", a: "Three days", wrong: ["One hour", "Forty days", "A year"], why: "He gave the children of Ja'far three days' time." },
        { q: "What did the Prophet ﷺ call Ja'far that day?", a: "My brother", wrong: ["My son", "My servant", "My guest"], why: "Do not weep over my brother after this day." },
        { q: "How does Abdullah describe how the boys were brought?", a: "Like little chicks", wrong: ["Like soldiers", "Like kings", "Like lions"], why: "We were brought to him as if we were chicks." },
        { q: "The Prophet ﷺ called Ja'far's children: the children of my brother.", tf: true, why: "Call to me the children of my brother." }
      ]
    },
    {
      slug: "flying-in-paradise",
      title: "Flying in Paradise",
      line: "He ﷺ said: I saw Ja'far flying in Paradise with the angels.",
      facts: ["Abu Hurairah narrated it", "This is why he is called the one with two wings", "At-Tirmidhi recorded it"],
      source: hadith("tirmidhi", "3763", "Abu Hurairah", "Sahih", "The Messenger of Allah ﷺ said: I saw Ja'far flying in Paradise with the angels."),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ see Ja'far doing in Paradise?", a: "Flying with the angels", wrong: ["Sitting on a throne", "Sleeping", "Drinking from a river"], why: "I saw Ja'far flying in Paradise with the angels." },
        { q: "Who narrated that Ja'far was seen flying in Paradise?", a: "Abu Hurairah", wrong: ["Abu Jahl", "Ka'b al-Ahbar", "Abu Sufyan"], why: "Abu Hurairah narrated it, in at-Tirmidhi." },
        { q: "Ja'far was seen in Paradise with the angels.", tf: true, why: "Flying in Paradise with the angels." }
      ]
    },
    {
      slug: "two-wings",
      title: "The one with two wings",
      line: "Ibn Umar called Ja'far's son: son of the two-winged one.",
      facts: ["Ja'far is known as Dhul-Janahayn: the one with two wings.", "Ibn Umar said this every time he greeted Ja'far's son.", "It honors Ja'far, who gave his life at Mu'tah."],
      source: hadith("bukhari", "3709", "Ash-Sha'bi", "Sahih", "Whenever Ibn Umar greeted the son of Ja'far, he said: peace be upon you, O son of the one with two wings.", "O son of Dhu-l-Janahain"),
      difficulty: 4,
      questions: [
        { q: "What was Ja'far called?", a: "The one with two wings", wrong: ["The sword of Allah", "The truthful one", "The lion of Allah"], why: "Dhul-Janahayn, the one with two wings." },
        { q: "Whom did Ibn Umar greet this way?", a: "Ja'far's son", wrong: ["Ja'far himself", "Khalid", "The Negus"], why: "Peace on you, son of the two-winged one." },
        { q: "Ibn Umar greeted him this way only once.", tf: false, why: "He said it whenever he greeted him." }
      ]
    },
    {
      slug: "what-he-narrated",
      title: "Little hadith, great love",
      line: "Ja'far narrated only a little; his life was short.",
      facts: ["Ibn Mas'ud and Amr ibn al-As narrated from him", "So did Umm Salamah and his son Abdullah", "It is said he lived some thirty-odd years"],
      source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "روى شيئا يسيرا"),
      difficulty: 4,
      questions: [
        { q: "How much did Ja'far narrate?", a: "Only a little", wrong: ["Thousands of hadith", "A whole book", "Nothing"], why: "Adh-Dhahabi: he narrated only a little." },
        { q: "Which of these narrated from Ja'far?", a: "Ibn Mas'ud and Umm Salamah", wrong: ["Malik and ash-Shafi'i", "Al-Bukhari and Muslim", "Abu Hanifah"], source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "وروى عنه: ابن مسعود، وعمرو بن العاص، وأم سلمة، وابنه عبد الله"), why: "Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him." },
        { q: "About how long did Ja'far live, it is said?", a: "Some thirty-odd years", wrong: ["Seventy years", "Ninety years", "Twenty years"], source: siyar(1, 212, "Ja'far ibn Abi Talib", "Aishah said: when the news of Ja'far's death came, we saw grief in the face of the Prophet ﷺ. It is said that Ja'far lived some thirty-odd years.", "ويقال: عاش بضعا وثلاثين سنة"), why: "It is said he lived some thirty-odd years." },
        { q: "The Prophet ﷺ grieved at Ja'far's death.", tf: true, source: siyar(1, 206, "Ja'far ibn Abi Talib", "Adh-Dhahabi begins the life of Ja'far ibn Abi Talib of Banu Hashim, Abu Abdullah: the master, the martyr, a banner of those who strive, the cousin of the Messenger of Allah ﷺ and the brother of Ali, ten years older than Ali. He made both hijrahs; he came from Abyssinia to Madinah and reached the Muslims at Khaybar just after it was taken, stayed in Madinah some months, then the Prophet ﷺ made him a leader of the army of Mu'tah, near al-Karak, and he was martyred. The Prophet ﷺ was very glad at his coming and grieved at his death. He narrated only a little; Ibn Mas'ud, Amr ibn al-As, Umm Salamah and his son Abdullah narrated from him. Ibn Mas'ud said: the Messenger of Allah ﷺ sent us to the Negus, about eighty men, among them me and Ja'far. Quraysh sent Amr ibn al-As and Umarah ibn al-Walid with a gift.", "وحزن -والله- لوفاته"), why: "Adh-Dhahabi: and he grieved, by Allah, at his death." }
      ]
    }
  ]
};

// Sa'd ibn Mu'adh, chief of the Aws in Madinah: brave in Makkah, wounded at the Trench, and honored at his death.
const SAD_MUADH: DeepUnit = {
  key: "sad-muadh",
  topicId: "sahabah",
  branchId: "sahabi-sad-ibn-muadh",
  branch: { title: "Sa'd ibn Mu'adh", description: "The chief of the Ansar whose death shook the Throne of the Most Merciful." },
  name: "Sa'd ibn Mu'adh",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "his-name",
      title: "The great chief Abu Amr",
      line: "Sa'd ibn Mu'adh was the great chief of the Aws.",
      facts: ["His kunya was Abu Amr", "He was of Banu Abd al-Ashhal of the Aws", "He fought at Badr"],
      source: siyar(1, 279, "Sa'd ibn Mu'adh", "Sa'd ibn Mu'adh ibn an-Nu'man ibn Imri' al-Qays al-Ansari, of Banu Abd al-Ashhal: the great chief, the martyr, Abu Amr al-Ansari al-Awsi al-Ashhali, who fought at Badr, and for whose death the Throne shook. His virtues are well known in the Sahih books and in the Sirah, and adh-Dhahabi gathered many of them in his Tarikh al-Islam, in the year of his death.", "السيد الكبير، الشهيد، أبو عمرو الأنصاري، الأوسي، الأشهلي، البدري"),
      difficulty: 2,
      questions: [
        { q: "What was Sa'd ibn Mu'adh's kunya?", a: "Abu Amr", wrong: ["Abu Abdullah", "Abu Ishaq", "Abu Talhah"], why: "Adh-Dhahabi calls him Abu Amr al-Ansari." },
        { q: "Which tribe of the Ansar was Sa'd ibn Mu'adh from?", a: "The Aws", wrong: ["The Khazraj", "Quraysh", "Thaqif"], why: "Adh-Dhahabi calls him al-Awsi al-Ashhali." },
        { q: "Which clan of the Aws was Sa'd ibn Mu'adh from?", a: "Banu Abd al-Ashhal", wrong: ["Banu an-Najjar", "Banu Salimah", "Banu Sa'idah"], source: siyar(1, 279, "Sa'd ibn Mu'adh", "Sa'd ibn Mu'adh ibn an-Nu'man ibn Imri' al-Qays al-Ansari, of Banu Abd al-Ashhal: the great chief, the martyr, Abu Amr al-Ansari al-Awsi al-Ashhali, who fought at Badr, and for whose death the Throne shook. His virtues are well known in the Sahih books and in the Sirah, and adh-Dhahabi gathered many of them in his Tarikh al-Islam, in the year of his death.", "ابن زيد بن عبد الأشهل"), why: "His line goes back to Zayd ibn Abd al-Ashhal." },
        { q: "Sa'd ibn Mu'adh fought at Badr.", tf: true, why: "Adh-Dhahabi calls him al-Badri, one of the people of Badr." }
      ]
    },
    {
      slug: "through-musab",
      title: "Islam through Mus'ab",
      line: "Sa'd became Muslim at the hands of Mus'ab ibn Umayr.",
      facts: ["Mus'ab ibn Umayr brought him to Islam", "Sa'd was then chief of his clan", "His whole clan soon followed him"],
      source: siyar(1, 280, "Sa'd ibn Mu'adh", "Sa'd ibn Mu'adh accepted Islam at the hands of Mus'ab ibn Umayr. Ibn Ishaq: when he became Muslim, he stood before his people and said: O Banu Abd al-Ashhal, how do you see my place among you? They said: our chief, the best of us and the most blessed in leading. He said: then speaking to me is forbidden to your men and women until you believe in Allah and His Messenger. By Allah, not a man or woman was left in the homes of Banu Abd al-Ashhal who did not become Muslim. Then Ibn Mas'ud tells of Sa'd's Umrah and his words to Abu Jahl at the Kaaba.", "أسلم سعد بن معاذ على يد مصعب بن عمير"),
      difficulty: 2,
      questions: [
        { q: "At whose hands did Sa'd ibn Mu'adh become Muslim?", a: "Mus'ab ibn Umayr", wrong: ["Abu Bakr", "Bilal", "Ali"], why: "Sa'd ibn Mu'adh accepted Islam at the hands of Mus'ab ibn Umayr." },
        { q: "What was Sa'd ibn Mu'adh to his clan when he became Muslim?", a: "Their chief", wrong: ["Their poet", "Their guest", "Their youngest"], source: siyar(1, 280, "Sa'd ibn Mu'adh", "Sa'd ibn Mu'adh accepted Islam at the hands of Mus'ab ibn Umayr. Ibn Ishaq: when he became Muslim, he stood before his people and said: O Banu Abd al-Ashhal, how do you see my place among you? They said: our chief, the best of us and the most blessed in leading. He said: then speaking to me is forbidden to your men and women until you believe in Allah and His Messenger. By Allah, not a man or woman was left in the homes of Banu Abd al-Ashhal who did not become Muslim. Then Ibn Mas'ud tells of Sa'd's Umrah and his words to Abu Jahl at the Kaaba.", "قالوا: سيدنا فضلا، وأيمننا نقيبة"), why: "They said: our chief, and the best of us." },
        { q: "Mus'ab ibn Umayr is the one through whom Sa'd became Muslim.", tf: true, why: "Sa'd accepted Islam at the hands of Mus'ab ibn Umayr." }
      ]
    },
    {
      slug: "his-clan",
      title: "A whole clan follows",
      line: "When Sa'd became Muslim, his whole clan followed him.",
      facts: ["His clan called him their chief", "He would not speak to them until they believed", "Every man and woman of the clan became Muslim"],
      source: siyar(1, 280, "Sa'd ibn Mu'adh", "Sa'd ibn Mu'adh accepted Islam at the hands of Mus'ab ibn Umayr. Ibn Ishaq: when he became Muslim, he stood before his people and said: O Banu Abd al-Ashhal, how do you see my place among you? They said: our chief, the best of us and the most blessed in leading. He said: then speaking to me is forbidden to your men and women until you believe in Allah and His Messenger. By Allah, not a man or woman was left in the homes of Banu Abd al-Ashhal who did not become Muslim. Then Ibn Mas'ud tells of Sa'd's Umrah and his words to Abu Jahl at the Kaaba.", "فإن كلامكم علي حرام، رجالكم ونساؤكم، حتى تؤمنوا بالله ورسوله"),
      difficulty: 3,
      questions: [
        { q: "What did Sa'd ask his clan before he spoke to them?", a: "How they saw his place among them", wrong: ["How much money they had", "Who their poet was", "Where their wells were"], source: siyar(1, 280, "Sa'd ibn Mu'adh", "Sa'd ibn Mu'adh accepted Islam at the hands of Mus'ab ibn Umayr. Ibn Ishaq: when he became Muslim, he stood before his people and said: O Banu Abd al-Ashhal, how do you see my place among you? They said: our chief, the best of us and the most blessed in leading. He said: then speaking to me is forbidden to your men and women until you believe in Allah and His Messenger. By Allah, not a man or woman was left in the homes of Banu Abd al-Ashhal who did not become Muslim. Then Ibn Mas'ud tells of Sa'd's Umrah and his words to Abu Jahl at the Kaaba.", "يا بني عبد الأشهل! كيف تعلمون أمري فيكم؟"), why: "He asked: how do you see my place among you?" },
        { q: "Until when would Sa'd not speak to his clan?", a: "Until they believed", wrong: ["Until Ramadan", "Until they paid him", "Until the war ended"], why: "Speaking to me is forbidden until you believe in Allah and His Messenger." },
        { q: "How many of Banu Abd al-Ashhal stayed away from Islam?", a: "None of them", wrong: ["Half of them", "Ten of the men", "Only the women"], source: siyar(1, 280, "Sa'd ibn Mu'adh", "Sa'd ibn Mu'adh accepted Islam at the hands of Mus'ab ibn Umayr. Ibn Ishaq: when he became Muslim, he stood before his people and said: O Banu Abd al-Ashhal, how do you see my place among you? They said: our chief, the best of us and the most blessed in leading. He said: then speaking to me is forbidden to your men and women until you believe in Allah and His Messenger. By Allah, not a man or woman was left in the homes of Banu Abd al-Ashhal who did not become Muslim. Then Ibn Mas'ud tells of Sa'd's Umrah and his words to Abu Jahl at the Kaaba.", "فوالله ما بقي في دار بني عبد الأشهل رجل ولا امرأة إلا وأسلموا"), why: "Not a man or woman was left who did not become Muslim." },
        { q: "Sa'd's rule held for his clan's men and its women.", tf: true, why: "He said: your men and your women." }
      ]
    },
    {
      slug: "umrah",
      title: "Brave at the Kaaba",
      line: "In Makkah, Sa'd stood up to Abu Jahl at the Kaaba.",
      facts: ["Sa'd came to Makkah for Umrah.", "Abu Jahl tried to stop his tawaf.", "Sa'd said: stop me, and I will block your trade road to Sham."],
      source: hadith("bukhari", "3632", "Abdullah ibn Mas'ud", "Sahih", "Sa'd ibn Mu'adh came to Makkah for Umrah. While he made tawaf, Abu Jahl said: you go around the Kaaba safely though you sheltered Muhammad? Sa'd said: if you stop me, I will spoil your trade with Sham.", "I will spoil your trade with Sham"),
      difficulty: 2,
      questions: [
        { q: "Why did Sa'd go to Makkah?", a: "To do Umrah", wrong: ["To trade", "To fight", "To visit family"], why: "He came to make tawaf around the Kaaba." },
        { q: "Who tried to stop Sa'd's tawaf?", a: "Abu Jahl", wrong: ["Abu Sufyan", "Abu Talib", "Abu Lahab"], why: "He was angry that Madinah sheltered the Muslims." },
        { q: "What did Sa'd say he would block?", a: "Their trade road to Sham", wrong: ["Their well of Zamzam", "Their markets in Yemen", "Their Kaaba"], why: "I will spoil your trade with Sham." },
        { q: "Sa'd was afraid and left without tawaf.", tf: false, why: "He stood firm against Abu Jahl." }
      ]
    },
    {
      slug: "badr",
      title: "From Badr to the Trench",
      line: "Sa'd fought at Badr and was struck at the Trench.",
      facts: ["Sa'd fought at Badr", "He was hit by an arrow at the Trench", "He lived a month, then the wound opened"],
      source: siyar(1, 281, "Sa'd ibn Mu'adh", "Ibn Shihab: Sa'd ibn Mu'adh fought at Badr, and he was shot on the day of the Trench, lived a month, then his wound opened and he died. Aishah said: on the day of the Trench I was in the fort of Banu Harithah, and the mother of Sa'd was with me. Sa'd passed by in a short coat of mail that left his whole forearm out, saying a line of poetry: there is no harm in death when the time has come. His mother said: my son, you are late. I said: O Umm Sa'd, I wish Sa'd's armor were fuller than it is. Then Sa'd was struck by an arrow in the vein of his arm, and he prayed to Allah.", "وشهد بدرا سعد بن معاذ، ورمي يوم الخندق، فعاش شهرا"),
      difficulty: 2,
      questions: [
        { q: "Which battle did Sa'd ibn Mu'adh fight before the Trench?", a: "Badr", wrong: ["Tabuk", "Hunayn", "Khaybar"], why: "Ibn Shihab: Sa'd ibn Mu'adh fought at Badr." },
        { q: "How long did Sa'd live after his arrow wound?", a: "About a month", wrong: ["One day", "A full year", "Ten years"], why: "He was shot at the Trench and lived a month." },
        { q: "What happened to Sa'd's wound after that month?", a: "It opened again", wrong: ["It healed fully", "It was never there", "It moved to his leg"], why: "Then his wound opened, and he died." },
        { q: "Who reported that Sa'd lived a month after the Trench?", a: "Ibn Shihab", wrong: ["Ibn Sirin", "Makhul", "Mujahid"], why: "Ibn Shihab said it." }
      ]
    },
    {
      slug: "short-armor",
      title: "Armor too short",
      line: "At the Trench, Sa'd's armor left his arm uncovered.",
      facts: ["Aishah watched from the fort of Banu Harithah", "Sa'd's mother was with her", "Aishah wished his armor were fuller"],
      source: siyar(1, 281, "Sa'd ibn Mu'adh", "Ibn Shihab: Sa'd ibn Mu'adh fought at Badr, and he was shot on the day of the Trench, lived a month, then his wound opened and he died. Aishah said: on the day of the Trench I was in the fort of Banu Harithah, and the mother of Sa'd was with me. Sa'd passed by in a short coat of mail that left his whole forearm out, saying a line of poetry: there is no harm in death when the time has come. His mother said: my son, you are late. I said: O Umm Sa'd, I wish Sa'd's armor were fuller than it is. Then Sa'd was struck by an arrow in the vein of his arm, and he prayed to Allah.", "يا أم سعد! لوددت أن درع سعد كانت أسبغ مما هي"),
      difficulty: 3,
      questions: [
        { q: "Where was Aishah on the day of the Trench?", a: "In the fort of Banu Harithah", wrong: ["In the mosque", "In Makkah", "On Mount Uhud"], source: siyar(1, 281, "Sa'd ibn Mu'adh", "Ibn Shihab: Sa'd ibn Mu'adh fought at Badr, and he was shot on the day of the Trench, lived a month, then his wound opened and he died. Aishah said: on the day of the Trench I was in the fort of Banu Harithah, and the mother of Sa'd was with me. Sa'd passed by in a short coat of mail that left his whole forearm out, saying a line of poetry: there is no harm in death when the time has come. His mother said: my son, you are late. I said: O Umm Sa'd, I wish Sa'd's armor were fuller than it is. Then Sa'd was struck by an arrow in the vein of his arm, and he prayed to Allah.", "أن عائشة كانت في حصن بني حارثة يوم الخندق"), why: "Aishah was in the fort of Banu Harithah on the day of the Trench." },
        { q: "Who was with Aishah in the fort?", a: "Sa'd's mother", wrong: ["Sa'd's wife", "Sa'd's sister", "Sa'd's daughter"], source: siyar(1, 281, "Sa'd ibn Mu'adh", "Ibn Shihab: Sa'd ibn Mu'adh fought at Badr, and he was shot on the day of the Trench, lived a month, then his wound opened and he died. Aishah said: on the day of the Trench I was in the fort of Banu Harithah, and the mother of Sa'd was with me. Sa'd passed by in a short coat of mail that left his whole forearm out, saying a line of poetry: there is no harm in death when the time has come. His mother said: my son, you are late. I said: O Umm Sa'd, I wish Sa'd's armor were fuller than it is. Then Sa'd was struck by an arrow in the vein of his arm, and he prayed to Allah.", "يوم الخندق، وأم سعد معها"), why: "The mother of Sa'd was with her." },
        { q: "What did Aishah wish about Sa'd's armor?", a: "That it were fuller", wrong: ["That it were lighter", "That it were gold", "That it were shinier"], why: "I wish Sa'd's armor were fuller than it is." },
        { q: "What did Sa'd's mother tell him?", a: "My son, you are late", wrong: ["Go back home", "Take my shield", "Stay with us"], source: siyar(1, 281, "Sa'd ibn Mu'adh", "Ibn Shihab: Sa'd ibn Mu'adh fought at Badr, and he was shot on the day of the Trench, lived a month, then his wound opened and he died. Aishah said: on the day of the Trench I was in the fort of Banu Harithah, and the mother of Sa'd was with me. Sa'd passed by in a short coat of mail that left his whole forearm out, saying a line of poetry: there is no harm in death when the time has come. His mother said: my son, you are late. I said: O Umm Sa'd, I wish Sa'd's armor were fuller than it is. Then Sa'd was struck by an arrow in the vein of his arm, and he prayed to Allah.", "فقالت له أمه: أي بني! قد أخرت"), why: "She said: my son, you are late." },
        { q: "Sa'd's short armor left his whole forearm out.", tf: true, source: siyar(1, 281, "Sa'd ibn Mu'adh", "Ibn Shihab: Sa'd ibn Mu'adh fought at Badr, and he was shot on the day of the Trench, lived a month, then his wound opened and he died. Aishah said: on the day of the Trench I was in the fort of Banu Harithah, and the mother of Sa'd was with me. Sa'd passed by in a short coat of mail that left his whole forearm out, saying a line of poetry: there is no harm in death when the time has come. His mother said: my son, you are late. I said: O Umm Sa'd, I wish Sa'd's armor were fuller than it is. Then Sa'd was struck by an arrow in the vein of his arm, and he prayed to Allah.", "قد خرجت منه ذراعه كلها"), why: "His whole forearm came out of it." }
      ]
    },
    {
      slug: "tallest",
      title: "Among the tallest",
      line: "Sa'd was one of the tallest and biggest of people.",
      facts: ["Aishah heard his steps behind her", "His nephew al-Harith ibn Aws carried his shield", "His armor left his arms and legs out"],
      source: siyar(1, 284, "Sa'd ibn Mu'adh", "Aishah said: on the day of the Trench I went out following the people, and I heard the ground behind me. It was Sa'd, with his nephew al-Harith ibn Aws carrying his shield. Sa'd passed in armor that left his arms and legs out, and he was one of the tallest and biggest of people. Aishah also said: we were coming back from Makkah, and Usayd ibn Hudayr was told that his wife had died, so he covered his face and wept. I said: may Allah forgive you, you weep for a woman, while you are the companion of the Messenger of Allah ﷺ?", "وكان من أطول الناس وأعظمهم"),
      difficulty: 3,
      questions: [
        { q: "Who carried Sa'd's shield on the day of the Trench?", a: "His nephew al-Harith", wrong: ["His son Amr", "Usayd ibn Hudayr", "Mus'ab ibn Umayr"], source: siyar(1, 284, "Sa'd ibn Mu'adh", "Aishah said: on the day of the Trench I went out following the people, and I heard the ground behind me. It was Sa'd, with his nephew al-Harith ibn Aws carrying his shield. Sa'd passed in armor that left his arms and legs out, and he was one of the tallest and biggest of people. Aishah also said: we were coming back from Makkah, and Usayd ibn Hudayr was told that his wife had died, so he covered his face and wept. I said: may Allah forgive you, you weep for a woman, while you are the companion of the Messenger of Allah ﷺ?", "ابن أخيه الحارث بن أوس يحمل مجنه"), why: "His nephew al-Harith ibn Aws carried his shield." },
        { q: "How did Aishah describe Sa'd's size?", a: "One of the tallest and biggest", wrong: ["Short and thin", "Of middle height", "Small but strong"], why: "He was one of the tallest and biggest of people." },
        { q: "What did Aishah hear behind her before Sa'd passed?", a: "Heavy steps on the ground", wrong: ["A horse's neigh", "A drum", "The call to prayer"], source: siyar(1, 284, "Sa'd ibn Mu'adh", "Aishah said: on the day of the Trench I went out following the people, and I heard the ground behind me. It was Sa'd, with his nephew al-Harith ibn Aws carrying his shield. Sa'd passed in armor that left his arms and legs out, and he was one of the tallest and biggest of people. Aishah also said: we were coming back from Makkah, and Usayd ibn Hudayr was told that his wife had died, so he covered his face and wept. I said: may Allah forgive you, you weep for a woman, while you are the companion of the Messenger of Allah ﷺ?", "فسمعت وئيد الأرض ورائي"), why: "I heard the ground behind me." },
        { q: "Sa'd's armor covered all of his body.", tf: false, source: siyar(1, 284, "Sa'd ibn Mu'adh", "Aishah said: on the day of the Trench I went out following the people, and I heard the ground behind me. It was Sa'd, with his nephew al-Harith ibn Aws carrying his shield. Sa'd passed in armor that left his arms and legs out, and he was one of the tallest and biggest of people. Aishah also said: we were coming back from Makkah, and Usayd ibn Hudayr was told that his wife had died, so he covered his face and wept. I said: may Allah forgive you, you weep for a woman, while you are the companion of the Messenger of Allah ﷺ?", "وعليه درع قد خرجت منه أطرافه"), why: "His armor left his arms and legs out." }
      ]
    },
    {
      slug: "wound",
      title: "A tent in the mosque",
      line: "At the Trench, an arrow struck Sa'd's arm.",
      facts: ["The arrow cut the big vein of his arm.", "The Prophet ﷺ put up a tent for him in the mosque.", "So he could be near and visit him often."],
      source: hadith("bukhari", "4122", "Aishah", "Sahih", "Sa'd was wounded on the day of the Trench by an arrow in the vein of his arm. The Prophet ﷺ pitched a tent for him in the mosque so that he could visit him from near.", "so that he might be near to the Prophet"),
      difficulty: 2,
      questions: [
        { q: "In which battle was Sa'd wounded?", a: "The Trench", wrong: ["Badr", "Hunayn", "Tabuk"], why: "On the day of Al-Khandaq, the Trench." },
        { q: "Where did the Prophet ﷺ put a tent for Sa'd?", a: "In the mosque", wrong: ["In the desert", "On a mountain", "In Makkah"], why: "So he could be near and visit him." },
        { q: "What hit Sa'd's arm?", a: "An arrow", wrong: ["A sword", "A stone", "A spear"], why: "An arrow cut the vein of his arm." }
      ]
    },
    {
      slug: "rufaydah",
      title: "Rufaydah's care",
      line: "Wounded Sa'd was cared for by Rufaydah, who treated the wounded.",
      facts: ["Rufaydah was a woman who treated the wounded", "Sa'd was moved to her care", "The Prophet ﷺ asked after him morning and evening"],
      source: siyar(1, 287, "Sa'd ibn Mu'adh", "Mahmud ibn Labid: when Sa'd's arm vein was hit and he grew weak, they moved him to a woman called Rufaydah, who treated the wounded. Whenever the Prophet ﷺ passed by him he would ask: how are you this evening? How are you this morning? On the night his people carried him to their homes of Banu Abd al-Ashhal, the Prophet ﷺ went out to him and hurried, until the straps of our sandals broke and our cloaks fell. When his companions told him, he said: I fear the angels will reach him before us and wash him as they washed Hanzalah. The people said: O Messenger of Allah, we have never carried a dead man lighter than him. He said: what keeps him from being light, when so many angels came down who had never come down before that day? They carried him with you.", "حولوه عند امرأة يقال لها: رفيدة، تداوي الجرحى"),
      difficulty: 3,
      questions: [
        { q: "Who cared for Sa'd when his wound grew heavy?", a: "Rufaydah", wrong: ["Umm Ayman", "Zaynab", "Sawdah"], why: "They moved him to a woman called Rufaydah." },
        { q: "What was Rufaydah known for?", a: "Treating the wounded", wrong: ["Teaching the Quran", "Selling cloth", "Writing letters"], why: "She treated the wounded." },
        { q: "What did the Prophet ﷺ ask whenever he passed Sa'd?", a: "How are you this evening?", wrong: ["Where is your sword?", "Who shot you?", "When will you travel?"], source: siyar(1, 287, "Sa'd ibn Mu'adh", "Mahmud ibn Labid: when Sa'd's arm vein was hit and he grew weak, they moved him to a woman called Rufaydah, who treated the wounded. Whenever the Prophet ﷺ passed by him he would ask: how are you this evening? How are you this morning? On the night his people carried him to their homes of Banu Abd al-Ashhal, the Prophet ﷺ went out to him and hurried, until the straps of our sandals broke and our cloaks fell. When his companions told him, he said: I fear the angels will reach him before us and wash him as they washed Hanzalah. The people said: O Messenger of Allah, we have never carried a dead man lighter than him. He said: what keeps him from being light, when so many angels came down who had never come down before that day? They carried him with you.", "كيف أمسيت؟ وكيف أصبحت؟"), why: "He would ask: how are you this evening? How are you this morning?" },
        { q: "The Prophet ﷺ asked after Sa'd both morning and evening.", tf: true, source: siyar(1, 287, "Sa'd ibn Mu'adh", "Mahmud ibn Labid: when Sa'd's arm vein was hit and he grew weak, they moved him to a woman called Rufaydah, who treated the wounded. Whenever the Prophet ﷺ passed by him he would ask: how are you this evening? How are you this morning? On the night his people carried him to their homes of Banu Abd al-Ashhal, the Prophet ﷺ went out to him and hurried, until the straps of our sandals broke and our cloaks fell. When his companions told him, he said: I fear the angels will reach him before us and wash him as they washed Hanzalah. The people said: O Messenger of Allah, we have never carried a dead man lighter than him. He said: what keeps him from being light, when so many angels came down who had never come down before that day? They carried him with you.", "كيف أمسيت؟ وكيف أصبحت؟"), why: "He asked how he was each evening and each morning." }
      ]
    },
    {
      slug: "dua",
      title: "Sa'd's dua",
      line: "Sa'd asked Allah: keep me alive only if more fighting is left.",
      facts: ["He loved striving for Allah more than anything.", "He asked: if the war is over, let this wound be my end.", "His wound bled again, and he passed away."],
      source: hadith("bukhari", "4122", "Aishah", "Sahih", "Sa'd prayed: O Allah, nothing is more beloved to me than to strive in Your cause against those who denied Your Messenger. If any fight with them remains, keep me alive for it; if You have ended it, let this wound open. It bled, and he died.", "keep me alive till I fight against them for Your Sake"),
      difficulty: 3,
      questions: [
        { q: "What did Sa'd love most?", a: "Striving in Allah's cause", wrong: ["His wealth", "His farms", "Being chief"], why: "Nothing was more beloved to him." },
        { q: "What did Sa'd ask, if the war was over?", a: "That his wound be his end", wrong: ["To become rich", "To travel to Sham", "To be made king"], why: "Let this wound burst, he prayed." },
        { q: "Sa'd's dua was answered.", tf: true, why: "His wound bled, and he died in his tent." }
      ]
    },
    {
      slug: "your-chief",
      title: "\"Stand for your chief\"",
      line: "The Prophet ﷺ told the Ansar: stand up for your chief.",
      facts: ["Sa'd came riding a donkey, still wounded.", "A tribe had agreed to accept his judgment.", "The Prophet ﷺ said: you judged with Allah's judgment."],
      source: hadith("bukhari", "4121", "Abu Sa'id al-Khudri", "Sahih", "When Sa'd came riding a donkey and neared the mosque, the Prophet ﷺ said to the Ansar: get up for your chief, or the best among you. After Sa'd judged, he said: you have judged with Allah's judgment.", "Get up for your chief"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ tell the Ansar when Sa'd came?", a: "Stand up for your chief", wrong: ["Sit down", "Go home", "Bring your swords"], why: "Get up for your chief, or the best among you." },
        { q: "What was Sa'd riding?", a: "A donkey", wrong: ["A horse", "A camel", "Nothing; he walked"], why: "He was still wounded from the Trench." },
        { q: "The Prophet ﷺ said Sa'd judged with Allah's judgment.", tf: true, why: "You have judged according to Allah's judgment." }
      ]
    },
    {
      slug: "two-who-wept",
      title: "Abu Bakr and Umar wept",
      line: "Aishah could tell Abu Bakr's weeping from Umar's for Sa'd.",
      facts: ["Abu Bakr and Umar came with the Prophet ﷺ", "Sa'd lay dying in the tent in the mosque", "Aishah: they were merciful among themselves"],
      source: siyar(1, 286, "Sa'd ibn Mu'adh", "in the mosque. Aishah said: by the One in whose hand is the soul of Muhammad, I could tell the weeping of Abu Bakr from the weeping of Umar while I was in my room. They were as Allah said: merciful among themselves.", "إني لأعرف بكاء أبي بكر من بكاء عمر"),
      difficulty: 3,
      questions: [
        { q: "Which two came with the Prophet ﷺ to Sa'd as he was dying?", a: "Abu Bakr and Umar", wrong: ["Uthman and Ali", "Talhah and az-Zubayr", "Bilal and Ammar"], source: siyar(1, 285, "Sa'd ibn Mu'adh", "Usayd said: it is right for me not to weep for anyone after Sa'd ibn Mu'adh, for I heard the Messenger of Allah ﷺ say what he said. She said: what did you hear? He said: he said: the Throne shook at the death of Sa'd ibn Mu'adh. Aishah said: the Messenger of Allah ﷺ, Abu Bakr and Umar came to Sa'd ibn Mu'adh as he was dying, in the tent the Messenger of Allah ﷺ had pitched for him", "وأبو بكر وعمر سعد بن معاذ، وهو يموت"), why: "The Prophet ﷺ, Abu Bakr and Umar came to Sa'd as he was dying." },
        { q: "Where was Aishah when she heard them weep?", a: "In her room", wrong: ["In the tent", "At the well", "In the market"], why: "I could tell their weeping apart while I was in my room." },
        { q: "Which words of Allah did Aishah say fit Abu Bakr and Umar?", a: "Merciful among themselves", wrong: ["Patient in hardship", "Firm against the sea", "Swift to the market"], source: siyar(1, 286, "Sa'd ibn Mu'adh", "in the mosque. Aishah said: by the One in whose hand is the soul of Muhammad, I could tell the weeping of Abu Bakr from the weeping of Umar while I was in my room. They were as Allah said: merciful among themselves.", "رحماء بينهم"), why: "They were as Allah said: merciful among themselves." },
        { q: "Aishah could not tell Abu Bakr's weeping from Umar's.", tf: false, why: "She said: I could tell the weeping of Abu Bakr from the weeping of Umar." }
      ]
    },
    {
      slug: "hurrying",
      title: "He hurried to Sa'd",
      line: "The Prophet ﷺ hurried so fast that sandal straps broke.",
      facts: ["Sa'd's people carried him to their homes", "The Companions' sandal straps broke", "He feared the angels would wash Sa'd first"],
      source: siyar(1, 287, "Sa'd ibn Mu'adh", "Mahmud ibn Labid: when Sa'd's arm vein was hit and he grew weak, they moved him to a woman called Rufaydah, who treated the wounded. Whenever the Prophet ﷺ passed by him he would ask: how are you this evening? How are you this morning? On the night his people carried him to their homes of Banu Abd al-Ashhal, the Prophet ﷺ went out to him and hurried, until the straps of our sandals broke and our cloaks fell. When his companions told him, he said: I fear the angels will reach him before us and wash him as they washed Hanzalah. The people said: O Messenger of Allah, we have never carried a dead man lighter than him. He said: what keeps him from being light, when so many angels came down who had never come down before that day? They carried him with you.", "إني أخاف أن تسبقنا إليه الملائكة، فتغسله كما غسلت حنظلة"),
      difficulty: 3,
      questions: [
        { q: "Why did the Prophet ﷺ hurry to Sa'd's home?", a: "He feared the angels would reach him first", wrong: ["He was late for prayer", "A storm was coming", "Sa'd had called him"], why: "I fear the angels will reach him before us." },
        { q: "Which Companion had the angels washed before Sa'd?", a: "Hanzalah", wrong: ["Hamzah", "Mus'ab", "Ja'far"], why: "He said: as they washed Hanzalah." },
        { q: "What broke as the Companions hurried behind him?", a: "Their sandal straps", wrong: ["Their swords", "Their bows", "Their water skins"], source: siyar(1, 287, "Sa'd ibn Mu'adh", "Mahmud ibn Labid: when Sa'd's arm vein was hit and he grew weak, they moved him to a woman called Rufaydah, who treated the wounded. Whenever the Prophet ﷺ passed by him he would ask: how are you this evening? How are you this morning? On the night his people carried him to their homes of Banu Abd al-Ashhal, the Prophet ﷺ went out to him and hurried, until the straps of our sandals broke and our cloaks fell. When his companions told him, he said: I fear the angels will reach him before us and wash him as they washed Hanzalah. The people said: O Messenger of Allah, we have never carried a dead man lighter than him. He said: what keeps him from being light, when so many angels came down who had never come down before that day? They carried him with you.", "حتى تقطعت شسوع نعالنا، وسقطت أرديتنا"), why: "The straps of our sandals broke and our cloaks fell." },
        { q: "The Companions' cloaks fell as they hurried.", tf: true, source: siyar(1, 287, "Sa'd ibn Mu'adh", "Mahmud ibn Labid: when Sa'd's arm vein was hit and he grew weak, they moved him to a woman called Rufaydah, who treated the wounded. Whenever the Prophet ﷺ passed by him he would ask: how are you this evening? How are you this morning? On the night his people carried him to their homes of Banu Abd al-Ashhal, the Prophet ﷺ went out to him and hurried, until the straps of our sandals broke and our cloaks fell. When his companions told him, he said: I fear the angels will reach him before us and wash him as they washed Hanzalah. The people said: O Messenger of Allah, we have never carried a dead man lighter than him. He said: what keeps him from being light, when so many angels came down who had never come down before that day? They carried him with you.", "حتى تقطعت شسوع نعالنا، وسقطت أرديتنا"), why: "Our cloaks fell from us." }
      ]
    },
    {
      slug: "light-to-carry",
      title: "Lighter than anyone",
      line: "Sa'd's bier was light, for angels carried him too.",
      facts: ["The people said: we never carried anyone lighter", "Angels came down who had never come before", "They carried him with the people"],
      source: siyar(1, 287, "Sa'd ibn Mu'adh", "Mahmud ibn Labid: when Sa'd's arm vein was hit and he grew weak, they moved him to a woman called Rufaydah, who treated the wounded. Whenever the Prophet ﷺ passed by him he would ask: how are you this evening? How are you this morning? On the night his people carried him to their homes of Banu Abd al-Ashhal, the Prophet ﷺ went out to him and hurried, until the straps of our sandals broke and our cloaks fell. When his companions told him, he said: I fear the angels will reach him before us and wash him as they washed Hanzalah. The people said: O Messenger of Allah, we have never carried a dead man lighter than him. He said: what keeps him from being light, when so many angels came down who had never come down before that day? They carried him with you.", "لم يهبطوا قط قبل يومهم، قد حملوه معكم"),
      difficulty: 3,
      questions: [
        { q: "What did the people notice when they carried Sa'd's bier?", a: "It was very light", wrong: ["It was very heavy", "It broke", "It grew warm"], why: "They said: we have never carried a dead man lighter than him." },
        { q: "Why was Sa'd's bier so light?", a: "Angels carried him with them", wrong: ["He had grown thin", "The bier was small", "Many men carried it"], why: "Angels came down and carried him with you." },
        { q: "When had these angels come down before?", a: "Never before that day", wrong: ["At every funeral", "Every Friday", "Only in Makkah"], why: "They had never come down before that day." },
        { q: "Sa'd's bier was the heaviest the people ever carried.", tf: false, why: "They said they never carried a dead man lighter." }
      ]
    },
    {
      slug: "throne",
      title: "The Throne shook",
      line: "When Sa'd died, the Throne of the Most Merciful shook.",
      facts: ["The Prophet ﷺ said this himself.", "Jabir heard him say it.", "It shows how great Sa'd was with Allah."],
      source: hadith("bukhari", "3803", "Jabir ibn Abdullah", "Sahih", "I heard the Prophet ﷺ say: the Throne of the Most Merciful shook at the death of Sa'd ibn Mu'adh.", "The Throne of the Beneficent shook"),
      difficulty: 3,
      questions: [
        { q: "What shook when Sa'd ibn Mu'adh died?", a: "The Throne of the Most Merciful", wrong: ["The Kaaba", "Mount Uhud", "The mosque"], why: "The Prophet ﷺ said the Throne shook." },
        { q: "Who heard the Prophet ﷺ say this?", a: "Jabir ibn Abdullah", wrong: ["Abu Jahl", "Ka'b ibn Malik", "Abu Musa"], why: "Jabir narrated it in Bukhari 3803." },
        { q: "This shows Sa'd's high place with Allah.", tf: true, why: "Such honor was told of very few." }
      ]
    },
    {
      slug: "throne-rejoiced",
      title: "The Throne rejoiced",
      line: "The Throne shook out of joy for Sa'd, through many chains.",
      facts: ["Adh-Dhahabi: it came through very many chains", "An-Nadr ibn Shumayl: shook means rejoiced", "Jabir, Abu Sa'id and others narrated it"],
      source: siyar(1, 292, "Sa'd ibn Mu'adh", "The handkerchiefs of Sa'd ibn Mu'adh in Paradise are better than what you see. The words of the Prophet ﷺ, the Throne shook at the death of Sa'd out of joy for him, have come to us through very many chains, and it is firmly established that the Prophet ﷺ said of a cloak they admired: the handkerchiefs of Sa'd ibn Mu'adh in Paradise are better than this. Abu Sa'id narrated: the Throne shook at the death of Sa'd ibn Mu'adh.", "إن العرش اهتز لموت سعد فرحا به"),
      difficulty: 4,
      questions: [
        { q: "Why did the Throne shake at Sa'd's death?", a: "Out of joy for him", wrong: ["Out of anger", "From an earthquake", "From a storm"], why: "The Throne shook at the death of Sa'd out of joy for him." },
        { q: "What does an-Nadr ibn Shumayl say the word for shook means?", a: "It rejoiced", wrong: ["It fell", "It cried", "It froze"], source: siyar(1, 293, "Sa'd ibn Mu'adh", "An-Nadr ibn Shumayl, an imam of the Arabic language, said: ihtazza, it shook, means it rejoiced. Jabir, Rumaythah and others narrated from the Prophet ﷺ: the Throne of the Most Merciful shook for him, meaning for Sa'd ibn Mu'adh.", "اهتز: فرح"), why: "An-Nadr said: ihtazza means rejoiced." },
        { q: "Who was an-Nadr ibn Shumayl?", a: "An imam of the Arabic language", wrong: ["A governor of Sham", "A man of Badr", "A judge of Kufa"], source: siyar(1, 293, "Sa'd ibn Mu'adh", "An-Nadr ibn Shumayl, an imam of the Arabic language, said: ihtazza, it shook, means it rejoiced. Jabir, Rumaythah and others narrated from the Prophet ﷺ: the Throne of the Most Merciful shook for him, meaning for Sa'd ibn Mu'adh.", "وهو إمام أهل اللغة"), why: "Adh-Dhahabi calls him the imam of the people of language." },
        { q: "Adh-Dhahabi says the Throne report came through just one chain.", tf: false, source: siyar(1, 292, "Sa'd ibn Mu'adh", "The handkerchiefs of Sa'd ibn Mu'adh in Paradise are better than what you see. The words of the Prophet ﷺ, the Throne shook at the death of Sa'd out of joy for him, have come to us through very many chains, and it is firmly established that the Prophet ﷺ said of a cloak they admired: the handkerchiefs of Sa'd ibn Mu'adh in Paradise are better than this. Abu Sa'id narrated: the Throne shook at the death of Sa'd ibn Mu'adh.", "وقد تواتر"), why: "He says it came through very many chains." }
      ]
    },
    {
      slug: "usayd-wept",
      title: "No tears after Sa'd",
      line: "Usayd said he should weep for no one after Sa'd.",
      facts: ["Usayd ibn Hudayr wept when his wife died", "Aishah asked why he wept", "He recalled the Throne shaking for Sa'd"],
      source: siyar(1, 285, "Sa'd ibn Mu'adh", "Usayd said: it is right for me not to weep for anyone after Sa'd ibn Mu'adh, for I heard the Messenger of Allah ﷺ say what he said. She said: what did you hear? He said: he said: the Throne shook at the death of Sa'd ibn Mu'adh. Aishah said: the Messenger of Allah ﷺ, Abu Bakr and Umar came to Sa'd ibn Mu'adh as he was dying, in the tent the Messenger of Allah ﷺ had pitched for him", "ليحق لي أن لا أبكي على أحد بعد سعد بن معاذ"),
      difficulty: 4,
      questions: [
        { q: "What news made Usayd ibn Hudayr cover his face and weep?", a: "His wife had died", wrong: ["His son had died", "A battle was lost", "His house had burned"], source: siyar(1, 284, "Sa'd ibn Mu'adh", "Aishah said: on the day of the Trench I went out following the people, and I heard the ground behind me. It was Sa'd, with his nephew al-Harith ibn Aws carrying his shield. Sa'd passed in armor that left his arms and legs out, and he was one of the tallest and biggest of people. Aishah also said: we were coming back from Makkah, and Usayd ibn Hudayr was told that his wife had died, so he covered his face and wept. I said: may Allah forgive you, you weep for a woman, while you are the companion of the Messenger of Allah ﷺ?", "فنعوا له امرأته، فتقنع يبكي"), why: "They told him his wife had died, so he covered his face and wept." },
        { q: "Where was the group coming back from when Usayd wept?", a: "Makkah", wrong: ["Khaybar", "Tabuk", "Ta'if"], source: siyar(1, 284, "Sa'd ibn Mu'adh", "Aishah said: on the day of the Trench I went out following the people, and I heard the ground behind me. It was Sa'd, with his nephew al-Harith ibn Aws carrying his shield. Sa'd passed in armor that left his arms and legs out, and he was one of the tallest and biggest of people. Aishah also said: we were coming back from Makkah, and Usayd ibn Hudayr was told that his wife had died, so he covered his face and wept. I said: may Allah forgive you, you weep for a woman, while you are the companion of the Messenger of Allah ﷺ?", "قافلين من مكة"), why: "We were coming back from Makkah." },
        { q: "After whom did Usayd say he should weep for no one?", a: "Sa'd ibn Mu'adh", wrong: ["Hamzah", "Mus'ab", "His father"], why: "It is right for me not to weep for anyone after Sa'd ibn Mu'adh." },
        { q: "Usayd recalled that the Throne shook at Sa'd's death.", tf: true, source: siyar(1, 285, "Sa'd ibn Mu'adh", "Usayd said: it is right for me not to weep for anyone after Sa'd ibn Mu'adh, for I heard the Messenger of Allah ﷺ say what he said. She said: what did you hear? He said: he said: the Throne shook at the death of Sa'd ibn Mu'adh. Aishah said: the Messenger of Allah ﷺ, Abu Bakr and Umar came to Sa'd ibn Mu'adh as he was dying, in the tent the Messenger of Allah ﷺ had pitched for him", "لقد اهتز العرش لوفاة سعد بن معاذ"), why: "He heard the Prophet ﷺ say the Throne shook at Sa'd's death." }
      ]
    },
    {
      slug: "hardest-loss",
      title: "The hardest loss",
      line: "After the Prophet ﷺ and his two companions, no loss was harder.",
      facts: ["Aishah said it of Sa'd ibn Mu'adh", "No loss was harder on the Muslims", "Only the Prophet ﷺ and his two companions came first"],
      source: siyar(1, 296, "Sa'd ibn Mu'adh", "Aishah said: no one's loss was harder on the Muslims, after the Prophet ﷺ and his two companions, than the loss of Sa'd ibn Mu'adh. Al-Husayn, of the family of Sa'd: Sa'd was white, tall, handsome, with a fine face, large eyes and a fine beard, and he lived thirty-seven years.", "أحد أشد فقدا على المسلمين بعد النبي -صلى الله عليه وسلم- وصاحبيه"),
      difficulty: 3,
      questions: [
        { q: "Who said no loss was harder on the Muslims than Sa'd's?", a: "Aishah", wrong: ["Umm Salamah", "Hafsah", "Fatimah"], why: "Aishah said it." },
        { q: "Whose loss did Aishah call the hardest after the Prophet ﷺ and his two companions?", a: "Sa'd ibn Mu'adh's", wrong: ["Hamzah's", "Ja'far's", "Mus'ab's"], why: "No one's loss was harder on the Muslims than Sa'd ibn Mu'adh's." },
        { q: "Aishah put Sa'd's loss right after the Prophet ﷺ and his two companions.", tf: true, why: "After the Prophet ﷺ and his two companions, no loss was harder." }
      ]
    },
    {
      slug: "died-at-37",
      title: "Gone at thirty-seven",
      line: "Sa'd died young, at thirty-seven, and was buried at al-Baqi.",
      facts: ["He was thirty-seven years old", "The Prophet ﷺ prayed over him", "He was buried at al-Baqi"],
      source: siyar(1, 290, "Sa'd ibn Mu'adh", "He was shot on the day of the Trench in the year five of the Hijrah and died from that arrow, and he was then thirty-seven years old. The Messenger of Allah ﷺ prayed the funeral prayer over him, and he was buried at al-Baqi.", "وهو يومئذ ابن سبع وثلاثين سنة"),
      difficulty: 2,
      questions: [
        { q: "How old was Sa'd ibn Mu'adh when he died?", a: "Thirty-seven", wrong: ["Twenty-five", "Fifty", "Sixty-three"], why: "He was then thirty-seven years old." },
        { q: "Who led the funeral prayer for Sa'd ibn Mu'adh?", a: "The Messenger of Allah ﷺ", wrong: ["Abu Bakr", "Umar", "Usayd ibn Hudayr"], source: siyar(1, 290, "Sa'd ibn Mu'adh", "He was shot on the day of the Trench in the year five of the Hijrah and died from that arrow, and he was then thirty-seven years old. The Messenger of Allah ﷺ prayed the funeral prayer over him, and he was buried at al-Baqi.", "فصلى عليه رسول الله -صلى الله عليه وسلم- ودفن بالبقيع"), why: "The Messenger of Allah ﷺ prayed over him." },
        { q: "Where was Sa'd ibn Mu'adh buried?", a: "Al-Baqi", wrong: ["Uhud", "Quba", "Makkah"], source: siyar(1, 290, "Sa'd ibn Mu'adh", "He was shot on the day of the Trench in the year five of the Hijrah and died from that arrow, and he was then thirty-seven years old. The Messenger of Allah ﷺ prayed the funeral prayer over him, and he was buried at al-Baqi.", "فصلى عليه رسول الله -صلى الله عليه وسلم- ودفن بالبقيع"), why: "He was buried at al-Baqi." },
        { q: "Sa'd ibn Mu'adh was white, tall and handsome.", tf: true, source: siyar(1, 296, "Sa'd ibn Mu'adh", "Aishah said: no one's loss was harder on the Muslims, after the Prophet ﷺ and his two companions, than the loss of Sa'd ibn Mu'adh. Al-Husayn, of the family of Sa'd: Sa'd was white, tall, handsome, with a fine face, large eyes and a fine beard, and he lived thirty-seven years.", "كان سعد أبيض، طوالا، جميلا، حسن الوجه"), why: "Sa'd was white, tall and handsome, with a fine face." }
      ]
    },
    {
      slug: "handkerchiefs",
      title: "Softer than silk",
      line: "Sa'd's handkerchiefs in Paradise are softer than silk.",
      facts: ["Someone gave the Prophet ﷺ a silk cloth.", "The companions touched it and loved its softness.", "He said Sa'd's handkerchiefs in Paradise are better."],
      source: hadith("bukhari", "3802", "Al-Bara ibn Azib", "Sahih", "A silk cloth was given to the Prophet ﷺ and his companions admired its softness. He said: you admire its softness? The handkerchiefs of Sa'd ibn Mu'adh in Paradise are better and softer.", "are better and softer than it"),
      difficulty: 3,
      questions: [
        { q: "What did the companions admire?", a: "A soft silk cloth", wrong: ["A golden sword", "A fast horse", "A big house"], why: "They touched it and loved its softness." },
        { q: "What of Sa'd's is better in Paradise?", a: "His handkerchiefs", wrong: ["His sword", "His house", "His camel"], why: "Even his handkerchiefs there are better and softer." },
        { q: "The best things of this world are small next to Paradise.", tf: true, why: "Even a handkerchief there beats fine silk here." }
      ]
    },
    {
      slug: "his-grandson",
      title: "You look like Sa'd",
      line: "Anas wept when he met Sa'd's grandson Waqid.",
      facts: ["Waqid ibn Amr was Sa'd's grandson", "Anas told him: you resemble Sa'd", "Anas wept as he remembered Sa'd"],
      source: hadith("tirmidhi", "1723", "Waqid ibn Amr ibn Sa'd ibn Mu'adh", "Sahih", "Waqid ibn Amr ibn Sa'd ibn Mu'adh went to Anas ibn Malik, who asked who he was. When Waqid told him, Anas wept and said: you resemble Sa'd. Sa'd was one of the greatest and tallest of people.", "was one of the greatest people, and of the tallest"),
      difficulty: 3,
      questions: [
        { q: "Who was Waqid ibn Amr to Sa'd ibn Mu'adh?", a: "His grandson", wrong: ["His brother", "His nephew", "His teacher"], why: "Waqid was the son of Amr, the son of Sa'd ibn Mu'adh." },
        { q: "What did Anas tell Waqid?", a: "You resemble Sa'd", wrong: ["You are late", "You are a poet", "You are from Makkah"], why: "He said: you resemble Sa'd." },
        { q: "What did Anas do when he learned who Waqid was?", a: "He wept", wrong: ["He laughed", "He left", "He stood silent"], why: "So he began to cry." },
        { q: "Anas said Sa'd was one of the tallest of people.", tf: true, why: "Sa'd was one of the greatest people, and of the tallest." }
      ]
    },
    {
      slug: "his-children",
      title: "His children",
      line: "Sa'd left two sons, Abdullah and Amr.",
      facts: ["Sa'd had two sons", "Their names were Abdullah and Amr", "Amr had nine children"],
      source: siyar(1, 297, "Sa'd ibn Mu'adh", "Sa'd had two sons, Abdullah and Amr, and Amr had nine children.", "كان لسعد من الولد: عبد الله، وعمرو، فكان لعمرو تسعة أولاد"),
      difficulty: 2,
      questions: [
        { q: "How many sons did Sa'd ibn Mu'adh have?", a: "Two", wrong: ["One", "Five", "Nine"], why: "Sa'd had two sons, Abdullah and Amr." },
        { q: "Which son of Sa'd ibn Mu'adh had nine children?", a: "Amr", wrong: ["Abdullah", "Waqid", "Al-Harith"], why: "Amr had nine children." },
        { q: "How many children did Amr ibn Sa'd have?", a: "Nine", wrong: ["Two", "Four", "Twelve"], why: "Amr had nine children." },
        { q: "One of Sa'd ibn Mu'adh's sons was named Abdullah.", tf: true, why: "His sons were Abdullah and Amr." }
      ]
    }
  ]
};

// Abdur-Rahman ibn Awf: an early Muslim from Makkah who started again with nothing in Madinah, grew rich, and
// stayed humble.
const ABDUR_RAHMAN: DeepUnit = {
  key: "abdur-rahman",
  topicId: "sahabah",
  branchId: "sahabi-abdur-rahman-ibn-awf",
  branch: { title: "Abdur-Rahman ibn Awf", description: "The Muhajir who asked only for the market, grew rich, and wept that he might have his reward in this world." },
  name: "Abdur-Rahman ibn Awf",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "his-name",
      title: "Abu Muhammad of Banu Zuhrah",
      line: "Abdur-Rahman ibn Awf was of Banu Zuhrah, a clan of Quraysh.",
      facts: ["His kunya was Abu Muhammad", "One of the ten promised Paradise", "One of the six of the shura"],
      source: siyar(1, 68, "Abdur-Rahman ibn Awf", "Adh-Dhahabi begins the life of Abdur-Rahman ibn Awf ibn Abd Awf of Banu Zuhrah of Quraysh, Abu Muhammad: one of the ten, one of the six of the shura, one of the first Muslims who fought at Badr, and one of the eight who hurried to Islam first. Ibn Abbas, Ibn Umar, Anas ibn Malik and his sons Ibrahim, Humayd, Abu Salamah, Amr and Mus'ab narrated from him. Bukhari and Muslim both have two of his hadith, and Bukhari has five more alone.", "أحد العشرة، وأحد الستة أهل الشورى"),
      difficulty: 1,
      questions: [
        { q: "What was Abdur-Rahman ibn Awf's kunya?", a: "Abu Muhammad", wrong: ["Abu Abdullah", "Abu Hafs", "Abu Ishaq"], source: siyar(1, 68, "Abdur-Rahman ibn Awf", "Adh-Dhahabi begins the life of Abdur-Rahman ibn Awf ibn Abd Awf of Banu Zuhrah of Quraysh, Abu Muhammad: one of the ten, one of the six of the shura, one of the first Muslims who fought at Badr, and one of the eight who hurried to Islam first. Ibn Abbas, Ibn Umar, Anas ibn Malik and his sons Ibrahim, Humayd, Abu Salamah, Amr and Mus'ab narrated from him. Bukhari and Muslim both have two of his hadith, and Bukhari has five more alone.", "بن مرة بن كعب بن لؤي، أبو محمد"), why: "Adh-Dhahabi calls him Abu Muhammad." },
        { q: "Which clan of Quraysh was Abdur-Rahman from?", a: "Banu Zuhrah", wrong: ["Banu Hashim", "Banu Umayyah", "Banu Makhzum"], source: siyar(1, 68, "Abdur-Rahman ibn Awf", "Adh-Dhahabi begins the life of Abdur-Rahman ibn Awf ibn Abd Awf of Banu Zuhrah of Quraysh, Abu Muhammad: one of the ten, one of the six of the shura, one of the first Muslims who fought at Badr, and one of the eight who hurried to Islam first. Ibn Abbas, Ibn Umar, Anas ibn Malik and his sons Ibrahim, Humayd, Abu Salamah, Amr and Mus'ab narrated from him. Bukhari and Muslim both have two of his hadith, and Bukhari has five more alone.", "وأحد السابقين البدريين، القرشي، الزهري"), why: "Adh-Dhahabi calls him al-Qurashi az-Zuhri." },
        { q: "Abdur-Rahman was one of the ten promised Paradise.", tf: true, why: "Adh-Dhahabi: one of the ten." },
        { q: "Abdur-Rahman was one of the six of the shura.", tf: true, why: "Adh-Dhahabi: one of the six people of the shura." }
      ]
    },
    {
      slug: "born-after-the-elephant",
      title: "Born ten years after the Elephant",
      line: "Abdur-Rahman was born ten years after the Year of the Elephant.",
      facts: ["The Prophet ﷺ was born in the Year of the Elephant", "So Abdur-Rahman was about ten years younger", "His mother was ash-Shifa bint Awf"],
      source: siyar(1, 74, "Abdur-Rahman ibn Awf", "Al-Mada'ini: Abdur-Rahman was born ten years after the Year of the Elephant. His mother was ash-Shifa bint Awf of Banu Zuhrah, as a group said. Abdur-Rahman ibn Awf said: my name was Abd Amr, and when I became Muslim the Messenger of Allah ﷺ named me Abdur-Rahman.", "ولد عبد الرحمن بعد عام الفيل بعشر سنين"),
      difficulty: 1,
      questions: [
        { q: "When was Abdur-Rahman born, says al-Mada'ini?", a: "Ten years after the Year of the Elephant", wrong: ["In the Year of the Elephant", "Ten years before the Elephant", "In the year of the hijrah"], why: "Al-Mada'ini: ten years after the Year of the Elephant." },
        { q: "Who was Abdur-Rahman's mother, as a group said?", a: "Ash-Shifa bint Awf", wrong: ["Safiyyah bint Abd al-Muttalib", "Sumayyah bint Khayyat", "Umm Ayman"], source: siyar(1, 74, "Abdur-Rahman ibn Awf", "Al-Mada'ini: Abdur-Rahman was born ten years after the Year of the Elephant. His mother was ash-Shifa bint Awf of Banu Zuhrah, as a group said. Abdur-Rahman ibn Awf said: my name was Abd Amr, and when I became Muslim the Messenger of Allah ﷺ named me Abdur-Rahman.", "وأم عبد الرحمن: هي الشفاء بنت عوف"), why: "His mother was ash-Shifa bint Awf of Banu Zuhrah." },
        { q: "Abdur-Rahman was older than the Prophet ﷺ.", tf: false, why: "He was born ten years after the Year of the Elephant, the year of the Prophet's ﷺ birth." }
      ]
    },
    {
      slug: "a-new-name",
      title: "From Abd Amr to Abdur-Rahman",
      line: "His old name was Abd Amr; he ﷺ renamed him Abdur-Rahman.",
      facts: ["Some said his old name was Abd al-Ka'bah", "He was renamed when he became Muslim", "Abdur-Rahman means servant of the Most Merciful"],
      source: siyar(1, 74, "Abdur-Rahman ibn Awf", "Al-Mada'ini: Abdur-Rahman was born ten years after the Year of the Elephant. His mother was ash-Shifa bint Awf of Banu Zuhrah, as a group said. Abdur-Rahman ibn Awf said: my name was Abd Amr, and when I became Muslim the Messenger of Allah ﷺ named me Abdur-Rahman.", "فلما أسلمت سماني رسول الله -صلى الله عليه وسلم- عبد الرحمن"),
      difficulty: 1,
      questions: [
        { q: "What was Abdur-Rahman's name before Islam?", a: "Abd Amr", wrong: ["Abd Shams", "Abd al-Uzza", "Abd Manat"], why: "He said: my name was Abd Amr." },
        { q: "Who gave him the name Abdur-Rahman?", a: "The Messenger of Allah ﷺ", wrong: ["His father Awf", "Abu Bakr", "Umar"], why: "When I became Muslim, the Messenger of Allah ﷺ named me Abdur-Rahman." },
        { q: "What other old name do some give Abdur-Rahman?", a: "Abd al-Ka'bah", wrong: ["Abd al-Lat", "Abd Yaghuth", "Abd Wadd"], source: siyar(1, 69, "Abdur-Rahman ibn Awf", "In the Musnad of Baqi ibn Makhlad he has sixty-five hadith. In the Jahiliyyah his name was Abd Amr, and some say Abd al-Ka'bah, so the Prophet ﷺ named him Abdur-Rahman. Jubayr ibn Mut'im, Jabir ibn Abdullah and al-Miswar ibn Makhramah also narrated from him. He came to al-Jabiyah with Umar and led the right wing, and at the turn back from Sargh he led the left wing.", "وقيل: عبد الكعبة"), why: "Adh-Dhahabi: and it is said, Abd al-Ka'bah." },
        { q: "Abdur-Rahman was given his new name when he became Muslim.", tf: true, why: "When I became Muslim, he ﷺ named me Abdur-Rahman." }
      ]
    },
    {
      slug: "one-of-eight",
      title: "One of the first eight",
      line: "Abdur-Rahman was one of the eight who hurried first to Islam.",
      facts: ["Abu Bakr called him to Islam", "With him came Uthman, az-Zubayr, Talhah and Sa'd", "He was later at Badr"],
      source: siyar(1, 68, "Abdur-Rahman ibn Awf", "Adh-Dhahabi begins the life of Abdur-Rahman ibn Awf ibn Abd Awf of Banu Zuhrah of Quraysh, Abu Muhammad: one of the ten, one of the six of the shura, one of the first Muslims who fought at Badr, and one of the eight who hurried to Islam first. Ibn Abbas, Ibn Umar, Anas ibn Malik and his sons Ibrahim, Humayd, Abu Salamah, Amr and Mus'ab narrated from him. Bukhari and Muslim both have two of his hadith, and Bukhari has five more alone.", "وهو أحد الثمانية الذين بادروا إلى الإسلام"),
      difficulty: 2,
      questions: [
        { q: "Abdur-Rahman was one of how many who hurried first to Islam?", a: "Eight", wrong: ["Three", "Forty", "Seventy"], why: "Adh-Dhahabi: one of the eight who hurried to Islam." },
        { q: "At whose hands did Abdur-Rahman become Muslim, says Ibn Ishaq?", a: "Abu Bakr", wrong: ["Umar", "Hamzah", "Ali"], source: siyar(1, 45, "Az-Zubayr ibn al-Awwam", "Urwah: Az-Zubayr came with his sword, and the Prophet ﷺ said: what is wrong? He said: I was told you had been seized. He ﷺ said: and what would you have done? He said: I would have struck with it whoever seized you. So he ﷺ made dua for him and for his sword. Hisham from Urwah: az-Zubayr was tall; his feet drew lines on the ground when he rode. Ibn Ishaq: az-Zubayr, Uthman, Talhah, Abdur-Rahman and Sa'd became Muslim at the hands of Abu Bakr.", "على يد أبي بكر"), why: "Ibn Ishaq: az-Zubayr, Uthman, Talhah, Abdur-Rahman and Sa'd, at the hands of Abu Bakr." },
        { q: "Who became Muslim with Abdur-Rahman through Abu Bakr?", a: "Uthman, az-Zubayr, Talhah and Sa'd", wrong: ["Abu Jahl and Abu Lahab", "Khalid and Amr", "Hamzah and Abbas"], source: siyar(1, 45, "Az-Zubayr ibn al-Awwam", "Urwah: Az-Zubayr came with his sword, and the Prophet ﷺ said: what is wrong? He said: I was told you had been seized. He ﷺ said: and what would you have done? He said: I would have struck with it whoever seized you. So he ﷺ made dua for him and for his sword. Hisham from Urwah: az-Zubayr was tall; his feet drew lines on the ground when he rode. Ibn Ishaq: az-Zubayr, Uthman, Talhah, Abdur-Rahman and Sa'd became Muslim at the hands of Abu Bakr.", "على يد أبي بكر"), why: "Ibn Ishaq names these five together." },
        { q: "Abdur-Rahman became Muslim only after the Conquest of Makkah.", tf: false, why: "He was one of the first eight to Islam." }
      ]
    },
    {
      slug: "how-he-looked",
      title: "Tall, fair and broad-shouldered",
      line: "Abdur-Rahman was tall and fair, with broad shoulders.",
      facts: ["His hair fell below his ears", "He had a long neck", "He did not dye his white hair"],
      source: siyar(1, 75, "Abdur-Rahman ibn Awf", "Sahlah bint Asim: Abdur-Rahman ibn Awf was fair, with wide eyes, long lashes and a high nose, his hair fell below his ears, he had a long neck and broad shoulders. Ibn Ishaq: he lost his front teeth and limped; he was struck at Uhud and wounded twenty times, some in his leg, so he limped. Ya'qub ibn Utbah: he was tall, handsome, with soft skin, and did not dye his white hair. Ibrahim ibn Abdur-Rahman: we were travelling with Uthman on the road to Makkah when he saw Abdur-Rahman and said: no one can claim to be ahead of this old man in the two hijrahs.", "كان عبد الرحمن بن عوف أبيض، أعين، أهدب الأشفار"),
      difficulty: 2,
      questions: [
        { q: "How does Sahlah bint Asim describe his skin?", a: "Fair", wrong: ["Very dark", "Red from the sun", "Yellow"], why: "Sahlah: Abdur-Rahman was fair." },
        { q: "What does Sahlah say about his shoulders?", a: "They were broad", wrong: ["They were narrow", "One was higher", "They were bent"], source: siyar(1, 75, "Abdur-Rahman ibn Awf", "Sahlah bint Asim: Abdur-Rahman ibn Awf was fair, with wide eyes, long lashes and a high nose, his hair fell below his ears, he had a long neck and broad shoulders. Ibn Ishaq: he lost his front teeth and limped; he was struck at Uhud and wounded twenty times, some in his leg, so he limped. Ya'qub ibn Utbah: he was tall, handsome, with soft skin, and did not dye his white hair. Ibrahim ibn Abdur-Rahman: we were travelling with Uthman on the road to Makkah when he saw Abdur-Rahman and said: no one can claim to be ahead of this old man in the two hijrahs.", "له جمة أسفل من أذنيه، أعنق، ضخم الكتفين"), why: "Long neck, broad shoulders." },
        { q: "What did Abdur-Rahman not do with his white hair?", a: "He did not dye it", wrong: ["He did not comb it", "He did not cut it", "He did not cover it"], source: siyar(1, 75, "Abdur-Rahman ibn Awf", "Sahlah bint Asim: Abdur-Rahman ibn Awf was fair, with wide eyes, long lashes and a high nose, his hair fell below his ears, he had a long neck and broad shoulders. Ibn Ishaq: he lost his front teeth and limped; he was struck at Uhud and wounded twenty times, some in his leg, so he limped. Ya'qub ibn Utbah: he was tall, handsome, with soft skin, and did not dye his white hair. Ibrahim ibn Abdur-Rahman: we were travelling with Uthman on the road to Makkah when he saw Abdur-Rahman and said: no one can claim to be ahead of this old man in the two hijrahs.", "لا يغير شيبه"), why: "Ya'qub ibn Utbah: he did not change his white hair." },
        { q: "Ya'qub ibn Utbah says Abdur-Rahman was short.", tf: false, why: "He says he was a tall man with a handsome face." }
      ]
    },
    {
      slug: "both-hijrahs",
      title: "Both hijrahs",
      line: "No one was ahead of him in both hijrahs, said Uthman.",
      facts: ["He went to Abyssinia", "Then he went to Madinah", "Uthman said it on the road to Makkah"],
      source: siyar(1, 75, "Abdur-Rahman ibn Awf", "Sahlah bint Asim: Abdur-Rahman ibn Awf was fair, with wide eyes, long lashes and a high nose, his hair fell below his ears, he had a long neck and broad shoulders. Ibn Ishaq: he lost his front teeth and limped; he was struck at Uhud and wounded twenty times, some in his leg, so he limped. Ya'qub ibn Utbah: he was tall, handsome, with soft skin, and did not dye his white hair. Ibrahim ibn Abdur-Rahman: we were travelling with Uthman on the road to Makkah when he saw Abdur-Rahman and said: no one can claim to be ahead of this old man in the two hijrahs.", "ما يستطيع أحد أن يعتد على هذا الشيخ فضلا في الهجرتين جميعا"),
      difficulty: 2,
      questions: [
        { q: "Who said no one was ahead of Abdur-Rahman in the two hijrahs?", a: "Uthman", wrong: ["Abu Jahl", "Mu'awiyah", "Abu Sufyan"], why: "Uthman said it when he saw him on the road to Makkah." },
        { q: "Which are the two hijrahs Abdur-Rahman made?", a: "To Abyssinia and to Madinah", wrong: ["To Ta'if and to Yemen", "To Sham and to Iraq", "To Egypt and to Persia"], why: "The first Muslims went to Abyssinia, then to Madinah." },
        { q: "Where was Uthman when he praised Abdur-Rahman's two hijrahs?", a: "On the road to Makkah", wrong: ["In the mosque of Madinah", "At Badr", "In Sham"], why: "Ibrahim: we were travelling with Uthman on the road to Makkah." }
      ]
    },
    {
      slug: "brother",
      title: "A brother in Madinah",
      line: "In Madinah, the Prophet ﷺ made Sa'd ibn ar-Rabi his brother.",
      facts: ["Sa'd ibn ar-Rabi was a rich man of the Ansar.", "He offered Abdur-Rahman half of all he owned.", "This was the brotherhood of the Muhajirun and the Ansar."],
      source: hadith("bukhari", "3781", "Anas ibn Malik", "Sahih", "When Abdur-Rahman ibn Awf came to us, the Prophet ﷺ made him a brother of Sa'd ibn ar-Rabi, a rich man, who said: I will divide my property into two halves between me and you.", "I will divide my property into two parts between me and you"),
      difficulty: 2,
      questions: [
        { q: "Who became Abdur-Rahman's brother in Madinah?", a: "Sa'd ibn ar-Rabi", wrong: ["Sa'd ibn Mu'adh", "Abu Bakr", "Bilal"], why: "The Prophet ﷺ joined them as brothers." },
        { q: "What did Sa'd ibn ar-Rabi offer him?", a: "Half of his property", wrong: ["A horse", "Nothing", "A job"], why: "I will divide my property between me and you." },
        { q: "Sa'd ibn ar-Rabi was from the Ansar.", tf: true, why: "He was a rich man of the Ansar of Madinah." }
      ]
    },
    {
      slug: "market",
      title: "\"Show me the market\"",
      line: "Abdur-Rahman said: Allah bless your wealth. Show me the market.",
      facts: ["He did not take his brother's wealth.", "He traded and came back with butter and dried yogurt.", "He earned his own living from his first day."],
      source: hadith("bukhari", "2049", "Anas ibn Malik", "Sahih", "Abdur-Rahman said: may Allah bless you in your family and your property. Show me the market. He did not come back until he had earned some dried yogurt and butter.", "Show me the market"),
      difficulty: 2,
      questions: [
        { q: "What did Abdur-Rahman ask his new brother for?", a: "The way to the market", wrong: ["Half his money", "A house", "A camel"], why: "He said: show me the market." },
        { q: "What did he bring home from the market?", a: "Dried yogurt and butter", wrong: ["Gold coins", "A sheep", "Silk"], why: "His first profit from trading." },
        { q: "Abdur-Rahman took half of Sa'd's wealth.", tf: false, why: "He made dua for him and went to trade instead." }
      ]
    },
    {
      slug: "wedding",
      title: "Even with one sheep",
      line: "At his wedding: hold a walimah, even with one sheep.",
      facts: ["He married a woman of the Ansar.", "Her mahr was gold the weight of a date stone.", "The Prophet ﷺ made dua for barakah for him."],
      source: hadith("bukhari", "5155", "Anas ibn Malik", "Sahih", "The Prophet ﷺ saw traces of yellow scent on Abdur-Rahman and asked about it. He said: I married a woman for gold the weight of a date stone. He said: may Allah bless you. Offer a wedding feast, even with one sheep.", "Offer a wedding banquet even with one sheep"),
      difficulty: 3,
      questions: [
        { q: "How did the Prophet ﷺ know he had married?", a: "He saw yellow scent on him", wrong: ["Someone wrote a letter", "He heard drums", "Abdur-Rahman shouted it"], why: "He saw the traces of yellow perfume." },
        { q: "What mahr did Abdur-Rahman give?", a: "Gold the weight of a date stone", wrong: ["A hundred camels", "A house", "Nothing"], why: "Gold equal to the weight of a date stone." },
        { q: "What did the Prophet ﷺ tell him to do?", a: "Give a walimah, even with one sheep", wrong: ["Keep it secret", "Leave Madinah", "Give away his gold"], why: "A wedding feast, even with one sheep." }
      ]
    },
    {
      slug: "badr",
      title: "Two boys at Badr",
      line: "At Badr, two Ansari boys asked him: where is Abu Jahl?",
      facts: ["Abu Jahl insulted the Prophet ﷺ.", "Abdur-Rahman pointed him out.", "The two boys were both named Mu'adh."],
      source: hadith("bukhari", "3141", "Abdur-Rahman ibn Awf", "Sahih", "At Badr I saw two young Ansari boys beside me. Each asked: uncle, do you know Abu Jahl? I heard he insults the Messenger of Allah ﷺ. When I pointed him out, they both went for him.", "saw two young Ansari boys"),
      difficulty: 3,
      questions: [
        { q: "Who asked Abdur-Rahman about Abu Jahl at Badr?", a: "Two young Ansari boys", wrong: ["Two old men", "Two Makkan leaders", "Two women"], why: "Each one asked him on his own." },
        { q: "Why did the boys look for Abu Jahl?", a: "He insulted the Prophet ﷺ", wrong: ["He owed them money", "He was their uncle", "He was lost"], why: "They heard he abused the Messenger of Allah ﷺ." },
        { q: "What was the name of both boys?", a: "Mu'adh", wrong: ["Ali", "Zayd", "Anas"], why: "Mu'adh ibn Afra and Mu'adh ibn Amr ibn al-Jamuh." }
      ]
    },
    {
      slug: "twenty-wounds",
      title: "Twenty wounds at Uhud",
      line: "At Uhud Abdur-Rahman was wounded twenty times and limped after.",
      facts: ["He lost his front teeth", "Some wounds were in his leg", "He stood firm on that hard day"],
      source: siyar(1, 75, "Abdur-Rahman ibn Awf", "Sahlah bint Asim: Abdur-Rahman ibn Awf was fair, with wide eyes, long lashes and a high nose, his hair fell below his ears, he had a long neck and broad shoulders. Ibn Ishaq: he lost his front teeth and limped; he was struck at Uhud and wounded twenty times, some in his leg, so he limped. Ya'qub ibn Utbah: he was tall, handsome, with soft skin, and did not dye his white hair. Ibrahim ibn Abdur-Rahman: we were travelling with Uthman on the road to Makkah when he saw Abdur-Rahman and said: no one can claim to be ahead of this old man in the two hijrahs.", "وجرح عشرين جراحة، بعضها في رجله فعرج"),
      difficulty: 2,
      questions: [
        { q: "How many wounds did Abdur-Rahman get at Uhud, says Ibn Ishaq?", a: "Twenty", wrong: ["Two", "Seventy", "Five"], why: "He was wounded twenty times." },
        { q: "Why did Abdur-Rahman limp?", a: "He was wounded in his leg at Uhud", wrong: ["He fell from a camel", "He was born that way", "He was old"], why: "Some of his wounds were in his leg, so he limped." },
        { q: "What did Abdur-Rahman lose at Uhud?", a: "His front teeth", wrong: ["His eye", "His hand", "His horse"], why: "Ibn Ishaq: he lost his front teeth at Uhud." }
      ]
    },
    {
      slug: "badr-and-the-tree",
      title: "Badr and the tree",
      line: "He was of Badr and of those who pledged under the tree.",
      facts: ["The people of Badr were told: do what you wish", "Allah was pleased with those under the tree", "The Prophet ﷺ said he is in Paradise"],
      source: siyar(1, 78, "Abdur-Rahman ibn Awf", "Among his virtues: the Prophet ﷺ bore witness that he is in Paradise, and he is of the people of Badr to whom it was said: do what you wish. He is of the people of this verse: Allah was pleased with the believers when they pledged to you under the tree (48:18). And the Messenger of Allah ﷺ prayed behind him.", "وأنه من أهل بدر الذين قيل لهم"),
      difficulty: 3,
      questions: [
        { q: "Which pledge was Abdur-Rahman part of?", a: "The pledge under the tree", wrong: ["The first pledge of al-Aqabah only", "The pledge to Abu Jahl", "No pledge at all"], source: siyar(1, 78, "Abdur-Rahman ibn Awf", "Among his virtues: the Prophet ﷺ bore witness that he is in Paradise, and he is of the people of Badr to whom it was said: do what you wish. He is of the people of this verse: Allah was pleased with the believers when they pledged to you under the tree (48:18). And the Messenger of Allah ﷺ prayed behind him.", "ومن أهل هذه الآية"), why: "He is of the people of 48:18, those who pledged under the tree." },
        { q: "What were the people of Badr told?", a: "Do what you wish", wrong: ["Go back home", "Never fight again", "Leave Madinah"], why: "Adh-Dhahabi: of the people of Badr to whom it was said, do what you wish." },
        { q: "The Prophet ﷺ bore witness that Abdur-Rahman is in Paradise.", tf: true, source: siyar(1, 78, "Abdur-Rahman ibn Awf", "Among his virtues: the Prophet ﷺ bore witness that he is in Paradise, and he is of the people of Badr to whom it was said: do what you wish. He is of the people of this verse: Allah was pleased with the believers when they pledged to you under the tree (48:18). And the Messenger of Allah ﷺ prayed behind him.", "أن النبي -صلى الله عليه وسلم- شهد له بالجنة"), why: "Adh-Dhahabi: he ﷺ bore witness that he is in Paradise." }
      ]
    },
    {
      slug: "in-paradise",
      title: "He narrated the ten",
      line: "Abdur-Rahman himself narrated the names of the ten in Paradise.",
      facts: ["Abu Bakr, Umar, Uthman and Ali are among them", "Talhah, az-Zubayr and Sa'd too", "His own name is in the list"],
      source: hadith("tirmidhi", "3747", "Abdur-Rahman ibn Awf", "Sahih (Al-Albani)", "The Messenger of Allah ﷺ said: Abu Bakr is in Paradise, Umar is in Paradise, Uthman, Ali, Talhah, az-Zubayr, Abdur-Rahman ibn Awf, Sa'd ibn Abi Waqqas, Sa'id ibn Zayd and Abu Ubaydah ibn al-Jarrah are in Paradise.", "Talhah is in Paradise, Az-Zubair is in Paradise"),
      difficulty: 2,
      questions: [
        { q: "Who narrated the hadith of the ten in Paradise in at-Tirmidhi 3747?", a: "Abdur-Rahman ibn Awf", wrong: ["Abu Hurayrah", "Anas ibn Malik", "Aishah"], why: "It begins: narrated Abdur-Rahman ibn Awf." },
        { q: "How many are named in Paradise in at-Tirmidhi 3747?", a: "Ten", wrong: ["Three", "Seven", "Forty"], why: "Ten names, each with: is in Paradise." },
        { q: "Abdur-Rahman's own name is among the ten.", tf: true, why: "Abdur-Rahman ibn Awf is in Paradise." }
      ]
    },
    {
      slug: "the-prophet-prayed-behind-him",
      title: "He ﷺ prayed behind him",
      line: "At Tabuk the Prophet ﷺ joined a prayer led by Abdur-Rahman.",
      facts: ["The Prophet ﷺ was late after wudu", "The people began on time behind Abdur-Rahman", "He ﷺ prayed the last rak'ah with them"],
      source: hadith("muslim", "274l", "Al-Mughirah ibn Shu'bah", "Sahih", "On the way to Tabuk the Prophet ﷺ went out before Fajr and made wudu. When he came back, the people were praying behind Abdur-Rahman ibn Awf. He ﷺ caught one rak'ah with them and made up the other, then said: you did well; you prayed at its time.", "You did the right thing that you said prayer at the appointed hour"),
      difficulty: 3,
      questions: [
        { q: "On which journey did the Prophet ﷺ pray behind Abdur-Rahman?", a: "Tabuk", wrong: ["Badr", "The Hijrah", "Hunayn"], why: "Al-Mughirah: I was with him ﷺ on the expedition of Tabuk." },
        { q: "Which prayer did Abdur-Rahman lead at Tabuk?", a: "Fajr", wrong: ["Maghrib", "Isha", "Jumu'ah"], why: "He ﷺ went out before the morning prayer." },
        { q: "How many rak'ahs did he ﷺ catch behind Abdur-Rahman?", a: "One", wrong: ["Two", "Three", "None"], why: "He ﷺ caught one of the two and made up the other." },
        { q: "What did he ﷺ say to those who prayed behind Abdur-Rahman?", a: "You did well; you prayed on time", wrong: ["You should have waited", "Pray it again", "Never do that again"], why: "You did the right thing, you prayed at the appointed hour." },
        { q: "Who wanted to hold Abdur-Rahman back, and what was he told?", a: "Al-Mughirah; leave him", wrong: ["Bilal; stop him", "Umar; call him", "Ali; move him"], source: hadith("muslim", "274m", "Al-Mughirah ibn Shu'bah", "Sahih", "Al-Mughirah said: I wanted to hold Abdur-Rahman ibn Awf back, but the Messenger of Allah ﷺ said: leave him.", "I made up my mind to hold Abd al-Rahman b."), why: "I wanted to hold him back, but he ﷺ said: leave him." }
      ]
    },
    {
      slug: "do-not-revile-my-companions",
      title: "Gold like Uhud",
      line: "When Khalid was harsh to him, the Prophet ﷺ defended him.",
      facts: ["Something came between Khalid and Abdur-Rahman", "Abdur-Rahman was of the first Muslims", "Their early deeds cannot be matched"],
      source: hadith("muslim", "2541a", "Abu Sa'id al-Khudri", "Sahih", "There was a quarrel between Khalid ibn al-Walid and Abdur-Rahman ibn Awf, and Khalid spoke ill of him. The Messenger of Allah ﷺ said: none should revile my Companions, for if one of you spent gold like Uhud, it would not reach a mudd of one of them, nor half of it.", "None should revile my Companions. for if one amongst you were to spend as much gold as Uhud"),
      difficulty: 3,
      questions: [
        { q: "With whom did Abdur-Rahman have a quarrel?", a: "Khalid ibn al-Walid", wrong: ["Abu Bakr", "Bilal", "Ali"], why: "There was a quarrel between Khalid and Abdur-Rahman." },
        { q: "Gold the size of which mountain would not match their deeds?", a: "Uhud", wrong: ["Hira", "Thawr", "Sinai"], why: "Gold like Uhud would not reach a mudd of theirs." },
        { q: "Gold like Uhud would not match what of theirs?", a: "A mudd they gave, or half of it", wrong: ["A house they built", "A city they took", "A camel they rode"], why: "It would not reach a mudd of one of them, nor half of it." },
        { q: "The Prophet ﷺ said the early Companions should not be reviled.", tf: true, why: "None should revile my Companions." }
      ]
    },
    {
      slug: "his-hadith",
      title: "Sixty-five hadith",
      line: "Abdur-Rahman has sixty-five hadith in the Musnad of Baqi.",
      facts: ["Two are in both Bukhari and Muslim", "Bukhari has five more alone", "Ibn Abbas, Ibn Umar and Anas narrated from him"],
      source: siyar(1, 69, "Abdur-Rahman ibn Awf", "In the Musnad of Baqi ibn Makhlad he has sixty-five hadith. In the Jahiliyyah his name was Abd Amr, and some say Abd al-Ka'bah, so the Prophet ﷺ named him Abdur-Rahman. Jubayr ibn Mut'im, Jabir ibn Abdullah and al-Miswar ibn Makhramah also narrated from him. He came to al-Jabiyah with Umar and led the right wing, and at the turn back from Sargh he led the left wing.", "خمسة وستون حديثا"),
      difficulty: 3,
      questions: [
        { q: "How many of his hadith are in the Musnad of Baqi?", a: "Sixty-five", wrong: ["Five thousand", "Twelve", "Three hundred"], why: "Adh-Dhahabi: sixty-five hadith." },
        { q: "How many more of his hadith does Bukhari have alone?", a: "Five", wrong: ["Fifty", "One", "Twenty"], source: siyar(1, 68, "Abdur-Rahman ibn Awf", "Adh-Dhahabi begins the life of Abdur-Rahman ibn Awf ibn Abd Awf of Banu Zuhrah of Quraysh, Abu Muhammad: one of the ten, one of the six of the shura, one of the first Muslims who fought at Badr, and one of the eight who hurried to Islam first. Ibn Abbas, Ibn Umar, Anas ibn Malik and his sons Ibrahim, Humayd, Abu Salamah, Amr and Mus'ab narrated from him. Bukhari and Muslim both have two of his hadith, and Bukhari has five more alone.", "وانفرد له البخاري بخمسة"), why: "Two are in both books, and Bukhari has five more alone." },
        { q: "Which Companions narrated from Abdur-Rahman?", a: "Ibn Abbas, Ibn Umar and Anas", wrong: ["Abu Jahl and Utbah", "None at all", "Only his slaves"], source: siyar(1, 68, "Abdur-Rahman ibn Awf", "Adh-Dhahabi begins the life of Abdur-Rahman ibn Awf ibn Abd Awf of Banu Zuhrah of Quraysh, Abu Muhammad: one of the ten, one of the six of the shura, one of the first Muslims who fought at Badr, and one of the eight who hurried to Islam first. Ibn Abbas, Ibn Umar, Anas ibn Malik and his sons Ibrahim, Humayd, Abu Salamah, Amr and Mus'ab narrated from him. Bukhari and Muslim both have two of his hadith, and Bukhari has five more alone.", "روى عنه: ابن عباس، وابن عمر، وأنس بن مالك"), why: "Adh-Dhahabi names Ibn Abbas, Ibn Umar and Anas ibn Malik." },
        { q: "Which son of his, a great scholar, narrated from him?", a: "Abu Salamah", wrong: ["Abdullah ibn az-Zubayr", "Urwah", "Ikrimah"], source: siyar(1, 68, "Abdur-Rahman ibn Awf", "Adh-Dhahabi begins the life of Abdur-Rahman ibn Awf ibn Abd Awf of Banu Zuhrah of Quraysh, Abu Muhammad: one of the ten, one of the six of the shura, one of the first Muslims who fought at Badr, and one of the eight who hurried to Islam first. Ibn Abbas, Ibn Umar, Anas ibn Malik and his sons Ibrahim, Humayd, Abu Salamah, Amr and Mus'ab narrated from him. Bukhari and Muslim both have two of his hadith, and Bukhari has five more alone.", "وأبو سلمة، وعمرو، ومصعب"), why: "His sons Ibrahim, Humayd, Abu Salamah, Amr and Mus'ab narrated from him." }
      ]
    },
    {
      slug: "unsure-in-prayer",
      title: "One or two?",
      line: "Abdur-Rahman told Umar what to do when unsure in prayer.",
      facts: ["Umar and Ibn Abbas did not know it", "Umar said: you are trusted with us", "Count the smaller number, then prostrate twice"],
      source: hadith("tirmidhi", "398", "Abdur-Rahman ibn Awf", "Sahih (Al-Albani)", "I heard the Prophet ﷺ say: when one of you forgets in his prayer and does not know if he prayed one or two, let him count it one. If he does not know if he prayed three or four, let him count it three, and prostrate twice before the salam.", "When one of you becomes forgetful in his Salat so that he does not know if he prayed one or two"),
      difficulty: 3,
      questions: [
        { q: "Unsure if you prayed one rak'ah or two: what do you count?", a: "One", wrong: ["Two", "Three", "Start again from zero"], why: "Let him count it one." },
        { q: "Unsure if you prayed three or four: what do you count?", a: "Three", wrong: ["Four", "Five", "Two"], why: "Let him count it three." },
        { q: "When unsure in prayer, what comes before the salam?", a: "Two prostrations", wrong: ["A new takbir", "A long dua", "Nothing"], why: "He prostrates twice before the salam." },
        { q: "What did Umar say to Abdur-Rahman before he spoke?", a: "You are trusted with us", wrong: ["Bring a witness", "Swear by Allah", "Write it down"], source: siyar(1, 72, "Abdur-Rahman ibn Awf", "Umar asked Ibn Abbas: did you hear from the Messenger of Allah ﷺ what a Muslim should do if he forgets in his prayer? He said: no, by Allah; did you? Umar said: no, by Allah. Then Abdur-Rahman ibn Awf came and said: I heard the Messenger of Allah ﷺ command about it. Umar said: you are trustworthy and pleasing to us, so what did you hear? He said: if one of you is unsure in his prayer whether he prayed one or two, let him count it one. Adh-Dhahabi: a hasan hadith, which at-Tirmidhi graded sahih.", "فأنت عندنا عدل، فماذا سمعت؟"), why: "Umar: you are trustworthy to us, so what did you hear?" }
      ]
    },
    {
      slug: "the-majus",
      title: "The Majus of Hajar",
      line: "Umar took jizyah from the Majus once Abdur-Rahman testified.",
      facts: ["The Majus were fire-worshippers", "The Prophet ﷺ took jizyah from those of Hajar", "Umar waited until he heard it"],
      source: hadith("bukhari", "3156", "Amr ibn Dinar", "Sahih", "Bajalah said: a letter came from Umar a year before his death. Umar did not take the jizyah from the Majus until Abdur-Rahman ibn Awf testified that the Messenger of Allah ﷺ took the jizyah from the Majus of Hajar.", "had taken the Jizya from the Magians of Hajar"),
      difficulty: 4,
      questions: [
        { q: "What did Umar wait for before taking jizyah from the Majus?", a: "Abdur-Rahman's testimony", wrong: ["A dream", "A vote of the army", "A letter from Persia"], why: "Umar did not take it until Abdur-Rahman testified." },
        { q: "From the Majus of which place did the Prophet ﷺ take jizyah?", a: "Hajar", wrong: ["Makkah", "Khaybar", "Ta'if"], why: "He ﷺ took jizyah from the Majus of Hajar." },
        { q: "Umar acted on a sunnah as soon as a trusted Companion reported it.", tf: true, why: "Once Abdur-Rahman testified, Umar took the jizyah." }
      ]
    },
    {
      slug: "the-plague-at-sargh",
      title: "The plague at Sargh",
      line: "At Sargh, Abdur-Rahman told Umar the sunnah about the plague.",
      facts: ["Plague broke out in Sham", "The Muhajirun and Ansar did not agree", "Then Abdur-Rahman came with the hadith"],
      source: hadith("bukhari", "5729", "Abdullah ibn Abbas", "Sahih", "Umar set out for Sham and reached Sargh, where he heard of plague there. He consulted the people, and they differed. Then Abdur-Rahman ibn Awf, who had been away, came and said: I heard the Messenger of Allah ﷺ say: if you hear of it in a land, do not go to it; if it breaks out where you are, do not run away from it. Umar praised Allah and went back.", "but if plague breaks out in a country where you are staying, do not run away from it"),
      difficulty: 3,
      questions: [
        { q: "If you hear of plague in a land, what does the sunnah say?", a: "Do not go to it", wrong: ["Hurry there to help", "Go and see it", "Send a letter"], why: "If you hear of it in a land, do not go to it." },
        { q: "If plague breaks out where you are, what does the sunnah say?", a: "Do not run away from it", wrong: ["Leave at once", "Move to another city", "Go to the desert"], why: "Do not run away from it." },
        { q: "Why was Abdur-Rahman not at the first meeting?", a: "He was away for some work", wrong: ["He was sick", "He disagreed with Umar", "He was asleep"], why: "He had been absent because of some job." },
        { q: "Which wing did Abdur-Rahman lead on the turn back from Sargh?", a: "The left wing", wrong: ["The right wing", "The front", "The baggage"], source: siyar(1, 69, "Abdur-Rahman ibn Awf", "In the Musnad of Baqi ibn Makhlad he has sixty-five hadith. In the Jahiliyyah his name was Abd Amr, and some say Abd al-Ka'bah, so the Prophet ﷺ named him Abdur-Rahman. Jubayr ibn Mut'im, Jabir ibn Abdullah and al-Miswar ibn Makhramah also narrated from him. He came to al-Jabiyah with Umar and led the right wing, and at the turn back from Sargh he led the left wing.", "وكان في نوبة سرغ على الميسرة"), why: "At Sargh he was over the left wing." },
        { q: "Which wing did he lead when he came with Umar to al-Jabiyah?", a: "The right wing", wrong: ["The left wing", "The rear", "The scouts"], source: siyar(1, 69, "Abdur-Rahman ibn Awf", "In the Musnad of Baqi ibn Makhlad he has sixty-five hadith. In the Jahiliyyah his name was Abd Amr, and some say Abd al-Ka'bah, so the Prophet ﷺ named him Abdur-Rahman. Jubayr ibn Mut'im, Jabir ibn Abdullah and al-Miswar ibn Makhramah also narrated from him. He came to al-Jabiyah with Umar and led the right wing, and at the turn back from Sargh he led the left wing.", "فكان على الميمنة"), why: "At al-Jabiyah he was over the right wing." },
        { q: "After hearing him, Umar went on into Sham.", tf: false, why: "Umar praised Allah and returned to Madinah." }
      ]
    },
    {
      slug: "wait-till-madinah",
      title: "Wait till Madinah",
      line: "At Mina, Abdur-Rahman advised Umar to wait and speak in Madinah.",
      facts: ["It was Umar's last Hajj", "Crowds at Hajj may twist words", "Madinah had the people of knowledge"],
      source: hadith("bukhari", "6830", "Abdullah ibn Abbas", "Sahih", "Ibn Abbas taught Quran to some of the Muhajirun, among them Abdur-Rahman ibn Awf. At Mina in Umar's last Hajj, Umar wanted to speak to the people that night. Abdur-Rahman said: do not, for the Hajj gathers all kinds of people, and they may twist your words. Wait till you reach Madinah, the place of hijrah and sunnah, and speak to the people of knowledge. Umar said: I will do it in my first speech in Madinah.", "so you should wait till you reach Medina, as it is the place of emigration"),
      difficulty: 4,
      questions: [
        { q: "Where was Umar when Abdur-Rahman advised him?", a: "Mina, in his last Hajj", wrong: ["Badr", "Jerusalem", "Khaybar"], why: "At Mina, during Umar's last Hajj." },
        { q: "Why did Abdur-Rahman tell Umar to wait?", a: "Crowds might twist his words", wrong: ["Umar was ill", "It was raining", "The people were asleep"], why: "Some may spread your words without understanding them." },
        { q: "Where did Abdur-Rahman advise Umar to speak instead?", a: "In Madinah", wrong: ["In Makkah", "In Sham", "At Arafah"], why: "Wait till you reach Madinah, the place of hijrah." },
        { q: "Who taught Abdur-Rahman Quran in those days?", a: "Ibn Abbas", wrong: ["Umar", "Ubayy ibn Ka'b", "Zayd ibn Thabit"], why: "Ibn Abbas: I used to teach some of the Muhajirun, among them Abdur-Rahman." },
        { q: "Umar took Abdur-Rahman's advice.", tf: true, why: "Umar said: I will do it in my first speech in Madinah." }
      ]
    },
    {
      slug: "he-led-the-prayer",
      title: "He led the prayer",
      line: "When Umar was struck, he put Abdur-Rahman forward to lead.",
      facts: ["It was the dawn prayer", "Abdur-Rahman led a short prayer", "Umar trusted him to stand in his place"],
      source: hadith("bukhari", "3700", "Amr ibn Maimun", "Sahih", "Umar was stabbed just after the opening takbir of the prayer; he took Abd ar-Rahman ibn Awf's hand to lead the people, who prayed a short prayer."),
      difficulty: 3,
      questions: [
        { q: "Whom did Umar put forward to lead the prayer?", a: "Abdur-Rahman ibn Awf", wrong: ["Uthman", "Ali", "Ibn Abbas"], why: "Umar took Abdur-Rahman's hand and let him lead." },
        { q: "What kind of prayer did Abdur-Rahman lead?", a: "A short prayer", wrong: ["A very long prayer", "No prayer", "A prayer with four sermons"], why: "Abdur-Rahman led the people in a short prayer." },
        { q: "Umar chose Abdur-Rahman to stand in his place.", tf: true, why: "He held his hand and let him lead the prayer." }
      ]
    },
    {
      slug: "shura",
      title: "Choosing the next caliph",
      line: "Abdur-Rahman stepped aside so he could help choose the caliph.",
      facts: ["Umar named a small group to choose among themselves.", "Abdur-Rahman barely slept for three nights, asking people.", "Then the people pledged to Uthman."],
      source: hadith("bukhari", "7207", "Al-Miswar ibn Makhramah", "Sahih", "Abdur-Rahman told the group Umar had named: I will not compete with you for this, but if you wish I will choose for you one of you. He consulted the people for three nights, and then they gave the pledge to Uthman.", "I am not going to compete with you in this matter"),
      difficulty: 4,
      questions: [
        { q: "What did Abdur-Rahman do for the caliphate?", a: "Stepped aside to help choose", wrong: ["Took it by force", "Left Madinah", "Refused to help"], why: "I am not going to compete with you in this matter." },
        { q: "How long did he consult the people?", a: "Three nights", wrong: ["One hour", "A month", "A year"], why: "He hardly slept for three nights." },
        { q: "Who became caliph after Umar?", a: "Uthman", wrong: ["Ali", "Abdur-Rahman", "Talhah"], why: "The people gave the pledge to Uthman." }
      ]
    },
    {
      slug: "his-best-deed",
      title: "He did not take it",
      line: "Abdur-Rahman stepped out of the shura and united the Ummah.",
      facts: ["He could have taken it himself", "He could have chosen his cousin Sa'd", "He chose the one the people of counsel wanted"],
      source: siyar(1, 86, "Abdur-Rahman ibn Awf", "Al-Miswar: I took Aishah her share. She said: who sent this? I said: Abdur-Rahman. She said: I heard the Messenger of Allah ﷺ say: none will care for you after me except the patient. May Allah give Ibn Awf drink from Salsabil of Paradise. Adh-Dhahabi: one of the best deeds of Abdur-Rahman was taking himself out of the matter at the shura and choosing for the Ummah the one the people of counsel pointed to. He worked fully to unite the Ummah on Uthman. Had he favoured anyone, he would have taken it for himself or given it to his cousin, the closest of them to him, Sa'd ibn Abi Waqqas.", "ومن أفضل أعمال عبد الرحمن عزله نفسه من الأمر وقت الشورى"),
      difficulty: 4,
      questions: [
        { q: "What does adh-Dhahabi call one of his best deeds?", a: "Stepping out of the shura himself", wrong: ["Winning a battle", "Building a fort", "Writing a book"], why: "One of his best deeds was taking himself out of the matter at the shura." },
        { q: "On whom did Abdur-Rahman unite the Ummah?", a: "Uthman", wrong: ["Sa'd", "Himself", "Talhah"], why: "He worked fully to unite the Ummah on Uthman." },
        { q: "Which cousin could Abdur-Rahman have favoured?", a: "Sa'd ibn Abi Waqqas", wrong: ["Az-Zubayr", "Abu Ubaydah", "Ali"], source: siyar(1, 86, "Abdur-Rahman ibn Awf", "Al-Miswar: I took Aishah her share. She said: who sent this? I said: Abdur-Rahman. She said: I heard the Messenger of Allah ﷺ say: none will care for you after me except the patient. May Allah give Ibn Awf drink from Salsabil of Paradise. Adh-Dhahabi: one of the best deeds of Abdur-Rahman was taking himself out of the matter at the shura and choosing for the Ummah the one the people of counsel pointed to. He worked fully to unite the Ummah on Uthman. Had he favoured anyone, he would have taken it for himself or given it to his cousin, the closest of them to him, Sa'd ibn Abi Waqqas.", "ولو كان محابيا فيها لأخذها لنفسه"), why: "Had he favoured anyone, he would have taken it, or given it to his cousin Sa'd." },
        { q: "Abdur-Rahman wanted the caliphate for himself.", tf: false, why: "He took himself out of it." }
      ]
    },
    {
      slug: "the-people-will-blame",
      title: "They will blame him",
      line: "Abdur-Rahman said: whoever rules after Umar, people will blame.",
      facts: ["Sa'd urged him to call to himself", "He was giving a sermon at the time", "He knew how heavy ruling is"],
      source: siyar(1, 87, "Abdur-Rahman ibn Awf", "Sa'id ibn al-Musayyib: Sa'd ibn Abi Waqqas sent a man to Abdur-Rahman while he stood giving a sermon: raise your head to the affair of the people, that is, call to yourself. Abdur-Rahman said: no one will hold this affair after Umar without the people blaming him.", "إنه لن يلي هذا الأمر أحد بعد عمر إلا لامه الناس"),
      difficulty: 4,
      questions: [
        { q: "Who urged Abdur-Rahman to call the people to himself?", a: "Sa'd ibn Abi Waqqas", wrong: ["Uthman", "Ali", "Abu Sufyan"], source: siyar(1, 87, "Abdur-Rahman ibn Awf", "Sa'id ibn al-Musayyib: Sa'd ibn Abi Waqqas sent a man to Abdur-Rahman while he stood giving a sermon: raise your head to the affair of the people, that is, call to yourself. Abdur-Rahman said: no one will hold this affair after Umar without the people blaming him.", "أن ارفع رأسك إلى أمر الناس"), why: "Sa'd sent a man: raise your head to the affair of the people." },
        { q: "What was Abdur-Rahman doing when the message came?", a: "Standing and giving a sermon", wrong: ["Sleeping", "Trading in the market", "Riding to Makkah"], why: "Sa'd sent to him while he stood giving a sermon." },
        { q: "What did he say would happen to whoever ruled after Umar?", a: "The people would blame him", wrong: ["He would grow rich", "He would rule forever", "Everyone would love him"], why: "No one will hold this after Umar without the people blaming him." }
      ]
    },
    {
      slug: "spend-my-son",
      title: "\"Spend, my son\"",
      line: "Afraid of his wealth, he asked Umm Salamah; she said: spend.",
      facts: ["He was one of the richest of Quraysh", "He sold a land for forty thousand dinars", "He feared his wealth would ruin him"],
      source: siyar(1, 82, "Abdur-Rahman ibn Awf", "Abdur-Rahman came to Umm Salamah and said: O Mother of the Believers, I fear I am ruined. I am one of the richest of Quraysh; I sold a land of mine for forty thousand dinars. She said: my son, spend, for I heard the Messenger of Allah ﷺ say: among my companions are some who will never see me after I leave them. Abu Hurayrah: there was something between Khalid and Abdur-Rahman ibn Awf.", "قالت: يا بني! أنفق"),
      difficulty: 3,
      questions: [
        { q: "Whom did Abdur-Rahman ask about his fear?", a: "Umm Salamah", wrong: ["Aishah", "Hafsah", "Fatimah"], why: "He came to Umm Salamah, the Mother of the Believers." },
        { q: "What did Abdur-Rahman fear, he told Umm Salamah?", a: "That his wealth had ruined him", wrong: ["Losing his trade", "Going hungry", "Thieves"], source: siyar(1, 82, "Abdur-Rahman ibn Awf", "Abdur-Rahman came to Umm Salamah and said: O Mother of the Believers, I fear I am ruined. I am one of the richest of Quraysh; I sold a land of mine for forty thousand dinars. She said: my son, spend, for I heard the Messenger of Allah ﷺ say: among my companions are some who will never see me after I leave them. Abu Hurayrah: there was something between Khalid and Abdur-Rahman ibn Awf.", "إني أخشى أن أكون قد هلكت، إني من أكثر قريش مالا"), why: "I fear I am ruined; I am one of the richest of Quraysh." },
        { q: "For how much had he sold a land?", a: "Forty thousand dinars", wrong: ["Forty dirhams", "Four hundred dinars", "A thousand camels"], source: siyar(1, 82, "Abdur-Rahman ibn Awf", "Abdur-Rahman came to Umm Salamah and said: O Mother of the Believers, I fear I am ruined. I am one of the richest of Quraysh; I sold a land of mine for forty thousand dinars. She said: my son, spend, for I heard the Messenger of Allah ﷺ say: among my companions are some who will never see me after I leave them. Abu Hurayrah: there was something between Khalid and Abdur-Rahman ibn Awf.", "بعت أرضا لي بأربعين ألف دينار"), why: "I sold a land of mine for forty thousand dinars." },
        { q: "Umm Salamah told him to keep his money safe.", tf: false, why: "She said: my son, spend." }
      ]
    },
    {
      slug: "tears",
      title: "Tears at iftar",
      line: "Rich and fasting, he wept remembering Mus'ab and Hamzah.",
      facts: ["Mus'ab had only one sheet to be shrouded in.", "He said Hamzah was better than him too.", "He feared getting his reward in this world."],
      source: hadith("bukhari", "1275", "Ibrahim", "Sahih", "Food was brought to Abdur-Rahman ibn Awf while he was fasting. He said: Mus'ab was better than me and was shrouded in one sheet; Hamzah was better than me. Now the world has been opened for us. I fear our rewards were given early in this world. Then he wept and left the food.", "I fear that the rewards of my deeds might have been given earlier in this world"),
      difficulty: 4,
      questions: [
        { q: "Whom did Abdur-Rahman remember at his meal?", a: "Mus'ab and Hamzah", wrong: ["Abu Jahl and Abu Lahab", "Khalid and Amr", "His children"], why: "Both were better than him, he said." },
        { q: "What was Mus'ab shrouded in?", a: "A single sheet", wrong: ["Fine silk", "Three white cloths", "His armor"], why: "Cover his head and his feet showed." },
        { q: "What did Abdur-Rahman fear?", a: "Getting his reward in this world", wrong: ["Losing his money", "Being hungry", "Going on a journey"], why: "So he wept and left the food." },
        { q: "Wealth made Abdur-Rahman proud and careless.", tf: false, why: "He wept, afraid of being rewarded only in this life." }
      ]
    },
    {
      slug: "salsabil",
      title: "A drink from Salsabil",
      line: "Aishah: may Allah give Ibn Awf drink from Salsabil.",
      facts: ["He kept caring for the Prophet's ﷺ wives", "He gave them money from a sale of forty thousand", "Only the patient would care for them, he ﷺ had said"],
      source: hadith("tirmidhi", "3749", "Aishah", "Hasan (Al-Albani)", "The Messenger of Allah ﷺ used to say to his wives: your affair worries me after I am gone, and only the patient will be patient with you. Aishah said: may Allah give your father drink from Salsabil of Paradise, meaning Abdur-Rahman ibn Awf, who had kept ties with the wives of the Prophet ﷺ with property sold for forty thousand.", "none shall be able to be patient concerning you except the patient ones"),
      difficulty: 3,
      questions: [
        { q: "Whom did Abdur-Rahman keep caring for after the Prophet ﷺ?", a: "His wives, the Mothers of the Believers", wrong: ["The people of Ta'if", "The Romans", "Only his own family"], why: "He kept ties with the wives of the Prophet ﷺ." },
        { q: "Who will care for his ﷺ wives after him, he said?", a: "The patient ones", wrong: ["The rich ones", "The strong ones", "No one"], why: "None will be patient with you except the patient ones." },
        { q: "From which spring of Paradise did Aishah ask that he drink?", a: "Salsabil", wrong: ["Zamzam", "Kawthar", "Tasnim"], why: "May Allah give your father drink from Salsabil." },
        { q: "Who carried Aishah's share to her?", a: "Al-Miswar ibn Makhramah", wrong: ["Bilal", "Anas", "Abu Hurayrah"], source: siyar(1, 86, "Abdur-Rahman ibn Awf", "Al-Miswar: I took Aishah her share. She said: who sent this? I said: Abdur-Rahman. She said: I heard the Messenger of Allah ﷺ say: none will care for you after me except the patient. May Allah give Ibn Awf drink from Salsabil of Paradise. Adh-Dhahabi: one of the best deeds of Abdur-Rahman was taking himself out of the matter at the shura and choosing for the Ummah the one the people of counsel pointed to. He worked fully to unite the Ummah on Uthman. Had he favoured anyone, he would have taken it for himself or given it to his cousin, the closest of them to him, Sa'd ibn Abi Waqqas.", "قال المسور: فأتيت عائشة بنصيبها"), why: "Al-Miswar: I took Aishah her share." }
      ]
    },
    {
      slug: "like-his-slaves",
      title: "Like one of his servants",
      line: "No one could tell Abdur-Rahman apart from his slaves.",
      facts: ["He was one of the richest men of Madinah", "He dressed like the people who served him", "He did not set himself above them"],
      source: siyar(1, 89, "Abdur-Rahman ibn Awf", "Sa'd ibn al-Hasan: Abdur-Rahman ibn Awf could not be told apart from his slaves. Ibrahim ibn Abdur-Rahman: Abdur-Rahman fainted in his illness until they thought his soul had left. They stood up and covered him. Then he woke up saying Allahu akbar, and the household said Allahu akbar. He said: two harsh men took me to be judged, until a man met them and said: let him go back, for he is of those for whom Allah wrote happiness and forgiveness while they were in their mothers' wombs, and his sons will enjoy him for as long as Allah wills. He lived a month after that.", "كان عبد الرحمن بن عوف لا يعرف من بين عبيده"),
      difficulty: 2,
      questions: [
        { q: "Who could not be told apart from Abdur-Rahman?", a: "His slaves", wrong: ["His brothers", "The kings", "The soldiers of Rome"], why: "He could not be told apart from his slaves." },
        { q: "What does being like his slaves show about Abdur-Rahman?", a: "He was humble, though rich", wrong: ["He was poor", "He hid from people", "He had no money"], why: "A rich man who did not set himself above his servants." },
        { q: "Abdur-Rahman dressed far above those who served him.", tf: false, why: "He could not be told apart from them." }
      ]
    },
    {
      slug: "the-fainting",
      title: "He woke saying Allahu akbar",
      line: "He fainted in his last illness, then woke saying Allahu akbar.",
      facts: ["They thought he had died", "He saw he was of those written for happiness", "He lived one more month"],
      source: siyar(1, 89, "Abdur-Rahman ibn Awf", "Sa'd ibn al-Hasan: Abdur-Rahman ibn Awf could not be told apart from his slaves. Ibrahim ibn Abdur-Rahman: Abdur-Rahman fainted in his illness until they thought his soul had left. They stood up and covered him. Then he woke up saying Allahu akbar, and the household said Allahu akbar. He said: two harsh men took me to be judged, until a man met them and said: let him go back, for he is of those for whom Allah wrote happiness and forgiveness while they were in their mothers' wombs, and his sons will enjoy him for as long as Allah wills. He lived a month after that.", "فأفاق يكبر، فكبر أهل البيت"),
      difficulty: 4,
      questions: [
        { q: "What did Abdur-Rahman say when he woke up?", a: "Allahu akbar", wrong: ["Subhan Allah", "Bring water", "Where am I"], why: "He woke up saying Allahu akbar." },
        { q: "When he woke saying Allahu akbar, what did his household do?", a: "They said Allahu akbar too", wrong: ["They ran away", "They cried out", "They stayed silent"], why: "And the household said Allahu akbar." },
        { q: "Abdur-Rahman was of those for whom Allah wrote what?", a: "Happiness and forgiveness", wrong: ["Wealth and power", "A long life", "Many wars"], source: siyar(1, 89, "Abdur-Rahman ibn Awf", "Sa'd ibn al-Hasan: Abdur-Rahman ibn Awf could not be told apart from his slaves. Ibrahim ibn Abdur-Rahman: Abdur-Rahman fainted in his illness until they thought his soul had left. They stood up and covered him. Then he woke up saying Allahu akbar, and the household said Allahu akbar. He said: two harsh men took me to be judged, until a man met them and said: let him go back, for he is of those for whom Allah wrote happiness and forgiveness while they were in their mothers' wombs, and his sons will enjoy him for as long as Allah wills. He lived a month after that.", "فإنه من الذين كتب الله لهم السعادة والمغفرة"), why: "Written for happiness and forgiveness while still in their mothers' wombs." },
        { q: "How long did Abdur-Rahman live after he fainted?", a: "One month", wrong: ["Ten years", "One day", "One year"], source: siyar(1, 89, "Abdur-Rahman ibn Awf", "Sa'd ibn al-Hasan: Abdur-Rahman ibn Awf could not be told apart from his slaves. Ibrahim ibn Abdur-Rahman: Abdur-Rahman fainted in his illness until they thought his soul had left. They stood up and covered him. Then he woke up saying Allahu akbar, and the household said Allahu akbar. He said: two harsh men took me to be judged, until a man met them and said: let him go back, for he is of those for whom Allah wrote happiness and forgiveness while they were in their mothers' wombs, and his sons will enjoy him for as long as Allah wills. He lived a month after that.", "فعاش بعد ذلك شهرا"), why: "He lived a month after that." }
      ]
    },
    {
      slug: "his-death",
      title: "Seventy-five years",
      line: "Abdur-Rahman died in the year 32 and was buried in al-Baqi.",
      facts: ["He lived seventy-five years", "Uthman was caliph then", "He was buried in Madinah"],
      source: siyar(1, 92, "Abdur-Rahman ibn Awf", "Al-Mada'ini, al-Haytham ibn Adi and others date his death to the year thirty-two. Al-Mada'ini: he was buried in al-Baqi. Ya'qub ibn al-Mughirah: he lived seventy-five years. Ibn Abd al-Barr: he was blessed in trade. He left a thousand camels, three thousand sheep and a hundred horses, and farmed at al-Jurf with twenty water camels. Adh-Dhahabi: this is the grateful rich man.", "وفاته في سنة اثنتين وثلاثين"),
      difficulty: 2,
      questions: [
        { q: "In which year did Abdur-Rahman die?", a: "The year 32", wrong: ["The year 11", "The year 60", "The year 3"], why: "Al-Mada'ini and others: the year thirty-two." },
        { q: "Where was Abdur-Rahman buried?", a: "Al-Baqi", wrong: ["Uhud", "Makkah", "Damascus"], source: siyar(1, 92, "Abdur-Rahman ibn Awf", "Al-Mada'ini, al-Haytham ibn Adi and others date his death to the year thirty-two. Al-Mada'ini: he was buried in al-Baqi. Ya'qub ibn al-Mughirah: he lived seventy-five years. Ibn Abd al-Barr: he was blessed in trade. He left a thousand camels, three thousand sheep and a hundred horses, and farmed at al-Jurf with twenty water camels. Adh-Dhahabi: this is the grateful rich man.", "ودفن بالبقيع"), why: "Al-Mada'ini: he was buried in al-Baqi." },
        { q: "How long did he live, says Ya'qub ibn al-Mughirah?", a: "Seventy-five years", wrong: ["Forty years", "Ninety-five years", "Sixty-three years"], source: siyar(1, 92, "Abdur-Rahman ibn Awf", "Al-Mada'ini, al-Haytham ibn Adi and others date his death to the year thirty-two. Al-Mada'ini: he was buried in al-Baqi. Ya'qub ibn al-Mughirah: he lived seventy-five years. Ibn Abd al-Barr: he was blessed in trade. He left a thousand camels, three thousand sheep and a hundred horses, and farmed at al-Jurf with twenty water camels. Adh-Dhahabi: this is the grateful rich man.", "عاش خمسا وسبعين سنة"), why: "He lived seventy-five years." }
      ]
    },
    {
      slug: "its-pure-part",
      title: "\"You caught its pure part\"",
      line: "Ali said: go, Ibn Awf; you caught its pure part.",
      facts: ["Ali said it the day he died", "He meant the best days of Islam", "He left before the muddy times came"],
      source: siyar(1, 90, "Abdur-Rahman ibn Awf", "Ibrahim ibn Sa'd from his father from his grandfather: he heard Ali say on the day Abdur-Rahman ibn Awf died: go, Ibn Awf, you caught its pure part and went ahead before its muddy part. Ar-ranq means mud. Ibrahim ibn Abdur-Rahman: I saw Sa'd at the funeral of Abdur-Rahman ibn Awf, in front of the bier, saying: O mountain! Anas: I saw that after his death each of Abdur-Rahman's wives was given a hundred thousand.", "اذهب يا ابن عوف، فقد أدركت صفوها، وسبقت رنقها"),
      difficulty: 4,
      questions: [
        { q: "Who said: go, Ibn Awf, you caught its pure part?", a: "Ali", wrong: ["Mu'awiyah", "Abu Hurayrah", "Khalid"], why: "Ibrahim's grandfather heard Ali say it the day he died." },
        { q: "What did Abdur-Rahman go ahead of, said Ali?", a: "Its muddy part", wrong: ["Its first part", "Its prayer", "Its wealth"], why: "You went ahead before its muddy part." },
        { q: "What does ar-ranq mean?", a: "Mud", wrong: ["Gold", "Rain", "Light"], why: "Adh-Dhahabi: ar-ranq means mud." }
      ]
    },
    {
      slug: "o-mountain",
      title: "\"O mountain!\"",
      line: "At his funeral Sa'd walked before the bier, crying: O mountain!",
      facts: ["Sa'd ibn Abi Waqqas was his cousin", "They were both of Banu Zuhrah", "Both were of the ten in Paradise"],
      source: siyar(1, 90, "Abdur-Rahman ibn Awf", "Ibrahim ibn Sa'd from his father from his grandfather: he heard Ali say on the day Abdur-Rahman ibn Awf died: go, Ibn Awf, you caught its pure part and went ahead before its muddy part. Ar-ranq means mud. Ibrahim ibn Abdur-Rahman: I saw Sa'd at the funeral of Abdur-Rahman ibn Awf, in front of the bier, saying: O mountain! Anas: I saw that after his death each of Abdur-Rahman's wives was given a hundred thousand.", "وهو بين يدي السرير، وهو يقول: واجبلاه"),
      difficulty: 3,
      questions: [
        { q: "Who walked before his bier crying out?", a: "Sa'd ibn Abi Waqqas", wrong: ["Umar", "Bilal", "Abu Dharr"], why: "I saw Sa'd at the funeral, in front of the bier." },
        { q: "What did Sa'd call him at the funeral?", a: "O mountain", wrong: ["O lion", "O sea", "O star"], why: "He was saying: O mountain!" },
        { q: "Sa'd ibn Abi Waqqas was Abdur-Rahman's cousin.", tf: true, source: siyar(1, 86, "Abdur-Rahman ibn Awf", "Al-Miswar: I took Aishah her share. She said: who sent this? I said: Abdur-Rahman. She said: I heard the Messenger of Allah ﷺ say: none will care for you after me except the patient. May Allah give Ibn Awf drink from Salsabil of Paradise. Adh-Dhahabi: one of the best deeds of Abdur-Rahman was taking himself out of the matter at the shura and choosing for the Ummah the one the people of counsel pointed to. He worked fully to unite the Ummah on Uthman. Had he favoured anyone, he would have taken it for himself or given it to his cousin, the closest of them to him, Sa'd ibn Abi Waqqas.", "ابن عمه، وأقرب الجماعة إليه، سعد بن أبي وقاص"), why: "Adh-Dhahabi calls Sa'd his cousin, the closest of them to him." }
      ]
    },
    {
      slug: "a-garden-for-the-mothers",
      title: "A garden for the Mothers",
      line: "He left a garden for the Mothers of the Believers.",
      facts: ["It was sold for four hundred thousand", "He did it to honour the Prophet's ﷺ wives", "His son Abu Salamah reported it"],
      source: hadith("tirmidhi", "3750", "Abu Salamah", "Hasan (Al-Albani)", "Abu Salamah said: Abdur-Rahman ibn Awf left a garden for the Mothers of the Believers that was sold for four hundred thousand.", "left a garden for the Mothers of the Believers that was sold for four-hundred thousand"),
      difficulty: 3,
      questions: [
        { q: "What did Abdur-Rahman leave for the Mothers of the Believers?", a: "A garden", wrong: ["A house", "A ship", "A herd of horses"], why: "He left a garden for the Mothers of the Believers." },
        { q: "For how much was Abdur-Rahman's garden for the Mothers sold?", a: "Four hundred thousand", wrong: ["Four hundred", "Forty", "Four million"], why: "It was sold for four hundred thousand." },
        { q: "Who reported the garden gift?", a: "His son Abu Salamah", wrong: ["Abu Jahl", "Ka'b al-Ahbar", "Umar"], why: "Narrated Abu Salamah, the son of Abdur-Rahman." }
      ]
    },
    {
      slug: "the-grateful-rich-man",
      title: "The grateful rich man",
      line: "Adh-Dhahabi called Abdur-Rahman the grateful rich man.",
      facts: ["He left a thousand camels", "And three thousand sheep, and a hundred horses", "He farmed at al-Jurf"],
      source: siyar(1, 92, "Abdur-Rahman ibn Awf", "Al-Mada'ini, al-Haytham ibn Adi and others date his death to the year thirty-two. Al-Mada'ini: he was buried in al-Baqi. Ya'qub ibn al-Mughirah: he lived seventy-five years. Ibn Abd al-Barr: he was blessed in trade. He left a thousand camels, three thousand sheep and a hundred horses, and farmed at al-Jurf with twenty water camels. Adh-Dhahabi: this is the grateful rich man.", "قلت: هذا هو الغني الشاكر"),
      difficulty: 3,
      questions: [
        { q: "How many camels did Abdur-Rahman leave?", a: "A thousand", wrong: ["Ten", "A hundred", "Ten thousand"], source: siyar(1, 92, "Abdur-Rahman ibn Awf", "Al-Mada'ini, al-Haytham ibn Adi and others date his death to the year thirty-two. Al-Mada'ini: he was buried in al-Baqi. Ya'qub ibn al-Mughirah: he lived seventy-five years. Ibn Abd al-Barr: he was blessed in trade. He left a thousand camels, three thousand sheep and a hundred horses, and farmed at al-Jurf with twenty water camels. Adh-Dhahabi: this is the grateful rich man.", "خلف: ألف بعير، وثلاثة آلاف شاة، ومائة فرس"), why: "A thousand camels, three thousand sheep, a hundred horses." },
        { q: "Where did Abdur-Rahman farm?", a: "Al-Jurf", wrong: ["Khaybar", "Ta'if", "Fadak"], source: siyar(1, 92, "Abdur-Rahman ibn Awf", "Al-Mada'ini, al-Haytham ibn Adi and others date his death to the year thirty-two. Al-Mada'ini: he was buried in al-Baqi. Ya'qub ibn al-Mughirah: he lived seventy-five years. Ibn Abd al-Barr: he was blessed in trade. He left a thousand camels, three thousand sheep and a hundred horses, and farmed at al-Jurf with twenty water camels. Adh-Dhahabi: this is the grateful rich man.", "وكان يزرع بالجرف"), why: "Ibn Abd al-Barr: he farmed at al-Jurf." },
        { q: "What did each of his wives receive after his death, says Anas?", a: "A hundred thousand", wrong: ["A hundred", "Nothing", "A thousand camels"], source: siyar(1, 90, "Abdur-Rahman ibn Awf", "Ibrahim ibn Sa'd from his father from his grandfather: he heard Ali say on the day Abdur-Rahman ibn Awf died: go, Ibn Awf, you caught its pure part and went ahead before its muddy part. Ar-ranq means mud. Ibrahim ibn Abdur-Rahman: I saw Sa'd at the funeral of Abdur-Rahman ibn Awf, in front of the bier, saying: O mountain! Anas: I saw that after his death each of Abdur-Rahman's wives was given a hundred thousand.", "قسم لكل امرأة من نسائه بعد موته مائة ألف"), why: "Anas: each of his wives was given a hundred thousand." },
        { q: "Adh-Dhahabi says his wealth made him ungrateful.", tf: false, why: "He calls him the grateful rich man." }
      ]
    }
  ]
};

// Mu'adh ibn Jabal: a young man of the Ansar who knew halal and haram best, and was sent to teach Yemen.
const MUADH: DeepUnit = {
  key: "muadh",
  topicId: "sahabah",
  branchId: "sahabi-muadh-ibn-jabal",
  branch: { title: "Mu'adh ibn Jabal", description: "The young scholar of the Ansar the Prophet ﷺ loved and sent to teach Yemen." },
  name: "Mu'adh ibn Jabal",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "young-at-aqabah",
      title: "A beardless youth at al-Aqabah",
      line: "Mu'adh pledged at al-Aqabah while still a young man.",
      facts: ["He was of the Khazraj of the Ansar", "His kunya: Abu Abd ar-Rahman", "Ata: Muslim at eighteen"],
      source: siyar(1, 444, "Mu'adh ibn Jabal", "Adh-Dhahabi: Mu'adh ibn Jabal of the Ansar, of the Khazraj, the master, the imam, Abu Abd ar-Rahman of Madinah, a man of Badr. He was at al-Aqabah as a young man with no beard yet. Ibn Sa'd: all their reports say he was at al-Aqabah with the seventy.", "شهد العقبة شابا أمرد"),
      difficulty: 1,
      questions: [
        { q: "Mu'adh was of which tribe of the Ansar?", a: "The Khazraj", wrong: ["The Aws", "Quraysh", "Thaqif"], why: "Adh-Dhahabi calls him al-Ansari al-Khazraji." },
        { q: "What was Mu'adh's kunya?", a: "Abu Abd ar-Rahman", wrong: ["Abu Abdullah", "Abu Hafs", "Abu Sulayman"], why: "Adh-Dhahabi names him Abu Abd ar-Rahman." },
        { q: "How old was Mu'adh when he became Muslim, says Ata?", a: "Eighteen", wrong: ["Ten", "Thirty", "Forty"], source: siyar(1, 445, "Mu'adh ibn Jabal", "Abd as-Samad ibn Sa'id: he settled in Hims, and was tall, handsome and fine-looking. Al-Mada'ini: tall, with fine teeth, big eyes, fair skin and tight curls. Ata: Mu'adh became Muslim when he was eighteen.", "أسلم معاذ وله ثمان عشرة سنة"), why: "Ata: Mu'adh became Muslim when he was eighteen." },
        { q: "At al-Aqabah, Mu'adh was a young man with no beard yet.", tf: true, why: "Adh-Dhahabi: he was at al-Aqabah as a beardless youth." },
        { q: "With how many did Mu'adh pledge at al-Aqabah, says Ibn Sa'd?", a: "The seventy", wrong: ["The twelve", "The three hundred", "The forty"], source: siyar(1, 444, "Mu'adh ibn Jabal", "Adh-Dhahabi: Mu'adh ibn Jabal of the Ansar, of the Khazraj, the master, the imam, Abu Abd ar-Rahman of Madinah, a man of Badr. He was at al-Aqabah as a young man with no beard yet. Ibn Sa'd: all their reports say he was at al-Aqabah with the seventy.", "شهد العقبة في روايتهم جميعا مع السبعين"), why: "Ibn Sa'd: all their reports say he was there with the seventy." },
        { q: "Adh-Dhahabi calls Mu'adh al-Badri. What does it tell us?", a: "He fought at Badr", wrong: ["He was born at Badr", "He lived at Badr", "He missed Badr"], why: "Al-Badri is said of a man who was at Badr." }
      ]
    },
    {
      slug: "tall-and-handsome",
      title: "Tall and handsome",
      line: "Mu'adh was tall and handsome, with fine teeth and big eyes.",
      facts: ["His skin was fair", "His hair was in tight curls", "Later he settled in Hims"],
      source: siyar(1, 445, "Mu'adh ibn Jabal", "Abd as-Samad ibn Sa'id: he settled in Hims, and was tall, handsome and fine-looking. Al-Mada'ini: tall, with fine teeth, big eyes, fair skin and tight curls. Ata: Mu'adh became Muslim when he was eighteen.", "كان طويلا، حسنا، جميلا"),
      difficulty: 1,
      questions: [
        { q: "How does Abd as-Samad describe Mu'adh?", a: "Tall and handsome", wrong: ["Short and thin", "Heavy and short", "Of middle height and dark"], why: "He says Mu'adh was tall, handsome and fine-looking." },
        { q: "Al-Mada'ini says Mu'adh had fine teeth and what kind of eyes?", a: "Big eyes", wrong: ["Small eyes", "Blue eyes", "Weak eyes"], source: siyar(1, 445, "Mu'adh ibn Jabal", "Abd as-Samad ibn Sa'id: he settled in Hims, and was tall, handsome and fine-looking. Al-Mada'ini: tall, with fine teeth, big eyes, fair skin and tight curls. Ata: Mu'adh became Muslim when he was eighteen.", "حسن الثغر، عظيم العينين"), why: "Al-Mada'ini: fine teeth, big eyes." },
        { q: "In which city of Sham did Mu'adh settle?", a: "Hims", wrong: ["Damascus", "Gaza", "Aleppo"], source: siyar(1, 445, "Mu'adh ibn Jabal", "Abd as-Samad ibn Sa'id: he settled in Hims, and was tall, handsome and fine-looking. Al-Mada'ini: tall, with fine teeth, big eyes, fair skin and tight curls. Ata: Mu'adh became Muslim when he was eighteen.", "نزل حمص"), why: "Abd as-Samad: he settled in Hims." },
        { q: "Al-Mada'ini says Mu'adh's hair was straight and long.", tf: false, why: "He says his hair was in tight curls." }
      ]
    },
    {
      slug: "gathered-the-quran",
      title: "He gathered the Quran",
      line: "Mu'adh was one of four Ansar who gathered the whole Quran.",
      facts: ["The others: Ubayy, Zayd ibn Thabit, Abu Zayd", "All four were Ansar", "Abu Zayd was Anas's uncle"],
      source: hadith("bukhari", "3810", "Anas ibn Malik", "Sahih", "Anas said: the Quran was gathered in the lifetime of the Prophet ﷺ by four men, all of them of the Ansar: Ubayy, Mu'adh ibn Jabal, Abu Zayd and Zayd ibn Thabit. Abu Zayd was one of Anas's uncles.", "collected in the lifetime of the Prophet (ﷺ) by four (men)"),
      difficulty: 2,
      questions: [
        { q: "Bukhari 3810: how many men of the Ansar gathered the Quran in his ﷺ time?", a: "Four", wrong: ["Two", "Seven", "Ten"], why: "Anas: it was gathered by four men, all of the Ansar." },
        { q: "Who was NOT one of the four Ansar in Bukhari 3810?", a: "Sa'd ibn Mu'adh", wrong: ["Ubayy ibn Ka'b", "Zayd ibn Thabit", "Abu Zayd"], why: "The four were Ubayy, Mu'adh, Abu Zayd and Zayd ibn Thabit." },
        { q: "Who was Abu Zayd to Anas?", a: "One of his uncles", wrong: ["His brother", "His teacher", "His son"], why: "Anas said: one of my uncles." },
        { q: "The four who gathered the Quran in Bukhari 3810 were all of the Ansar.", tf: true, why: "Anas: all of them from the Ansar." }
      ]
    },
    {
      slug: "four-teachers",
      title: "Learn the Quran from four",
      line: "One of four people to learn the Quran from.",
      facts: ["The four: Ibn Mas'ud, Salim, Ubayy ibn Ka'b and Mu'adh.", "They recited the Quran very well.", "Abdullah ibn Amr heard the Prophet ﷺ say this."],
      source: hadith("bukhari", "3758", "Abdullah ibn Amr", "Sahih", "The Prophet ﷺ said: learn the recitation of the Quran from four: Abdullah ibn Mas'ud, Salim the freed slave of Abu Hudhayfah, Ubayy ibn Ka'b and Mu'adh ibn Jabal.", "four persons"),
      difficulty: 2,
      questions: [
        { q: "How many people did the Prophet ﷺ name to learn the Quran from?", a: "Four", wrong: ["Two", "Ten", "Seventy"], why: "Learn the Quran from four people." },
        { q: "Who was NOT one of the four?", a: "Abu Hurairah", wrong: ["Ibn Mas'ud", "Ubayy ibn Ka'b", "Salim"], why: "The four were Ibn Mas'ud, Salim, Ubayy and Mu'adh." },
        { q: "The Prophet ﷺ trusted Mu'adh to teach the Quran.", tf: true, why: "He named him among the four." }
      ]
    },
    {
      slug: "donkey-ufayr",
      title: "On the donkey Ufayr",
      line: "Mu'adh rode behind him ﷺ on a donkey called Ufayr.",
      facts: ["He ﷺ asked: do you know Allah's right?", "Mu'adh: Allah and His Messenger know best", "Do not tell them, lest they rely on it"],
      source: hadith("bukhari", "2856", "Mu'adh ibn Jabal", "Sahih", "Mu'adh: I rode behind the Prophet ﷺ on a donkey called Ufayr. He asked: Mu'adh, do you know Allah's right over His servants, and their right over Him? Allah's right is that they worship Him and join nothing with Him, and their right is that He does not punish one who joins nothing with Him. I said: shall I not give the people this good news? He said: do not tell them, lest they rely on it.", "a companion rider of the Prophet (ﷺ) on a donkey called"),
      difficulty: 2,
      questions: [
        { q: "Bukhari 2856: what was the donkey called?", a: "Ufayr", wrong: ["Qaswa", "Duldul", "Adba"], why: "Mu'adh: on a donkey called Ufayr." },
        { q: "Asked about Allah's right, what did Mu'adh first answer?", a: "Allah and His Messenger know best", wrong: ["To pray five times", "To give zakat", "I do not want to know"], why: "He said: Allah and His Messenger know best." },
        { q: "Why did he ﷺ say: do not tell them?", a: "Lest they rely on it", wrong: ["It was a secret of Badr", "It was not true", "They would not believe"], why: "He said: do not tell them, lest they rely on it." },
        { q: "What is the servants' right over Allah in this ride?", a: "He does not punish those who join none with Him", wrong: ["He gives them wealth", "He makes them kings", "He lets them do anything"], why: "Their right: He does not punish one who joins nothing with Him." },
        { q: "Mu'adh wanted to give the people this good news.", tf: true, why: "He asked: shall I not give the people the good news?" }
      ]
    },
    {
      slug: "riding-behind",
      title: "Riding behind the Prophet ﷺ",
      line: "Riding behind him, Mu'adh learned Allah's right on us.",
      facts: ["The Prophet ﷺ called his name three times.", "Allah's right: worship Him alone.", "Their right on Him: He will not punish those who do so."],
      source: hadith("bukhari", "6500", "Mu'adh ibn Jabal", "Sahih", "I was riding behind the Prophet ﷺ with only the back of the saddle between us. He said: O Mu'adh, do you know Allah's right over His servants? To worship Him and join nothing with Him. And their right on Allah is that He does not punish them.", "there was nothing between me and him except the back of the saddle"),
      difficulty: 2,
      questions: [
        { q: "What is Allah's right over His servants?", a: "To worship Him alone", wrong: ["To pay taxes", "To travel", "To build houses"], why: "Worship Him and join nothing with Him." },
        { q: "Where was Mu'adh when he learned this?", a: "Riding behind the Prophet ﷺ", wrong: ["In the market", "At Badr", "In Yemen"], why: "Only the back of the saddle was between them." },
        { q: "The Prophet ﷺ called Mu'adh only once.", tf: false, why: "He called him again and again, to make him listen well." }
      ]
    },
    {
      slug: "i-love-you",
      title: "\"I love you, Mu'adh\"",
      line: "The Prophet ﷺ held his hand: by Allah, I love you, Mu'adh.",
      facts: ["Then he taught him a dua for after every prayer.", "O Allah, help me remember You, thank You, and worship You well.", "Mu'adh passed it on to his students."],
      source: hadith("abudawud", "1522", "Mu'adh ibn Jabal", "Sahih", "The Prophet ﷺ took Mu'adh's hand and said: by Allah, I love you, Mu'adh. Never leave saying after every prayer: O Allah, help me to remember You, to thank You and to worship You well.", "By Allah, I love you"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ tell Mu'adh as he held his hand?", a: "By Allah, I love you", wrong: ["Go to Yemen now", "You are late", "Pray more"], why: "Then he gave him advice." },
        { q: "When should this dua be said?", a: "After every prayer", wrong: ["Only on Friday", "Only in Ramadan", "Before eating"], why: "Never leave it after every prayer." },
        { q: "What do we ask Allah's help for in this dua?", a: "Remembering, thanking and worshipping Him well", wrong: ["Getting rich fast", "Winning arguments", "Becoming famous"], why: "Help me to remember You, thank You and worship You well." }
      ]
    },
    {
      slug: "long-prayer",
      title: "Keep it light",
      line: "Mu'adh led Isha with Al-Baqarah and was told: lighter!",
      facts: ["A tired farmer left the long prayer.", "The Prophet ﷺ asked: are you putting people to trial?", "Behind the imam are the old, the weak and the needy."],
      source: hadith("bukhari", "705", "Jabir ibn Abdullah", "Sahih", "Mu'adh recited Al-Baqarah in Isha and a man with his camels left. The Prophet ﷺ said: O Mu'adh, are you putting the people to trial? Recite Al-A'la, Ash-Shams or Al-Layl, for the old, the weak and the needy pray behind you.", "for the old, the weak and the needy pray behind you"),
      difficulty: 3,
      questions: [
        { q: "Which surah did Mu'adh recite in Isha?", a: "Al-Baqarah", wrong: ["Al-Ikhlas", "Al-Kawthar", "Al-Asr"], why: "A very long surah for a tired man." },
        { q: "Which surahs did the Prophet ﷺ suggest instead?", a: "Al-A'la, Ash-Shams, Al-Layl", wrong: ["Al-Baqarah and Ali Imran", "No surahs at all", "Only Al-Kahf"], why: "Shorter surahs for the people." },
        { q: "Why should an imam keep the prayer light?", a: "The old, weak and needy pray behind", wrong: ["Imams must hurry home", "Long prayers are always wrong", "To finish before the market"], why: "He cares for everyone behind him." }
      ]
    },
    {
      slug: "head-of-the-matter",
      title: "The head of the matter",
      line: "On a journey, Mu'adh asked for a deed that brings Paradise.",
      facts: ["Its head is Islam, its pillar the prayer", "Its peak is jihad", "He ﷺ held his tongue: restrain this"],
      source: hadith("tirmidhi", "2616", "Mu'adh ibn Jabal", "Sahih", "Mu'adh asked on a journey: tell me of a deed that takes me into Paradise and keeps me from the Fire. He ﷺ said: worship Allah and join none with Him, pray, give zakat, fast Ramadan and make Hajj. Then: fasting is a shield, and charity puts out sins as water puts out fire. The head of the matter is Islam, its pillar is the prayer, and its peak is jihad. Then he took hold of his tongue and said: restrain this. Are people thrown on their faces into the Fire except for what their tongues reap?", "The head of the matter is Islam, and its pillar is the Salat"),
      difficulty: 3,
      questions: [
        { q: "Tirmidhi 2616: what did Mu'adh ask for on the journey?", a: "A deed that takes him into Paradise", wrong: ["A horse for the road", "A post in Yemen", "A share of spoils"], why: "He asked: tell me of a deed that takes me into Paradise." },
        { q: "What is the pillar of the matter, he ﷺ said?", a: "The prayer", wrong: ["Zakat", "Hajj", "Fasting"], why: "The head is Islam, and its pillar is the prayer." },
        { q: "What puts out sins as water puts out fire?", a: "Charity", wrong: ["Sleep", "Travel", "Silence"], why: "Charity puts out sins as water puts out fire." },
        { q: "What did he ﷺ take hold of and say: restrain this?", a: "His tongue", wrong: ["His sword", "His hand", "His purse"], why: "He took hold of his tongue and said: restrain this." },
        { q: "What did he ﷺ call fasting?", a: "A shield", wrong: ["A burden", "A feast", "A journey"], why: "He said: fasting is a shield." },
        { q: "He ﷺ said our words will not be held against us.", tf: false, why: "He said people are thrown into the Fire for what their tongues reap." }
      ]
    },
    {
      slug: "tabuk-spring",
      title: "The spring of Tabuk",
      line: "At Tabuk he ﷺ said: Mu'adh, you may see gardens here.",
      facts: ["He ﷺ joined the prayers on the march", "The spring was thin as a shoelace", "Then the water gushed for everyone"],
      source: hadith("muslim", "706", "Mu'adh ibn Jabal", "Sahih", "Mu'adh: we went with the Messenger of Allah ﷺ to Tabuk, and he joined Zuhr with Asr and Maghrib with Isha. He said: tomorrow you will reach the spring of Tabuk; let no one touch its water until I come. Its flow was thin as a shoelace. He washed his hands and face in a little of it, put it back, and the spring gushed with much water, and the people drank. Then he said: Mu'adh, if you live long, you may well see this place filled with gardens.", "if you live long that you see what is here filled with gardens"),
      difficulty: 3,
      questions: [
        { q: "Muslim 706: on which campaign was Mu'adh with him ﷺ?", a: "Tabuk", wrong: ["Badr", "Khaybar", "Hunayn"], why: "Mu'adh: we went out with him on the Tabuk campaign." },
        { q: "Which prayers did he ﷺ join on the march to Tabuk?", a: "Zuhr with Asr, Maghrib with Isha", wrong: ["Fajr with Zuhr", "Asr with Maghrib", "Isha with Fajr"], why: "He joined Zuhr and Asr, and Maghrib and Isha." },
        { q: "How thin was the spring of Tabuk when they came?", a: "Like a shoelace", wrong: ["Like a river", "Like a lake", "Like rain"], why: "It was a thin flow, like a shoelace." },
        { q: "What did he ﷺ tell Mu'adh he might see if he lived long?", a: "The place filled with gardens", wrong: ["The place turned to sand", "A great city of kings", "A new mosque"], why: "Mu'adh, if you live long, you may see this place filled with gardens." },
        { q: "Mu'adh, asked why he ﷺ joined prayers, said: so his ummah would not be put to hardship.", tf: true, why: "Mu'adh: he wanted his ummah not to be put to hardship." }
      ]
    },
    {
      slug: "halal-haram",
      title: "Knows halal and haram best",
      line: "Mu'adh knew best of all the ummah what is halal and haram.",
      facts: ["The Prophet ﷺ praised several companions for one gift each.", "Abu Bakr was the most merciful.", "Mu'adh knew best the lawful and the unlawful."],
      source: hadith("tirmidhi", "3790", "Anas ibn Malik", "Sahih", "The Prophet ﷺ said: the most merciful of my ummah is Abu Bakr... the most knowledgeable of the lawful and unlawful is Mu'adh ibn Jabal... and the trustworthy one of this ummah is Abu Ubaydah.", "concerning the lawful and unlawful"),
      difficulty: 3,
      questions: [
        { q: "What did Mu'adh know best of all?", a: "What is halal and haram", wrong: ["Poetry", "Trade", "Horse riding"], why: "The most knowledgeable of the lawful and unlawful." },
        { q: "Whom did the Prophet ﷺ call the most merciful of the ummah?", a: "Abu Bakr", wrong: ["Umar", "Mu'adh", "Khalid"], why: "The most merciful of my ummah is Abu Bakr." },
        { q: "Who was called the trustworthy one of this ummah?", a: "Abu Ubaydah", wrong: ["Mu'adh", "Uthman", "Ali"], why: "Every nation has a trustworthy one." }
      ]
    },
    {
      slug: "make-it-easy",
      title: "\"Make things easy\"",
      line: "Sending him to Yemen, the Prophet ﷺ said: make things easy.",
      facts: ["Mu'adh and Abu Musa each led one part of Yemen.", "Give good news, do not drive people away.", "When near each other's land, they visited each other."],
      source: hadith("bukhari", "4341", "Abu Burdah", "Sahih", "The Prophet ﷺ sent Abu Musa and Mu'adh to Yemen, each over one province, and said: make things easy for the people and do not make them hard; give good news and do not drive them away.", "Facilitate things for the people and do not make things difficult for them"),
      difficulty: 3,
      questions: [
        { q: "Where was Mu'adh sent?", a: "Yemen", wrong: ["Sham", "Egypt", "Persia"], why: "With Abu Musa, each over one part." },
        { q: "What was the Prophet's ﷺ advice to them?", a: "Make things easy, not hard", wrong: ["Be very strict", "Take their wealth", "Stay silent"], why: "Facilitate, and give good news." },
        { q: "Who went to Yemen with Mu'adh?", a: "Abu Musa al-Ash'ari", wrong: ["Abu Jahl", "Abu Hurairah", "Abu Dharr"], why: "Yemen had two provinces, one each." }
      ]
    },
    {
      slug: "sleep-as-worship",
      title: "Reward even for sleep",
      line: "Mu'adh hoped for reward for his sleep, as for his prayer.",
      facts: ["Abu Musa read the Quran bit by bit", "Mu'adh slept, then rose to pray", "The two visited each other"],
      source: hadith("bukhari", "4344", "Abu Burdah", "Sahih", "He ﷺ sent Abu Musa and Mu'adh to Yemen and said: make things easy, not hard, give good news, do not drive away, and work together. Mu'adh asked Abu Musa: how do you recite the Quran? He said: standing, sitting and on my mount, bit by bit. Mu'adh said: but I sleep, then get up. I hope for reward for my sleep as I hope for it for my night prayer.", "I sleep and hope for"),
      difficulty: 3,
      questions: [
        { q: "Bukhari 4344: how did Abu Musa recite the Quran?", a: "Bit by bit, standing, sitting and riding", wrong: ["Only in the mosque", "Once a month", "Only at Fajr"], why: "He said: standing, sitting, on my mount, bit by bit." },
        { q: "Mu'adh said he hoped for reward for what, as for his night prayer?", a: "His sleep", wrong: ["His food", "His trade", "His travel"], why: "I hope for reward for my sleep as for my night prayer." },
        { q: "What did he ﷺ say of every intoxicant when Abu Musa asked?", a: "It is forbidden", wrong: ["It is allowed in Yemen", "It is disliked only", "It is for medicine"], why: "He said: every intoxicant is forbidden." },
        { q: "Besides making things easy, what did he ﷺ ask the two of them to do?", a: "Work together", wrong: ["Compete", "Stay apart", "Write to Quraysh"], why: "He said: work together, and obey each other." },
        { q: "Mu'adh stayed up all night and never slept.", tf: false, why: "He said: I sleep, then I get up." }
      ]
    },
    {
      slug: "first-things-first",
      title: "First things first",
      line: "Teach Tawhid first, then prayer, then zakat.",
      facts: ["Zakat is taken from the rich and given to their poor.", "Do not take the best of their wealth.", "Fear the dua of the oppressed: nothing blocks it from Allah."],
      source: hadith("bukhari", "1496", "Ibn Abbas", "Sahih", "The Prophet ﷺ told Mu'adh: invite them first to the testimony of faith, then the five prayers, then zakat from their rich to their poor. Avoid taking the best of their wealth, and fear the dua of the oppressed, for there is no screen between it and Allah.", "there is no screen between his invocation and Allah"),
      difficulty: 4,
      questions: [
        { q: "What was Mu'adh to teach first?", a: "The testimony of faith", wrong: ["Zakat", "Hajj", "Trade rules"], why: "Tawhid comes first, then prayer, then zakat." },
        { q: "Whose dua has no screen before Allah?", a: "The oppressed", wrong: ["The richest man", "The king", "Only the scholars"], why: "Fear the dua of the oppressed." },
        { q: "Zakat is taken from the poor and given to the rich.", tf: false, why: "It is taken from the rich and given to the poor." }
      ]
    },
    {
      slug: "the-farewell",
      title: "Walking beside his mount",
      line: "Seeing Mu'adh off to Yemen, he ﷺ walked while Mu'adh rode.",
      facts: ["He ﷺ gave him advice on the way", "You may not meet me after this year", "Mu'adh wept at the parting"],
      source: siyar(1, 448, "Mu'adh ibn Jabal", "Asim ibn Humayd: when the Prophet ﷺ sent Mu'adh to Yemen, he went out with him giving him advice, Mu'adh riding and the Messenger of Allah ﷺ walking beside his mount. When he finished he said: Mu'adh, you may not meet me after this year of mine, and perhaps you will pass by my mosque and my grave. Mu'adh wept, grieved at leaving the Messenger of Allah ﷺ.", "يمشي تحت راحلته"),
      difficulty: 2,
      questions: [
        { q: "Siyar 1/448: seeing Mu'adh off to Yemen, how did he ﷺ go along?", a: "Walking beside Mu'adh's mount", wrong: ["Riding ahead of him", "On a horse behind him", "He stayed at the mosque"], why: "Mu'adh rode, and the Messenger of Allah ﷺ walked beside his mount." },
        { q: "What did he ﷺ tell Mu'adh about meeting again?", a: "You may not meet me after this year", wrong: ["Come back next Ramadan", "We meet at Hajj", "Write to me every month"], source: siyar(1, 448, "Mu'adh ibn Jabal", "Asim ibn Humayd: when the Prophet ﷺ sent Mu'adh to Yemen, he went out with him giving him advice, Mu'adh riding and the Messenger of Allah ﷺ walking beside his mount. When he finished he said: Mu'adh, you may not meet me after this year of mine, and perhaps you will pass by my mosque and my grave. Mu'adh wept, grieved at leaving the Messenger of Allah ﷺ.", "إنك عسى أن لا تلقاني بعد عامي هذا"), why: "He said: you may not meet me after this year of mine." },
        { q: "What did he ﷺ say Mu'adh might pass by instead?", a: "His mosque and his grave", wrong: ["His house and his garden", "The cave of Hira", "The well of Zamzam"], source: siyar(1, 448, "Mu'adh ibn Jabal", "Asim ibn Humayd: when the Prophet ﷺ sent Mu'adh to Yemen, he went out with him giving him advice, Mu'adh riding and the Messenger of Allah ﷺ walking beside his mount. When he finished he said: Mu'adh, you may not meet me after this year of mine, and perhaps you will pass by my mosque and my grave. Mu'adh wept, grieved at leaving the Messenger of Allah ﷺ.", "ولعلك أن تمر بمسجدي وقبري"), why: "Perhaps you will pass by my mosque and my grave." },
        { q: "Mu'adh wept, grieved at leaving the Messenger of Allah ﷺ.", tf: true, source: siyar(1, 448, "Mu'adh ibn Jabal", "Asim ibn Humayd: when the Prophet ﷺ sent Mu'adh to Yemen, he went out with him giving him advice, Mu'adh riding and the Messenger of Allah ﷺ walking beside his mount. When he finished he said: Mu'adh, you may not meet me after this year of mine, and perhaps you will pass by my mosque and my grave. Mu'adh wept, grieved at leaving the Messenger of Allah ﷺ.", "فبكى معاذ جشعا لفراق رسول الله"), why: "Mu'adh wept, grieved at the parting." }
      ]
    },
    {
      slug: "saddle-cloth",
      title: "Home with his saddle cloth",
      line: "Sent for zakat, Mu'adh came home with only his saddle cloth.",
      facts: ["Umar sent him to Banu Kilab, or others", "He gave out all that was theirs", "Told by Sa'id ibn al-Musayyib"],
      source: siyar(1, 454, "Mu'adh ibn Jabal", "Sa'id ibn al-Musayyib: Umar sent Mu'adh to collect the zakat of Banu Kilab, or others. He shared out among them all that was theirs, leaving nothing, and came back with only the saddle cloth he had gone out with, on his neck.", "حتى جاء بحلسه الذي خرج به على رقبته"),
      difficulty: 2,
      questions: [
        { q: "Siyar 1/454: who sent Mu'adh to collect zakat from Banu Kilab?", a: "Umar", wrong: ["Abu Bakr", "Abu Ubaydah", "Khalid"], why: "Sa'id ibn al-Musayyib: Umar sent Mu'adh as a collector." },
        { q: "What did Mu'adh do with what he collected from them?", a: "Shared it all among them", wrong: ["Kept a fifth", "Sent it to Madinah", "Bought land with it"], source: siyar(1, 454, "Mu'adh ibn Jabal", "Sa'id ibn al-Musayyib: Umar sent Mu'adh to collect the zakat of Banu Kilab, or others. He shared out among them all that was theirs, leaving nothing, and came back with only the saddle cloth he had gone out with, on his neck.", "فقسم فيهم فيئهم حتى لم يدع شيئا"), why: "He shared it among them, leaving nothing." },
        { q: "What did Mu'adh come home with?", a: "The saddle cloth he went out with", wrong: ["A bag of gold", "Two camels", "A new sword"], why: "He came back with only his saddle cloth on his neck." },
        { q: "Mu'adh came home rich from collecting zakat.", tf: false, why: "He came back with only the saddle cloth he had gone out with." }
      ]
    },
    {
      slug: "two-dinars",
      title: "Only two dinars left",
      line: "Mu'adh gave away Umar's gold until two dinars were left.",
      facts: ["Umar tested him with four hundred dinars", "His wife said: we are poor too", "Umar: they are brothers, one like the other"],
      source: siyar(1, 456, "Mu'adh ibn Jabal", "Mu'adh gave his reason: Allah says in His Book: and the remembrance of Allah is greater (29:45). Malik ad-Dar: Umar sent four hundred dinars to Abu Ubaydah, and sent the like to Mu'adh. Mu'adh told his slave girl: take this much to such a house, and this much to such a house. His wife looked in and said: by Allah, we are poor too, give us. Only two dinars were left in the cloth, and he tossed them to her. Umar was glad and said: they are brothers, one like the other.", "ولم يبق في الخرقة إلا ديناران"),
      difficulty: 2,
      questions: [
        { q: "Siyar 1/456: how many dinars did Umar send to Mu'adh?", a: "Four hundred", wrong: ["Forty", "Four thousand", "Ten"], why: "Umar readied the like of Abu Ubaydah's four hundred for Mu'adh." },
        { q: "What did Mu'adh's wife say when she looked in?", a: "We are poor too, give us", wrong: ["Keep it all", "Send it back", "Buy a house"], source: siyar(1, 456, "Mu'adh ibn Jabal", "Mu'adh gave his reason: Allah says in His Book: and the remembrance of Allah is greater (29:45). Malik ad-Dar: Umar sent four hundred dinars to Abu Ubaydah, and sent the like to Mu'adh. Mu'adh told his slave girl: take this much to such a house, and this much to such a house. His wife looked in and said: by Allah, we are poor too, give us. Only two dinars were left in the cloth, and he tossed them to her. Umar was glad and said: they are brothers, one like the other.", "ونحن - والله - مساكين، فأعطنا"), why: "She said: by Allah, we are poor too, give us." },
        { q: "How many dinars were left in the cloth for her?", a: "Two", wrong: ["None", "Ten", "One hundred"], why: "Only two dinars were left, and he tossed them to her." },
        { q: "What did Umar say of Abu Ubaydah and Mu'adh?", a: "They are brothers, one like the other", wrong: ["They waste money", "They must pay it back", "Only one is wise"], source: siyar(1, 456, "Mu'adh ibn Jabal", "Mu'adh gave his reason: Allah says in His Book: and the remembrance of Allah is greater (29:45). Malik ad-Dar: Umar sent four hundred dinars to Abu Ubaydah, and sent the like to Mu'adh. Mu'adh told his slave girl: take this much to such a house, and this much to such a house. His wife looked in and said: by Allah, we are poor too, give us. Only two dinars were left in the cloth, and he tossed them to her. Umar was glad and said: they are brothers, one like the other.", "إنهم إخوة بعضهم من بعض"), why: "Umar was glad and said: they are brothers, one like the other." },
        { q: "Umar was angry when he heard what Mu'adh did.", tf: false, why: "Umar was glad of it." }
      ]
    },
    {
      slug: "whoever-wants-fiqh",
      title: "Whoever wants fiqh",
      line: "At al-Jabiyah, Umar said: whoever wants fiqh, go to Mu'adh.",
      facts: ["Al-Jabiyah is in Sham", "Fiqh is understanding the religion", "Umar spoke to all the people"],
      source: siyar(1, 452, "Mu'adh ibn Jabal", "Ali ibn Rabah: Umar addressed the people at al-Jabiyah and said: whoever wants fiqh, let him come to Mu'adh ibn Jabal.", "من أراد الفقه، فليأت معاذ بن جبل"),
      difficulty: 2,
      questions: [
        { q: "Siyar 1/452: where did Umar give the talk that named Mu'adh?", a: "Al-Jabiyah", wrong: ["Madinah", "Makkah", "Kufa"], source: siyar(1, 452, "Mu'adh ibn Jabal", "Ali ibn Rabah: Umar addressed the people at al-Jabiyah and said: whoever wants fiqh, let him come to Mu'adh ibn Jabal.", "خطب عمر الناس بالجابية"), why: "Umar addressed the people at al-Jabiyah." },
        { q: "Whoever wants fiqh, said Umar, should go to whom?", a: "Mu'adh ibn Jabal", wrong: ["Ubayy ibn Ka'b", "Khalid ibn al-Walid", "Abu Hurayrah"], why: "Umar: whoever wants fiqh, let him come to Mu'adh ibn Jabal." },
        { q: "What does fiqh mean?", a: "Understanding the religion", wrong: ["Poetry", "Horse riding", "Trade"], why: "Fiqh is understanding the rules of the religion." },
        { q: "Umar sent people to Mu'adh for fiqh.", tf: true, why: "He said: whoever wants fiqh, let him come to Mu'adh." }
      ]
    },
    {
      slug: "silent-young-man",
      title: "The silent young man of Hims",
      line: "Among thirty elders in Hims, the people turned to young Mu'adh.",
      facts: ["He sat silent among them", "When they differed, they asked him", "Light and pearls, said Abu Bahriyyah"],
      source: siyar(1, 453, "Mu'adh ibn Jabal", "Al-Khawlani: I entered the mosque of Hims and found about thirty older men of the Companions. Among them was a young man with dark-lined eyes and shining teeth, silent. When the people differed, they turned to him and asked him. I asked: who is this? They said: Mu'adh ibn Jabal. Love for him fell into my heart.", "فإذا امترى القوم، أقبلوا عليه، فسألوه"),
      difficulty: 3,
      questions: [
        { q: "Siyar 1/453: about how many older Companions sat in the mosque of Hims?", a: "Thirty", wrong: ["Three", "Three hundred", "Seven"], source: siyar(1, 453, "Mu'adh ibn Jabal", "Al-Khawlani: I entered the mosque of Hims and found about thirty older men of the Companions. Among them was a young man with dark-lined eyes and shining teeth, silent. When the people differed, they turned to him and asked him. I asked: who is this? They said: Mu'adh ibn Jabal. Love for him fell into my heart.", "نحو من ثلاثين كهلا من الصحابة"), why: "He found about thirty older men of the Companions." },
        { q: "When the elders differed, what did they do?", a: "Turned to Mu'adh and asked him", wrong: ["Left the mosque", "Wrote to Umar", "Cast lots"], why: "When the people differed, they turned to him and asked him." },
        { q: "How was the young Mu'adh sitting among them?", a: "Silent", wrong: ["Speaking loudly", "Reciting poetry", "Asleep"], source: siyar(1, 453, "Mu'adh ibn Jabal", "Al-Khawlani: I entered the mosque of Hims and found about thirty older men of the Companions. Among them was a young man with dark-lined eyes and shining teeth, silent. When the people differed, they turned to him and asked him. I asked: who is this? They said: Mu'adh ibn Jabal. Love for him fell into my heart.", "براق الثنايا، ساكت"), why: "A young man with shining teeth, silent." },
        { q: "Siyar 1/455: when Mu'adh spoke, what seemed to come from his mouth?", a: "Light and pearls", wrong: ["Fire and smoke", "Gold and silver", "Honey and milk"], source: siyar(1, 455, "Mu'adh ibn Jabal", "Abu Qilabah: a man asked the Companions for advice. Mu'adh, last of them, said: you cannot do without your share of this world, but you are poorer for your share of the Hereafter. Begin with it, and it will gather your share of this world for you. Mu'adh: I have not spat to my right since I became Muslim. Abu Bahriyyah: in the mosque of Hims I saw a young man with people around him; when he spoke, it was as if light and pearls came from his mouth. It was Mu'adh. Mu'adh: no deed of a person saves him more from Allah's punishment than the remembrance of Allah. They asked: not even jihad? He said: no, unless he strikes with his sword until it breaks.", "كأنما يخرج من فيه نور ولؤلؤ"), why: "Abu Bahriyyah: as if light and pearls came from his mouth." },
        { q: "The man from Khawlan said love for Mu'adh fell into his heart.", tf: true, source: siyar(1, 453, "Mu'adh ibn Jabal", "Al-Khawlani: I entered the mosque of Hims and found about thirty older men of the Companions. Among them was a young man with dark-lined eyes and shining teeth, silent. When the people differed, they turned to him and asked him. I asked: who is this? They said: Mu'adh ibn Jabal. Love for him fell into my heart.", "فوقعت محبته في قلبي"), why: "He said: love for him fell into my heart." }
      ]
    },
    {
      slug: "like-ibrahim",
      title: "A teacher of good",
      line: "Ibn Mas'ud said Mu'adh was an ummah, like Ibrahim.",
      facts: ["Ummah: a teacher of good", "Qanit: one who obeys Allah", "We likened him to Ibrahim"],
      quote: quranQuote(16, 120),
      source: siyar(1, 451, "Mu'adh ibn Jabal", "Ash-Sha'bi: Abdullah ibn Mas'ud recited: Mu'adh was an ummah, devoutly obedient to Allah, upright. Farwah ibn Nawfal said: it was Ibrahim. Abdullah said it again, then said: the ummah is the teacher of good, and the qanit is the obedient one, and Mu'adh was like that. In another report he was asked: did you forget it? He said: no, but we used to liken him to Ibrahim.", "إن الأمة: معلم الخير، والقانت: المطيع"),
      difficulty: 3,
      questions: [
        { q: "Siyar 1/451: Ibn Mas'ud said Mu'adh was an ummah. What does ummah mean in his words?", a: "A teacher of good", wrong: ["A whole nation", "A king", "A traveler"], why: "Ibn Mas'ud: the ummah is the teacher of good." },
        { q: "What does qanit mean, said Ibn Mas'ud?", a: "The obedient one", wrong: ["The rich one", "The loud one", "The fighter"], why: "The qanit is the obedient one." },
        { q: "The words come from 16:120, about which prophet?", a: "Ibrahim", wrong: ["Musa", "Nuh", "Yunus"], why: "Ibrahim was an ummah, devoutly obedient to Allah, upright." },
        { q: "Whom did they liken Mu'adh to, said Ibn Mas'ud?", a: "Ibrahim", wrong: ["Sulayman", "Yusuf", "Isa"], source: siyar(1, 451, "Mu'adh ibn Jabal", "Ash-Sha'bi: Abdullah ibn Mas'ud recited: Mu'adh was an ummah, devoutly obedient to Allah, upright. Farwah ibn Nawfal said: it was Ibrahim. Abdullah said it again, then said: the ummah is the teacher of good, and the qanit is the obedient one, and Mu'adh was like that. In another report he was asked: did you forget it? He said: no, but we used to liken him to Ibrahim.", "ولكنا كنا نشبهه بإبراهيم"), why: "He said: we used to liken him to Ibrahim." },
        { q: "Ibn Mas'ud said these words about Mu'adh by mistake.", tf: false, why: "Asked if he forgot, he said: no, we used to liken him to Ibrahim." }
      ]
    },
    {
      slug: "never-to-the-right",
      title: "Never to the right",
      line: "Mu'adh never spat to his right from the day he became Muslim.",
      facts: ["He kept this manner all his life", "Told by Abdullah ibn as-Samit"],
      source: siyar(1, 455, "Mu'adh ibn Jabal", "Abu Qilabah: a man asked the Companions for advice. Mu'adh, last of them, said: you cannot do without your share of this world, but you are poorer for your share of the Hereafter. Begin with it, and it will gather your share of this world for you. Mu'adh: I have not spat to my right since I became Muslim. Abu Bahriyyah: in the mosque of Hims I saw a young man with people around him; when he spoke, it was as if light and pearls came from his mouth. It was Mu'adh. Mu'adh: no deed of a person saves him more from Allah's punishment than the remembrance of Allah. They asked: not even jihad? He said: no, unless he strikes with his sword until it breaks.", "ما بزقت على يميني منذ أسلمت"),
      difficulty: 2,
      questions: [
        { q: "Siyar 1/455: to which side did Mu'adh never spit?", a: "His right", wrong: ["His left", "Behind him", "Toward the sky"], why: "He said: I have not spat to my right since I became Muslim." },
        { q: "Since when had Mu'adh kept from spitting to his right?", a: "Since he became Muslim", wrong: ["Since Badr", "Since Yemen", "Since Umar's time"], why: "He said: since I became Muslim." },
        { q: "Mu'adh kept this small manner from the day he became Muslim.", tf: true, why: "Not once since he became Muslim, he said." }
      ]
    },
    {
      slug: "dhikr-saves",
      title: "Nothing saves like dhikr",
      line: "Mu'adh: no deed saves from punishment like Allah's remembrance.",
      facts: ["They asked: not even jihad?", "Only if he fights till his sword breaks", "He read: Allah's remembrance is greater"],
      quote: quranQuote(29, 45),
      source: siyar(1, 455, "Mu'adh ibn Jabal", "Abu Qilabah: a man asked the Companions for advice. Mu'adh, last of them, said: you cannot do without your share of this world, but you are poorer for your share of the Hereafter. Begin with it, and it will gather your share of this world for you. Mu'adh: I have not spat to my right since I became Muslim. Abu Bahriyyah: in the mosque of Hims I saw a young man with people around him; when he spoke, it was as if light and pearls came from his mouth. It was Mu'adh. Mu'adh: no deed of a person saves him more from Allah's punishment than the remembrance of Allah. They asked: not even jihad? He said: no, unless he strikes with his sword until it breaks.", "ما عمل آدمي عملا أنجى له من عذاب الله من ذكر الله"),
      difficulty: 3,
      questions: [
        { q: "Siyar 1/455: which deed saves most from Allah's punishment, said Mu'adh?", a: "The remembrance of Allah", wrong: ["Building houses", "Long journeys", "Keeping silent"], why: "Nothing saves a person more than the remembrance of Allah." },
        { q: "They asked Mu'adh: not even what?", a: "Jihad in Allah's way", wrong: ["Hajj", "Trade", "Sleep"], why: "They said: not even jihad in the way of Allah?" },
        { q: "When could jihad match it, said Mu'adh?", a: "If he strikes till his sword breaks", wrong: ["If he wins spoils", "If he rides a horse", "If he fights one day"], source: siyar(1, 455, "Mu'adh ibn Jabal", "Abu Qilabah: a man asked the Companions for advice. Mu'adh, last of them, said: you cannot do without your share of this world, but you are poorer for your share of the Hereafter. Begin with it, and it will gather your share of this world for you. Mu'adh: I have not spat to my right since I became Muslim. Abu Bahriyyah: in the mosque of Hims I saw a young man with people around him; when he spoke, it was as if light and pearls came from his mouth. It was Mu'adh. Mu'adh: no deed of a person saves him more from Allah's punishment than the remembrance of Allah. They asked: not even jihad? He said: no, unless he strikes with his sword until it breaks.", "إلا أن يضرب بسيفه حتى ينقطع"), why: "No, unless he strikes with his sword until it breaks." },
        { q: "Which ayah did Mu'adh give as his reason?", a: "And the remembrance of Allah is greater", wrong: ["Allah is with the patient", "Read in the name of your Lord", "Say: He is Allah, One"], source: siyar(1, 456, "Mu'adh ibn Jabal", "Mu'adh gave his reason: Allah says in His Book: and the remembrance of Allah is greater (29:45). Malik ad-Dar: Umar sent four hundred dinars to Abu Ubaydah, and sent the like to Mu'adh. Mu'adh told his slave girl: take this much to such a house, and this much to such a house. His wife looked in and said: by Allah, we are poor too, give us. Only two dinars were left in the cloth, and he tossed them to her. Umar was glad and said: they are brothers, one like the other.", "ولذكر الله أكبر"), why: "Allah says: and the remembrance of Allah is greater (29:45)." },
        { q: "Mu'adh said dhikr is a small deed with little reward.", tf: false, why: "He said no deed saves more from Allah's punishment." }
      ]
    },
    {
      slug: "your-share",
      title: "Begin with the Hereafter",
      line: "Mu'adh: you need this world, but you need the Hereafter more.",
      facts: ["A man asked the Companions for advice", "Mu'adh spoke last of them", "Begin with your share of the Hereafter"],
      source: siyar(1, 455, "Mu'adh ibn Jabal", "Abu Qilabah: a man asked the Companions for advice. Mu'adh, last of them, said: you cannot do without your share of this world, but you are poorer for your share of the Hereafter. Begin with it, and it will gather your share of this world for you. Mu'adh: I have not spat to my right since I became Muslim. Abu Bahriyyah: in the mosque of Hims I saw a young man with people around him; when he spoke, it was as if light and pearls came from his mouth. It was Mu'adh. Mu'adh: no deed of a person saves him more from Allah's punishment than the remembrance of Allah. They asked: not even jihad? He said: no, unless he strikes with his sword until it breaks.", "وأنت إلى نصيبك إلى الآخرة أفقر"),
      difficulty: 3,
      questions: [
        { q: "Siyar 1/455: you cannot do without your share of what, said Mu'adh?", a: "This world", wrong: ["Poetry", "Travel", "Sleep"], source: siyar(1, 455, "Mu'adh ibn Jabal", "Abu Qilabah: a man asked the Companions for advice. Mu'adh, last of them, said: you cannot do without your share of this world, but you are poorer for your share of the Hereafter. Begin with it, and it will gather your share of this world for you. Mu'adh: I have not spat to my right since I became Muslim. Abu Bahriyyah: in the mosque of Hims I saw a young man with people around him; when he spoke, it was as if light and pearls came from his mouth. It was Mu'adh. Mu'adh: no deed of a person saves him more from Allah's punishment than the remembrance of Allah. They asked: not even jihad? He said: no, unless he strikes with his sword until it breaks.", "لا غنى بك عن نصيبك من الدنيا"), why: "He said: you cannot do without your share of this world." },
        { q: "Which share are you poorer for, said Mu'adh?", a: "Your share of the Hereafter", wrong: ["Your share of the spoils", "Your share of land", "Your share of fame"], why: "You are poorer for your share of the Hereafter." },
        { q: "Which share should you begin with?", a: "The Hereafter", wrong: ["This world", "Your trade", "Your house"], why: "Begin with your share of the Hereafter." },
        { q: "Where did Mu'adh stand among those giving advice?", a: "Last of them", wrong: ["First of them", "He gave none", "In the middle"], why: "Mu'adh was the last of the people." },
        { q: "Mu'adh told the man to leave the world fully.", tf: false, why: "He said you cannot do without your share of this world." }
      ]
    },
    {
      slug: "truth-has-light",
      title: "The truth has a light",
      line: "Mu'adh: avoid new things in the religion; the truth has a light.",
      facts: ["He opened sittings: Allah is a just Judge", "Avoid innovations, for they are error", "Even a scholar can slip"],
      source: hadith("abudawud", "4611", "Yazid ibn Umayrah", "Sahih", "Yazid ibn Umayrah, a companion of Mu'adh: whenever he sat to teach, he said: Allah is a just Judge; those who doubt are lost. He said: after you will come trials, when the Quran is easy for all. A man will say: they do not follow me though I read the Quran, so I will bring them something new. Avoid what is newly made, for it is error. Beware the slip of a wise man. Do not let it turn you from him, for he may come back, and you will know the truth when you hear it, for the truth has a light.", "for truth has light"),
      difficulty: 4,
      questions: [
        { q: "Abu Dawud 4611: with what words did Mu'adh open his sittings?", a: "Allah is a just Judge", wrong: ["Peace be upon you all", "Let us begin quickly", "Listen to me"], source: siyar(1, 457, "Mu'adh ibn Jabal", "Yazid ibn Umayrah, a companion of Mu'adh: he never sat in a gathering without saying: Allah is a just Judge, blessed is His name, the doubters are lost. Mu'adh said: avoid the wise man's strange sayings that people talk about, but do not let that turn you from him; he may come back and follow the truth when he hears it, for upon the truth is a light. Umm Salamah: when Abu Ubaydah was struck in the plague of Amwas, he left Mu'adh ibn Jabal in his place.", "الله حكم قسط، تبارك اسمه، هلك المرتابون"), why: "Allah is a just Judge, blessed is His name, the doubters are lost." },
        { q: "What did Mu'adh call what is newly made in the religion?", a: "Error", wrong: ["A gift", "A help", "A light"], why: "Avoid what is newly made, for it is error." },
        { q: "Why should a scholar's slip not turn you from him?", a: "He may come back to the truth", wrong: ["He is never wrong", "His words do not matter", "He will get angry"], why: "He may come back and follow the truth when he hears it." },
        { q: "How will you know the truth when you hear it, said Mu'adh?", a: "The truth has a light", wrong: ["It is always loud", "It comes from the rich", "It is easy to say"], source: siyar(1, 457, "Mu'adh ibn Jabal", "Yazid ibn Umayrah, a companion of Mu'adh: he never sat in a gathering without saying: Allah is a just Judge, blessed is His name, the doubters are lost. Mu'adh said: avoid the wise man's strange sayings that people talk about, but do not let that turn you from him; he may come back and follow the truth when he hears it, for upon the truth is a light. Umm Salamah: when Abu Ubaydah was struck in the plague of Amwas, he left Mu'adh ibn Jabal in his place.", "فإن على الحق نورا"), why: "Upon the truth is a light." },
        { q: "Mu'adh said a scholar never makes mistakes.", tf: false, why: "He warned of the slip of a wise man." }
      ]
    },
    {
      slug: "after-abu-ubaydah",
      title: "In Abu Ubaydah's place",
      line: "Struck by the plague, Abu Ubaydah left Mu'adh in his place.",
      facts: ["This was the plague of Amwas", "It struck the people in Sham", "Mu'adh died in the year eighteen"],
      source: siyar(1, 457, "Mu'adh ibn Jabal", "Yazid ibn Umayrah, a companion of Mu'adh: he never sat in a gathering without saying: Allah is a just Judge, blessed is His name, the doubters are lost. Mu'adh said: avoid the wise man's strange sayings that people talk about, but do not let that turn you from him; he may come back and follow the truth when he hears it, for upon the truth is a light. Umm Salamah: when Abu Ubaydah was struck in the plague of Amwas, he left Mu'adh ibn Jabal in his place.", "أن أبا عبيدة لما أصيب، استخلف معاذ بن جبل"),
      difficulty: 3,
      questions: [
        { q: "Siyar 1/457: whom did Abu Ubaydah leave in his place?", a: "Mu'adh ibn Jabal", wrong: ["Khalid ibn al-Walid", "Amr ibn al-As", "Bilal"], why: "When Abu Ubaydah was struck, he left Mu'adh in his place." },
        { q: "In which plague was Abu Ubaydah struck?", a: "The plague of Amwas", wrong: ["The plague of Kufa", "The plague of Yemen", "The plague of Makkah"], why: "Umm Salamah: in the plague of Amwas." },
        { q: "Abu Ubaydah left Khalid ibn al-Walid in his place.", tf: false, why: "He left Mu'adh ibn Jabal in his place." }
      ]
    },
    {
      slug: "seek-from-four",
      title: "Seek knowledge from four",
      line: "Dying, Mu'adh named four to learn from after him.",
      facts: ["Knowledge and faith stay in their place", "He said it three times", "Abu ad-Darda, Salman, Ibn Mas'ud, Ibn Salam"],
      source: hadith("tirmidhi", "3804", "Yazid ibn Umayrah", "Sahih", "When death came to Mu'adh, they said: advise us. He said: sit me up. Knowledge and faith are in their place; whoever seeks them will find them. He said it three times. Seek knowledge from four: Uwaymir Abu ad-Darda, Salman al-Farisi, Abdullah ibn Mas'ud and Abdullah ibn Salam.", "seek knowledge from four men"),
      difficulty: 3,
      questions: [
        { q: "Tirmidhi 3804: what did Mu'adh say knowledge and faith are?", a: "In their place for whoever seeks them", wrong: ["Gone with the Prophet ﷺ", "Only for the old", "Only in Madinah"], why: "Whoever seeks them will find them." },
        { q: "How many times did Mu'adh say it?", a: "Three", wrong: ["Once", "Seven", "Ten"], why: "He said that three times." },
        { q: "Who was NOT one of the four Mu'adh named?", a: "Abu Hurayrah", wrong: ["Abu ad-Darda", "Salman al-Farisi", "Abdullah ibn Salam"], why: "The four: Abu ad-Darda, Salman, Ibn Mas'ud and Ibn Salam." },
        { q: "What did Mu'adh ask first when they asked his advice?", a: "Sit me up", wrong: ["Bring water", "Call Umar", "Leave me"], why: "He said: sit me up." },
        { q: "Mu'adh named Ibn Mas'ud among the four.", tf: true, why: "Abdullah ibn Mas'ud is one of the four." }
      ]
    },
    {
      slug: "told-at-death",
      title: "Told before he died",
      line: "Mu'adh told the ride's hadith as he died, fearing to hide it.",
      facts: ["He ﷺ called him three times", "Mu'adh: labbayk wa sa'dayk", "Saved from the Fire: who testifies sincerely"],
      source: hadith("bukhari", "128", "Anas ibn Malik", "Sahih", "Mu'adh rode behind the Messenger of Allah ﷺ, who called: Mu'adh! three times, and each time he said: labbayk wa sa'dayk. He said: none testifies sincerely that there is no god but Allah and that Muhammad is His Messenger, but Allah keeps him from the Fire. Mu'adh asked: shall I not tell the people? He said: then they will rely on it. Mu'adh told it near his death, fearing the sin of hiding knowledge.", "Then Mu`adh narrated the above-mentioned Hadith just before his death"),
      difficulty: 4,
      questions: [
        { q: "Bukhari 128: how many times did he ﷺ call Mu'adh?", a: "Three", wrong: ["Once", "Five", "Seven"], why: "Mu'adh answered him three times." },
        { q: "How did Mu'adh answer each call?", a: "Labbayk wa sa'dayk", wrong: ["Wait a moment", "Who is calling?", "I am busy"], why: "He said: labbayk wa sa'dayk, Messenger of Allah." },
        { q: "When did Mu'adh tell the hadith of the ride to the people?", a: "Just before his death", wrong: ["The same day", "At Badr", "On reaching Yemen"], why: "He told it just before his death." },
        { q: "Why did Mu'adh tell it at last?", a: "He feared the sin of hiding knowledge", wrong: ["He forgot it before", "Umar ordered him", "He wanted fame"], why: "Fearing the sin of keeping knowledge back." },
        { q: "Who does Allah keep from the Fire, in Bukhari 128?", a: "Whoever testifies sincerely to the shahadah", wrong: ["Whoever is born an Arab", "Whoever is rich", "Whoever lives in Madinah"], why: "None testifies sincerely but Allah keeps him from the Fire." }
      ]
    },
    {
      slug: "qusayr-khalid",
      title: "Died young in al-Urdunn",
      line: "Mu'adh died at Qusayr Khalid in al-Urdunn, in the year eighteen.",
      facts: ["Most give the year eighteen", "Some say the year seventeen", "Reports of his age differ"],
      source: siyar(1, 461, "Mu'adh ibn Jabal", "Damrah ibn Rabi'ah: Mu'adh died at Qusayr Khalid, in al-Urdunn. Yazid ibn Ubaydah: he died in the year seventeen. Ibn Ishaq and al-Fallas: in the year eighteen. Al-Waqidi too says he died in the year eighteen.", "توفي معاذ بقصير خالد من الأردن"),
      difficulty: 3,
      questions: [
        { q: "Siyar 1/461: where did Mu'adh die, says Damrah?", a: "Qusayr Khalid in al-Urdunn", wrong: ["Madinah", "Sana'a in Yemen", "Kufa"], why: "Damrah ibn Rabi'ah: Mu'adh died at Qusayr Khalid, in al-Urdunn." },
        { q: "In which year did Mu'adh die, say Ibn Ishaq and al-Fallas?", a: "18", wrong: ["8", "28", "40"], source: siyar(1, 461, "Mu'adh ibn Jabal", "Damrah ibn Rabi'ah: Mu'adh died at Qusayr Khalid, in al-Urdunn. Yazid ibn Ubaydah: he died in the year seventeen. Ibn Ishaq and al-Fallas: in the year eighteen. Al-Waqidi too says he died in the year eighteen.", "وقال ابن إسحاق، والفلاس: سنة ثمان عشرة"), why: "Ibn Ishaq and al-Fallas: in the year eighteen." },
        { q: "How old was Mu'adh at death, says Sa'id ibn al-Musayyib?", a: "Thirty-three or thirty-four", wrong: ["Sixty", "Seventy-three", "Fifty"], source: siyar(1, 460, "Mu'adh ibn Jabal", "Malik: he is ahead of the scholars by a stone's throw. It is said he died at twenty-eight, and it is said at thirty-two. Sa'id ibn al-Musayyib: Mu'adh died at thirty-three or thirty-four.", "قبض معاذ وهو ابن ثلاث، أو أربع وثلاثين سنة"), why: "Mu'adh died at thirty-three or thirty-four." },
        { q: "Every report gives Mu'adh's age at death as the same number.", tf: false, source: siyar(1, 460, "Mu'adh ibn Jabal", "Malik: he is ahead of the scholars by a stone's throw. It is said he died at twenty-eight, and it is said at thirty-two. Sa'id ibn al-Musayyib: Mu'adh died at thirty-three or thirty-four.", "هلك ابن ثمان وعشرين"), why: "Some say twenty-eight, some thirty-two, some thirty-three or four." }
      ]
    },
    {
      slug: "ahead-of-scholars",
      title: "Ahead of the scholars",
      line: "Imam Malik: Mu'adh is ahead of the scholars by a stone's throw.",
      facts: ["Ratwah: a stone's throw", "He knew halal and haram best", "He died young, yet led the scholars"],
      source: siyar(1, 460, "Mu'adh ibn Jabal", "Malik: he is ahead of the scholars by a stone's throw. It is said he died at twenty-eight, and it is said at thirty-two. Sa'id ibn al-Musayyib: Mu'adh died at thirty-three or thirty-four.", "هو أمام العلماء رتوة"),
      difficulty: 3,
      questions: [
        { q: "Siyar 1/460: Mu'adh is ahead of whom, said Malik?", a: "The scholars", wrong: ["The riders", "The traders", "The poets"], why: "Malik: he is ahead of the scholars by a stone's throw." },
        { q: "By how far is he ahead, said Malik?", a: "A stone's throw", wrong: ["A day's ride", "A mile", "A finger's width"], why: "A ratwah, a stone's throw." },
        { q: "Which Imam called Mu'adh ahead of the scholars?", a: "Malik", wrong: ["Ahmad", "Ash-Shafi'i", "Al-Bukhari"], why: "Yahya ibn Bukayr heard Malik say it." },
        { q: "Malik counted Mu'adh among the scholars, and ahead of them.", tf: true, why: "He said: ahead of the scholars by a stone's throw." }
      ]
    }
  ]
};

// Ubayy ibn Ka'b, the master of the reciters, whose name Allah mentioned to the Prophet ﷺ.
const UBAYY: DeepUnit = {
  key: "ubayy",
  topicId: "sahabah",
  branchId: "sahabi-ubayy-ibn-kab",
  branch: { title: "Ubayy ibn Ka'b", description: "The best reciter of the Quran, whose name Allah Himself mentioned." },
  name: "Ubayy ibn Ka'b",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "master-of-the-reciters",
      title: "Abu al-Mundhir of Banu an-Najjar",
      line: "Ubayy ibn Ka'b of the Ansar was called the master of reciters.",
      facts: ["His kunya was Abu al-Mundhir", "He was of Banu an-Najjar", "He was Abu Talhah's cousin"],
      source: siyar(1, 390, "Ubayy ibn Ka'b", "Ubayy ibn Ka'b al-Ansari of Banu an-Najjar: master of the reciters, Abu al-Mundhir, also called Abu at-Tufayl. He was at al-Aqabah and Badr, gathered the Quran in the Prophet's ﷺ lifetime and recited it to him, and was a leader in knowledge and deeds. Anas: the Prophet ﷺ said to Ubayy: Allah has ordered me to recite the Quran to you. He said: did Allah name me to you? He said: yes. And his eyes filled with tears.", "سيد القراء، أبو منذر الأنصاري، النجاري"),
      difficulty: 2,
      questions: [
        { q: "What does adh-Dhahabi call Ubayy ibn Ka'b?", a: "The master of the reciters", wrong: ["The master of the poets", "The master of the traders", "The master of the riders"], source: siyar(1, 390, "Ubayy ibn Ka'b", "Ubayy ibn Ka'b al-Ansari of Banu an-Najjar: master of the reciters, Abu al-Mundhir, also called Abu at-Tufayl. He was at al-Aqabah and Badr, gathered the Quran in the Prophet's ﷺ lifetime and recited it to him, and was a leader in knowledge and deeds. Anas: the Prophet ﷺ said to Ubayy: Allah has ordered me to recite the Quran to you. He said: did Allah name me to you? He said: yes. And his eyes filled with tears.", "سيد القراء، أبو منذر الأنصاري، النجاري"), why: "Adh-Dhahabi: the master of the reciters, Abu al-Mundhir." },
        { q: "What was Ubayy ibn Ka'b's kunya?", a: "Abu al-Mundhir", wrong: ["Abu Hafs", "Abu Turab", "Abu Hurairah"], source: siyar(1, 390, "Ubayy ibn Ka'b", "Ubayy ibn Ka'b al-Ansari of Banu an-Najjar: master of the reciters, Abu al-Mundhir, also called Abu at-Tufayl. He was at al-Aqabah and Badr, gathered the Quran in the Prophet's ﷺ lifetime and recited it to him, and was a leader in knowledge and deeds. Anas: the Prophet ﷺ said to Ubayy: Allah has ordered me to recite the Quran to you. He said: did Allah name me to you? He said: yes. And his eyes filled with tears.", "سيد القراء، أبو منذر الأنصاري، النجاري"), why: "He was Abu al-Mundhir al-Ansari." },
        { q: "Which clan of the Ansar was Ubayy from?", a: "Banu an-Najjar", wrong: ["Banu Hashim", "Banu Umayyah", "Banu Makhzum"], source: siyar(1, 390, "Ubayy ibn Ka'b", "Ubayy ibn Ka'b al-Ansari of Banu an-Najjar: master of the reciters, Abu al-Mundhir, also called Abu at-Tufayl. He was at al-Aqabah and Badr, gathered the Quran in the Prophet's ﷺ lifetime and recited it to him, and was a leader in knowledge and deeds. Anas: the Prophet ﷺ said to Ubayy: Allah has ordered me to recite the Quran to you. He said: did Allah name me to you? He said: yes. And his eyes filled with tears.", "سيد القراء، أبو منذر الأنصاري، النجاري"), why: "He was an-Najjari, of Banu an-Najjar." },
        { q: "Ubayy was the cousin of Abu Talhah al-Ansari.", tf: true, source: siyar(1, 402, "Ubayy ibn Ka'b", "Ibn Abbas narrated from him the story of Musa and al-Khidr. Ubayy was the son of Abu Talhah al-Ansari's paternal aunt. In the Musnad of Baqi ibn Makhlad he has 164 hadith; three of them are in both al-Bukhari and Muslim, three in al-Bukhari alone and seven in Muslim alone.", "وأبي بن كعب هو ابن عمة أبي طلحة الأنصاري"), why: "Ubayy was the son of Abu Talhah's paternal aunt." }
      ]
    },
    {
      slug: "aqabah-and-badr",
      title: "At al-Aqabah and Badr",
      line: "Ubayy was at al-Aqabah and Badr, and gathered the Quran.",
      facts: ["He gathered the Quran in the Prophet's ﷺ lifetime", "He recited it to the Prophet ﷺ", "He was a leader in knowledge and deeds"],
      source: siyar(1, 390, "Ubayy ibn Ka'b", "Ubayy ibn Ka'b al-Ansari of Banu an-Najjar: master of the reciters, Abu al-Mundhir, also called Abu at-Tufayl. He was at al-Aqabah and Badr, gathered the Quran in the Prophet's ﷺ lifetime and recited it to him, and was a leader in knowledge and deeds. Anas: the Prophet ﷺ said to Ubayy: Allah has ordered me to recite the Quran to you. He said: did Allah name me to you? He said: yes. And his eyes filled with tears.", "شهد العقبة، وبدرا، وجمع القرآن في حياة النبي"),
      difficulty: 2,
      questions: [
        { q: "Which pledge was Ubayy present at?", a: "Al-Aqabah", wrong: ["Al-Hudaybiyah only", "The pledge of the women", "None"], why: "He was at al-Aqabah and Badr." },
        { q: "Which battle did Ubayy fight in?", a: "Badr", wrong: ["Yarmuk", "Al-Qadisiyyah", "Nahawand"], why: "He was present at al-Aqabah and at Badr." },
        { q: "Ubayy gathered the Quran while the Prophet ﷺ was alive.", tf: true, why: "He gathered the Quran in the lifetime of the Prophet ﷺ." }
      ]
    },
    {
      slug: "one-of-four",
      title: "One of the four",
      line: "Anas named four Ansar who gathered the Quran; Ubayy was first.",
      facts: ["Mu'adh ibn Jabal was one", "Zayd ibn Thabit was one", "Abu Zayd, Anas's uncle, was one"],
      source: siyar(1, 391, "Ubayy ibn Ka'b", "Anas ibn Malik: four men gathered the Quran in the time of the Messenger of Allah ﷺ, all of them from the Ansar: Ubayy ibn Ka'b, Mu'adh ibn Jabal, Zayd ibn Thabit and Abu Zayd. Umar said: Ali is our best judge and Ubayy our best reciter.", "أربعة، كلهم من الأنصار: أبي بن كعب، ومعاذ بن جبل"),
      difficulty: 3,
      questions: [
        { q: "How many gathered the Quran in his ﷺ time, says Anas?", a: "Four", wrong: ["Forty", "Two", "Ten"], why: "Four gathered the Quran in the time of the Messenger of Allah ﷺ." },
        { q: "Who were the four who gathered the Quran, says Anas?", a: "Men of the Ansar", wrong: ["Men of Quraysh", "Men of Thaqif", "Men of Yemen"], why: "All of them were from the Ansar." },
        { q: "Which of these was one of Anas's four?", a: "Mu'adh ibn Jabal", wrong: ["Abu Sufyan", "Khalid ibn al-Walid", "Amr ibn al-As"], why: "Ubayy, Mu'adh, Zayd ibn Thabit and Abu Zayd." }
      ]
    },
    {
      slug: "named-by-allah",
      title: "Allah mentioned his name",
      line: "Allah told the Prophet ﷺ to recite the Quran to Ubayy.",
      facts: ["Ubayy asked: did Allah mention me by name?", "The Prophet ﷺ said: yes.", "Ubayy burst into tears."],
      source: hadith("bukhari", "4961", "Anas ibn Malik", "Sahih", "The Prophet ﷺ said to Ubayy ibn Ka'b: Allah has ordered me to recite the Quran to you. Ubayy said: did Allah mention me by name? He said: yes. Ubayy said: was I mentioned by the Lord of the worlds? He said: yes. Then Ubayy burst into tears.", "Then Ubai burst into tears"),
      difficulty: 2,
      questions: [
        { q: "What did Allah order the Prophet ﷺ to do for Ubayy?", a: "Recite the Quran to him", wrong: ["Give him gold", "Make him a king", "Send him to Rome"], why: "Allah has ordered me to recite the Quran to you." },
        { q: "What did Ubayy ask?", a: "Did Allah mention me by name?", wrong: ["Can I go home?", "Where is my reward?", "Who told you?"], why: "And the Prophet ﷺ said: yes." },
        { q: "How did Ubayy react?", a: "He burst into tears", wrong: ["He laughed", "He ran away", "He stayed silent"], why: "He wept that the Lord of the worlds named him." }
      ]
    },
    {
      slug: "greatest-ayah",
      title: "The greatest ayah",
      line: "Ubayy knew the greatest ayah: Ayat al-Kursi.",
      facts: ["The Prophet ﷺ called him Abul-Mundhir.", "He asked: which ayah is the greatest?", "The Prophet ﷺ struck his chest: may knowledge delight you!"],
      source: hadith("muslim", "810", "Ubayy ibn Ka'b", "Sahih", "The Prophet ﷺ asked: Abul-Mundhir, which ayah of Allah's Book is the greatest? I said: Allah, there is no god but He, the Living, the Eternal. He struck my chest and said: may knowledge be pleasant for you, Abul-Mundhir.", "May knowledge be pleasant for you"),
      difficulty: 3,
      questions: [
        { q: "Which ayah did Ubayy say is the greatest?", a: "Ayat al-Kursi", wrong: ["The last ayah of Al-Baqarah", "The first ayah of Al-Fatihah", "An ayah of Yasin"], why: "Allah, there is no god but He, the Living, the Eternal." },
        { q: "What did the Prophet ﷺ call Ubayy?", a: "Abul-Mundhir", wrong: ["Abu Hurairah", "Abu Turab", "Abu Bakr"], why: "His kunyah was Abul-Mundhir." },
        { q: "The Prophet ﷺ was pleased with Ubayy's answer.", tf: true, why: "May knowledge be pleasant for you, he said." }
      ]
    },
    {
      slug: "best-reciter",
      title: "The best reciter",
      line: "The Prophet ﷺ said Ubayy was the best reciter of his ummah.",
      facts: ["The same hadith praises many companions.", "Zayd ibn Thabit knew inheritance best.", "Ubayy recited the Quran best of all."],
      source: hadith("tirmidhi", "3790", "Anas ibn Malik", "Sahih", "The Prophet ﷺ said: ... the most knowledgeable of inheritance is Zayd ibn Thabit, and the best reciter among them is Ubayy ibn Ka'b.", "the best reciter"),
      difficulty: 3,
      questions: [
        { q: "Who was the best reciter of the ummah?", a: "Ubayy ibn Ka'b", wrong: ["Abu Jahl", "Khalid ibn al-Walid", "Abu Sufyan"], why: "The best reciter among them is Ubayy ibn Ka'b." },
        { q: "Who knew inheritance best?", a: "Zayd ibn Thabit", wrong: ["Ubayy ibn Ka'b", "Bilal", "Abu Hurairah"], why: "The most knowledgeable of inheritance is Zayd." },
        { q: "Ubayy was famous for poetry, not the Quran.", tf: false, why: "He was the best reciter of the Quran." }
      ]
    },
    {
      slug: "musa-and-khidr",
      title: "The story of Musa and Al-Khidr",
      line: "Ubayy passed on the story of Musa and Al-Khidr.",
      facts: ["He heard it from the Prophet ﷺ.", "Ibn Abbas learned it from Ubayy.", "It is the same story told in Surah Al-Kahf."],
      source: hadith("bukhari", "122", "Ubayy ibn Ka'b", "Sahih", "Ubayy ibn Ka'b narrated that the Prophet ﷺ said: once Prophet Musa stood up and addressed the Children of Israel... and then told the story of his journey with Al-Khidr.", "Once the Prophet … stood up and addressed Bani Israel"),
      difficulty: 3,
      questions: [
        { q: "Which story did Ubayy narrate from the Prophet ﷺ?", a: "Musa and Al-Khidr", wrong: ["Yusuf and his brothers", "Nuh and the flood", "Yunus and the whale"], why: "Bukhari 122, narrated by Ubayy." },
        { q: "Which companion learned this story from Ubayy?", a: "Ibn Abbas", wrong: ["Abu Jahl", "Ka'b ibn Malik", "Khalid"], why: "Ibn Abbas passed it on from Ubayy." },
        { q: "In which surah is this story told?", a: "Al-Kahf", wrong: ["Al-Fatihah", "Al-Ikhlas", "An-Nas"], why: "Musa's journey with Al-Khidr is in Surah Al-Kahf." }
      ]
    },
    {
      slug: "witness",
      title: "\"The youngest will go\"",
      line: "When Abu Musa needed a witness, Ubayy sent the youngest of them.",
      facts: ["Umar asked Abu Musa for a witness to a hadith.", "Ubayy said: the youngest of us will go with you.", "Abu Sa'id went, and Umar accepted it."],
      source: hadith("bukhari", "6245", "Abu Sa'id al-Khudri", "Sahih", "Abu Musa asked the Ansar if anyone had heard the hadith about asking permission three times. Ubayy ibn Ka'b said: by Allah, none will go with you but the youngest of the people. I was the youngest, so I went and told Umar.", "none will go with you but the youngest of the people"),
      difficulty: 4,
      questions: [
        { q: "Who did Ubayy send as the witness?", a: "The youngest of them", wrong: ["The oldest man", "Ubayy himself", "No one"], why: "It showed the hadith was well known to all of them." },
        { q: "Who was the youngest, who went?", a: "Abu Sa'id al-Khudri", wrong: ["Abu Musa", "Umar", "Mu'adh"], why: "Abu Sa'id went and told Umar." },
        { q: "Why send the youngest?", a: "Even the youngest knew that hadith", wrong: ["He was the strongest", "He was the richest", "He was the leader"], why: "No need for an elder: everyone knew it." }
      ]
    },
    {
      slug: "the-purse",
      title: "A purse of a hundred dinars",
      line: "Ubayy found a purse of gold and announced it for a year.",
      facts: ["It held a hundred dinars", "He announced it for a full year", "No owner came to claim it"],
      source: hadith("bukhari", "2426", "Ubayy ibn Ka'b", "Sahih", "I found a purse with a hundred dinars. The Prophet ﷺ said: announce it for a year. No one came, so he said: keep its container and string, count it, and if its owner comes give it to him; otherwise use it.", "I found a purse containing one hundred Diners"),
      difficulty: 3,
      questions: [
        { q: "How much was in the purse Ubayy found?", a: "A hundred dinars", wrong: ["Ten dirhams", "A thousand dinars", "Five dates"], why: "I found a purse containing one hundred dinars." },
        { q: "What did the Prophet ﷺ tell Ubayy to do first?", a: "Announce it for a year", wrong: ["Keep it at once", "Give it to the poor", "Throw it away"], why: "Make public announcement about it for one year." },
        { q: "What was Ubayy told to note before using it?", a: "Its container, string and count", wrong: ["The finder's name", "The day of the week", "Nothing at all"], why: "Keep the container and the string, and count the money." }
      ]
    },
    {
      slug: "ask-ubayy",
      title: "Ask Ubayy about the Quran",
      line: "At al-Jabiyah, Umar said: ask Ubayy about the Quran.",
      facts: ["Zayd for the shares of inheritance", "Mu'adh for fiqh", "Umar respected Ubayy and asked his judgment"],
      source: siyar(1, 394, "Ubayy ibn Ka'b", "Umar gave a khutbah at al-Jabiyah and said: whoever wants to ask about the Quran, let him come to Ubayy ibn Ka'b; whoever wants to ask about the shares of inheritance, let him come to Zayd; and whoever wants to ask about fiqh, let him come to Mu'adh.", "من أراد أن يسأل عن القرآن، فليأت أبي بن كعب"),
      difficulty: 3,
      questions: [
        { q: "Whom did Umar send people to about the Quran?", a: "Ubayy ibn Ka'b", wrong: ["Abu Hurairah", "Khalid", "Abu Sufyan"], why: "Whoever wants to ask about the Quran, let him come to Ubayy ibn Ka'b." },
        { q: "Where did Umar give this khutbah?", a: "Al-Jabiyah", wrong: ["Makkah", "Kufa", "Badr"], why: "Umar gave the khutbah at al-Jabiyah." },
        { q: "Whom did Umar name for questions of fiqh?", a: "Mu'adh", wrong: ["Ubayy", "Zayd", "Bilal"], why: "Whoever wants to ask about fiqh, let him come to Mu'adh." },
        { q: "Umar respected Ubayy and asked him to judge.", tf: true, source: siyar(1, 400, "Ubayy ibn Ka'b", "Umar respected Ubayy and would refer judgments to him. Adh-Dhahabi: what seems clear is that Ubayy died in the time of Umar; it is said he died in the year 22 at Madinah, and the heart inclines most to this.", "يجل أبيا، ويتأدب معه، ويتحاكم إليه"), why: "Umar honored Ubayy and referred judgments to him." }
      ]
    },
    {
      slug: "taraweeh",
      title: "Leading the night prayer",
      line: "Umar gathered the people for Ramadan night prayer behind Ubayy.",
      facts: ["People were praying in small, separate groups.", "Umar wanted them behind one reciter.", "He chose Ubayy ibn Ka'b."],
      source: hadith("bukhari", "2010", "Abdur-Rahman ibn Abd al-Qari", "Sahih", "One night in Ramadan Umar found the people praying in separate groups in the mosque. He decided to gather them behind one reciter, and he gathered them behind Ubayy ibn Ka'b.", "congregate them behind Ubai"),
      difficulty: 3,
      questions: [
        { q: "In which month did Umar gather the people behind Ubayy?", a: "Ramadan", wrong: ["Muharram", "Shawwal", "Rajab"], why: "It was the Ramadan night prayer." },
        { q: "How were people praying before?", a: "In small separate groups", wrong: ["They did not pray", "Only at home", "Behind Umar"], why: "A man alone, or a man with a small group." },
        { q: "Umar chose Ubayy to lead because he recited so well.", tf: true, why: "He was the best reciter among them." }
      ]
    },
    {
      slug: "take-allahs-book",
      title: "Take Allah's Book as your guide",
      line: "Ubayy's advice: take the Book of Allah as your leader and judge.",
      facts: ["A man asked him for advice", "Be pleased with it as judge", "It holds news of before and after"],
      source: siyar(1, 392, "Ubayy ibn Ka'b", "Anas: the Messenger of Allah ﷺ said: the best reciter of my Ummah is Ubayy. A man said to Ubayy: advise me. He said: take the Book of Allah as your leader, and be pleased with it as judge and ruler.", "اتخذ كتاب الله إماما، وارض به قاضيا وحكما"),
      difficulty: 3,
      questions: [
        { q: "What did Ubayy tell a man to take as his leader?", a: "The Book of Allah", wrong: ["The ruler of his town", "His tribe's chief", "His wealth"], why: "Take the Book of Allah as your leader." },
        { q: "What else did Ubayy say to accept the Book as?", a: "Judge and ruler", wrong: ["A charm", "A decoration", "A story only"], why: "Be pleased with it as judge and ruler." },
        { q: "What had the man asked Ubayy for?", a: "Advice", wrong: ["Money", "A horse", "A wife"], why: "A man said to Ubayy: advise me." }
      ]
    },
    {
      slug: "the-cloud",
      title: "Turn its harm from us",
      line: "Ubayy asked Allah to turn a storm away; others got wet.",
      facts: ["It was on a journey with Umar", "Ibn Abbas was with him at the back", "Umar: why did you not pray for us too?"],
      source: siyar(1, 398, "Ubayy ibn Ka'b", "Utay ibn Damrah: I saw the people of Madinah surging in their streets, and was told: the master of the Muslims, Ubayy ibn Ka'b, died today. Ibn Abbas: we went out with Umar and I was at the back with Ubayy. A cloud rose and Ubayy said: O Allah, turn its harm away from us. We caught up with them and their saddles were wet. Ma'mar: most of Ibn Abbas's knowledge came from three: Umar, Ali and Ubayy.", "فهاجت سحابة، فقال: اللهم اصرف عنا أذاها"),
      difficulty: 4,
      questions: [
        { q: "What did Ubayy say when a cloud rose?", a: "O Allah, turn its harm away from us", wrong: ["Let us run", "Let us go back", "Nothing"], why: "He said: O Allah, turn its harm away from us." },
        { q: "Who was with Ubayy at the back of the group?", a: "Ibn Abbas", wrong: ["Umar", "Khalid", "Abu Bakr"], why: "Ibn Abbas: I was at the back of the people with Ubayy." },
        { q: "What had happened to the others when they caught up?", a: "Their saddles were wet", wrong: ["They were dry too", "They had gone home", "They had found water"], why: "We caught up with them and their saddles were wet." },
        { q: "Most of Ibn Abbas's knowledge came from Umar, Ali and Ubayy.", tf: true, source: siyar(1, 398, "Ubayy ibn Ka'b", "Utay ibn Damrah: I saw the people of Madinah surging in their streets, and was told: the master of the Muslims, Ubayy ibn Ka'b, died today. Ibn Abbas: we went out with Umar and I was at the back with Ubayy. A cloud rose and Ubayy said: O Allah, turn its harm away from us. We caught up with them and their saddles were wet. Ma'mar: most of Ibn Abbas's knowledge came from three: Umar, Ali and Ubayy.", "عامة علم ابن عباس من ثلاثة: عمر، وعلي، وأبي"), why: "Ma'mar: most of Ibn Abbas's knowledge came from three." }
      ]
    },
    {
      slug: "master-of-the-muslims",
      title: "The master of the Muslims died today",
      line: "When Ubayy died, Madinah said: the master of the Muslims died.",
      facts: ["He died in the time of Umar", "Adh-Dhahabi leans to the year 22", "He died in Madinah"],
      source: siyar(1, 398, "Ubayy ibn Ka'b", "Utay ibn Damrah: I saw the people of Madinah surging in their streets, and was told: the master of the Muslims, Ubayy ibn Ka'b, died today. Ibn Abbas: we went out with Umar and I was at the back with Ubayy. A cloud rose and Ubayy said: O Allah, turn its harm away from us. We caught up with them and their saddles were wet. Ma'mar: most of Ibn Abbas's knowledge came from three: Umar, Ali and Ubayy.", "فإنه قد مات اليوم سيد المسلمين؛ أبي بن كعب"),
      difficulty: 4,
      questions: [
        { q: "What did the people of Madinah call Ubayy when he died?", a: "The master of the Muslims", wrong: ["The last Ansari", "The old reciter", "The judge of Sham"], why: "The master of the Muslims, Ubayy ibn Ka'b, died today." },
        { q: "In whose time does adh-Dhahabi think Ubayy died?", a: "Umar's", wrong: ["The Prophet's ﷺ", "Mu'awiyah's", "Ali's"], source: siyar(1, 400, "Ubayy ibn Ka'b", "Umar respected Ubayy and would refer judgments to him. Adh-Dhahabi: what seems clear is that Ubayy died in the time of Umar; it is said he died in the year 22 at Madinah, and the heart inclines most to this.", "مات سنة اثنتين وعشرين، فالنفس إلى هذا أميل"), why: "What seems clear is that Ubayy died in the time of Umar." },
        { q: "Which year of death does adh-Dhahabi lean to?", a: "22 AH", wrong: ["2 AH", "60 AH", "100 AH"], source: siyar(1, 400, "Ubayy ibn Ka'b", "Umar respected Ubayy and would refer judgments to him. Adh-Dhahabi: what seems clear is that Ubayy died in the time of Umar; it is said he died in the year 22 at Madinah, and the heart inclines most to this.", "مات سنة اثنتين وعشرين، فالنفس إلى هذا أميل"), why: "He died in the year 22, and the heart inclines most to this." }
      ]
    },
    {
      slug: "what-he-narrated",
      title: "164 hadith",
      line: "Ubayy has 164 hadith in the Musnad of Baqi ibn Makhlad.",
      facts: ["Three are in both al-Bukhari and Muslim", "Seven are in Muslim alone", "Ibn Abbas narrated Musa and al-Khidr from him"],
      source: siyar(1, 402, "Ubayy ibn Ka'b", "Ibn Abbas narrated from him the story of Musa and al-Khidr. Ubayy was the son of Abu Talhah al-Ansari's paternal aunt. In the Musnad of Baqi ibn Makhlad he has 164 hadith; three of them are in both al-Bukhari and Muslim, three in al-Bukhari alone and seven in Muslim alone.", "له عند بقي بن مخلد: مائة وأربعة وستون حديثا"),
      difficulty: 4,
      questions: [
        { q: "How many of Ubayy's hadith are in the Musnad of Baqi?", a: "164", wrong: ["16", "1,064", "64"], why: "One hundred and sixty-four hadith." },
        { q: "How many of Ubayy's hadith are in Muslim alone?", a: "Seven", wrong: ["Seventy", "One", "Thirty"], why: "Seven are in Muslim alone." },
        { q: "Which Companion narrated the story of Musa and al-Khidr from Ubayy?", a: "Ibn Abbas", wrong: ["Abu Jahl", "Ka'b al-Ahbar", "Wahb ibn Munabbih"], why: "Ibn Abbas narrated from him the story of Musa and al-Khidr." }
      ]
    }
  ]
};

// Zayd ibn Thabit, the young scribe of the revelation who gathered the Quran into one book.
const ZAYD_THABIT: DeepUnit = {
  key: "zayd-thabit",
  topicId: "sahabah",
  branchId: "sahabi-zayd-ibn-thabit",
  branch: { title: "Zayd ibn Thabit", description: "The young scribe who wrote the revelation and gathered the Quran into one book." },
  name: "Zayd ibn Thabit",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "his-name",
      title: "The scribe of the revelation",
      line: "Zayd ibn Thabit: imam of reciters and mufti of Madinah.",
      facts: ["His kunya was Abu Sa'id, also Abu Kharijah", "He was of the Khazraj, of Banu an-Najjar", "Adh-Dhahabi calls him the scribe of the revelation"],
      source: siyar(2, 426, "Zayd ibn Thabit", "Zayd ibn Thabit ibn ad-Dahhak al-Khazraji, of Banu an-Najjar: the great imam, the shaykh of the reciters and of the scholars of inheritance, and the mufti of Madinah.", "الإمام الكبير، شيخ المقرئين والفرضيين"),
      difficulty: 2,
      questions: [
        { q: "Whom does adh-Dhahabi call the mufti of Madinah and shaykh of the reciters?", a: "Zayd ibn Thabit", wrong: ["Zayd ibn Harithah", "Sa'id ibn Zayd", "Zayd ibn al-Khattab"], source: siyar(2, 426, "Zayd ibn Thabit", "Zayd ibn Thabit ibn ad-Dahhak al-Khazraji, of Banu an-Najjar: the great imam, the shaykh of the reciters and of the scholars of inheritance, and the mufti of Madinah.", "الإمام الكبير، شيخ المقرئين والفرضيين"), why: "Zayd ibn Thabit: shaykh of the reciters and of inheritance, mufti of Madinah." },
        { q: "Which clan of the Ansar was Zayd ibn Thabit from?", a: "Banu an-Najjar", wrong: ["Banu Abd al-Ashhal", "Banu Salimah", "Banu Zafar"], source: siyar(2, 426, "Zayd ibn Thabit", "Zayd ibn Thabit ibn ad-Dahhak al-Khazraji, of Banu an-Najjar: the great imam, the shaykh of the reciters and of the scholars of inheritance, and the mufti of Madinah.", "الإمام الكبير، شيخ المقرئين والفرضيين"), why: "He was al-Khazraji, of the sons of Malik ibn an-Najjar." },
        { q: "What was Zayd ibn Thabit's kunya?", a: "Abu Sa'id", wrong: ["Abu Hafs", "Abu Turab", "Abu Ubaydah"], source: siyar(2, 427, "Zayd ibn Thabit", "Abu Sa'id, also Abu Kharijah, al-Khazraji an-Najjari al-Ansari, the scribe of the revelation. Abu Hurayrah, Ibn Abbas, Ibn Umar, Abu Sa'id and Anas narrated from him, and Ibn Abbas recited the Quran to him. Umar left him in charge of Madinah when he went on Hajj, and he divided the spoils on the day of Yarmuk. His father was killed before the hijrah on the day of Bu'ath, so Zayd grew up an orphan. He was one of the very bright.", "وأبو خارجة الخزرجي، النجاري، الأنصاري، كاتب الوحي"), why: "He was Abu Sa'id, and also called Abu Kharijah." },
        { q: "Adh-Dhahabi calls Zayd ibn Thabit the scribe of the revelation.", tf: true, source: siyar(2, 427, "Zayd ibn Thabit", "Abu Sa'id, also Abu Kharijah, al-Khazraji an-Najjari al-Ansari, the scribe of the revelation. Abu Hurayrah, Ibn Abbas, Ibn Umar, Abu Sa'id and Anas narrated from him, and Ibn Abbas recited the Quran to him. Umar left him in charge of Madinah when he went on Hajj, and he divided the spoils on the day of Yarmuk. His father was killed before the hijrah on the day of Bu'ath, so Zayd grew up an orphan. He was one of the very bright.", "وأبو خارجة الخزرجي، النجاري، الأنصاري، كاتب الوحي"), why: "Al-Ansari, the scribe of the revelation." }
      ]
    },
    {
      slug: "an-orphan",
      title: "An orphan of eleven",
      line: "His father died before the hijrah; Zayd grew up an orphan.",
      facts: ["His father was killed on the day of Bu'ath", "He was one of the very bright", "He became Muslim at eleven, when the Prophet ﷺ came"],
      source: siyar(2, 427, "Zayd ibn Thabit", "Abu Sa'id, also Abu Kharijah, al-Khazraji an-Najjari al-Ansari, the scribe of the revelation. Abu Hurayrah, Ibn Abbas, Ibn Umar, Abu Sa'id and Anas narrated from him, and Ibn Abbas recited the Quran to him. Umar left him in charge of Madinah when he went on Hajj, and he divided the spoils on the day of Yarmuk. His father was killed before the hijrah on the day of Bu'ath, so Zayd grew up an orphan. He was one of the very bright.", "وقد قتل أبوه قبل الهجرة يوم بعاث"),
      difficulty: 2,
      questions: [
        { q: "When did Zayd ibn Thabit's father die?", a: "Before the hijrah, at Bu'ath", wrong: ["At Badr", "At Uhud", "At al-Khandaq"], why: "His father was killed before the hijrah, on the day of Bu'ath." },
        { q: "How did Zayd ibn Thabit grow up?", a: "As an orphan", wrong: ["In a rich trader's house", "In Makkah with Quraysh", "In Abyssinia"], why: "So Zayd was raised an orphan." },
        { q: "How old was Zayd ibn Thabit when he became Muslim?", a: "Eleven", wrong: ["Twenty", "Thirty", "Five"], source: siyar(2, 428, "Zayd ibn Thabit", "Zayd became Muslim when the Prophet ﷺ came to Madinah, aged eleven. Zayd: I was brought to the Prophet ﷺ when he came to Madinah, and they said: O Messenger of Allah, this is a boy of Banu an-Najjar who has read seventeen surahs of what was revealed to you. I recited to him and he liked it, and said: O Zayd, learn the writing of the Jews for me, for by Allah I do not trust them with my letters.", "زيد، وهو ابن إحدى عشرة سنة"), why: "He became Muslim when the Prophet ﷺ came, aged eleven." },
        { q: "Adh-Dhahabi counts Zayd ibn Thabit among the very bright.", tf: true, source: siyar(2, 427, "Zayd ibn Thabit", "Abu Sa'id, also Abu Kharijah, al-Khazraji an-Najjari al-Ansari, the scribe of the revelation. Abu Hurayrah, Ibn Abbas, Ibn Umar, Abu Sa'id and Anas narrated from him, and Ibn Abbas recited the Quran to him. Umar left him in charge of Madinah when he went on Hajj, and he divided the spoils on the day of Yarmuk. His father was killed before the hijrah on the day of Bu'ath, so Zayd grew up an orphan. He was one of the very bright.", "وكان أحد الأذكياء"), why: "He was one of the very intelligent." }
      ]
    },
    {
      slug: "seventeen-surahs",
      title: "Seventeen surahs",
      line: "A young boy recited seventeen surahs to the Prophet ﷺ.",
      facts: ["He was brought when the Prophet ﷺ came to Madinah", "He recited, and the Prophet ﷺ liked it", "He was told: learn the writing of the Jews"],
      source: siyar(2, 428, "Zayd ibn Thabit", "Zayd became Muslim when the Prophet ﷺ came to Madinah, aged eleven. Zayd: I was brought to the Prophet ﷺ when he came to Madinah, and they said: O Messenger of Allah, this is a boy of Banu an-Najjar who has read seventeen surahs of what was revealed to you. I recited to him and he liked it, and said: O Zayd, learn the writing of the Jews for me, for by Allah I do not trust them with my letters.", "هذا غلام من بني النجار، وقد قرأ مما أنزل عليك سبع عشرة سورة"),
      difficulty: 3,
      questions: [
        { q: "How many surahs had young Zayd ibn Thabit read?", a: "Seventeen", wrong: ["Three", "Thirty", "All of them"], why: "He has read seventeen surahs of what was revealed to you." },
        { q: "How did the Prophet ﷺ feel when young Zayd recited?", a: "He liked it", wrong: ["He was silent", "He told him to stop", "He was sad"], source: siyar(2, 428, "Zayd ibn Thabit", "Zayd became Muslim when the Prophet ﷺ came to Madinah, aged eleven. Zayd: I was brought to the Prophet ﷺ when he came to Madinah, and they said: O Messenger of Allah, this is a boy of Banu an-Najjar who has read seventeen surahs of what was revealed to you. I recited to him and he liked it, and said: O Zayd, learn the writing of the Jews for me, for by Allah I do not trust them with my letters.", "فقرأت على رسول الله -صلى الله عليه وسلم- فأعجبه ذلك"), why: "I recited to the Messenger of Allah ﷺ and he liked it." },
        { q: "What did the Prophet ﷺ tell young Zayd to learn for him?", a: "The writing of the Jews", wrong: ["The Persian tongue", "Poetry", "Archery"], source: siyar(2, 428, "Zayd ibn Thabit", "Zayd became Muslim when the Prophet ﷺ came to Madinah, aged eleven. Zayd: I was brought to the Prophet ﷺ when he came to Madinah, and they said: O Messenger of Allah, this is a boy of Banu an-Najjar who has read seventeen surahs of what was revealed to you. I recited to him and he liked it, and said: O Zayd, learn the writing of the Jews for me, for by Allah I do not trust them with my letters.", "تعلم لي كتاب يهود"), why: "O Zayd, learn the writing of the Jews for me." },
        { q: "Why did he ﷺ want Zayd to learn their writing?", a: "He did not trust them with his letters", wrong: ["To trade with them", "To read their poetry", "To teach their children"], source: siyar(2, 428, "Zayd ibn Thabit", "Zayd became Muslim when the Prophet ﷺ came to Madinah, aged eleven. Zayd: I was brought to the Prophet ﷺ when he came to Madinah, and they said: O Messenger of Allah, this is a boy of Banu an-Najjar who has read seventeen surahs of what was revealed to you. I recited to him and he liked it, and said: O Zayd, learn the writing of the Jews for me, for by Allah I do not trust them with my letters.", "تعلم لي كتاب يهود"), why: "By Allah, I do not trust them with my letters." }
      ]
    },
    {
      slug: "half-a-month",
      title: "Learned in half a month",
      line: "Zayd mastered the writing of the Jews in half a month.",
      facts: ["He then wrote the Prophet's ﷺ letters to them", "He read their letters to him", "He learned Syriac in seventeen days"],
      source: hadith("tirmidhi", "2715", "Zayd ibn Thabit", "Hasan Sahih", "Zayd: the Messenger of Allah ﷺ told me to learn the writing of the Jews for him, saying: by Allah, I do not trust the Jews with my letters. Half a month did not pass before I learned it. When he wrote to them I wrote it, and when they wrote to him I read their letters to him.", "Half a month did not pass before I learned it"),
      difficulty: 3,
      questions: [
        { q: "How long did Zayd ibn Thabit take to learn the writing of the Jews?", a: "Half a month", wrong: ["Two years", "A whole year", "Three months"], why: "Half a month did not pass before I learned it." },
        { q: "What did Zayd do when the Jews wrote to the Prophet ﷺ?", a: "He read their letters to him", wrong: ["He burned them", "He sent them back", "He kept them hidden"], why: "When they wrote to him I would read their letters to him." },
        { q: "In how many days did Zayd learn Syriac?", a: "Seventeen", wrong: ["Seven", "Forty", "Seventy"], source: siyar(2, 429, "Zayd ibn Thabit", "Zayd: I learned it, and half a month had not passed before I mastered it, and I would write for the Messenger of Allah ﷺ when he wrote to them. The Prophet ﷺ asked him: do you know Syriac? He said no. He said: learn it, and he learned it in seventeen days. Zayd: when revelation came down to the Messenger of Allah ﷺ he would send for me, and I would write it.", "فتعلمتها في سبعة عشر يوما"), why: "He said learn it, and I learned it in seventeen days." },
        { q: "Zayd wrote the Prophet's ﷺ letters to the Jews.", tf: true, why: "When he wanted to write to the Jews, I would write it to them." }
      ]
    },
    {
      slug: "when-revelation-came",
      title: "He would send for me",
      line: "When revelation came, the Prophet ﷺ sent for Zayd to write it.",
      facts: ["Zayd wrote the revelation", "The Prophet ﷺ sent for him each time", "That is why he is called scribe of the revelation"],
      source: siyar(2, 429, "Zayd ibn Thabit", "Zayd: I learned it, and half a month had not passed before I mastered it, and I would write for the Messenger of Allah ﷺ when he wrote to them. The Prophet ﷺ asked him: do you know Syriac? He said no. He said: learn it, and he learned it in seventeen days. Zayd: when revelation came down to the Messenger of Allah ﷺ he would send for me, and I would write it.", "إذا نزل عليه الوحي، بعث إلي، فكتبته"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ do when revelation came down?", a: "He sent for Zayd to write it", wrong: ["He sent for Bilal to call out", "He waited a week", "He told no one"], why: "When revelation came down he would send for me, and I would write it." },
        { q: "Zayd ibn Thabit's job when revelation came?", a: "To write it down", wrong: ["To carry water", "To guard the door", "To call the adhan"], why: "He sent for me, and I wrote it." },
        { q: "Zayd ibn Thabit wrote down the revelation for the Prophet ﷺ.", tf: true, why: "When revelation came he would send for me, and I would write it." }
      ]
    },
    {
      slug: "scribe",
      title: "\"Call Zayd\"",
      line: "A new ayah came down: call Zayd to write it!",
      facts: ["Zayd brought a board, an inkpot and a shoulder bone.", "He wrote down ayah 95 of An-Nisa.", "Then Allah added the words for those with an excuse."],
      source: hadith("bukhari", "4990", "Al-Bara ibn Azib", "Sahih", "When 'Not equal are those believers who sit at home' (4:95) came down, the Prophet ﷺ said: call Zayd and let him bring the board, the inkpot and the shoulder bone. Then he said: write.", "Call Zaid for me and let him bring the board"),
      difficulty: 2,
      questions: [
        { q: "What job did Zayd do for the Prophet ﷺ?", a: "He wrote down the revelation", wrong: ["He cooked", "He guarded the door", "He traded"], why: "Call Zayd and let him bring the board." },
        { q: "What did Zayd write on?", a: "A board and a shoulder bone", wrong: ["Printed paper", "A laptop", "Silk sheets"], why: "He brought the board, the inkpot and the shoulder bone." },
        { q: "Which ayah did he write that day?", a: "An-Nisa 4:95", wrong: ["Al-Fatihah 1:1", "Al-Ikhlas 112:1", "Yasin 36:1"], why: "Not equal are those believers who sit at home." }
      ]
    },
    {
      slug: "four-collectors",
      title: "One of four",
      line: "Zayd was one of four Ansar who gathered the whole Quran.",
      facts: ["They did it in the Prophet's ﷺ lifetime.", "The four: Ubayy, Mu'adh, Abu Zayd and Zayd.", "All four were from the Ansar."],
      source: hadith("bukhari", "3810", "Anas ibn Malik", "Sahih", "Anas said: the Quran was collected in the lifetime of the Prophet ﷺ by four men, all of them from the Ansar: Ubayy, Mu'adh ibn Jabal, Abu Zayd and Zayd ibn Thabit.", "was collected in the lifetime of the Prophet"),
      difficulty: 3,
      questions: [
        { q: "How many Ansar collected the Quran in the Prophet's ﷺ lifetime, said Anas?", a: "Four", wrong: ["One", "Ten", "Forty"], why: "Ubayy, Mu'adh, Abu Zayd and Zayd ibn Thabit." },
        { q: "Which of these was NOT one of the four?", a: "Abu Hurairah", wrong: ["Ubayy", "Mu'adh", "Abu Zayd"], why: "The four were all from the Ansar." },
        { q: "All four were from the Ansar.", tf: true, why: "All of whom were from the Ansar." }
      ]
    },
    {
      slug: "a-man-from-us",
      title: "\"We are his helpers\"",
      line: "Zayd said: the imam after him ﷺ is from the Muhajirin.",
      facts: ["Ansar speakers said: a man from us and a man from you", "Zayd: we are his helpers", "Abu Bakr thanked the Ansar"],
      source: siyar(2, 433, "Zayd ibn Thabit", "Abu Sa'id: when the Messenger of Allah died, the speakers of the Ansar said: a man from us and a man from you. Zayd ibn Thabit stood and said: the Messenger of Allah was of the Muhajirin, so the imam is from the Muhajirin, and we are his helpers. Abu Bakr said: may Allah reward you with good, O Ansar, and keep your speaker firm. Adh-Dhahabi: this chain is sahih. Masruq: the people of fatwa among the Companions were Umar, Ali, Ibn Mas'ud, Zayd, Ubayy and Abu Musa.", "وإنما يكون الإمام من المهاجرين، ونحن أنصاره"),
      difficulty: 4,
      questions: [
        { q: "What did Zayd ibn Thabit say about the imam after the Prophet ﷺ?", a: "He is from the Muhajirin", wrong: ["He is from the Ansar", "There should be two", "Wait a year"], why: "The imam is from the Muhajirin, and we are his helpers." },
        { q: "What did Zayd ibn Thabit call the Ansar in his speech?", a: "His helpers", wrong: ["His judges", "His rivals", "His guests"], why: "The Messenger of Allah was of the Muhajirin, and we are his helpers." },
        { q: "What did Abu Bakr say to the Ansar after Zayd spoke?", a: "May Allah reward you with good", wrong: ["Leave us alone", "You are too young", "Go home now"], source: siyar(2, 433, "Zayd ibn Thabit", "Abu Sa'id: when the Messenger of Allah died, the speakers of the Ansar said: a man from us and a man from you. Zayd ibn Thabit stood and said: the Messenger of Allah was of the Muhajirin, so the imam is from the Muhajirin, and we are his helpers. Abu Bakr said: may Allah reward you with good, O Ansar, and keep your speaker firm. Adh-Dhahabi: this chain is sahih. Masruq: the people of fatwa among the Companions were Umar, Ali, Ibn Mas'ud, Zayd, Ubayy and Abu Musa.", "جزاكم الله خيرا يا معشر الأنصار، وثبت قائلكم"), why: "May Allah reward you, O Ansar, and keep your speaker firm." },
        { q: "Adh-Dhahabi says the chain of Zayd's words is sahih.", tf: true, source: siyar(2, 433, "Zayd ibn Thabit", "Abu Sa'id: when the Messenger of Allah died, the speakers of the Ansar said: a man from us and a man from you. Zayd ibn Thabit stood and said: the Messenger of Allah was of the Muhajirin, so the imam is from the Muhajirin, and we are his helpers. Abu Bakr said: may Allah reward you with good, O Ansar, and keep your speaker firm. Adh-Dhahabi: this chain is sahih. Masruq: the people of fatwa among the Companions were Umar, Ali, Ibn Mas'ud, Zayd, Ubayy and Abu Musa.", "هذا إسناد صحيح"), why: "Adh-Dhahabi: this chain is sahih." }
      ]
    },
    {
      slug: "chosen",
      title: "\"A wise young man\"",
      line: "After Yamamah, Abu Bakr chose Zayd to gather the Quran.",
      facts: ["Many Quran memorizers died at the Battle of Yamamah.", "Umar feared parts of the Quran could be lost.", "Abu Bakr said: you are a wise young man we trust."],
      source: hadith("bukhari", "4986", "Zayd bin Thabit", "Sahih", "Abu Bakr called me after many reciters were killed at Yamamah and said: you are a wise young man, we do not suspect you, and you used to write the revelation, so search for the Quran and collect it.", "You are a wise young man"),
      difficulty: 3,
      questions: [
        { q: "After which battle was the Quran gathered into one book?", a: "Yamamah", wrong: ["Badr", "Uhud", "Khaybar"], why: "Many reciters were killed there." },
        { q: "Who first suggested gathering the Quran?", a: "Umar", wrong: ["Zayd", "Ali", "Abu Hurairah"], why: "Umar feared parts could be lost." },
        { q: "Why did Abu Bakr choose Zayd?", a: "Young, wise, trusted, a scribe of revelation", wrong: ["He was the oldest", "He was the richest", "He was a king"], why: "You used to write the revelation." }
      ]
    },
    {
      slug: "heavier-than-mountains",
      title: "Heavier than a mountain",
      line: "Moving a mountain would have been lighter for Zayd.",
      facts: ["He gathered the Quran from what was written and from hearts.", "He found the end of At-Tawbah only with Abu Khuzaymah.", "The pages stayed with Abu Bakr, then Umar, then Hafsah."],
      source: hadith("bukhari", "4986", "Zayd bin Thabit", "Sahih", "Zayd said: by Allah, if they had told me to move a mountain it would not have been heavier than gathering the Quran. I gathered it from what was written and from the men who knew it by heart, and found the end of At-Tawbah with Abu Khuzaymah al-Ansari.", "it would not have been heavier for me than this"),
      difficulty: 4,
      questions: [
        { q: "What did Zayd say would be lighter than gathering the Quran?", a: "Moving a mountain", wrong: ["Crossing a sea", "Fasting a year", "Building a house"], why: "It would not have been heavier for me than this." },
        { q: "Where did Zayd gather the Quran from?", a: "Written pieces and people's memory", wrong: ["Only one old book", "Dreams", "Poets"], why: "From what was written and from the men who knew it by heart." },
        { q: "Who kept the pages after Umar?", a: "Hafsah", wrong: ["Zayd", "Aishah", "Ali"], why: "With Abu Bakr, then Umar, then Hafsah, Umar's daughter." }
      ]
    },
    {
      slug: "two-witnesses",
      title: "Worth two witnesses",
      line: "One ayah of Al-Ahzab, Zayd found only with Khuzaymah ibn Thabit.",
      facts: ["Zayd had heard the Prophet ﷺ recite it.", "The Prophet ﷺ counted Khuzaymah's witness as two men.", "The ayah: among the believers are men true to their promise."],
      source: hadith("bukhari", "2807", "Zayd ibn Thabit", "Sahih", "Zayd said: an ayah of Al-Ahzab I used to hear the Prophet ﷺ recite was missing; I found it only with Khuzaymah ibn Thabit, whose witness the Prophet ﷺ counted as equal to two men: among the believers are men who were true to their covenant with Allah (33:23).", "equal to the witness of two men"),
      difficulty: 4,
      questions: [
        { q: "With whom did Zayd find the ayah of Al-Ahzab?", a: "Khuzaymah ibn Thabit", wrong: ["Abu Jahl", "Abu Sufyan", "Ubayy ibn Ka'b"], why: "I found it only with Khuzaymah ibn Thabit." },
        { q: "Khuzaymah's witness counted as how many men?", a: "Two", wrong: ["One", "Ten", "Half"], why: "Equal to the witness of two men." },
        { q: "Zayd had never heard that ayah before.", tf: false, why: "He used to hear the Prophet ﷺ recite it." }
      ]
    },
    {
      slug: "left-in-charge",
      title: "Umar's deputy in Madinah",
      line: "Umar left Zayd in charge of Madinah when he travelled.",
      facts: ["Umar left him over Madinah when he went on Hajj", "Umar left him in charge on every journey", "Zayd divided the spoils at Yarmuk"],
      source: siyar(2, 427, "Zayd ibn Thabit", "Abu Sa'id, also Abu Kharijah, al-Khazraji an-Najjari al-Ansari, the scribe of the revelation. Abu Hurayrah, Ibn Abbas, Ibn Umar, Abu Sa'id and Anas narrated from him, and Ibn Abbas recited the Quran to him. Umar left him in charge of Madinah when he went on Hajj, and he divided the spoils on the day of Yarmuk. His father was killed before the hijrah on the day of Bu'ath, so Zayd grew up an orphan. He was one of the very bright.", "وكان عمر بن الخطاب يستخلفه إذا حج على المدينة"),
      difficulty: 3,
      questions: [
        { q: "Whom did Umar leave in charge of Madinah when he went on Hajj?", a: "Zayd ibn Thabit", wrong: ["Abu Hurayrah", "Ibn Mas'ud", "Salman"], why: "Umar would leave him in charge of Madinah when he went on Hajj." },
        { q: "How often did Umar leave Zayd in charge when travelling?", a: "On every journey", wrong: ["Only once", "Never", "Only at Hajj"], source: siyar(2, 434, "Zayd ibn Thabit", "Ash-Sha'bi: the judges were four: Umar, Ali, Zayd and Ibn Mas'ud. Umar left Zayd in charge on every journey. Salim: on the day Zayd died Ibn Umar said: he was the scholar of the people in Umar's caliphate; Umar spread them through the lands and forbade them to give fatwa by their own opinion, and kept Zayd in Madinah to give fatwa to its people. Sulayman ibn Yasar: Umar and Uthman put no one before Zayd in inheritance, fatwa, recitation and judging.", "كان عمر يستخلف زيدا في كل سفر"), why: "Al-Qasim: Umar left Zayd in charge on every journey." },
        { q: "Which spoils did Zayd ibn Thabit divide?", a: "The spoils of Yarmuk", wrong: ["The spoils of Badr", "The spoils of Khaybar", "The spoils of Hunayn"], source: siyar(2, 427, "Zayd ibn Thabit", "Abu Sa'id, also Abu Kharijah, al-Khazraji an-Najjari al-Ansari, the scribe of the revelation. Abu Hurayrah, Ibn Abbas, Ibn Umar, Abu Sa'id and Anas narrated from him, and Ibn Abbas recited the Quran to him. Umar left him in charge of Madinah when he went on Hajj, and he divided the spoils on the day of Yarmuk. His father was killed before the hijrah on the day of Bu'ath, so Zayd grew up an orphan. He was one of the very bright.", "وهو الذي تولى قسمة الغنائم يوم اليرموك"), why: "He was the one who divided the spoils on the day of Yarmuk." }
      ]
    },
    {
      slug: "the-date-harvest",
      title: "A judge for Umar and Ubayy",
      line: "Umar and Ubayy took their disagreement to Zayd to judge.",
      facts: ["They differed over a date harvest", "Ubayy chose Zayd as judge", "Umar would not be spared the oath"],
      source: siyar(2, 435, "Zayd ibn Thabit", "Ash-Sha'bi: Ubayy and Umar disagreed over a date harvest. Umar said: put a man between us. Ubayy said: Zayd. They went to him. Zayd said: your proof, Ubayy. He said: I have none. Zayd said: then excuse the Commander of the Believers from the oath. Umar said: do not excuse the Commander of the Believers from the oath if you see it is due on him. Nafi': Umar appointed Zayd as judge and gave him a salary.", "لا تعف أمير المؤمنين من اليمين إن رأيتها عليه"),
      difficulty: 4,
      questions: [
        { q: "What did Umar and Ubayy disagree about?", a: "A date harvest", wrong: ["A horse", "A house", "A camel"], source: siyar(2, 435, "Zayd ibn Thabit", "Ash-Sha'bi: Ubayy and Umar disagreed over a date harvest. Umar said: put a man between us. Ubayy said: Zayd. They went to him. Zayd said: your proof, Ubayy. He said: I have none. Zayd said: then excuse the Commander of the Believers from the oath. Umar said: do not excuse the Commander of the Believers from the oath if you see it is due on him. Nafi': Umar appointed Zayd as judge and gave him a salary.", "تنازع أبي وعمر في جداد نخل"), why: "Ubayy and Umar disagreed over a date harvest." },
        { q: "Whom did Ubayy choose to judge between him and Umar?", a: "Zayd ibn Thabit", wrong: ["Ali", "Abu Bakr", "Ibn Abbas"], source: siyar(2, 435, "Zayd ibn Thabit", "Ash-Sha'bi: Ubayy and Umar disagreed over a date harvest. Umar said: put a man between us. Ubayy said: Zayd. They went to him. Zayd said: your proof, Ubayy. He said: I have none. Zayd said: then excuse the Commander of the Believers from the oath. Umar said: do not excuse the Commander of the Believers from the oath if you see it is due on him. Nafi': Umar appointed Zayd as judge and gave him a salary.", "تنازع أبي وعمر في جداد نخل"), why: "Umar said: put a man between us. Ubayy said: Zayd." },
        { q: "What did Zayd suggest when Ubayy had no proof?", a: "Excuse Umar from the oath", wrong: ["Give Umar the dates", "Split it in half", "Ask Abu Bakr"], source: siyar(2, 435, "Zayd ibn Thabit", "Ash-Sha'bi: Ubayy and Umar disagreed over a date harvest. Umar said: put a man between us. Ubayy said: Zayd. They went to him. Zayd said: your proof, Ubayy. He said: I have none. Zayd said: then excuse the Commander of the Believers from the oath. Umar said: do not excuse the Commander of the Believers from the oath if you see it is due on him. Nafi': Umar appointed Zayd as judge and gave him a salary.", "فأعف أمير المؤمنين من اليمين"), why: "Then excuse the Commander of the Believers from the oath." },
        { q: "Umar asked Zayd to spare him the oath.", tf: false, why: "Umar said: do not excuse the Commander of the Believers from the oath if it is due." },
        { q: "What did Umar appoint Zayd ibn Thabit as?", a: "A judge, with a salary", wrong: ["A general", "A market keeper", "A governor of Yemen"], source: siyar(2, 435, "Zayd ibn Thabit", "Ash-Sha'bi: Ubayy and Umar disagreed over a date harvest. Umar said: put a man between us. Ubayy said: Zayd. They went to him. Zayd said: your proof, Ubayy. He said: I have none. Zayd said: then excuse the Commander of the Believers from the oath. Umar said: do not excuse the Commander of the Believers from the oath if you see it is due on him. Nafi': Umar appointed Zayd as judge and gave him a salary.", "استعمل عمر زيدا على القضاء، وفرض له رزقا"), why: "Umar made Zayd a judge and gave him a salary." }
      ]
    },
    {
      slug: "kept-in-madinah",
      title: "Kept in Madinah",
      line: "Umar sent scholars out but kept Zayd in Madinah for fatwa.",
      facts: ["Ibn Umar called him the scholar of the people", "Umar and Uthman put no one before him", "He was among the four judges"],
      source: siyar(2, 434, "Zayd ibn Thabit", "Ash-Sha'bi: the judges were four: Umar, Ali, Zayd and Ibn Mas'ud. Umar left Zayd in charge on every journey. Salim: on the day Zayd died Ibn Umar said: he was the scholar of the people in Umar's caliphate; Umar spread them through the lands and forbade them to give fatwa by their own opinion, and kept Zayd in Madinah to give fatwa to its people. Sulayman ibn Yasar: Umar and Uthman put no one before Zayd in inheritance, fatwa, recitation and judging.", "وحبس زيد بن ثابت بالمدينة، يفتي أهلها"),
      difficulty: 4,
      questions: [
        { q: "Where did Umar keep Zayd ibn Thabit to give fatwa?", a: "In Madinah", wrong: ["In Kufa", "In Sham", "In Basra"], why: "Umar kept Zayd ibn Thabit in Madinah to give fatwa to its people." },
        { q: "What did Ibn Umar call Zayd on the day he died?", a: "The scholar of the people in Umar's time", wrong: ["The poet of the Ansar", "The richest man", "The best rider"], source: siyar(2, 434, "Zayd ibn Thabit", "Ash-Sha'bi: the judges were four: Umar, Ali, Zayd and Ibn Mas'ud. Umar left Zayd in charge on every journey. Salim: on the day Zayd died Ibn Umar said: he was the scholar of the people in Umar's caliphate; Umar spread them through the lands and forbade them to give fatwa by their own opinion, and kept Zayd in Madinah to give fatwa to its people. Sulayman ibn Yasar: Umar and Uthman put no one before Zayd in inheritance, fatwa, recitation and judging.", "فقد كان عالم الناس في خلافة عمر وحبرها"), why: "He was the scholar of the people in Umar's caliphate." },
        { q: "In what did Umar and Uthman put no one before Zayd?", a: "Inheritance, fatwa, reading and judging", wrong: ["War and horses", "Trade and markets", "Poetry and speeches"], source: siyar(2, 434, "Zayd ibn Thabit", "Ash-Sha'bi: the judges were four: Umar, Ali, Zayd and Ibn Mas'ud. Umar left Zayd in charge on every journey. Salim: on the day Zayd died Ibn Umar said: he was the scholar of the people in Umar's caliphate; Umar spread them through the lands and forbade them to give fatwa by their own opinion, and kept Zayd in Madinah to give fatwa to its people. Sulayman ibn Yasar: Umar and Uthman put no one before Zayd in inheritance, fatwa, recitation and judging.", "ما كان عمر، وعثمان يقدمان على زيد أحدا في الفرائض، والفتوى، والقراءة، والقضاء"), why: "Sulayman ibn Yasar said it." },
        { q: "Ash-Sha'bi counted Zayd among the four judges.", tf: true, source: siyar(2, 434, "Zayd ibn Thabit", "Ash-Sha'bi: the judges were four: Umar, Ali, Zayd and Ibn Mas'ud. Umar left Zayd in charge on every journey. Salim: on the day Zayd died Ibn Umar said: he was the scholar of the people in Umar's caliphate; Umar spread them through the lands and forbade them to give fatwa by their own opinion, and kept Zayd in Madinah to give fatwa to its people. Sulayman ibn Yasar: Umar and Uthman put no one before Zayd in inheritance, fatwa, recitation and judging.", "القضاة أربعة: عمر، وعلي، وزيد، وابن مسعود"), why: "The judges were four: Umar, Ali, Zayd and Ibn Mas'ud." }
      ]
    },
    {
      slug: "uthman-copies",
      title: "One Quran for every land",
      line: "Uthman had Zayd write copies of the Quran for every land.",
      facts: ["People in different lands began to recite differently.", "Uthman took Abu Bakr's pages from Hafsah.", "Copies were sent out to every region."],
      source: hadith("bukhari", "4987", "Anas ibn Malik", "Sahih", "Hudhayfah warned Uthman about people differing in recitation. Uthman got the pages from Hafsah and ordered Zayd ibn Thabit and others to write them into copies, and sent a copy to every region.", "ordered Zaid bin Thabit"),
      difficulty: 4,
      questions: [
        { q: "Which caliph had Zayd write copies of the Quran?", a: "Uthman", wrong: ["Abu Bakr", "Umar", "Mu'awiyah"], why: "He ordered Zayd and others to make the copies." },
        { q: "Who warned Uthman about people differing?", a: "Hudhayfah", wrong: ["Zayd", "Ka'b", "Bilal"], why: "Save this nation before they differ about the Book." },
        { q: "Where were the pages of Abu Bakr kept?", a: "With Hafsah", wrong: ["In Zayd's house", "In Makkah", "In Sham"], why: "Uthman sent for them from Hafsah." }
      ]
    },
    {
      slug: "ali-and-zayd",
      title: "Only in at-Tabut",
      line: "Ali's reading and Zayd's reading differed in one word only.",
      facts: ["As-Sulami took Ali's reading to Zayd", "They differed only in at-Tabut", "Zayd read it with ha, Ali with ta"],
      source: siyar(2, 441, "Zayd ibn Thabit", "Of Zayd's high rank: Abu Bakr relied on him to write the Quran in pages, gathering it from the mouths of men, shoulder blades and parchments. Abu Abd ar-Rahman as-Sulami: I never went against Ali in his reading, and I would take Ali's letters to Zayd in Madinah; they differed only in at-Tabut: Zayd read it with ha and Ali with ta.", "فما اختلفا إلا في التابوت، كان زيد يقرأ بالهاء، وعلي بالتاء"),
      difficulty: 5,
      questions: [
        { q: "In which word did Ali's and Zayd's readings differ?", a: "At-Tabut", wrong: ["Ar-Rahman", "Al-Kawthar", "As-Samad"], why: "They differed only in at-Tabut." },
        { q: "With which letter did Zayd ibn Thabit end at-Tabut?", a: "Ha", wrong: ["Mim", "Nun", "Lam"], why: "Zayd read it with ha, and Ali with ta." },
        { q: "Who took Ali's reading to compare with Zayd's?", a: "Abu Abd ar-Rahman as-Sulami", wrong: ["Abu Hurayrah", "Anas ibn Malik", "Sa'id ibn al-Musayyib"], why: "I would take Ali's letters to Zayd at the seasons in Madinah." },
        { q: "Abu Bakr relied on Zayd ibn Thabit to write the Quran in pages.", tf: true, source: siyar(2, 441, "Zayd ibn Thabit", "Of Zayd's high rank: Abu Bakr relied on him to write the Quran in pages, gathering it from the mouths of men, shoulder blades and parchments. Abu Abd ar-Rahman as-Sulami: I never went against Ali in his reading, and I would take Ali's letters to Zayd in Madinah; they differed only in at-Tabut: Zayd read it with ha and Ali with ta.", "أن الصديق اعتمد عليه في كتابة القرآن العظيم في صحف"), why: "Of Zayd's high rank: Abu Bakr relied on him to write the Quran." }
      ]
    },
    {
      slug: "two-things",
      title: "Inheritance and the Quran",
      line: "Zayd surpassed all in two things: inheritance and Quran.",
      facts: ["Az-Zuhri: without him inheritance would have gone", "Malik: the imam after Umar was Zayd", "People follow Zayd's reading"],
      source: siyar(2, 432, "Zayd ibn Thabit", "Ash-Sha'bi said: Zayd surpassed the people in two things: the shares of inheritance and the Quran.", "غلب زيد الناس على اثنتين: الفرائض، والقرآن"),
      difficulty: 4,
      questions: [
        { q: "In which two things did Zayd ibn Thabit surpass the people?", a: "Inheritance and the Quran", wrong: ["Poetry and trade", "Riding and archery", "Medicine and stars"], why: "Ash-Sha'bi: Zayd surpassed the people in inheritance and the Quran." },
        { q: "Who was best in inheritance, the Prophet ﷺ said, per Anas in Siyar?", a: "Zayd ibn Thabit", wrong: ["Ubayy ibn Ka'b", "Mu'adh ibn Jabal", "Abu Ubaydah"], source: siyar(2, 431, "Zayd ibn Thabit", "Abu Bakr told Zayd: you are a wise young man and we do not suspect you; you used to write the revelation, so seek out the Quran and gather it. Anas: four gathered the Quran in the time of the Messenger of Allah, all of the Ansar: Ubayy, Mu'adh, Zayd ibn Thabit and Abu Zayd. The Prophet ﷺ said: the one of my Ummah who knows inheritance best is Zayd ibn Thabit.", "أفرض أمتي: زيد بن ثابت"), why: "The one of my Ummah who knows inheritance best is Zayd ibn Thabit." },
        { q: "What does az-Zuhri say saved the rules of inheritance?", a: "Zayd ibn Thabit wrote them down", wrong: ["A poem about them", "A judge in Egypt", "Nothing saved them"], source: siyar(2, 436, "Zayd ibn Thabit", "Az-Zuhri: had Zayd ibn Thabit not written down the shares of inheritance, I think they would have gone from the people. Malik: the imam of the people here after Umar was Zayd ibn Thabit, and after Zayd it was Ibn Umar. Al-Ijli: the people follow the reading of Zayd and the inheritance rulings of Zayd.", "لولا أن زيد بن ثابت كتب الفرائض، لرأيت أنها ستذهب من الناس"), why: "Had Zayd not written the shares, they would have gone from the people." },
        { q: "Malik: who was the imam of the people after Umar?", a: "Zayd ibn Thabit", wrong: ["Abu Hurayrah", "Anas ibn Malik", "Sa'd ibn Abi Waqqas"], source: siyar(2, 436, "Zayd ibn Thabit", "Az-Zuhri: had Zayd ibn Thabit not written down the shares of inheritance, I think they would have gone from the people. Malik: the imam of the people here after Umar was Zayd ibn Thabit, and after Zayd it was Ibn Umar. Al-Ijli: the people follow the reading of Zayd and the inheritance rulings of Zayd.", "كان إمام الناس عندنا بعد عمر، زيد بن ثابت"), why: "The imam after Umar was Zayd, and after Zayd it was Ibn Umar." },
        { q: "Al-Ijli says the people follow Zayd's reading.", tf: true, source: siyar(2, 436, "Zayd ibn Thabit", "Az-Zuhri: had Zayd ibn Thabit not written down the shares of inheritance, I think they would have gone from the people. Malik: the imam of the people here after Umar was Zayd ibn Thabit, and after Zayd it was Ibn Umar. Al-Ijli: the people follow the reading of Zayd and the inheritance rulings of Zayd.", "الناس على قراءة زيد، وعلى فرض زيد"), why: "The people follow Zayd's reading and his rulings on inheritance." }
      ]
    },
    {
      slug: "the-stirrup",
      title: "Ibn Abbas held his stirrup",
      line: "Ibn Abbas held Zayd's stirrup to honor a scholar.",
      facts: ["Zayd said: step aside, cousin of the Messenger ﷺ", "Ibn Abbas honored his teacher", "He called Zayd firm in knowledge"],
      source: siyar(2, 437, "Zayd ibn Thabit", "Ibn Abbas: the Companions of Muhammad ﷺ who memorized knew that Zayd ibn Thabit was one of those firmly grounded in knowledge. Abu Salamah: Ibn Abbas went up to Zayd ibn Thabit and took hold of his stirrup. Zayd said: step aside, O cousin of the Messenger of Allah ﷺ. He said: this is how we do with our scholars and our elders.", "إنا هكذا نفعل بعلمائنا وكبرائنا"),
      difficulty: 3,
      questions: [
        { q: "What did Ibn Abbas hold for Zayd ibn Thabit?", a: "His stirrup", wrong: ["His sword", "His sandals", "His water jar"], source: siyar(2, 437, "Zayd ibn Thabit", "Ibn Abbas: the Companions of Muhammad ﷺ who memorized knew that Zayd ibn Thabit was one of those firmly grounded in knowledge. Abu Salamah: Ibn Abbas went up to Zayd ibn Thabit and took hold of his stirrup. Zayd said: step aside, O cousin of the Messenger of Allah ﷺ. He said: this is how we do with our scholars and our elders.", "فأخذ له بركابه، فقال: تنح يا ابن عم رسول الله"), why: "Ibn Abbas went up to Zayd and took hold of his stirrup." },
        { q: "What did Zayd say when Ibn Abbas held his stirrup?", a: "Step aside, O cousin of the Messenger ﷺ", wrong: ["Hold it tighter", "Get on with me", "Thank you, my son"], source: siyar(2, 437, "Zayd ibn Thabit", "Ibn Abbas: the Companions of Muhammad ﷺ who memorized knew that Zayd ibn Thabit was one of those firmly grounded in knowledge. Abu Salamah: Ibn Abbas went up to Zayd ibn Thabit and took hold of his stirrup. Zayd said: step aside, O cousin of the Messenger of Allah ﷺ. He said: this is how we do with our scholars and our elders.", "فأخذ له بركابه، فقال: تنح يا ابن عم رسول الله"), why: "Zayd said: step aside, O cousin of the Messenger of Allah ﷺ." },
        { q: "Why did Ibn Abbas hold Zayd's stirrup?", a: "That is how we treat our scholars", wrong: ["Zayd was ill", "He was paid to", "Zayd was blind"], why: "This is how we do with our scholars and our elders." },
        { q: "Ibn Abbas called Zayd one of those firm in knowledge.", tf: true, source: siyar(2, 437, "Zayd ibn Thabit", "Ibn Abbas: the Companions of Muhammad ﷺ who memorized knew that Zayd ibn Thabit was one of those firmly grounded in knowledge. Abu Salamah: Ibn Abbas went up to Zayd ibn Thabit and took hold of his stirrup. Zayd said: step aside, O cousin of the Messenger of Allah ﷺ. He said: this is how we do with our scholars and our elders.", "أن زيد بن ثابت من الراسخين في العلم"), why: "Zayd ibn Thabit was one of those firmly grounded in knowledge." }
      ]
    },
    {
      slug: "has-it-happened",
      title: "\"Has it happened?\"",
      line: "Zayd only gave rulings on things that had really happened.",
      facts: ["Asked about a matter, he said: has it happened?", "If yes, he answered with what he knew", "If not: leave it until it happens"],
      source: siyar(2, 438, "Zayd ibn Thabit", "Az-Zuhri: when Zayd ibn Thabit was asked about a matter he would say: has this happened? If they said yes, he spoke about it with what he knew; if they said it has not happened, he said: leave it until it happens. Ibn Sirin: we seven sons of Sirin were brought to Zayd, and he said: these are from one mother, these two from one mother, and these two from one mother.", "فإن قالوا: نعم، حدث فيه بالذي يعلم، وإن قالوا: لم يكن، قال: فذروه حتى يكون"),
      difficulty: 4,
      questions: [
        { q: "What did Zayd ibn Thabit first ask when given a question?", a: "Has this happened?", wrong: ["Who sent you?", "Can you pay?", "Are you from Makkah?"], why: "When asked about a matter he would say: has this happened?" },
        { q: "What did Zayd say if the matter had not happened?", a: "Leave it until it happens", wrong: ["Write it down for later", "Go ask Umar", "Come back tomorrow"], why: "If they said it has not happened, he said: leave it until it happens." },
        { q: "If the matter had happened, what did Zayd do?", a: "He answered with what he knew", wrong: ["He stayed silent", "He sent them away", "He asked for a fee"], why: "If they said yes, he spoke about it with what he knew." }
      ]
    },
    {
      slug: "sons-of-sirin",
      title: "The seven sons of Sirin",
      line: "Zayd told the sons of Sirin's mothers apart without a mistake.",
      facts: ["Seven sons of Sirin were brought to him", "He grouped them by their mothers", "Ibn Sirin: he made no mistake"],
      source: siyar(2, 438, "Zayd ibn Thabit", "Az-Zuhri: when Zayd ibn Thabit was asked about a matter he would say: has this happened? If they said yes, he spoke about it with what he knew; if they said it has not happened, he said: leave it until it happens. Ibn Sirin: we seven sons of Sirin were brought to Zayd, and he said: these are from one mother, these two from one mother, and these two from one mother.", "فقال زيد: هؤلاء لأم، وهذان لأم، وهذان لأم"),
      difficulty: 5,
      questions: [
        { q: "How many sons of Sirin were brought to Zayd ibn Thabit?", a: "Seven", wrong: ["Two", "Four", "Ten"], source: siyar(2, 438, "Zayd ibn Thabit", "Az-Zuhri: when Zayd ibn Thabit was asked about a matter he would say: has this happened? If they said yes, he spoke about it with what he knew; if they said it has not happened, he said: leave it until it happens. Ibn Sirin: we seven sons of Sirin were brought to Zayd, and he said: these are from one mother, these two from one mother, and these two from one mother.", "ونحن ولد سيرين سبعة"), why: "We sons of Sirin were seven." },
        { q: "How did Zayd ibn Thabit group the sons of Sirin?", a: "By their mothers", wrong: ["By their ages", "By their height", "By their names"], why: "These are from one mother, these two from one mother, and these two from one mother." },
        { q: "Did Zayd ibn Thabit make a mistake about the sons of Sirin?", a: "No, he was right", wrong: ["Yes, about all", "Yes, about two", "He would not guess"], source: siyar(2, 439, "Zayd ibn Thabit", "Ibn Sirin: he made no mistake. Thabit ibn Ubayd: Zayd ibn Thabit was among the most cheerful of people with his family, and the most serious with others. Ibn Sirin: Zayd went out for Jumu'ah and met people coming back, so he went into a house; asked about it, he said: whoever is not shy before people is not shy before Allah. When Zayd died, Abu Hurayrah said: the scholar of the Ummah has died, and perhaps Allah will make Ibn Abbas a successor to him.", "أخطأ، وكان محمد ومعبد ويحيى لأم"), why: "Ibn Sirin: he made no mistake." }
      ]
    },
    {
      slug: "cheerful-at-home",
      title: "Cheerful at home",
      line: "Zayd was the most cheerful at home and serious with people.",
      facts: ["Thabit ibn Ubayd described him", "He had shyness before people and Allah", "He turned aside when late for Jumu'ah"],
      source: siyar(2, 439, "Zayd ibn Thabit", "Ibn Sirin: he made no mistake. Thabit ibn Ubayd: Zayd ibn Thabit was among the most cheerful of people with his family, and the most serious with others. Ibn Sirin: Zayd went out for Jumu'ah and met people coming back, so he went into a house; asked about it, he said: whoever is not shy before people is not shy before Allah. When Zayd died, Abu Hurayrah said: the scholar of the Ummah has died, and perhaps Allah will make Ibn Abbas a successor to him.", "كان زيد بن ثابت من أفكه الناس في أهله، وأزمته عند القوم"),
      difficulty: 4,
      questions: [
        { q: "How was Zayd ibn Thabit with his family?", a: "Among the most cheerful of people", wrong: ["Very harsh", "Always silent", "Never at home"], why: "Zayd was among the most cheerful of people with his family." },
        { q: "How was Zayd ibn Thabit with other people?", a: "Very serious", wrong: ["Always joking", "Rude", "Shy to speak"], why: "And the most serious when with others." },
        { q: "Why did Zayd go into a house when people were leaving Jumu'ah?", a: "Shyness before people and Allah", wrong: ["He was tired", "It began to rain", "He forgot something"], source: siyar(2, 439, "Zayd ibn Thabit", "Ibn Sirin: he made no mistake. Thabit ibn Ubayd: Zayd ibn Thabit was among the most cheerful of people with his family, and the most serious with others. Ibn Sirin: Zayd went out for Jumu'ah and met people coming back, so he went into a house; asked about it, he said: whoever is not shy before people is not shy before Allah. When Zayd died, Abu Hurayrah said: the scholar of the Ummah has died, and perhaps Allah will make Ibn Abbas a successor to him.", "إنه من لا يستحيي من الناس لا يستحيي من الله"), why: "Whoever is not shy before people is not shy before Allah." }
      ]
    },
    {
      slug: "scholar-of-the-ummah",
      title: "Much knowledge was buried",
      line: "When Zayd died: the scholar of the Ummah has died.",
      facts: ["Abu Hurayrah called him the scholar of the Ummah", "He hoped Ibn Abbas would follow him", "Ibn Abbas: this is how scholars go"],
      source: siyar(2, 439, "Zayd ibn Thabit", "Ibn Sirin: he made no mistake. Thabit ibn Ubayd: Zayd ibn Thabit was among the most cheerful of people with his family, and the most serious with others. Ibn Sirin: Zayd went out for Jumu'ah and met people coming back, so he went into a house; asked about it, he said: whoever is not shy before people is not shy before Allah. When Zayd died, Abu Hurayrah said: the scholar of the Ummah has died, and perhaps Allah will make Ibn Abbas a successor to him.", "مات حبر الأمة، ولعل الله أن يجعل في ابن عباس منه خلفا"),
      difficulty: 4,
      questions: [
        { q: "What did Abu Hurayrah say when Zayd ibn Thabit died?", a: "The scholar of the Ummah has died", wrong: ["The poet has died", "The general has died", "The trader has died"], why: "Abu Hurayrah said: the scholar of the Ummah has died." },
        { q: "Whom did Abu Hurayrah hope would follow Zayd in knowledge?", a: "Ibn Abbas", wrong: ["Ibn az-Zubayr", "Marwan", "Abu Sa'id"], why: "Perhaps Allah will make Ibn Abbas a successor to him." },
        { q: "What did Ibn Abbas say when Zayd ibn Thabit died?", a: "Much knowledge was buried today", wrong: ["Now I am the leader", "Let us leave Madinah", "Nothing at all"], source: siyar(2, 440, "Zayd ibn Thabit", "Ammar ibn Abi Ammar: when Zayd died we sat with Ibn Abbas in the shade, and he said: this is how the scholars go; much knowledge was buried today.", "هكذا ذهاب العلماء، دفن اليوم علم كثير"), why: "This is how the scholars go; much knowledge was buried today." },
        { q: "Ibn Abbas said: this is how the scholars go.", tf: true, source: siyar(2, 440, "Zayd ibn Thabit", "Ammar ibn Abi Ammar: when Zayd died we sat with Ibn Abbas in the shade, and he said: this is how the scholars go; much knowledge was buried today.", "هكذا ذهاب العلماء، دفن اليوم علم كثير"), why: "This is how the scholars go; much knowledge was buried today." }
      ]
    }
  ]
};

// Abu Musa al-Ash'ari, from Yemen, with the sweetest voice of the Quran.
const ABU_MUSA: DeepUnit = {
  key: "abu-musa",
  topicId: "sahabah",
  branchId: "sahabi-abu-musa-al-ashari",
  branch: { title: "Abu Musa al-Ash'ari", description: "The companion from Yemen with a voice like the family of Dawud." },
  name: "Abu Musa al-Ash'ari",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "his-name",
      title: "Abdullah ibn Qays",
      line: "Abu Musa's name was Abdullah ibn Qays, of the Ash'aris.",
      facts: ["His kunya was Abu Musa", "Adh-Dhahabi calls him the faqih and the reciter", "His mother Zabyah became Muslim and died in Madinah"],
      source: siyar(2, 380, "Abu Musa al-Ash'ari", "Adh-Dhahabi begins the life of Abu Musa al-Ash'ari, Abdullah ibn Qays ibn Sulaym ibn Hiddar ibn Harb: the great imam.", "ابن سليم بن حضار بن حرب. الإمام الكبير"),
      difficulty: 1,
      questions: [
        { q: "What was Abu Musa al-Ash'ari's own name?", a: "Abdullah ibn Qays", wrong: ["Abdullah ibn Amr", "Abdur-Rahman ibn Sakhr", "Uwaymir ibn Zayd"], why: "Abu Musa al-Ash'ari, Abdullah ibn Qays ibn Sulaym." },
        { q: "Which two titles does adh-Dhahabi give Abu Musa?", a: "The faqih and the reciter", wrong: ["The poet and the trader", "The judge and the scribe", "The sword and the shield"], source: siyar(2, 381, "Abu Musa al-Ash'ari", "The Companion of the Messenger of Allah ﷺ, Abu Musa al-Ash'ari, the faqih, the reciter. He recited to the Prophet ﷺ and taught the people of Basra the Quran and the religion. The Prophet ﷺ prayed: O Allah, forgive Abdullah ibn Qays his sins and admit him on the Day of Resurrection to a noble entrance. The Prophet ﷺ put him and Mu'adh over Zabid and Aden.", "الفقيه، المقرئ"), why: "Abu Musa al-Ash'ari, the faqih, the reciter." },
        { q: "Who was Abu Musa's mother?", a: "Zabyah bint Wahb", wrong: ["Sumayyah bint Khayyat", "Umm Sulaym", "Hamamah"], source: siyar(2, 382, "Abu Musa al-Ash'ari", "He governed Kufa and Basra for Umar, arrived in the nights of the opening of Khaybar, fought alongside the Prophet ﷺ and carried much knowledge from him. Abu Ubayd: his mother was Zabyah bint Wahb; she became Muslim and died in Madinah. Abu Ahmad al-Hakim: he became Muslim in Makkah, then came with the people of the two ships three days after Khaybar, and the Prophet ﷺ gave them a share.", "ظبية بنت وهب، كانت أسلمت، وماتت بالمدينة"), why: "Zabyah bint Wahb; she became Muslim and died in Madinah." },
        { q: "Abu Musa's mother became Muslim and died in Madinah.", tf: true, source: siyar(2, 382, "Abu Musa al-Ash'ari", "He governed Kufa and Basra for Umar, arrived in the nights of the opening of Khaybar, fought alongside the Prophet ﷺ and carried much knowledge from him. Abu Ubayd: his mother was Zabyah bint Wahb; she became Muslim and died in Madinah. Abu Ahmad al-Hakim: he became Muslim in Makkah, then came with the people of the two ships three days after Khaybar, and the Prophet ﷺ gave them a share.", "ظبية بنت وهب، كانت أسلمت، وماتت بالمدينة"), why: "Abu Ubayd says she became Muslim and died in Madinah." }
      ]
    },
    {
      slug: "three-brothers",
      title: "Three brothers set out",
      line: "Abu Musa left Yemen with his two older brothers.",
      facts: ["News of the Prophet's ﷺ hijrah reached them in Yemen", "His brothers were Abu Burdah and Abu Ruhm", "About fifty-two or fifty-three of his people went"],
      source: hadith("bukhari", "4230", "Abu Musa al-Ash'ari", "Sahih", "Abu Musa: the news of the Prophet's ﷺ hijrah reached us in Yemen, so we set out as emigrants to him: I and my two brothers, I the youngest, Abu Burdah and Abu Ruhm, with fifty-two or fifty-three men of my people. Our ship took us to the Negus in Abyssinia, where we found Ja'far ibn Abi Talib and stayed with him.", "I was the youngest of them"),
      difficulty: 2,
      questions: [
        { q: "Among the three brothers who left Yemen, where was Abu Musa?", a: "The youngest", wrong: ["The eldest", "The middle one", "The only one"], why: "I and my two brothers; I was the youngest of them." },
        { q: "Who were Abu Musa's two brothers on the journey?", a: "Abu Burdah and Abu Ruhm", wrong: ["Abu Amir and Abu Talhah", "Abu Bakr and Abu Ubaydah", "Abu Sa'id and Abu Ayyub"], why: "One was Abu Burdah and the other Abu Ruhm." },
        { q: "How many of Abu Musa's people set out with him?", a: "About fifty-two or fifty-three", wrong: ["About ten", "About three hundred", "About a thousand"], source: hadith("bukhari", "4230", "Abu Musa al-Ash'ari", "Sahih", "Abu Musa: we set out with fifty-two or fifty-three men of my people, and our ship took us to the Negus.", "our total number was either 53 or 52 men from my people"), why: "Either 53 or 52 men from my people." },
        { q: "Abu Musa's ship carried them straight to Madinah.", tf: false, why: "Our boat took us to the Negus in Abyssinia." }
      ]
    },
    {
      slug: "two-hijrahs",
      title: "Two hijrahs",
      line: "You, the people of the ship, have two hijrahs.",
      facts: ["They reached the Prophet ﷺ at the time of Khaybar", "Asma bint Umays told him what was said to her", "Abu Musa asked her to repeat his words again and again"],
      source: hadith("bukhari", "4231", "Abu Musa al-Ash'ari", "Sahih", "Asma bint Umays told the Prophet ﷺ what Umar had said. He said: he has no more right to me than you; he and his companions have one hijrah, and you, the people of the ship, have two hijrahs. Asma said: I saw Abu Musa and the people of the ship coming to me in groups, asking me about it; nothing in the world made them happier.", "you, the people of the boat, have (the reward of) two migrations"),
      difficulty: 2,
      questions: [
        { q: "What did the Prophet ﷺ say the people of the ship had?", a: "Two hijrahs", wrong: ["No hijrah", "Half a hijrah", "One hijrah, like the rest"], why: "You, the people of the boat, have two migrations." },
        { q: "Who brought the good news about the people of the ship?", a: "Asma bint Umays", wrong: ["Hafsah", "Umm Salamah", "Fatimah"], why: "Asma said: I saw Abu Musa coming to me asking about it." },
        { q: "What did Abu Musa keep asking Asma to do?", a: "Repeat the Prophet's ﷺ words", wrong: ["Write them in gold", "Keep them secret", "Tell Umar first"], source: hadith("bukhari", "4231", "Abu Burdah", "Sahih", "Abu Burdah: Asma said: I saw Abu Musa asking me to repeat this narration again and again.", "I saw Abu Musa requesting me to repeat this narration again and again"), why: "He asked her to repeat it again and again." },
        { q: "When did the people of the two ships reach Madinah?", a: "Three days after Khaybar was opened", wrong: ["Before Badr", "The year of Uhud", "After the Prophet ﷺ died"], source: siyar(2, 382, "Abu Musa al-Ash'ari", "He governed Kufa and Basra for Umar, arrived in the nights of the opening of Khaybar, fought alongside the Prophet ﷺ and carried much knowledge from him. Abu Ubayd: his mother was Zabyah bint Wahb; she became Muslim and died in Madinah. Abu Ahmad al-Hakim: he became Muslim in Makkah, then came with the people of the two ships three days after Khaybar, and the Prophet ﷺ gave them a share.", "ثم قدم مع أهل السفينتين بعد فتح خيبر بثلاث"), why: "He came with the people of the two ships three days after Khaybar." }
      ]
    },
    {
      slug: "soft-hearts",
      title: "Soft hearts from Yemen",
      line: "The people of Yemen have come, with soft hearts.",
      facts: ["Abu Musa and his people came from Yemen.", "Faith is Yemeni, wisdom is Yemeni.", "They were gentle and soft-hearted."],
      source: hadith("bukhari", "4388", "Abu Hurairah", "Sahih", "The Prophet ﷺ said: the people of Yemen have come to you, and they are gentler and softer of heart. Faith is Yemeni and wisdom is Yemeni.", "more gentle and soft-hearted"),
      difficulty: 2,
      questions: [
        { q: "Where did Abu Musa's people come from?", a: "Yemen", wrong: ["Persia", "Rome", "Egypt"], why: "He was from the Ash'aris of Yemen." },
        { q: "How did the Prophet ﷺ describe the people of Yemen?", a: "Gentle and soft-hearted", wrong: ["Hard and proud", "Rich and lazy", "Loud and angry"], why: "More gentle and soft-hearted." },
        { q: "The Prophet ﷺ said faith and wisdom are Yemeni.", tf: true, why: "Faith is Yemeni and wisdom is Yemeni." }
      ]
    },
    {
      slug: "first-handshake",
      title: "Tomorrow we meet the loved ones",
      line: "The Ash'aris arrived chanting, then shook hands.",
      facts: ["He ﷺ said: a people with softer hearts are coming", "They chanted: tomorrow we meet the loved ones", "They were the first to bring the handshake"],
      source: siyar(2, 384, "Abu Musa al-Ash'ari", "The Messenger of Allah ﷺ said: you have two hijrahs: you made hijrah to the Negus and you made hijrah to me. Anas: the Prophet ﷺ said: tomorrow a people will come to you whose hearts are softer for Islam than yours. The Ash'aris came chanting: tomorrow we meet the loved ones, Muhammad and his company. When they arrived they shook hands, and they were the first to bring the handshake.", "فكانوا أول من أحدث المصافحة"),
      difficulty: 2,
      questions: [
        { q: "What were the Ash'aris the first to bring to Madinah?", a: "The handshake", wrong: ["The call to prayer", "The written Quran", "The pulpit"], why: "When they arrived they shook hands; they were the first to do so." },
        { q: "What did the Ash'aris chant as they drew near?", a: "Tomorrow we meet the loved ones", wrong: ["We are the people of the sea", "Make way for Yemen", "Peace be on Madinah"], source: siyar(2, 384, "Abu Musa al-Ash'ari", "The Messenger of Allah ﷺ said: you have two hijrahs: you made hijrah to the Negus and you made hijrah to me. Anas: the Prophet ﷺ said: tomorrow a people will come to you whose hearts are softer for Islam than yours. The Ash'aris came chanting: tomorrow we meet the loved ones, Muhammad and his company. When they arrived they shook hands, and they were the first to bring the handshake.", "غدا نلقى الأحبه ... محمدا وحزبه"), why: "Tomorrow we meet the loved ones, Muhammad and his company." },
        { q: "How did he ﷺ describe the people about to arrive?", a: "Softer of heart for Islam", wrong: ["Richer than you", "Stronger in war", "Better at poetry"], source: siyar(2, 384, "Abu Musa al-Ash'ari", "The Messenger of Allah ﷺ said: you have two hijrahs: you made hijrah to the Negus and you made hijrah to me. Anas: the Prophet ﷺ said: tomorrow a people will come to you whose hearts are softer for Islam than yours. The Ash'aris came chanting: tomorrow we meet the loved ones, Muhammad and his company. When they arrived they shook hands, and they were the first to bring the handshake.", "هم أرق قلوبا للإسلام منكم"), why: "A people whose hearts are softer for Islam than yours." },
        { q: "Anas reports that the Ash'aris shook hands when they arrived.", tf: true, why: "When they arrived they shook hands." }
      ]
    },
    {
      slug: "one-sheet",
      title: "Food in one sheet",
      line: "The Ash'aris shared their last food equally. They are from me.",
      facts: ["When food ran low they gathered it in one sheet", "Then they shared it out equally with one bowl", "He ﷺ said: they are from me and I am from them"],
      source: hadith("bukhari", "2486", "Abu Musa al-Ash'ari", "Sahih", "The Prophet ﷺ said: when the Ash'aris run short of food on a campaign, or their families' food in Madinah runs low, they gather all they have in one sheet, then share it out equally by the bowl. They are from me, and I am from them.", "So, these people are from me, and I am from them"),
      difficulty: 2,
      questions: [
        { q: "What did the Ash'aris do when their food ran short?", a: "Gathered it in one sheet and shared it equally", wrong: ["Each kept his own", "Sold it in the market", "Gave it only to leaders"], why: "They collected all their food in one sheet and shared it equally." },
        { q: "What did the Prophet ﷺ say about the Ash'aris for sharing?", a: "They are from me, and I am from them", wrong: ["They are the richest", "They are guests here", "They must lead the army"], why: "These people are from me, and I am from them." },
        { q: "How did the Ash'aris measure out the shared food?", a: "With one bowl, equally", wrong: ["By age", "By tribe rank", "By who was hungriest first"], why: "They distributed it equally by measuring with a bowl." },
        { q: "The Ash'aris shared food only on journeys, never at home.", tf: false, why: "On campaigns, or when their families' food in Madinah ran short." }
      ]
    },
    {
      slug: "camels-and-oath",
      title: "Mounts and an oath",
      line: "The Ash'aris asked for mounts, and Allah gave them camels.",
      facts: ["He ﷺ first swore he had no mounts for them", "Then camels came and he gave them some", "He ﷺ said: I do the better thing and expiate my oath"],
      source: hadith("bukhari", "6623", "Abu Musa al-Ash'ari", "Sahih", "I came with a group of the Ash'aris to ask the Prophet ﷺ for mounts. He said: by Allah, I will not give you mounts, and I have nothing for you to ride. Later three fine she-camels were brought and he gave them to us. We came back to remind him of his oath. He said: I did not give you mounts, Allah gave you. By Allah, if I swear to something and see something better, I expiate my oath and do what is better.", "I will make expiation for my oath and do the thing which is better"),
      difficulty: 3,
      questions: [
        { q: "What did Abu Musa's group ask the Prophet ﷺ for?", a: "Mounts to ride", wrong: ["Gold", "Land in Madinah", "Swords"], why: "A group of the Ash'aris asked him to provide mounts." },
        { q: "Why did the Ash'aris go back after receiving the camels?", a: "To remind him ﷺ of his oath", wrong: ["To return the camels", "To ask for more", "To complain about them"], why: "We feared no blessing, since he had sworn not to give us." },
        { q: "Who did the Prophet ﷺ say had really given them the camels?", a: "Allah", wrong: ["Abu Bakr", "The Ansar", "Bilal"], why: "I did not give you mounts, but it is Allah who gave you." },
        { q: "If he ﷺ swore and then saw something better, what would he do?", a: "Do the better thing and expiate the oath", wrong: ["Keep the oath whatever happens", "Never swear again", "Ask someone else to act"], why: "I make expiation for my oath and do what is better." }
      ]
    },
    {
      slug: "night-recitation",
      title: "Known by their recitation",
      line: "The Ash'aris' houses were known by their Quran at night.",
      facts: ["The Ash'aris were Abu Musa's tribe.", "They recited the Quran in their homes at night.", "He knew their houses by their voices, without seeing them by day."],
      source: hadith("bukhari", "4232", "Abu Musa al-Ash'ari", "Sahih", "The Prophet ﷺ said: I recognize the voices of the Ash'aris reciting the Quran when they go home at night, and I know their houses from their voices at night, though I did not see their houses by day.", "I recognize the voice of the group of Al"),
      difficulty: 3,
      questions: [
        { q: "How did the Prophet ﷺ recognize the Ash'aris' houses?", a: "By their Quran at night", wrong: ["By their flags", "By big doors", "By their camels"], why: "He knew their houses from their voices." },
        { q: "Who were the Ash'aris?", a: "Abu Musa's tribe", wrong: ["A Roman army", "Makkan traders", "The people of Taif"], why: "Abu Musa came with his people, the Ash'aris." },
        { q: "What does this teach about a home?", a: "Fill it with the Quran", wrong: ["Keep it silent always", "Only decorate it", "Keep the Quran outside"], why: "Their homes were known by the Quran." }
      ]
    },
    {
      slug: "voice-of-dawud",
      title: "A voice like Dawud's family",
      line: "Abu Musa was given a voice like Dawud's family.",
      facts: ["Abu Musa recited the Quran beautifully.", "Prophet Dawud was known for his lovely voice.", "A beautiful voice is a gift from Allah."],
      source: hadith("bukhari", "5048", "Abu Musa al-Ash'ari", "Sahih", "The Prophet ﷺ said to Abu Musa: you have been given one of the sweet voices of the family of Dawud.", "one of the mazamir"),
      difficulty: 2,
      questions: [
        { q: "What gift did Abu Musa have?", a: "A beautiful voice for the Quran", wrong: ["Great wealth", "A huge army", "A big palace"], why: "One of the sweet voices of Dawud's family." },
        { q: "Whose family's voice was his compared to?", a: "Prophet Dawud's", wrong: ["Prophet Nuh's", "Prophet Yusuf's", "Prophet Hud's"], why: "The family of Dawud." },
        { q: "The Prophet ﷺ praised Abu Musa's recitation.", tf: true, why: "He said he was given a voice like Dawud's family." }
      ]
    },
    {
      slug: "at-the-door",
      title: "A believer who turns to Allah",
      line: "Not showing off: a believer who turns to Allah.",
      facts: ["The Prophet ﷺ stood at the mosque door at night", "He asked Buraydah about a man praying inside", "The man was Abu Musa"],
      source: siyar(2, 386, "Abu Musa al-Ash'ari", "Buraydah: the Prophet ﷺ stood at the mosque door while a man prayed. He said: Buraydah, do you think he is showing off? I said: Allah and His Messenger know best. He said: no, he is a believer who turns back to Allah; he has been given one of the flutes of the family of Dawud. In another report the man was making dua: O Allah, I ask You, for I bear witness that You are Allah, there is no god but You, the One, as-Samad, who does not beget and was not begotten. He ﷺ said: he has asked Allah by His greatest name. I told the man, and he said: you will always be my friend. It was Abu Musa.", "بل هو مؤمن منيب، لقد أعطي مزمارا من مزامير آل داود"),
      difficulty: 3,
      questions: [
        { q: "Of the man praying at night, what did he ﷺ ask Buraydah?", a: "Do you think he is showing off?", wrong: ["Do you know his tribe?", "Is he a guest?", "Has he eaten?"], source: siyar(2, 386, "Abu Musa al-Ash'ari", "Buraydah: the Prophet ﷺ stood at the mosque door while a man prayed. He said: Buraydah, do you think he is showing off? I said: Allah and His Messenger know best. He said: no, he is a believer who turns back to Allah; he has been given one of the flutes of the family of Dawud. In another report the man was making dua: O Allah, I ask You, for I bear witness that You are Allah, there is no god but You, the One, as-Samad, who does not beget and was not begotten. He ﷺ said: he has asked Allah by His greatest name. I told the man, and he said: you will always be my friend. It was Abu Musa.", "يا بريدة، أتراه يرائي؟"), why: "O Buraydah, do you think he is showing off?" },
        { q: "How did he ﷺ describe Abu Musa praying at night?", a: "A believer who turns back to Allah", wrong: ["A man who shows off", "A tired traveller", "A new Muslim who errs"], why: "No, he is a believer who turns back to Allah." },
        { q: "Buraydah told Abu Musa the good news. What did Abu Musa say?", a: "You will always be my friend", wrong: ["Keep it to yourself", "I do not believe it", "Tell no one my name"], source: siyar(2, 386, "Abu Musa al-Ash'ari", "Buraydah: the Prophet ﷺ stood at the mosque door while a man prayed. He said: Buraydah, do you think he is showing off? I said: Allah and His Messenger know best. He said: no, he is a believer who turns back to Allah; he has been given one of the flutes of the family of Dawud. In another report the man was making dua: O Allah, I ask You, for I bear witness that You are Allah, there is no god but You, the One, as-Samad, who does not beget and was not begotten. He ﷺ said: he has asked Allah by His greatest name. I told the man, and he said: you will always be my friend. It was Abu Musa.", "لا تزال لي صديقا، وإذا هو أبو موسى"), why: "He said: you will always be my friend. It was Abu Musa." },
        { q: "Buraydah answered: Allah and His Messenger know best.", tf: true, source: siyar(2, 386, "Abu Musa al-Ash'ari", "Buraydah: the Prophet ﷺ stood at the mosque door while a man prayed. He said: Buraydah, do you think he is showing off? I said: Allah and His Messenger know best. He said: no, he is a believer who turns back to Allah; he has been given one of the flutes of the family of Dawud. In another report the man was making dua: O Allah, I ask You, for I bear witness that You are Allah, there is no god but You, the One, as-Samad, who does not beget and was not begotten. He ﷺ said: he has asked Allah by His greatest name. I told the man, and he said: you will always be my friend. It was Abu Musa.", "قلت: الله ورسوله أعلم."), why: "I said: Allah and His Messenger know best." }
      ]
    },
    {
      slug: "greatest-name",
      title: "By His greatest name",
      line: "Abu Musa asked Allah by His greatest name.",
      facts: ["He made dua with: the One, as-Samad", "Who does not beget and was not begotten", "He ﷺ said: when asked by it, Allah gives"],
      source: siyar(2, 386, "Abu Musa al-Ash'ari", "Buraydah: the Prophet ﷺ stood at the mosque door while a man prayed. He said: Buraydah, do you think he is showing off? I said: Allah and His Messenger know best. He said: no, he is a believer who turns back to Allah; he has been given one of the flutes of the family of Dawud. In another report the man was making dua: O Allah, I ask You, for I bear witness that You are Allah, there is no god but You, the One, as-Samad, who does not beget and was not begotten. He ﷺ said: he has asked Allah by His greatest name. I told the man, and he said: you will always be my friend. It was Abu Musa.", "لقد سأل الله باسمه الأعظم"),
      difficulty: 3,
      questions: [
        { q: "What did he ﷺ say about Abu Musa's dua in the mosque?", a: "He asked Allah by His greatest name", wrong: ["He was too loud", "He made it too long", "He should pray at home"], why: "He has asked Allah by His greatest name." },
        { q: "When Allah is asked by His greatest name, what happens?", a: "He gives, and He answers", wrong: ["Nothing changes", "Only the angels hear", "It must be said thrice"], source: siyar(2, 386, "Abu Musa al-Ash'ari", "Buraydah: the Prophet ﷺ stood at the mosque door while a man prayed. He said: Buraydah, do you think he is showing off? I said: Allah and His Messenger know best. He said: no, he is a believer who turns back to Allah; he has been given one of the flutes of the family of Dawud. In another report the man was making dua: O Allah, I ask You, for I bear witness that You are Allah, there is no god but You, the One, as-Samad, who does not beget and was not begotten. He ﷺ said: he has asked Allah by His greatest name. I told the man, and he said: you will always be my friend. It was Abu Musa.", "الذي إذا سئل به أعطى، وإذا دعي به أجاب"), why: "When asked by it He gives; when called by it He answers." },
        { q: "Which words did Abu Musa's dua contain?", a: "The One, as-Samad, who does not beget", wrong: ["Lord of the Kaaba and Zamzam", "King of the two easts", "Owner of the seven seas"], source: siyar(2, 386, "Abu Musa al-Ash'ari", "Buraydah: the Prophet ﷺ stood at the mosque door while a man prayed. He said: Buraydah, do you think he is showing off? I said: Allah and His Messenger know best. He said: no, he is a believer who turns back to Allah; he has been given one of the flutes of the family of Dawud. In another report the man was making dua: O Allah, I ask You, for I bear witness that You are Allah, there is no god but You, the One, as-Samad, who does not beget and was not begotten. He ﷺ said: he has asked Allah by His greatest name. I told the man, and he said: you will always be my friend. It was Abu Musa.", "الأحد الصمد، الذي لم يلد، ولم يولد"), why: "The One, as-Samad, who did not beget and was not begotten." },
        { q: "The words of Abu Musa's dua echo Surah al-Ikhlas.", tf: true, why: "The One, as-Samad, did not beget nor was begotten." }
      ]
    },
    {
      slug: "wives-listened",
      title: "Had I known",
      line: "The Prophet's ﷺ wives stood listening to Abu Musa recite.",
      facts: ["Abu Musa recited one night", "The wives of the Prophet ﷺ stood to listen", "He said: had I known, I would have made it lovelier"],
      source: siyar(2, 388, "Abu Musa al-Ash'ari", "Anas: Abu Musa recited one night, and the wives of the Prophet ﷺ stood listening. When told in the morning he said: had I known, I would have made it more beautiful. Al-Aswad ibn Yazid: I did not see anyone in Kufa more knowing than Ali and Abu Musa. Masruq: judging among the Companions went back to six: Umar, Ali, Ibn Mas'ud, Ubayy, Zayd and Abu Musa.", "فقمن أزواج النبي -صلى الله عليه وسلم- يستمعن لقراءته"),
      difficulty: 2,
      questions: [
        { q: "Who stood listening when Abu Musa recited one night?", a: "The wives of the Prophet ﷺ", wrong: ["The people of Quraysh", "The Ansar boys", "The Roman envoys"], why: "The wives of the Prophet ﷺ stood listening to his recitation." },
        { q: "When told of his listeners, what did Abu Musa say?", a: "Had I known, I would have made it lovelier", wrong: ["I will stop reciting aloud", "Tell them to sleep", "I recite only for myself"], source: siyar(2, 388, "Abu Musa al-Ash'ari", "Anas: Abu Musa recited one night, and the wives of the Prophet ﷺ stood listening. When told in the morning he said: had I known, I would have made it more beautiful. Al-Aswad ibn Yazid: I did not see anyone in Kufa more knowing than Ali and Abu Musa. Masruq: judging among the Companions went back to six: Umar, Ali, Ibn Mas'ud, Ubayy, Zayd and Abu Musa.", "لو علمت، لحبرت تحبيرا"), why: "Had I known, I would have beautified it." },
        { q: "Who narrates that the Prophet's ﷺ wives listened to Abu Musa?", a: "Anas ibn Malik", wrong: ["Abu Hurairah", "Ibn Abbas", "Jabir"], why: "Hammad from Thabit from Anas." },
        { q: "Abu Musa was angry that people listened to him.", tf: false, why: "He said: had I known, I would have made it lovelier." }
      ]
    },
    {
      slug: "uncles-arrow",
      title: "Tell him to ask forgiveness for me",
      line: "Abu Amir was struck by an arrow and sent a message.",
      facts: ["An arrow struck Abu Amir in the knee at Awtas", "Abu Musa caught up with the man who shot it", "Abu Amir said: ask him ﷺ to pray for my forgiveness"],
      source: hadith("bukhari", "4323", "Abu Musa al-Ash'ari", "Sahih", "Abu Amir was struck in the knee by an arrow at Awtas. I chased the archer, calling: will you not be ashamed? will you not stand? and I overcame him. Abu Amir said: pull out this arrow. Then: son of my brother, give the Prophet ﷺ my salam and ask him to seek forgiveness for me. He made me his successor over the army, and died a little later.", "O son of my brother! Convey my compliments to the Prophet"),
      difficulty: 3,
      questions: [
        { q: "Where was Abu Amir, Abu Musa's uncle, struck by the arrow?", a: "In his knee", wrong: ["In his shoulder", "In his hand", "In his foot"], why: "Abu Amir was shot at his knee with an arrow." },
        { q: "What did Abu Musa call out to the fleeing archer?", a: "Won't you be ashamed? Won't you stop?", wrong: ["Come back for your arrow", "I forgive you", "Go home in peace"], source: hadith("bukhari", "4323", "Abu Musa al-Ash'ari", "Sahih", "Abu Musa chased the archer, calling: won't you be ashamed? won't you stop? The man stopped.", "Won’t you be ashamed? Won’t you stop?"), why: "I followed him saying: won't you be ashamed? won't you stop?" },
        { q: "What message did Abu Amir send to the Prophet ﷺ?", a: "My salam, and ask Allah to forgive me", wrong: ["Send more soldiers", "Bury me in Madinah", "Look after my camels"], why: "Convey my salam and ask him to seek forgiveness for me." },
        { q: "How did Abu Musa find the Prophet ﷺ when he arrived?", a: "On a palm-rope bed that marked his sides", wrong: ["On a throne of wood", "On a silk carpet", "Sitting on his horse"], source: hadith("bukhari", "4323", "Abu Musa al-Ash'ari", "Sahih", "I entered on the Prophet ﷺ in his house and found him on a bed woven of palm-leaf rope; its strings had left marks on his back and sides.", "The strings of the bed had their traces over his back and sides"), why: "The strings of the bed had left traces on his back and sides." }
      ]
    },
    {
      slug: "awtas",
      title: "A dua after Awtas",
      line: "After Awtas, the Prophet ﷺ prayed: forgive Abdullah ibn Qays.",
      facts: ["Abu Musa's uncle Abu Amir fell at Awtas, after Hunayn.", "Abu Musa led the army after him.", "The Prophet ﷺ made wudu and raised his hands in dua."],
      source: hadith("bukhari", "4323", "Abu Musa al-Ash'ari", "Sahih", "After Hunayn, Abu Amir led an army to Awtas and was struck by an arrow; he made Abu Musa his successor. The Prophet ﷺ made wudu, raised his hands and prayed for Abu Amir, then said: O Allah, forgive the sins of Abdullah ibn Qays and admit him to a noble entrance on the Day of Resurrection.", "forgive the sins of"),
      difficulty: 4,
      questions: [
        { q: "Who led the army at Awtas first?", a: "Abu Amir, Abu Musa's uncle", wrong: ["Abu Musa", "Khalid", "Ali"], why: "Abu Amir made Abu Musa his successor." },
        { q: "What did the Prophet ﷺ do before the dua?", a: "He made wudu and raised his hands", wrong: ["He slept", "He ate", "He rode away"], why: "He asked for water, made wudu and raised his hands." },
        { q: "What did the Prophet ﷺ ask for Abu Musa?", a: "Forgiveness and a noble entrance", wrong: ["Gold and silver", "A long life only", "A kingdom"], why: "Admit him to a noble entrance on the Day of Resurrection." }
      ]
    },
    {
      slug: "jiranah",
      title: "Accept the good news",
      line: "A bedouin refused the good news; Abu Musa and Bilal took it.",
      facts: ["It was at al-Ji'ranah, between Makkah and Madinah", "He ﷺ washed his hands and face in a bowl", "Umm Salamah asked them to leave some for her"],
      source: hadith("bukhari", "4328", "Abu Musa al-Ash'ari", "Sahih", "At al-Ji'ranah a bedouin said: will you not keep your promise to me? He ﷺ said: receive good news. The bedouin said: you have told me that often. He ﷺ turned to Abu Musa and Bilal and said: he has refused the good news, so you two accept it. They said: we accept. He washed his hands and face in a bowl of water and said: drink from it and pour it over your faces and chests. Umm Salamah called from behind a screen: leave some for your mother.", "The bedouin has refused the good tidings, so you both accept them"),
      difficulty: 3,
      questions: [
        { q: "Who refused the good news at al-Ji'ranah?", a: "A bedouin", wrong: ["Abu Musa", "Bilal", "A man of Quraysh"], why: "The bedouin has refused the good tidings." },
        { q: "Which two men accepted the good news instead?", a: "Abu Musa and Bilal", wrong: ["Abu Bakr and Umar", "Ali and Zayd", "Anas and Jabir"], why: "He ﷺ turned to me and Bilal: you both accept it." },
        { q: "What did he ﷺ tell Abu Musa and Bilal to do with the bowl?", a: "Drink and pour it on faces and chests", wrong: ["Give it to the bedouin", "Pour it on the ground", "Keep it for wudu"], why: "Drink some and pour some over your faces and chests." },
        { q: "Who called from behind a screen to keep some water for her?", a: "Umm Salamah", wrong: ["Aishah", "Hafsah", "Fatimah"], source: hadith("bukhari", "4328", "Abu Musa al-Ash'ari", "Sahih", "Umm Salamah called from behind a screen: keep something for your mother. So they left some for her.", "Um Salama called from behind a screen"), why: "Umm Salamah called from behind a screen." }
      ]
    },
    {
      slug: "treasure",
      title: "A treasure of Paradise",
      line: "Abu Musa learned a treasure of Paradise.",
      facts: ["Abu Musa was saying it quietly to himself.", "Earlier: you call One who hears and sees, so no need to shout.", "It means: there is no power or might except with Allah."],
      source: hadith("bukhari", "6384", "Abu Musa al-Ash'ari", "Sahih", "The Prophet ﷺ came to me while I was saying quietly: la hawla wa la quwwata illa billah. He said: O Abdullah ibn Qays, say la hawla wa la quwwata illa billah, for it is one of the treasures of Paradise.", "it is one of the treasures of Paradise"),
      difficulty: 3,
      questions: [
        { q: "Which words did the Prophet ﷺ call a treasure of Paradise?", a: "La hawla wa la quwwata illa billah", wrong: ["Good morning", "Thank you", "See you later"], why: "It is one of the treasures of Paradise." },
        { q: "What was Abu Musa's real name?", a: "Abdullah ibn Qays", wrong: ["Abdullah ibn Umar", "Abdur-Rahman", "Zayd ibn Thabit"], why: "The Prophet ﷺ called him O Abdullah ibn Qays." },
        { q: "We must shout our dhikr so Allah hears it.", tf: false, why: "You call One who hears and sees, not someone deaf or far." }
      ]
    },
    {
      slug: "to-yemen",
      title: "Go to Yemen",
      line: "No post for askers, but Abu Musa was sent to Yemen.",
      facts: ["Two men of his tribe asked to be made governors", "He ﷺ was using a siwak at the time", "Abu Musa and Mu'adh were put over Zabid and Aden"],
      source: hadith("bukhari", "6923", "Abu Musa al-Ash'ari", "Sahih", "I came to the Prophet ﷺ with two Ash'aris who asked him for posts while he was using a siwak. I said: by Him who sent you with the truth, they did not tell me what was in their hearts. He said: we do not appoint anyone who seeks it. But you, Abu Musa, go to Yemen. Then he sent Mu'adh ibn Jabal after him.", "We never (or, we do not) appoint for our affairs anyone who seeks to be employed"),
      difficulty: 3,
      questions: [
        { q: "What did the two Ash'aris ask the Prophet ﷺ for?", a: "To be made governors", wrong: ["Camels for Tabuk", "Land in Khaybar", "Wives from Quraysh"], why: "Both men asked him for some post." },
        { q: "Who does he ﷺ say should not be given authority?", a: "Those who ask for it", wrong: ["Those from Yemen", "Those who cannot write", "Those under forty"], source: hadith("bukhari", "7149", "Abu Musa al-Ash'ari", "Sahih", "The Prophet ﷺ said: we do not give authority to anyone who asks for it, nor to anyone who is keen on it.", "We do not assign the authority of ruling to those who ask for it"), why: "We do not give authority to those who ask for it." },
        { q: "Which two places of Yemen did Abu Musa and Mu'adh govern?", a: "Zabid and Aden", wrong: ["Sana'a and Najran", "Ta'if and Jeddah", "Tabuk and Ayla"], source: siyar(2, 381, "Abu Musa al-Ash'ari", "The Companion of the Messenger of Allah ﷺ, Abu Musa al-Ash'ari, the faqih, the reciter. He recited to the Prophet ﷺ and taught the people of Basra the Quran and the religion. The Prophet ﷺ prayed: O Allah, forgive Abdullah ibn Qays his sins and admit him on the Day of Resurrection to a noble entrance. The Prophet ﷺ put him and Mu'adh over Zabid and Aden.", "استعمله النبي -صلى الله عليه وسلم- ومعاذا على زبيد، وعدن"), why: "He put him and Mu'adh over Zabid and Aden." },
        { q: "Abu Musa had asked the Prophet ﷺ to make him governor.", tf: false, why: "He said: they did not tell me what was in their hearts." }
      ]
    },
    {
      slug: "learned-to-write",
      title: "Writing like scorpions",
      line: "Abu Musa learned to write after the Prophet ﷺ died.",
      facts: ["He learned his letters late", "He said his writing looked like scorpions", "Yet he still taught a whole city"],
      source: siyar(2, 389, "Abu Musa al-Ash'ari", "Abu Musa: I learned to write after the Prophet ﷺ passed away, and my writing was like scorpions. Umar sent Abu Musa to Basra. Al-Hasan al-Basri: no rider came to Basra who was better for its people than Abu Musa. Ibn Shawdhab: after Fajr Abu Musa would turn to the rows, man by man, teaching them to recite.", "إني تعلمت المعجم بعد وفاة النبي"),
      difficulty: 2,
      questions: [
        { q: "When did Abu Musa learn to write?", a: "After the Prophet ﷺ passed away", wrong: ["As a boy in Yemen", "In Abyssinia", "Before Badr"], why: "I learned to write after the Prophet ﷺ passed away." },
        { q: "What did Abu Musa say his handwriting looked like?", a: "Scorpions", wrong: ["Pearls", "Birds", "Rain"], source: siyar(2, 389, "Abu Musa al-Ash'ari", "Abu Musa: I learned to write after the Prophet ﷺ passed away, and my writing was like scorpions. Umar sent Abu Musa to Basra. Al-Hasan al-Basri: no rider came to Basra who was better for its people than Abu Musa. Ibn Shawdhab: after Fajr Abu Musa would turn to the rows, man by man, teaching them to recite.", "فكانت كتابتي مثل العقارب"), why: "My writing was like scorpions." },
        { q: "Who reports Abu Musa's words about learning to write?", a: "His son Abu Burdah", wrong: ["Anas", "Masruq", "Al-Hasan"], why: "Abu Burdah said: he said: I learned to write after." },
        { q: "Abu Musa was a fine writer from childhood.", tf: false, why: "He learned after the Prophet ﷺ died; it looked like scorpions." }
      ]
    },
    {
      slug: "judges",
      title: "One of the six judges",
      line: "Abu Musa was one of six Companions who judged.",
      facts: ["Masruq named Umar, Ali, Ibn Mas'ud, Ubayy, Zayd and Abu Musa", "Al-Aswad saw no one in Kufa more knowing than Ali and him", "He carried much knowledge from the Prophet ﷺ"],
      source: siyar(2, 388, "Abu Musa al-Ash'ari", "Anas: Abu Musa recited one night, and the wives of the Prophet ﷺ stood listening. When told in the morning he said: had I known, I would have made it more beautiful. Al-Aswad ibn Yazid: I did not see anyone in Kufa more knowing than Ali and Abu Musa. Masruq: judging among the Companions went back to six: Umar, Ali, Ibn Mas'ud, Ubayy, Zayd and Abu Musa.", "كان القضاء في الصحابة إلى ستة"),
      difficulty: 3,
      questions: [
        { q: "Masruq: judging among the Companions went back to how many?", a: "Six", wrong: ["Two", "Ten", "Forty"], why: "Judging among the Companions went back to six." },
        { q: "Who else did Masruq name among the six judges?", a: "Umar, Ali, Ibn Mas'ud, Ubayy and Zayd", wrong: ["Abu Hurairah and Anas", "Khalid and Amr", "Bilal and Salman"], why: "Umar, Ali, Ibn Mas'ud, Ubayy, Zayd and Abu Musa." },
        { q: "Al-Aswad: who in Kufa was most knowing, with Abu Musa?", a: "Ali", wrong: ["Sa'd", "Al-Mughirah", "Ammar"], source: siyar(2, 388, "Abu Musa al-Ash'ari", "Anas: Abu Musa recited one night, and the wives of the Prophet ﷺ stood listening. When told in the morning he said: had I known, I would have made it more beautiful. Al-Aswad ibn Yazid: I did not see anyone in Kufa more knowing than Ali and Abu Musa. Masruq: judging among the Companions went back to six: Umar, Ali, Ibn Mas'ud, Ubayy, Zayd and Abu Musa.", "لم أر بالكوفة أعلم من علي، وأبي موسى"), why: "I did not see in Kufa anyone more knowing than Ali and Abu Musa." },
        { q: "Abu Musa carried much knowledge from the Prophet ﷺ.", tf: true, source: siyar(2, 382, "Abu Musa al-Ash'ari", "He governed Kufa and Basra for Umar, arrived in the nights of the opening of Khaybar, fought alongside the Prophet ﷺ and carried much knowledge from him. Abu Ubayd: his mother was Zabyah bint Wahb; she became Muslim and died in Madinah. Abu Ahmad al-Hakim: he became Muslim in Makkah, then came with the people of the two ships three days after Khaybar, and the Prophet ﷺ gave them a share.", "وحمل عنه علما كثيرا"), why: "He fought with him and carried much knowledge from him." }
      ]
    },
    {
      slug: "to-basra",
      title: "The best rider to reach Basra",
      line: "No rider came to Basra better for its people than Abu Musa.",
      facts: ["Umar sent him as governor of Basra", "He taught them the Quran and the religion", "After Fajr he faced the rows and taught man by man"],
      source: siyar(2, 389, "Abu Musa al-Ash'ari", "Abu Musa: I learned to write after the Prophet ﷺ passed away, and my writing was like scorpions. Umar sent Abu Musa to Basra. Al-Hasan al-Basri: no rider came to Basra who was better for its people than Abu Musa. Ibn Shawdhab: after Fajr Abu Musa would turn to the rows, man by man, teaching them to recite.", "ما قدمها راكب خير لأهلها من أبي موسى"),
      difficulty: 3,
      questions: [
        { q: "Who said no rider came to Basra better for its people?", a: "Al-Hasan al-Basri", wrong: ["Umar", "Anas", "Ibn Sirin"], why: "Al-Hasan al-Basri said it of Abu Musa." },
        { q: "What did Abu Musa do after leading Fajr in Basra?", a: "Faced the rows and taught each man", wrong: ["Went straight home", "Read the news of war", "Collected the taxes"], source: siyar(2, 389, "Abu Musa al-Ash'ari", "Abu Musa: I learned to write after the Prophet ﷺ passed away, and my writing was like scorpions. Umar sent Abu Musa to Basra. Al-Hasan al-Basri: no rider came to Basra who was better for its people than Abu Musa. Ibn Shawdhab: after Fajr Abu Musa would turn to the rows, man by man, teaching them to recite.", "استقبل الصفوف رجلا رجلا يقرئهم"), why: "He faced the rows man by man, teaching them to recite." },
        { q: "Who sent Abu Musa as governor of Basra?", a: "Umar", wrong: ["Abu Bakr", "The Prophet ﷺ", "Mu'awiyah"], source: siyar(2, 383, "Abu Musa al-Ash'ari", "Al-Ijli: Umar sent him as governor of Basra; he taught them the Quran and the religion, and he opened Tustar. No Companion had a more beautiful voice than his. Abu Musa: we left Yemen, more than fifty of my people, three brothers, and our ship took us to the Negus.", "بعثه عمر أميرا على البصرة، فأقرأهم، وفقههم"), why: "Umar sent him as governor of Basra; he taught them." },
        { q: "As governor, Abu Musa taught the people of Basra the Quran.", tf: true, source: siyar(2, 383, "Abu Musa al-Ash'ari", "Al-Ijli: Umar sent him as governor of Basra; he taught them the Quran and the religion, and he opened Tustar. No Companion had a more beautiful voice than his. Abu Musa: we left Yemen, more than fifty of my people, three brothers, and our ship took us to the Negus.", "بعثه عمر أميرا على البصرة، فأقرأهم، وفقههم"), why: "He taught them the Quran and the religion." }
      ]
    },
    {
      slug: "wise-teacher",
      title: "He is wise, but don't tell him",
      line: "Umar heard Abu Musa was teaching the Quran: he is wise.",
      facts: ["Abu Musa sent Anas to Umar", "Anas: I left him teaching the people the Quran", "Umar praised him, but told Anas not to tell him"],
      source: siyar(2, 390, "Abu Musa al-Ash'ari", "Anas: al-Ash'ari sent me to Umar. Umar asked: how did you leave him? I said: teaching the people the Quran. He said: he is wise, but do not let him hear it. Abu Burdah: I wrote hadith from my father; he noticed, erased them, and said: take as we took. Qatadah: Abu Musa heard that some people stayed away from Jumu'ah because they had no clothes, so he came out to the people in a plain cloak.", "أما إنه كيس! ولا تسمعها إياه"),
      difficulty: 3,
      questions: [
        { q: "How did Anas say he had left Abu Musa?", a: "Teaching the people the Quran", wrong: ["Leading an army", "Building a palace", "Counting the treasury"], source: siyar(2, 390, "Abu Musa al-Ash'ari", "Anas: al-Ash'ari sent me to Umar. Umar asked: how did you leave him? I said: teaching the people the Quran. He said: he is wise, but do not let him hear it. Abu Burdah: I wrote hadith from my father; he noticed, erased them, and said: take as we took. Qatadah: Abu Musa heard that some people stayed away from Jumu'ah because they had no clothes, so he came out to the people in a plain cloak.", "تركته يعلم الناس القرآن"), why: "I left him teaching the people the Quran." },
        { q: "What did Umar call Abu Musa on hearing this?", a: "Wise", wrong: ["Too soft", "Too young", "Too strict"], why: "Umar said: he is wise." },
        { q: "Why did Umar tell Anas not to repeat the praise?", a: "So Abu Musa would not hear it", wrong: ["Because it was untrue", "Because Anas talked too much", "So the army would not know"], why: "Do not let him hear it." },
        { q: "Abu Musa sent Anas ibn Malik to Umar.", tf: true, why: "Anas: al-Ash'ari sent me to Umar." }
      ]
    },
    {
      slug: "plain-cloak",
      title: "To Jumu'ah in a plain cloak",
      line: "For those without fine clothes, he came in a plain cloak.",
      facts: ["Some in Basra stayed away from Jumu'ah", "They had no good clothes to wear", "The governor came out in a simple cloak"],
      source: siyar(2, 390, "Abu Musa al-Ash'ari", "Anas: al-Ash'ari sent me to Umar. Umar asked: how did you leave him? I said: teaching the people the Quran. He said: he is wise, but do not let him hear it. Abu Burdah: I wrote hadith from my father; he noticed, erased them, and said: take as we took. Qatadah: Abu Musa heard that some people stayed away from Jumu'ah because they had no clothes, so he came out to the people in a plain cloak.", "فخرج على الناس في عباءة"),
      difficulty: 3,
      questions: [
        { q: "Why were some people staying away from Jumu'ah?", a: "They had no good clothes", wrong: ["They were travelling", "They were ill", "The mosque was too far"], why: "Their lack of clothes kept them from Jumu'ah." },
        { q: "What did Abu Musa wear to Jumu'ah after hearing this?", a: "A plain cloak", wrong: ["A silk robe", "Armour", "A crown"], why: "He came out to the people in a plain cloak." },
        { q: "Who reports the story of the plain cloak?", a: "Qatadah", wrong: ["Masruq", "Al-Aswad", "Az-Zuhri"], why: "Abu Hilal from Qatadah." },
        { q: "Abu Musa wanted the poor to feel welcome at Jumu'ah.", tf: true, why: "He came out in a plain cloak so they need not stay away." }
      ]
    },
    {
      slug: "three-knocks",
      title: "Ask three times",
      line: "Abu Musa knocked three times on Umar's door, then left.",
      facts: ["The Prophet ﷺ said: ask permission three times; if not allowed, go back.", "Umar asked for a witness.", "Abu Sa'id al-Khudri came and said he heard it too."],
      source: hadith("bukhari", "6245", "Abu Sa'id al-Khudri", "Sahih", "Abu Musa said: I asked permission to enter on Umar three times and was not given it, so I went back, for the Messenger of Allah ﷺ said: if one of you asks permission three times and is not given it, let him go back.", "I asked permission three times, and I was not given it"),
      difficulty: 3,
      questions: [
        { q: "How many times should you ask to enter?", a: "Three times", wrong: ["Once", "Ten times", "Until they open"], why: "If not allowed after three, go back." },
        { q: "What should you do if no one allows you in?", a: "Go back politely", wrong: ["Break the door", "Shout louder", "Wait all night"], why: "Then he should return." },
        { q: "Who backed up Abu Musa's hadith?", a: "Abu Sa'id al-Khudri", wrong: ["Abu Jahl", "Abu Sufyan", "No one"], why: "He was the youngest, and he went with him to Umar." }
      ]
    },
    {
      slug: "tustar",
      title: "Tustar and al-Hurmuzan",
      line: "Abu Musa opened Tustar and sent al-Hurmuzan to Umar.",
      facts: ["Al-Hurmuzan gave himself up to Umar's ruling", "Anas took him to Madinah", "Umar said: speak, no harm on you; he became Muslim"],
      source: siyar(2, 391, "Abu Musa al-Ash'ari", "Anas: al-Hurmuzan gave himself up to Umar's ruling at Tustar; Abu Musa sent him with me to the Commander of the Believers. Umar said: speak, no harm will come to you. He spared him, and al-Hurmuzan became Muslim. Ibn Ishaq: Abu Musa marched from Nahawand and opened Isfahan in the year 23. Umar wrote in his will: keep no governor of mine more than a year, but keep al-Ash'ari four years. Abu Burdah: my father swore he left Basra with only six hundred dirhams. Abu Salamah: when Abu Musa sat with Umar, Umar would say: remind us, Abu Musa, and he would recite.", "فبعث به أبو موسى معي إلى أمير المؤمنين"),
      difficulty: 4,
      questions: [
        { q: "Which city did Abu Musa open, says al-Ijli?", a: "Tustar", wrong: ["Damascus", "Alexandria", "Jerusalem"], source: siyar(2, 383, "Abu Musa al-Ash'ari", "Al-Ijli: Umar sent him as governor of Basra; he taught them the Quran and the religion, and he opened Tustar. No Companion had a more beautiful voice than his. Abu Musa: we left Yemen, more than fifty of my people, three brothers, and our ship took us to the Negus.", "وهو فتح تستر"), why: "He is the one who opened Tustar." },
        { q: "With whom did Abu Musa send al-Hurmuzan to Umar?", a: "Anas ibn Malik", wrong: ["Abu Burdah", "Al-Mughirah", "Imran ibn Husayn"], why: "Abu Musa sent him with me to the Commander of the Believers." },
        { q: "What did Umar first say to al-Hurmuzan?", a: "Speak, no harm will come to you", wrong: ["Pay the jizyah first", "Leave Madinah now", "Kneel before me"], source: siyar(2, 391, "Abu Musa al-Ash'ari", "Anas: al-Hurmuzan gave himself up to Umar's ruling at Tustar; Abu Musa sent him with me to the Commander of the Believers. Umar said: speak, no harm will come to you. He spared him, and al-Hurmuzan became Muslim. Ibn Ishaq: Abu Musa marched from Nahawand and opened Isfahan in the year 23. Umar wrote in his will: keep no governor of mine more than a year, but keep al-Ash'ari four years. Abu Burdah: my father swore he left Basra with only six hundred dirhams. Abu Salamah: when Abu Musa sat with Umar, Umar would say: remind us, Abu Musa, and he would recite.", "تكلم، لا بأس عليك"), why: "Speak, there is no harm on you." },
        { q: "Which city did Abu Musa open in the year 23?", a: "Isfahan", wrong: ["Baghdad", "Kufa", "Mosul"], source: siyar(2, 391, "Abu Musa al-Ash'ari", "Anas: al-Hurmuzan gave himself up to Umar's ruling at Tustar; Abu Musa sent him with me to the Commander of the Believers. Umar said: speak, no harm will come to you. He spared him, and al-Hurmuzan became Muslim. Ibn Ishaq: Abu Musa marched from Nahawand and opened Isfahan in the year 23. Umar wrote in his will: keep no governor of mine more than a year, but keep al-Ash'ari four years. Abu Burdah: my father swore he left Basra with only six hundred dirhams. Abu Salamah: when Abu Musa sat with Umar, Umar would say: remind us, Abu Musa, and he would recite.", "ففتح أصبهان سنة ثلاث وعشرين"), why: "He marched from Nahawand and opened Isfahan in the year 23." }
      ]
    },
    {
      slug: "remind-us",
      title: "Remind us, Abu Musa",
      line: "Umar would say: remind us, Abu Musa, and he would recite.",
      facts: ["Umar loved to hear Abu Musa recite", "Umar said: make us long for our Lord", "Told it was prayer time: are we not in prayer?"],
      source: siyar(2, 391, "Abu Musa al-Ash'ari", "Anas: al-Hurmuzan gave himself up to Umar's ruling at Tustar; Abu Musa sent him with me to the Commander of the Believers. Umar said: speak, no harm will come to you. He spared him, and al-Hurmuzan became Muslim. Ibn Ishaq: Abu Musa marched from Nahawand and opened Isfahan in the year 23. Umar wrote in his will: keep no governor of mine more than a year, but keep al-Ash'ari four years. Abu Burdah: my father swore he left Basra with only six hundred dirhams. Abu Salamah: when Abu Musa sat with Umar, Umar would say: remind us, Abu Musa, and he would recite.", "ذكرنا يا أبا موسى، فيقرأ"),
      difficulty: 3,
      questions: [
        { q: "What did Umar say when Abu Musa sat with him?", a: "Remind us, Abu Musa", wrong: ["Tell us news of Yemen", "Judge between us", "Write for us"], why: "Remind us, O Abu Musa, and he would recite." },
        { q: "What else did Umar ask Abu Musa to do with his recitation?", a: "Make us long for our Lord", wrong: ["Make us laugh", "Teach us poetry", "Count our sins"], source: siyar(2, 398, "Abu Musa al-Ash'ari", "Adh-Dhahabi: Abu Musa died in Dhul-Hijjah of the year 44, on the correct view. Umar said to Abu Musa: make us long for our Lord. He recited, and they said: the prayer! He said: are we not in prayer? Abu Labid: we could only compare the speech of Abu Musa to a butcher who never misses the joint.", "شوقنا إلى ربنا"), why: "Umar said: make us long for our Lord." },
        { q: "Reminded it was prayer time, what did Abu Musa reply?", a: "Are we not in prayer?", wrong: ["Let us skip it today", "Pray without me", "One more surah first"], source: siyar(2, 398, "Abu Musa al-Ash'ari", "Adh-Dhahabi: Abu Musa died in Dhul-Hijjah of the year 44, on the correct view. Umar said to Abu Musa: make us long for our Lord. He recited, and they said: the prayer! He said: are we not in prayer? Abu Labid: we could only compare the speech of Abu Musa to a butcher who never misses the joint.", "أو لسنا في صلاة"), why: "He said: are we not already in prayer?" },
        { q: "Abu Musa's reminder for Umar was recitation of the Quran.", tf: true, why: "Remind us, and he would recite." }
      ]
    },
    {
      slug: "sweetest-voice",
      title: "We wished he would recite al-Baqarah",
      line: "No sound was more beautiful than Abu Musa's voice.",
      facts: ["No Companion had a lovelier voice than his", "Behind him, people wished he would recite al-Baqarah", "In Basra his family stood to listen at night"],
      source: siyar(2, 392, "Abu Musa al-Ash'ari", "Anas: we came to Basra with Abu Musa; he stood at night in prayer, and in the morning he was told his family had been listening. He said: had I known, I would have adorned the Book of Allah with my voice. Abu Uthman an-Nahdi: I never heard any sound more beautiful than the voice of Abu Musa; he led us in prayer and we wished he would recite al-Baqarah, from the beauty of his voice.", "إن كان ليصلي بنا فنود أنه قرأ البقرة من حسن صوته"),
      difficulty: 3,
      questions: [
        { q: "What did people praying behind Abu Musa wish he would recite?", a: "Al-Baqarah", wrong: ["Only short surahs", "Al-Fatihah twice", "Nothing aloud"], why: "We wished he would recite al-Baqarah, from his lovely voice." },
        { q: "Who said he never heard a lovelier sound than Abu Musa's voice?", a: "Abu Uthman an-Nahdi", wrong: ["Ibn Sirin", "Ka'b al-Ahbar", "Az-Zuhri"], why: "Abu Uthman an-Nahdi said it." },
        { q: "Al-Ijli: which Companion had the most beautiful voice?", a: "Abu Musa", wrong: ["Bilal", "Ubayy", "Abu Mahdhurah"], source: siyar(2, 383, "Abu Musa al-Ash'ari", "Al-Ijli: Umar sent him as governor of Basra; he taught them the Quran and the religion, and he opened Tustar. No Companion had a more beautiful voice than his. Abu Musa: we left Yemen, more than fifty of my people, three brothers, and our ship took us to the Negus.", "ولم يكن في الصحابة أحد أحسن صوتا منه"), why: "There was no Companion with a better voice than his." },
        { q: "In Basra, Abu Musa said he would adorn Allah's Book with his voice.", tf: true, source: siyar(2, 392, "Abu Musa al-Ash'ari", "Anas: we came to Basra with Abu Musa; he stood at night in prayer, and in the morning he was told his family had been listening. He said: had I known, I would have adorned the Book of Allah with my voice. Abu Uthman an-Nahdi: I never heard any sound more beautiful than the voice of Abu Musa; he led us in prayer and we wished he would recite al-Baqarah, from the beauty of his voice.", "لو علمت، لزينت كتاب الله بصوتي"), why: "Had I known, I would have adorned the Book of Allah with my voice." }
      ]
    },
    {
      slug: "garden-dua",
      title: "Night in a ruined garden",
      line: "O Allah, You are al-Mu'min and You love the believer.",
      facts: ["Night fell on them in a ruined garden", "Abu Musa stood and recited beautifully", "He prayed by Allah's names al-Mu'min and as-Salam"],
      source: siyar(2, 393, "Abu Musa al-Ash'ari", "Masruq: we went out with Abu Musa on a campaign, and night came upon us in a ruined garden. Abu Musa stood in prayer, recited beautifully, and said: O Allah, You are al-Mu'min and You love the believer; You are al-Muhaymin and You love the watchful; You are as-Salam and You love peace.", "اللهم أنت المؤمن تحب المؤمن"),
      difficulty: 3,
      questions: [
        { q: "Where did night fall on Masruq and Abu Musa on campaign?", a: "In a ruined garden", wrong: ["In a cave", "On a ship", "In a market"], why: "Night came upon us in a ruined garden." },
        { q: "Abu Musa's dua: You are al-Mu'min and You love whom?", a: "The believer", wrong: ["The rich", "The strong", "The silent"], why: "You are al-Mu'min, You love the believer." },
        { q: "Abu Musa's dua: You are as-Salam and You love what?", a: "Peace", wrong: ["Wealth", "Victory", "Silence"], source: siyar(2, 393, "Abu Musa al-Ash'ari", "Masruq: we went out with Abu Musa on a campaign, and night came upon us in a ruined garden. Abu Musa stood in prayer, recited beautifully, and said: O Allah, You are al-Mu'min and You love the believer; You are al-Muhaymin and You love the watchful; You are as-Salam and You love peace.", "وأنت السلام تحب السلام"), why: "You are as-Salam, You love peace." },
        { q: "Who was with Abu Musa that night and told the story?", a: "Masruq", wrong: ["Anas", "Abu Burdah", "Al-Aswad"], why: "Masruq: we went out with Abu Musa on a campaign." }
      ]
    },
    {
      slug: "four-years",
      title: "Keep al-Ash'ari four years",
      line: "Umar's will: no governor more than a year, but Abu Musa four.",
      facts: ["Umar did not want governors to stay long", "He made one exception in his will", "Abu Musa was to stay four years"],
      source: siyar(2, 391, "Abu Musa al-Ash'ari", "Anas: al-Hurmuzan gave himself up to Umar's ruling at Tustar; Abu Musa sent him with me to the Commander of the Believers. Umar said: speak, no harm will come to you. He spared him, and al-Hurmuzan became Muslim. Ibn Ishaq: Abu Musa marched from Nahawand and opened Isfahan in the year 23. Umar wrote in his will: keep no governor of mine more than a year, but keep al-Ash'ari four years. Abu Burdah: my father swore he left Basra with only six hundred dirhams. Abu Salamah: when Abu Musa sat with Umar, Umar would say: remind us, Abu Musa, and he would recite.", "وأقروا الأشعري أربع سنين"),
      difficulty: 4,
      questions: [
        { q: "In his will, how long did Umar let most governors stay?", a: "No more than a year", wrong: ["Ten years", "For life", "Until they asked to leave"], source: siyar(2, 391, "Abu Musa al-Ash'ari", "Anas: al-Hurmuzan gave himself up to Umar's ruling at Tustar; Abu Musa sent him with me to the Commander of the Believers. Umar said: speak, no harm will come to you. He spared him, and al-Hurmuzan became Muslim. Ibn Ishaq: Abu Musa marched from Nahawand and opened Isfahan in the year 23. Umar wrote in his will: keep no governor of mine more than a year, but keep al-Ash'ari four years. Abu Burdah: my father swore he left Basra with only six hundred dirhams. Abu Salamah: when Abu Musa sat with Umar, Umar would say: remind us, Abu Musa, and he would recite.", "ألا يقر لي عامل أكثر من سنة"), why: "No governor of mine should stay more than a year." },
        { q: "How long did Umar's will keep Abu Musa in his post?", a: "Four years", wrong: ["One year", "Two months", "Twenty years"], why: "Keep al-Ash'ari four years." },
        { q: "Who reports Umar's will about Abu Musa?", a: "Ash-Sha'bi", wrong: ["Az-Zuhri", "Qatadah", "Masruq"], why: "Mujalid from ash-Sha'bi." },
        { q: "Umar's will treated Abu Musa like every other governor.", tf: false, why: "Others one year, but al-Ash'ari four years." }
      ]
    },
    {
      slug: "take-as-we-took",
      title: "Take as we took",
      line: "Abu Musa erased what his son wrote: memorise as I memorised.",
      facts: ["Abu Burdah wrote down hadith from his father", "Abu Musa noticed and erased them", "He told him to learn by heart as he had"],
      source: siyar(2, 390, "Abu Musa al-Ash'ari", "Anas: al-Ash'ari sent me to Umar. Umar asked: how did you leave him? I said: teaching the people the Quran. He said: he is wise, but do not let him hear it. Abu Burdah: I wrote hadith from my father; he noticed, erased them, and said: take as we took. Qatadah: Abu Musa heard that some people stayed away from Jumu'ah because they had no clothes, so he came out to the people in a plain cloak.", "فمحاها، وقال: خذ كما أخذنا"),
      difficulty: 3,
      questions: [
        { q: "What did Abu Musa do with the hadith his son had written?", a: "Erased them", wrong: ["Framed them", "Sent them to Umar", "Copied them twice"], why: "He noticed, and erased them." },
        { q: "What did he tell Abu Burdah after erasing the pages?", a: "Take as we took", wrong: ["Never narrate again", "Write more neatly", "Ask Umar first"], why: "Take as we took." },
        { q: "In another report, what did Abu Musa tell his son?", a: "Memorise as I memorised", wrong: ["Write as I wrote", "Travel as I travelled", "Fight as I fought"], source: siyar(2, 401, "Abu Musa al-Ash'ari", "Abu Musa said: I bathe in a dark room and still bend my back out of shyness before my Lord.", "احفظ كما حفظت"), why: "Bring me all you wrote; he erased it: memorise as I did." },
        { q: "Abu Burdah was Abu Musa's son.", tf: true, why: "Abu Burdah ibn Abi Musa narrates from his father." }
      ]
    },
    {
      slug: "six-hundred",
      title: "Six hundred dirhams",
      line: "Abu Musa left Basra with only six hundred dirhams.",
      facts: ["Uthman later removed him from Basra", "He left with six hundred dirhams", "It was the stipend for his family"],
      source: siyar(2, 391, "Abu Musa al-Ash'ari", "Anas: al-Hurmuzan gave himself up to Umar's ruling at Tustar; Abu Musa sent him with me to the Commander of the Believers. Umar said: speak, no harm will come to you. He spared him, and al-Hurmuzan became Muslim. Ibn Ishaq: Abu Musa marched from Nahawand and opened Isfahan in the year 23. Umar wrote in his will: keep no governor of mine more than a year, but keep al-Ash'ari four years. Abu Burdah: my father swore he left Basra with only six hundred dirhams. Abu Salamah: when Abu Musa sat with Umar, Umar would say: remind us, Abu Musa, and he would recite.", "ما خرج حين نزع عن البصرة إلا بست مائة درهم"),
      difficulty: 3,
      questions: [
        { q: "How much did Abu Musa have when he left Basra?", a: "Six hundred dirhams", wrong: ["Six thousand dinars", "A chest of gold", "Nothing at all"], why: "He left Basra with only six hundred dirhams." },
        { q: "What were the six hundred dirhams?", a: "His family's stipend", wrong: ["Taxes he kept", "A gift from Persia", "His war booty"], source: siyar(2, 400, "Abu Musa al-Ash'ari", "Abu Burdah: my father said to me: if you had seen us going out with our Prophet ﷺ, when rain fell on us you would have smelled on us the smell of sheep, from our woollen clothes. Abu Burdah's mother: your father left when he was removed from Basra with only six hundred dirhams, the stipend for his family.", "وما معه إلا ست مائة درهم، عطاء عياله"), why: "Only six hundred dirhams, the stipend for his family." },
        { q: "Who swore to how little Abu Musa took from Basra?", a: "His son Abu Burdah", wrong: ["Umar", "Al-Hasan", "Anas"], why: "Abu Burdah: I heard my father swear it." },
        { q: "Abu Musa grew rich from governing Basra.", tf: false, why: "He left with six hundred dirhams, his family's stipend." }
      ]
    },
    {
      slug: "smell-of-sheep",
      title: "The smell of wool",
      line: "In the rain we smelled like sheep, from our wool clothes.",
      facts: ["Abu Musa told his son of the early days", "They wore rough woollen clothes", "When rain fell they smelled like sheep"],
      source: siyar(2, 400, "Abu Musa al-Ash'ari", "Abu Burdah: my father said to me: if you had seen us going out with our Prophet ﷺ, when rain fell on us you would have smelled on us the smell of sheep, from our woollen clothes. Abu Burdah's mother: your father left when he was removed from Basra with only six hundred dirhams, the stipend for his family.", "لوجدت منا ريح الضأن، من لباسنا الصوف"),
      difficulty: 2,
      questions: [
        { q: "When rain fell on the Companions, what did they smell like?", a: "Sheep", wrong: ["Musk", "Roses", "The sea"], why: "You would have found on us the smell of sheep." },
        { q: "Why did they smell like sheep in the rain?", a: "Their clothes were wool", wrong: ["They herded sheep", "They slept outside", "They ate only mutton"], why: "From our woollen clothes." },
        { q: "To whom did Abu Musa describe the smell of wool?", a: "His son Abu Burdah", wrong: ["Umar", "Mu'adh", "The Negus"], why: "Abu Burdah: my father said to me." },
        { q: "The Companions with the Prophet ﷺ wore simple wool.", tf: true, why: "From our clothes of wool." }
      ]
    },
    {
      slug: "never-missed",
      title: "Words that never missed",
      line: "Abu Musa's speech was like a butcher who never misses the joint.",
      facts: ["He spoke briefly and to the point", "Abu Labid compared him to a skilled butcher", "Such a butcher cuts exactly at the joint"],
      source: siyar(2, 398, "Abu Musa al-Ash'ari", "Adh-Dhahabi: Abu Musa died in Dhul-Hijjah of the year 44, on the correct view. Umar said to Abu Musa: make us long for our Lord. He recited, and they said: the prayer! He said: are we not in prayer? Abu Labid: we could only compare the speech of Abu Musa to a butcher who never misses the joint.", "إلا بالجزار الذي ما يخطئ المفصل"),
      difficulty: 4,
      questions: [
        { q: "Abu Labid compared Abu Musa's speech to whom?", a: "A butcher who never misses the joint", wrong: ["A poet in the market", "A rushing river", "A drum in battle"], why: "Like the butcher who never misses the joint." },
        { q: "What does the comparison to a skilled butcher praise?", a: "Exact, to-the-point speech", wrong: ["A loud voice", "Long speeches", "Harsh words"], why: "Never missing the joint means hitting the point exactly." },
        { q: "Who compared Abu Musa to a butcher who never misses?", a: "Abu Labid", wrong: ["Abu Uthman", "Abu Wa'il", "Abu Salamah"], why: "Az-Zubayr ibn al-Khirrit from Abu Labid." }
      ]
    },
    {
      slug: "shy-before-his-lord",
      title: "Shy before his Lord",
      line: "Even alone in the dark, Abu Musa bent over from shyness.",
      facts: ["He bathed in a dark room", "Still he bent his back", "Out of shyness before his Lord"],
      source: siyar(2, 401, "Abu Musa al-Ash'ari", "Abu Musa said: I bathe in a dark room and still bend my back out of shyness before my Lord.", "فأحني ظهري حياء من ربي"),
      difficulty: 3,
      questions: [
        { q: "Why did Abu Musa bend his back even bathing in the dark?", a: "Shyness before his Lord", wrong: ["Because of back pain", "Because the roof was low", "To save water"], why: "I bend my back out of shyness before my Lord." },
        { q: "Where did Abu Musa say he bathed?", a: "In a dark room", wrong: ["In the river", "At the well", "In the mosque yard"], why: "I bathe in the dark room." },
        { q: "Abu Musa felt shy before Allah even when alone.", tf: true, why: "Even in the dark room, out of shyness before his Lord." }
      ]
    },
    {
      slug: "his-hadith",
      title: "Three hundred and sixty hadith",
      line: "Abu Musa narrated 360 hadith; 49 are in the two Sahihs.",
      facts: ["Baqi's Musnad holds 360 of his hadith", "Forty-nine are in Bukhari and Muslim together", "Bukhari alone has four more, Muslim alone fifteen"],
      source: siyar(2, 399, "Abu Musa al-Ash'ari", "In the Musnad of Baqi ibn Makhlad he has three hundred and sixty hadith. Forty-nine of his hadith are in the two Sahihs.", "ثلاث مائة وستون حديثا"),
      difficulty: 4,
      questions: [
        { q: "How many of Abu Musa's hadith are in Baqi's Musnad?", a: "360", wrong: ["36", "1,000", "5,374"], why: "In the Musnad of Baqi: three hundred and sixty hadith." },
        { q: "How many of his hadith are in both Sahihs?", a: "49", wrong: ["9", "100", "360"], source: siyar(2, 399, "Abu Musa al-Ash'ari", "In the Musnad of Baqi ibn Makhlad he has three hundred and sixty hadith. Forty-nine of his hadith are in the two Sahihs.", "تسعة وأربعون حديثا"), why: "In the two Sahihs: forty-nine hadith." },
        { q: "Many people narrated from Abu Musa, including Anas.", tf: true, source: siyar(2, 381, "Abu Musa al-Ash'ari", "The Companion of the Messenger of Allah ﷺ, Abu Musa al-Ash'ari, the faqih, the reciter. He recited to the Prophet ﷺ and taught the people of Basra the Quran and the religion. The Prophet ﷺ prayed: O Allah, forgive Abdullah ibn Qays his sins and admit him on the Day of Resurrection to a noble entrance. The Prophet ﷺ put him and Mu'adh over Zabid and Aden.", "وأبو سعيد الخدري، وأنس بن مالك"), why: "Among those who narrate from him: Abu Sa'id al-Khudri and Anas." }
      ]
    },
    {
      slug: "his-end",
      title: "Leadership did not change him",
      line: "Leadership did not change him; the world did not fool him.",
      facts: ["He fasted much and prayed much at night", "He joined knowledge, action and a clean heart", "He died in the year 44, and asked for a deep grave"],
      source: siyar(2, 396, "Abu Musa al-Ash'ari", "Adh-Dhahabi: Abu Musa fasted much and stood much in prayer; a godly man, an ascetic and a worshipper, who brought together knowledge, action, striving and a clean heart. Leadership did not change him and the world did not fool him.", "لم تغيره الإمارة، ولا اغتر بالدنيا"),
      difficulty: 4,
      questions: [
        { q: "What does adh-Dhahabi say power did to Abu Musa?", a: "It did not change him", wrong: ["It made him harsh", "It made him rich", "It made him proud"], why: "Leadership did not change him." },
        { q: "How does adh-Dhahabi describe Abu Musa's days and nights?", a: "Much fasting, much night prayer", wrong: ["Much trade, much travel", "Much poetry, much sleep", "Much hunting, much feasting"], source: siyar(2, 396, "Abu Musa al-Ash'ari", "Adh-Dhahabi: Abu Musa fasted much and stood much in prayer; a godly man, an ascetic and a worshipper, who brought together knowledge, action, striving and a clean heart. Leadership did not change him and the world did not fool him.", "قد كان أبو موسى صواما، قواما"), why: "Abu Musa fasted much and stood much in prayer." },
        { q: "In which year did Abu Musa die, on the correct view?", a: "The year 44", wrong: ["The year 11", "The year 23", "The year 60"], source: siyar(2, 398, "Abu Musa al-Ash'ari", "Adh-Dhahabi: Abu Musa died in Dhul-Hijjah of the year 44, on the correct view. Umar said to Abu Musa: make us long for our Lord. He recited, and they said: the prayer! He said: are we not in prayer? Abu Labid: we could only compare the speech of Abu Musa to a butcher who never misses the joint.", "سنة أربع وأربعين، على الصحيح"), why: "He died in Dhul-Hijjah of the year 44, on the correct view." },
        { q: "What did Abu Musa ask about his grave?", a: "Dig it deep", wrong: ["Build a dome on it", "Write my name on it", "Put it in Yemen"], source: siyar(2, 402, "Abu Musa al-Ash'ari", "Abu Musa said: dig my grave deep.", "أعمقوا لي قبري"), why: "He said: dig my grave deep." }
      ]
    }
  ]
};

const JABIR: DeepUnit = {
  key: "jabir",
  topicId: "sahabah",
  branchId: "sahabi-jabir-ibn-abdullah",
  branch: { title: "Jabir ibn Abdullah", description: "The young Ansari who lost his father at Uhud and cared for his sisters." },
  name: "Jabir ibn Abdullah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "father-at-uhud",
      title: "His father at Uhud",
      line: "Jabir's father was martyred at Uhud.",
      facts: ["Jabir lifted the cloth from his father's face and wept.", "The Prophet ﷺ did not stop him from weeping.", "The angels kept shading his father with their wings."],
      source: hadith("bukhari", "1244", "Jabir ibn Abdullah", "Sahih", "When my father was martyred I lifted the sheet from his face and wept, and the Prophet ﷺ did not forbid me. He said: the angels kept shading him with their wings until you moved him.", "The angels were shading him continuously with their wings"),
      difficulty: 2,
      questions: [
        { q: "Where was Jabir's father martyred?", a: "At Uhud", wrong: ["At Badr", "At Tabuk", "At Khaybar"], why: "His father fell at the battle of Uhud." },
        { q: "What were the angels doing for his father?", a: "Shading him with their wings", wrong: ["Carrying swords", "Building a house", "Calling the adhan"], why: "The angels kept shading him with their wings." },
        { q: "The Prophet ﷺ forbade Jabir from crying.", tf: false, why: "The Prophet ﷺ did not forbid him." }
      ]
    },
    {
      slug: "fathers-debt",
      title: "Blessing in the dates",
      line: "Jabir's father left debts, and the dates were blessed.",
      facts: ["The lenders thought his dates would not cover the debt.", "The Prophet ﷺ sat on the dates and made dua.", "All was paid, and thirteen loads of dates were left over."],
      source: hadith("bukhari", "2709", "Jabir ibn Abdullah", "Sahih", "My father died in debt. The Prophet ﷺ came with Abu Bakr and Umar, sat on the dates and asked Allah to bless them. I paid every lender in full and thirteen wasqs of dates were left over.", "thirteen extra Wasqs of dates remained"),
      difficulty: 3,
      questions: [
        { q: "What did Jabir's father leave behind?", a: "Debts", wrong: ["A palace", "Gold mines", "A big army"], why: "My father died and was in debt." },
        { q: "What did the Prophet ﷺ do with the dates?", a: "Sat on them and made dua", wrong: ["Sold them", "Threw them away", "Gave them to Rome"], why: "He sat on the dates and asked Allah to bless them." },
        { q: "How many loads were left after paying everyone?", a: "Thirteen", wrong: ["None", "Two", "One hundred"], why: "Thirteen wasqs of dates remained." }
      ]
    },
    {
      slug: "his-sisters",
      title: "Caring for his sisters",
      line: "Jabir married to care for his young sisters.",
      facts: ["His father left seven or nine daughters.", "Jabir married a woman who had been married before.", "She could look after his sisters, and the Prophet ﷺ blessed him."],
      source: hadith("bukhari", "5367", "Jabir ibn Abdullah", "Sahih", "My father died and left seven or nine girls, so I married a woman who had been married before, so that she could look after them. The Prophet ﷺ said: may Allah bless you.", "so that she may look after them"),
      difficulty: 3,
      questions: [
        { q: "Why did Jabir marry an older woman?", a: "To look after his sisters", wrong: ["For her money", "To travel far", "To leave Madinah"], why: "So that she could look after them." },
        { q: "How many sisters did Jabir have?", a: "Seven or nine", wrong: ["One", "Two", "Twenty"], why: "His father left seven or nine girls." },
        { q: "The Prophet ﷺ made dua for Jabir.", tf: true, why: "He said: may Allah bless you." }
      ]
    },
    {
      slug: "trench-feast",
      title: "The feast at the Trench",
      line: "Jabir's small meal fed the whole army at the Trench.",
      facts: ["Jabir saw the Prophet ﷺ very hungry while digging.", "He had one goat and some barley at home.", "About a thousand ate, and the pot was still full."],
      source: hadith("bukhari", "4102", "Jabir ibn Abdullah", "Sahih", "At the Trench I saw the Prophet ﷺ very hungry, so we cooked a small goat and some barley. He called: O people of the Trench, Jabir has made food. About a thousand ate and the pot was still full.", "Jabir has prepared a meal so let us go"),
      difficulty: 3,
      questions: [
        { q: "Why did Jabir prepare food?", a: "He saw the Prophet ﷺ hungry", wrong: ["It was Eid", "A guest from Rome came", "He sold his camel"], why: "I saw the Prophet ﷺ in severe hunger." },
        { q: "About how many people ate from it?", a: "About a thousand", wrong: ["Two", "Ten", "Fifty"], why: "They were a thousand, and all of them ate." },
        { q: "The food ran out before everyone ate.", tf: false, why: "The pot was still bubbling as if nothing was taken." }
      ]
    },
    {
      slug: "the-camel",
      title: "Jabir's tired camel",
      line: "The Prophet ﷺ bought Jabir's camel, then gave it back.",
      facts: ["Jabir's camel was slow and tired.", "After the Prophet's ﷺ dua it ran faster than ever.", "He paid its price, then gave the camel back as a gift."],
      source: hadith("bukhari", "2718", "Jabir ibn Abdullah", "Sahih", "My camel was tired; the Prophet ﷺ struck it and prayed for it and it became fast. He bought it from me, paid me in Madinah, then said: take your camel as a gift.", "Take your camel as a gift for you"),
      difficulty: 3,
      questions: [
        { q: "What happened to the camel after the dua?", a: "It became very fast", wrong: ["It ran away", "It fell asleep", "It got lost"], why: "It became fast as never before." },
        { q: "What did the Prophet ﷺ do after paying?", a: "Gave the camel back as a gift", wrong: ["Sold it again", "Kept it", "Asked for more"], why: "Take your camel as a gift for you." },
        { q: "The Prophet ﷺ paid for the camel.", tf: true, why: "He gave Jabir its price." }
      ]
    },
    {
      slug: "the-visit",
      title: "A visit when he was sick",
      line: "The Prophet ﷺ visited Jabir when he was very sick.",
      facts: ["Jabir was so sick he had fainted.", "The Prophet ﷺ made wudu and sprinkled the water on him.", "Jabir asked about inheritance, and the verses of shares came."],
      source: hadith("bukhari", "194", "Jabir ibn Abdullah", "Sahih", "The Prophet ﷺ visited me when I was sick and unconscious. He made wudu and sprinkled the water on me and I woke up. I asked about my inheritance, and the verses of inheritance were revealed.", "He performed ablution and sprinkled the remaining water on me"),
      difficulty: 4,
      questions: [
        { q: "What did the Prophet ﷺ sprinkle on Jabir?", a: "His wudu water", wrong: ["Perfume", "Milk", "Sand"], why: "He made wudu and sprinkled the water on him." },
        { q: "What did Jabir ask about?", a: "His inheritance", wrong: ["The weather", "A battle", "A camel race"], why: "To whom will my inheritance go?" },
        { q: "Visiting the sick is part of the sunnah.", tf: true, why: "The Prophet ﷺ himself visited Jabir." }
      ]
    }
  ]
};

const ABU_TALHAH: DeepUnit = {
  key: "abu-talhah",
  topicId: "sahabah",
  branchId: "sahabi-abu-talhah",
  branch: { title: "Abu Talhah al-Ansari", description: "The brave archer of Uhud who gave his best garden for Allah." },
  name: "Abu Talhah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "anas-serves",
      title: "A servant for the Prophet ﷺ",
      line: "Abu Talhah brought young Anas to serve the Prophet ﷺ.",
      facts: ["The Prophet ﷺ had no servant when he came to Madinah.", "Abu Talhah was Anas's stepfather.", "Anas served him at home and on journeys."],
      source: hadith("bukhari", "2768", "Anas", "Sahih", "When the Prophet ﷺ came to Madinah he had no servant. Abu Talhah took me to him and said: Anas is a wise boy, let him serve you. So I served him at home and on journeys.", "Anas is a wise boy, so let him serve you"),
      difficulty: 2,
      questions: [
        { q: "Who brought Anas to serve the Prophet ﷺ?", a: "Abu Talhah", wrong: ["Abu Jahl", "Abu Musa", "Abu Sufyan"], why: "Abu Talhah took Anas to him." },
        { q: "How was Abu Talhah related to Anas?", a: "His stepfather", wrong: ["His teacher", "His grandson", "His neighbor only"], why: "Abu Talhah was Anas's stepfather." },
        { q: "Anas served the Prophet ﷺ only at home.", tf: false, why: "He served him at home and on journeys." }
      ]
    },
    {
      slug: "shield-at-uhud",
      title: "A shield at Uhud",
      line: "At Uhud, Abu Talhah stood as a shield for the Prophet ﷺ.",
      facts: ["Many people ran, but Abu Talhah stayed in front.", "He was a strong archer and broke two or three bows.", "He said: let my neck be hit instead of yours."],
      source: hadith("bukhari", "3811", "Anas ibn Malik", "Sahih", "At Uhud, when people ran, Abu Talhah shielded the Prophet ﷺ. He was a strong archer and broke two or three bows, and said: do not raise your head, let my neck and chest be hit instead of yours.", "Let my neck and chest be wounded instead of yours"),
      difficulty: 3,
      questions: [
        { q: "What did Abu Talhah do at Uhud?", a: "Shielded the Prophet ﷺ", wrong: ["Ran away", "Stayed home", "Joined Quraysh"], why: "He was shielding the Prophet ﷺ with his shield." },
        { q: "What was Abu Talhah known for in battle?", a: "Archery", wrong: ["Cooking", "Poetry", "Trading"], why: "He was a strong, experienced archer." },
        { q: "What did he ask the Prophet ﷺ not to do?", a: "Raise his head", wrong: ["Speak", "Eat", "Pray"], why: "Do not raise your head, lest an arrow hit you." }
      ]
    },
    {
      slug: "bayruha",
      title: "The garden of Bayruha",
      line: "Abu Talhah gave his most loved garden for Allah.",
      facts: ["Bayruha was his favorite garden, facing the masjid.", "When 3:92 came, he gave it in charity.", "The Prophet ﷺ told him to give it to his relatives."],
      quote: quranQuote(3, 92),
      source: hadith("bukhari", "1461", "Anas ibn Malik", "Sahih", "Abu Talhah's most loved property was Bayruha garden, facing the masjid. When 'you will not attain righteousness until you spend from what you love' came down, he gave it for Allah, and the Prophet ﷺ told him to give it to his relatives.", "So I want to give it in charity"),
      difficulty: 3,
      questions: [
        { q: "Which ayah made Abu Talhah give his garden?", a: "Spend from what you love", wrong: ["The ayah of the veil", "The ayah of fasting", "The ayah of Hajj"], why: "Righteousness comes by spending from what you love, Quran 3:92." },
        { q: "Whom did the Prophet ﷺ tell him to give it to?", a: "His relatives", wrong: ["The army", "Rome", "Nobody"], why: "He gave it to his relatives and cousins." },
        { q: "Bayruha was the garden Abu Talhah loved least.", tf: false, why: "It was the most loved of all his property." }
      ]
    },
    {
      slug: "the-guest",
      title: "The guest and the lamp",
      line: "Abu Talhah fed a guest and his family slept hungry.",
      facts: ["A hungry man came, and the Prophet's ﷺ homes had only water.", "Abu Talhah put out the lamp so the guest ate alone.", "Allah was pleased with what they did."],
      source: hadith("muslim", "2054c", "Abu Hurairah", "Sahih", "A hungry man came and the Prophet's ﷺ homes had only water. Abu Talhah took him home, put out the lamp and let the guest eat while his family went without. Allah was pleased, and the verse about preferring others came down.", "A person from the Ansar who was called Abu Talha stood up"),
      difficulty: 3,
      questions: [
        { q: "Why did they put out the lamp?", a: "So the guest would eat alone", wrong: ["To sleep early", "To save oil", "To hide from enemies"], why: "So he thought they were eating too." },
        { q: "What did the Prophet's ﷺ homes have that night?", a: "Only water", wrong: ["Meat", "Bread", "Honey"], why: "There is nothing with me but water." },
        { q: "Allah was pleased with Abu Talhah and his wife.", tf: true, why: "Allah was well pleased with what you both did." }
      ]
    },
    {
      slug: "the-horse",
      title: "The fast horse",
      line: "The Prophet ﷺ rode Abu Talhah's horse in a scare.",
      facts: ["Madinah was frightened one night.", "The Prophet ﷺ borrowed Abu Talhah's horse, Al-Mandub.", "He found nothing to fear and said the horse was fast."],
      source: hadith("bukhari", "2627", "Anas", "Sahih", "Madinah was frightened, so the Prophet ﷺ borrowed Abu Talhah's horse Al-Mandub and rode it. He came back and said: we saw nothing, and we found the horse fast like the sea.", "the horse was very fast"),
      difficulty: 2,
      questions: [
        { q: "Whose horse did the Prophet ﷺ borrow?", a: "Abu Talhah's", wrong: ["Abu Jahl's", "Caesar's", "A stranger's"], why: "He borrowed a horse from Abu Talhah." },
        { q: "What did the Prophet ﷺ find when he rode out?", a: "Nothing to fear", wrong: ["A big army", "A lion", "A fire"], why: "We have not seen anything to be afraid of." },
        { q: "What was the horse's name?", a: "Al-Mandub", wrong: ["Al-Buraq", "Al-Qaswa", "Duldul"], why: "A horse from Abu Talha called Al-Mandub." }
      ]
    },
    {
      slug: "patient-night",
      title: "A patient night",
      line: "Abu Talhah's son died, and his wife broke it gently.",
      facts: ["His son died while he was away.", "His wife Umm Sulaym told him only in the morning.", "The Prophet ﷺ prayed for blessing on their night."],
      source: hadith("bukhari", "1301", "Anas ibn Malik", "Sahih", "A son of Abu Talhah died while he was away. His wife prepared him and told Abu Talhah only in the morning. The Prophet ﷺ said: may Allah bless you in your night. They later had nine sons who all knew the Quran.", "May Allah bless you concerning your night"),
      difficulty: 4,
      questions: [
        { q: "Who was Abu Talhah's wife?", a: "Umm Sulaym", wrong: ["Umm Salamah", "Hafsah", "Asma"], why: "Umm Sulaym was Abu Talhah's wife and Anas's mother." },
        { q: "What did the Prophet ﷺ pray for them?", a: "Blessing in their night", wrong: ["Wealth", "A long journey", "A big house"], why: "May Allah bless you concerning your night." },
        { q: "Their later sons all became reciters of the Quran.", tf: true, why: "They had nine sons, all reciters of the Quran." }
      ]
    }
  ]
};

const HUDHAYFAH: DeepUnit = {
  key: "hudhayfah",
  topicId: "sahabah",
  branchId: "sahabi-hudhayfah-ibn-al-yaman",
  branch: { title: "Hudhayfah ibn al-Yaman", description: "The companion who asked about the trials to come, and kept his word." },
  name: "Hudhayfah ibn al-Yaman",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "his-name",
      title: "The keeper of the secret",
      line: "Hudhayfah ibn al-Yaman al-Absi was the keeper of the secret.",
      facts: ["He was one of the noble Companions", "His kunya was Abu Abdullah", "He was an ally of the Ansar"],
      source: siyar(2, 361, "Hudhayfah ibn al-Yaman", "Hudhayfah ibn al-Yaman ibn Jabir al-Absi: one of the noble Companions of Muhammad ﷺ, and he is the keeper of the secret. Al-Yaman's name was Husl, or Husayl, ibn Jabir al-Absi al-Yamani. Hudhayfah's kunya was Abu Abdullah; he was an ally of the Ansar and one of the leading Muhajirun. Abu Wa'il, Zirr ibn Hubaysh, Zayd ibn Wahb, Rib'i ibn Hirash, Abu Idris al-Khawlani and many others narrated from him. In the two Sahihs he has twelve hadith together, eight in al-Bukhari alone and seventeen in Muslim alone.", "من نجباء أصحاب محمد"),
      difficulty: 2,
      questions: [
        { q: "What title does adh-Dhahabi give Hudhayfah?", a: "The keeper of the secret", wrong: ["The sword of Allah", "The scribe of the revelation", "The trustworthy one of this Ummah"], source: siyar(2, 361, "Hudhayfah ibn al-Yaman", "Hudhayfah ibn al-Yaman ibn Jabir al-Absi: one of the noble Companions of Muhammad ﷺ, and he is the keeper of the secret. Al-Yaman's name was Husl, or Husayl, ibn Jabir al-Absi al-Yamani. Hudhayfah's kunya was Abu Abdullah; he was an ally of the Ansar and one of the leading Muhajirun. Abu Wa'il, Zirr ibn Hubaysh, Zayd ibn Wahb, Rib'i ibn Hirash, Abu Idris al-Khawlani and many others narrated from him. In the two Sahihs he has twelve hadith together, eight in al-Bukhari alone and seventeen in Muslim alone.", "وهو صاحب السر"), why: "Adh-Dhahabi: he is the keeper of the secret." },
        { q: "What was Hudhayfah's kunya?", a: "Abu Abdullah", wrong: ["Abu Hafs", "Abu Turab", "Abu Hurairah"], source: siyar(2, 361, "Hudhayfah ibn al-Yaman", "Hudhayfah ibn al-Yaman ibn Jabir al-Absi: one of the noble Companions of Muhammad ﷺ, and he is the keeper of the secret. Al-Yaman's name was Husl, or Husayl, ibn Jabir al-Absi al-Yamani. Hudhayfah's kunya was Abu Abdullah; he was an ally of the Ansar and one of the leading Muhajirun. Abu Wa'il, Zirr ibn Hubaysh, Zayd ibn Wahb, Rib'i ibn Hirash, Abu Idris al-Khawlani and many others narrated from him. In the two Sahihs he has twelve hadith together, eight in al-Bukhari alone and seventeen in Muslim alone.", "أبو عبد الله، حليف الأنصار، من أعيان المهاجرين"), why: "Abu Abdullah, an ally of the Ansar." },
        { q: "What was al-Yaman's real name?", a: "Husl ibn Jabir", wrong: ["Khalid ibn Zayd", "Sa'd ibn Malik", "Uwaymir ibn Zayd"], source: siyar(2, 361, "Hudhayfah ibn al-Yaman", "Hudhayfah ibn al-Yaman ibn Jabir al-Absi: one of the noble Companions of Muhammad ﷺ, and he is the keeper of the secret. Al-Yaman's name was Husl, or Husayl, ibn Jabir al-Absi al-Yamani. Hudhayfah's kunya was Abu Abdullah; he was an ally of the Ansar and one of the leading Muhajirun. Abu Wa'il, Zirr ibn Hubaysh, Zayd ibn Wahb, Rib'i ibn Hirash, Abu Idris al-Khawlani and many others narrated from him. In the two Sahihs he has twelve hadith together, eight in al-Bukhari alone and seventeen in Muslim alone.", "واسم اليمان: حسل - ويقال: حسيل - ابن جابر العبسي"), why: "Al-Yaman's name was Husl, or Husayl, ibn Jabir al-Absi." },
        { q: "Adh-Dhahabi counts Hudhayfah among the leading Muhajirun.", tf: true, source: siyar(2, 361, "Hudhayfah ibn al-Yaman", "Hudhayfah ibn al-Yaman ibn Jabir al-Absi: one of the noble Companions of Muhammad ﷺ, and he is the keeper of the secret. Al-Yaman's name was Husl, or Husayl, ibn Jabir al-Absi al-Yamani. Hudhayfah's kunya was Abu Abdullah; he was an ally of the Ansar and one of the leading Muhajirun. Abu Wa'il, Zirr ibn Hubaysh, Zayd ibn Wahb, Rib'i ibn Hirash, Abu Idris al-Khawlani and many others narrated from him. In the two Sahihs he has twelve hadith together, eight in al-Bukhari alone and seventeen in Muslim alone.", "أبو عبد الله، حليف الأنصار، من أعيان المهاجرين"), why: "An ally of the Ansar, one of the leading Muhajirun." }
      ]
    },
    {
      slug: "why-al-yaman",
      title: "Why his father was called al-Yaman",
      line: "His father fled to Madinah and allied with the Ansar.",
      facts: ["His father had shed blood among his people", "He allied with Banu Abd al-Ashhal", "The Ansar were called the Yamaniyyah"],
      source: siyar(2, 362, "Hudhayfah ibn al-Yaman", "His father Husl had shed blood among his people, so he fled to Madinah and became an ally of Banu Abd al-Ashhal. His people called him al-Yaman because he allied himself with the Yamaniyyah, the Ansar. He and his son Hudhayfah were at Uhud, and the father was martyred that day, killed by mistake by some Companions who did not know him, since fighters hid inside armour and covered their faces. When they rushed at al-Yaman, Hudhayfah kept shouting: my father, my father! He was killed by mistake, and Hudhayfah gave his blood money to them as charity. Al-Waqidi: the Messenger of Allah ﷺ made Hudhayfah and Ammar brothers; Ibn Ishaq said the same.", "فسماه قومه اليمان؛ لحلفه لليمانية، وهم الأنصار"),
      difficulty: 3,
      questions: [
        { q: "Why did Hudhayfah's father flee to Madinah?", a: "He had shed blood among his people", wrong: ["He was looking for trade", "He was sent by Quraysh", "A famine hit his land"], source: siyar(2, 362, "Hudhayfah ibn al-Yaman", "His father Husl had shed blood among his people, so he fled to Madinah and became an ally of Banu Abd al-Ashhal. His people called him al-Yaman because he allied himself with the Yamaniyyah, the Ansar. He and his son Hudhayfah were at Uhud, and the father was martyred that day, killed by mistake by some Companions who did not know him, since fighters hid inside armour and covered their faces. When they rushed at al-Yaman, Hudhayfah kept shouting: my father, my father! He was killed by mistake, and Hudhayfah gave his blood money to them as charity. Al-Waqidi: the Messenger of Allah ﷺ made Hudhayfah and Ammar brothers; Ibn Ishaq said the same.", "وكان والده حسل قد أصاب دما في قومه، فهرب إلى المدينة"), why: "His father Husl had shed blood among his people, so he fled to Madinah." },
        { q: "Which clan of Madinah did Hudhayfah's father ally with?", a: "Banu Abd al-Ashhal", wrong: ["Banu an-Najjar", "Banu Salimah", "Banu Qaynuqa"], source: siyar(2, 362, "Hudhayfah ibn al-Yaman", "His father Husl had shed blood among his people, so he fled to Madinah and became an ally of Banu Abd al-Ashhal. His people called him al-Yaman because he allied himself with the Yamaniyyah, the Ansar. He and his son Hudhayfah were at Uhud, and the father was martyred that day, killed by mistake by some Companions who did not know him, since fighters hid inside armour and covered their faces. When they rushed at al-Yaman, Hudhayfah kept shouting: my father, my father! He was killed by mistake, and Hudhayfah gave his blood money to them as charity. Al-Waqidi: the Messenger of Allah ﷺ made Hudhayfah and Ammar brothers; Ibn Ishaq said the same.", "فهرب إلى المدينة، وحالف بني عبد الأشهل"), why: "He fled to Madinah and allied with Banu Abd al-Ashhal." },
        { q: "Why did his people call him al-Yaman?", a: "He allied with the Yamaniyyah, the Ansar", wrong: ["He was born in Yemen", "He traded with Yemen", "He was a king of Yemen"], why: "They called him al-Yaman because he allied with the Yamaniyyah, the Ansar." }
      ]
    },
    {
      slug: "brother-of-ammar",
      title: "Brother of Ammar",
      line: "The Prophet ﷺ made Hudhayfah and Ammar brothers.",
      facts: ["Al-Waqidi reports the brotherhood", "Ibn Ishaq says the same", "His brother Safwan was also at Uhud"],
      source: siyar(2, 362, "Hudhayfah ibn al-Yaman", "His father Husl had shed blood among his people, so he fled to Madinah and became an ally of Banu Abd al-Ashhal. His people called him al-Yaman because he allied himself with the Yamaniyyah, the Ansar. He and his son Hudhayfah were at Uhud, and the father was martyred that day, killed by mistake by some Companions who did not know him, since fighters hid inside armour and covered their faces. When they rushed at al-Yaman, Hudhayfah kept shouting: my father, my father! He was killed by mistake, and Hudhayfah gave his blood money to them as charity. Al-Waqidi: the Messenger of Allah ﷺ made Hudhayfah and Ammar brothers; Ibn Ishaq said the same.", "آخى رسول الله -صلى الله عليه وسلم- بين حذيفة وعمار"),
      difficulty: 3,
      questions: [
        { q: "Whom did the Prophet ﷺ make Hudhayfah's brother?", a: "Ammar ibn Yasir", wrong: ["Salman al-Farisi", "Abu Ayyub", "Mus'ab ibn Umayr"], why: "The Messenger of Allah ﷺ made Hudhayfah and Ammar brothers." },
        { q: "Which other scholar agreed with al-Waqidi on this brotherhood?", a: "Ibn Ishaq", wrong: ["Ibn Sirin", "Ikrimah", "Al-Asma'i"], source: siyar(2, 362, "Hudhayfah ibn al-Yaman", "His father Husl had shed blood among his people, so he fled to Madinah and became an ally of Banu Abd al-Ashhal. His people called him al-Yaman because he allied himself with the Yamaniyyah, the Ansar. He and his son Hudhayfah were at Uhud, and the father was martyred that day, killed by mistake by some Companions who did not know him, since fighters hid inside armour and covered their faces. When they rushed at al-Yaman, Hudhayfah kept shouting: my father, my father! He was killed by mistake, and Hudhayfah gave his blood money to them as charity. Al-Waqidi: the Messenger of Allah ﷺ made Hudhayfah and Ammar brothers; Ibn Ishaq said the same.", "وكذا قال ابن إسحاق"), why: "Ibn Ishaq said the same." },
        { q: "Which brother of Hudhayfah was at Uhud?", a: "Safwan ibn al-Yaman", wrong: ["Sa'd ibn al-Yaman", "Zayd ibn al-Yaman", "Amr ibn al-Yaman"], source: siyar(2, 369, "Hudhayfah ibn al-Yaman", "Silah ibn Zufar, from Hudhayfah: buy me a shroud. They brought a fine robe costing three hundred, and he said: no, buy me two white garments. Ibn Sa'd: Hudhayfah died in al-Mada'in after Uthman, and he left children. His brother Safwan ibn al-Yaman was at Uhud too.", "وقد شهد أخوه صفوان بن اليمان أحدا"), why: "His brother Safwan ibn al-Yaman was at Uhud too." }
      ]
    },
    {
      slug: "abu-jahl-on-the-road",
      title: "Abu Jahl on the road",
      line: "Abu Jahl stopped Hudhayfah and his father on the road.",
      facts: ["Abu Jahl asked: where are you going?", "He said: you have come to help Muhammad", "They told the Messenger of Allah ﷺ"],
      source: siyar(2, 363, "Hudhayfah ibn al-Yaman", "Abu Jahl met Hudhayfah and his father and said: where are you going? They said: we have something to do. He said: you have only come to help Muhammad. So they took a promise from them, and they came to the Messenger of Allah ﷺ and told him. Ali was asked about Hudhayfah and said: he knew the hypocrites, and he asked about the hardest matters; if you ask him, you will find him knowing them. A man asked Hudhayfah: what is hypocrisy? He said: that you speak of Islam and do not act on it. Ibn Sirin: Umar wrote in Hudhayfah's letter of appointment over al-Mada'in: listen to him, obey him, and give him what he asks of you. He left Umar on a saddled donkey with his food beneath him, and when he arrived the local chiefs met him with a loaf of bread and a bone of meat in his hand.", "قال: ما جئتم إلا لتمدوا محمدا"),
      difficulty: 3,
      questions: [
        { q: "Who met Hudhayfah and his father on the road?", a: "Abu Jahl", wrong: ["Abu Lahab", "Umayyah ibn Khalaf", "Utbah ibn Rabi'ah"], source: siyar(2, 363, "Hudhayfah ibn al-Yaman", "Abu Jahl met Hudhayfah and his father and said: where are you going? They said: we have something to do. He said: you have only come to help Muhammad. So they took a promise from them, and they came to the Messenger of Allah ﷺ and told him. Ali was asked about Hudhayfah and said: he knew the hypocrites, and he asked about the hardest matters; if you ask him, you will find him knowing them. A man asked Hudhayfah: what is hypocrisy? He said: that you speak of Islam and do not act on it. Ibn Sirin: Umar wrote in Hudhayfah's letter of appointment over al-Mada'in: listen to him, obey him, and give him what he asks of you. He left Umar on a saddled donkey with his food beneath him, and when he arrived the local chiefs met him with a loaf of bread and a bone of meat in his hand.", "وأبوه، فلقيهم أبو جهل، قال: إلى أين؟"), why: "Abu Jahl met them and said: where to?" },
        { q: "What did Abu Jahl accuse them of?", a: "Coming to help Muhammad", wrong: ["Stealing camels", "Spying on Makkah", "Running from debts"], why: "He said: you have only come to help Muhammad." },
        { q: "After the promise, whom did they go to and tell?", a: "The Messenger of Allah ﷺ", wrong: ["Abu Sufyan", "Their tribe in Yemen", "No one at all"], source: siyar(2, 363, "Hudhayfah ibn al-Yaman", "Abu Jahl met Hudhayfah and his father and said: where are you going? They said: we have something to do. He said: you have only come to help Muhammad. So they took a promise from them, and they came to the Messenger of Allah ﷺ and told him. Ali was asked about Hudhayfah and said: he knew the hypocrites, and he asked about the hardest matters; if you ask him, you will find him knowing them. A man asked Hudhayfah: what is hypocrisy? He said: that you speak of Islam and do not act on it. Ibn Sirin: Umar wrote in Hudhayfah's letter of appointment over al-Mada'in: listen to him, obey him, and give him what he asks of you. He left Umar on a saddled donkey with his food beneath him, and when he arrived the local chiefs met him with a loaf of bread and a bone of meat in his hand.", "فأتيا رسول الله، فأخبراه"), why: "They came to the Messenger of Allah ﷺ and told him." }
      ]
    },
    {
      slug: "kept-his-word",
      title: "Keeping a promise",
      line: "Hudhayfah missed Badr because of a promise.",
      facts: ["Quraysh caught Hudhayfah and his father on the road.", "They let them go after a promise not to fight.", "The Prophet ﷺ said: we will keep our word to them."],
      source: hadith("muslim", "1787", "Hudhayfah ibn al-Yaman", "Sahih", "Quraysh caught me and my father and took a promise that we would not fight with the Prophet ﷺ. He said: go back to Madinah; we will keep our promise to them and ask Allah for help against them.", "we will fulfil the covenant made with them"),
      difficulty: 3,
      questions: [
        { q: "Why did Hudhayfah miss Badr?", a: "He had made a promise", wrong: ["He was sick", "He was asleep", "He was in Yemen"], why: "Quraysh took a promise that they would not fight." },
        { q: "What did the Prophet ﷺ tell them to do?", a: "Keep the promise", wrong: ["Break the promise", "Hide", "Fight anyway"], why: "We will fulfil the covenant made with them." },
        { q: "Muslims keep their promises, even to enemies.", tf: true, why: "The Prophet ﷺ kept the promise made to Quraysh." }
      ]
    },
    {
      slug: "my-father",
      title: "My father! My father!",
      line: "At Uhud, Hudhayfah gave his father's blood money as charity.",
      facts: ["Fighters hid in armour and covered their faces", "Hudhayfah shouted: my father, my father!", "He gave the blood money to them as charity"],
      source: siyar(2, 362, "Hudhayfah ibn al-Yaman", "His father Husl had shed blood among his people, so he fled to Madinah and became an ally of Banu Abd al-Ashhal. His people called him al-Yaman because he allied himself with the Yamaniyyah, the Ansar. He and his son Hudhayfah were at Uhud, and the father was martyred that day, killed by mistake by some Companions who did not know him, since fighters hid inside armour and covered their faces. When they rushed at al-Yaman, Hudhayfah kept shouting: my father, my father! He was killed by mistake, and Hudhayfah gave his blood money to them as charity. Al-Waqidi: the Messenger of Allah ﷺ made Hudhayfah and Ammar brothers; Ibn Ishaq said the same.", "فتصدق حذيفة عليهم بديته"),
      difficulty: 3,
      questions: [
        { q: "Why did the Muslims not know al-Yaman at Uhud?", a: "Fighters hid in armour and covered faces", wrong: ["It was too dark", "He came from behind", "He wore Quraysh's colors"], source: siyar(2, 362, "Hudhayfah ibn al-Yaman", "His father Husl had shed blood among his people, so he fled to Madinah and became an ally of Banu Abd al-Ashhal. His people called him al-Yaman because he allied himself with the Yamaniyyah, the Ansar. He and his son Hudhayfah were at Uhud, and the father was martyred that day, killed by mistake by some Companions who did not know him, since fighters hid inside armour and covered their faces. When they rushed at al-Yaman, Hudhayfah kept shouting: my father, my father! He was killed by mistake, and Hudhayfah gave his blood money to them as charity. Al-Waqidi: the Messenger of Allah ﷺ made Hudhayfah and Ammar brothers; Ibn Ishaq said the same.", "لأن الجيش يختفون في لأمة الحرب، ويسترون وجوههم"), why: "The army hid inside their armour and covered their faces." },
        { q: "What did Hudhayfah keep shouting at Uhud?", a: "My father! My father!", wrong: ["Allahu akbar!", "Run, O people!", "Help me, O Ansar!"], source: siyar(2, 362, "Hudhayfah ibn al-Yaman", "His father Husl had shed blood among his people, so he fled to Madinah and became an ally of Banu Abd al-Ashhal. His people called him al-Yaman because he allied himself with the Yamaniyyah, the Ansar. He and his son Hudhayfah were at Uhud, and the father was martyred that day, killed by mistake by some Companions who did not know him, since fighters hid inside armour and covered their faces. When they rushed at al-Yaman, Hudhayfah kept shouting: my father, my father! He was killed by mistake, and Hudhayfah gave his blood money to them as charity. Al-Waqidi: the Messenger of Allah ﷺ made Hudhayfah and Ammar brothers; Ibn Ishaq said the same.", "بقي حذيفة يصيح: أبي! أبي! يا قوم!"), why: "Hudhayfah kept shouting: my father! my father! O people!" },
        { q: "What did Hudhayfah do with his father's blood money?", a: "He gave it to them as charity", wrong: ["He kept it for his family", "He spent it on horses", "He refused to talk about it"], why: "Hudhayfah gave his blood money to them as charity." },
        { q: "Hudhayfah and his father were both at Uhud.", tf: true, source: siyar(2, 362, "Hudhayfah ibn al-Yaman", "His father Husl had shed blood among his people, so he fled to Madinah and became an ally of Banu Abd al-Ashhal. His people called him al-Yaman because he allied himself with the Yamaniyyah, the Ansar. He and his son Hudhayfah were at Uhud, and the father was martyred that day, killed by mistake by some Companions who did not know him, since fighters hid inside armour and covered their faces. When they rushed at al-Yaman, Hudhayfah kept shouting: my father, my father! He was killed by mistake, and Hudhayfah gave his blood money to them as charity. Al-Waqidi: the Messenger of Allah ﷺ made Hudhayfah and Ammar brothers; Ibn Ishaq said the same.", "شهد هو وابنه حذيفة أحدا، فاستشهد يومئذ"), why: "He and his son Hudhayfah were at Uhud, and the father was martyred." }
      ]
    },
    {
      slug: "his-father",
      title: "Forgiving at Uhud",
      line: "Hudhayfah forgave those who killed his father by mistake.",
      facts: ["In the confusion at Uhud, Muslims fought each other.", "Hudhayfah's father was killed by mistake.", "Hudhayfah said: may Allah forgive you."],
      source: hadith("bukhari", "4065", "Aishah", "Sahih", "At Uhud, in the confusion, Muslims struck Hudhayfah's father al-Yaman by mistake. Hudhayfah said: may Allah forgive you, and he kept asking forgiveness for them until he died.", "May Allah forgive you"),
      difficulty: 4,
      questions: [
        { q: "What did Hudhayfah say about his father's killers?", a: "May Allah forgive you", wrong: ["I will take revenge", "Leave Madinah", "Nothing at all"], why: "Hudhayfah said: may Allah forgive you." },
        { q: "Was Hudhayfah's father killed on purpose?", a: "No, by mistake", wrong: ["Yes, by Quraysh", "Yes, by Rome", "He was not killed"], why: "In the confusion, they did not know him." },
        { q: "Hudhayfah kept praying for them his whole life.", tf: true, why: "He kept asking forgiveness for them until he died." }
      ]
    },
    {
      slug: "his-mother",
      title: "His mother's question",
      line: "His mother asked when he last saw the Prophet ﷺ.",
      facts: ["His mother scolded him for staying away", "He prayed Maghrib and Isha with him ﷺ", "He ﷺ said: may Allah forgive you and your mother"],
      source: hadith("tirmidhi", "3781", "Hudhayfah", "Sahih (Al-Albani)", "My mother asked when I had last been with the Prophet ﷺ, and scolded me. I said: let me go and pray Maghrib with him, and ask him to seek forgiveness for you and me. He ﷺ heard my voice and said: is this Hudhayfah? What do you need, may Allah forgive you and your mother.", "and ask him to seek forgiveness for you and I"),
      difficulty: 3,
      questions: [
        { q: "Why did Hudhayfah's mother scold him?", a: "He had not seen the Prophet ﷺ for a while", wrong: ["He came home late", "He lost his money", "He missed a meal"], why: "He told her he had not seen the Prophet ﷺ since some time, so she rebuked him." },
        { q: "Which prayer did Hudhayfah go to pray with him ﷺ?", a: "Maghrib", wrong: ["Fajr", "Dhuhr", "Asr"], why: "Let me go to the Prophet ﷺ so I may pray Maghrib with him." },
        { q: "What did he ﷺ pray for, for Hudhayfah?", a: "Forgiveness for him and his mother", wrong: ["Wealth for him", "A long life", "Victory in battle"], why: "May Allah forgive you and your mother." },
        { q: "Hudhayfah wanted the Prophet ﷺ to ask forgiveness for his mother too.", tf: true, why: "And ask him to seek forgiveness for you and me." }
      ]
    },
    {
      slug: "fifteen-hundred",
      title: "Write down the Muslims",
      line: "He ﷺ had the Muslims counted: one thousand five hundred.",
      facts: ["He ﷺ said: write down who says he is Muslim", "They counted one thousand five hundred", "They wondered if they should still fear"],
      source: hadith("bukhari", "3060", "Hudhayfah", "Sahih", "The Prophet ﷺ said: list for me those who have said they are Muslims. We listed one thousand five hundred men, and we wondered: should we fear when we are one thousand five hundred?", "So, we listed one thousand and five hundred men"),
      difficulty: 3,
      questions: [
        { q: "Whose names did the Prophet ﷺ ask to be written?", a: "All who said they were Muslim", wrong: ["Only the rich", "Only the Ansar", "Only the scholars"], source: siyar(2, 367, "Hudhayfah ibn al-Yaman", "Abu Wa'il, from Hudhayfah: the Messenger of Allah ﷺ said: write down for me everyone who has said they are Muslim. So we wrote down one thousand five hundred for him.", "اكتبوا لي من تلفظ بالإسلام من الناس"), why: "Write down for me everyone who has said they are Muslim." },
        { q: "How many did they write down?", a: "1,500", wrong: ["300", "700", "10,000"], source: siyar(2, 367, "Hudhayfah ibn al-Yaman", "Abu Wa'il, from Hudhayfah: the Messenger of Allah ﷺ said: write down for me everyone who has said they are Muslim. So we wrote down one thousand five hundred for him.", "فكتبنا له: ألفا وخمس مائة"), why: "We wrote down one thousand five hundred for him." },
        { q: "What did they wonder after the count?", a: "Should we fear when we are 1,500?", wrong: ["Who will lead us?", "Where shall we live?", "When is Ramadan?"], why: "Should we be afraid, though we are one thousand five hundred?" }
      ]
    },
    {
      slug: "the-izar",
      title: "Where the izar goes",
      line: "The Prophet ﷺ held Hudhayfah's calf to show where the izar goes.",
      facts: ["He ﷺ took hold of the muscle of his calf", "He said: the izar goes here, or lower", "It has no right below the ankles"],
      source: siyar(2, 365, "Hudhayfah ibn al-Yaman", "The Prophet ﷺ took hold of the muscle of my calf and said: the izar goes here; if you refuse, then lower; if you refuse, then the izar has no right below the ankles. Hudhayfah said: by Allah, I am the most knowing of people about every trial that will be between me and the Hour. People used to ask the Messenger of Allah ﷺ about good, and I used to ask him about evil, for fear it would reach me. The Messenger of Allah ﷺ stood among us and told us what would be until the Hour; whoever kept it kept it, and whoever forgot it forgot it.", "الائتزار ها هنا، فإن أبيت فأسفل"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ hold to show Hudhayfah?", a: "The muscle of his calf", wrong: ["His hand", "His shoulder", "His turban"], source: hadith("tirmidhi", "1783", "Hudhayfah", "Sahih (Al-Albani)", "The Messenger of Allah ﷺ took hold of the calf of my shin and said: this is the place of the izar; if you must, lower; the izar has no right on the ankles.", "This is the place of the Izar"), why: "He took hold of the calf and said: this is the place of the izar." },
        { q: "Where does the izar have no right to be?", a: "Below the ankles", wrong: ["Below the knees", "Above the calf", "On the shoulders"], source: siyar(2, 365, "Hudhayfah ibn al-Yaman", "The Prophet ﷺ took hold of the muscle of my calf and said: the izar goes here; if you refuse, then lower; if you refuse, then the izar has no right below the ankles. Hudhayfah said: by Allah, I am the most knowing of people about every trial that will be between me and the Hour. People used to ask the Messenger of Allah ﷺ about good, and I used to ask him about evil, for fear it would reach me. The Messenger of Allah ﷺ stood among us and told us what would be until the Hour; whoever kept it kept it, and whoever forgot it forgot it.", "فلا حق للإزار فيما أسفل من الكعبين"), why: "The izar has no right below the ankles." },
        { q: "The izar could be a little lower than the calf.", tf: true, why: "The izar goes here; if you refuse, then lower." }
      ]
    },
    {
      slug: "night-mission",
      title: "The cold night mission",
      line: "On a freezing night, Hudhayfah went to spy on the enemy.",
      facts: ["It was the night of the Confederates, cold and windy.", "No one answered, so the Prophet ﷺ called Hudhayfah by name.", "He saw Abu Sufyan but did not shoot, as he was told."],
      source: hadith("muslim", "1788", "Hudhayfah", "Sahih", "On the night of the Confederates, in wind and cold, the Prophet ﷺ said: get up Hudhayfah and bring me news of the enemy, and do not provoke them. I saw Abu Sufyan and could have shot him, but I remembered his words.", "Get up Hudhaifa, bring me the news of the enemy"),
      difficulty: 4,
      questions: [
        { q: "What was Hudhayfah sent to do?", a: "Bring news of the enemy", wrong: ["Cook food", "Carry water", "Build a wall"], why: "Bring me the news of the enemy." },
        { q: "Why did Hudhayfah not shoot Abu Sufyan?", a: "He was told not to provoke them", wrong: ["He had no arrows", "He fell asleep", "He was afraid"], why: "Do nothing that may provoke them." },
        { q: "The night was warm and calm.", tf: false, why: "It was a night of violent wind and severe cold." }
      ]
    },
    {
      slug: "the-secret",
      title: "The names no one else knew",
      line: "The Prophet ﷺ told Hudhayfah the names of the hypocrites.",
      facts: ["He ﷺ told him the names in secret", "Umar asked: am I one of them?", "He said: no, and I vouch for no one after you"],
      source: siyar(2, 364, "Hudhayfah ibn al-Yaman", "Hudhayfah governed al-Mada'in for Umar, and stayed there until after Uthman was killed; he died forty nights after Uthman. Hudhayfah said: nothing kept me from Badr except that my father and I went out and the disbelievers of Quraysh caught us, and they took a promise from us to go to Madinah and not fight with him. The Prophet ﷺ said: we will keep their promise and ask Allah for help against them. The Prophet ﷺ had told Hudhayfah in secret the names of the hypocrites, and he learned from him the trials to come in the Ummah. Umar pressed him: am I one of the hypocrites? He said: no, and I will not vouch for anyone after you. It was Hudhayfah whom the Messenger of Allah ﷺ sent on the night of the Confederates to bring news of the enemy, and Dinawar was conquered by force at his hands. His virtues are many.", "قد أسر إلى حذيفة أسماء المنافقين"),
      difficulty: 4,
      questions: [
        { q: "What did the Prophet ﷺ tell Hudhayfah in secret?", a: "The names of the hypocrites", wrong: ["The day of the Hour", "Where treasure was buried", "The next caliph's name"], why: "The Prophet ﷺ told Hudhayfah in secret the names of the hypocrites." },
        { q: "Who pressed Hudhayfah: am I one of the hypocrites?", a: "Umar", wrong: ["Uthman", "Abu Musa", "Mu'adh"], source: siyar(2, 364, "Hudhayfah ibn al-Yaman", "Hudhayfah governed al-Mada'in for Umar, and stayed there until after Uthman was killed; he died forty nights after Uthman. Hudhayfah said: nothing kept me from Badr except that my father and I went out and the disbelievers of Quraysh caught us, and they took a promise from us to go to Madinah and not fight with him. The Prophet ﷺ said: we will keep their promise and ask Allah for help against them. The Prophet ﷺ had told Hudhayfah in secret the names of the hypocrites, and he learned from him the trials to come in the Ummah. Umar pressed him: am I one of the hypocrites? He said: no, and I will not vouch for anyone after you. It was Hudhayfah whom the Messenger of Allah ﷺ sent on the night of the Confederates to bring news of the enemy, and Dinawar was conquered by force at his hands. His virtues are many.", "وقد ناشده عمر: أأنا من المنافقين؟"), why: "Umar pressed him: am I one of the hypocrites?" },
        { q: "How did Hudhayfah answer Umar?", a: "No, and I vouch for no one after you", wrong: ["I cannot say", "Ask the Prophet ﷺ", "Yes, sadly"], source: siyar(2, 364, "Hudhayfah ibn al-Yaman", "Hudhayfah governed al-Mada'in for Umar, and stayed there until after Uthman was killed; he died forty nights after Uthman. Hudhayfah said: nothing kept me from Badr except that my father and I went out and the disbelievers of Quraysh caught us, and they took a promise from us to go to Madinah and not fight with him. The Prophet ﷺ said: we will keep their promise and ask Allah for help against them. The Prophet ﷺ had told Hudhayfah in secret the names of the hypocrites, and he learned from him the trials to come in the Ummah. Umar pressed him: am I one of the hypocrites? He said: no, and I will not vouch for anyone after you. It was Hudhayfah whom the Messenger of Allah ﷺ sent on the night of the Confederates to bring news of the enemy, and Dinawar was conquered by force at his hands. His virtues are many.", "فقال: لا، ولا أزكي أحدا بعدك"), why: "He said: no, and I will not vouch for anyone after you." },
        { q: "Hudhayfah also learned from him ﷺ the trials to come in the Ummah.", tf: true, source: siyar(2, 364, "Hudhayfah ibn al-Yaman", "Hudhayfah governed al-Mada'in for Umar, and stayed there until after Uthman was killed; he died forty nights after Uthman. Hudhayfah said: nothing kept me from Badr except that my father and I went out and the disbelievers of Quraysh caught us, and they took a promise from us to go to Madinah and not fight with him. The Prophet ﷺ said: we will keep their promise and ask Allah for help against them. The Prophet ﷺ had told Hudhayfah in secret the names of the hypocrites, and he learned from him the trials to come in the Ummah. Umar pressed him: am I one of the hypocrites? He said: no, and I will not vouch for anyone after you. It was Hudhayfah whom the Messenger of Allah ﷺ sent on the night of the Confederates to bring news of the enemy, and Dinawar was conquered by force at his hands. His virtues are many.", "وضبط عنه الفتن الكائنة في الأمة"), why: "He learned from him the trials that would come in the Ummah." }
      ]
    },
    {
      slug: "what-is-hypocrisy",
      title: "What is hypocrisy?",
      line: "Hypocrisy: you speak of Islam and do not act on it.",
      facts: ["Ali said: he knew the hypocrites", "He asked about the hardest matters", "A man asked him: what is hypocrisy?"],
      source: siyar(2, 363, "Hudhayfah ibn al-Yaman", "Abu Jahl met Hudhayfah and his father and said: where are you going? They said: we have something to do. He said: you have only come to help Muhammad. So they took a promise from them, and they came to the Messenger of Allah ﷺ and told him. Ali was asked about Hudhayfah and said: he knew the hypocrites, and he asked about the hardest matters; if you ask him, you will find him knowing them. A man asked Hudhayfah: what is hypocrisy? He said: that you speak of Islam and do not act on it. Ibn Sirin: Umar wrote in Hudhayfah's letter of appointment over al-Mada'in: listen to him, obey him, and give him what he asks of you. He left Umar on a saddled donkey with his food beneath him, and when he arrived the local chiefs met him with a loaf of bread and a bone of meat in his hand.", "أن تتكلم بالإسلام، ولا تعمل به"),
      difficulty: 4,
      questions: [
        { q: "How did Hudhayfah define hypocrisy?", a: "Speaking of Islam and not acting on it", wrong: ["Praying too long", "Living far from Madinah", "Asking many questions"], why: "That you speak of Islam and do not act on it." },
        { q: "Who said Hudhayfah knew the hypocrites?", a: "Ali", wrong: ["Abu Bakr", "Khalid", "Anas"], source: siyar(2, 363, "Hudhayfah ibn al-Yaman", "Abu Jahl met Hudhayfah and his father and said: where are you going? They said: we have something to do. He said: you have only come to help Muhammad. So they took a promise from them, and they came to the Messenger of Allah ﷺ and told him. Ali was asked about Hudhayfah and said: he knew the hypocrites, and he asked about the hardest matters; if you ask him, you will find him knowing them. A man asked Hudhayfah: what is hypocrisy? He said: that you speak of Islam and do not act on it. Ibn Sirin: Umar wrote in Hudhayfah's letter of appointment over al-Mada'in: listen to him, obey him, and give him what he asks of you. He left Umar on a saddled donkey with his food beneath him, and when he arrived the local chiefs met him with a loaf of bread and a bone of meat in his hand.", "علم المنافقين، وسأل عن المعضلات"), why: "Ali was asked about Hudhayfah and said: he knew the hypocrites." },
        { q: "What did Ali say Hudhayfah asked about?", a: "The hardest matters", wrong: ["Prices in the market", "Old poems", "Family trees"], source: siyar(2, 363, "Hudhayfah ibn al-Yaman", "Abu Jahl met Hudhayfah and his father and said: where are you going? They said: we have something to do. He said: you have only come to help Muhammad. So they took a promise from them, and they came to the Messenger of Allah ﷺ and told him. Ali was asked about Hudhayfah and said: he knew the hypocrites, and he asked about the hardest matters; if you ask him, you will find him knowing them. A man asked Hudhayfah: what is hypocrisy? He said: that you speak of Islam and do not act on it. Ibn Sirin: Umar wrote in Hudhayfah's letter of appointment over al-Mada'in: listen to him, obey him, and give him what he asks of you. He left Umar on a saddled donkey with his food beneath him, and when he arrived the local chiefs met him with a loaf of bread and a bone of meat in his hand.", "علم المنافقين، وسأل عن المعضلات"), why: "He asked about the hardest matters; ask him and you will find him knowing." },
        { q: "Saying the right words is enough, even without acting on them.", tf: false, why: "Hudhayfah called that hypocrisy: speaking of Islam without acting on it." }
      ]
    },
    {
      slug: "asked-about-evil",
      title: "Asking about evil",
      line: "Hudhayfah asked about evil so it would not catch him.",
      facts: ["People asked the Prophet ﷺ about good things.", "Hudhayfah asked about evil, to stay safe from it.", "He was told to stick with the Muslims and their leader."],
      source: hadith("bukhari", "3606", "Hudhayfah ibn al-Yaman", "Sahih", "People asked about good, but I asked about evil for fear it would reach me. The Prophet ﷺ told me to stick to the group of Muslims and their leader, and if there are none, to keep away from all the sects.", "but I used to ask him about evil for fear that it might overtake me"),
      difficulty: 4,
      questions: [
        { q: "Why did Hudhayfah ask about evil?", a: "So it would not catch him", wrong: ["To do it", "To scare people", "For fun"], why: "For fear that it might overtake me." },
        { q: "What did the Prophet ﷺ tell him to stick to?", a: "The Muslims and their leader", wrong: ["The richest man", "His own tribe only", "Living alone always"], why: "Adhere to the group of Muslims and their chief." },
        { q: "Knowing about dangers helps you stay safe.", tf: true, why: "Hudhayfah asked so that evil would not overtake him." }
      ]
    },
    {
      slug: "till-the-hour",
      title: "Everything until the Hour",
      line: "He ﷺ told them what would happen until the Hour.",
      facts: ["Some remembered it and some forgot", "Later Hudhayfah saw events and recognized them", "Like a man recognizes someone long away"],
      source: hadith("bukhari", "6604", "Hudhayfah", "Sahih", "The Prophet ﷺ once spoke to us and left out nothing that would happen until the Hour. Some of us kept it and some forgot it. Later I would see something happen that I had forgotten, and recognize it as a man recognizes someone who was away and then returns.", "Some of us stored that our minds and some forgot it"),
      difficulty: 4,
      questions: [
        { q: "In his talk, how far ahead did the Prophet ﷺ speak?", a: "Until the Hour", wrong: ["Until the next Ramadan", "Until Khaybar", "Until the end of that year"], why: "He mentioned everything that would happen till the Hour." },
        { q: "What did the listeners do with that talk?", a: "Some kept it and some forgot", wrong: ["All wrote it down", "All forgot it", "No one heard it"], why: "Some of us stored it in our minds and some forgot it." },
        { q: "How did Hudhayfah recognize events when they came?", a: "Like a man seeing someone who was away", wrong: ["Like reading a book", "Like a dream", "He never did"], why: "As a man recognizes another who was absent and then sees him." },
        { q: "Hudhayfah said he was the most knowing of people about trials until the Hour.", tf: true, source: siyar(2, 365, "Hudhayfah ibn al-Yaman", "The Prophet ﷺ took hold of the muscle of my calf and said: the izar goes here; if you refuse, then lower; if you refuse, then the izar has no right below the ankles. Hudhayfah said: by Allah, I am the most knowing of people about every trial that will be between me and the Hour. People used to ask the Messenger of Allah ﷺ about good, and I used to ask him about evil, for fear it would reach me. The Messenger of Allah ﷺ stood among us and told us what would be until the Hour; whoever kept it kept it, and whoever forgot it forgot it.", "والله إني لأعلم الناس بكل فتنة هي كائنة فيما بيني وبين الساعة"), why: "By Allah, I am the most knowing of people about every trial until the Hour." }
      ]
    },
    {
      slug: "not-in-a-year",
      title: "Not in a year, nor in years",
      line: "Adh-Dhahabi: he ﷺ spoke slowly and named the greatest events.",
      facts: ["He ﷺ spoke slowly and explained", "Perhaps he said what fills a booklet", "Not everything could be told in years"],
      source: siyar(2, 366, "Hudhayfah ibn al-Yaman", "Adh-Dhahabi: he ﷺ spoke slowly and explained; perhaps in that sitting he said what would fill a booklet, mentioning the greatest events; had he mentioned most of what would happen, it could not be said in a year, or even in years. Hudhayfah died in al-Mada'in in the year 36, having grown old. Ibn Sirin: Umar sent Hudhayfah over al-Mada'in, and he read his letter to them. They said: ask for whatever you wish. He said: food for me to eat, and straw for this donkey of mine, as long as I am among you. Then Umar wrote to him to come back. When Umar heard he was coming, he waited for him on the road; when he saw him in the same state he had left in, he came to him, hugged him and said: you are my brother and I am your brother. Ikrimah said riding with both legs on one side is how the prophets rode. Abu Ishaq: Hudhayfah came every Friday from al-Mada'in to Kufa; he had a fine mule.", "لما تهيأ أن يقوله في سنة، بل ولا في أعوام"),
      difficulty: 5,
      questions: [
        { q: "How did adh-Dhahabi say the Prophet ﷺ spoke?", a: "Slowly, explaining his words", wrong: ["Very fast", "Only in poems", "In a whisper"], source: siyar(2, 366, "Hudhayfah ibn al-Yaman", "Adh-Dhahabi: he ﷺ spoke slowly and explained; perhaps in that sitting he said what would fill a booklet, mentioning the greatest events; had he mentioned most of what would happen, it could not be said in a year, or even in years. Hudhayfah died in al-Mada'in in the year 36, having grown old. Ibn Sirin: Umar sent Hudhayfah over al-Mada'in, and he read his letter to them. They said: ask for whatever you wish. He said: food for me to eat, and straw for this donkey of mine, as long as I am among you. Then Umar wrote to him to come back. When Umar heard he was coming, he waited for him on the road; when he saw him in the same state he had left in, he came to him, hugged him and said: you are my brother and I am your brother. Ikrimah said riding with both legs on one side is how the prophets rode. Abu Ishaq: Hudhayfah came every Friday from al-Mada'in to Kufa; he had a fine mule.", "قد كان -صلى الله عليه وسلم- يرتل كلامه، ويفسره"), why: "He ﷺ spoke slowly and explained his words." },
        { q: "What did he ﷺ mention in that one sitting, says adh-Dhahabi?", a: "The greatest events", wrong: ["Every small event", "Only the prices", "Only names of kings"], source: siyar(2, 366, "Hudhayfah ibn al-Yaman", "Adh-Dhahabi: he ﷺ spoke slowly and explained; perhaps in that sitting he said what would fill a booklet, mentioning the greatest events; had he mentioned most of what would happen, it could not be said in a year, or even in years. Hudhayfah died in al-Mada'in in the year 36, having grown old. Ibn Sirin: Umar sent Hudhayfah over al-Mada'in, and he read his letter to them. They said: ask for whatever you wish. He said: food for me to eat, and straw for this donkey of mine, as long as I am among you. Then Umar wrote to him to come back. When Umar heard he was coming, he waited for him on the road; when he saw him in the same state he had left in, he came to him, hugged him and said: you are my brother and I am your brother. Ikrimah said riding with both legs on one side is how the prophets rode. Abu Ishaq: Hudhayfah came every Friday from al-Mada'in to Kufa; he had a fine mule.", "فذكر أكبر الكوائن"), why: "He mentioned the greatest of the events to come." },
        { q: "Could all events be told in a year, says adh-Dhahabi?", a: "No, not even in years", wrong: ["Yes, in a day", "Yes, in a month", "Yes, in a year"], why: "It could not be said in a year, or even in years." }
      ]
    },
    {
      slug: "fire-and-water",
      title: "The Dajjal's fire and water",
      line: "Hudhayfah told how the Dajjal's fire is really cool water.",
      facts: ["Uqbah asked Hudhayfah to tell what he heard", "The Dajjal will bring fire and water", "What looks like fire is cool water"],
      source: hadith("bukhari", "3450", "Hudhayfah", "Sahih", "Uqbah ibn Amr asked Hudhayfah to tell what he heard from the Messenger of Allah ﷺ. He said: when the Dajjal appears he will have fire and water. What people think is cold water will be burning fire, and whoever meets it should go into what looks like fire, for it is fresh cold water.", "When Al-Dajjal appears, he will have fire and water along with him"),
      difficulty: 4,
      questions: [
        { q: "Who asked Hudhayfah to tell what he heard?", a: "Uqbah ibn Amr", wrong: ["Umar", "Abu Hurairah", "Anas"], why: "Uqbah ibn Amr said to Hudhayfah: won't you tell us what you heard?" },
        { q: "What two things will the Dajjal bring?", a: "Fire and water", wrong: ["Gold and silver", "Bread and dates", "Swords and shields"], why: "He will have fire and water along with him." },
        { q: "Which one should a believer go into?", a: "What looks like fire", wrong: ["What looks like water", "Neither of them", "Both of them"], why: "Fall into what looks like fire, for it is fresh cold water." },
        { q: "What looks like cold water with the Dajjal is really safe.", tf: false, why: "What people think is cold water will be fire that burns." }
      ]
    },
    {
      slug: "trust-leaves",
      title: "When trust leaves hearts",
      line: "Hudhayfah learned how honesty would leave people's hearts.",
      facts: ["Honesty was placed deep in people's hearts.", "Then they learned it from the Quran and the Sunnah.", "Later, trustworthy people would become rare."],
      source: hadith("bukhari", "6497", "Hudhayfah", "Sahih", "The Prophet ﷺ told us that honesty came down into the roots of men's hearts, then they learned it from the Quran and the Sunnah. Then it will be taken away, until a trustworthy man is hard to find.", "honesty was preserved in the roots of the hearts of men"),
      difficulty: 5,
      questions: [
        { q: "Where was honesty first placed?", a: "In the roots of hearts", wrong: ["In the markets", "In gold", "In the sky"], why: "Honesty was preserved in the roots of men's hearts." },
        { q: "Where did people then learn honesty from?", a: "The Quran and the Sunnah", wrong: ["Poets", "Kings", "Traders"], why: "They learnt it from the Quran, then from the Sunnah." },
        { q: "Trustworthy people will always be easy to find.", tf: false, why: "There will hardly be any trustworthy people among them." }
      ]
    },
    {
      slug: "the-door",
      title: "Umar and the door",
      line: "Hudhayfah told Umar about a closed door before the trials.",
      facts: ["Umar asked about trials that spread like sea waves.", "Hudhayfah said a closed door stands before them.", "Later he explained: the door was Umar himself."],
      source: hadith("bukhari", "525", "Hudhayfah", "Sahih", "Umar asked about the trial that would spread like the waves of the sea. Hudhayfah said: there is a closed door between you and it, and it will be broken. Later he said the door was Umar himself.", "there is a closed door between you and it"),
      difficulty: 5,
      questions: [
        { q: "What were the trials compared to?", a: "Waves of the sea", wrong: ["Falling stars", "Desert sand", "Rain clouds"], why: "Trials that spread like the waves of the sea." },
        { q: "Who was the closed door?", a: "Umar himself", wrong: ["Abu Bakr", "Hudhayfah", "A city gate"], why: "Hudhayfah said the door was Umar." },
        { q: "Would the door be opened or broken?", a: "Broken", wrong: ["Opened", "Locked forever", "Painted"], why: "It will be broken, and never closed again." }
      ]
    },
    {
      slug: "governor-of-madain",
      title: "Governor of al-Mada'in",
      line: "Umar sent Hudhayfah to govern al-Mada'in.",
      facts: ["Umar wrote: listen to him and obey him", "He rode out on a saddled donkey", "He asked only for food and straw"],
      source: siyar(2, 363, "Hudhayfah ibn al-Yaman", "Abu Jahl met Hudhayfah and his father and said: where are you going? They said: we have something to do. He said: you have only come to help Muhammad. So they took a promise from them, and they came to the Messenger of Allah ﷺ and told him. Ali was asked about Hudhayfah and said: he knew the hypocrites, and he asked about the hardest matters; if you ask him, you will find him knowing them. A man asked Hudhayfah: what is hypocrisy? He said: that you speak of Islam and do not act on it. Ibn Sirin: Umar wrote in Hudhayfah's letter of appointment over al-Mada'in: listen to him, obey him, and give him what he asks of you. He left Umar on a saddled donkey with his food beneath him, and when he arrived the local chiefs met him with a loaf of bread and a bone of meat in his hand.", "اسمعوا له، وأطيعوا، وأعطوه ما سألكم"),
      difficulty: 4,
      questions: [
        { q: "Which city did Hudhayfah govern for Umar?", a: "Al-Mada'in", wrong: ["Basra", "Damascus", "Makkah"], source: siyar(2, 364, "Hudhayfah ibn al-Yaman", "Hudhayfah governed al-Mada'in for Umar, and stayed there until after Uthman was killed; he died forty nights after Uthman. Hudhayfah said: nothing kept me from Badr except that my father and I went out and the disbelievers of Quraysh caught us, and they took a promise from us to go to Madinah and not fight with him. The Prophet ﷺ said: we will keep their promise and ask Allah for help against them. The Prophet ﷺ had told Hudhayfah in secret the names of the hypocrites, and he learned from him the trials to come in the Ummah. Umar pressed him: am I one of the hypocrites? He said: no, and I will not vouch for anyone after you. It was Hudhayfah whom the Messenger of Allah ﷺ sent on the night of the Confederates to bring news of the enemy, and Dinawar was conquered by force at his hands. His virtues are many.", "ولي حذيفة إمرة المدائن لعمر"), why: "Hudhayfah governed al-Mada'in for Umar." },
        { q: "What did Umar's letter tell the people of al-Mada'in?", a: "Listen to him, obey, give what he asks", wrong: ["Pay him double tax", "Build him a palace", "Send him to war"], why: "Listen to him, obey him, and give him what he asks of you." },
        { q: "What was in Hudhayfah's hand when he arrived?", a: "A loaf and a bone of meat", wrong: ["A sword", "A bag of gold", "A scroll of poems"], source: siyar(2, 363, "Hudhayfah ibn al-Yaman", "Abu Jahl met Hudhayfah and his father and said: where are you going? They said: we have something to do. He said: you have only come to help Muhammad. So they took a promise from them, and they came to the Messenger of Allah ﷺ and told him. Ali was asked about Hudhayfah and said: he knew the hypocrites, and he asked about the hardest matters; if you ask him, you will find him knowing them. A man asked Hudhayfah: what is hypocrisy? He said: that you speak of Islam and do not act on it. Ibn Sirin: Umar wrote in Hudhayfah's letter of appointment over al-Mada'in: listen to him, obey him, and give him what he asks of you. He left Umar on a saddled donkey with his food beneath him, and when he arrived the local chiefs met him with a loaf of bread and a bone of meat in his hand.", "وبيده رغيف، وعرق من لحم"), why: "The chiefs met him with a loaf of bread and a bone of meat in his hand." },
        { q: "What did he ask from the people of al-Mada'in?", a: "Food for him and straw for his donkey", wrong: ["A palace", "Gold and silk", "A hundred servants"], source: siyar(2, 366, "Hudhayfah ibn al-Yaman", "Adh-Dhahabi: he ﷺ spoke slowly and explained; perhaps in that sitting he said what would fill a booklet, mentioning the greatest events; had he mentioned most of what would happen, it could not be said in a year, or even in years. Hudhayfah died in al-Mada'in in the year 36, having grown old. Ibn Sirin: Umar sent Hudhayfah over al-Mada'in, and he read his letter to them. They said: ask for whatever you wish. He said: food for me to eat, and straw for this donkey of mine, as long as I am among you. Then Umar wrote to him to come back. When Umar heard he was coming, he waited for him on the road; when he saw him in the same state he had left in, he came to him, hugged him and said: you are my brother and I am your brother. Ikrimah said riding with both legs on one side is how the prophets rode. Abu Ishaq: Hudhayfah came every Friday from al-Mada'in to Kufa; he had a fine mule.", "طعاما آكله، وعلف حماري هذا"), why: "Food for me to eat, and straw for this donkey of mine." }
      ]
    },
    {
      slug: "you-are-my-brother",
      title: "You are my brother",
      line: "Umar waited on the road and hugged Hudhayfah on his return.",
      facts: ["Umar wrote to him: come back", "He came back as he had left", "Umar hugged him: you are my brother"],
      source: siyar(2, 366, "Hudhayfah ibn al-Yaman", "Adh-Dhahabi: he ﷺ spoke slowly and explained; perhaps in that sitting he said what would fill a booklet, mentioning the greatest events; had he mentioned most of what would happen, it could not be said in a year, or even in years. Hudhayfah died in al-Mada'in in the year 36, having grown old. Ibn Sirin: Umar sent Hudhayfah over al-Mada'in, and he read his letter to them. They said: ask for whatever you wish. He said: food for me to eat, and straw for this donkey of mine, as long as I am among you. Then Umar wrote to him to come back. When Umar heard he was coming, he waited for him on the road; when he saw him in the same state he had left in, he came to him, hugged him and said: you are my brother and I am your brother. Ikrimah said riding with both legs on one side is how the prophets rode. Abu Ishaq: Hudhayfah came every Friday from al-Mada'in to Kufa; he had a fine mule.", "فالتزمه، وقال: أنت أخي، وأنا أخوك"),
      difficulty: 4,
      questions: [
        { q: "Why did Umar hug Hudhayfah on the road?", a: "He came back as he had left", wrong: ["He brought back gold", "He won a battle", "He had been ill"], source: siyar(2, 366, "Hudhayfah ibn al-Yaman", "Adh-Dhahabi: he ﷺ spoke slowly and explained; perhaps in that sitting he said what would fill a booklet, mentioning the greatest events; had he mentioned most of what would happen, it could not be said in a year, or even in years. Hudhayfah died in al-Mada'in in the year 36, having grown old. Ibn Sirin: Umar sent Hudhayfah over al-Mada'in, and he read his letter to them. They said: ask for whatever you wish. He said: food for me to eat, and straw for this donkey of mine, as long as I am among you. Then Umar wrote to him to come back. When Umar heard he was coming, he waited for him on the road; when he saw him in the same state he had left in, he came to him, hugged him and said: you are my brother and I am your brother. Ikrimah said riding with both legs on one side is how the prophets rode. Abu Ishaq: Hudhayfah came every Friday from al-Mada'in to Kufa; he had a fine mule.", "فلما رآه على الحال التي خرج عليها"), why: "Umar saw him in the same state he had left in." },
        { q: "What did Umar say as he hugged Hudhayfah?", a: "You are my brother and I am yours", wrong: ["You are dismissed", "Where is the money?", "Go back at once"], why: "You are my brother and I am your brother." },
        { q: "Ikrimah: riding with both legs on one side is how whom rode?", a: "The prophets", wrong: ["The kings", "The merchants", "The poets"], source: siyar(2, 366, "Hudhayfah ibn al-Yaman", "Adh-Dhahabi: he ﷺ spoke slowly and explained; perhaps in that sitting he said what would fill a booklet, mentioning the greatest events; had he mentioned most of what would happen, it could not be said in a year, or even in years. Hudhayfah died in al-Mada'in in the year 36, having grown old. Ibn Sirin: Umar sent Hudhayfah over al-Mada'in, and he read his letter to them. They said: ask for whatever you wish. He said: food for me to eat, and straw for this donkey of mine, as long as I am among you. Then Umar wrote to him to come back. When Umar heard he was coming, he waited for him on the road; when he saw him in the same state he had left in, he came to him, hugged him and said: you are my brother and I am your brother. Ikrimah said riding with both legs on one side is how the prophets rode. Abu Ishaq: Hudhayfah came every Friday from al-Mada'in to Kufa; he had a fine mule.", "هو ركوب الأنبياء، يسدل رجليه من جانب"), why: "Ikrimah: it is how the prophets rode, legs down one side." }
      ]
    },
    {
      slug: "every-friday",
      title: "Every Friday to Kufa",
      line: "Hudhayfah came from al-Mada'in to Kufa every Friday.",
      facts: ["He came every Friday to Kufa", "He had a fine, swift mule", "Dinawar was conquered at his hands"],
      source: siyar(2, 366, "Hudhayfah ibn al-Yaman", "Adh-Dhahabi: he ﷺ spoke slowly and explained; perhaps in that sitting he said what would fill a booklet, mentioning the greatest events; had he mentioned most of what would happen, it could not be said in a year, or even in years. Hudhayfah died in al-Mada'in in the year 36, having grown old. Ibn Sirin: Umar sent Hudhayfah over al-Mada'in, and he read his letter to them. They said: ask for whatever you wish. He said: food for me to eat, and straw for this donkey of mine, as long as I am among you. Then Umar wrote to him to come back. When Umar heard he was coming, he waited for him on the road; when he saw him in the same state he had left in, he came to him, hugged him and said: you are my brother and I am your brother. Ikrimah said riding with both legs on one side is how the prophets rode. Abu Ishaq: Hudhayfah came every Friday from al-Mada'in to Kufa; he had a fine mule.", "كان حذيفة يجيء كل جمعة من المدائن إلى الكوفة"),
      difficulty: 3,
      questions: [
        { q: "How often did Hudhayfah come from al-Mada'in to Kufa?", a: "Every Friday", wrong: ["Once a year", "Every Ramadan", "Never"], why: "Hudhayfah came every Friday from al-Mada'in to Kufa." },
        { q: "How could he travel so far each week?", a: "He had a fine mule", wrong: ["He had a ship", "He ran on foot", "He rode an elephant"], source: siyar(2, 366, "Hudhayfah ibn al-Yaman", "Adh-Dhahabi: he ﷺ spoke slowly and explained; perhaps in that sitting he said what would fill a booklet, mentioning the greatest events; had he mentioned most of what would happen, it could not be said in a year, or even in years. Hudhayfah died in al-Mada'in in the year 36, having grown old. Ibn Sirin: Umar sent Hudhayfah over al-Mada'in, and he read his letter to them. They said: ask for whatever you wish. He said: food for me to eat, and straw for this donkey of mine, as long as I am among you. Then Umar wrote to him to come back. When Umar heard he was coming, he waited for him on the road; when he saw him in the same state he had left in, he came to him, hugged him and said: you are my brother and I am your brother. Ikrimah said riding with both legs on one side is how the prophets rode. Abu Ishaq: Hudhayfah came every Friday from al-Mada'in to Kufa; he had a fine mule.", "قال: كانت له بغلة فارهة"), why: "Abu Ishaq: he had a fine mule." },
        { q: "Which city was conquered by force at Hudhayfah's hands?", a: "Dinawar", wrong: ["Damascus", "Jerusalem", "Alexandria"], source: siyar(2, 364, "Hudhayfah ibn al-Yaman", "Hudhayfah governed al-Mada'in for Umar, and stayed there until after Uthman was killed; he died forty nights after Uthman. Hudhayfah said: nothing kept me from Badr except that my father and I went out and the disbelievers of Quraysh caught us, and they took a promise from us to go to Madinah and not fight with him. The Prophet ﷺ said: we will keep their promise and ask Allah for help against them. The Prophet ﷺ had told Hudhayfah in secret the names of the hypocrites, and he learned from him the trials to come in the Ummah. Umar pressed him: am I one of the hypocrites? He said: no, and I will not vouch for anyone after you. It was Hudhayfah whom the Messenger of Allah ﷺ sent on the night of the Confederates to bring news of the enemy, and Dinawar was conquered by force at his hands. His virtues are many.", "وعلى يده فتح الدينور"), why: "Dinawar was conquered by force at his hands." }
      ]
    },
    {
      slug: "his-last-night",
      title: "His last night",
      line: "Before dawn, Hudhayfah sought refuge from a morning to the Fire.",
      facts: ["He said it three times before dawn", "He asked for two white garments", "He refused a robe costing three hundred"],
      source: siyar(2, 368, "Hudhayfah ibn al-Yaman", "Al-Hasan: when death came to Hudhayfah he said: a beloved has come at a time of need; may whoever regrets not succeed. Abu Mas'ud al-Ansari was asked what Hudhayfah said at his death. He said: before dawn, he said three times: I seek refuge with Allah from a morning that leads to the Fire. Then he said: buy me two white garments, for they will not stay on me long before I am given better than them, or they are stripped from me badly.", "أعوذ بالله من صباح إلى النار"),
      difficulty: 4,
      questions: [
        { q: "What did Hudhayfah say three times before his last dawn?", a: "I seek refuge from a morning to the Fire", wrong: ["Bring me my sword", "Call my sons", "Read me poetry"], why: "He said three times: I seek refuge with Allah from a morning that leads to the Fire." },
        { q: "What did Hudhayfah ask to be bought for his shroud?", a: "Two white garments", wrong: ["A silk robe", "A green cloak", "A costly robe"], source: siyar(2, 368, "Hudhayfah ibn al-Yaman", "Al-Hasan: when death came to Hudhayfah he said: a beloved has come at a time of need; may whoever regrets not succeed. Abu Mas'ud al-Ansari was asked what Hudhayfah said at his death. He said: before dawn, he said three times: I seek refuge with Allah from a morning that leads to the Fire. Then he said: buy me two white garments, for they will not stay on me long before I am given better than them, or they are stripped from me badly.", "اشتروا لي ثوبين أبيضين"), why: "Buy me two white garments." },
        { q: "How much did the robe he refused cost?", a: "Three hundred", wrong: ["Thirty", "Three thousand", "Ten"], source: siyar(2, 369, "Hudhayfah ibn al-Yaman", "Silah ibn Zufar, from Hudhayfah: buy me a shroud. They brought a fine robe costing three hundred, and he said: no, buy me two white garments. Ibn Sa'd: Hudhayfah died in al-Mada'in after Uthman, and he left children. His brother Safwan ibn al-Yaman was at Uhud too.", "فجاؤوا بحلة ثمنها ثلاث مائة"), why: "They brought a robe costing three hundred, and he said no." },
        { q: "Who told what Hudhayfah said at his death?", a: "Abu Mas'ud al-Ansari", wrong: ["Ibn Abbas", "Abu Hurairah", "Ibn Umar"], source: siyar(2, 368, "Hudhayfah ibn al-Yaman", "Al-Hasan: when death came to Hudhayfah he said: a beloved has come at a time of need; may whoever regrets not succeed. Abu Mas'ud al-Ansari was asked what Hudhayfah said at his death. He said: before dawn, he said three times: I seek refuge with Allah from a morning that leads to the Fire. Then he said: buy me two white garments, for they will not stay on me long before I am given better than them, or they are stripped from me badly.", "قلت لأبي مسعود الأنصاري: ماذا قال حذيفة عند موته؟"), why: "An-Nazzal asked Abu Mas'ud al-Ansari what Hudhayfah said at his death." }
      ]
    },
    {
      slug: "his-death",
      title: "Forty nights after Uthman",
      line: "Hudhayfah died in al-Mada'in in 36 AH, an old man.",
      facts: ["He died in al-Mada'in in the year 36", "He died forty nights after Uthman", "He left children behind"],
      source: siyar(2, 366, "Hudhayfah ibn al-Yaman", "Adh-Dhahabi: he ﷺ spoke slowly and explained; perhaps in that sitting he said what would fill a booklet, mentioning the greatest events; had he mentioned most of what would happen, it could not be said in a year, or even in years. Hudhayfah died in al-Mada'in in the year 36, having grown old. Ibn Sirin: Umar sent Hudhayfah over al-Mada'in, and he read his letter to them. They said: ask for whatever you wish. He said: food for me to eat, and straw for this donkey of mine, as long as I am among you. Then Umar wrote to him to come back. When Umar heard he was coming, he waited for him on the road; when he saw him in the same state he had left in, he came to him, hugged him and said: you are my brother and I am your brother. Ikrimah said riding with both legs on one side is how the prophets rode. Abu Ishaq: Hudhayfah came every Friday from al-Mada'in to Kufa; he had a fine mule.", "مات حذيفة: بالمدائن، سنة ست وثلاثين، وقد شاخ"),
      difficulty: 3,
      questions: [
        { q: "In which city did Hudhayfah die?", a: "Al-Mada'in", wrong: ["Madinah", "Kufa", "Makkah"], why: "Hudhayfah died in al-Mada'in in the year 36." },
        { q: "How long after Uthman did Hudhayfah die?", a: "Forty nights", wrong: ["Forty years", "Four days", "Ten years"], source: siyar(2, 364, "Hudhayfah ibn al-Yaman", "Hudhayfah governed al-Mada'in for Umar, and stayed there until after Uthman was killed; he died forty nights after Uthman. Hudhayfah said: nothing kept me from Badr except that my father and I went out and the disbelievers of Quraysh caught us, and they took a promise from us to go to Madinah and not fight with him. The Prophet ﷺ said: we will keep their promise and ask Allah for help against them. The Prophet ﷺ had told Hudhayfah in secret the names of the hypocrites, and he learned from him the trials to come in the Ummah. Umar pressed him: am I one of the hypocrites? He said: no, and I will not vouch for anyone after you. It was Hudhayfah whom the Messenger of Allah ﷺ sent on the night of the Confederates to bring news of the enemy, and Dinawar was conquered by force at his hands. His virtues are many.", "وتوفي بعد عثمان بأربعين ليلة"), why: "He died forty nights after Uthman." },
        { q: "In which year after the Hijrah did Hudhayfah die?", a: "36", wrong: ["11", "23", "60"], why: "He died in al-Mada'in in the year thirty-six." },
        { q: "Hudhayfah left children after him.", tf: true, source: siyar(2, 369, "Hudhayfah ibn al-Yaman", "Silah ibn Zufar, from Hudhayfah: buy me a shroud. They brought a fine robe costing three hundred, and he said: no, buy me two white garments. Ibn Sa'd: Hudhayfah died in al-Mada'in after Uthman, and he left children. His brother Safwan ibn al-Yaman was at Uhud too.", "قال ابن سعد: مات حذيفة بالمدائن، بعد عثمان"), why: "Ibn Sa'd: he died in al-Mada'in after Uthman, and he left children." }
      ]
    },
    {
      slug: "what-he-narrated",
      title: "Twelve in both Sahihs",
      line: "Many great students narrated Hudhayfah's hadith.",
      facts: ["Abu Wa'il and Zirr narrated from him", "Twelve hadith are in both Sahihs", "Seventeen are in Muslim alone"],
      source: siyar(2, 361, "Hudhayfah ibn al-Yaman", "Hudhayfah ibn al-Yaman ibn Jabir al-Absi: one of the noble Companions of Muhammad ﷺ, and he is the keeper of the secret. Al-Yaman's name was Husl, or Husayl, ibn Jabir al-Absi al-Yamani. Hudhayfah's kunya was Abu Abdullah; he was an ally of the Ansar and one of the leading Muhajirun. Abu Wa'il, Zirr ibn Hubaysh, Zayd ibn Wahb, Rib'i ibn Hirash, Abu Idris al-Khawlani and many others narrated from him. In the two Sahihs he has twelve hadith together, eight in al-Bukhari alone and seventeen in Muslim alone.", "اثنا عشر حديثا، وفي البخاري: ثمانية، وفي مسلم: سبعة عشر حديثا"),
      difficulty: 4,
      questions: [
        { q: "How many of Hudhayfah's hadith are in both al-Bukhari and Muslim?", a: "12", wrong: ["2", "40", "100"], why: "In the two Sahihs he has twelve hadith together." },
        { q: "How many of Hudhayfah's hadith are in Muslim alone?", a: "17", wrong: ["7", "8", "70"], why: "Seventeen in Muslim alone." },
        { q: "How many of Hudhayfah's hadith are in al-Bukhari alone?", a: "8", wrong: ["17", "3", "30"], why: "Eight in al-Bukhari alone." },
        { q: "Which of these narrated from Hudhayfah?", a: "Abu Wa'il", wrong: ["Al-Asma'i", "Al-Waqidi", "Ibn Ishaq"], source: siyar(2, 361, "Hudhayfah ibn al-Yaman", "Hudhayfah ibn al-Yaman ibn Jabir al-Absi: one of the noble Companions of Muhammad ﷺ, and he is the keeper of the secret. Al-Yaman's name was Husl, or Husayl, ibn Jabir al-Absi al-Yamani. Hudhayfah's kunya was Abu Abdullah; he was an ally of the Ansar and one of the leading Muhajirun. Abu Wa'il, Zirr ibn Hubaysh, Zayd ibn Wahb, Rib'i ibn Hirash, Abu Idris al-Khawlani and many others narrated from him. In the two Sahihs he has twelve hadith together, eight in al-Bukhari alone and seventeen in Muslim alone.", "حدث عنه: أبو وائل؛ وزر بن حبيش"), why: "Abu Wa'il, Zirr ibn Hubaysh and many others narrated from him." }
      ]
    }
  ]
};

const ZAYD_HARITHAH: DeepUnit = {
  key: "zayd-harithah",
  topicId: "sahabah",
  branchId: "sahabi-zayd-ibn-harithah",
  branch: { title: "Zayd ibn Harithah", description: "The beloved freed slave of the Prophet ﷺ, named in the Quran, who led the army at Mu'tah." },
  name: "Zayd ibn Harithah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "abu-usamah",
      title: "Abu Usamah of Kalb",
      line: "Zayd ibn Harithah of the tribe of Kalb was called Abu Usamah.",
      facts: ["His grandfather was Sharahil", "Adh-Dhahabi calls him the leader and the martyr", "Allah named no other Companion in the Quran"],
      source: siyar(1, 220, "Zayd ibn Harithah", "Adh-Dhahabi begins the life of Zayd ibn Harithah ibn Sharahil al-Kalbi, Abu Usamah: the leader, the martyr, the one named in Surah Al-Ahzab; the master of the freed men and the first of them to Islam; the beloved of the Messenger of Allah ﷺ and the father of his beloved, and he ﷺ loved only what was good. Allah did not name any Companion in His Book except Zayd ibn Harithah.", "أبو أسامة الكلبي، ثم المحمدي"),
      difficulty: 1,
      questions: [
        { q: "What was Zayd ibn Harithah's kunya?", a: "Abu Usamah", wrong: ["Abu Hafs", "Abu Ayyub", "Abu Talhah"], why: "Adh-Dhahabi calls him Abu Usamah al-Kalbi." },
        { q: "Which tribe was Zayd ibn Harithah from?", a: "Kalb", wrong: ["Quraysh", "Tamim", "Aws"], source: siyar(1, 220, "Zayd ibn Harithah", "Adh-Dhahabi begins the life of Zayd ibn Harithah ibn Sharahil al-Kalbi, Abu Usamah: the leader, the martyr, the one named in Surah Al-Ahzab; the master of the freed men and the first of them to Islam; the beloved of the Messenger of Allah ﷺ and the father of his beloved, and he ﷺ loved only what was good. Allah did not name any Companion in His Book except Zayd ibn Harithah.", "زيد بن حارثة الكلبي"), why: "Adh-Dhahabi calls him Zayd ibn Harithah al-Kalbi." },
        { q: "Who was Zayd ibn Harithah's grandfather?", a: "Sharahil", wrong: ["Abd al-Muttalib", "Hashim", "Nawfal"], source: siyar(1, 220, "Zayd ibn Harithah", "Adh-Dhahabi begins the life of Zayd ibn Harithah ibn Sharahil al-Kalbi, Abu Usamah: the leader, the martyr, the one named in Surah Al-Ahzab; the master of the freed men and the first of them to Islam; the beloved of the Messenger of Allah ﷺ and the father of his beloved, and he ﷺ loved only what was good. Allah did not name any Companion in His Book except Zayd ibn Harithah.", "ابن شراحيل - أو شرحبيل - بن كعب"), why: "Ibn Sharahil, or Shurahbil, ibn Ka'b." },
        { q: "Zayd is the only Companion Allah names in the Quran.", tf: true, source: siyar(1, 220, "Zayd ibn Harithah", "Adh-Dhahabi begins the life of Zayd ibn Harithah ibn Sharahil al-Kalbi, Abu Usamah: the leader, the martyr, the one named in Surah Al-Ahzab; the master of the freed men and the first of them to Islam; the beloved of the Messenger of Allah ﷺ and the father of his beloved, and he ﷺ loved only what was good. Allah did not name any Companion in His Book except Zayd ibn Harithah.", "ولم يسم الله -تعالى- في كتابه صحابيا باسمه إلا زيد بن حارثة"), why: "Adh-Dhahabi: Allah named no Companion in His Book except Zayd." }
      ]
    },
    {
      slug: "the-beloved",
      title: "The beloved, and his father",
      line: "Zayd was the Prophet's ﷺ beloved, and his beloved's father.",
      facts: ["His son Usamah was also called the beloved", "He was the master of the freed men", "He was the first freed man to accept Islam"],
      source: siyar(1, 220, "Zayd ibn Harithah", "Adh-Dhahabi begins the life of Zayd ibn Harithah ibn Sharahil al-Kalbi, Abu Usamah: the leader, the martyr, the one named in Surah Al-Ahzab; the master of the freed men and the first of them to Islam; the beloved of the Messenger of Allah ﷺ and the father of his beloved, and he ﷺ loved only what was good. Allah did not name any Companion in His Book except Zayd ibn Harithah.", "وحب رسول الله -صلى الله عليه وسلم- وأبو حبه"),
      difficulty: 1,
      questions: [
        { q: "What does adh-Dhahabi call Zayd and his son?", a: "The beloved and the father of the beloved", wrong: ["The poet and his son", "The trader and his son", "The judge and his son"], why: "The beloved of the Messenger of Allah ﷺ and the father of his beloved." },
        { q: "Who was the beloved son of Zayd?", a: "Usamah", wrong: ["Ali", "Anas", "Abdullah ibn Umar"], why: "Zayd was the father of the beloved, Usamah." },
        { q: "What does adh-Dhahabi call Zayd among the freed men?", a: "Their master", wrong: ["The last of them", "The youngest of them", "The richest of them"], source: siyar(1, 220, "Zayd ibn Harithah", "Adh-Dhahabi begins the life of Zayd ibn Harithah ibn Sharahil al-Kalbi, Abu Usamah: the leader, the martyr, the one named in Surah Al-Ahzab; the master of the freed men and the first of them to Islam; the beloved of the Messenger of Allah ﷺ and the father of his beloved, and he ﷺ loved only what was good. Allah did not name any Companion in His Book except Zayd ibn Harithah.", "سيد الموالي، وأسبقهم إلى الإسلام"), why: "The master of the freed men and the first of them to Islam." },
        { q: "Zayd was the first of the freed men to accept Islam.", tf: true, source: siyar(1, 220, "Zayd ibn Harithah", "Adh-Dhahabi begins the life of Zayd ibn Harithah ibn Sharahil al-Kalbi, Abu Usamah: the leader, the martyr, the one named in Surah Al-Ahzab; the master of the freed men and the first of them to Islam; the beloved of the Messenger of Allah ﷺ and the father of his beloved, and he ﷺ loved only what was good. Allah did not name any Companion in His Book except Zayd ibn Harithah.", "سيد الموالي، وأسبقهم إلى الإسلام"), why: "Adh-Dhahabi: the first of them to Islam." }
      ]
    },
    {
      slug: "taken-as-a-boy",
      title: "Taken from his family",
      line: "Horsemen took young Zayd; Khadijah gave him to the Prophet ﷺ.",
      facts: ["His mother was from Tayy and died young", "His brother Jabalah tells the story", "Zayd came into the hands of Khadijah"],
      source: siyar(1, 223, "Zayd ibn Harithah", "Jabalah ibn Harithah, Zayd's brother, said: our mother was from Tayy and she died, and we stayed with our grandfather. Then horsemen from Tihamah took Zayd, and he came into the hands of Khadijah, and she gave him to the Messenger of Allah ﷺ.", "فجاءت خيل من تهامة، فأخذت زيدا"),
      difficulty: 2,
      questions: [
        { q: "Who took young Zayd from his family, says Jabalah?", a: "Horsemen from Tihamah", wrong: ["Romans", "Persians", "His uncles"], why: "Horsemen from Tihamah came and took Zayd." },
        { q: "Into whose hands did Zayd come?", a: "Khadijah", wrong: ["Abu Lahab", "Abu Sufyan", "Abu Jahl"], source: siyar(1, 223, "Zayd ibn Harithah", "Jabalah ibn Harithah, Zayd's brother, said: our mother was from Tayy and she died, and we stayed with our grandfather. Then horsemen from Tihamah took Zayd, and he came into the hands of Khadijah, and she gave him to the Messenger of Allah ﷺ.", "فوقع إلى خديجة، فوهبته لرسول الله"), why: "He came to Khadijah, and she gave him to the Messenger of Allah ﷺ." },
        { q: "To whom did Khadijah give Zayd?", a: "The Messenger of Allah ﷺ", wrong: ["Her father", "Abu Bakr", "Waraqah"], why: "She gave him to the Messenger of Allah ﷺ." },
        { q: "Which tribe was Zayd's mother from?", a: "Tayy", wrong: ["Quraysh", "Thaqif", "Khazraj"], source: siyar(1, 223, "Zayd ibn Harithah", "Jabalah ibn Harithah, Zayd's brother, said: our mother was from Tayy and she died, and we stayed with our grandfather. Then horsemen from Tihamah took Zayd, and he came into the hands of Khadijah, and she gave him to the Messenger of Allah ﷺ.", "إن أمنا كانت من طيئ"), why: "Jabalah: our mother was from Tayy." }
      ]
    },
    {
      slug: "i-will-not-choose-anyone",
      title: "\"I will not choose anyone over you\"",
      line: "Zayd's brother came to take him home; Zayd chose the Prophet ﷺ.",
      facts: ["The Prophet ﷺ let Zayd decide", "Zayd swore he would choose no one over him", "Jabalah said: my brother's view was better than mine"],
      source: hadith("tirmidhi", "3815", "Jabalah ibn Harithah", "Hasan", "Jabalah said: I came to the Messenger of Allah ﷺ and said: send my brother Zayd with me. He said: here he is; if he goes with you, I will not stop him. Zayd said: O Messenger of Allah, by Allah, I will not choose anyone over you.", "by Allah, I will not choose anyone over you"),
      difficulty: 2,
      questions: [
        { q: "Who came to take Zayd home?", a: "His brother Jabalah", wrong: ["His son Usamah", "Abu Lahab", "Khadijah's father"], why: "Jabalah ibn Harithah, Zayd's brother, came and asked." },
        { q: "What did the Prophet ﷺ say when Jabalah asked for Zayd?", a: "If he goes, I will not stop him", wrong: ["He may never go", "Pay me first", "Come back next year"], why: "Here he is; if he goes with you, I will not stop him." },
        { q: "What did Zayd answer?", a: "I will not choose anyone over you", wrong: ["I will go with my brother", "Let me think a year", "I will go and come back"], why: "By Allah, I will not choose anyone over you." },
        { q: "Jabalah came to see that Zayd's choice was the better one.", tf: true, why: "I considered the view of my brother better than my own." }
      ]
    },
    {
      slug: "zayd-ibn-muhammad",
      title: "Called by his father's name",
      line: "People called him Zayd ibn Muhammad, until an ayah came.",
      facts: ["Zayd was the freed slave the Prophet ﷺ raised like a son.", "People called him Zayd ibn Muhammad.", "Allah said: call them by their fathers' names."],
      quote: quranQuote(33, 5),
      source: hadith("bukhari", "4782", "Abdullah ibn Umar", "Sahih", "We used to call Zayd ibn Harithah only Zayd ibn Muhammad, until the ayah came: call them by their fathers; that is more just with Allah.", "Call them (adopted sons) by (the names of) their fathers"),
      difficulty: 2,
      questions: [
        { q: "What did people call Zayd at first?", a: "Zayd ibn Muhammad", wrong: ["Zayd ibn Umar", "Zayd ibn Thabit", "Zayd al-Yamani"], why: "They called him Zayd ibn Muhammad." },
        { q: "What did the ayah tell people to do?", a: "Call them by their fathers' names", wrong: ["Give them new names", "Never use names", "Call them by tribes only"], why: "Call them by the names of their fathers." },
        { q: "Who was Zayd's real father?", a: "Harithah", wrong: ["Muhammad ﷺ", "Abu Talib", "Thabit"], why: "He is Zayd ibn Harithah." }
      ]
    },
    {
      slug: "like-salim",
      title: "An adopted son",
      line: "Zayd was the Prophet's ﷺ adopted son, until the ayah came.",
      facts: ["Abu Hudhayfah adopted Salim the same way", "Then Allah said: call them by their fathers", "Each went back to his own father's name"],
      source: hadith("nasai", "3224", "Aishah", "Sahih", "Aishah and Umm Salamah said: Abu Hudhayfah adopted Salim as the Messenger of Allah ﷺ had adopted Zayd ibn Harithah. When Allah revealed about Zayd: call them by their fathers, each of them went back to being called after his father.", "as the Messenger of Allah had adopted Zaid bin Harithah"),
      difficulty: 2,
      questions: [
        { q: "Who adopted Salim, as the Prophet ﷺ had adopted Zayd?", a: "Abu Hudhayfah", wrong: ["Abu Bakr", "Abu Talib", "Abu Sufyan"], why: "Abu Hudhayfah adopted Salim as the Messenger of Allah ﷺ had adopted Zayd." },
        { q: "After the ayah, by whose name was each adopted son called?", a: "His own father's", wrong: ["The one who adopted him", "His tribe's chief", "His mother's"], why: "Each of them went back to being called after his father." },
        { q: "What if a man's father was not known, says an-Nasa'i's report?", a: "He was named after his former masters", wrong: ["He had no name", "He took the caliph's name", "He was called son of Adam"], why: "If his father was unknown, he was named after his former masters." }
      ]
    },
    {
      slug: "named-in-quran",
      title: "Named in the Quran",
      line: "Allah mentions Zayd by name in Surah Al-Ahzab.",
      facts: ["Zayd's name comes in Quran 33:37.", "It is the only place in the Quran that names him.", "Surah Al-Ahzab is the 33rd surah."],
      quote: quranQuote(33, 37),
      source: quran(33, 37, "Allah mentions Zayd by name in Surah Al-Ahzab, ayah 37."),
      difficulty: 3,
      questions: [
        { q: "In which surah is Zayd named?", a: "Al-Ahzab", wrong: ["Al-Baqarah", "Yusuf", "Al-Kahf"], why: "Zayd's name comes in Quran 33:37." },
        { q: "Which number is Surah Al-Ahzab?", a: "33", wrong: ["2", "12", "18"], why: "Al-Ahzab is the 33rd surah." },
        { q: "Zayd's name appears in the Quran.", tf: true, why: "Allah names him in 33:37." }
      ]
    },
    {
      slug: "at-badr",
      title: "A man of Badr",
      line: "Ibn Ishaq and others list Zayd among those at Badr.",
      facts: ["Zayd fought beside the Prophet ﷺ", "He made the hijrah to Madinah", "He later led many raids"],
      source: siyar(1, 225, "Zayd ibn Harithah", "He ﷺ said: here he is; if he goes, I will not stop him. Zayd said: no, by Allah, I will never choose anyone over you. Jabalah said: I saw that my brother's view was better than mine. Ibn Ishaq and others list Zayd among those at Badr. Salamah ibn al-Akwa said: I went out with the Messenger of Allah ﷺ, and I went out with Zayd ibn Harithah, whom he made our leader.", "فيمن شهد بدرا"),
      difficulty: 2,
      questions: [
        { q: "Who lists Zayd among the people of Badr, with others?", a: "Ibn Ishaq", wrong: ["Ka'b al-Ahbar", "Ibn Khaldun", "Al-Mas'udi"], why: "Ibn Ishaq and others name him among those at Badr." },
        { q: "Zayd ibn Harithah was at Badr.", tf: true, why: "He is listed among those who were at Badr." },
        { q: "Which battle is Zayd listed in by Ibn Ishaq?", a: "Badr", wrong: ["Al-Qadisiyyah", "Yarmuk", "Nahawand"], why: "Ibn Ishaq lists him among those who were at Badr." }
      ]
    },
    {
      slug: "he-made-him-our-leader",
      title: "Our leader",
      line: "Salamah ibn al-Akwa fought under Zayd, whom he ﷺ made leader.",
      facts: ["The Prophet ﷺ often made Zayd leader", "Salamah fought with both of them", "Zayd led raids in the Prophet's ﷺ lifetime"],
      source: hadith("bukhari", "4272", "Salamah ibn al-Akwa", "Sahih", "Salamah said: I fought along with the Prophet ﷺ, and I also fought along with Ibn Harithah when the Prophet ﷺ made him our leader.", "I also fought along with Ibn Haritha when the Prophet made him our commander"),
      difficulty: 3,
      questions: [
        { q: "Who said: I fought with Ibn Harithah when he ﷺ made him our leader?", a: "Salamah ibn al-Akwa", wrong: ["Abu Jahl", "Abu Sufyan", "Ka'b al-Ahbar"], why: "Salamah ibn al-Akwa said it." },
        { q: "Who made Zayd the leader over Salamah's group?", a: "The Prophet ﷺ", wrong: ["Abu Bakr", "Khalid", "Zayd's tribe"], why: "When the Prophet ﷺ made him our commander." },
        { q: "Salamah fought both with the Prophet ﷺ and under Zayd.", tf: true, why: "I fought with the Prophet ﷺ, and with Ibn Harithah as our commander." }
      ]
    },
    {
      slug: "our-brother",
      title: "Our brother",
      line: "The Prophet ﷺ told Zayd: you are our brother.",
      facts: ["After Umrat al-Qada, Ali, Ja'far and Zayd each wanted to care for Hamzah's daughter.", "The Prophet ﷺ gave each of them kind words.", "To Zayd he said: you are our brother and our freed slave."],
      source: hadith("bukhari", "2699", "Al-Bara ibn Azib", "Sahih", "Ali, Ja'far and Zayd each asked to care for Hamzah's daughter. The Prophet ﷺ gave her to her aunt, and said to Zayd: you are our brother and our freed slave.", "You are our brother (in faith) and our freed slave"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ call Zayd?", a: "Our brother", wrong: ["A stranger", "Our guest", "Our enemy"], why: "You are our brother and our freed slave." },
        { q: "Whose daughter did they all want to care for?", a: "Hamzah's", wrong: ["Abu Jahl's", "Umar's", "Uthman's"], why: "They each asked to care for Hamzah's daughter." },
        { q: "Zayd was harshly sent away.", tf: false, why: "He was told: you are our brother." }
      ]
    },
    {
      slug: "same-feet",
      title: "Father and son",
      line: "A man saw Zayd's and Usamah's feet and knew they were family.",
      facts: ["Zayd and his son Usamah were asleep under a cover.", "An expert in family looks saw only their feet.", "He said they were father and son, and the Prophet ﷺ was pleased."],
      source: hadith("bukhari", "3731", "Aishah", "Sahih", "Usamah ibn Zayd and Zayd ibn Harithah were lying asleep. A man skilled in family likeness said: these feet are from one another. The Prophet ﷺ was pleased and told Aishah about it.", "These feet (of Usama and his father) are of persons belonging to the same lineage"),
      difficulty: 3,
      questions: [
        { q: "Who was Zayd's son?", a: "Usamah", wrong: ["Anas", "Jabir", "Ka'b"], why: "Usamah ibn Zayd was his son." },
        { q: "What did the man look at?", a: "Their feet", wrong: ["Their faces", "Their clothes", "Their camels"], why: "These feet are of persons of the same lineage." },
        { q: "The Prophet ﷺ was happy with what he said.", tf: true, why: "The Prophet ﷺ was pleased and told Aishah." }
      ]
    },
    {
      slug: "fit-to-lead",
      title: "Most fit to lead",
      line: "He ﷺ said of Zayd: he was most fit to lead.",
      facts: ["He ﷺ said it on the minbar", "Some had objected to Zayd leading", "He ﷺ said: he was dearest to me"],
      source: hadith("muslim", "2426b", "Abdullah ibn Umar", "Sahih", "The Messenger of Allah ﷺ said on the minbar: you object to Usamah's command as you objected before to his father's. By Allah, he was most fit for it, and by Allah, he was dearest to me among people.", "By Allah, he was most competent for it and, by Allah, he was dearest to me amongst people"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ say about Zayd's command?", a: "He was most fit for it", wrong: ["He was too young", "He was a stranger", "He should step down"], why: "By Allah, he was most competent for it." },
        { q: "Where did the Prophet ﷺ say this, in Muslim's report?", a: "On the minbar", wrong: ["On a camel", "In the market", "At Badr"], why: "Salim's report: he said it on the pulpit." },
        { q: "Some people had objected to Zayd's command before.", tf: true, why: "You object as you objected before to the command of his father." },
        { q: "How dear was Zayd to the Prophet ﷺ, in this report?", a: "Dearest to him among people", wrong: ["Not close at all", "Only a servant", "A stranger to him"], why: "By Allah, he was dearest to me among people." }
      ]
    },
    {
      slug: "commander-mutah",
      title: "Commander at Mu'tah",
      line: "Zayd was made the first commander of the army at Mu'tah.",
      facts: ["The Prophet ﷺ chose Zayd to lead the army.", "If Zayd fell, Ja'far would lead; then Abdullah ibn Rawahah.", "Mu'tah was a battle against the Romans."],
      source: hadith("bukhari", "4261", "Abdullah ibn Umar", "Sahih", "The Prophet ﷺ made Zayd ibn Harithah commander at Mu'tah and said: if Zayd is killed, Ja'far; and if Ja'far is killed, Abdullah ibn Rawahah.", "appointed Zaid bin Haritha as the commander of the army"),
      difficulty: 3,
      questions: [
        { q: "Who was the first commander at Mu'tah?", a: "Zayd ibn Harithah", wrong: ["Khalid ibn al-Walid", "Abu Bakr", "Umar"], why: "He appointed Zayd as the commander." },
        { q: "Who would lead if Zayd fell?", a: "Ja'far", wrong: ["Ali", "Usamah", "Bilal"], why: "If Zayd is martyred, Ja'far takes over." },
        { q: "Who was third in line?", a: "Abdullah ibn Rawahah", wrong: ["Hamzah", "Anas", "Abu Hurairah"], why: "Then Abdullah ibn Rawahah." }
      ]
    },
    {
      slug: "tears-for-zayd",
      title: "Tears for Zayd",
      line: "The Prophet ﷺ told of Zayd's death with tears in his eyes.",
      facts: ["Zayd took the flag first and was martyred.", "The Prophet ﷺ told the people before the news came.", "Then Khalid, a Sword of Allah, took the flag."],
      source: hadith("bukhari", "4262", "Anas ibn Malik", "Sahih", "Before the news came, the Prophet ﷺ said with tears: Zayd took the flag and was martyred, then Ja'far, then Ibn Rawahah; then a Sword of Allah took it and Allah gave them victory.", "Zaid took the flag (as the commander of the army) and was martyred"),
      difficulty: 4,
      questions: [
        { q: "How did the Prophet ﷺ know before the news?", a: "He told them before it came", wrong: ["A letter came first", "Zayd wrote to him", "A trader told him"], why: "He informed them before the news reached." },
        { q: "Who took the flag after the three martyrs?", a: "Khalid, a Sword of Allah", wrong: ["Usamah", "Abu Musa", "Hudhayfah"], why: "A Sword amongst the Swords of Allah took it." },
        { q: "The Prophet ﷺ wept for them.", tf: true, why: "The Prophet's ﷺ eyes were shedding tears." }
      ]
    },
    {
      slug: "in-paradise",
      title: "Waiting in Paradise",
      line: "In Paradise he ﷺ saw a maiden who said: I am Zayd's.",
      facts: ["He ﷺ entered Paradise and was met by her", "He asked: whose are you?", "Adh-Dhahabi calls its chain hasan"],
      source: siyar(1, 230, "Zayd ibn Harithah", "Buraydah: the Messenger of Allah ﷺ said: I entered Paradise and a young woman met me. I said: whose are you? She said: I am for Zayd ibn Harithah. Adh-Dhahabi: its chain is hasan.", "قالت: أنا لزيد بن حارثة"),
      difficulty: 3,
      questions: [
        { q: "Who met the Prophet ﷺ when he entered Paradise, in Buraydah's report?", a: "A young woman", wrong: ["An old man", "A lion", "A king"], why: "A young woman met me." },
        { q: "Whom did the young woman say she was for?", a: "Zayd ibn Harithah", wrong: ["Abu Lahab", "Abu Sufyan", "The Negus"], why: "She said: I am for Zayd ibn Harithah." },
        { q: "How does adh-Dhahabi grade the chain of this report?", a: "Hasan", wrong: ["Fabricated", "Very weak", "Unknown"], why: "Adh-Dhahabi: its chain is hasan." }
      ]
    }
  ]
};

const USAMAH: DeepUnit = {
  key: "usamah",
  topicId: "sahabah",
  branchId: "sahabi-usamah-ibn-zayd",
  branch: { title: "Usamah ibn Zayd", description: "The beloved son of a beloved father, who led an army while still young." },
  name: "Usamah ibn Zayd",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "his-name",
      title: "The great leader",
      line: "Usamah was the Prophet's ﷺ beloved, son of his freed man.",
      facts: ["His father was Zayd ibn Harithah", "His kunya was Abu Zayd", "Adh-Dhahabi calls him the great leader"],
      source: siyar(2, 497, "Usamah ibn Zayd", "The beloved of the Messenger of Allah ﷺ, his freed man and the son of his freed man. His kunya was Abu Zayd; it is also said Abu Muhammad. The Prophet ﷺ made him leader of an army to raid Sham, with Umar and the senior Companions in it. It had not set out when the Messenger of Allah ﷺ passed away, so Abu Bakr hurried to send them, and they raided Ubna near al-Balqa. Abu Hurairah, Ibn Abbas, Urwah ibn az-Zubayr, Ata and his sons Hasan and Muhammad narrated from him.", "حب رسول الله -صلى الله عليه وسلم- ومولاه، وابن مولاه"),
      difficulty: 1,
      questions: [
        { q: "What was Usamah ibn Zayd's kunya?", a: "Abu Zayd", wrong: ["Abu Hurairah", "Abu Dharr", "Abu Bakr"], why: "Adh-Dhahabi: Abu Zayd, and it is also said Abu Muhammad." },
        { q: "Who was Usamah's father?", a: "Zayd ibn Harithah", wrong: ["Zayd ibn Thabit", "Zayd ibn Arqam", "Zayd ibn al-Khattab"], source: siyar(2, 496, "Usamah ibn Zayd", "Adh-Dhahabi begins the life of Usamah ibn Zayd ibn Harithah ibn Sharahil, the freed man, the great leader.", "أسامة بن زيد بن حارثة بن شراحيل"), why: "Usamah ibn Zayd ibn Harithah ibn Sharahil." },
        { q: "What does adh-Dhahabi call Usamah?", a: "The great leader", wrong: ["The great poet", "The great trader", "The great judge"], source: siyar(2, 496, "Usamah ibn Zayd", "Adh-Dhahabi begins the life of Usamah ibn Zayd ibn Harithah ibn Sharahil, the freed man, the great leader.", "المولى، الأمير الكبير"), why: "The freed man, the great leader." },
        { q: "Usamah was called the beloved of the Messenger of Allah ﷺ.", tf: true, why: "Adh-Dhahabi: the beloved of the Messenger of Allah ﷺ." }
      ]
    },
    {
      slug: "son-of-umm-ayman",
      title: "Son of Umm Ayman",
      line: "Usamah's mother was Umm Ayman, who had cared for the Prophet ﷺ.",
      facts: ["The Prophet ﷺ raised Usamah", "He loved him greatly", "Usamah was quick and brave"],
      source: siyar(2, 498, "Usamah ibn Zayd", "He was more than ten years older than al-Hasan; very dark, light of spirit, quick and brave. The Prophet ﷺ raised him and loved him greatly. He was the son of the Prophet's ﷺ nurse, Umm Ayman, and his father was fair, so the Prophet ﷺ was glad at the words of Mujazziz: these feet are from one another.", "وهو ابن حاضنة النبي -صلى الله عليه وسلم-: أم أيمن"),
      difficulty: 1,
      questions: [
        { q: "Who was Usamah's mother?", a: "Umm Ayman", wrong: ["Umm Salamah", "Umm Sulaym", "Umm Habibah"], why: "He was the son of the Prophet's ﷺ nurse, Umm Ayman." },
        { q: "Who raised Usamah, says adh-Dhahabi?", a: "The Prophet ﷺ", wrong: ["Abu Bakr", "Abu Talib", "Umar"], source: siyar(2, 498, "Usamah ibn Zayd", "He was more than ten years older than al-Hasan; very dark, light of spirit, quick and brave. The Prophet ﷺ raised him and loved him greatly. He was the son of the Prophet's ﷺ nurse, Umm Ayman, and his father was fair, so the Prophet ﷺ was glad at the words of Mujazziz: these feet are from one another.", "رباه النبي -صلى الله عليه وسلم- وأحبه كثيرا"), why: "The Prophet ﷺ raised him and loved him greatly." },
        { q: "How much older was Usamah than al-Hasan?", a: "More than ten years", wrong: ["One year", "Forty years", "He was younger"], source: siyar(2, 498, "Usamah ibn Zayd", "He was more than ten years older than al-Hasan; very dark, light of spirit, quick and brave. The Prophet ﷺ raised him and loved him greatly. He was the son of the Prophet's ﷺ nurse, Umm Ayman, and his father was fair, so the Prophet ﷺ was glad at the words of Mujazziz: these feet are from one another.", "هو كان أكبر من الحسن بأزيد من عشر سنين"), why: "Adh-Dhahabi: more than ten years older than al-Hasan." },
        { q: "Adh-Dhahabi describes Usamah as brave.", tf: true, source: siyar(2, 498, "Usamah ibn Zayd", "He was more than ten years older than al-Hasan; very dark, light of spirit, quick and brave. The Prophet ﷺ raised him and loved him greatly. He was the son of the Prophet's ﷺ nurse, Umm Ayman, and his father was fair, so the Prophet ﷺ was glad at the words of Mujazziz: these feet are from one another.", "خفيف الروح، شاطرا، شجاعا"), why: "Light of spirit, quick and brave." }
      ]
    },
    {
      slug: "loved-child",
      title: "A loved child",
      line: "The Prophet ﷺ held Usamah and Al-Hasan and prayed for them.",
      facts: ["Usamah was the son of Zayd ibn Harithah.", "The Prophet ﷺ took him and Al-Hasan on his lap.", "He said: O Allah, love them, for I love them."],
      source: hadith("bukhari", "3735", "Usamah ibn Zayd", "Sahih", "The Prophet ﷺ used to take me and Al-Hasan and say: O Allah, love them, for I love them.", "O Allah! Love them, as I love them"),
      difficulty: 2,
      questions: [
        { q: "Who was Usamah's father?", a: "Zayd ibn Harithah", wrong: ["Zayd ibn Thabit", "Abu Bakr", "Hamzah"], why: "Usamah was the son of Zayd ibn Harithah." },
        { q: "Who was held with Usamah?", a: "Al-Hasan", wrong: ["Anas", "Ibn Umar", "Jabir"], why: "He took Usamah and Al-Hasan." },
        { q: "What did the Prophet ﷺ pray for them?", a: "That Allah loves them", wrong: ["That they get rich", "That they travel", "That they become kings"], why: "O Allah, love them, as I love them." }
      ]
    },
    {
      slug: "love-him",
      title: "\"Love him, for I love him\"",
      line: "He ﷺ told Aishah of little Usamah: love him, I love him.",
      facts: ["He ﷺ went to wipe Usamah's nose", "Aishah said: let me do it", "He ﷺ said: O Aishah, love him"],
      source: hadith("tirmidhi", "3818", "Aishah", "Hasan", "The Prophet ﷺ wanted to wipe Usamah's running nose. Aishah said: leave it to me so that I may do it. He said: O Aishah, love him, for I love him.", "Leave it to me so that I may be the one to do it"),
      difficulty: 2,
      questions: [
        { q: "What did the Prophet ﷺ want to do for little Usamah?", a: "Wipe his nose", wrong: ["Cut his hair", "Buy him clothes", "Teach him to ride"], why: "He wanted to wipe Usamah's running nose." },
        { q: "What did Aishah offer when he ﷺ went to wipe Usamah's nose?", a: "To do it herself", wrong: ["To call Umm Ayman", "To send him out", "Nothing"], why: "Leave it to me so that I may be the one to do it." },
        { q: "What did the Prophet ﷺ tell Aishah about Usamah?", a: "Love him, for I love him", wrong: ["Leave him alone", "Send him home", "Teach him to read"], why: "O Aishah, love him, for I love him." }
      ]
    },
    {
      slug: "to-allah-belongs",
      title: "What Allah takes",
      line: "Usamah heard the Prophet ﷺ teach patience at a child's death.",
      facts: ["A daughter of the Prophet ﷺ sent word that her child was dying.", "He sent: what Allah takes and gives belongs to Him.", "When he saw the child, his eyes filled with tears."],
      source: hadith("bukhari", "1284", "Usamah ibn Zayd", "Sahih", "The Prophet's ﷺ daughter sent for him as her child was dying. He sent her his salam and said: whatever Allah takes is His and whatever He gives is His; so be patient. Then he went, and his eyes shed tears.", "Whatever Allah takes is for Him and whatever He gives, is for Him"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ say belongs to Allah?", a: "What He takes and what He gives", wrong: ["Only gold", "Only the sky", "Only the Kaaba"], why: "Whatever Allah takes and gives is for Him." },
        { q: "What did he tell his daughter to be?", a: "Patient", wrong: ["Angry", "Silent forever", "Afraid"], why: "She should be patient and hope for reward." },
        { q: "Crying with tears from sadness is allowed.", tf: true, why: "The Prophet's ﷺ own eyes shed tears." }
      ]
    },
    {
      slug: "the-makhzumi-woman",
      title: "Only Usamah dared",
      line: "Quraysh said: only Usamah, his ﷺ beloved, dares speak to him.",
      facts: ["A woman of Banu Makhzum had stolen", "Quraysh wanted someone to plead for her", "He ﷺ said: the law of Allah is the same for all"],
      source: hadith("bukhari", "3475", "Aishah", "Sahih", "Quraysh were worried about the woman of Banu Makhzum who had stolen. They said: no one dares to speak for her except Usamah ibn Zayd, the beloved of the Messenger of Allah ﷺ. When Usamah spoke, he ﷺ said: do you intercede in one of Allah's set punishments?", "No one dare to do so except Usama bin Zaid the beloved one to Allah"),
      difficulty: 2,
      questions: [
        { q: "Whom did Quraysh send to plead for the Makhzumi woman?", a: "Usamah", wrong: ["Abu Sufyan", "Khalid", "Abbas"], why: "No one dares except Usamah ibn Zayd, the beloved." },
        { q: "Why did Quraysh think Usamah could speak to the Prophet ﷺ?", a: "He was his beloved", wrong: ["He was his uncle", "He was a judge", "He was rich"], why: "Usamah ibn Zayd, the beloved of the Messenger of Allah ﷺ." },
        { q: "What did the Prophet ﷺ ask Usamah?", a: "Do you intercede in Allah's set punishments?", wrong: ["Why are you late?", "Who sent you?", "Did you pray?"], why: "Do you intercede in one of Allah's set punishments?" },
        { q: "He ﷺ said nations before were ruined by favoring the noble.", tf: true, why: "If a noble stole they forgave him, and if a poor man stole they punished him." }
      ]
    },
    {
      slug: "his-heart",
      title: "Did you open his heart?",
      line: "Usamah learned not to judge what is in a heart.",
      facts: ["In a raid, a man said la ilaha illallah and Usamah still struck him.", "Usamah thought he said it only out of fear.", "The Prophet ﷺ asked: did you open his heart to know?"],
      source: hadith("muslim", "96a", "Usamah ibn Zayd", "Sahih", "In a raid a man said: there is no god but Allah, and I killed him. The Prophet ﷺ said: did you cut open his heart to find out? He kept repeating it until I wished I had become Muslim only that day.", "Did you tear his heart in order to find out whether it had professed or not"),
      difficulty: 4,
      questions: [
        { q: "What did the man say before Usamah struck him?", a: "La ilaha illallah", wrong: ["I surrender my camel", "Spare my tribe", "Nothing"], why: "He said: there is no god but Allah." },
        { q: "What is the lesson for us?", a: "Only Allah knows the heart", wrong: ["Guess people's hearts", "Trust nobody", "Words never matter"], why: "Did you open his heart to find out?" },
        { q: "The Prophet ﷺ said it only once.", tf: false, why: "He kept repeating it to Usamah." }
      ]
    },
    {
      slug: "from-arafah",
      title: "Riding behind the Prophet ﷺ",
      line: "On Hajj, Usamah rode behind the Prophet ﷺ from Arafah.",
      facts: ["It was the Farewell Hajj.", "Usamah rode behind him from Arafah to Muzdalifah.", "Al-Fadl rode behind him from Muzdalifah to Mina."],
      source: hadith("bukhari", "1544", "Ibn Abbas", "Sahih", "Usamah rode behind the Prophet ﷺ from Arafah to Muzdalifah, then Al-Fadl rode behind him from Muzdalifah to Mina, and he kept saying the talbiyah.", "Usama rode behind … Messenger"),
      difficulty: 3,
      questions: [
        { q: "Where did Usamah ride behind the Prophet ﷺ?", a: "From Arafah to Muzdalifah", wrong: ["From Makkah to Taif", "From Madinah to Uhud", "From Mina to Yemen"], why: "Usamah rode behind him from Arafah to Muzdalifah." },
        { q: "Who rode behind him after Muzdalifah?", a: "Al-Fadl", wrong: ["Usamah again", "Abu Bakr", "Bilal"], why: "Al-Fadl rode from Muzdalifah to Mina." },
        { q: "The Prophet ﷺ kept saying the talbiyah.", tf: true, why: "He kept on reciting the talbiyah." }
      ]
    },
    {
      slug: "worthy-leader",
      title: "Worthy to lead",
      line: "Some doubted young Usamah as leader; the Prophet ﷺ defended him.",
      facts: ["The Prophet ﷺ made Usamah commander of an army.", "Some had also doubted his father Zayd as leader.", "He said both were worthy, and among the dearest to him."],
      source: hadith("bukhari", "3730", "Abdullah ibn Umar", "Sahih", "Some criticized Usamah's command. The Prophet ﷺ said: you criticized his father's command before. By Allah, he was worthy of it and among the dearest people to me, and this one is among the dearest to me after him.", "He was worthy of leadership"),
      difficulty: 4,
      questions: [
        { q: "What did some people do when Usamah was made leader?", a: "Criticized it", wrong: ["Ran away", "Made him king", "Gave him gold"], why: "Some people criticized his leadership." },
        { q: "Whose leadership was criticized before?", a: "His father Zayd's", wrong: ["Abu Bakr's", "Umar's", "Ali's"], why: "You used to criticize his father's leadership before." },
        { q: "The Prophet ﷺ said Zayd was worthy to lead.", tf: true, why: "By Allah, he was worthy of leadership." }
      ]
    },
    {
      slug: "eighteen",
      title: "A leader at eighteen",
      line: "Usamah was eighteen when the Prophet ﷺ made him a commander.",
      facts: ["The army was going to Sham", "Umar and the senior Companions were in it", "Some objected because he was young"],
      source: siyar(2, 500, "Usamah ibn Zayd", "Adh-Dhahabi: when the Prophet ﷺ put Usamah in command of that army, he was eighteen years old.", "كان عمره ثماني عشرة سنة"),
      difficulty: 2,
      questions: [
        { q: "How old was Usamah when he was made commander?", a: "Eighteen", wrong: ["Thirty", "Fifty", "Ten"], why: "Adh-Dhahabi: he was eighteen years old." },
        { q: "Who was in the army Usamah led, says adh-Dhahabi?", a: "Umar and the senior Companions", wrong: ["Only young boys", "Only the Ansar", "No one from Makkah"], source: siyar(2, 497, "Usamah ibn Zayd", "The beloved of the Messenger of Allah ﷺ, his freed man and the son of his freed man. His kunya was Abu Zayd; it is also said Abu Muhammad. The Prophet ﷺ made him leader of an army to raid Sham, with Umar and the senior Companions in it. It had not set out when the Messenger of Allah ﷺ passed away, so Abu Bakr hurried to send them, and they raided Ubna near al-Balqa. Abu Hurairah, Ibn Abbas, Urwah ibn az-Zubayr, Ata and his sons Hasan and Muhammad narrated from him.", "وفي الجيش عمر والكبار"), why: "In the army were Umar and the senior Companions." },
        { q: "Where was Usamah's army sent to raid?", a: "Sham", wrong: ["Yemen", "Persia", "Abyssinia"], source: siyar(2, 497, "Usamah ibn Zayd", "The beloved of the Messenger of Allah ﷺ, his freed man and the son of his freed man. His kunya was Abu Zayd; it is also said Abu Muhammad. The Prophet ﷺ made him leader of an army to raid Sham, with Umar and the senior Companions in it. It had not set out when the Messenger of Allah ﷺ passed away, so Abu Bakr hurried to send them, and they raided Ubna near al-Balqa. Abu Hurairah, Ibn Abbas, Urwah ibn az-Zubayr, Ata and his sons Hasan and Muhammad narrated from him.", "استعمله النبي -صلى الله عليه وسلم- على جيش لغزو الشام"), why: "He made him leader of an army to raid Sham." }
      ]
    },
    {
      slug: "a-silent-dua",
      title: "A dua without words",
      line: "In his last illness he ﷺ raised his hands over Usamah.",
      facts: ["Usamah came back into Madinah", "The Prophet ﷺ could not speak", "He placed his hands on Usamah, then raised them"],
      source: hadith("tirmidhi", "3817", "Usamah ibn Zayd", "Hasan", "Usamah said: when the Messenger of Allah ﷺ became very ill, I came in to him and he could not speak. He began placing his hands on me and raising them, so I knew he was making dua for me.", "so I knew he was supplicating for me"),
      difficulty: 3,
      questions: [
        { q: "What did the ill Prophet ﷺ do with his hands over Usamah?", a: "Placed them on him, then raised them", wrong: ["Waved him away", "Pointed to the door", "Wrote a letter"], why: "He began to place his hands on me and raise them." },
        { q: "What did Usamah understand from it?", a: "He was making dua for him", wrong: ["He wanted water", "He was angry", "He wanted him to leave"], why: "So I knew he was supplicating for me." },
        { q: "The Prophet ﷺ could not speak at that time.", tf: true, why: "He was unable to speak because of weakness." }
      ]
    },
    {
      slug: "most-beloved",
      title: "The army to Sham",
      line: "Usamah led the army to Sham, loved by the Prophet ﷺ.",
      facts: ["The army was being sent to Sham, toward the Romans.", "People spoke about Usamah leading it.", "The Prophet ﷺ said: he is most beloved of people to me."],
      source: hadith("bukhari", "4468", "Abdullah ibn Umar", "Sahih", "The Prophet ﷺ made Usamah commander of the army to Sham. When people spoke about him, he said: I have heard what you said about Usamah; he is the most beloved of people to me.", "he is the most beloved of all people to me"),
      difficulty: 4,
      questions: [
        { q: "Where was Usamah's army going?", a: "Sham", wrong: ["Yemen", "Persia", "Egypt"], why: "The troops were sent to Syria, called Sham." },
        { q: "What did the Prophet ﷺ say about Usamah?", a: "He is most beloved to me", wrong: ["He is too young", "Send someone else", "He must stay home"], why: "He is the most beloved of all people to me." },
        { q: "Being young stopped Usamah from leading.", tf: false, why: "The Prophet ﷺ made him commander." }
      ]
    },
    {
      slug: "abu-bakr-sends-the-army",
      title: "Abu Bakr sends the army",
      line: "After he ﷺ passed away, Abu Bakr hurried to send Usamah's army.",
      facts: ["The army had not left when he ﷺ died", "Abu Bakr would not hold it back", "They raided Ubna near al-Balqa"],
      source: siyar(2, 497, "Usamah ibn Zayd", "The beloved of the Messenger of Allah ﷺ, his freed man and the son of his freed man. His kunya was Abu Zayd; it is also said Abu Muhammad. The Prophet ﷺ made him leader of an army to raid Sham, with Umar and the senior Companions in it. It had not set out when the Messenger of Allah ﷺ passed away, so Abu Bakr hurried to send them, and they raided Ubna near al-Balqa. Abu Hurairah, Ibn Abbas, Urwah ibn az-Zubayr, Ata and his sons Hasan and Muhammad narrated from him.", "فبادر الصديق ببعثهم، فأغاروا على أبنى"),
      difficulty: 3,
      questions: [
        { q: "Who sent Usamah's army after the Prophet ﷺ passed away?", a: "Abu Bakr", wrong: ["Umar", "Ali", "Khalid"], why: "As-Siddiq hurried to send them." },
        { q: "Where did Usamah's army raid?", a: "Ubna, near al-Balqa", wrong: ["Khaybar", "Ta'if", "Hunayn"], why: "They raided Ubna, in the area of al-Balqa." },
        { q: "Usamah's army had left before the Prophet ﷺ passed away.", tf: false, why: "It had not set out when he ﷺ passed away." }
      ]
    },
    {
      slug: "peace-on-you-o-leader",
      title: "\"Peace be on you, O leader\"",
      line: "Umar always greeted Usamah: peace be on you, O leader.",
      facts: ["Umar had been in Usamah's army", "He said: you were my leader when he ﷺ died", "It is reported from more than one way"],
      source: siyar(2, 501, "Usamah ibn Zayd", "Aishah said: the Messenger of Allah ﷺ wanted to wipe Usamah's nose, and I said: let me do it. He said: O Aishah, love him, for I love him. And from more than one way, from Umar: he never met Usamah without saying: peace be on you, O leader, and the mercy of Allah; the Messenger of Allah ﷺ passed away while you were my leader.", "السلام عليك أيها الأمير ورحمة الله"),
      difficulty: 3,
      questions: [
        { q: "How did Umar greet Usamah every time?", a: "Peace be on you, O leader", wrong: ["Peace be on you, O boy", "Welcome, servant", "Hello, son of Zayd"], why: "He never met him without saying: peace be on you, O leader." },
        { q: "Why did Umar call Usamah: O leader?", a: "Usamah was his leader when he ﷺ died", wrong: ["Usamah was caliph", "Usamah was older", "Usamah was his teacher"], source: siyar(2, 501, "Usamah ibn Zayd", "Aishah said: the Messenger of Allah ﷺ wanted to wipe Usamah's nose, and I said: let me do it. He said: O Aishah, love him, for I love him. And from more than one way, from Umar: he never met Usamah without saying: peace be on you, O leader, and the mercy of Allah; the Messenger of Allah ﷺ passed away while you were my leader.", "وأنت علي أمير"), why: "The Messenger of Allah ﷺ passed away while you were my leader." },
        { q: "Umar greeted Usamah this way only once.", tf: false, why: "He never met him without saying it." }
      ]
    },
    {
      slug: "monday-and-thursday",
      title: "Monday and Thursday",
      line: "Usamah asked why he ﷺ fasted Monday and Thursday.",
      facts: ["He ﷺ said: deeds are shown to Allah on them", "He liked to be fasting when they are shown", "Usamah kept this fast even when old"],
      source: hadith("nasai", "2358", "Usamah ibn Zayd", "Hasan Sahih", "Usamah said: you fast two days, Monday and Thursday. He ﷺ said: those are two days in which deeds are shown to the Lord of the worlds, and I like my deeds to be shown when I am fasting.", "Those are two days in which deeds are shown to the Lord of the worlds"),
      difficulty: 3,
      questions: [
        { q: "Which two days did Usamah ask about?", a: "Monday and Thursday", wrong: ["Friday and Saturday", "Sunday and Wednesday", "Tuesday and Friday"], why: "I said: Monday and Thursday." },
        { q: "What happens on Monday and Thursday, he ﷺ told Usamah?", a: "Deeds are shown to Allah", wrong: ["Markets open", "Rain falls", "Armies march"], why: "Deeds are shown to the Lord of the worlds." },
        { q: "How did he ﷺ like his deeds to be shown?", a: "While he was fasting", wrong: ["While he slept", "While travelling", "While eating"], why: "I like my deeds to be shown when I am fasting." }
      ]
    },
    {
      slug: "his-son-muhammad",
      title: "He would have loved him",
      line: "Ibn Umar said of Usamah's son: he ﷺ would have loved him.",
      facts: ["Ibn Umar saw a man in the mosque", "He was told: that is Muhammad ibn Usamah", "Ibn Umar lowered his head"],
      source: hadith("bukhari", "3734", "Abdullah ibn Dinar", "Sahih", "Ibn Umar saw a man in the mosque and was told: he is Muhammad ibn Usamah. Ibn Umar lowered his head and said: if the Messenger of Allah ﷺ had seen him, he would have loved him.", "bowed his head and dug the earth with his hands and then, said"),
      difficulty: 4,
      questions: [
        { q: "Who was the man Ibn Umar saw in the mosque?", a: "Muhammad, Usamah's son", wrong: ["Usamah himself", "Ali's son", "A stranger from Yemen"], why: "He is Muhammad ibn Usamah." },
        { q: "What did Ibn Umar say about Usamah's son?", a: "The Prophet ﷺ would have loved him", wrong: ["He looks like Umar", "He should leave", "He is a poet"], why: "If the Messenger of Allah ﷺ had seen him, he would have loved him." },
        { q: "Ibn Umar lowered his head when he heard the man's name.", tf: true, why: "He bowed his head and dug the earth with his hands." }
      ]
    },
    {
      slug: "what-he-narrated",
      title: "118 hadith",
      line: "Usamah has 118 hadith in the Musnad of Baqi.",
      facts: ["Fifteen are in both al-Bukhari and Muslim", "Abu Hurairah and Ibn Abbas narrated from him", "So did his sons Hasan and Muhammad"],
      source: siyar(2, 507, "Usamah ibn Zayd", "In the Musnad of Baqi he has 118 hadith; 15 are in both al-Bukhari and Muslim, one in al-Bukhari alone and two in Muslim alone. Az-Zuhri: Usamah died at al-Jurf. Al-Maqburi: I was at Usamah's funeral, and Ibn Umar said: hurry with the beloved of the Messenger of Allah ﷺ before the sun rises. Ibn Sa'd: he died late in the caliphate of Mu'awiyah.", "مائة وثمانية عشر حديثا"),
      difficulty: 4,
      questions: [
        { q: "How many of Usamah's hadith are in the Musnad of Baqi?", a: "118", wrong: ["18", "1,018", "8"], why: "One hundred and eighteen hadith." },
        { q: "How many of them are in both al-Bukhari and Muslim?", a: "Fifteen", wrong: ["Fifty", "One", "One hundred"], source: siyar(2, 507, "Usamah ibn Zayd", "In the Musnad of Baqi he has 118 hadith; 15 are in both al-Bukhari and Muslim, one in al-Bukhari alone and two in Muslim alone. Az-Zuhri: Usamah died at al-Jurf. Al-Maqburi: I was at Usamah's funeral, and Ibn Umar said: hurry with the beloved of the Messenger of Allah ﷺ before the sun rises. Ibn Sa'd: he died late in the caliphate of Mu'awiyah.", "منها في البخاري ومسلم: خمسة عشر"), why: "Fifteen are in both al-Bukhari and Muslim." },
        { q: "Which Companions narrated from Usamah?", a: "Abu Hurairah and Ibn Abbas", wrong: ["Abu Jahl and Utbah", "No one", "Only his sons"], source: siyar(2, 497, "Usamah ibn Zayd", "The beloved of the Messenger of Allah ﷺ, his freed man and the son of his freed man. His kunya was Abu Zayd; it is also said Abu Muhammad. The Prophet ﷺ made him leader of an army to raid Sham, with Umar and the senior Companions in it. It had not set out when the Messenger of Allah ﷺ passed away, so Abu Bakr hurried to send them, and they raided Ubna near al-Balqa. Abu Hurairah, Ibn Abbas, Urwah ibn az-Zubayr, Ata and his sons Hasan and Muhammad narrated from him.", "حدث عنه: أبو هريرة، وابن عباس"), why: "Abu Hurairah, Ibn Abbas and others narrated from him." }
      ]
    },
    {
      slug: "hurry-with-the-beloved",
      title: "Hurry with the beloved",
      line: "Ibn Umar at his funeral: hurry with the Prophet's ﷺ beloved.",
      facts: ["He died at al-Jurf, near Madinah", "It was late in Mu'awiyah's caliphate", "Ibn Umar said: before the sun rises"],
      source: siyar(2, 507, "Usamah ibn Zayd", "In the Musnad of Baqi he has 118 hadith; 15 are in both al-Bukhari and Muslim, one in al-Bukhari alone and two in Muslim alone. Az-Zuhri: Usamah died at al-Jurf. Al-Maqburi: I was at Usamah's funeral, and Ibn Umar said: hurry with the beloved of the Messenger of Allah ﷺ before the sun rises. Ibn Sa'd: he died late in the caliphate of Mu'awiyah.", "عجلوا بحب رسول الله قبل أن تطلع الشمس"),
      difficulty: 4,
      questions: [
        { q: "What did Ibn Umar say at Usamah's funeral?", a: "Hurry with the beloved of the Messenger ﷺ", wrong: ["Wait until night", "Bury him in Sham", "Do not pray over him"], why: "Hurry with the beloved of the Messenger of Allah ﷺ before the sun rises." },
        { q: "Where did Usamah die, says az-Zuhri?", a: "Al-Jurf", wrong: ["Damascus", "Kufa", "Makkah"], source: siyar(2, 507, "Usamah ibn Zayd", "In the Musnad of Baqi he has 118 hadith; 15 are in both al-Bukhari and Muslim, one in al-Bukhari alone and two in Muslim alone. Az-Zuhri: Usamah died at al-Jurf. Al-Maqburi: I was at Usamah's funeral, and Ibn Umar said: hurry with the beloved of the Messenger of Allah ﷺ before the sun rises. Ibn Sa'd: he died late in the caliphate of Mu'awiyah.", "قال الزهري: مات أسامة بالجرف"), why: "Az-Zuhri: Usamah died at al-Jurf." },
        { q: "When did Usamah die, says Ibn Sa'd?", a: "Late in the caliphate of Mu'awiyah", wrong: ["In Abu Bakr's time", "In Umar's time", "Before Badr"], source: siyar(2, 507, "Usamah ibn Zayd", "In the Musnad of Baqi he has 118 hadith; 15 are in both al-Bukhari and Muslim, one in al-Bukhari alone and two in Muslim alone. Az-Zuhri: Usamah died at al-Jurf. Al-Maqburi: I was at Usamah's funeral, and Ibn Umar said: hurry with the beloved of the Messenger of Allah ﷺ before the sun rises. Ibn Sa'd: he died late in the caliphate of Mu'awiyah.", "مات في آخر خلافة معاوية"), why: "Ibn Sa'd: he died late in the caliphate of Mu'awiyah." }
      ]
    }
  ]
};

const HAMZAH: DeepUnit = {
  key: "hamzah",
  topicId: "sahabah",
  branchId: "sahabi-hamzah-ibn-abdul-muttalib",
  branch: { title: "Hamzah ibn Abdul-Muttalib", description: "The brave uncle of the Prophet ﷺ, a hero of Badr, martyred at Uhud." },
  name: "Hamzah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "uncle-and-brother",
      title: "Uncle and foster brother",
      line: "Hamzah was the Prophet's ﷺ uncle and his foster brother.",
      facts: ["Hamzah was the son of Abdul-Muttalib, the Prophet's ﷺ grandfather.", "He and the Prophet ﷺ were nursed by the same woman.", "So the Prophet ﷺ called him his foster brother."],
      source: hadith("bukhari", "2645", "Ibn Abbas", "Sahih", "The Prophet ﷺ said about Hamzah's daughter: she is not lawful for me, for foster ties count like blood ties; she is the daughter of my foster brother.", "She is the daughter of my foster brother"),
      difficulty: 2,
      questions: [
        { q: "What did the Prophet ﷺ call Hamzah besides uncle?", a: "His foster brother", wrong: ["His teacher", "His servant", "His neighbor"], why: "She is the daughter of my foster brother." },
        { q: "Who was Hamzah's father?", a: "Abdul-Muttalib", wrong: ["Abu Talib", "Abu Lahab", "Harithah"], why: "He is Hamzah ibn Abdul-Muttalib." },
        { q: "Foster ties count like blood ties for marriage.", tf: true, why: "Foster relations are treated like blood relations." }
      ]
    },
    {
      slug: "his-name",
      title: "The lion of Allah",
      line: "Hamzah was called the lion of Allah, and Abu Umarah.",
      facts: ["He was of Quraysh, from Banu Hashim", "His kunyas were Abu Umarah and Abu Ya'la", "He was a man of Badr and a martyr"],
      source: siyar(1, 172, "Hamzah", "Adh-Dhahabi: the imam, the hero, the lion of Allah, Abu Umarah and Abu Ya'la, of Quraysh and Banu Hashim, from Makkah then Madinah, a man of Badr and a martyr; the uncle of the Messenger of Allah ﷺ and his brother by nursing. Ibn Ishaq: when Hamzah became Muslim, Quraysh knew the Messenger of Allah ﷺ was now protected, and they held back from some of what they did to him. Ali: the Messenger of Allah ﷺ said: call Hamzah. That day Hamzah met Utbah ibn Rabi'ah in single combat and overcame him.", "الضرغام، أسد الله، أبو عمارة"),
      difficulty: 1,
      questions: [
        { q: "What title does adh-Dhahabi give Hamzah?", a: "The lion of Allah", wrong: ["The sword of Allah", "The trusted one", "The truthful one"], why: "The hero, the lion of Allah, Abu Umarah." },
        { q: "Which kunya was Hamzah known by?", a: "Abu Umarah", wrong: ["Abu Hafs", "Abu Turab", "Abu Bakr"], why: "Adh-Dhahabi names him Abu Umarah and Abu Ya'la." },
        { q: "Which clan of Quraysh was Hamzah from?", a: "Banu Hashim", wrong: ["Banu Makhzum", "Banu Umayyah", "Banu Taym"], source: siyar(1, 172, "Hamzah", "Adh-Dhahabi: the imam, the hero, the lion of Allah, Abu Umarah and Abu Ya'la, of Quraysh and Banu Hashim, from Makkah then Madinah, a man of Badr and a martyr; the uncle of the Messenger of Allah ﷺ and his brother by nursing. Ibn Ishaq: when Hamzah became Muslim, Quraysh knew the Messenger of Allah ﷺ was now protected, and they held back from some of what they did to him. Ali: the Messenger of Allah ﷺ said: call Hamzah. That day Hamzah met Utbah ibn Rabi'ah in single combat and overcame him.", "القرشي، الهاشمي، المكي، ثم المدني"), why: "Of Quraysh, of Hashim, from Makkah, then Madinah." },
        { q: "Hamzah was both a man of Badr and a martyr.", tf: true, source: siyar(1, 172, "Hamzah", "Adh-Dhahabi: the imam, the hero, the lion of Allah, Abu Umarah and Abu Ya'la, of Quraysh and Banu Hashim, from Makkah then Madinah, a man of Badr and a martyr; the uncle of the Messenger of Allah ﷺ and his brother by nursing. Ibn Ishaq: when Hamzah became Muslim, Quraysh knew the Messenger of Allah ﷺ was now protected, and they held back from some of what they did to him. Ali: the Messenger of Allah ﷺ said: call Hamzah. That day Hamzah met Utbah ibn Rabi'ah in single combat and overcame him.", "البدري، الشهيد"), why: "Adh-Dhahabi calls him the Badri, the martyr." }
      ]
    },
    {
      slug: "quraysh-held-back",
      title: "A shield in Makkah",
      line: "When Hamzah became Muslim, Quraysh held back.",
      facts: ["Quraysh knew the Prophet ﷺ was now protected", "They knew Hamzah would stand by him", "So they stopped some of their harm"],
      source: siyar(1, 172, "Hamzah", "Adh-Dhahabi: the imam, the hero, the lion of Allah, Abu Umarah and Abu Ya'la, of Quraysh and Banu Hashim, from Makkah then Madinah, a man of Badr and a martyr; the uncle of the Messenger of Allah ﷺ and his brother by nursing. Ibn Ishaq: when Hamzah became Muslim, Quraysh knew the Messenger of Allah ﷺ was now protected, and they held back from some of what they did to him. Ali: the Messenger of Allah ﷺ said: call Hamzah. That day Hamzah met Utbah ibn Rabi'ah in single combat and overcame him.", "لما أسلم حمزة علمت قريش أن رسول الله"),
      difficulty: 2,
      questions: [
        { q: "When Hamzah became Muslim, what did Quraysh understand?", a: "The Prophet ﷺ was now protected", wrong: ["Hamzah would leave Makkah", "Islam would soon end", "Hamzah wanted to rule"], why: "Quraysh knew the Messenger of Allah ﷺ was now protected." },
        { q: "What did Quraysh do after Hamzah became Muslim?", a: "Held back from some of their harm", wrong: ["Made Hamzah their leader", "Left Makkah", "Asked for a treaty"], source: siyar(1, 172, "Hamzah", "Adh-Dhahabi: the imam, the hero, the lion of Allah, Abu Umarah and Abu Ya'la, of Quraysh and Banu Hashim, from Makkah then Madinah, a man of Badr and a martyr; the uncle of the Messenger of Allah ﷺ and his brother by nursing. Ibn Ishaq: when Hamzah became Muslim, Quraysh knew the Messenger of Allah ﷺ was now protected, and they held back from some of what they did to him. Ali: the Messenger of Allah ﷺ said: call Hamzah. That day Hamzah met Utbah ibn Rabi'ah in single combat and overcame him.", "فكفوا عن بعض ما كانوا ينالون منه"), why: "They held back from some of what they used to do to him." },
        { q: "Who reports how Quraysh changed when Hamzah became Muslim?", a: "Ibn Ishaq", wrong: ["Al-Waqidi", "Ibn Sa'd", "Az-Zubayr"], why: "Ibn Ishaq said: when Hamzah became Muslim, Quraysh knew." },
        { q: "Quraysh became harsher on the Prophet ﷺ after Hamzah's Islam.", tf: false, why: "They held back from some of their harm." }
      ]
    },
    {
      slug: "red-camel",
      title: "Call Hamzah",
      line: "At Badr the Prophet ﷺ said: call Hamzah.",
      facts: ["Ali was told: call Hamzah", "Hamzah met Utbah ibn Rabi'ah in single combat", "Hamzah overcame him"],
      source: siyar(1, 172, "Hamzah", "Adh-Dhahabi: the imam, the hero, the lion of Allah, Abu Umarah and Abu Ya'la, of Quraysh and Banu Hashim, from Makkah then Madinah, a man of Badr and a martyr; the uncle of the Messenger of Allah ﷺ and his brother by nursing. Ibn Ishaq: when Hamzah became Muslim, Quraysh knew the Messenger of Allah ﷺ was now protected, and they held back from some of what they did to him. Ali: the Messenger of Allah ﷺ said: call Hamzah. That day Hamzah met Utbah ibn Rabi'ah in single combat and overcame him.", "فبارز يومئذ حمزة عتبة، فقتله"),
      difficulty: 2,
      questions: [
        { q: "At Badr, whom did the Prophet ﷺ tell Ali to call?", a: "Hamzah", wrong: ["Abu Bakr", "Az-Zubayr", "Sa'd"], source: siyar(1, 172, "Hamzah", "Adh-Dhahabi: the imam, the hero, the lion of Allah, Abu Umarah and Abu Ya'la, of Quraysh and Banu Hashim, from Makkah then Madinah, a man of Badr and a martyr; the uncle of the Messenger of Allah ﷺ and his brother by nursing. Ibn Ishaq: when Hamzah became Muslim, Quraysh knew the Messenger of Allah ﷺ was now protected, and they held back from some of what they did to him. Ali: the Messenger of Allah ﷺ said: call Hamzah. That day Hamzah met Utbah ibn Rabi'ah in single combat and overcame him.", "ناد حمزة"), why: "The Messenger of Allah ﷺ said to me: call Hamzah." },
        { q: "Whom did Hamzah face in single combat at Badr?", a: "Utbah ibn Rabi'ah", wrong: ["Abu Jahl", "Umayyah ibn Khalaf", "Abu Sufyan"], why: "That day Hamzah dueled Utbah and overcame him." },
        { q: "Who tells of the call to Hamzah at Badr?", a: "Ali", wrong: ["Abu Hurairah", "Anas", "Ibn Umar"], why: "Harithah ibn Mudarrib narrates it from Ali." },
        { q: "Utbah won the duel against Hamzah.", tf: false, why: "Hamzah dueled Utbah and overcame him." }
      ]
    },
    {
      slug: "duel-at-badr",
      title: "The duel at Badr",
      line: "At Badr, Hamzah stepped out first to fight in single combat.",
      facts: ["Hamzah, Ali and Ubaydah faced three leaders of Quraysh.", "They faced Utbah, Shaybah and Al-Walid.", "Allah revealed 22:19 about these two sides."],
      quote: quranQuote(22, 19),
      source: hadith("bukhari", "3969", "Abu Dharr", "Sahih", "Abu Dharr swore that the ayah 'these two opponents dispute about their Lord' came down about those who fought at Badr: Hamzah, Ali and Ubaydah ibn al-Harith against Utbah, Shaybah and Al-Walid.", "namely, Hamza"),
      difficulty: 3,
      questions: [
        { q: "Who stepped out with Hamzah at Badr?", a: "Ali and Ubaydah", wrong: ["Abu Bakr and Umar", "Zayd and Usamah", "Bilal and Anas"], why: "Hamzah, Ali and Ubaydah ibn al-Harith." },
        { q: "Which ayah came down about them?", a: "22:19", wrong: ["2:255", "112:1", "3:92"], why: "These two opponents dispute about their Lord, 22:19." },
        { q: "Hamzah stayed away from Badr.", tf: false, why: "He was among the first to fight at Badr." }
      ]
    },
    {
      slug: "wahshi-the-slave",
      title: "The slave with the spear",
      line: "Wahshi was a slave promised freedom for Hamzah.",
      facts: ["He belonged to Jubayr ibn Mut'im", "Jubayr's uncle Tu'aymah fell at Badr", "Wahshi seldom missed with his spear"],
      source: hadith("bukhari", "4072", "Wahshi ibn Harb", "Sahih", "Hamzah had killed Tu'aymah ibn Adiyy at Badr, so my master Jubayr ibn Mut'im said to me: if you kill Hamzah in revenge for my uncle, you will be free.", "my master, Jubair bin Mut`im said to me"),
      difficulty: 2,
      questions: [
        { q: "Whose slave was Wahshi?", a: "Jubayr ibn Mut'im", wrong: ["Abu Sufyan", "Abu Jahl", "Safwan ibn Umayyah"], why: "My master, Jubayr ibn Mut'im, said to me." },
        { q: "Whose death at Badr made Jubayr want revenge?", a: "His uncle Tu'aymah", wrong: ["His father", "His brother", "His son"], why: "Hamzah killed Tu'aymah ibn Adiyy at Badr." },
        { q: "What kind of fighter was Wahshi?", a: "A spear thrower who seldom missed", wrong: ["A swordsman", "An archer on horseback", "A wrestler"], source: siyar(1, 175, "Hamzah", "Wahshi: Jubayr said: if you strike down Hamzah, you are free. I was a man of the spear and seldom missed. I saw Hamzah among the people like a grey camel. When Makkah was opened I fled to Ta'if, and thought of going to Sham or Yemen, until a man said: by Allah, Muhammad does not put to death anyone who enters his religion.", "وكنت صاحب حربة أرمي، قلما أخطئ بها"), why: "I was a man of the spear, and I seldom missed." },
        { q: "Wahshi was promised his freedom.", tf: true, why: "If you kill Hamzah for my uncle, you are free." }
      ]
    },
    {
      slug: "aynayn",
      title: "The year of Aynayn",
      line: "They marched out in the year of Aynayn, near Uhud.",
      facts: ["Aynayn is a mountain below Uhud", "A valley lies between them", "Siba' then called for a duel"],
      source: siyar(1, 178, "Hamzah", "Ja'far ibn Amr: we went to Sham and asked about Wahshi; he was in the shade of his palace. Ubaydullah wore his turban so that Wahshi saw only his eyes and feet. Wahshi said: I know that Adiyy ibn al-Khiyar had a boy in Makkah and I carried him to his nurse; I can almost see your feet. Aynayn is a mountain below Uhud, with a valley between them.", "وعينون: جبل تحت أحد، بينه وبين أحد واد"),
      difficulty: 3,
      questions: [
        { q: "What is Aynayn?", a: "A mountain below Uhud", wrong: ["A well in Badr", "A town in Yemen", "A gate of Makkah"], why: "Aynayn is a mountain below Uhud." },
        { q: "What lies between Aynayn and Uhud?", a: "A valley", wrong: ["A river", "A market", "A wall"], why: "Between it and Uhud is a valley." },
        { q: "Who called out for a duel before Hamzah answered?", a: "Siba'", wrong: ["Utbah", "Wahshi", "Khalid"], source: siyar(1, 178, "Hamzah", "Ja'far ibn Amr: we went to Sham and asked about Wahshi; he was in the shade of his palace. Ubaydullah wore his turban so that Wahshi saw only his eyes and feet. Wahshi said: I know that Adiyy ibn al-Khiyar had a boy in Makkah and I carried him to his nurse; I can almost see your feet. Aynayn is a mountain below Uhud, with a valley between them.", "قال سباع: هل من مبارز؟"), why: "Siba' said: is there anyone to duel?" },
        { q: "Aynayn is a mountain near Badr.", tf: false, why: "Aynayn is a mountain below Uhud." }
      ]
    },
    {
      slug: "grey-camel",
      title: "Like a grey camel",
      line: "At Uhud, Hamzah moved through the ranks like a grey camel.",
      facts: ["Wahshi watched for Hamzah", "He looked like a grey camel among the people", "Nothing stood before his sword"],
      source: siyar(1, 175, "Hamzah", "Wahshi: Jubayr said: if you strike down Hamzah, you are free. I was a man of the spear and seldom missed. I saw Hamzah among the people like a grey camel. When Makkah was opened I fled to Ta'if, and thought of going to Sham or Yemen, until a man said: by Allah, Muhammad does not put to death anyone who enters his religion.", "مثل الجمل الأورق"),
      difficulty: 3,
      questions: [
        { q: "What did Hamzah look like among the people at Uhud, Wahshi said?", a: "A grey camel", wrong: ["A black horse", "A lion cub", "A tall palm"], why: "I saw him among the people like a grey camel." },
        { q: "What was Wahshi doing when the armies met at Uhud?", a: "Looking for Hamzah", wrong: ["Guarding the camp", "Carrying water", "Holding a banner"], source: siyar(1, 175, "Hamzah", "Wahshi: Jubayr said: if you strike down Hamzah, you are free. I was a man of the spear and seldom missed. I saw Hamzah among the people like a grey camel. When Makkah was opened I fled to Ta'if, and thought of going to Sham or Yemen, until a man said: by Allah, Muhammad does not put to death anyone who enters his religion.", "وخرجت أنظر حمزة"), why: "I took my spear and went out looking for Hamzah." },
        { q: "Who came at Hamzah before Wahshi could?", a: "Siba' of Khuza'ah", wrong: ["Ikrimah", "Abu Sufyan", "Amr ibn al-As"], source: siyar(1, 175, "Hamzah", "Wahshi: Jubayr said: if you strike down Hamzah, you are free. I was a man of the spear and seldom missed. I saw Hamzah among the people like a grey camel. When Makkah was opened I fled to Ta'if, and thought of going to Sham or Yemen, until a man said: by Allah, Muhammad does not put to death anyone who enters his religion.", "إذ تقدمني إليه سباع بن عبد العزى الخزاعي"), why: "Siba' ibn Abd al-Uzza al-Khuza'i went ahead of me to him." },
        { q: "Wahshi says Hamzah fought bravely at Uhud.", tf: true, why: "Like a grey camel, nothing stood before his sword." }
      ]
    },
    {
      slug: "lion-at-uhud",
      title: "Bravery at Uhud",
      line: "At Uhud, Hamzah bravely answered a challenge to a duel.",
      facts: ["An enemy fighter called out for a duel.", "Hamzah stepped out and asked: do you challenge Allah and His Messenger?", "Hamzah defeated him."],
      source: hadith("bukhari", "4072", "Wahshi ibn Harb", "Sahih", "At Uhud, Siba' called for a duel. Hamzah came out and said: do you challenge Allah and His Messenger? and he defeated him.", "the one who circumcises other ladies! Do you challenge Allah and His"),
      difficulty: 3,
      questions: [
        { q: "What did Hamzah say to the challenger?", a: "Do you challenge Allah and His Messenger?", wrong: ["I give up", "Let us make peace", "Wait for tomorrow"], why: "Do you challenge Allah and His Apostle?" },
        { q: "Who won the duel?", a: "Hamzah", wrong: ["Siba'", "Nobody", "It was stopped"], why: "Hamzah attacked and defeated him." },
        { q: "Hamzah was a brave fighter.", tf: true, why: "He stepped out to answer the challenge." }
      ]
    },
    {
      slug: "martyr",
      title: "Martyred at Uhud",
      line: "Hamzah was martyred at Uhud by Wahshi's spear.",
      facts: ["Wahshi was a slave promised freedom if he killed Hamzah.", "He hid behind a rock and threw his spear.", "Hamzah fell as a martyr at Uhud."],
      source: hadith("bukhari", "4072", "Wahshi ibn Harb", "Sahih", "My master promised me freedom if I killed Hamzah. At Uhud I hid behind a rock and, when he came near, I threw my spear and he died.", "I hid myself under a rock"),
      difficulty: 3,
      questions: [
        { q: "Who killed Hamzah?", a: "Wahshi", wrong: ["Abu Jahl", "Abu Sufyan", "Khalid"], why: "Wahshi threw his spear at him." },
        { q: "What was Wahshi promised?", a: "His freedom", wrong: ["A palace", "A sword", "A camel race"], why: "If you kill Hamzah, you will be set free." },
        { q: "In which battle was Hamzah martyred?", a: "Uhud", wrong: ["Badr", "Khaybar", "Tabuk"], why: "He was killed at the battle of Uhud." }
      ]
    },
    {
      slug: "no-one-weeps",
      title: "Hamzah has no one to weep",
      line: "But Hamzah has no one to weep for him, he ﷺ said.",
      facts: ["Women of Abd al-Ashhal wept for their dead", "Then the Ansar women wept for Hamzah", "Then he ﷺ told them to go home"],
      source: hadith("ibnmajah", "1591", "Ibn Umar", "Hasan", "Coming back from Uhud, the Prophet ﷺ heard the women of Abd al-Ashhal weeping for their dead and said: but there is no one to weep for Hamzah. The women of the Ansar then wept for Hamzah. He woke and said: tell them to go home, and not to wail for anyone who dies after this day.", "But there is no one to weep for Hamzah"),
      difficulty: 3,
      questions: [
        { q: "Whose women did he ﷺ hear weeping after Uhud?", a: "Banu Abd al-Ashhal", wrong: ["Banu Hashim", "Banu Najjar", "Banu Zuhrah"], why: "He passed by women of Abd al-Ashhal weeping for their dead." },
        { q: "What did the Prophet ﷺ say about Hamzah then?", a: "He has no one to weep for him", wrong: ["He will be buried in Makkah", "He was the bravest", "He is in Paradise"], why: "But there is no one to weep for Hamzah." },
        { q: "What did he ﷺ tell the women when he woke?", a: "Go home and stop wailing", wrong: ["Weep louder", "Stay all night", "Come to the grave"], why: "Tell them to go home and not to weep for anyone after this day." },
        { q: "Hamzah had many relatives in Madinah to weep for him.", tf: false, why: "He was a man of Makkah; he ﷺ said no one wept for him." }
      ]
    },
    {
      slug: "the-shroud",
      title: "One short cloak",
      line: "Hamzah's shroud was one short striped cloak.",
      facts: ["Covering his head left his feet bare", "Covering his feet left his head bare", "They covered his feet with plants"],
      source: siyar(1, 177, "Hamzah", "Anas: on the day of Uhud the Messenger of Allah ﷺ stood by Hamzah. He was shrouded in a striped cloak: when his head was covered his feet showed, and when his feet were covered his head showed. He gathered two and three in one grave and asked which had more Quran, and put him first.", "وكفن في نمرة، إذا خمر رأسه بدت رجلاه"),
      difficulty: 3,
      questions: [
        { q: "What was Hamzah shrouded in?", a: "A short striped cloak", wrong: ["Three white sheets", "Fine silk", "His armor"], why: "He was shrouded in a namirah, a striped cloak." },
        { q: "When the cloak covered his head, what happened?", a: "His feet showed", wrong: ["It tore", "It was enough", "His hands showed"], why: "When his head was covered his feet showed." },
        { q: "How did they cover Hamzah's feet?", a: "With plants", wrong: ["With sand", "With a second cloak", "With leather"], source: siyar(1, 179, "Hamzah", "Wahshi: after the Prophet ﷺ died and Musaylimah rose, I said: I will go out to him, perhaps I can make up for Hamzah. A man stood in a gap in a wall like a grey camel. Musa ibn Uqbah: Hamzah was buried in the striped cloak he had on; when it was pulled to his head his feet showed, so they covered his feet with plants.", "فغطوا قدميه بشيء من الشجر"), why: "They covered his feet with some plants." },
        { q: "Hamzah was buried in rich, long cloth.", tf: false, why: "His cloak was too short to cover him." }
      ]
    },
    {
      slug: "two-cloths",
      title: "Safiyyah's two cloths",
      line: "His sister Safiyyah brought two cloths for Hamzah.",
      facts: ["A man of the Ansar lay beside Hamzah", "They would not pick the better cloth for Hamzah", "Lots were drawn, one cloth each"],
      source: siyar(1, 183, "Hamzah", "Urwah: on the day of Uhud Safiyyah came with two cloths for Hamzah. Beside Hamzah lay a man of the Ansar, and they did not want to choose the better cloth for Hamzah, so lots were drawn, and each was shrouded in one cloth. Ibn Abbas: the Prophet ﷺ said: when your brothers fell at Uhud, Allah put their souls inside green birds that drink from the rivers of Paradise.", "جاءت صفية يوم أحد معها ثوبان لحمزة"),
      difficulty: 3,
      questions: [
        { q: "Who brought two cloths for Hamzah at Uhud?", a: "Safiyyah, his sister", wrong: ["Fatimah", "Aishah", "Umm Salamah"], why: "Safiyyah came on the day of Uhud with two cloths for Hamzah." },
        { q: "Whom did the Prophet ﷺ send to hold Safiyyah back?", a: "Az-Zubayr", wrong: ["Ali", "Abu Bakr", "Talhah"], source: siyar(1, 183, "Hamzah", "Urwah: on the day of Uhud Safiyyah came with two cloths for Hamzah. Beside Hamzah lay a man of the Ansar, and they did not want to choose the better cloth for Hamzah, so lots were drawn, and each was shrouded in one cloth. Ibn Abbas: the Prophet ﷺ said: when your brothers fell at Uhud, Allah put their souls inside green birds that drink from the rivers of Paradise.", "فبعث إليها الزبير يحبسها"), why: "He sent az-Zubayr to hold her back." },
        { q: "Who lay beside Hamzah when Safiyyah came?", a: "A man of the Ansar", wrong: ["Mus'ab ibn Umayr", "His son", "Wahshi"], source: siyar(1, 183, "Hamzah", "Urwah: on the day of Uhud Safiyyah came with two cloths for Hamzah. Beside Hamzah lay a man of the Ansar, and they did not want to choose the better cloth for Hamzah, so lots were drawn, and each was shrouded in one cloth. Ibn Abbas: the Prophet ﷺ said: when your brothers fell at Uhud, Allah put their souls inside green birds that drink from the rivers of Paradise.", "وكان إلى جنب حمزة قتيل من الأنصار"), why: "Beside Hamzah lay one of the Ansar." },
        { q: "How were the two cloths shared?", a: "By drawing lots", wrong: ["Both to Hamzah", "Both to the Ansari", "By age"], source: siyar(1, 183, "Hamzah", "Urwah: on the day of Uhud Safiyyah came with two cloths for Hamzah. Beside Hamzah lay a man of the Ansar, and they did not want to choose the better cloth for Hamzah, so lots were drawn, and each was shrouded in one cloth. Ibn Abbas: the Prophet ﷺ said: when your brothers fell at Uhud, Allah put their souls inside green birds that drink from the rivers of Paradise.", "فأسهموا بينهما"), why: "Lots were drawn: each was shrouded in one cloth." },
        { q: "They gave Hamzah the better cloth because he was the Prophet's ﷺ uncle.", tf: false, why: "They disliked choosing for Hamzah and drew lots." }
      ]
    },
    {
      slug: "two-in-a-grave",
      title: "The most Quran first",
      line: "The martyrs were buried two to a grave, Quran first.",
      facts: ["He ﷺ asked who knew more Quran", "That one went first into the grave", "I will be a witness over these, he ﷺ said"],
      source: hadith("bukhari", "1343", "Jabir ibn Abdullah", "Sahih", "The Prophet ﷺ put every two martyrs of Uhud in one cloth and asked which knew more Quran, and put him first in the grave. He said: I will be a witness over these on the Day of Resurrection. They were buried with their blood, not washed, and not prayed over.", "Which of them had (knew) more of the Qur’an?"),
      difficulty: 3,
      questions: [
        { q: "How did he ﷺ choose who went first into the grave?", a: "Who knew more Quran", wrong: ["Who was older", "Who fought longest", "Who was richer"], why: "Which of them knew more of the Quran?" },
        { q: "What did he ﷺ say over the martyrs of Uhud?", a: "I will be a witness over these", wrong: ["Wash them well", "Take them to Makkah", "Bury them apart"], source: hadith("bukhari", "1343", "Jabir ibn Abdullah", "Sahih", "He said: I will be a witness over these on the Day of Resurrection.", "I will be a witness on these on the Day of Resurrection"), why: "I will be a witness on these on the Day of Resurrection." },
        { q: "How were Hamzah and the other martyrs of Uhud buried?", a: "With their blood, unwashed", wrong: ["Washed three times", "In new white cloth", "One by one"], source: hadith("bukhari", "1343", "Jabir ibn Abdullah", "Sahih", "He ordered them buried with their blood; they were not washed.", "He ordered them to be buried with their blood on their bodies"), why: "He ordered them to be buried with their blood, unwashed." },
        { q: "Two martyrs could share one cloth at Uhud.", tf: true, why: "He gathered every two martyrs of Uhud in one cloth." }
      ]
    },
    {
      slug: "green-birds",
      title: "Souls in green birds",
      line: "The souls of Uhud's martyrs live in green birds.",
      facts: ["They drink from the rivers of Paradise", "They rest in lamps of gold under the Throne", "Allah sent down 3:169 about them"],
      source: hadith("abudawud", "2520", "Ibn Abbas", "Hasan", "When your brothers fell at Uhud, Allah put their souls in green birds that go to the rivers of Paradise, eat its fruit and rest in lamps of gold in the shade of the Throne. They asked who would tell their brothers, and Allah said: I will tell them, and sent down: do not think those killed in Allah's way are dead.", "Allah put their spirits in the crops of green birds"),
      difficulty: 3,
      quote: quranQuote(3, 169),
      questions: [
        { q: "Where did Allah put the souls of the martyrs of Uhud?", a: "In green birds", wrong: ["In white clouds", "In the stars", "Under the earth"], why: "Allah put their spirits in green birds." },
        { q: "Where do the green birds of the martyrs rest?", a: "In lamps of gold under the Throne", wrong: ["On the mountain of Uhud", "In the trees of Makkah", "On the Kaaba"], source: hadith("abudawud", "2520", "Ibn Abbas", "Hasan", "They rest in lamps of gold in the shade of the Throne.", "nestle in lamps of gold in the shade of the Throne"), why: "They nestle in lamps of gold in the shade of the Throne." },
        { q: "Which ayah came down about the martyrs in green birds?", a: "3:169", wrong: ["2:154", "9:111", "33:23"], why: "Do not think those killed in Allah's way are dead, 3:169." },
        { q: "The martyrs asked who would tell their brothers, and Allah said: I will.", tf: true, why: "Allah Most High said: I shall tell them about you." }
      ]
    },
    {
      slug: "foot-of-the-mountain",
      title: "I wish I had stayed with them",
      line: "He ﷺ wished he had stayed with Uhud's martyrs.",
      facts: ["He ﷺ remembered the people of Uhud", "At the foot of the mountain they lay", "Jabir reports his words"],
      source: siyar(1, 184, "Hamzah", "Jabir: when the Messenger of Allah ﷺ mentioned the people of Uhud he said: by Allah, I wish I had been left with my companions at the foot of the mountain.", "لوددت أني غودرت مع أصحاب فحص الجبل"),
      difficulty: 4,
      questions: [
        { q: "What did he ﷺ wish when he remembered the people of Uhud?", a: "To have stayed with them", wrong: ["To fight Quraysh again", "To move to Makkah", "To build a mosque there"], why: "I wish I had been left with my companions at the foot of the mountain." },
        { q: "Where did he ﷺ say his companions were left?", a: "At the foot of the mountain", wrong: ["By the well of Badr", "In al-Baqi", "At Quba"], why: "With the companions at the foot of the mountain." },
        { q: "Which Companion reports his ﷺ wish?", a: "Jabir ibn Abdullah", wrong: ["Anas", "Ibn Abbas", "Abu Sa'id"], why: "Abd ar-Rahman ibn Jabir from his father Jabir." },
        { q: "He ﷺ meant he wished he had fallen with them.", tf: true, source: siyar(1, 184, "Hamzah", "Jabir: when the Messenger of Allah ﷺ mentioned the people of Uhud he said: by Allah, I wish I had been left with my companions at the foot of the mountain.", "يقول: قتلت معهم"), why: "Meaning: that I had fallen with them." }
      ]
    },
    {
      slug: "remembered",
      title: "Remembered with tears",
      line: "Abdur-Rahman ibn Awf wept remembering Hamzah.",
      facts: ["Abdur-Rahman was given food while fasting.", "He said: Hamzah was martyred, and he was better than me.", "He feared his reward had come in this world, and wept."],
      source: hadith("bukhari", "4045", "Sa'd ibn Ibrahim", "Sahih", "Food was brought to Abdur-Rahman ibn Awf while he was fasting. He said: Mus'ab was martyred and he was better than me; Hamzah was martyred and he was better than me. Then wealth was given to us; we fear our reward came early. He wept and left the food.", "Hamza was martyred and he was better than … Then worldly wealth was bestowed upon us"),
      difficulty: 4,
      questions: [
        { q: "Who wept remembering Hamzah?", a: "Abdur-Rahman ibn Awf", wrong: ["Abu Jahl", "Wahshi", "Abu Lahab"], why: "Abdur-Rahman wept and left the food." },
        { q: "What did he say about Hamzah?", a: "He was better than me", wrong: ["He was weak", "He was rich", "He was a trader"], why: "Hamzah was martyred and he was better than I." },
        { q: "Abdur-Rahman was fasting at the time.", tf: true, why: "The meal came while he was fasting." }
      ]
    },
    {
      slug: "hamzahs-daughter",
      title: "Hamzah's little daughter",
      line: "His daughter followed, calling: uncle, uncle!",
      facts: ["Ali, Ja'far and Zayd each asked for her", "He ﷺ gave her to her mother's sister", "The aunt is like the mother, he ﷺ said"],
      source: hadith("bukhari", "4251", "Al-Bara ibn Azib", "Sahih", "Leaving Makkah after the Umrah, the daughter of Hamzah followed calling: uncle, uncle! Ali, Zayd and Ja'far each asked for her. The Prophet ﷺ gave her to her aunt and said: the aunt is like the mother.", "The aunt is of the same status as the mother"),
      difficulty: 3,
      questions: [
        { q: "What did Hamzah's daughter call as the Prophet ﷺ left Makkah?", a: "Uncle, uncle!", wrong: ["Father, father!", "Wait for me!", "Take me home!"], source: hadith("bukhari", "4251", "Al-Bara ibn Azib", "Sahih", "The daughter of Hamzah followed him calling: O uncle, O uncle!", "the daughter of Hamza followed him shouting \"O Uncle, O Uncle!\""), why: "The daughter of Hamzah followed him shouting: O uncle, O uncle!" },
        { q: "Which three men asked to raise her?", a: "Ali, Ja'far and Zayd", wrong: ["Abu Bakr, Umar and Uthman", "Al-Abbas, Aqil and Ali", "Talhah, Zubayr and Sa'd"], why: "Ali, Zayd and Ja'far quarreled about her." },
        { q: "To whom did he ﷺ give Hamzah's daughter?", a: "Her mother's sister", wrong: ["Ali", "Zayd", "Her grandmother"], why: "He gave her to her aunt, the wife of Ja'far." },
        { q: "What did he ﷺ say about a mother's sister?", a: "She is like the mother", wrong: ["She is like a guest", "She comes last", "She has no share"], why: "The aunt is of the same status as the mother." },
        { q: "Zayd said she was the daughter of his brother.", tf: true, source: hadith("bukhari", "4251", "Al-Bara ibn Azib", "Sahih", "Zayd said: she is the daughter of my brother.", "She is the daughter of my brother"), why: "Zayd said: she is the daughter of my brother." }
      ]
    },
    {
      slug: "wahshi-flees",
      title: "Wahshi runs to Ta'if",
      line: "When Makkah was opened, Wahshi fled to Ta'if.",
      facts: ["He thought of Sham or Yemen", "The wide earth felt narrow to him", "A man said: he forgives whoever enters Islam"],
      source: siyar(1, 175, "Hamzah", "Wahshi: Jubayr said: if you strike down Hamzah, you are free. I was a man of the spear and seldom missed. I saw Hamzah among the people like a grey camel. When Makkah was opened I fled to Ta'if, and thought of going to Sham or Yemen, until a man said: by Allah, Muhammad does not put to death anyone who enters his religion.", "فلما افتتح رسول الله -صلى الله عليه وسلم- مكة هربت إلى الطائف"),
      difficulty: 3,
      questions: [
        { q: "Where did Wahshi flee when Makkah was opened?", a: "Ta'if", wrong: ["Madinah", "Abyssinia", "Persia"], why: "When the Messenger ﷺ opened Makkah, I fled to Ta'if." },
        { q: "Which lands did Wahshi think of running to?", a: "Sham or Yemen", wrong: ["Egypt or Iraq", "Rome or Persia", "Bahrain or Oman"], source: siyar(1, 175, "Hamzah", "Wahshi: Jubayr said: if you strike down Hamzah, you are free. I was a man of the spear and seldom missed. I saw Hamzah among the people like a grey camel. When Makkah was opened I fled to Ta'if, and thought of going to Sham or Yemen, until a man said: by Allah, Muhammad does not put to death anyone who enters his religion.", "وقلت ألحق بالشام، أو اليمن"), why: "I said: I will go to Sham, or Yemen, or some land." },
        { q: "What did a man tell the worried Wahshi?", a: "He does not put to death anyone who enters his religion", wrong: ["Hide in the mountains", "Pay a ransom", "Go to the king of Rome"], why: "By Allah, Muhammad does not put to death anyone who enters his religion." },
        { q: "Wahshi felt safe and calm in Ta'if.", tf: false, source: siyar(1, 175, "Hamzah", "Wahshi: Jubayr said: if you strike down Hamzah, you are free. I was a man of the spear and seldom missed. I saw Hamzah among the people like a grey camel. When Makkah was opened I fled to Ta'if, and thought of going to Sham or Yemen, until a man said: by Allah, Muhammad does not put to death anyone who enters his religion.", "ضاقت علي الأرض بما رحبت"), why: "The earth, wide as it was, became narrow for me." }
      ]
    },
    {
      slug: "wahshi-returns",
      title: "Wahshi comes to Islam",
      line: "Years later, Wahshi came to the Prophet ﷺ as a Muslim.",
      facts: ["Wahshi came with the delegation of Taif.", "The Prophet ﷺ asked: can you keep your face from me?", "Wahshi later fought Musaylimah the liar to make amends."],
      source: hadith("bukhari", "4072", "Wahshi ibn Harb", "Sahih", "I came to the Prophet ﷺ with the people of Taif. He asked: are you Wahshi, who killed Hamzah? Then he said: can you hide your face from me? Later I went out against Musaylimah to make amends for Hamzah.", "Can you hide your face from me"),
      difficulty: 4,
      questions: [
        { q: "What did the Prophet ﷺ ask Wahshi?", a: "Can you hide your face from me?", wrong: ["Leave Arabia now", "Pay a fine", "Fight me"], why: "Can you hide your face from me?" },
        { q: "Whom did Wahshi later fight to make amends?", a: "Musaylimah the liar", wrong: ["Abu Bakr", "The Persians only", "Hamzah's family"], why: "He went out to Musaylimah to make amends for killing Hamzah." },
        { q: "Wahshi came with the delegation of Taif.", tf: true, why: "He went out with the messengers of Taif to the Prophet ﷺ." }
      ]
    },
    {
      slug: "years-later",
      title: "Praying for them at the end",
      line: "Before his death he ﷺ prayed for Uhud's martyrs.",
      facts: ["He ﷺ prayed over them as over the dead", "Then he climbed the minbar", "Adh-Dhahabi: a few days before he ﷺ died"],
      source: siyar(1, 181, "Hamzah", "Adh-Dhahabi: in the two Sahihs, from Uqbah, the Prophet ﷺ prayed over the dead of Uhud as he prayed over the dead. This was a few days before his own death.", "فهذا كان قبل موته بأيام"),
      difficulty: 4,
      questions: [
        { q: "When did he ﷺ pray over the martyrs of Uhud as over the dead?", a: "A few days before his death", wrong: ["The day of Uhud", "A year after Uhud", "On the day of Badr"], why: "Adh-Dhahabi: this was a few days before his death." },
        { q: "Which Companion reports that prayer?", a: "Uqbah ibn Amir", wrong: ["Jabir", "Anas", "Abu Sa'id"], source: siyar(1, 181, "Hamzah", "Adh-Dhahabi: in the two Sahihs, from Uqbah, the Prophet ﷺ prayed over the dead of Uhud as he prayed over the dead. This was a few days before his own death.", "صلى على قتلى أحد صلاته على الميت"), why: "In the two Sahihs, from the hadith of Uqbah." },
        { q: "What did he ﷺ say he feared for his people after him?", a: "Competing for the world", wrong: ["Going back to idols", "Losing the Quran", "Leaving Madinah"], source: hadith("bukhari", "1344", "Uqbah ibn Amir", "Sahih", "He prayed over the martyrs of Uhud, then went up the minbar and said: I do not fear that you will worship others with Allah after me, but I fear you will compete for the world.", "I am afraid that you will fight with one another for the worldly things"), why: "I fear that you will compete with one another for worldly things." },
        { q: "He ﷺ said he feared his people would go back to idols.", tf: false, why: "I am not afraid that you will worship others along with Allah." }
      ]
    },
    {
      slug: "best-and-worst",
      title: "The same spear",
      line: "Wahshi took the same spear out against Musaylimah.",
      facts: ["He went out with the Muslims to Yamamah", "A man of the Ansar struck too", "Allah knows which of us felled him, he said"],
      source: siyar(1, 176, "Hamzah", "Wahshi came to Madinah. The Prophet ﷺ said: Wahshi? Sit and tell me how you struck Hamzah. Then he said: hide your face from me. When the Muslims went out to Musaylimah, I went with the same spear. If I struck him, I struck down the best of people after the Messenger ﷺ and the worst of people.", "خرجت معهم بحربتي التي قتلت بها حمزة"),
      difficulty: 4,
      questions: [
        { q: "Which spear did Wahshi carry against Musaylimah?", a: "The one that struck Hamzah", wrong: ["A new spear from Abu Bakr", "Khalid's spear", "A borrowed sword"], why: "I went out with them with my spear, the one that struck Hamzah." },
        { q: "Who struck Musaylimah together with Wahshi?", a: "A man of the Ansar", wrong: ["Khalid ibn al-Walid", "Abu Dujanah's son", "A man of Quraysh"], source: siyar(1, 176, "Hamzah", "Wahshi came to Madinah. The Prophet ﷺ said: Wahshi? Sit and tell me how you struck Hamzah. Then he said: hide your face from me. When the Muslims went out to Musaylimah, I went with the same spear. If I struck him, I struck down the best of people after the Messenger ﷺ and the worst of people.", "وإذا رجل من الأنصار يريده من ناحية أخرى"), why: "A man of the Ansar was after him from the other side." },
        { q: "Wahshi said that if he struck down Musaylimah, he had struck whom?", a: "The best after the Prophet ﷺ and the worst of people", wrong: ["Two kings", "Two brothers", "Two strangers"], source: siyar(1, 176, "Hamzah", "Wahshi came to Madinah. The Prophet ﷺ said: Wahshi? Sit and tell me how you struck Hamzah. Then he said: hide your face from me. When the Muslims went out to Musaylimah, I went with the same spear. If I struck him, I struck down the best of people after the Messenger ﷺ and the worst of people.", "فقد قتلت خير الناس بعد رسول الله"), why: "I struck down the best of people after the Messenger ﷺ, and the worst of people." },
        { q: "Where did Wahshi see Musaylimah standing?", a: "In a gap in a wall", wrong: ["On a hill", "On a horse", "In a tent"], source: siyar(1, 179, "Hamzah", "Wahshi: after the Prophet ﷺ died and Musaylimah rose, I said: I will go out to him, perhaps I can make up for Hamzah. A man stood in a gap in a wall like a grey camel. Musa ibn Uqbah: Hamzah was buried in the striped cloak he had on; when it was pulled to his head his feet showed, so they covered his feet with plants.", "فإذا رجل قائم في ثلمة جدار"), why: "A man stood in a gap in a wall, like a grey camel." },
        { q: "Wahshi was sure that he alone felled Musaylimah.", tf: false, source: siyar(1, 176, "Hamzah", "Wahshi came to Madinah. The Prophet ﷺ said: Wahshi? Sit and tell me how you struck Hamzah. Then he said: hide your face from me. When the Muslims went out to Musaylimah, I went with the same spear. If I struck him, I struck down the best of people after the Messenger ﷺ and the worst of people.", "فربك أعلم أينا قتله"), why: "Your Lord knows best which of us felled him." }
      ]
    },
    {
      slug: "wahshi-in-hims",
      title: "The old man of Hims",
      line: "Years later, Wahshi told his story in Hims.",
      facts: ["Ja'far ibn Amr and Ubaydullah ibn Adiyy visited", "Ubaydullah showed only his eyes and feet", "Wahshi knew his feet from a baby"],
      source: siyar(1, 178, "Hamzah", "Ja'far ibn Amr: we went to Sham and asked about Wahshi; he was in the shade of his palace. Ubaydullah wore his turban so that Wahshi saw only his eyes and feet. Wahshi said: I know that Adiyy ibn al-Khiyar had a boy in Makkah and I carried him to his nurse; I can almost see your feet. Aynayn is a mountain below Uhud, with a valley between them.", "ما يرى وحشي إلا عينيه ورجليه"),
      difficulty: 4,
      questions: [
        { q: "In which town did Wahshi live in his old age?", a: "Hims", wrong: ["Damascus", "Kufa", "Ta'if"], source: siyar(1, 174, "Hamzah", "Ibn Umar: the Messenger of Allah ﷺ came back from Uhud and heard the women of Banu Abd al-Ashhal weeping for their dead. He said: but Hamzah has no one to weep for him. Ja'far ibn Amr: I went out with Ubaydullah ibn Adiyy in the time of Mu'awiyah, and we passed by Hims where Wahshi lived, and asked him how Hamzah fell. Wahshi said: I was the slave of Jubayr ibn Mut'im, whose uncle Tu'aymah fell at Badr.", "فمررنا بحمص، وكان وحشي بها"), why: "We passed by Hims, and Wahshi was there." },
        { q: "Who went with Ubaydullah ibn Adiyy to ask Wahshi?", a: "Ja'far ibn Amr", wrong: ["Ja'far ibn Abi Talib", "Abdullah ibn Umar", "Sulayman ibn Yasar"], source: siyar(1, 174, "Hamzah", "Ibn Umar: the Messenger of Allah ﷺ came back from Uhud and heard the women of Banu Abd al-Ashhal weeping for their dead. He said: but Hamzah has no one to weep for him. Ja'far ibn Amr: I went out with Ubaydullah ibn Adiyy in the time of Mu'awiyah, and we passed by Hims where Wahshi lived, and asked him how Hamzah fell. Wahshi said: I was the slave of Jubayr ibn Mut'im, whose uncle Tu'aymah fell at Badr.", "خرجت أنا وعبيد الله بن عدي بن الخيار"), why: "I went out with Ubaydullah ibn Adiyy ibn al-Khiyar." },
        { q: "How much of Ubaydullah could Wahshi see?", a: "Only his eyes and feet", wrong: ["Only his hands", "His whole face", "Only his beard"], why: "Wahshi saw only his eyes and his feet." },
        { q: "How did Wahshi know Ubaydullah?", a: "From his feet as a baby", wrong: ["From his voice", "From his sword", "From his camel"], source: siyar(1, 178, "Hamzah", "Ja'far ibn Amr: we went to Sham and asked about Wahshi; he was in the shade of his palace. Ubaydullah wore his turban so that Wahshi saw only his eyes and feet. Wahshi said: I know that Adiyy ibn al-Khiyar had a boy in Makkah and I carried him to his nurse; I can almost see your feet. Aynayn is a mountain below Uhud, with a valley between them.", "لكأني أنظر إلى قدميك"), why: "I carried him to his nurse; I can almost see your feet." },
        { q: "They asked Wahshi to tell how Hamzah fell.", tf: true, source: siyar(1, 178, "Hamzah", "Ja'far ibn Amr: we went to Sham and asked about Wahshi; he was in the shade of his palace. Ubaydullah wore his turban so that Wahshi saw only his eyes and feet. Wahshi said: I know that Adiyy ibn al-Khiyar had a boy in Makkah and I carried him to his nurse; I can almost see your feet. Aynayn is a mountain below Uhud, with a valley between them.", "ألا تخبرنا عن قتل حمزة؟"), why: "Will you not tell us how Hamzah was slain?" }
      ]
    }
  ]
};

const AMMAR: DeepUnit = {
  key: "ammar",
  topicId: "sahabah",
  branchId: "sahabi-ammar-ibn-yasir",
  branch: { title: "Ammar ibn Yasir", description: "One of the very first Muslims, called the pure and purified one." },
  name: "Ammar ibn Yasir",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "yemeni-roots",
      title: "A family from Yemen",
      line: "Ammar's father came to Makkah from Yemen.",
      facts: ["His kunya: Abu al-Yaqzan", "Freed client of Banu Makhzum", "His mother: Sumayyah"],
      source: siyar(1, 406, "Ammar ibn Yasir", "Adh-Dhahabi: Ammar ibn Yasir al-Ansi, the great imam, Abu al-Yaqzan, of Makkah, freed client of Banu Makhzum, one of the first forerunners and a man of Badr. His mother Sumayyah, freed slave of Banu Makhzum, was one of the great women Companions.", "أبو اليقظان العنسي"),
      difficulty: 1,
      questions: [
        { q: "What was Ammar's kunya?", a: "Abu al-Yaqzan", wrong: ["Abu Hafs", "Abu Sulayman", "Abu Abdullah"], why: "Adh-Dhahabi: the great imam, Abu al-Yaqzan al-Ansi." },
        { q: "Ammar was the freed client of which clan of Quraysh?", a: "Banu Makhzum", wrong: ["Banu Hashim", "Banu Umayyah", "Banu Zuhrah"], source: siyar(1, 406, "Ammar ibn Yasir", "Adh-Dhahabi: Ammar ibn Yasir al-Ansi, the great imam, Abu al-Yaqzan, of Makkah, freed client of Banu Makhzum, one of the first forerunners and a man of Badr. His mother Sumayyah, freed slave of Banu Makhzum, was one of the great women Companions.", "مولى بني مخزوم"), why: "Adh-Dhahabi: of Makkah, the freed client of Banu Makhzum." },
        { q: "Why did Ammar's father Yasir first come to Makkah?", a: "To look for a lost brother", wrong: ["To trade in dates", "To run from a war", "To serve at the Ka'bah"], source: siyar(1, 407, "Ammar ibn Yasir", "Ibn Sa'd: Ammar's father Yasir and his brothers al-Harith and Malik came from Yemen to Makkah looking for a lost brother. The two went back, but Yasir stayed and became the ally of Abu Hudhayfah of Makhzum, who married him to his slave girl Sumayyah. She bore him Ammar, and Abu Hudhayfah freed him. When Islam came, Ammar, his parents and his brother Abdullah became Muslim.", "يطلبون أخا لهم"), why: "Ibn Sa'd: Yasir and his brothers came from Yemen looking for a brother." },
        { q: "Who freed the baby Ammar?", a: "Abu Hudhayfah ibn al-Mughirah", wrong: ["Abu Bakr", "Abu Jahl", "Al-Abbas"], source: siyar(1, 407, "Ammar ibn Yasir", "Ibn Sa'd: Ammar's father Yasir and his brothers al-Harith and Malik came from Yemen to Makkah looking for a lost brother. The two went back, but Yasir stayed and became the ally of Abu Hudhayfah of Makhzum, who married him to his slave girl Sumayyah. She bore him Ammar, and Abu Hudhayfah freed him. When Islam came, Ammar, his parents and his brother Abdullah became Muslim.", "فأعتقه أبو حذيفة"), why: "Sumayyah bore him Ammar, and Abu Hudhayfah freed him." },
        { q: "Ammar's father, mother and brother Abdullah all became Muslim.", tf: true, source: siyar(1, 407, "Ammar ibn Yasir", "Ibn Sa'd: Ammar's father Yasir and his brothers al-Harith and Malik came from Yemen to Makkah looking for a lost brother. The two went back, but Yasir stayed and became the ally of Abu Hudhayfah of Makhzum, who married him to his slave girl Sumayyah. She bore him Ammar, and Abu Hudhayfah freed him. When Islam came, Ammar, his parents and his brother Abdullah became Muslim.", "أسلم عمار، وأبواه، وأخوه عبد الله"), why: "Ibn Sa'd: Ammar, his parents and his brother Abdullah became Muslim." }
      ]
    },
    {
      slug: "first-believers",
      title: "Among the first",
      line: "Ammar saw Islam when only a handful believed.",
      facts: ["Ammar was one of the earliest Muslims.", "He saw the Prophet ﷺ with only five slaves, two women and Abu Bakr.", "Those were all the Muslims at that time."],
      source: hadith("bukhari", "3660", "Ammar ibn Yasir", "Sahih", "I saw the Prophet ﷺ when there was none with him but five slaves, two women and Abu Bakr.", "there was none with him but five slaves, two women and Abu Bakr"),
      difficulty: 2,
      questions: [
        { q: "Who was with the Prophet ﷺ when Ammar saw him?", a: "Five slaves, two women and Abu Bakr", wrong: ["A big army", "All of Makkah", "Only Umar"], why: "There was none with him but five slaves, two women and Abu Bakr." },
        { q: "Ammar was one of the earliest Muslims.", tf: true, why: "He saw Islam when only a few believed." },
        { q: "How many Muslims were there then?", a: "Very few", wrong: ["Thousands", "Hundreds", "Nobody"], why: "Only a handful were with the Prophet ﷺ." }
      ]
    },
    {
      slug: "armor-in-the-sun",
      title: "Iron armor in the sun",
      line: "The idolaters put iron armor on them in the hot sun.",
      facts: ["Seven were first to show their Islam", "Ammar and his mother were two of them", "Allah guarded the Prophet ﷺ by his uncle"],
      source: siyar(1, 409, "Ammar ibn Yasir", "Ibn Mas'ud: the first to show their Islam were seven: the Messenger of Allah ﷺ, Abu Bakr, Ammar, his mother Sumayyah, Suhayb, Bilal and al-Miqdad. Allah guarded the Messenger ﷺ through his uncle and Abu Bakr through his people. The others the idolaters dressed in iron armor and left in the sun. Mujahid adds: Abu Jahl came cursing Sumayyah and stabbed her with his spear until he killed her, and she was the first woman martyr in Islam. Umar ibn al-Hakam: Ammar was made to suffer until he did not know what he was saying.", "فألبسهم المشركون أدراع الحديد"),
      difficulty: 2,
      questions: [
        { q: "Ibn Mas'ud counts the first to show their Islam openly. How many?", a: "Seven", wrong: ["Three", "Twelve", "Forty"], source: siyar(1, 409, "Ammar ibn Yasir", "Ibn Mas'ud: the first to show their Islam were seven: the Messenger of Allah ﷺ, Abu Bakr, Ammar, his mother Sumayyah, Suhayb, Bilal and al-Miqdad. Allah guarded the Messenger ﷺ through his uncle and Abu Bakr through his people. The others the idolaters dressed in iron armor and left in the sun. Mujahid adds: Abu Jahl came cursing Sumayyah and stabbed her with his spear until he killed her, and she was the first woman martyr in Islam. Umar ibn al-Hakam: Ammar was made to suffer until he did not know what he was saying.", "سبعة: رسول الله"), why: "Ibn Mas'ud: the first to show their Islam were seven." },
        { q: "Through whom did Allah guard Abu Bakr in those days?", a: "His people", wrong: ["His uncle", "His wealth", "His sword"], source: siyar(1, 409, "Ammar ibn Yasir", "Ibn Mas'ud: the first to show their Islam were seven: the Messenger of Allah ﷺ, Abu Bakr, Ammar, his mother Sumayyah, Suhayb, Bilal and al-Miqdad. Allah guarded the Messenger ﷺ through his uncle and Abu Bakr through his people. The others the idolaters dressed in iron armor and left in the sun. Mujahid adds: Abu Jahl came cursing Sumayyah and stabbed her with his spear until he killed her, and she was the first woman martyr in Islam. Umar ibn al-Hakam: Ammar was made to suffer until he did not know what he was saying.", "فمنعه الله بقومه"), why: "Abu Bakr: Allah guarded him through his people." },
        { q: "What did the idolaters put on Ammar and the others?", a: "Iron armor", wrong: ["Chains of gold", "Wet sheets", "Heavy crowns"], why: "They dressed them in iron armor and left them in the sun." },
        { q: "Where were they left in their iron armor?", a: "In the sun", wrong: ["In a well", "In a cave", "In the rain"], source: siyar(1, 409, "Ammar ibn Yasir", "Ibn Mas'ud: the first to show their Islam were seven: the Messenger of Allah ﷺ, Abu Bakr, Ammar, his mother Sumayyah, Suhayb, Bilal and al-Miqdad. Allah guarded the Messenger ﷺ through his uncle and Abu Bakr through his people. The others the idolaters dressed in iron armor and left in the sun. Mujahid adds: Abu Jahl came cursing Sumayyah and stabbed her with his spear until he killed her, and she was the first woman martyr in Islam. Umar ibn al-Hakam: Ammar was made to suffer until he did not know what he was saying.", "وصفدوهم في الشمس"), why: "They bound them in the sun." },
        { q: "Allah guarded the Prophet ﷺ from that harm through his uncle.", tf: true, source: siyar(1, 409, "Ammar ibn Yasir", "Ibn Mas'ud: the first to show their Islam were seven: the Messenger of Allah ﷺ, Abu Bakr, Ammar, his mother Sumayyah, Suhayb, Bilal and al-Miqdad. Allah guarded the Messenger ﷺ through his uncle and Abu Bakr through his people. The others the idolaters dressed in iron armor and left in the sun. Mujahid adds: Abu Jahl came cursing Sumayyah and stabbed her with his spear until he killed her, and she was the first woman martyr in Islam. Umar ibn al-Hakam: Ammar was made to suffer until he did not know what he was saying.", "فمنعه الله بعمه"), why: "The Messenger ﷺ: Allah guarded him through his uncle." }
      ]
    },
    {
      slug: "sumayyah",
      title: "His mother, the first martyr",
      line: "Ammar's mother Sumayyah was the first woman martyr in Islam.",
      facts: ["Abu Jahl killed her with his spear", "Mujahid reports it", "Ammar too was made to suffer"],
      source: siyar(1, 409, "Ammar ibn Yasir", "Ibn Mas'ud: the first to show their Islam were seven: the Messenger of Allah ﷺ, Abu Bakr, Ammar, his mother Sumayyah, Suhayb, Bilal and al-Miqdad. Allah guarded the Messenger ﷺ through his uncle and Abu Bakr through his people. The others the idolaters dressed in iron armor and left in the sun. Mujahid adds: Abu Jahl came cursing Sumayyah and stabbed her with his spear until he killed her, and she was the first woman martyr in Islam. Umar ibn al-Hakam: Ammar was made to suffer until he did not know what he was saying.", "فكانت أول شهيدة في الإسلام"),
      difficulty: 2,
      questions: [
        { q: "Mujahid: who was the first woman martyr in Islam?", a: "Sumayyah", wrong: ["Khadijah", "Umm Ayman", "Asma"], why: "She was the first woman martyr in Islam." },
        { q: "Who killed Ammar's mother Sumayyah?", a: "Abu Jahl", wrong: ["Umayyah ibn Khalaf", "Abu Lahab", "Utbah ibn Rabi'ah"], source: siyar(1, 409, "Ammar ibn Yasir", "Ibn Mas'ud: the first to show their Islam were seven: the Messenger of Allah ﷺ, Abu Bakr, Ammar, his mother Sumayyah, Suhayb, Bilal and al-Miqdad. Allah guarded the Messenger ﷺ through his uncle and Abu Bakr through his people. The others the idolaters dressed in iron armor and left in the sun. Mujahid adds: Abu Jahl came cursing Sumayyah and stabbed her with his spear until he killed her, and she was the first woman martyr in Islam. Umar ibn al-Hakam: Ammar was made to suffer until he did not know what he was saying.", "فجاء أبو جهل يشتم سمية"), why: "Abu Jahl came cursing Sumayyah and killed her." },
        { q: "Siyar 1/409: what weapon did Abu Jahl use on Sumayyah?", a: "His spear", wrong: ["A sword", "A rock", "An arrow"], source: siyar(1, 409, "Ammar ibn Yasir", "Ibn Mas'ud: the first to show their Islam were seven: the Messenger of Allah ﷺ, Abu Bakr, Ammar, his mother Sumayyah, Suhayb, Bilal and al-Miqdad. Allah guarded the Messenger ﷺ through his uncle and Abu Bakr through his people. The others the idolaters dressed in iron armor and left in the sun. Mujahid adds: Abu Jahl came cursing Sumayyah and stabbed her with his spear until he killed her, and she was the first woman martyr in Islam. Umar ibn al-Hakam: Ammar was made to suffer until he did not know what he was saying.", "وجعل يطعن بحربته"), why: "He stabbed her with his spear until he killed her." },
        { q: "Umar ibn al-Hakam: Ammar was made to suffer until what?", a: "He did not know what he was saying", wrong: ["He lost his sight", "He fled to Abyssinia", "He slept for a day"], source: siyar(1, 409, "Ammar ibn Yasir", "Ibn Mas'ud: the first to show their Islam were seven: the Messenger of Allah ﷺ, Abu Bakr, Ammar, his mother Sumayyah, Suhayb, Bilal and al-Miqdad. Allah guarded the Messenger ﷺ through his uncle and Abu Bakr through his people. The others the idolaters dressed in iron armor and left in the sun. Mujahid adds: Abu Jahl came cursing Sumayyah and stabbed her with his spear until he killed her, and she was the first woman martyr in Islam. Umar ibn al-Hakam: Ammar was made to suffer until he did not know what he was saying.", "كان عمار يعذب حتى لا يدري ما يقول"), why: "Ammar was made to suffer until he did not know what he said." },
        { q: "Sumayyah gave up Islam when they harmed her.", tf: false, why: "She was killed for her faith, the first woman martyr in Islam." }
      ]
    },
    {
      slug: "heart-at-rest",
      title: "A heart at rest with faith",
      line: "Forced to speak, Ammar kept his heart firm in faith.",
      facts: ["They forced him to say bad words", "His heart stayed at rest with faith", "Qatadah: 16:106 came about him"],
      source: siyar(1, 411, "Ammar ibn Yasir", "The idolaters took Ammar and did not let him go until he spoke ill of the Messenger of Allah ﷺ and spoke well of their gods. He came to the Prophet ﷺ, who asked: what is behind you? He said: evil, Messenger of Allah. He asked: how do you find your heart? He said: at rest with faith. He said: if they do it again, then do it again. Qatadah: except one who is forced (16:106) came down about Ammar.", "مطمئن بالإيمان"),
      quote: quranQuote(16, 106),
      difficulty: 3,
      questions: [
        { q: "Asked how he found his heart, what did Ammar say?", a: "At rest with faith", wrong: ["Full of doubt", "Angry at Quraysh", "Empty and lost"], why: "He said: at rest with faith." },
        { q: "If they forced him again, what did he ﷺ tell Ammar?", a: "Then do it again", wrong: ["Then leave Makkah", "Then fight them", "Then stay silent"], source: siyar(1, 411, "Ammar ibn Yasir", "The idolaters took Ammar and did not let him go until he spoke ill of the Messenger of Allah ﷺ and spoke well of their gods. He came to the Prophet ﷺ, who asked: what is behind you? He said: evil, Messenger of Allah. He asked: how do you find your heart? He said: at rest with faith. He said: if they do it again, then do it again. Qatadah: except one who is forced (16:106) came down about Ammar.", "فإن عادوا فعد"), why: "He said: if they do it again, then do it again." },
        { q: "Qatadah: which words of the Quran came down about Ammar?", a: "Except one who is forced", wrong: ["Turn not away those who call", "Woe to every slanderer", "The forerunners, the first"], source: siyar(1, 411, "Ammar ibn Yasir", "The idolaters took Ammar and did not let him go until he spoke ill of the Messenger of Allah ﷺ and spoke well of their gods. He came to the Prophet ﷺ, who asked: what is behind you? He said: evil, Messenger of Allah. He asked: how do you find your heart? He said: at rest with faith. He said: if they do it again, then do it again. Qatadah: except one who is forced (16:106) came down about Ammar.", "نزلت في عمار"), why: "Qatadah: except one who is forced came down about Ammar." },
        { q: "In 16:106, whose words of disbelief are not held against him?", a: "One forced, his heart at rest in faith", wrong: ["One who says them in anger", "One who says them as a joke", "One who says them to get rich"], why: "Except one who is forced while his heart is at rest with faith." },
        { q: "Ammar left Islam when he was forced to speak.", tf: false, why: "His heart stayed at rest with faith, and Allah excused him." }
      ]
    },
    {
      slug: "turn-not-away",
      title: "Do not send them away",
      line: "Quraysh scorned the poor believers, and Allah defended them.",
      facts: ["Sa'd: the ayah came about six of us", "Ammar, Bilal and Suhayb were among them", "Allah revealed 6:52"],
      source: hadith("ibnmajah", "4128", "Sa'd ibn Abi Waqqas", "Sahih (Al-Albani)", "Sa'd: the ayah came down about six of us: myself, Ibn Mas'ud, Suhayb, Ammar, al-Miqdad and Bilal. Quraysh said to the Messenger of Allah ﷺ: we do not want to sit with them, send them away. Then Allah revealed: and do not send away those who call on their Lord morning and evening, seeking His Face (6:52).", "This Verse was revealed concerning us six"),
      difficulty: 2,
      questions: [
        { q: "Ibn Majah 4128: the ayah came down about how many, says Sa'd?", a: "Six", wrong: ["Two", "Ten", "Seventy"], why: "Sa'd: this ayah came down about six of us." },
        { q: "Which of these was NOT among the six Sa'd named?", a: "Abu Bakr", wrong: ["Ammar", "Suhayb", "Bilal"], why: "The six: Sa'd, Ibn Mas'ud, Suhayb, Ammar, al-Miqdad and Bilal." },
        { q: "What did Quraysh want him ﷺ to do with the six?", a: "Send them away", wrong: ["Make them leaders", "Give them money", "Teach them first"], why: "Quraysh said: we do not want to sit with them, send them away." },
        { q: "Morning and evening, what were those believers seeking?", a: "His Face", wrong: ["Wealth", "Fame", "Power"], why: "They call on their Lord morning and evening, seeking His Face." },
        { q: "Allah told him ﷺ to keep the poor believers near.", tf: true, why: "Allah said: do not send away those who call on their Lord." }
      ]
    },
    {
      slug: "to-madinah",
      title: "Early to Madinah",
      line: "Ammar was among the first to reach Madinah.",
      facts: ["Mus'ab and Ibn Umm Maktum came first", "Then Ammar and Bilal", "Al-Bara saw them arrive"],
      source: hadith("bukhari", "3924", "Al-Bara ibn Azib", "Sahih", "Al-Bara: the first to come to us in Madinah were Mus'ab ibn Umayr and Ibn Umm Maktum. Then Ammar ibn Yasir and Bilal came to us.", "Then came to us `Ammar bin Yasir and Bilal"),
      difficulty: 1,
      questions: [
        { q: "Bukhari 3924: who came to Madinah with Ammar?", a: "Bilal", wrong: ["Umar", "Abu Bakr", "Uthman"], why: "Then Ammar ibn Yasir and Bilal came to us." },
        { q: "Al-Bara: who reached Madinah before Ammar?", a: "Mus'ab and Ibn Umm Maktum", wrong: ["Umar and his twenty", "Hamzah and Ali", "Abu Ubaydah and Khalid"], why: "The first to come were Mus'ab ibn Umayr and Ibn Umm Maktum." },
        { q: "Ammar was among the very last to reach Madinah.", tf: false, why: "He came early, right after Mus'ab and Ibn Umm Maktum." }
      ]
    },
    {
      slug: "two-bricks",
      title: "Two bricks at a time",
      line: "Building the mosque, Ammar carried two bricks at a time.",
      facts: ["The others carried one each", "He ﷺ wiped the dust off him", "Ammar sought refuge from trials"],
      source: hadith("bukhari", "447", "Abu Sa'id al-Khudri", "Sahih", "Abu Sa'id: we carried one brick at a time while Ammar carried two. The Prophet ﷺ saw him, began wiping the dust off him and said: may Allah have mercy on Ammar; he will call them to Paradise and they will call him to the Fire. Ammar said: I seek refuge with Allah from afflictions.", "We were carrying one adobe at a time while `Ammar was carrying two"),
      difficulty: 2,
      questions: [
        { q: "Bukhari 447: how many bricks did Ammar carry at a time?", a: "Two", wrong: ["One", "Four", "Ten"], why: "We carried one at a time, while Ammar carried two." },
        { q: "What did he ﷺ do when he saw the dusty Ammar?", a: "Wiped the dust off him", wrong: ["Told him to rest", "Gave him water", "Sent him home"], source: hadith("bukhari", "447", "Abu Sa'id al-Khudri", "Sahih", "Abu Sa'id: we carried one brick at a time while Ammar carried two. The Prophet ﷺ saw him, began wiping the dust off him and said: may Allah have mercy on Ammar; he will call them to Paradise and they will call him to the Fire. Ammar said: I seek refuge with Allah from afflictions.", "started removing the dust from his body"), why: "He began wiping the dust off him." },
        { q: "What were Ammar and the others building?", a: "The mosque", wrong: ["The trench", "A wall around Madinah", "A well"], why: "Abu Sa'id was telling of the building of the mosque." },
        { q: "Ammar would call them to Paradise. To what would they call him?", a: "The Fire", wrong: ["Wealth", "Their tribe", "A truce"], why: "He will call them to Paradise and they will call him to the Fire." },
        { q: "What did Ammar say when he heard it?", a: "I seek refuge with Allah from afflictions", wrong: ["I am ready to fight", "Who are they?", "Tell me their names"], source: hadith("bukhari", "447", "Abu Sa'id al-Khudri", "Sahih", "Abu Sa'id: we carried one brick at a time while Ammar carried two. The Prophet ﷺ saw him, began wiping the dust off him and said: may Allah have mercy on Ammar; he will call them to Paradise and they will call him to the Fire. Ammar said: I seek refuge with Allah from afflictions.", "I seek refuge with Allah from affliction"), why: "Ammar said: I seek refuge with Allah from afflictions." },
        { q: "Abu Sa'id carried two bricks at a time, like Ammar.", tf: false, why: "Abu Sa'id: we carried one at a time; Ammar carried two." }
      ]
    },
    {
      slug: "pure-one",
      title: "The pure and purified",
      line: "The Prophet ﷺ welcomed Ammar as the pure and purified one.",
      facts: ["Ammar asked permission to enter.", "The Prophet ﷺ said: let him in.", "He greeted him: welcome, the pure, the purified."],
      source: hadith("tirmidhi", "3798", "Ali ibn Abi Talib", "Sahih", "Ammar asked permission to come in to the Prophet ﷺ, who said: let him in; welcome to the pure one, the purified.", "greetings to the pure one, the purified"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ call Ammar?", a: "The pure and purified", wrong: ["The traveler", "The trader", "The poet"], why: "Greetings to the pure one, the purified." },
        { q: "Ammar asked permission before entering.", tf: true, why: "Ammar came seeking permission to enter." },
        { q: "Who narrated the welcome?", a: "Ali", wrong: ["Abu Jahl", "Wahshi", "Abu Sufyan"], why: "Ali narrated it." }
      ]
    },
    {
      slug: "filled-with-faith",
      title: "Faith to his bones",
      line: "The Prophet ﷺ said Ammar was filled with faith to his bones.",
      facts: ["Ali repeated it to welcome him", "Ibn Majah 147 reports it", "Nasa'i 5007 has it too"],
      source: hadith("ibnmajah", "147", "Hani ibn Hani", "Sahih (Al-Albani)", "Ammar came in to Ali, who said: welcome to the good and purified one. I heard the Messenger of Allah ﷺ say: Ammar is filled with faith to the top of his bones.", "up to the top of his bones"),
      difficulty: 2,
      questions: [
        { q: "Nasa'i 5007: what is Ammar's heart filled with?", a: "Faith", wrong: ["Fear", "Wealth", "Poetry"], source: hadith("nasai", "5007", "Amr ibn Shurahbil", "Sahih (Al-Albani)", "One of the Companions said: the Messenger of Allah ﷺ said: Ammar is filled with faith.", "heart overflows with Faith"), why: "He said: Ammar is filled with faith." },
        { q: "Ibn Majah 147: how far does Ammar's faith reach?", a: "To the top of his bones", wrong: ["Only to his tongue", "Only to his hands", "Halfway"], why: "Filled with faith to the top of his bones." },
        { q: "Who welcomed Ammar as the good and purified one in Ibn Majah 147?", a: "Ali", wrong: ["Umar", "Abu Bakr", "Uthman"], source: hadith("ibnmajah", "147", "Hani ibn Hani", "Sahih (Al-Albani)", "Ammar came in to Ali, who said: welcome to the good and purified one. I heard the Messenger of Allah ﷺ say: Ammar is filled with faith to the top of his bones.", "Welcome to the good and the purified"), why: "Ammar came in to Ali, who said: welcome to the good and purified one." },
        { q: "Ammar's faith stayed only on his tongue.", tf: false, why: "It reached to the top of his bones." }
      ]
    },
    {
      slug: "chose-the-better",
      title: "He chose the better one",
      line: "Given two choices, Ammar always took the better one.",
      facts: ["Aishah reports it", "The Prophet ﷺ said it of Ammar", "A sign of his good sense"],
      source: hadith("ibnmajah", "148", "Aishah", "Sahih (Al-Albani)", "Aishah: the Messenger of Allah ﷺ said: Ammar, whenever two things are put before him, he chooses the better of the two.", "no two things were shown to him but he chose the better of the two"),
      difficulty: 2,
      questions: [
        { q: "Ibn Majah 148: offered two things, which did Ammar choose?", a: "The better of the two", wrong: ["The easier for himself", "Neither of them", "The one the crowd chose"], why: "No two things were put before him but he chose the better." },
        { q: "Who reports in Ibn Majah 148 that Ammar chose the better?", a: "Aishah", wrong: ["Hafsah", "Umm Salamah", "Asma"], why: "Aishah reports what the Prophet ﷺ said of Ammar." },
        { q: "Ammar often chose the worse of two things.", tf: false, why: "He always chose the better of the two." }
      ]
    },
    {
      slug: "khalid-makes-peace",
      title: "Khalid makes peace",
      line: "Khalid was harsh with Ammar, then went to please him.",
      facts: ["The Prophet ﷺ defended Ammar", "Khalid went out to find him", "Ammar forgave him"],
      source: siyar(1, 415, "Ammar ibn Yasir", "Khalid ibn al-Walid: there were words between me and Ammar, and I was harsh with him. He complained of me to the Messenger of Allah ﷺ, who said: whoever is an enemy to Ammar, Allah is an enemy to him, and whoever hates Ammar, Allah hates him. I went out, and nothing was dearer to me than Ammar being pleased with me. I met him, and he was pleased.", "من عادى عمارا عاداه الله"),
      difficulty: 3,
      questions: [
        { q: "Siyar 1/415: who had harsh words with Ammar, then made peace?", a: "Khalid ibn al-Walid", wrong: ["Abu Sufyan", "Amr ibn al-As", "Sa'd ibn Abi Waqqas"], why: "Khalid: there were words between me and Ammar." },
        { q: "Whoever is an enemy to Ammar: what did he ﷺ say of him?", a: "Allah is an enemy to him", wrong: ["He is a hypocrite", "He must leave Madinah", "He must pay a fine"], why: "Whoever is an enemy to Ammar, Allah is an enemy to him." },
        { q: "After that, what did Khalid want most?", a: "That Ammar be pleased with him", wrong: ["To win the argument", "To leave Madinah", "A new command"], source: siyar(1, 415, "Ammar ibn Yasir", "Khalid ibn al-Walid: there were words between me and Ammar, and I was harsh with him. He complained of me to the Messenger of Allah ﷺ, who said: whoever is an enemy to Ammar, Allah is an enemy to him, and whoever hates Ammar, Allah hates him. I went out, and nothing was dearer to me than Ammar being pleased with me. I met him, and he was pleased.", "فما شيء أحب إلي من رضى عمار"), why: "Nothing was dearer to me than Ammar being pleased." },
        { q: "How did it end when Khalid found Ammar?", a: "Ammar was pleased with him", wrong: ["They never spoke again", "Ammar walked away", "They went to Umar"], source: siyar(1, 415, "Ammar ibn Yasir", "Khalid ibn al-Walid: there were words between me and Ammar, and I was harsh with him. He complained of me to the Messenger of Allah ﷺ, who said: whoever is an enemy to Ammar, Allah is an enemy to him, and whoever hates Ammar, Allah hates him. I went out, and nothing was dearer to me than Ammar being pleased with me. I met him, and he was pleased.", "فلقيته، فرضي"), why: "I met him, and he was pleased." },
        { q: "Khalid stayed angry with Ammar all his life.", tf: false, why: "Khalid went to find him, and Ammar was pleased." }
      ]
    },
    {
      slug: "two-faced",
      title: "Two tongues of fire",
      line: "Ammar passed on a warning against being two-faced.",
      facts: ["Two faces in this world", "Two tongues of fire on the Last Day", "Ammar narrated it"],
      source: hadith("abudawud", "4873", "Ammar ibn Yasir", "Sahih (Al-Albani)", "Ammar: the Prophet ﷺ said: whoever is two-faced in this world will have two tongues of fire on the Day of Resurrection.", "will have two tongues of fire on the Day of Resurrection"),
      difficulty: 2,
      questions: [
        { q: "Abu Dawud 4873: what will the two-faced person have?", a: "Two tongues of fire", wrong: ["Two faces of light", "Two books of deeds", "Two homes"], why: "He will have two tongues of fire on the Day of Resurrection." },
        { q: "When will the two-faced have two tongues of fire?", a: "On the Day of Resurrection", wrong: ["Only in the grave", "In this world", "Never"], why: "Two tongues of fire on the Day of Resurrection." },
        { q: "Who narrates the two-faced hadith in Abu Dawud 4873?", a: "Ammar ibn Yasir", wrong: ["Abu Hurayrah", "Anas ibn Malik", "Ibn Umar"], why: "Ammar narrates it from the Prophet ﷺ." },
        { q: "Being two-faced brings no warning in the hadith.", tf: false, why: "The two-faced will have two tongues of fire." }
      ]
    },
    {
      slug: "tayammum",
      title: "Rolling in the dust",
      line: "Ammar rolled in the dust, and learned the easy tayammum.",
      facts: ["On a journey Ammar needed a bath but had no water.", "He rolled on the ground like an animal, then prayed.", "The Prophet ﷺ showed him: strike the earth, wipe face and hands."],
      source: hadith("bukhari", "338", "Abd ar-Rahman ibn Abza", "Sahih", "Ammar reminded Umar that on a journey he rolled in the dust because there was no water. The Prophet ﷺ said: this would have been enough, and struck the earth lightly, blew off the dust and wiped his face and hands.", "It would have been sufficient for you to do like this"),
      difficulty: 3,
      questions: [
        { q: "Why did Ammar roll in the dust?", a: "There was no water", wrong: ["To play", "To hide", "To get warm"], why: "No water was available." },
        { q: "What did the Prophet ﷺ show him?", a: "Wipe face and hands after striking the earth", wrong: ["Roll in sand again", "Wait for rain", "Skip the prayer"], why: "He struck the earth and wiped his face and hands." },
        { q: "Without water, a Muslim can make tayammum.", tf: true, why: "The Prophet ﷺ taught Ammar how." }
      ]
    },
    {
      slug: "day-of-doubt",
      title: "The day of doubt",
      line: "Ammar taught not to fast the day of doubt.",
      facts: ["A roasted sheep was brought", "A man said: I am fasting", "Abu al-Qasim is the Prophet ﷺ"],
      source: hadith("tirmidhi", "686", "Silah ibn Zufar", "Sahih (Al-Albani)", "Silah ibn Zufar: we were with Ammar ibn Yasir when a roasted sheep was brought, and he said: eat. A man said: I am fasting. Ammar said: whoever fasts on the day of doubt has disobeyed Abu al-Qasim ﷺ.", "Whoever fasts on a day in which there is doubt"),
      difficulty: 3,
      questions: [
        { q: "Tirmidhi 686: what food was brought to Ammar?", a: "A roasted sheep", wrong: ["Bread and dates", "Milk and honey", "Barley soup"], why: "A roasted sheep was brought." },
        { q: "Fasting the day of doubt disobeys whom, said Ammar?", a: "Abu al-Qasim ﷺ", wrong: ["Umar", "The governor", "His tribe"], why: "Whoever fasts on the day of doubt has disobeyed Abu al-Qasim ﷺ." },
        { q: "What did Ammar tell the people to do with the sheep?", a: "Eat", wrong: ["Save it", "Give it away", "Wait for sunset"], why: "He said: eat." },
        { q: "Ammar praised the man who fasted on the day of doubt.", tf: false, why: "He said such a man has disobeyed Abu al-Qasim ﷺ." }
      ]
    },
    {
      slug: "the-scars",
      title: "The marks on his back",
      line: "Umar honored those who suffered for Islam, and Ammar most.",
      facts: ["Khabbab came to Umar", "He showed the marks on his back", "Only Ammar had more right to the seat"],
      source: hadith("ibnmajah", "153", "Abu Layla al-Kindi", "Sahih (Al-Albani)", "Khabbab came to Umar, who said: come near, for no one has more right to this seat than you, except Ammar. Then Khabbab began showing him the marks the idolaters had left on his back.", "no one deserves this meeting more than you"),
      difficulty: 3,
      questions: [
        { q: "Ibn Majah 153: who had more right to Umar's seat than Khabbab?", a: "Ammar", wrong: ["Bilal", "Suhayb", "Sa'd"], why: "No one has more right to this seat than you, except Ammar." },
        { q: "What did Khabbab show Umar?", a: "The marks of harm on his back", wrong: ["A letter from Makkah", "His sword from Badr", "A bag of gold"], why: "He began showing him the marks on his back." },
        { q: "Who left those marks on Khabbab?", a: "The idolaters", wrong: ["The Romans", "The Persians", "A wild animal"], why: "The idolaters had left those marks on him." },
        { q: "Umar told Khabbab to sit far away from him.", tf: false, why: "He said: come near." }
      ]
    },
    {
      slug: "governor",
      title: "Governor of Kufa",
      line: "Umar made Ammar the leader of Kufa.",
      facts: ["The people of Kufa complained about Sa'd.", "Umar removed Sa'd and appointed Ammar.", "Kufa was a new city in Iraq."],
      source: hadith("bukhari", "755", "Jabir ibn Samurah", "Sahih", "The people of Kufa complained about Sa'd to Umar, so he removed him and made Ammar their leader.", "dismissed him and appointed"),
      difficulty: 3,
      questions: [
        { q: "Who made Ammar the leader of Kufa?", a: "Umar", wrong: ["Abu Jahl", "Caesar", "Abu Sufyan"], why: "Umar appointed Ammar as their chief." },
        { q: "Whom did Ammar replace?", a: "Sa'd", wrong: ["Khalid", "Bilal", "Zayd"], why: "Umar dismissed Sa'd and appointed Ammar." },
        { q: "Kufa is a city in Iraq.", tf: true, why: "Kufa was built in Iraq." }
      ]
    },
    {
      slug: "kufa-letter",
      title: "Umar's letter to Kufa",
      line: "Umar sent Ammar to Kufa as its governor.",
      facts: ["Ibn Mas'ud went as teacher", "Both were men of Badr", "Umar: listen to them and obey"],
      source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "فإني بعثت إليكم عمار بن ياسر أميرا"),
      difficulty: 2,
      questions: [
        { q: "In his letter, what did Umar send Ammar to Kufa as?", a: "Governor", wrong: ["Judge", "Teacher", "Tax collector"], why: "I have sent you Ammar ibn Yasir as governor." },
        { q: "Who went with Ammar to Kufa as teacher and helper?", a: "Ibn Mas'ud", wrong: ["Abu Musa", "Salman", "Hudhayfah"], source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "وابن مسعود معلما ووزيرا"), why: "And Ibn Mas'ud as teacher and helper." },
        { q: "Umar's letter calls Ammar and Ibn Mas'ud men of which battle?", a: "Badr", wrong: ["Uhud", "Tabuk", "Hunayn"], source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "من أهل بدر"), why: "They are of the people of Badr." },
        { q: "Umar told Kufa to listen to the two and obey.", tf: true, source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "فاسمعوا لهما"), why: "So listen to them and obey." }
      ]
    },
    {
      slug: "short-khutbah",
      title: "A short khutbah",
      line: "Ammar gave a short khutbah, as the Prophet ﷺ taught.",
      facts: ["Ammar's khutbah was short and clear.", "People wished it had been longer.", "He said: a long prayer and a short khutbah show understanding."],
      source: hadith("muslim", "869", "Abu Wa'il", "Sahih", "Ammar gave a short, eloquent khutbah. He said: I heard the Prophet ﷺ say: a long prayer and a short khutbah are a sign of a man's understanding, so lengthen the prayer and shorten the khutbah.", "The lengthening of prayer by a man and the shortness of the sermon is the sign of his understanding"),
      difficulty: 4,
      questions: [
        { q: "What kind of khutbah did Ammar give?", a: "Short and clear", wrong: ["Very long", "Silent", "In a whisper"], why: "It was short and eloquent." },
        { q: "What should be long, the prayer or the khutbah?", a: "The prayer", wrong: ["The khutbah", "Both very long", "Neither"], why: "Lengthen the prayer and shorten the sermon." },
        { q: "A short khutbah is a sign of understanding.", tf: true, why: "It is the sign of his understanding." }
      ]
    },
    {
      slug: "ya-sin",
      title: "Ya-Sin on the minbar",
      line: "On Fridays, Ammar recited Ya-Sin from the minbar.",
      facts: ["Ibrahim reports it", "Zirr saw him recite surah 84", "He came down and prostrated"],
      source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "كان يقرأ يوم الجمعة على المنبر بياسين"),
      difficulty: 2,
      questions: [
        { q: "Ibrahim: which surah did Ammar recite from the minbar on Fridays?", a: "Ya-Sin", wrong: ["Al-Kahf", "Al-Mulk", "Ar-Rahman"], why: "Ammar recited Ya-Sin on the minbar on Fridays." },
        { q: "Reciting When the sky splits open on the minbar, what did Ammar do?", a: "Came down and prostrated", wrong: ["Stopped and wept", "Repeated it three times", "Asked a question"], source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "فنزل، فسجد"), why: "Zirr: he came down and prostrated." },
        { q: "Which surah begins: when the sky splits open?", a: "Al-Inshiqaq", wrong: ["Al-Infitar", "At-Takwir", "Al-Buruj"], source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "إذا السماء انشقت"), why: "Surah 84, al-Inshiqaq, begins: when the sky splits open." },
        { q: "Ammar stayed on the minbar and did not prostrate.", tf: false, why: "Zirr saw him come down and prostrate." }
      ]
    },
    {
      slug: "best-of-ears",
      title: "The best of my ears",
      line: "Ammar's ear was struck while he was with the Prophet ﷺ.",
      facts: ["Kufa came to help at Nahawand", "A man mocked his cut ear", "Umar ruled on the spoils"],
      source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "خير أذني سببت"),
      difficulty: 3,
      questions: [
        { q: "At Nahawand, whom did Ammar lead?", a: "The people of Kufa", wrong: ["The people of Basra", "The people of Sham", "The people of Yemen"], source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "وعليهم عمار"), why: "Kufa came to help, led by Ammar." },
        { q: "What did the man of Tamim call Ammar?", a: "You with the cut ear", wrong: ["You old man", "You son of Sumayyah", "You man of Yemen"], source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "أيها الأجدع"), why: "He said: you with the cut ear." },
        { q: "Why did Ammar call the cut one the best of his ears?", a: "It was struck with the Prophet ﷺ", wrong: ["It heard the Quran first", "It was his right ear", "It never heard a lie"], source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "فإنها أصيبت مع رسول الله"), why: "It was struck while I was with the Messenger of Allah ﷺ." },
        { q: "Umar's ruling: who gets the spoils of a battle?", a: "Those who were at the battle", wrong: ["Those who came to help later", "The governor only", "Everyone in the city"], source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "إن الغنيمة لمن شهد الوقعة"), why: "Umar wrote: the spoils are for those who were at the battle." },
        { q: "The Muslims lost at Nahawand.", tf: false, source: siyar(1, 422, "Ammar ibn Yasir", "Umar wrote to Kufa: I have sent you Ammar ibn Yasir as governor, and Ibn Mas'ud as teacher and helper. They are of the noble Companions of Muhammad ﷺ, of the people of Badr, so listen to them and obey. Ibrahim: Ammar recited Ya-Sin on the minbar on Fridays. Zirr: I saw Ammar recite When the sky splits open on the minbar; he came down and prostrated. Tariq ibn Shihab: Basra raided Nahawand, and Kufa came to help, led by Ammar, and they won. The Basrans wanted to give Kufa nothing. A man of Tamim said: you with the cut ear, do you want a share of our spoils? Ammar said: you have insulted the best of my ears, for it was struck while I was with the Messenger of Allah ﷺ. Umar wrote: the spoils are for those who were at the battle.", "فظفروا"), why: "Tariq ibn Shihab: they won." }
      ]
    },
    {
      slug: "fodder",
      title: "Fodder on his back",
      line: "As governor, Ammar carried his own fodder on his back.",
      facts: ["He bought fodder for a dirham", "He carried it himself", "He was governor of Kufa then"],
      source: siyar(1, 423, "Ammar ibn Yasir", "Ash-Sha'bi: Ammar was asked a question and said: has it happened yet? They said: no. He said: then leave it until it happens; when it does, we will work it out for you. Abdullah ibn Abi al-Hudhayl: I saw Ammar buy fodder for a dirham and carry it on his back, while he was governor of Kufa. A man of Kufa told tales of Ammar to Umar. Ammar said to him: if you are lying, may Allah increase your wealth and children and make you a man whose heels are trodden. Umar asked Ammar: did our removing you hurt you? He said: if you say so, it hurt me when you appointed me, and it hurt me when you removed me.", "اشترى قتا بدرهم، وحمله على ظهره"),
      difficulty: 2,
      questions: [
        { q: "Siyar 1/423: what did Ammar buy for a dirham?", a: "Animal fodder", wrong: ["Bread", "Perfume", "Cloth"], why: "I saw Ammar buy fodder for a dirham." },
        { q: "How did Ammar take the fodder home?", a: "On his own back", wrong: ["On a servant's back", "On a cart", "He had it sent"], why: "He carried it on his back." },
        { q: "What was Ammar when he carried his own fodder?", a: "Governor of Kufa", wrong: ["A poor student", "A trader", "A guard of Madinah"], source: siyar(1, 423, "Ammar ibn Yasir", "Ash-Sha'bi: Ammar was asked a question and said: has it happened yet? They said: no. He said: then leave it until it happens; when it does, we will work it out for you. Abdullah ibn Abi al-Hudhayl: I saw Ammar buy fodder for a dirham and carry it on his back, while he was governor of Kufa. A man of Kufa told tales of Ammar to Umar. Ammar said to him: if you are lying, may Allah increase your wealth and children and make you a man whose heels are trodden. Umar asked Ammar: did our removing you hurt you? He said: if you say so, it hurt me when you appointed me, and it hurt me when you removed me.", "وهو أمير الكوفة"), why: "He was governor of Kufa at the time." },
        { q: "As governor, Ammar had servants carry everything for him.", tf: false, why: "He carried his fodder on his own back." }
      ]
    },
    {
      slug: "has-it-happened",
      title: "Has it happened yet?",
      line: "Ammar would not rule on things that had not happened.",
      facts: ["Ash-Sha'bi reports it", "He asked: has it happened yet?", "When it does, we will work it out"],
      source: siyar(1, 423, "Ammar ibn Yasir", "Ash-Sha'bi: Ammar was asked a question and said: has it happened yet? They said: no. He said: then leave it until it happens; when it does, we will work it out for you. Abdullah ibn Abi al-Hudhayl: I saw Ammar buy fodder for a dirham and carry it on his back, while he was governor of Kufa. A man of Kufa told tales of Ammar to Umar. Ammar said to him: if you are lying, may Allah increase your wealth and children and make you a man whose heels are trodden. Umar asked Ammar: did our removing you hurt you? He said: if you say so, it hurt me when you appointed me, and it hurt me when you removed me.", "فدعونا حتى يكون"),
      difficulty: 2,
      questions: [
        { q: "Asked a question, what did Ammar ask back first?", a: "Has it happened yet?", wrong: ["Who sent you?", "Is it in the Quran?", "Did you ask Umar?"], source: siyar(1, 423, "Ammar ibn Yasir", "Ash-Sha'bi: Ammar was asked a question and said: has it happened yet? They said: no. He said: then leave it until it happens; when it does, we will work it out for you. Abdullah ibn Abi al-Hudhayl: I saw Ammar buy fodder for a dirham and carry it on his back, while he was governor of Kufa. A man of Kufa told tales of Ammar to Umar. Ammar said to him: if you are lying, may Allah increase your wealth and children and make you a man whose heels are trodden. Umar asked Ammar: did our removing you hurt you? He said: if you say so, it hurt me when you appointed me, and it hurt me when you removed me.", "هل كان هذا بعد"), why: "He said: has this happened yet?" },
        { q: "When they said it had not happened, what did Ammar say?", a: "Leave it until it happens", wrong: ["Then it never will", "Ask me tomorrow", "Then it is forbidden"], why: "Then leave us until it happens." },
        { q: "Ammar loved to answer questions about things not yet happened.", tf: false, why: "He said: leave it until it happens." }
      ]
    },
    {
      slug: "the-tale-bearer",
      title: "A prayer for the tale-bearer",
      line: "Ammar answered a man who told lies of him to Umar.",
      facts: ["A man told tales of him to Umar", "Ammar: if you lie, may your wealth grow", "And may many walk behind you"],
      source: siyar(1, 423, "Ammar ibn Yasir", "Ash-Sha'bi: Ammar was asked a question and said: has it happened yet? They said: no. He said: then leave it until it happens; when it does, we will work it out for you. Abdullah ibn Abi al-Hudhayl: I saw Ammar buy fodder for a dirham and carry it on his back, while he was governor of Kufa. A man of Kufa told tales of Ammar to Umar. Ammar said to him: if you are lying, may Allah increase your wealth and children and make you a man whose heels are trodden. Umar asked Ammar: did our removing you hurt you? He said: if you say so, it hurt me when you appointed me, and it hurt me when you removed me.", "إن كنت كاذبا فأكثر الله مالك وولدك"),
      difficulty: 3,
      questions: [
        { q: "A man of Kufa told tales of Ammar to whom?", a: "Umar", wrong: ["Abu Bakr", "Ali", "Sa'd"], source: siyar(1, 423, "Ammar ibn Yasir", "Ash-Sha'bi: Ammar was asked a question and said: has it happened yet? They said: no. He said: then leave it until it happens; when it does, we will work it out for you. Abdullah ibn Abi al-Hudhayl: I saw Ammar buy fodder for a dirham and carry it on his back, while he was governor of Kufa. A man of Kufa told tales of Ammar to Umar. Ammar said to him: if you are lying, may Allah increase your wealth and children and make you a man whose heels are trodden. Umar asked Ammar: did our removing you hurt you? He said: if you say so, it hurt me when you appointed me, and it hurt me when you removed me.", "وشى بعمار إلى عمر"), why: "A man of Kufa told tales of Ammar to Umar." },
        { q: "If you are lying, Ammar said, may Allah increase what?", a: "Your wealth and children", wrong: ["Your sins only", "Your hunger", "Your enemies"], why: "May Allah increase your wealth and children." },
        { q: "Ammar also prayed the liar would be a man whose heels are what?", a: "Trodden by followers", wrong: ["Cut off", "Tied with rope", "Burned"], source: siyar(1, 423, "Ammar ibn Yasir", "Ash-Sha'bi: Ammar was asked a question and said: has it happened yet? They said: no. He said: then leave it until it happens; when it does, we will work it out for you. Abdullah ibn Abi al-Hudhayl: I saw Ammar buy fodder for a dirham and carry it on his back, while he was governor of Kufa. A man of Kufa told tales of Ammar to Umar. Ammar said to him: if you are lying, may Allah increase your wealth and children and make you a man whose heels are trodden. Umar asked Ammar: did our removing you hurt you? He said: if you say so, it hurt me when you appointed me, and it hurt me when you removed me.", "وجعلك موطأ العقبين"), why: "Make you a man whose heels are trodden, with crowds behind him." },
        { q: "Ammar prayed that the liar would become poor.", tf: false, why: "He asked that the liar's wealth and children grow." }
      ]
    },
    {
      slug: "hurt-twice",
      title: "It hurt me twice",
      line: "Ammar said being made governor hurt, and being removed too.",
      facts: ["Umar asked: did removing you hurt?", "Being appointed hurt him too", "He did not want power"],
      source: siyar(1, 423, "Ammar ibn Yasir", "Ash-Sha'bi: Ammar was asked a question and said: has it happened yet? They said: no. He said: then leave it until it happens; when it does, we will work it out for you. Abdullah ibn Abi al-Hudhayl: I saw Ammar buy fodder for a dirham and carry it on his back, while he was governor of Kufa. A man of Kufa told tales of Ammar to Umar. Ammar said to him: if you are lying, may Allah increase your wealth and children and make you a man whose heels are trodden. Umar asked Ammar: did our removing you hurt you? He said: if you say so, it hurt me when you appointed me, and it hurt me when you removed me.", "لقد ساءني حين استعملتني، وساءني حين عزلتني"),
      difficulty: 3,
      questions: [
        { q: "Umar asked Ammar: did our removing you hurt you? His reply?", a: "Being appointed hurt me too", wrong: ["No, I was glad", "Yes, give it back", "Ask the people"], why: "It hurt me when you appointed me, and when you removed me." },
        { q: "What did Umar ask Ammar after removing him?", a: "Whether it hurt him", wrong: ["Whether he wanted Basra", "Why he was late", "Who would replace him"], why: "Umar asked: did our removing you hurt you?" },
        { q: "Ammar was glad when Umar made him governor.", tf: false, why: "He said: it hurt me when you appointed me." }
      ]
    },
    {
      slug: "quiet-man",
      title: "A man of few words",
      line: "Ammar spoke little and was often silent.",
      facts: ["Abu Nawfal reports it", "He sought refuge with the Merciful", "From trials, he would say"],
      source: siyar(1, 424, "Ammar ibn Yasir", "Abu Nawfal ibn Abi Aqrab: Ammar ibn Yasir spoke little and was long silent. Most of what he said was: I seek refuge with the Most Merciful from trials, I seek refuge with the Most Merciful from trials.", "قليل الكلام، طويل السكوت"),
      difficulty: 2,
      questions: [
        { q: "Abu Nawfal: how much did Ammar speak?", a: "Little", wrong: ["All day long", "Only in poems", "Only when angry"], why: "Ammar spoke little and was long silent." },
        { q: "What did Ammar say most of the time?", a: "I seek refuge with the Merciful from trials", wrong: ["Allah is greatest", "Glory be to Allah", "I am the son of Sumayyah"], source: siyar(1, 424, "Ammar ibn Yasir", "Abu Nawfal ibn Abi Aqrab: Ammar ibn Yasir spoke little and was long silent. Most of what he said was: I seek refuge with the Most Merciful from trials, I seek refuge with the Most Merciful from trials.", "عائذ بالرحمن من فتنة"), why: "Most of what he said: I seek refuge with the Most Merciful from trials." },
        { q: "Ammar talked a great deal and was rarely silent.", tf: false, why: "He spoke little and was long silent." }
      ]
    },
    {
      slug: "three-of-faith",
      title: "Three that complete faith",
      line: "Ammar named three things that complete faith.",
      facts: ["Spending when you have little", "Being fair against yourself", "Giving salam to everyone"],
      source: siyar(1, 427, "Ammar ibn Yasir", "Silah ibn Zufar: Ammar said: three things, whoever has them has completed faith: spending when you have little, being fair from yourself, and giving salam to everyone.", "الإنفاق من الإقتار، والإنصاف من نفسك، وبذل السلام للعالم"),
      difficulty: 3,
      questions: [
        { q: "Siyar 1/427: how many things complete faith, said Ammar?", a: "Three", wrong: ["Two", "Five", "Seven"], source: siyar(1, 427, "Ammar ibn Yasir", "Silah ibn Zufar: Ammar said: three things, whoever has them has completed faith: spending when you have little, being fair from yourself, and giving salam to everyone.", "ثلاثة من كن فيه"), why: "Three things, whoever has them has completed faith." },
        { q: "Ammar's first: spending when?", a: "When you have little", wrong: ["When you are rich", "Only in Ramadan", "Only on Fridays"], why: "Spending when you have little." },
        { q: "Ammar's second: being fair from whom?", a: "Yourself", wrong: ["Your enemy", "The ruler", "Your neighbor"], why: "Being fair from yourself." },
        { q: "To whom should salam be given, said Ammar?", a: "To everyone", wrong: ["Only to friends", "Only to elders", "Only to scholars"], why: "Giving salam to everyone." },
        { q: "Ammar said salam is only for those you know.", tf: false, why: "He said: giving salam to everyone." }
      ]
    },
    {
      slug: "protected",
      title: "Protected from Shaytan",
      line: "Abu Darda said Ammar was protected from Shaytan.",
      facts: ["Abu Darda lived in Sham and met a man from Kufa.", "He asked about the man protected from Shaytan.", "That man was Ammar, by the Prophet's ﷺ dua."],
      source: hadith("bukhari", "3743", "Ibrahim an-Nakha'i", "Sahih", "Abu Darda asked a man from Kufa: is not among you the one whom Allah protected from Shaytan through the dua of His Prophet ﷺ, namely Ammar?", "the person whom Allah gave Refuge from Satan through the invocation of His Prophet"),
      difficulty: 4,
      questions: [
        { q: "From whom was Ammar protected?", a: "Shaytan", wrong: ["Rain", "Lions", "The cold"], why: "Allah gave him refuge from Satan." },
        { q: "How was he protected?", a: "By the Prophet's ﷺ dua", wrong: ["By a sword", "By a wall", "By gold"], why: "Through the invocation of His Prophet ﷺ." },
        { q: "Who called Ammar protected from Shaytan?", a: "Abu Darda", wrong: ["Abu Jahl", "Abu Talib", "Abu Lahab"], why: "Abu Darda asked the man from Kufa." }
      ]
    },
    {
      slug: "ninety-three",
      title: "Ninety-three years",
      line: "Ammar lived to ninety-three, a man of Badr to the end.",
      facts: ["He rode his camel with no saddle", "He asked to be buried in his clothes", "Ali prayed over him"],
      source: siyar(1, 426, "Ammar ibn Yasir", "Ammar said: bury me in my clothes. Asim ibn Damrah: Ali prayed over Ammar and did not wash him. Abu Asim: Ammar lived ninety-three years, and he would not ride on a saddle but rode his camel. Adh-Dhahabi: Siffin was in Safar and part of Rabi al-Awwal of the year thirty-seven.", "عاش عمار ثلاثا وتسعين سنة"),
      difficulty: 2,
      questions: [
        { q: "Abu Asim: how long did Ammar live?", a: "Ninety-three years", wrong: ["Sixty-three years", "Forty years", "One hundred and twenty years"], why: "Abu Asim: Ammar lived ninety-three years." },
        { q: "Abu Asim: how did the old Ammar ride?", a: "On his camel, with no saddle", wrong: ["On a fine horse", "In a litter", "He never rode"], source: siyar(1, 426, "Ammar ibn Yasir", "Ammar said: bury me in my clothes. Asim ibn Damrah: Ali prayed over Ammar and did not wash him. Abu Asim: Ammar lived ninety-three years, and he would not ride on a saddle but rode his camel. Adh-Dhahabi: Siffin was in Safar and part of Rabi al-Awwal of the year thirty-seven.", "وكان لا يركب على سرج"), why: "He would not ride on a saddle but rode his camel." },
        { q: "How did Ammar ask to be buried?", a: "In his clothes", wrong: ["In silk", "In Makkah", "Next to his mother"], source: siyar(1, 426, "Ammar ibn Yasir", "Ammar said: bury me in my clothes. Asim ibn Damrah: Ali prayed over Ammar and did not wash him. Abu Asim: Ammar lived ninety-three years, and he would not ride on a saddle but rode his camel. Adh-Dhahabi: Siffin was in Safar and part of Rabi al-Awwal of the year thirty-seven.", "ادفنوني في ثيابي"), why: "He said: bury me in my clothes." },
        { q: "Who led the funeral prayer over Ammar?", a: "Ali", wrong: ["Umar", "Hudhayfah", "Abu Musa"], source: siyar(1, 426, "Ammar ibn Yasir", "Ammar said: bury me in my clothes. Asim ibn Damrah: Ali prayed over Ammar and did not wash him. Abu Asim: Ammar lived ninety-three years, and he would not ride on a saddle but rode his camel. Adh-Dhahabi: Siffin was in Safar and part of Rabi al-Awwal of the year thirty-seven.", "أن عليا صلى على عمار"), why: "Asim ibn Damrah: Ali prayed over Ammar." },
        { q: "Adh-Dhahabi: in which year was Siffin, where Ammar died?", a: "The year 37", wrong: ["The year 11", "The year 23", "The year 60"], source: siyar(1, 426, "Ammar ibn Yasir", "Ammar said: bury me in my clothes. Asim ibn Damrah: Ali prayed over Ammar and did not wash him. Abu Asim: Ammar lived ninety-three years, and he would not ride on a saddle but rode his camel. Adh-Dhahabi: Siffin was in Safar and part of Rabi al-Awwal of the year thirty-seven.", "سنة سبع وثلاثين"), why: "Siffin was in the year thirty-seven." },
        { q: "Ammar died young, before forty.", tf: false, why: "He lived ninety-three years." }
      ]
    }
  ]
};

const ABU_AYYUB: DeepUnit = {
  key: "abu-ayyub",
  topicId: "sahabah",
  branchId: "sahabi-abu-ayyub-al-ansari",
  branch: { title: "Abu Ayyub al-Ansari", description: "The host of the Prophet ﷺ in Madinah, who strove in Allah's way to old age." },
  name: "Abu Ayyub al-Ansari",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "his-name",
      title: "Khalid ibn Zayd of Banu an-Najjar",
      line: "Abu Ayyub, Khalid ibn Zayd, hosted the Prophet ﷺ in Madinah.",
      facts: ["His name was Khalid ibn Zayd ibn Kulayb", "He was of Banu an-Najjar, of the Khazraj", "He was one of the people of Badr"],
      source: siyar(2, 402, "Abu Ayyub al-Ansari", "Abu Ayyub al-Ansari, Khalid ibn Zayd ibn Kulayb, al-Khazraji an-Najjari, of the people of Badr: the great master whom the Prophet ﷺ chose to stay with among Banu an-Najjar, until the room of Sawdah, Mother of the Believers, was built and the noble mosque was built.", "الخزرجي، النجاري، البدري، السيد الكبير"),
      difficulty: 2,
      questions: [
        { q: "What was Abu Ayyub al-Ansari's own name?", a: "Khalid ibn Zayd", wrong: ["Sa'd ibn Mu'adh", "Zayd ibn Thabit", "Ka'b ibn Malik"], source: siyar(2, 402, "Abu Ayyub al-Ansari", "Abu Ayyub al-Ansari, Khalid ibn Zayd ibn Kulayb, al-Khazraji an-Najjari, of the people of Badr: the great master whom the Prophet ﷺ chose to stay with among Banu an-Najjar, until the room of Sawdah, Mother of the Believers, was built and the noble mosque was built.", "اسمه: خالد بن زيد بن كليب بن ثعلبة"), why: "His name: Khalid ibn Zayd ibn Kulayb ibn Tha'labah." },
        { q: "Which clan of the Ansar was Abu Ayyub from?", a: "Banu an-Najjar", wrong: ["Banu Abd al-Ashhal", "Banu Salimah", "Banu Sa'idah"], why: "He was al-Khazraji an-Najjari." },
        { q: "Until when did the Prophet ﷺ stay with Abu Ayyub?", a: "Until Sawdah's room and the mosque were built", wrong: ["For one night only", "Until the Battle of Uhud", "Until the conquest of Makkah"], source: siyar(2, 402, "Abu Ayyub al-Ansari", "Abu Ayyub al-Ansari, Khalid ibn Zayd ibn Kulayb, al-Khazraji an-Najjari, of the people of Badr: the great master whom the Prophet ﷺ chose to stay with among Banu an-Najjar, until the room of Sawdah, Mother of the Believers, was built and the noble mosque was built.", "إلى أن بنيت له حجرة أم المؤمنين سودة، وبنى المسجد الشريف"), why: "Until the room of Sawdah was built and the noble mosque was built." },
        { q: "Adh-Dhahabi counts Abu Ayyub among the people of Badr.", tf: true, why: "Al-Khazraji, an-Najjari, al-Badri: he was at Badr." }
      ]
    },
    {
      slug: "the-lot",
      title: "He won the lot",
      line: "The Ansar drew lots to host the Prophet ﷺ; Abu Ayyub won.",
      facts: ["The Ansar all wanted to host him ﷺ", "Abu Ayyub's lot came out", "Food given to the Prophet ﷺ was shared with him"],
      source: siyar(2, 407, "Abu Ayyub al-Ansari", "Abu Ayyub: the Ansar drew lots over which of them would house the Messenger of Allah ﷺ, and Abu Ayyub won the lot. Whenever food was given to the Messenger of Allah ﷺ, some was given to Abu Ayyub. One day there was a bowl with onion in it, and he did not eat from it, saying: there comes to me what does not come to you.", "أقرعت الأنصار: أيهم يؤوي رسول الله"),
      difficulty: 3,
      questions: [
        { q: "How did the Ansar choose who would house the Prophet ﷺ?", a: "They drew lots", wrong: ["They held a race", "They chose the richest", "The oldest was chosen"], why: "The Ansar drew lots over which of them would house the Messenger of Allah ﷺ." },
        { q: "Who won the lot to house the Prophet ﷺ?", a: "Abu Ayyub", wrong: ["Sa'd ibn Ubadah", "Abu Talhah", "Usayd ibn Hudayr"], source: siyar(2, 407, "Abu Ayyub al-Ansari", "Abu Ayyub: the Ansar drew lots over which of them would house the Messenger of Allah ﷺ, and Abu Ayyub won the lot. Whenever food was given to the Messenger of Allah ﷺ, some was given to Abu Ayyub. One day there was a bowl with onion in it, and he did not eat from it, saying: there comes to me what does not come to you.", "فقرعهم أبو أيوب، فكان إذا أهدي لرسول الله"), why: "Abu Ayyub won the lot over them." },
        { q: "What happened to food gifts given to the Prophet ﷺ?", a: "Some went to Abu Ayyub", wrong: ["They were sold", "They were thrown away", "They went to Makkah"], source: siyar(2, 407, "Abu Ayyub al-Ansari", "Abu Ayyub: the Ansar drew lots over which of them would house the Messenger of Allah ﷺ, and Abu Ayyub won the lot. Whenever food was given to the Messenger of Allah ﷺ, some was given to Abu Ayyub. One day there was a bowl with onion in it, and he did not eat from it, saying: there comes to me what does not come to you.", "فقرعهم أبو أيوب، فكان إذا أهدي لرسول الله"), why: "Whenever food was given to him ﷺ, some was given to Abu Ayyub." },
        { q: "Why did he ﷺ not eat from the bowl with onion?", a: "What came to him did not come to them", wrong: ["He was fasting", "It was cold", "It was not cooked"], why: "There comes to me what does not come to you." }
      ]
    },
    {
      slug: "the-host",
      title: "The Prophet's ﷺ host",
      line: "In Madinah, the Prophet ﷺ stayed in Abu Ayyub's house.",
      facts: ["After the Hijrah, the Prophet ﷺ stayed with Abu Ayyub.", "The Prophet ﷺ lived downstairs; Abu Ayyub upstairs.", "Abu Ayyub could not bear walking above him, so they swapped."],
      source: hadith("muslim", "2053c", "Aflah, freed slave of Abu Ayyub", "Sahih", "The Prophet ﷺ stayed in Abu Ayyub's house on the lower floor. Abu Ayyub said: we walk above the head of the Messenger of Allah ﷺ! He would not live above him, so the Prophet ﷺ moved upstairs.", "that we walk above the head of … Messenger"),
      difficulty: 2,
      questions: [
        { q: "Where did the Prophet ﷺ stay when he came to Madinah?", a: "In Abu Ayyub's house", wrong: ["In a tent", "In Umar's house", "In the market"], why: "He alighted in the house of Abu Ayyub." },
        { q: "Why was Abu Ayyub upset?", a: "He was walking above the Prophet ﷺ", wrong: ["The house was small", "It was too hot", "He had no food"], why: "We walk above the head of the Messenger of Allah ﷺ." },
        { q: "In the end, the Prophet ﷺ moved upstairs.", tf: true, why: "Abu Ayyub would not live above him." }
      ]
    },
    {
      slug: "the-blanket",
      title: "Our one blanket",
      line: "Water spilled upstairs; they soaked it with their only blanket.",
      facts: ["The Prophet ﷺ was on the lower floor", "Umm Ayyub helped follow the water", "Then the Prophet ﷺ moved upstairs"],
      source: siyar(2, 406, "Abu Ayyub al-Ansari", "Abu Ayyub: the Messenger of Allah ﷺ stayed in our lower floor and I was in the upper room. Water spilled in the upper room, so Umm Ayyub and I got up with our one blanket, following the water. I came down and said: O Messenger of Allah, it is not right that we are above you; move to the upper room. He had his belongings moved, and his belongings were few. When you sent the food back, I would look, and where I saw the marks of your fingers I put my hand.", "فقمت أنا وأم أيوب بقطيفة لنا نتتبع الماء"),
      difficulty: 3,
      questions: [
        { q: "What did Abu Ayyub and Umm Ayyub use to soak up the water?", a: "Their own blanket", wrong: ["A bucket", "Sand", "A bowl"], why: "Umm Ayyub and I got up with our blanket, following the water." },
        { q: "Why did Abu Ayyub worry about the water?", a: "The Prophet ﷺ was below them", wrong: ["It was zamzam water", "It was all they had to drink", "The roof would fall"], source: siyar(2, 406, "Abu Ayyub al-Ansari", "Abu Ayyub: the Messenger of Allah ﷺ stayed in our lower floor and I was in the upper room. Water spilled in the upper room, so Umm Ayyub and I got up with our one blanket, following the water. I came down and said: O Messenger of Allah, it is not right that we are above you; move to the upper room. He had his belongings moved, and his belongings were few. When you sent the food back, I would look, and where I saw the marks of your fingers I put my hand.", "يا رسول الله، لا ينبغي أن نكون فوقك، انتقل إلى الغرفة"), why: "It is not right that we are above you; move to the upper room." },
        { q: "What did the Prophet ﷺ do after Abu Ayyub asked?", a: "He moved to the upper room", wrong: ["He left the house", "He stayed below", "He built a new house"], source: siyar(2, 406, "Abu Ayyub al-Ansari", "Abu Ayyub: the Messenger of Allah ﷺ stayed in our lower floor and I was in the upper room. Water spilled in the upper room, so Umm Ayyub and I got up with our one blanket, following the water. I came down and said: O Messenger of Allah, it is not right that we are above you; move to the upper room. He had his belongings moved, and his belongings were few. When you sent the food back, I would look, and where I saw the marks of your fingers I put my hand.", "فأمر بمتاعه، فنقل - ومتاعه قليل"), why: "He had his belongings moved, and his belongings were few." },
        { q: "The Prophet ﷺ had many belongings when he moved.", tf: false, source: siyar(2, 406, "Abu Ayyub al-Ansari", "Abu Ayyub: the Messenger of Allah ﷺ stayed in our lower floor and I was in the upper room. Water spilled in the upper room, so Umm Ayyub and I got up with our one blanket, following the water. I came down and said: O Messenger of Allah, it is not right that we are above you; move to the upper room. He had his belongings moved, and his belongings were few. When you sent the food back, I would look, and where I saw the marks of your fingers I put my hand.", "فأمر بمتاعه، فنقل - ومتاعه قليل"), why: "His belongings were few." }
      ]
    },
    {
      slug: "the-garlic",
      title: "What he did not like",
      line: "Garlic was left uneaten, so Abu Ayyub disliked it too.",
      facts: ["The Prophet ﷺ sent his leftover food to Abu Ayyub.", "One day he had not eaten it, as it had garlic.", "Garlic was not forbidden; he disliked its smell."],
      source: hadith("muslim", "2053a", "Abu Ayyub al-Ansari", "Sahih", "The Prophet ﷺ sent me his leftovers, and one day he had not eaten from it because of garlic. I asked: is it forbidden? He said: no, but I dislike its smell. I said: then I dislike what you dislike.", "Then I also do not like what you do not like"),
      difficulty: 3,
      questions: [
        { q: "Why did the Prophet ﷺ not eat the food?", a: "It had garlic", wrong: ["It was cold", "It was too salty", "It was old"], why: "It included garlic." },
        { q: "Is garlic forbidden?", a: "No", wrong: ["Yes", "Only on Fridays", "Only in Ramadan"], why: "He said: no, but I dislike its smell." },
        { q: "What did Abu Ayyub say?", a: "I dislike what you dislike", wrong: ["I will eat it all", "Give it away", "Throw it out"], why: "Then I also do not like what you do not like." }
      ]
    },
    {
      slug: "brother-of-musab",
      title: "Brother of Mus'ab",
      line: "Abu Ayyub was at al-Aqabah and Badr, and at every battle.",
      facts: ["He was at the second Aqabah", "His brother in Islam was Mus'ab ibn Umayr", "He was present at all the battles"],
      source: siyar(2, 405, "Abu Ayyub al-Ansari", "He used to say: Allah said: go forth, light or heavy (9:41), and I find myself only light or heavy. Urwah and others count him among the people of Badr. Ibn Ishaq: he was at the second Aqabah, and the Prophet ﷺ made Abu Ayyub and Mus'ab ibn Umayr brothers. Abu Ayyub was present at all the battles.", "أن النبي - صلى الله عليه وسلم - آخى بين أبي أيوب، ومصعب بن عمير"),
      difficulty: 3,
      questions: [
        { q: "Whom did the Prophet ﷺ make Abu Ayyub's brother?", a: "Mus'ab ibn Umayr", wrong: ["Ammar ibn Yasir", "Bilal", "Salman"], why: "The Prophet ﷺ made Abu Ayyub and Mus'ab ibn Umayr brothers." },
        { q: "Which Aqabah pledge was Abu Ayyub at?", a: "The second", wrong: ["The first", "Neither", "Only the third"], source: siyar(2, 405, "Abu Ayyub al-Ansari", "He used to say: Allah said: go forth, light or heavy (9:41), and I find myself only light or heavy. Urwah and others count him among the people of Badr. Ibn Ishaq: he was at the second Aqabah, and the Prophet ﷺ made Abu Ayyub and Mus'ab ibn Umayr brothers. Abu Ayyub was present at all the battles.", "وقال ابن إسحاق: شهد العقبة الثانية"), why: "Ibn Ishaq: he was at the second Aqabah." },
        { q: "How many of the battles was Abu Ayyub present at?", a: "All of them", wrong: ["Only Badr", "Only two", "None"], source: siyar(2, 405, "Abu Ayyub al-Ansari", "He used to say: Allah said: go forth, light or heavy (9:41), and I find myself only light or heavy. Urwah and others count him among the people of Badr. Ibn Ishaq: he was at the second Aqabah, and the Prophet ﷺ made Abu Ayyub and Mus'ab ibn Umayr brothers. Abu Ayyub was present at all the battles.", "شهد أبو أيوب المشاهد كلها"), why: "Abu Ayyub was present at all the battles." }
      ]
    },
    {
      slug: "qiblah-respect",
      title: "Respect for the qiblah",
      line: "Abu Ayyub taught not to face the qiblah in the toilet.",
      facts: ["The Prophet ﷺ said: do not face or turn your back to the qiblah when relieving yourself.", "In Sham, some toilets faced the qiblah.", "Abu Ayyub turned away and asked Allah's forgiveness."],
      source: hadith("bukhari", "394", "Abu Ayyub al-Ansari", "Sahih", "The Prophet ﷺ said: when relieving yourself, do not face the qiblah or turn your back to it. Abu Ayyub said: in Sham we found toilets facing the qiblah, so we turned aside and asked Allah's forgiveness.", "we turned ourselves while using them and asked for … forgiveness"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ teach about the toilet?", a: "Do not face the qiblah", wrong: ["Face the qiblah", "Pray there", "Recite Quran there"], why: "Neither face nor turn your back to the qiblah." },
        { q: "What did Abu Ayyub do in Sham?", a: "Turned aside and asked forgiveness", wrong: ["Ignored it", "Broke the toilets", "Left Sham"], why: "We turned ourselves and asked for Allah's forgiveness." },
        { q: "Abu Ayyub respected the qiblah even far from Madinah.", tf: true, why: "He turned aside in Sham." }
      ]
    },
    {
      slug: "three-nights",
      title: "Not more than three nights",
      line: "Abu Ayyub taught: do not cut off a brother over three nights.",
      facts: ["It is not allowed to cut off a Muslim brother over three nights.", "Two people meet and each turns away.", "The better one is the one who says salam first."],
      source: hadith("bukhari", "6077", "Abu Ayyub al-Ansari", "Sahih", "The Prophet ﷺ said: it is not lawful to cut off a brother for more than three nights, each turning away when they meet; the better of the two is the one who greets first.", "the better of the two will be the one who greets the other first"),
      difficulty: 3,
      questions: [
        { q: "How long at most can you stay cut off from a Muslim?", a: "Three nights", wrong: ["One year", "Forty days", "Forever"], why: "Not more than three nights." },
        { q: "Who is the better of the two?", a: "The one who greets first", wrong: ["The older one", "The richer one", "The louder one"], why: "The better is the one who greets the other first." },
        { q: "Saying salam first is a good deed.", tf: true, why: "The one who greets first is better." }
      ]
    },
    {
      slug: "six-of-shawwal",
      title: "Six days of Shawwal",
      line: "Abu Ayyub taught the reward of six fasts in Shawwal.",
      facts: ["Shawwal is the month after Ramadan.", "Fast Ramadan, then six days of Shawwal.", "It is like fasting the whole year."],
      source: hadith("muslim", "1164", "Abu Ayyub al-Ansari", "Sahih", "The Prophet ﷺ said: whoever fasts Ramadan and follows it with six days of Shawwal, it is as if he fasted for all time.", "followed it with six"),
      difficulty: 2,
      questions: [
        { q: "How many days of Shawwal are in the hadith?", a: "Six", wrong: ["Ten", "Three", "Thirty"], why: "Six fasts of Shawwal." },
        { q: "What is the reward like?", a: "Fasting all the time", wrong: ["One day", "One week", "Nothing"], why: "As if he fasted perpetually." },
        { q: "Shawwal comes right after Ramadan.", tf: true, why: "Shawwal is the month after Ramadan." }
      ]
    },
    {
      slug: "light-or-heavy",
      title: "Light or heavy",
      line: "Abu Ayyub never stayed behind from an expedition but one year.",
      facts: ["After Badr he went out every time", "He missed one year and regretted it", "He lived by 9:41: go forth, light or heavy"],
      source: siyar(2, 405, "Abu Ayyub al-Ansari", "He used to say: Allah said: go forth, light or heavy (9:41), and I find myself only light or heavy. Urwah and others count him among the people of Badr. Ibn Ishaq: he was at the second Aqabah, and the Prophet ﷺ made Abu Ayyub and Mus'ab ibn Umayr brothers. Abu Ayyub was present at all the battles.", "لا أجدني إلا خفيفا أو ثقيلا"),
      difficulty: 4,
      questions: [
        { q: "How often did Abu Ayyub stay behind from an expedition after Badr?", a: "Only one year", wrong: ["Every other year", "Often", "Never at all"], source: siyar(2, 404, "Abu Ayyub al-Ansari", "Ibn Abbas, while governor of Basra, honored Abu Ayyub greatly and said: I will repay you for hosting the Prophet ﷺ in your home, and gave him all that was in the house, which came to forty thousand. Abu Ayyub said: bury me under your feet; I heard the Messenger of Allah ﷺ say: whoever dies not associating anything with Allah enters Paradise. Muhammad ibn Sirin: Abu Ayyub was at Badr, and after it never stayed behind from an expedition except one year, when a young man was put over the army; then he regretted it.", "ثم لم يتخلف عن غزاة إلا عاما"), why: "He never stayed behind from an expedition except one year." },
        { q: "Which ayah did Abu Ayyub live by?", a: "Go forth, light or heavy", wrong: ["Ayat al-Kursi", "The ayah of debt", "Al-Fatihah"], why: "Allah said: go forth, light or heavy (9:41)." },
        { q: "What did Abu Ayyub say he always found himself?", a: "Light or heavy", wrong: ["Too old", "Too busy", "Too weak"], why: "I find myself only light or heavy." },
        { q: "Abu Ayyub regretted the year he stayed behind.", tf: true, source: siyar(2, 404, "Abu Ayyub al-Ansari", "Ibn Abbas, while governor of Basra, honored Abu Ayyub greatly and said: I will repay you for hosting the Prophet ﷺ in your home, and gave him all that was in the house, which came to forty thousand. Abu Ayyub said: bury me under your feet; I heard the Messenger of Allah ﷺ say: whoever dies not associating anything with Allah enters Paradise. Muhammad ibn Sirin: Abu Ayyub was at Badr, and after it never stayed behind from an expedition except one year, when a young man was put over the army; then he regretted it.", "ثم لم يتخلف عن غزاة إلا عاما"), why: "He sat back that year, then kept regretting it." }
      ]
    },
    {
      slug: "the-joker",
      title: "\"You never leave your joking!\"",
      line: "At sea, Abu Ayyub laughed at a joker's reversed dua.",
      facts: ["A cook got angry at: may Allah reward you with good", "Abu Ayyub said: turn it around for him", "Then Abu Ayyub laughed"],
      source: siyar(2, 409, "Abu Ayyub al-Ansari", "Abd ar-Rahman ibn Ziyad's father: our ship joined Abu Ayyub's ship at sea. A joking man with us would say to our cook: may Allah reward you with good and kindness, and the cook got angry. We told Abu Ayyub, and he said: turn it around for him. So the joker said: may Allah reward you with bad and hardship. Abu Ayyub laughed and said: you never leave off your joking!", "فضحك، وقال: ما تدع مزاحك"),
      difficulty: 4,
      questions: [
        { q: "Where did the joker's ship meet Abu Ayyub's?", a: "At sea", wrong: ["In a desert", "In a market", "In Makkah"], source: siyar(2, 409, "Abu Ayyub al-Ansari", "Abd ar-Rahman ibn Ziyad's father: our ship joined Abu Ayyub's ship at sea. A joking man with us would say to our cook: may Allah reward you with good and kindness, and the cook got angry. We told Abu Ayyub, and he said: turn it around for him. So the joker said: may Allah reward you with bad and hardship. Abu Ayyub laughed and said: you never leave off your joking!", "انضم مركبنا إلى مركب أبي أيوب الأنصاري في البحر"), why: "Our ship joined Abu Ayyub al-Ansari's ship at sea." },
        { q: "What made the cook angry?", a: "May Allah reward you with good", wrong: ["Bad food", "A stolen bag", "A long trip"], why: "The joker said: may Allah reward you with good and kindness, and he got angry." },
        { q: "What did Abu Ayyub tell them to do?", a: "Turn it around for him", wrong: ["Throw him off", "Stop speaking", "Pray for him"], why: "Abu Ayyub said: turn it around for him." },
        { q: "What did Abu Ayyub say at the end?", a: "You never leave your joking!", wrong: ["Leave the ship", "Go home", "Never joke again"], why: "He laughed and said: you never leave off your joking!" }
      ]
    },
    {
      slug: "ibn-abbas-repays",
      title: "\"As you did for the Prophet ﷺ\"",
      line: "Ibn Abbas repaid Abu Ayyub for hosting the Prophet ﷺ.",
      facts: ["Ibn Abbas emptied his house for him", "Abu Ayyub owed twenty thousand", "Ibn Abbas gave him forty thousand"],
      source: siyar(2, 410, "Abu Ayyub al-Ansari", "Habib ibn Abi Thabit: Abu Ayyub came to Ibn Abbas in Basra. Ibn Abbas emptied his house for him and said: I will do for you as you did for the Messenger of Allah ﷺ. How much do you owe? He said: twenty thousand. So he gave him forty thousand, twenty servants and the goods of the house.", "لأصنعن بك كما صنعت برسول الله"),
      difficulty: 4,
      questions: [
        { q: "Why did Ibn Abbas honor Abu Ayyub in Basra?", a: "He had hosted the Prophet ﷺ", wrong: ["He was his uncle", "He was rich", "He won a battle"], why: "I will do for you as you did for the Messenger of Allah ﷺ." },
        { q: "What did Ibn Abbas do with his house for Abu Ayyub?", a: "He emptied it for him", wrong: ["He sold it", "He locked it", "He rebuilt it"], why: "Ibn Abbas emptied his house for him." },
        { q: "How much did Abu Ayyub say he owed?", a: "Twenty thousand", wrong: ["Two hundred", "Five thousand", "A hundred thousand"], why: "How much do you owe? He said: twenty thousand." },
        { q: "How much did Ibn Abbas give Abu Ayyub?", a: "Forty thousand", wrong: ["Ten thousand", "Twenty thousand", "One thousand"], source: siyar(2, 410, "Abu Ayyub al-Ansari", "Habib ibn Abi Thabit: Abu Ayyub came to Ibn Abbas in Basra. Ibn Abbas emptied his house for him and said: I will do for you as you did for the Messenger of Allah ﷺ. How much do you owe? He said: twenty thousand. So he gave him forty thousand, twenty servants and the goods of the house.", "فأعطاه أربعين ألفا، وعشرين مملوكا، ومتاع البيت"), why: "He gave him forty thousand, twenty servants and the goods of the house." }
      ]
    },
    {
      slug: "constantinople",
      title: "Striving to the end",
      line: "Abu Ayyub kept striving and was buried at Constantinople.",
      facts: ["In old age he went with the army to Constantinople.", "He explained 2:195: ruin is leaving the effort for wealth.", "He kept striving until he was buried there."],
      quote: quranQuote(2, 195),
      source: hadith("abudawud", "2512", "Abu Ayyub", "Sahih", "At Constantinople, Abu Ayyub said 2:195 came about the Ansar: when Islam grew strong, they thought to stay with their wealth. Ruin was leaving the effort. He kept striving in Allah's way until he was buried in Constantinople.", "AbuAyyub continued to strive in the cause of Allah until he (died and) was buried in Constantinople"),
      difficulty: 5,
      questions: [
        { q: "Where was Abu Ayyub buried?", a: "Constantinople", wrong: ["Madinah", "Makkah", "Kufa"], why: "He was buried in Constantinople." },
        { q: "What did he say ruin meant in 2:195?", a: "Leaving the effort for wealth", wrong: ["Fighting bravely", "Giving charity", "Praying at night"], why: "Staying with wealth and leaving the effort." },
        { q: "Abu Ayyub stopped striving when he grew old.", tf: false, why: "He continued until he died there." }
      ]
    },
    {
      slug: "under-your-feet",
      title: "\"Lay me under your feet\"",
      line: "Ill on campaign, Abu Ayyub asked to be buried near the enemy.",
      facts: ["He asked to be carried toward the enemy", "He told them a hadith of hope", "He was buried by the wall of Constantinople"],
      source: siyar(2, 411, "Abu Ayyub al-Ansari", "Al-A'mash, from Abu Zabyan: Abu Ayyub went out on campaign and fell ill. He said: when I die, carry me, and when you face the enemy in ranks, lay me down under your feet. I will tell you a hadith I heard from the Messenger of Allah ﷺ.", "إذا مت، فاحملوني، فإذا صاففتم العدو، فارموني"),
      difficulty: 4,
      questions: [
        { q: "Where did Abu Ayyub ask to be laid when he died?", a: "Under their feet, facing the enemy", wrong: ["In Madinah", "In al-Baqi", "At sea"], why: "When you face the enemy in ranks, lay me down under your feet." },
        { q: "Which hadith did Abu Ayyub share as he was dying?", a: "Whoever dies without shirk enters Paradise", wrong: ["The best of you learn the Quran", "Smile at your brother", "Feed the hungry"], source: siyar(2, 412, "Abu Ayyub al-Ansari", "He said: whoever dies not associating anything with Allah enters Paradise. Adh-Dhahabi: its chain is strong. Al-Asma'i: Abu Ayyub was buried by the wall of Constantinople.", "يشرك بالله شيئا، دخل الجنة"), why: "Whoever dies not associating anything with Allah enters Paradise." },
        { q: "Al-Asma'i: where was Abu Ayyub laid to rest?", a: "By the wall of Constantinople", wrong: ["In Madinah", "In Damascus", "In Egypt"], source: siyar(2, 412, "Abu Ayyub al-Ansari", "He said: whoever dies not associating anything with Allah enters Paradise. Adh-Dhahabi: its chain is strong. Al-Asma'i: Abu Ayyub was buried by the wall of Constantinople.", "أن أبا أيوب قبر مع سور القسطنطينية"), why: "Abu Ayyub was buried by the wall of Constantinople." },
        { q: "Adh-Dhahabi calls the chain of Abu Ayyub's last hadith strong.", tf: true, source: siyar(2, 412, "Abu Ayyub al-Ansari", "He said: whoever dies not associating anything with Allah enters Paradise. Adh-Dhahabi: its chain is strong. Al-Asma'i: Abu Ayyub was buried by the wall of Constantinople.", "يشرك بالله شيئا، دخل الجنة"), why: "Adh-Dhahabi: its chain is strong." }
      ]
    },
    {
      slug: "what-he-narrated",
      title: "155 hadith",
      line: "Abu Ayyub has 155 hadith in the Musnad of Baqi.",
      facts: ["Seven are in both al-Bukhari and Muslim", "Five are in Muslim alone", "Sa'id ibn al-Musayyib narrated from him"],
      source: siyar(2, 403, "Abu Ayyub al-Ansari", "Jabir ibn Samurah, al-Bara ibn Azib, Sa'id ibn al-Musayyib, Urwah ibn az-Zubayr and others narrated from him. In the Musnad of Baqi he has 155 hadith: seven of them in both al-Bukhari and Muslim, one in al-Bukhari alone and five in Muslim alone.", "له مائة وخمسة وخمسون حديثا"),
      difficulty: 5,
      questions: [
        { q: "How many hadith of Abu Ayyub are in the Musnad of Baqi?", a: "155", wrong: ["15", "550", "1,550"], why: "In the Musnad of Baqi he has 155 hadith." },
        { q: "How many of Abu Ayyub's hadith are in both al-Bukhari and Muslim?", a: "Seven", wrong: ["Seventy", "One", "Twenty"], source: siyar(2, 403, "Abu Ayyub al-Ansari", "Jabir ibn Samurah, al-Bara ibn Azib, Sa'id ibn al-Musayyib, Urwah ibn az-Zubayr and others narrated from him. In the Musnad of Baqi he has 155 hadith: seven of them in both al-Bukhari and Muslim, one in al-Bukhari alone and five in Muslim alone.", "له مائة وخمسة وخمسون حديثا"), why: "Seven of them are in both al-Bukhari and Muslim." },
        { q: "How many of Abu Ayyub's hadith are in Muslim alone?", a: "Five", wrong: ["Fifty", "None", "Fifteen"], source: siyar(2, 403, "Abu Ayyub al-Ansari", "Jabir ibn Samurah, al-Bara ibn Azib, Sa'id ibn al-Musayyib, Urwah ibn az-Zubayr and others narrated from him. In the Musnad of Baqi he has 155 hadith: seven of them in both al-Bukhari and Muslim, one in al-Bukhari alone and five in Muslim alone.", "له مائة وخمسة وخمسون حديثا"), why: "Five hadith are in Muslim alone." },
        { q: "Sa'id ibn al-Musayyib narrated from Abu Ayyub.", tf: true, source: siyar(2, 403, "Abu Ayyub al-Ansari", "Jabir ibn Samurah, al-Bara ibn Azib, Sa'id ibn al-Musayyib, Urwah ibn az-Zubayr and others narrated from him. In the Musnad of Baqi he has 155 hadith: seven of them in both al-Bukhari and Muslim, one in al-Bukhari alone and five in Muslim alone.", "حدث عنه: جابر بن سمرة، والبراء بن عازب"), why: "Jabir ibn Samurah, al-Bara, Sa'id ibn al-Musayyib and others narrated from him." }
      ]
    }
  ]
};

const IBN_RAWAHAH: DeepUnit = {
  key: "ibn-rawahah",
  topicId: "sahabah",
  branchId: "sahabi-abdullah-ibn-rawahah",
  branch: { title: "Abdullah ibn Rawahah", description: "The poet of the Prophet ﷺ, who fasted in the heat and fell at Mu'tah." },
  name: "Abdullah ibn Rawahah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "the-poet",
      title: "A poet with clean words",
      line: "The Prophet ﷺ praised Ibn Rawahah's clean poetry.",
      facts: ["Ibn Rawahah was a poet of the Ansar.", "The Prophet ﷺ said: your brother does not say bad words.", "His poem praised the Prophet ﷺ reciting at night."],
      source: hadith("bukhari", "1155", "Abu Hurairah", "Sahih", "The Prophet ﷺ said: your brother Abdullah ibn Rawahah does not say obscene things. His poem: among us is the Messenger of Allah ﷺ, who recites His Book at dawn, and spends his nights with his side away from his bed.", "does not say obscene"),
      difficulty: 2,
      questions: [
        { q: "What was Ibn Rawahah known for?", a: "Poetry", wrong: ["Trading", "Archery only", "Farming"], why: "He was a poet of the Ansar." },
        { q: "What did the Prophet ﷺ say about his words?", a: "He does not say bad words", wrong: ["He talks too much", "He is too quiet", "He should stop"], why: "Your brother does not say obscene." },
        { q: "His poem said the Prophet ﷺ prayed at night.", tf: true, why: "His sides do not touch his bed." }
      ]
    },
    {
      slug: "trench-verses",
      title: "Verses at the Trench",
      line: "At the Trench, the Prophet ﷺ sang Ibn Rawahah's verses.",
      facts: ["The Prophet ﷺ carried earth while digging the Trench.", "He recited verses made by Ibn Rawahah.", "O Allah, without You we would not be guided."],
      source: hadith("bukhari", "4106", "Al-Bara ibn Azib", "Sahih", "At the Trench I saw the Prophet ﷺ carrying earth and reciting the verses of Ibn Rawahah: O Allah, without You we would not have been guided, nor given charity, nor prayed; so send calm upon us.", "I heard him reciting the poetic verses composed by Ibn Rawaha"),
      difficulty: 3,
      questions: [
        { q: "Whose verses did the Prophet ﷺ recite at the Trench?", a: "Ibn Rawahah's", wrong: ["Abu Jahl's", "A Roman poet's", "Nobody's"], why: "The poetic verses composed by Ibn Rawaha." },
        { q: "What did the verses say?", a: "Without You we would not be guided", wrong: ["We are the strongest", "We will win by ourselves", "Let us go home"], why: "O Allah, without You we would not have been guided." },
        { q: "The Prophet ﷺ carried earth with the companions.", tf: true, why: "I saw him carrying earth out of the trench." }
      ]
    },
    {
      slug: "fasting-in-heat",
      title: "Fasting in the heat",
      line: "On a burning day, only the Prophet ﷺ and Ibn Rawahah fasted.",
      facts: ["It was a very hot day on a journey.", "People put their hands on their heads from the heat.", "Only the Prophet ﷺ and Ibn Rawahah were fasting."],
      source: hadith("bukhari", "1945", "Abu Darda", "Sahih", "We set out with the Prophet ﷺ on a very hot day, so hot that one put his hand on his head. None of us was fasting except the Prophet ﷺ and Ibn Rawahah.", "of heat. None of us was fasting except the Prophet"),
      difficulty: 3,
      questions: [
        { q: "Who was fasting on that hot day?", a: "The Prophet ﷺ and Ibn Rawahah", wrong: ["Everyone", "Nobody", "Only Abu Darda"], why: "None was fasting except the Prophet ﷺ and Ibn Rawahah." },
        { q: "How hot was it?", a: "Very hot", wrong: ["Cold", "Rainy", "Snowy"], why: "One had to put his hand over his head." },
        { q: "A traveler may choose not to fast.", tf: true, why: "The others on the journey were not fasting." }
      ]
    },
    {
      slug: "umrah-poetry",
      title: "Poetry at the Umrah",
      line: "At the Umrah of Qada, Ibn Rawahah recited before the Prophet ﷺ.",
      facts: ["The Prophet ﷺ entered Makkah for Umrat al-Qada.", "Ibn Rawahah walked in front, reciting poetry.", "Umar objected; the Prophet ﷺ said: leave him."],
      source: hadith("tirmidhi", "2847", "Anas ibn Malik", "Sahih", "The Prophet ﷺ entered Makkah at Umrat al-Qada with Ibn Rawahah walking ahead reciting poetry. Umar objected, and the Prophet ﷺ said: leave him, O Umar, for it hits them faster than arrows.", "For it is quicker upon them than the raining arrow"),
      difficulty: 4,
      questions: [
        { q: "Who walked in front of the Prophet ﷺ into Makkah?", a: "Ibn Rawahah", wrong: ["Abu Lahab", "Wahshi", "Abu Sufyan"], why: "Abdullah ibn Rawahah was walking in front of him." },
        { q: "Who objected to the poetry?", a: "Umar", wrong: ["Ali", "Bilal", "Anas"], why: "Umar said: in the sanctuary you utter poetry?" },
        { q: "What did the Prophet ﷺ say?", a: "Leave him", wrong: ["Stop him", "Send him home", "Take his sword"], why: "Leave him, O Umar." }
      ]
    },
    {
      slug: "are-you-so",
      title: "Are you really so?",
      line: "Ibn Rawahah feared praise he did not deserve.",
      facts: ["He fainted, and his sister cried out his good qualities.", "When he woke he said: I was asked, are you really so?", "So she did not wail at his death."],
      source: hadith("bukhari", "4267", "An-Nu'man ibn Bashir", "Sahih", "Abdullah ibn Rawahah fainted and his sister cried, listing his good qualities. When he woke he said: every time you said something, I was asked: are you really so?", "Are you really so"),
      difficulty: 4,
      questions: [
        { q: "What did his sister do when he fainted?", a: "Cried out his good qualities", wrong: ["Laughed", "Ran away", "Sang"], why: "She went on calling him by his good qualities." },
        { q: "What was he asked each time?", a: "Are you really so?", wrong: ["Are you hungry?", "Where are you?", "Who is she?"], why: "I was asked: are you really so?" },
        { q: "Ibn Rawahah liked being praised loudly.", tf: false, why: "He warned his sister against it." }
      ]
    },
    {
      slug: "third-commander",
      title: "The third commander",
      line: "At Mu'tah, Ibn Rawahah took the flag third and was martyred.",
      facts: ["The Prophet ﷺ named three leaders for Mu'tah.", "Zayd first, then Ja'far, then Abdullah ibn Rawahah.", "All three were martyred, one after the other."],
      source: hadith("bukhari", "4261", "Abdullah ibn Umar", "Sahih", "The Prophet ﷺ made Zayd commander at Mu'tah and said: if Zayd is killed, Ja'far; and if Ja'far is killed, Abdullah ibn Rawahah.", "Abdullah bin Rawaha should take over his position"),
      difficulty: 3,
      questions: [
        { q: "Which leader was Ibn Rawahah at Mu'tah?", a: "The third", wrong: ["The first", "The second", "He stayed home"], why: "If Ja'far is martyred, Abdullah ibn Rawahah takes over." },
        { q: "Who led before Ibn Rawahah?", a: "Zayd and Ja'far", wrong: ["Abu Bakr and Umar", "Khalid and Amr", "Ali and Hamzah"], why: "Zayd first, then Ja'far." },
        { q: "All three leaders at Mu'tah were martyred.", tf: true, why: "Each took the flag and was martyred." }
      ]
    }
  ]
};

const KHABBAB: DeepUnit = {
  key: "khabbab",
  topicId: "sahabah",
  branchId: "sahabi-khabbab-ibn-al-aratt",
  branch: { title: "Khabbab ibn al-Aratt", description: "The blacksmith who stayed firm under torture in Makkah, and feared the riches that came later." },
  name: "Khabbab ibn al-Aratt",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "the-blacksmith",
      title: "The blacksmith's debt",
      line: "Khabbab the blacksmith refused to leave Islam for his money.",
      facts: ["Khabbab was a blacksmith in Makkah.", "Al-As ibn Wail owed him money and said: leave Islam first.", "Khabbab refused, and Allah revealed 19:77 about Al-As."],
      quote: quranQuote(19, 77),
      source: hadith("bukhari", "2091", "Khabbab ibn al-Aratt", "Sahih", "I was a blacksmith, and Al-As ibn Wail owed me money. He said: I will not pay you unless you disbelieve in Muhammad ﷺ. I refused. Then the ayah came: have you seen the one who disbelieved in Our signs and said: I will surely be given wealth and children?", "I was a blacksmith in the Pre-Islamic period"),
      difficulty: 2,
      questions: [
        { q: "What was Khabbab's job?", a: "Blacksmith", wrong: ["Farmer", "Sailor", "Shepherd"], why: "I was a blacksmith." },
        { q: "What did Al-As want before paying?", a: "That Khabbab leave Islam", wrong: ["More time", "A new sword", "A camel"], why: "I will not pay you unless you disbelieve in Muhammad ﷺ." },
        { q: "Khabbab gave up Islam to get his money.", tf: false, why: "He refused." }
      ]
    },
    {
      slug: "in-the-shade",
      title: "Patience by the Kaaba",
      line: "Khabbab asked for help, and was taught patience and hope.",
      facts: ["The Muslims suffered greatly in Makkah.", "Khabbab asked the Prophet ﷺ to make dua for help.", "He was told: earlier believers bore worse, and Islam will be complete."],
      source: hadith("bukhari", "3852", "Khabbab ibn al-Aratt", "Sahih", "We were suffering from the pagans and I asked the Prophet ﷺ in the shade of the Kaaba to pray for us. He said believers before were combed with iron combs and did not leave their faith, and Allah will complete this religion until a rider travels from Sana to Hadramawt fearing none but Allah.", "Allah will surely complete this religion"),
      difficulty: 3,
      questions: [
        { q: "Where was the Prophet ﷺ when Khabbab came?", a: "In the shade of the Kaaba", wrong: ["In Madinah", "In a cave", "In the market"], why: "He was leaning in the shade of the Kaaba." },
        { q: "What did the Prophet ﷺ promise?", a: "Allah will complete this religion", wrong: ["They will get rich", "The pain will stop that day", "They must leave Islam"], why: "Allah will surely complete this religion." },
        { q: "Earlier believers also suffered for their faith.", tf: true, why: "They were combed with iron combs and stayed firm." }
      ]
    },
    {
      slug: "beard-moving",
      title: "Watching the Prophet ﷺ pray",
      line: "Khabbab knew the Prophet ﷺ recited in Dhuhr by his beard moving.",
      facts: ["Dhuhr and Asr are recited silently.", "Khabbab was asked how he knew the Prophet ﷺ recited in them.", "He said: by the movement of his beard."],
      source: hadith("bukhari", "746", "Abu Ma'mar", "Sahih", "We asked Khabbab whether the Prophet ﷺ recited in Dhuhr and Asr. He said yes. We asked how he knew, and he said: by the movement of his beard.", "By the movement of his beard"),
      difficulty: 3,
      questions: [
        { q: "How did Khabbab know the Prophet ﷺ recited in Dhuhr?", a: "His beard moved", wrong: ["He heard it loudly", "Someone told him", "He guessed"], why: "By the movement of his beard." },
        { q: "Which prayers are recited silently?", a: "Dhuhr and Asr", wrong: ["Fajr and Maghrib", "Isha only", "Eid"], why: "He was asked about Dhuhr and Asr." },
        { q: "The Prophet ﷺ recited in Dhuhr and Asr.", tf: true, why: "Khabbab replied in the affirmative." }
      ]
    },
    {
      slug: "musabs-cloak",
      title: "Mus'ab's short cloak",
      line: "Khabbab remembered Mus'ab, buried in one short cloak.",
      facts: ["Mus'ab ibn Umayr was martyred at Uhud.", "His cloak covered either his head or his feet.", "They covered his head and put grass on his feet."],
      source: hadith("bukhari", "3897", "Abu Wa'il", "Sahih", "Khabbab said: some of us died without taking any reward in this world; one was Mus'ab ibn Umayr, martyred at Uhud, leaving only a cloak. Covering his head left his feet bare, so the Prophet ﷺ told us to cover his head and put idhkhir grass on his feet.", "who was martyred on the day (of the battle) of Uhud leaving a striped woolen cloak"),
      difficulty: 3,
      questions: [
        { q: "Who did Khabbab remember?", a: "Mus'ab ibn Umayr", wrong: ["Abu Jahl", "Abu Lahab", "Abu Sufyan"], why: "One of them was Mus'ab ibn Umayr." },
        { q: "What did they put on Mus'ab's feet?", a: "Grass", wrong: ["His sword", "Sand", "Palm leaves"], why: "Idhkhir grass on his feet." },
        { q: "Mus'ab left behind great riches.", tf: false, why: "He left only a woolen cloak." }
      ]
    },
    {
      slug: "fearing-riches",
      title: "Afraid of riches",
      line: "When rich and sick, Khabbab feared the world's wealth.",
      facts: ["Khabbab was very sick, with seven burn treatments.", "He said: our friends left without enjoying this world.", "He would have wished for death, but the Prophet ﷺ forbade it."],
      source: hadith("bukhari", "5672", "Qays ibn Abi Hazim", "Sahih", "We visited Khabbab, who had been cauterized seven times. He said: our companions who died left without their reward being reduced by this world, but we have so much wealth. Had the Prophet ﷺ not forbidden us to wish for death, I would have wished for it.", "Had the Prophet … not forbidden us to wish for death, I would have wished for it"),
      difficulty: 4,
      questions: [
        { q: "What did the Prophet ﷺ forbid?", a: "Wishing for death", wrong: ["Visiting the sick", "Building houses", "Eating dates"], why: "The Prophet ﷺ forbade us to wish for death." },
        { q: "Why was Khabbab worried?", a: "He had much wealth", wrong: ["He was poor", "He was lost", "He had no friends"], why: "We have got so much wealth." },
        { q: "A Muslim should not wish for death.", tf: true, why: "The Prophet ﷺ forbade wishing for death." }
      ]
    }
  ]
};

const ABU_SAID: DeepUnit = {
  key: "abu-said",
  topicId: "sahabah",
  branchId: "sahabi-abu-said-al-khudri",
  branch: { title: "Abu Sa'id al-Khudri", description: "The young Ansari who learned and passed on a great amount of the Sunnah." },
  name: "Abu Sa'id al-Khudri",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "a-day-for-women",
      title: "A day for the women",
      line: "Abu Sa'id told how women asked for their own lesson day.",
      facts: ["The men took most of the Prophet's ﷺ time.", "The women asked for a day of their own.", "He gave them a day to teach them."],
      source: hadith("bukhari", "101", "Abu Sa'id al-Khudri", "Sahih", "Some women asked the Prophet ﷺ to fix a day for them, as the men took all his time. He promised them a day for lessons and commands.", "Some women requested the Prophet"),
      difficulty: 2,
      questions: [
        { q: "What did the women ask for?", a: "A day of lessons for them", wrong: ["A new masjid", "Gold", "A journey"], why: "They asked him to fix a day for them." },
        { q: "Did the Prophet ﷺ agree?", a: "Yes, he gave them a day", wrong: ["No", "Only once a year", "He sent them away"], why: "He promised them one day for religious lessons." },
        { q: "Women in the Prophet's ﷺ time learned the religion.", tf: true, why: "He gave them a day for lessons." }
      ]
    },
    {
      slug: "fatihah-ruqyah",
      title: "Al-Fatihah as a cure",
      line: "Companions cured a stung chief by reciting Al-Fatihah.",
      facts: ["A tribe refused the companions as guests.", "Their chief was stung, and one companion recited Al-Fatihah over him.", "He got up healed, and the Prophet ﷺ said: you did right."],
      quote: quranQuote(1, 2),
      source: hadith("bukhari", "2276", "Abu Sa'id al-Khudri", "Sahih", "A tribe refused the companions hospitality; then their chief was stung. One companion recited Al-Fatihah and blew over him, and he got up as if freed from a chain. The Prophet ﷺ said: how did you know it is a ruqyah? You did right.", "How did you come to know … recited as Ruqya"),
      difficulty: 3,
      questions: [
        { q: "Which surah did the companion recite?", a: "Al-Fatihah", wrong: ["Al-Baqarah", "Yasin", "Al-Kahf"], why: "One of them recited Surat-ul-Fatiha." },
        { q: "What happened to the chief?", a: "He got up healed", wrong: ["He got worse", "He ran away", "Nothing"], why: "He got up as if released from a chain." },
        { q: "The Prophet ﷺ said they did right.", tf: true, why: "You have done the right thing." }
      ]
    },
    {
      slug: "mud-and-water",
      title: "Mud on his forehead",
      line: "Abu Sa'id saw mud on the Prophet's ﷺ forehead on Laylat al-Qadr.",
      facts: ["The Prophet ﷺ saw himself prostrating in mud and water.", "He said: seek Laylat al-Qadr in the odd last ten nights.", "That night it rained and the masjid roof leaked."],
      source: hadith("bukhari", "2027", "Abu Sa'id al-Khudri", "Sahih", "The Prophet ﷺ said: I saw myself prostrating in mud and water on the morning of that night, so seek it in the odd nights of the last ten. It rained that night, the roof leaked, and I saw mud on his forehead on the morning of the twenty-first.", "I saw myself prostrating in mud and water"),
      difficulty: 4,
      questions: [
        { q: "When should we seek Laylat al-Qadr?", a: "Odd nights of the last ten", wrong: ["The first night", "Any day in Shawwal", "Only the 15th"], why: "Look for it in the last ten nights and the odd ones." },
        { q: "What did the Prophet ﷺ see himself doing?", a: "Prostrating in mud and water", wrong: ["Riding a camel", "Climbing a mountain", "Swimming"], why: "I saw myself prostrating in mud and water." },
        { q: "Rain fell on that night of Laylat al-Qadr.", tf: true, why: "It rained that night and the roof dribbled." }
      ]
    },
    {
      slug: "a-third",
      title: "A third of the Quran",
      line: "Abu Sa'id taught that Al-Ikhlas equals a third of the Quran.",
      facts: ["A man kept reciting Qul huwa Allahu ahad.", "Another thought that was too little.", "The Prophet ﷺ said: it equals a third of the Quran."],
      quote: quranQuote(112, 1),
      source: hadith("bukhari", "5013", "Abu Sa'id al-Khudri", "Sahih", "A man heard another reciting Say: He is Allah, One, again and again, and thought it was little. The Prophet ﷺ said: by Him in Whose hand is my soul, it equals a third of the Quran.", "this Surah is equal to one-third"),
      difficulty: 2,
      questions: [
        { q: "Which surah equals a third of the Quran?", a: "Al-Ikhlas", wrong: ["Al-Fatihah", "An-Nas", "Al-Kawthar"], why: "This surah is equal to one-third of the Quran." },
        { q: "How does Al-Ikhlas begin?", a: "Say: He is Allah, One", wrong: ["In the name of Allah", "Read!", "By the dawn"], why: "Say He is Allah, (the) One, 112:1." },
        { q: "The man thought reciting it was not enough.", tf: true, why: "He thought that it was not enough to recite." }
      ]
    },
    {
      slug: "my-companions",
      title: "Do not curse my companions",
      line: "Abu Sa'id narrated: do not curse my companions.",
      facts: ["The Prophet ﷺ said: do not abuse my companions.", "Gold like Mount Uhud from you would not equal their handful.", "This shows the high rank of the Sahabah."],
      source: hadith("bukhari", "3673", "Abu Sa'id al-Khudri", "Sahih", "The Prophet ﷺ said: do not abuse my companions; if one of you spent gold like Uhud, it would not equal a mudd of theirs, or even half of it.", "Do not abuse my companions"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ forbid about his companions?", a: "Abusing them", wrong: ["Learning from them", "Loving them", "Following them"], why: "Do not abuse my companions." },
        { q: "What would gold like Uhud not equal?", a: "A handful of theirs", wrong: ["A palace", "A big army", "A city"], why: "It would not equal a mudd or half a mudd of theirs." },
        { q: "The Sahabah have a very high rank.", tf: true, why: "Their small charity outweighs a mountain of ours." }
      ]
    },
    {
      slug: "changing-evil",
      title: "Change it with your hand",
      line: "Abu Sa'id taught: change wrong with hand, tongue or heart.",
      facts: ["A man spoke up when a governor put the Eid khutbah first.", "Abu Sa'id said: he has done his duty.", "Change wrong with your hand, then tongue, then heart."],
      source: hadith("muslim", "49a", "Abu Sa'id al-Khudri", "Sahih", "When the khutbah was put before the Eid prayer, a man objected. Abu Sa'id said: he has done his duty; I heard the Prophet ﷺ say: whoever sees a wrong, let him change it with his hand, if not then with his tongue, if not then hate it in his heart, and that is the weakest faith.", "He who amongst you sees something abominable should modify it with the help of his hand"),
      difficulty: 4,
      questions: [
        { q: "What is the first way to change a wrong?", a: "With your hand", wrong: ["With your heart", "By ignoring it", "By shouting"], why: "Modify it with the help of his hand." },
        { q: "What is the weakest level of faith?", a: "Hating it in your heart", wrong: ["Changing it by hand", "Speaking up", "Doing nothing"], why: "That is the least of faith." },
        { q: "Who said the man had done his duty?", a: "Abu Sa'id", wrong: ["Marwan", "Abu Jahl", "Wahshi"], why: "Abu Sa'id remarked: he has performed his duty." }
      ]
    }
  ]
};

const UTHMAN_MAZUN: DeepUnit = {
  key: "uthman-mazun",
  topicId: "sahabah",
  branchId: "sahabi-uthman-ibn-mazun",
  branch: { title: "Uthman ibn Maz'un", description: "An early emigrant devoted to worship, whose good deeds flowed like a spring." },
  name: "Uthman ibn Maz'un",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "balance",
      title: "No giving up marriage",
      line: "The Prophet ﷺ told Uthman ibn Maz'un not to give up marriage.",
      facts: ["Uthman ibn Maz'un wanted to give up marriage for worship.", "The Prophet ﷺ did not allow it.", "Islam asks for balance, not leaving the world."],
      source: hadith("bukhari", "5073", "Sa'd ibn Abi Waqqas", "Sahih", "The Prophet ﷺ forbade Uthman ibn Maz'un from giving up marriage; had he allowed him, others would have done the same.", "to abstain from marrying"),
      difficulty: 3,
      questions: [
        { q: "What did Uthman ibn Maz'un want to give up?", a: "Marriage", wrong: ["Prayer", "Fasting", "Charity"], why: "He wished to abstain from marrying." },
        { q: "Did the Prophet ﷺ allow it?", a: "No", wrong: ["Yes", "Only for a year", "Only in Makkah"], why: "He forbade Uthman ibn Maz'un." },
        { q: "Islam teaches balance in worship and life.", tf: true, why: "He was not allowed to leave marriage." }
      ]
    },
    {
      slug: "drawn-by-lot",
      title: "A home with the Ansar",
      line: "Uthman ibn Maz'un was given a home by lot with the Ansar.",
      facts: ["In Madinah, the Ansar drew lots to host the emigrants.", "Uthman came to the house of Umm al-Ala.", "She nursed him when he fell ill."],
      source: hadith("bukhari", "3929", "Umm al-Ala", "Sahih", "The Ansar drew lots for where the emigrants would live, and Uthman ibn Maz'un came to us. He fell ill and I nursed him until he died.", "the Ansar drew lots concerning the dwelling of the Emigrants"),
      difficulty: 2,
      questions: [
        { q: "How did the Ansar share out the emigrants?", a: "By drawing lots", wrong: ["By a race", "By money", "By age"], why: "The Ansar drew lots for the emigrants." },
        { q: "Whose house did Uthman live in?", a: "Umm al-Ala's", wrong: ["Abu Jahl's", "Caesar's", "Abu Lahab's"], why: "Uthman was decided to dwell with them." },
        { q: "Umm al-Ala nursed him when he was ill.", tf: true, why: "I nursed him till he died." }
      ]
    },
    {
      slug: "how-do-you-know",
      title: "How do you know?",
      line: "At his death, the Prophet ﷺ taught: only Allah knows our end.",
      facts: ["Umm al-Ala said: I testify that Allah has honored you.", "The Prophet ﷺ asked: how do you know?", "He said: I wish him good, but only Allah knows."],
      source: hadith("bukhari", "1243", "Umm al-Ala", "Sahih", "When Uthman ibn Maz'un died, I said: I testify that Allah has honored you. The Prophet ﷺ said: how do you know Allah has honored him? I wish him good, but by Allah, I do not know what Allah will do, though I am His Messenger.", "How do you know that Allah has honored him"),
      difficulty: 4,
      questions: [
        { q: "What did the Prophet ﷺ ask Umm al-Ala?", a: "How do you know?", wrong: ["Where is he?", "Who washed him?", "Why cry?"], why: "How do you know that Allah has honored him?" },
        { q: "What does this teach us?", a: "Only Allah knows a person's end", wrong: ["We can be sure of Paradise", "Do not pray for the dead", "Never speak at funerals"], why: "I do not know what Allah will do." },
        { q: "Umm al-Ala later stopped declaring people righteous.", tf: true, why: "She said she would never attest anyone's righteousness after that." }
      ]
    },
    {
      slug: "flowing-spring",
      title: "A flowing spring",
      line: "Umm al-Ala dreamt of a flowing spring for Uthman ibn Maz'un.",
      facts: ["After his death, Umm al-Ala saw a dream.", "She saw a spring flowing for Uthman.", "The Prophet ﷺ said: it is his good deeds, still flowing."],
      source: hadith("bukhari", "7018", "Umm al-Ala", "Sahih", "Later I saw in a dream a flowing spring for Uthman. I told the Prophet ﷺ and he said: that is his good deeds, still going on for him.", "That is (the symbol of) his good deeds"),
      difficulty: 3,
      questions: [
        { q: "What did Umm al-Ala see in her dream?", a: "A flowing spring", wrong: ["A tall tree", "A palace", "A ship"], why: "I saw in a dream a flowing spring for Uthman." },
        { q: "What did the spring stand for?", a: "His good deeds", wrong: ["His wealth", "His house", "His camels"], why: "That is his good deeds." },
        { q: "Good deeds can keep giving reward after death.", tf: true, why: "Their reward is going on for him." }
      ]
    },
    {
      slug: "a-stone-at-his-grave",
      title: "A stone at his grave",
      line: "He ﷺ carried a stone himself to mark Uthman ibn Maz'un's grave.",
      facts: ["Told by al-Muttalib", "The man sent for it could not carry the stone", "He ﷺ placed it at the head of the grave"],
      source: hadith("abudawud", "3206", "Al-Muttalib", "Hasan (Al-Albani)", "Al-Muttalib said: when Uthman ibn Maz'un died and was buried, the Prophet ﷺ told a man to bring a stone, but he could not carry it. The Messenger of Allah ﷺ went over to it and rolled up his sleeves, then carried it and placed it at his head, saying: I am marking my brother's grave with it, and I shall bury beside him those of my family who die.", "He then carried it and placed it at his head"),
      difficulty: 3,
      questions: [
        { q: "What did he ﷺ carry to the grave of Uthman ibn Maz'un?", a: "A heavy stone", wrong: ["A plank of wood", "A clay jar", "A bundle of sticks"], why: "The man could not carry the stone, so he ﷺ carried it and placed it at his head." },
        { q: "What did he ﷺ call Uthman ibn Maz'un at the grave?", a: "My brother", wrong: ["My uncle", "My neighbor", "My teacher"], why: "I am marking my brother's grave with it, he ﷺ said." },
        { q: "He ﷺ said he would bury those of his family who die beside Uthman.", tf: true, why: "I shall bury beside him those of my family who die, he ﷺ said." }
      ]
    }
  ]
};

const ABU_DARDA: DeepUnit = {
  key: "abu-darda",
  topicId: "sahabah",
  branchId: "sahabi-abu-ad-darda",
  branch: { title: "Abu ad-Darda", description: "The Ansari who gathered the Quran and taught it in Damascus." },
  name: "Abu ad-Darda",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "his-name",
      title: "The wise man of this Ummah",
      line: "Abu ad-Darda, Uwaymir, was the wise man of this Ummah.",
      facts: ["His name was Uwaymir ibn Zayd ibn Qays", "He was al-Ansari al-Khazraji", "He was the judge of Damascus"],
      source: siyar(2, 335, "Abu ad-Darda", "Abu ad-Darda, Uwaymir ibn Zayd ibn Qays: the imam, the example to follow, the judge of Damascus and the companion of the Messenger of Allah ﷺ. It is also said Uwaymir ibn Amir, or ibn Abdullah, or ibn Tha'labah, al-Ansari al-Khazraji. He is the wise man of this Ummah and the master of the reciters in Damascus. Ibn Abi Hatim: it is also said his name is Amir ibn Malik. He narrated a number of hadith from the Prophet ﷺ.", "حكيم هذه الأمة، وسيد القراء بدمشق"),
      difficulty: 2,
      questions: [
        { q: "What was Abu ad-Darda's own name?", a: "Uwaymir", wrong: ["Khalid", "Jundub", "Hudhayfah"], source: siyar(2, 335, "Abu ad-Darda", "Abu ad-Darda, Uwaymir ibn Zayd ibn Qays: the imam, the example to follow, the judge of Damascus and the companion of the Messenger of Allah ﷺ. It is also said Uwaymir ibn Amir, or ibn Abdullah, or ibn Tha'labah, al-Ansari al-Khazraji. He is the wise man of this Ummah and the master of the reciters in Damascus. Ibn Abi Hatim: it is also said his name is Amir ibn Malik. He narrated a number of hadith from the Prophet ﷺ.", "أبو الدرداء، عويمر بن زيد بن قيس"), why: "Abu ad-Darda, Uwaymir ibn Zayd ibn Qays." },
        { q: "What does adh-Dhahabi call Abu ad-Darda?", a: "The wise man of this Ummah", wrong: ["The sword of Allah", "The keeper of the secret", "The lion of Allah"], why: "He is the wise man of this Ummah." },
        { q: "In which city was Abu ad-Darda the master of the reciters?", a: "Damascus", wrong: ["Kufa", "Basra", "Makkah"], why: "The master of the reciters in Damascus." },
        { q: "Abu ad-Darda was from the Khazraj of the Ansar.", tf: true, source: siyar(2, 335, "Abu ad-Darda", "Abu ad-Darda, Uwaymir ibn Zayd ibn Qays: the imam, the example to follow, the judge of Damascus and the companion of the Messenger of Allah ﷺ. It is also said Uwaymir ibn Amir, or ibn Abdullah, or ibn Tha'labah, al-Ansari al-Khazraji. He is the wise man of this Ummah and the master of the reciters in Damascus. Ibn Abi Hatim: it is also said his name is Amir ibn Malik. He narrated a number of hadith from the Prophet ﷺ.", "ابن ثعلبة بن عبد الله ms1336 الأنصاري، الخزرجي"), why: "Adh-Dhahabi calls him al-Ansari al-Khazraji." }
      ]
    },
    {
      slug: "trade-or-worship",
      title: "Trade or worship",
      line: "Abu ad-Darda left trade to give himself to worship.",
      facts: ["He was a merchant before Islam", "Trade and worship did not come together for him", "Adh-Dhahabi: family rights must still be met"],
      source: siyar(2, 337, "Abu ad-Darda", "One hundred and seventy-nine hadith are narrated from him. Al-Bukhari and Muslim agree on two of them, al-Bukhari alone has three, and Muslim alone eight. Al-A'mash, from Khaythamah: Abu ad-Darda said: I was a merchant before the Prophet ﷺ was sent. When Islam came, I tried to join trade and worship, but they did not come together,", "كنت تاجرا قبل المبعث"),
      difficulty: 3,
      questions: [
        { q: "What was Abu ad-Darda's work before Islam?", a: "He was a merchant", wrong: ["He was a farmer", "He was a soldier", "He was a poet"], why: "I was a merchant before the Prophet ﷺ was sent." },
        { q: "What did Abu ad-Darda choose when trade and worship clashed?", a: "He held to worship", wrong: ["He held to trade", "He moved to Makkah", "He did both more"], source: siyar(2, 338, "Abu ad-Darda", "so I left trade and held to worship. Adh-Dhahabi: the best is to join both, with jihad; this that he said is the way of a group of the early Muslims. People differ: some can join both, like as-Siddiq and Abd ar-Rahman ibn Awf, some can do only worship, and all of it is allowed; but the rights of the wife and children must be met. Sa'id ibn Abd al-Aziz: Abu ad-Darda accepted Islam on the day of Badr, then was at Uhud; his Islam came a little late.", "فتركت التجارة، ولزمت العبادة"), why: "So I left trade and held to worship." },
        { q: "What does adh-Dhahabi say is best?", a: "Joining both, with jihad", wrong: ["Only trade", "Only sleep", "Only travel"], source: siyar(2, 338, "Abu ad-Darda", "so I left trade and held to worship. Adh-Dhahabi: the best is to join both, with jihad; this that he said is the way of a group of the early Muslims. People differ: some can join both, like as-Siddiq and Abd ar-Rahman ibn Awf, some can do only worship, and all of it is allowed; but the rights of the wife and children must be met. Sa'id ibn Abd al-Aziz: Abu ad-Darda accepted Islam on the day of Badr, then was at Uhud; his Islam came a little late.", "الأفضل جمع الأمرين مع الجهاد"), why: "The best is to join both matters, with jihad." },
        { q: "Adh-Dhahabi says the rights of wife and children must still be met.", tf: true, source: siyar(2, 338, "Abu ad-Darda", "so I left trade and held to worship. Adh-Dhahabi: the best is to join both, with jihad; this that he said is the way of a group of the early Muslims. People differ: some can join both, like as-Siddiq and Abd ar-Rahman ibn Awf, some can do only worship, and all of it is allowed; but the rights of the wife and children must be met. Sa'id ibn Abd al-Aziz: Abu ad-Darda accepted Islam on the day of Badr, then was at Uhud; his Islam came a little late.", "ولكن لا بد من النهضة بحقوق الزوجة والعيال"), why: "But the rights of the wife and children must be met." }
      ]
    },
    {
      slug: "late-to-islam",
      title: "Last of the Ansar to Islam",
      line: "Abu ad-Darda came to Islam late, on the day of Badr.",
      facts: ["He accepted Islam on the day of Badr", "He was one of the last Ansar to Islam", "Umar placed him with the people of Badr"],
      source: siyar(2, 341, "Abu ad-Darda", "Sa'id ibn Abd al-Aziz: Abu ad-Darda accepted Islam on the day of Badr and was at Uhud, and Umar gave him four hundred a month, placing him with the people of Badr. Makhul: the Companions used to say: the most merciful of us to us is Abu Bakr, the one who speaks the truth most is Umar, our trustworthy one is Abu Ubaydah, the most knowing of halal and haram is Mu'adh, our best reciter is Ubayy, and a man with knowledge is Ibn Mas'ud; and Uwaymir Abu ad-Darda followed them in wisdom. Ibn Ishaq: the Companions used to say: the one of us who follows knowledge and action most is Abu ad-Darda.", "أن أبا الدرداء أسلم يوم بدر، وشهد أحدا"),
      difficulty: 3,
      questions: [
        { q: "On which day did Abu ad-Darda accept Islam?", a: "The day of Badr", wrong: ["The day of the Hijrah", "The day of Khaybar", "The conquest of Makkah"], why: "Abu ad-Darda accepted Islam on the day of Badr." },
        { q: "How did Abu az-Zahiriyyah describe Abu ad-Darda's Islam?", a: "One of the last Ansar to accept it", wrong: ["The first of the Ansar", "The first of Quraysh", "Before the Hijrah"], source: siyar(2, 340, "Abu ad-Darda", "Abu az-Zahiriyyah: Abu ad-Darda was one of the last of the Ansar to accept Islam.", "كان أبو الدرداء من آخر الأنصار إسلاما"), why: "Abu ad-Darda was one of the last of the Ansar to accept Islam." },
        { q: "How much did Umar give Abu ad-Darda each month?", a: "Four hundred", wrong: ["Forty", "Four thousand", "One hundred"], source: siyar(2, 341, "Abu ad-Darda", "Sa'id ibn Abd al-Aziz: Abu ad-Darda accepted Islam on the day of Badr and was at Uhud, and Umar gave him four hundred a month, placing him with the people of Badr. Makhul: the Companions used to say: the most merciful of us to us is Abu Bakr, the one who speaks the truth most is Umar, our trustworthy one is Abu Ubaydah, the most knowing of halal and haram is Mu'adh, our best reciter is Ubayy, and a man with knowledge is Ibn Mas'ud; and Uwaymir Abu ad-Darda followed them in wisdom. Ibn Ishaq: the Companions used to say: the one of us who follows knowledge and action most is Abu ad-Darda.", "وفرض له عمر في أربع مائة"), why: "Umar gave him four hundred a month." },
        { q: "With whom did Umar place Abu ad-Darda in pay?", a: "The people of Badr", wrong: ["The people of Makkah", "The new Muslims", "The traders"], source: siyar(2, 341, "Abu ad-Darda", "Sa'id ibn Abd al-Aziz: Abu ad-Darda accepted Islam on the day of Badr and was at Uhud, and Umar gave him four hundred a month, placing him with the people of Badr. Makhul: the Companions used to say: the most merciful of us to us is Abu Bakr, the one who speaks the truth most is Umar, our trustworthy one is Abu Ubaydah, the most knowing of halal and haram is Mu'adh, our best reciter is Ubayy, and a man with knowledge is Ibn Mas'ud; and Uwaymir Abu ad-Darda followed them in wisdom. Ibn Ishaq: the Companions used to say: the one of us who follows knowledge and action most is Abu ad-Darda.", "ألحقه في البدريين"), why: "He placed him with the people of Badr." }
      ]
    },
    {
      slug: "recited-to-him",
      title: "He recited to the Prophet ﷺ",
      line: "Abu ad-Darda learned the Quran from the Prophet ﷺ himself.",
      facts: ["He recited the Quran to the Prophet ﷺ", "He gathered the whole Quran in his ﷺ lifetime", "He taught recitation in Damascus"],
      source: siyar(2, 336, "Abu ad-Darda", "He is counted among those who recited the Quran to the Prophet ﷺ, and we never heard that he recited to anyone else. He is counted among those who gathered the whole Quran in the lifetime of the Messenger of Allah ﷺ. He sat to teach recitation in Damascus in the caliphate of Uthman and before it. Anas, Fadalah ibn Ubayd, Ibn Abbas, Abu Umamah, Abdullah ibn Amr and other senior Companions narrated from him, as did Jubayr ibn Nufayr, Abu Idris al-Khawlani, Alqamah, Sa'id ibn al-Musayyib, his wife Umm ad-Darda the scholar, and his son Bilal ibn Abi ad-Darda. He became judge of Damascus in the time of Uthman, and he is the first of its judges we know of. His house was at Bab al-Barid.", "وهو معدود فيمن تلا على النبي -صلى الله عليه وسلم-"),
      difficulty: 3,
      questions: [
        { q: "To whom did Abu ad-Darda recite the Quran?", a: "The Prophet ﷺ", wrong: ["Ubayy ibn Ka'b", "Ibn Mas'ud", "Zayd ibn Thabit"], why: "He is counted among those who recited to the Prophet ﷺ." },
        { q: "When did Abu ad-Darda gather the whole Quran?", a: "In the Prophet's ﷺ lifetime", wrong: ["In Umar's time", "In Uthman's time", "After Yarmuk"], source: siyar(2, 336, "Abu ad-Darda", "He is counted among those who recited the Quran to the Prophet ﷺ, and we never heard that he recited to anyone else. He is counted among those who gathered the whole Quran in the lifetime of the Messenger of Allah ﷺ. He sat to teach recitation in Damascus in the caliphate of Uthman and before it. Anas, Fadalah ibn Ubayd, Ibn Abbas, Abu Umamah, Abdullah ibn Amr and other senior Companions narrated from him, as did Jubayr ibn Nufayr, Abu Idris al-Khawlani, Alqamah, Sa'id ibn al-Musayyib, his wife Umm ad-Darda the scholar, and his son Bilal ibn Abi ad-Darda. He became judge of Damascus in the time of Uthman, and he is the first of its judges we know of. His house was at Bab al-Barid.", "وهو معدود فيمن جمع القرآن في حياة رسول الله"), why: "He is counted among those who gathered the Quran in his ﷺ lifetime." },
        { q: "Where did Abu ad-Darda sit to teach recitation?", a: "Damascus", wrong: ["Madinah", "Kufa", "Hims"], source: siyar(2, 336, "Abu ad-Darda", "He is counted among those who recited the Quran to the Prophet ﷺ, and we never heard that he recited to anyone else. He is counted among those who gathered the whole Quran in the lifetime of the Messenger of Allah ﷺ. He sat to teach recitation in Damascus in the caliphate of Uthman and before it. Anas, Fadalah ibn Ubayd, Ibn Abbas, Abu Umamah, Abdullah ibn Amr and other senior Companions narrated from him, as did Jubayr ibn Nufayr, Abu Idris al-Khawlani, Alqamah, Sa'id ibn al-Musayyib, his wife Umm ad-Darda the scholar, and his son Bilal ibn Abi ad-Darda. He became judge of Damascus in the time of Uthman, and he is the first of its judges we know of. His house was at Bab al-Barid.", "وتصدر للإقراء بدمشق في خلافة عثمان"), why: "He sat to teach recitation in Damascus in the caliphate of Uthman." },
        { q: "Abu ad-Darda's wife was known as a scholar.", tf: true, source: siyar(2, 336, "Abu ad-Darda", "He is counted among those who recited the Quran to the Prophet ﷺ, and we never heard that he recited to anyone else. He is counted among those who gathered the whole Quran in the lifetime of the Messenger of Allah ﷺ. He sat to teach recitation in Damascus in the caliphate of Uthman and before it. Anas, Fadalah ibn Ubayd, Ibn Abbas, Abu Umamah, Abdullah ibn Amr and other senior Companions narrated from him, as did Jubayr ibn Nufayr, Abu Idris al-Khawlani, Alqamah, Sa'id ibn al-Musayyib, his wife Umm ad-Darda the scholar, and his son Bilal ibn Abi ad-Darda. He became judge of Damascus in the time of Uthman, and he is the first of its judges we know of. His house was at Bab al-Barid.", "وزوجته؛ أم الدرداء العالمة"), why: "Adh-Dhahabi names his wife: Umm ad-Darda the scholar." }
      ]
    },
    {
      slug: "four-who-gathered",
      title: "One of four",
      line: "Abu ad-Darda was one of four who gathered the whole Quran.",
      facts: ["Anas named four Ansar who had gathered the Quran.", "They were Abu ad-Darda, Mu'adh, Zayd ibn Thabit and Abu Zayd.", "He knew the whole Quran in the Prophet's ﷺ lifetime."],
      source: hadith("bukhari", "5004", "Anas ibn Malik", "Sahih", "When the Prophet ﷺ died, none had collected the Quran but four: Abu ad-Darda, Mu'adh ibn Jabal, Zayd ibn Thabit and Abu Zayd.", "none had collected … but four persons"),
      difficulty: 2,
      questions: [
        { q: "What had Abu ad-Darda gathered?", a: "The whole Quran", wrong: ["Gold coins", "An army", "Camels"], why: "None had collected the Quran but four." },
        { q: "Who else was among the four?", a: "Mu'adh ibn Jabal", wrong: ["Abu Jahl", "Abu Lahab", "Musaylimah"], why: "Mu'adh, Zayd ibn Thabit and Abu Zayd were the others." },
        { q: "Anas named four men who had gathered the Quran.", tf: true, why: "None had collected the Quran but four persons." }
      ]
    },
    {
      slug: "the-companions-said",
      title: "What the Companions said of him",
      line: "The Companions said Abu ad-Darda followed knowledge with action.",
      facts: ["Each Companion was known for something", "Abu ad-Darda was known for wisdom", "He followed knowledge with action most"],
      source: siyar(2, 341, "Abu ad-Darda", "Sa'id ibn Abd al-Aziz: Abu ad-Darda accepted Islam on the day of Badr and was at Uhud, and Umar gave him four hundred a month, placing him with the people of Badr. Makhul: the Companions used to say: the most merciful of us to us is Abu Bakr, the one who speaks the truth most is Umar, our trustworthy one is Abu Ubaydah, the most knowing of halal and haram is Mu'adh, our best reciter is Ubayy, and a man with knowledge is Ibn Mas'ud; and Uwaymir Abu ad-Darda followed them in wisdom. Ibn Ishaq: the Companions used to say: the one of us who follows knowledge and action most is Abu ad-Darda.", "أتبعنا للعلم والعمل أبو الدرداء"),
      difficulty: 4,
      questions: [
        { q: "In Makhul's report, what was Abu ad-Darda known for?", a: "Wisdom", wrong: ["Mercy", "Trust", "Recitation"], source: siyar(2, 341, "Abu ad-Darda", "Sa'id ibn Abd al-Aziz: Abu ad-Darda accepted Islam on the day of Badr and was at Uhud, and Umar gave him four hundred a month, placing him with the people of Badr. Makhul: the Companions used to say: the most merciful of us to us is Abu Bakr, the one who speaks the truth most is Umar, our trustworthy one is Abu Ubaydah, the most knowing of halal and haram is Mu'adh, our best reciter is Ubayy, and a man with knowledge is Ibn Mas'ud; and Uwaymir Abu ad-Darda followed them in wisdom. Ibn Ishaq: the Companions used to say: the one of us who follows knowledge and action most is Abu ad-Darda.", "وتبعهم عويمر أبو الدرداء بالعقل"), why: "Uwaymir Abu ad-Darda followed them in wisdom." },
        { q: "Who was the most merciful of them, the Companions said?", a: "Abu Bakr", wrong: ["Umar", "Mu'adh", "Ubayy"], source: siyar(2, 341, "Abu ad-Darda", "Sa'id ibn Abd al-Aziz: Abu ad-Darda accepted Islam on the day of Badr and was at Uhud, and Umar gave him four hundred a month, placing him with the people of Badr. Makhul: the Companions used to say: the most merciful of us to us is Abu Bakr, the one who speaks the truth most is Umar, our trustworthy one is Abu Ubaydah, the most knowing of halal and haram is Mu'adh, our best reciter is Ubayy, and a man with knowledge is Ibn Mas'ud; and Uwaymir Abu ad-Darda followed them in wisdom. Ibn Ishaq: the Companions used to say: the one of us who follows knowledge and action most is Abu ad-Darda.", "أرحمنا بنا أبو بكر"), why: "The most merciful of us to us is Abu Bakr." },
        { q: "Who knew halal and haram best, the Companions said?", a: "Mu'adh", wrong: ["Abu Ubaydah", "Umar", "Abu ad-Darda"], source: siyar(2, 341, "Abu ad-Darda", "Sa'id ibn Abd al-Aziz: Abu ad-Darda accepted Islam on the day of Badr and was at Uhud, and Umar gave him four hundred a month, placing him with the people of Badr. Makhul: the Companions used to say: the most merciful of us to us is Abu Bakr, the one who speaks the truth most is Umar, our trustworthy one is Abu Ubaydah, the most knowing of halal and haram is Mu'adh, our best reciter is Ubayy, and a man with knowledge is Ibn Mas'ud; and Uwaymir Abu ad-Darda followed them in wisdom. Ibn Ishaq: the Companions used to say: the one of us who follows knowledge and action most is Abu ad-Darda.", "وأعلمنا بالحرام والحلال معاذ"), why: "The most knowing of us in halal and haram is Mu'adh." },
        { q: "Ibn Ishaq: who followed knowledge and action most?", a: "Abu ad-Darda", wrong: ["Abu Ubaydah", "Ubayy", "Ibn Mas'ud"], why: "The one of us who follows knowledge and action most is Abu ad-Darda." }
      ]
    },
    {
      slug: "one-forgotten-ayah",
      title: "One forgotten ayah",
      line: "For one forgotten ayah, he would travel to Bark al-Ghimad.",
      facts: ["He loved the Quran deeply", "He would travel far for one ayah", "He said: ask me before you lose me"],
      source: siyar(2, 342, "Abu ad-Darda", "Abu ad-Darda said: if I forgot an ayah and found no one to remind me of it except a man at Bark al-Ghimad, I would travel to him. And he said: ask me, for by Allah, if you lose me, you will lose a great man of the Ummah of Muhammad ﷺ. When death came to Mu'adh, they said: advise us. He said: knowledge and faith are in their place; whoever seeks them finds them. Seek knowledge with four: with Uwaymir Abu", "لو أنسيت آية لم أجد أحدا يذكرنيها إلا رجلا ببرك الغماد، رحلت إليه"),
      difficulty: 3,
      questions: [
        { q: "How far would Abu ad-Darda go for one forgotten ayah?", a: "To Bark al-Ghimad", wrong: ["To the next house", "Nowhere at all", "To the market"], why: "If only a man at Bark al-Ghimad could remind me, I would travel to him." },
        { q: "What did Abu ad-Darda tell people to do while he lived?", a: "Ask me", wrong: ["Leave me", "Pay me", "Follow me to war"], source: siyar(2, 342, "Abu ad-Darda", "Abu ad-Darda said: if I forgot an ayah and found no one to remind me of it except a man at Bark al-Ghimad, I would travel to him. And he said: ask me, for by Allah, if you lose me, you will lose a great man of the Ummah of Muhammad ﷺ. When death came to Mu'adh, they said: advise us. He said: knowledge and faith are in their place; whoever seeks them finds them. Seek knowledge with four: with Uwaymir Abu", "سلوني، فوالله لئن فقدتموني"), why: "Ask me, for by Allah, if you lose me, you will lose a great man." },
        { q: "Abu ad-Darda said one forgotten ayah was not worth a journey.", tf: false, why: "He said he would travel to Bark al-Ghimad for it." }
      ]
    },
    {
      slug: "three-things",
      title: "Three things he never left",
      line: "Abu ad-Darda kept three things his Friend ﷺ taught him.",
      facts: ["Fast three days every month.", "Pray the forenoon prayer, called Duha.", "Do not sleep before praying Witr."],
      source: hadith("muslim", "722", "Abu Darda", "Sahih", "My Friend ﷺ told me to do three things I will never leave as long as I live: three fasts each month, the forenoon prayer, and not to sleep until I pray Witr.", "instructed me in three"),
      difficulty: 3,
      questions: [
        { q: "How many fasts each month did he keep?", a: "Three", wrong: ["One", "Ten", "Twenty"], why: "Three fasts during every month." },
        { q: "Which prayer did he pray before sleeping?", a: "Witr", wrong: ["Duha", "Eid", "Jumu'ah"], why: "I should not sleep till I have observed the Witr prayer." },
        { q: "Who did Abu ad-Darda call my Friend?", a: "The Prophet ﷺ", wrong: ["Salman", "Mu'awiyah", "Alqamah"], why: "My Friend ﷺ instructed me in three acts." }
      ]
    },
    {
      slug: "seek-knowledge-with-four",
      title: "Seek knowledge with four",
      line: "Dying, Mu'adh named Abu ad-Darda among four to learn from.",
      facts: ["Mu'adh was asked for advice at his death", "He named four men of knowledge", "Abu ad-Darda was named first"],
      source: siyar(2, 342, "Abu ad-Darda", "Abu ad-Darda said: if I forgot an ayah and found no one to remind me of it except a man at Bark al-Ghimad, I would travel to him. And he said: ask me, for by Allah, if you lose me, you will lose a great man of the Ummah of Muhammad ﷺ. When death came to Mu'adh, they said: advise us. He said: knowledge and faith are in their place; whoever seeks them finds them. Seek knowledge with four: with Uwaymir Abu", "فالتمسوا العلم عند أربعة: عند عويمر أبي"),
      difficulty: 4,
      questions: [
        { q: "Who named Abu ad-Darda among four to seek knowledge from?", a: "Mu'adh ibn Jabal", wrong: ["Umar", "Abu Bakr", "Ali"], why: "When death came to Mu'adh, he said: seek knowledge with four." },
        { q: "Which of these was NOT among Mu'adh's four?", a: "Abu Hurairah", wrong: ["Salman", "Ibn Mas'ud", "Abdullah ibn Salam"], source: siyar(2, 343, "Abu ad-Darda", "ad-Darda, Salman, Ibn Mas'ud, and Abdullah ibn Salam who was a Jew and then accepted Islam. Masruq: I found that the knowledge of the Companions ended with six: Umar, Ali, Ubayy, Zayd, Abu ad-Darda and Ibn Mas'ud. Khalid ibn Ma'dan: Ibn Umar used to say: tell us about the two wise men. It was asked: who are the two wise men? He said: Mu'adh and Abu ad-Darda.", "الدرداء، وسلمان، وابن مسعود، وعبد الله بن سلام"), why: "The four: Abu ad-Darda, Salman, Ibn Mas'ud and Abdullah ibn Salam." },
        { q: "Ibn Umar: who were the two wise men?", a: "Mu'adh and Abu ad-Darda", wrong: ["Abu Bakr and Umar", "Salman and Ammar", "Ubayy and Zayd"], source: siyar(2, 343, "Abu ad-Darda", "ad-Darda, Salman, Ibn Mas'ud, and Abdullah ibn Salam who was a Jew and then accepted Islam. Masruq: I found that the knowledge of the Companions ended with six: Umar, Ali, Ubayy, Zayd, Abu ad-Darda and Ibn Mas'ud. Khalid ibn Ma'dan: Ibn Umar used to say: tell us about the two wise men. It was asked: who are the two wise men? He said: Mu'adh and Abu ad-Darda.", "فيقول: معاذ، وأبو الدرداء"), why: "He said: Mu'adh and Abu ad-Darda." },
        { q: "Masruq: the Companions' knowledge ended with six, Abu ad-Darda among them.", tf: true, source: siyar(2, 343, "Abu ad-Darda", "ad-Darda, Salman, Ibn Mas'ud, and Abdullah ibn Salam who was a Jew and then accepted Islam. Masruq: I found that the knowledge of the Companions ended with six: Umar, Ali, Ubayy, Zayd, Abu ad-Darda and Ibn Mas'ud. Khalid ibn Ma'dan: Ibn Umar used to say: tell us about the two wise men. It was asked: who are the two wise men? He said: Mu'adh and Abu ad-Darda.", "وجدت علم الصحابة انتهى إلى ستة"), why: "Umar, Ali, Ubayy, Zayd, Abu ad-Darda and Ibn Mas'ud." }
      ]
    },
    {
      slug: "sent-to-sham",
      title: "Sent to teach Sham",
      line: "Umar sent Abu ad-Darda to teach the Quran in Sham.",
      facts: ["Sham needed teachers of the Quran", "Abu Ayyub was old and Ubayy was ill", "Mu'adh, Ubadah and Abu ad-Darda went"],
      source: siyar(2, 344, "Abu ad-Darda", "Muhammad ibn Ka'b: five gathered the Quran: Mu'adh, Ubadah ibn as-Samit, Abu ad-Darda, Ubayy and Abu Ayyub. In Umar's time, Yazid ibn Abi Sufyan wrote to him: the people of Sham have grown many and need someone to teach them the Quran and understanding of the religion. Umar called the five and asked for three of them. They said: this one is a very old man, meaning Abu Ayyub, and this one is ill, meaning Ubayy. So Mu'adh, Ubadah and Abu ad-Darda went out. Umar said: begin with Hims. They stayed in Hims until they were pleased with the people; then Ubadah stayed there, Abu ad-Darda went to Damascus, and Mu'adh to Palestine, where he died in the plague of Amwas. Abu ad-Darda stayed in Damascus until he died.", "فخرج: معاذ، وعبادة، وأبو الدرداء"),
      difficulty: 4,
      questions: [
        { q: "Who wrote to Umar asking for teachers for Sham?", a: "Yazid ibn Abi Sufyan", wrong: ["Khalid ibn al-Walid", "Amr ibn al-As", "Abu Ubaydah"], source: siyar(2, 344, "Abu ad-Darda", "Muhammad ibn Ka'b: five gathered the Quran: Mu'adh, Ubadah ibn as-Samit, Abu ad-Darda, Ubayy and Abu Ayyub. In Umar's time, Yazid ibn Abi Sufyan wrote to him: the people of Sham have grown many and need someone to teach them the Quran and understanding of the religion. Umar called the five and asked for three of them. They said: this one is a very old man, meaning Abu Ayyub, and this one is ill, meaning Ubayy. So Mu'adh, Ubadah and Abu ad-Darda went out. Umar said: begin with Hims. They stayed in Hims until they were pleased with the people; then Ubadah stayed there, Abu ad-Darda went to Damascus, and Mu'adh to Palestine, where he died in the plague of Amwas. Abu ad-Darda stayed in Damascus until he died.", "كتب إليه يزيد بن أبي سفيان"), why: "Yazid ibn Abi Sufyan wrote to him." },
        { q: "Why did Abu Ayyub not go to Sham?", a: "He was a very old man", wrong: ["He was ill", "He was in Yemen", "He refused"], source: siyar(2, 344, "Abu ad-Darda", "Muhammad ibn Ka'b: five gathered the Quran: Mu'adh, Ubadah ibn as-Samit, Abu ad-Darda, Ubayy and Abu Ayyub. In Umar's time, Yazid ibn Abi Sufyan wrote to him: the people of Sham have grown many and need someone to teach them the Quran and understanding of the religion. Umar called the five and asked for three of them. They said: this one is a very old man, meaning Abu Ayyub, and this one is ill, meaning Ubayy. So Mu'adh, Ubadah and Abu ad-Darda went out. Umar said: begin with Hims. They stayed in Hims until they were pleased with the people; then Ubadah stayed there, Abu ad-Darda went to Damascus, and Mu'adh to Palestine, where he died in the plague of Amwas. Abu ad-Darda stayed in Damascus until he died.", "هذا شيخ كبير - لأبي أيوب"), why: "They said: this one is a very old man, meaning Abu Ayyub." },
        { q: "Which city did Umar tell them to start with?", a: "Hims", wrong: ["Damascus", "Jerusalem", "Aleppo"], source: siyar(2, 344, "Abu ad-Darda", "Muhammad ibn Ka'b: five gathered the Quran: Mu'adh, Ubadah ibn as-Samit, Abu ad-Darda, Ubayy and Abu Ayyub. In Umar's time, Yazid ibn Abi Sufyan wrote to him: the people of Sham have grown many and need someone to teach them the Quran and understanding of the religion. Umar called the five and asked for three of them. They said: this one is a very old man, meaning Abu Ayyub, and this one is ill, meaning Ubayy. So Mu'adh, Ubadah and Abu ad-Darda went out. Umar said: begin with Hims. They stayed in Hims until they were pleased with the people; then Ubadah stayed there, Abu ad-Darda went to Damascus, and Mu'adh to Palestine, where he died in the plague of Amwas. Abu ad-Darda stayed in Damascus until he died.", "فقال عمر: ابدؤوا بحمص"), why: "Umar said: begin with Hims." },
        { q: "Where did Abu ad-Darda go after Hims?", a: "Damascus", wrong: ["Palestine", "Egypt", "Madinah"], source: siyar(2, 344, "Abu ad-Darda", "Muhammad ibn Ka'b: five gathered the Quran: Mu'adh, Ubadah ibn as-Samit, Abu ad-Darda, Ubayy and Abu Ayyub. In Umar's time, Yazid ibn Abi Sufyan wrote to him: the people of Sham have grown many and need someone to teach them the Quran and understanding of the religion. Umar called the five and asked for three of them. They said: this one is a very old man, meaning Abu Ayyub, and this one is ill, meaning Ubayy. So Mu'adh, Ubadah and Abu ad-Darda went out. Umar said: begin with Hims. They stayed in Hims until they were pleased with the people; then Ubadah stayed there, Abu ad-Darda went to Damascus, and Mu'adh to Palestine, where he died in the plague of Amwas. Abu ad-Darda stayed in Damascus until he died.", "وخرج أبو الدرداء إلى دمشق، ومعاذ إلى فلسطين"), why: "Abu ad-Darda went to Damascus, and Mu'adh to Palestine." },
        { q: "Abu ad-Darda stayed in Damascus until he died.", tf: true, source: siyar(2, 344, "Abu ad-Darda", "Muhammad ibn Ka'b: five gathered the Quran: Mu'adh, Ubadah ibn as-Samit, Abu ad-Darda, Ubayy and Abu Ayyub. In Umar's time, Yazid ibn Abi Sufyan wrote to him: the people of Sham have grown many and need someone to teach them the Quran and understanding of the religion. Umar called the five and asked for three of them. They said: this one is a very old man, meaning Abu Ayyub, and this one is ill, meaning Ubayy. So Mu'adh, Ubadah and Abu ad-Darda went out. Umar said: begin with Hims. They stayed in Hims until they were pleased with the people; then Ubadah stayed there, Abu ad-Darda went to Damascus, and Mu'adh to Palestine, where he died in the plague of Amwas. Abu ad-Darda stayed in Damascus until he died.", "ولم يزل أبو الدرداء بدمشق حتى مات"), why: "Abu ad-Darda stayed in Damascus until he died." }
      ]
    },
    {
      slug: "first-judge",
      title: "The first judge of Damascus",
      line: "Abu ad-Darda was the first known judge of Damascus.",
      facts: ["He became judge under Uthman", "His house was at Bab al-Barid", "He asked people to repeat their case"],
      source: siyar(2, 336, "Abu ad-Darda", "He is counted among those who recited the Quran to the Prophet ﷺ, and we never heard that he recited to anyone else. He is counted among those who gathered the whole Quran in the lifetime of the Messenger of Allah ﷺ. He sat to teach recitation in Damascus in the caliphate of Uthman and before it. Anas, Fadalah ibn Ubayd, Ibn Abbas, Abu Umamah, Abdullah ibn Amr and other senior Companions narrated from him, as did Jubayr ibn Nufayr, Abu Idris al-Khawlani, Alqamah, Sa'id ibn al-Musayyib, his wife Umm ad-Darda the scholar, and his son Bilal ibn Abi ad-Darda. He became judge of Damascus in the time of Uthman, and he is the first of its judges we know of. His house was at Bab al-Barid.", "فهو أول من ذكر لنا من قضاتها"),
      difficulty: 3,
      questions: [
        { q: "In whose time did Abu ad-Darda become judge of Damascus?", a: "Uthman", wrong: ["Abu Bakr", "Ali", "The Prophet ﷺ"], source: siyar(2, 336, "Abu ad-Darda", "He is counted among those who recited the Quran to the Prophet ﷺ, and we never heard that he recited to anyone else. He is counted among those who gathered the whole Quran in the lifetime of the Messenger of Allah ﷺ. He sat to teach recitation in Damascus in the caliphate of Uthman and before it. Anas, Fadalah ibn Ubayd, Ibn Abbas, Abu Umamah, Abdullah ibn Amr and other senior Companions narrated from him, as did Jubayr ibn Nufayr, Abu Idris al-Khawlani, Alqamah, Sa'id ibn al-Musayyib, his wife Umm ad-Darda the scholar, and his son Bilal ibn Abi ad-Darda. He became judge of Damascus in the time of Uthman, and he is the first of its judges we know of. His house was at Bab al-Barid.", "وولي القضاء بدمشق، في دولة عثمان"), why: "He became judge in Damascus in the time of Uthman." },
        { q: "Where was Abu ad-Darda's house in Damascus?", a: "Bab al-Barid", wrong: ["Bab Tuma", "The citadel", "Outside the walls"], source: siyar(2, 336, "Abu ad-Darda", "He is counted among those who recited the Quran to the Prophet ﷺ, and we never heard that he recited to anyone else. He is counted among those who gathered the whole Quran in the lifetime of the Messenger of Allah ﷺ. He sat to teach recitation in Damascus in the caliphate of Uthman and before it. Anas, Fadalah ibn Ubayd, Ibn Abbas, Abu Umamah, Abdullah ibn Amr and other senior Companions narrated from him, as did Jubayr ibn Nufayr, Abu Idris al-Khawlani, Alqamah, Sa'id ibn al-Musayyib, his wife Umm ad-Darda the scholar, and his son Bilal ibn Abi ad-Darda. He became judge of Damascus in the time of Uthman, and he is the first of its judges we know of. His house was at Bab al-Barid.", "وداره بباب البريد"), why: "His house was at Bab al-Barid." },
        { q: "What did he say after judging, as the two turned to go?", a: "Come back and tell me your case again", wrong: ["Pay the fine now", "Never return", "Go to Madinah"], source: siyar(2, 345, "Abu ad-Darda", "Yahya ibn Sa'id: when Abu ad-Darda judged between two people and they turned to leave, he would look at them and say: come back to me and tell me your case again. Abu ad-Darda wrote to Maslamah ibn Mukhallad: when a servant does a sin against Allah, Allah hates him, and when Allah hates him, He makes His servants hate him.", "ارجعا إلي، أعيدا علي قضيتكما"), why: "Come back to me, and tell me your case again." },
        { q: "Abu ad-Darda is the first judge of Damascus on record.", tf: true, why: "He is the first of its judges mentioned to us." }
      ]
    },
    {
      slug: "the-reading-circle",
      title: "A circle of 1,600",
      line: "Over 1,600 students read the Quran in his circle.",
      facts: ["They read in groups of ten", "Each ten had their own teacher", "He walked among them, standing"],
      source: siyar(2, 346, "Abu ad-Darda", "Muslim ibn Mishkam: Abu ad-Darda said to me: count those in our circle. They came to one thousand six hundred and some, reading and racing each other ten by ten. After Fajr he would turn, read a part of the Quran, and they would gather round to hear his words; Ibn Amir was at the front of them. Abu ad-Darda would pray, then teach and recite, and when he wanted to get up he would ask his students: is there a wedding feast or an aqiqah we can attend? If they said yes, he went; if not, he said: O Allah, I bear witness to You that I am fasting. He is the one who began these circles for reciting.", "فجاؤوا ألفا وست ms1341 مائة ونيفا"),
      difficulty: 4,
      questions: [
        { q: "How many were in Abu ad-Darda's reading circle?", a: "Over 1,600", wrong: ["About 40", "About 300", "Over 16,000"], why: "They came to one thousand six hundred and some." },
        { q: "In groups of how many did they read?", a: "Ten", wrong: ["Two", "Fifty", "A hundred"], source: siyar(2, 346, "Abu ad-Darda", "Muslim ibn Mishkam: Abu ad-Darda said to me: count those in our circle. They came to one thousand six hundred and some, reading and racing each other ten by ten. After Fajr he would turn, read a part of the Quran, and they would gather round to hear his words; Ibn Amir was at the front of them. Abu ad-Darda would pray, then teach and recite, and when he wanted to get up he would ask his students: is there a wedding feast or an aqiqah we can attend? If they said yes, he went; if not, he said: O Allah, I bear witness to You that I am fasting. He is the one who began these circles for reciting.", "ويتسابقون عشرة عشرة"), why: "They read, racing each other ten by ten." },
        { q: "Who was at the front of his students?", a: "Ibn Amir", wrong: ["Ibn Abbas", "Ibn Umar", "Ibn Mas'ud"], source: siyar(2, 346, "Abu ad-Darda", "Muslim ibn Mishkam: Abu ad-Darda said to me: count those in our circle. They came to one thousand six hundred and some, reading and racing each other ten by ten. After Fajr he would turn, read a part of the Quran, and they would gather round to hear his words; Ibn Amir was at the front of them. Abu ad-Darda would pray, then teach and recite, and when he wanted to get up he would ask his students: is there a wedding feast or an aqiqah we can attend? If they said yes, he went; if not, he said: O Allah, I bear witness to You that I am fasting. He is the one who began these circles for reciting.", "وكان ابن عامر مقدما فيهم"), why: "Ibn Amir was at the front of them." },
        { q: "When a student mastered his part, where did he go?", a: "To recite to Abu ad-Darda", wrong: ["Home to rest", "To the market", "To Madinah"], source: siyar(2, 353, "Abu ad-Darda", "Al-Waqidi, Abu Mushir and Ibn Numayr: Abu ad-Darda died in the year thirty-two. When the news of Ibn Mas'ud's death reached Abu ad-Darda, he said: he has not left anyone like him after him. Abu Abdullah al-Ash'ari: Abu ad-Darda died before the killing of Uthman. It is said that those in Abu ad-Darda's reading circle were more than a thousand men, with a teacher for every ten, and Abu ad-Darda walked round them standing; when a man had mastered it, he moved up to recite to Abu ad-Darda himself. Abu ad-Darda said: whoever remembers death much, his joy grows less and his envy grows less.", "فإذا أحكم الرجل منهم، تحول إلى أبي الدرداء"), why: "When a man mastered it, he moved to Abu ad-Darda to recite to him." },
        { q: "Abu ad-Darda began these circles for reciting.", tf: true, source: siyar(2, 346, "Abu ad-Darda", "Muslim ibn Mishkam: Abu ad-Darda said to me: count those in our circle. They came to one thousand six hundred and some, reading and racing each other ten by ten. After Fajr he would turn, read a part of the Quran, and they would gather round to hear his words; Ibn Amir was at the front of them. Abu ad-Darda would pray, then teach and recite, and when he wanted to get up he would ask his students: is there a wedding feast or an aqiqah we can attend? If they said yes, he went; if not, he said: O Allah, I bear witness to You that I am fasting. He is the one who began these circles for reciting.", "وهو الذي سن هذه الحلق للقراءة"), why: "He is the one who began these circles for reciting." }
      ]
    },
    {
      slug: "any-feast",
      title: "Is there a wedding feast?",
      line: "If there was no feast to attend, he said: I am fasting.",
      facts: ["After teaching he asked about feasts", "He went to a wedding or aqiqah", "If none, he fasted that day"],
      source: siyar(2, 346, "Abu ad-Darda", "Muslim ibn Mishkam: Abu ad-Darda said to me: count those in our circle. They came to one thousand six hundred and some, reading and racing each other ten by ten. After Fajr he would turn, read a part of the Quran, and they would gather round to hear his words; Ibn Amir was at the front of them. Abu ad-Darda would pray, then teach and recite, and when he wanted to get up he would ask his students: is there a wedding feast or an aqiqah we can attend? If they said yes, he went; if not, he said: O Allah, I bear witness to You that I am fasting. He is the one who began these circles for reciting.", "هل من وليمة أو عقيقة"),
      difficulty: 3,
      questions: [
        { q: "What did Abu ad-Darda ask his students before getting up?", a: "Is there a feast we can attend?", wrong: ["Who owes me money?", "Who will carry me?", "What is for dinner?"], why: "Is there a wedding feast or an aqiqah we can attend?" },
        { q: "If there was no feast, what did he say?", a: "O Allah, I am fasting", wrong: ["Then I will sleep", "Then bring food", "Then go home"], source: siyar(2, 346, "Abu ad-Darda", "Muslim ibn Mishkam: Abu ad-Darda said to me: count those in our circle. They came to one thousand six hundred and some, reading and racing each other ten by ten. After Fajr he would turn, read a part of the Quran, and they would gather round to hear his words; Ibn Amir was at the front of them. Abu ad-Darda would pray, then teach and recite, and when he wanted to get up he would ask his students: is there a wedding feast or an aqiqah we can attend? If they said yes, he went; if not, he said: O Allah, I bear witness to You that I am fasting. He is the one who began these circles for reciting.", "اللهم إني أشهدك أني صائم"), why: "O Allah, I bear witness to You that I am fasting." },
        { q: "Abu ad-Darda would answer invitations to an aqiqah.", tf: true, why: "Is there a wedding feast or an aqiqah we can attend?" }
      ]
    },
    {
      slug: "path-to-knowledge",
      title: "A journey for one hadith",
      line: "A man came to Damascus just to hear one hadith from him.",
      facts: ["Abu ad-Darda lived in Damascus.", "A man came all the way from Madinah only for a hadith.", "Seeking knowledge makes the road to Paradise easy."],
      source: hadith("tirmidhi", "2682", "Abu Darda", "Sahih (Al-Albani)", "A man came from Madinah to Abu ad-Darda in Damascus only to hear a hadith. He said: I heard the Prophet ﷺ say: whoever takes a path seeking knowledge, Allah makes a path to Paradise easy for him, and the angels lower their wings for the seeker of knowledge.", "Allah makes a path to Paradise easy for him"),
      difficulty: 3,
      questions: [
        { q: "Why did the man travel to Damascus?", a: "To hear one hadith", wrong: ["To trade", "To fight", "To visit family"], why: "I did not come except seeking this hadith." },
        { q: "What does Allah make easy for a seeker of knowledge?", a: "A path to Paradise", wrong: ["A path to riches", "A long life", "Many camels"], why: "Allah makes a path to Paradise easy for him." },
        { q: "Angels lower their wings for the seeker of knowledge.", tf: true, why: "The angels lower their wings in approval." }
      ]
    },
    {
      slug: "partners-in-reward",
      title: "Partners in the reward",
      line: "The one who teaches and the one who learns share the reward.",
      facts: ["He feared scholars passing on", "He urged the ignorant to learn", "Knowing without doing brings seven woes"],
      source: siyar(2, 347, "Abu ad-Darda", "Abu ad-Darda said: why do I see your scholars leaving and your ignorant not learning? Learn, for the one who teaches and the one who learns are partners in the reward. Maymun ibn Mihran: Abu ad-Darda said: woe once to the one who does not know, and woe seven times to the one who knows and does not act.", "فإن العالم والمتعلم شريكان في الأجر"),
      difficulty: 3,
      questions: [
        { q: "What did Abu ad-Darda say teacher and learner share?", a: "The reward", wrong: ["The money", "The blame", "Nothing"], why: "The one who teaches and the one who learns are partners in the reward." },
        { q: "What worried Abu ad-Darda about the scholars?", a: "They were passing away", wrong: ["They were too rich", "They were too young", "They spoke too much"], source: siyar(2, 347, "Abu ad-Darda", "Abu ad-Darda said: why do I see your scholars leaving and your ignorant not learning? Learn, for the one who teaches and the one who learns are partners in the reward. Maymun ibn Mihran: Abu ad-Darda said: woe once to the one who does not know, and woe seven times to the one who knows and does not act.", "ما لي أرى علماءكم يذهبون"), why: "Why do I see your scholars leaving and your ignorant not learning?" },
        { q: "How many woes for one who knows and does not act?", a: "Seven", wrong: ["One", "Three", "Ten"], source: siyar(2, 347, "Abu ad-Darda", "Abu ad-Darda said: why do I see your scholars leaving and your ignorant not learning? Learn, for the one who teaches and the one who learns are partners in the reward. Maymun ibn Mihran: Abu ad-Darda said: woe once to the one who does not know, and woe seven times to the one who knows and does not act.", "وويل للذي يعلم ولا يعمل سبع مرات"), why: "Woe seven times to the one who knows and does not act." },
        { q: "Abu ad-Darda said there is one woe for one who does not know.", tf: true, source: siyar(2, 347, "Abu ad-Darda", "Abu ad-Darda said: why do I see your scholars leaving and your ignorant not learning? Learn, for the one who teaches and the one who learns are partners in the reward. Maymun ibn Mihran: Abu ad-Darda said: woe once to the one who does not know, and woe seven times to the one who knows and does not act.", "ويل للذي لا يعلم مرة"), why: "Woe once to the one who does not know." }
      ]
    },
    {
      slug: "alqamah-prayer",
      title: "An answered prayer in Sham",
      line: "Alqamah prayed for a good companion, and met Abu ad-Darda.",
      facts: ["Alqamah prayed two rak'ahs in Sham", "He asked Allah for a good companion", "An old man sat by him: Abu ad-Darda"],
      source: hadith("bukhari", "3742", "Alqamah", "Sahih", "Alqamah said: I went to Sham, prayed two rak'ahs and said: O Allah, give me a good companion. An old man came and sat by me, and they said: this is Abu ad-Darda. I said: I prayed to Allah for a good companion, and He sent you to me.", "Bless me with a good pious companion"),
      difficulty: 3,
      questions: [
        { q: "What did Alqamah ask Allah for in Sham?", a: "A good companion", wrong: ["Wealth", "A safe road", "A house"], why: "O Allah, bless me with a good pious companion." },
        { q: "Who came and sat by Alqamah?", a: "Abu ad-Darda", wrong: ["Mu'adh", "Ubadah", "Bilal"], why: "An old man came and sat by my side: it was Abu ad-Darda." },
        { q: "Where was Alqamah from?", a: "Kufa", wrong: ["Makkah", "Yemen", "Egypt"], why: "He asked me: where are you from? I said: from the people of Kufa." },
        { q: "Alqamah prayed two rak'ahs before asking for a companion.", tf: true, why: "I offered a two-rak'at prayer and then said: O Allah." }
      ]
    },
    {
      slug: "reflection",
      title: "His most frequent worship",
      line: "His wife said his most frequent worship was reflection.",
      facts: ["Awn asked Umm ad-Darda about his worship", "She said: reflection and taking lessons", "He feared a heart scattered by wealth"],
      source: siyar(2, 348, "Abu ad-Darda", "Awn ibn Abdullah: I said to Umm ad-Darda: which worship of Abu ad-Darda was the most? She said: reflection and taking lessons. Bilal ibn Sa'd: Abu ad-Darda said: I seek refuge with Allah from the scattering of the heart. It was asked: what is the scattering of the heart? He said: that I have wealth in every valley.", "قالت: التفكر والاعتبار"),
      difficulty: 3,
      questions: [
        { q: "What was Abu ad-Darda's most frequent worship, says Umm ad-Darda?", a: "Reflection and taking lessons", wrong: ["Long travel", "Giving speeches", "Writing poems"], why: "She said: reflection and taking lessons." },
        { q: "What is the scattering of the heart, said Abu ad-Darda?", a: "Having wealth in every valley", wrong: ["Having no friends", "Forgetting names", "Sleeping too much"], source: siyar(2, 348, "Abu ad-Darda", "Awn ibn Abdullah: I said to Umm ad-Darda: which worship of Abu ad-Darda was the most? She said: reflection and taking lessons. Bilal ibn Sa'd: Abu ad-Darda said: I seek refuge with Allah from the scattering of the heart. It was asked: what is the scattering of the heart? He said: that I have wealth in every valley.", "أن يجعل لي في كل واد مال"), why: "That I have wealth in every valley." },
        { q: "Abu ad-Darda sought refuge from a scattered heart.", tf: true, source: siyar(2, 348, "Abu ad-Darda", "Awn ibn Abdullah: I said to Umm ad-Darda: which worship of Abu ad-Darda was the most? She said: reflection and taking lessons. Bilal ibn Sa'd: Abu ad-Darda said: I seek refuge with Allah from the scattering of the heart. It was asked: what is the scattering of the heart? He said: that I have wealth in every valley.", "أعوذ بالله من تفرقة القلب"), why: "I seek refuge with Allah from the scattering of the heart." }
      ]
    },
    {
      slug: "three-he-loved",
      title: "Three things people hate",
      line: "He loved poverty, sickness and death, for Allah's sake.",
      facts: ["Poverty, as humility before his Lord", "Death, out of longing for his Lord", "Sickness, to wipe away his sins"],
      source: siyar(2, 349, "Abu ad-Darda", "Mu'awiyah ibn Qurrah: Abu ad-Darda said: three things I love that people hate: poverty, sickness and death. I love poverty as humility before my Lord, death out of longing for my Lord, and sickness as an expiation for my sins. Yahya ibn Abi Kathir's father: Abu ad-Darda's eye hurt until its sight went. It was said to him: why not pray to Allah? He said: I have not yet finished praying for my sins; how can I pray for my eye?", "ثلاثة أحبهن ويكرههن الناس: الفقر، والمرض، والموت"),
      difficulty: 4,
      questions: [
        { q: "Why did Abu ad-Darda love poverty?", a: "As humility before his Lord", wrong: ["To avoid tax", "To be praised", "To travel light"], source: siyar(2, 349, "Abu ad-Darda", "Mu'awiyah ibn Qurrah: Abu ad-Darda said: three things I love that people hate: poverty, sickness and death. I love poverty as humility before my Lord, death out of longing for my Lord, and sickness as an expiation for my sins. Yahya ibn Abi Kathir's father: Abu ad-Darda's eye hurt until its sight went. It was said to him: why not pray to Allah? He said: I have not yet finished praying for my sins; how can I pray for my eye?", "أحب الفقر تواضعا لربي"), why: "I love poverty as humility before my Lord." },
        { q: "Why did Abu ad-Darda love death?", a: "Out of longing for his Lord", wrong: ["He was tired", "He was afraid", "He was in debt"], source: siyar(2, 349, "Abu ad-Darda", "Mu'awiyah ibn Qurrah: Abu ad-Darda said: three things I love that people hate: poverty, sickness and death. I love poverty as humility before my Lord, death out of longing for my Lord, and sickness as an expiation for my sins. Yahya ibn Abi Kathir's father: Abu ad-Darda's eye hurt until its sight went. It was said to him: why not pray to Allah? He said: I have not yet finished praying for my sins; how can I pray for my eye?", "والموت اشتياقا لربي"), why: "Death out of longing for my Lord." },
        { q: "Why did Abu ad-Darda love sickness?", a: "As an expiation for his sins", wrong: ["To rest from work", "To get visitors", "To skip travel"], source: siyar(2, 349, "Abu ad-Darda", "Mu'awiyah ibn Qurrah: Abu ad-Darda said: three things I love that people hate: poverty, sickness and death. I love poverty as humility before my Lord, death out of longing for my Lord, and sickness as an expiation for my sins. Yahya ibn Abi Kathir's father: Abu ad-Darda's eye hurt until its sight went. It was said to him: why not pray to Allah? He said: I have not yet finished praying for my sins; how can I pray for my eye?", "والمرض تكفيرا لخطيئتي"), why: "Sickness as an expiation for my sins." }
      ]
    },
    {
      slug: "his-eye",
      title: "Not yet done with my sins",
      line: "He lost his eye's sight, yet prayed only for his sins.",
      facts: ["His eye hurt until its sight went", "People said: why not pray for it?", "He was still praying for his sins"],
      source: siyar(2, 349, "Abu ad-Darda", "Mu'awiyah ibn Qurrah: Abu ad-Darda said: three things I love that people hate: poverty, sickness and death. I love poverty as humility before my Lord, death out of longing for my Lord, and sickness as an expiation for my sins. Yahya ibn Abi Kathir's father: Abu ad-Darda's eye hurt until its sight went. It was said to him: why not pray to Allah? He said: I have not yet finished praying for my sins; how can I pray for my eye?", "ما فرغت بعد من دعائه لذنوبي، فكيف أدعو لعيني"),
      difficulty: 4,
      questions: [
        { q: "What happened to Abu ad-Darda's eye?", a: "It hurt until its sight went", wrong: ["It was hit by an arrow", "It healed at once", "Nothing happened"], source: siyar(2, 349, "Abu ad-Darda", "Mu'awiyah ibn Qurrah: Abu ad-Darda said: three things I love that people hate: poverty, sickness and death. I love poverty as humility before my Lord, death out of longing for my Lord, and sickness as an expiation for my sins. Yahya ibn Abi Kathir's father: Abu ad-Darda's eye hurt until its sight went. It was said to him: why not pray to Allah? He said: I have not yet finished praying for my sins; how can I pray for my eye?", "أن أبا الدرداء أوجعت عينه حتى ذهبت"), why: "Abu ad-Darda's eye hurt until its sight went." },
        { q: "Why did he not pray for his eye?", a: "He had not finished praying for his sins", wrong: ["He did not believe in dua", "He was too busy", "He forgot"], why: "I have not yet finished praying for my sins; how can I pray for my eye?" },
        { q: "Abu ad-Darda cared more about his sins than his eye.", tf: true, why: "He said he had not finished praying for his sins." }
      ]
    },
    {
      slug: "advise-me",
      title: "Advise me",
      line: "Remember Allah in ease, and He will remember you in hardship.",
      facts: ["A man asked him for advice", "Remember Allah in ease", "Count yourself among the dead"],
      source: siyar(2, 350, "Abu ad-Darda", "A man came to Abu ad-Darda and said: advise me. He said: remember Allah in times of ease, and He will remember you in hardship. When you remember the dead, count yourself as one of them. Abdullah ibn Murrah: Abu ad-Darda said: worship Allah as if you see Him, count yourself among the dead, and beware of the dua of the one wronged. Know that a little that is enough for you is better than much that distracts you, that goodness does not wear out, and that sin is not forgotten.", "اذكر الله في السراء، يذكرك في الضراء"),
      difficulty: 3,
      questions: [
        { q: "Remember Allah in ease, and He will remember you in what?", a: "Hardship", wrong: ["Wealth", "Travel", "Sleep"], why: "Remember Allah in times of ease, and He will remember you in hardship." },
        { q: "When you remember the dead, what did he advise?", a: "Count yourself as one of them", wrong: ["Forget them quickly", "Cry all day", "Visit their houses"], source: siyar(2, 350, "Abu ad-Darda", "A man came to Abu ad-Darda and said: advise me. He said: remember Allah in times of ease, and He will remember you in hardship. When you remember the dead, count yourself as one of them. Abdullah ibn Murrah: Abu ad-Darda said: worship Allah as if you see Him, count yourself among the dead, and beware of the dua of the one wronged. Know that a little that is enough for you is better than much that distracts you, that goodness does not wear out, and that sin is not forgotten.", "وإذا ذكرت الموتى، فاجعل نفسك كأحدهم"), why: "When you remember the dead, count yourself as one of them." },
        { q: "What is better than much that distracts you?", a: "A little that is enough", wrong: ["Even more", "Nothing at all", "Gold"], source: siyar(2, 350, "Abu ad-Darda", "A man came to Abu ad-Darda and said: advise me. He said: remember Allah in times of ease, and He will remember you in hardship. When you remember the dead, count yourself as one of them. Abdullah ibn Murrah: Abu ad-Darda said: worship Allah as if you see Him, count yourself among the dead, and beware of the dua of the one wronged. Know that a little that is enough for you is better than much that distracts you, that goodness does not wear out, and that sin is not forgotten.", "واعلم أن قليلا يغنيك خير من كثير يلهيك"), why: "A little that is enough for you is better than much that distracts you." },
        { q: "Whose dua did he warn people to beware of?", a: "The one who was wronged", wrong: ["The traveller", "The rich man", "The child"], source: siyar(2, 350, "Abu ad-Darda", "A man came to Abu ad-Darda and said: advise me. He said: remember Allah in times of ease, and He will remember you in hardship. When you remember the dead, count yourself as one of them. Abdullah ibn Murrah: Abu ad-Darda said: worship Allah as if you see Him, count yourself among the dead, and beware of the dua of the one wronged. Know that a little that is enough for you is better than much that distracts you, that goodness does not wear out, and that sin is not forgotten.", "وإياك ms1343 ودعوة المظلوم"), why: "Beware of the dua of the one wronged." },
        { q: "Abu ad-Darda said that sin is soon forgotten.", tf: false, source: siyar(2, 350, "Abu ad-Darda", "A man came to Abu ad-Darda and said: advise me. He said: remember Allah in times of ease, and He will remember you in hardship. When you remember the dead, count yourself as one of them. Abdullah ibn Murrah: Abu ad-Darda said: worship Allah as if you see Him, count yourself among the dead, and beware of the dua of the one wronged. Know that a little that is enough for you is better than much that distracts you, that goodness does not wear out, and that sin is not forgotten.", "وأن البر لا يبلى، وأن الإثم لا ينسى"), why: "Goodness does not wear out, and sin is not forgotten." }
      ]
    },
    {
      slug: "best-of-deeds",
      title: "Better than gold and silver",
      line: "He narrated: the remembrance of Allah is the best deed.",
      facts: ["He ﷺ asked: shall I tell you the best deed?", "Better than spending gold and silver", "It is the remembrance of Allah"],
      source: hadith("tirmidhi", "3377", "Abu ad-Darda", "Sahih (Al-Albani)", "The Prophet ﷺ said: shall I not tell you of the best of your deeds, the purest with your Master, the highest in your ranks, better for you than spending gold and silver and better than meeting your enemy? They said: yes. He said: the remembrance of Allah.", "Should I not inform you of the best of your deed"),
      difficulty: 3,
      questions: [
        { q: "Which deed did he ﷺ call the best and purest?", a: "The remembrance of Allah", wrong: ["Building houses", "Long travel", "Trade"], why: "He said: the remembrance of Allah." },
        { q: "Dhikr is better for you than spending what?", a: "Gold and silver", wrong: ["Dates and milk", "Time and sleep", "Bread and water"], why: "Better for you than spending gold and silver." },
        { q: "Who narrated the dhikr hadith in Tirmidhi 3377?", a: "Abu ad-Darda", wrong: ["Abu Ayyub", "Ubadah", "Fadalah"], why: "Abu ad-Darda narrated that the Prophet ﷺ said it." }
      ]
    },
    {
      slug: "heaviest-on-the-scale",
      title: "Heaviest on the Scale",
      line: "Abu ad-Darda taught: good character is heaviest on the Scale.",
      facts: ["On the Day of Judgment, deeds are weighed.", "Nothing weighs more than good character.", "Allah dislikes the rude, foul-mouthed person."],
      source: hadith("tirmidhi", "2002", "Abu Darda", "Sahih (Al-Albani)", "Nothing is heavier on the believer's Scale on the Day of Judgment than good character, and Allah is angered by the shameless, obscene person.", "Nothing is heavier on the … Scale on the Day of Judgment than good character"),
      difficulty: 2,
      questions: [
        { q: "What is heaviest on the believer's Scale?", a: "Good character", wrong: ["Prayer at night", "Fasting", "Charity"], why: "Nothing is heavier than good character." },
        { q: "Whom does Allah dislike?", a: "The rude, foul-mouthed person", wrong: ["The kind person", "The patient person", "The shy person"], why: "Allah is angered by the shameless obscene person." },
        { q: "Good manners count on the Day of Judgment.", tf: true, why: "They are weighed on the Scale." }
      ]
    },
    {
      slug: "no-cursing",
      title: "Cursers cannot intercede",
      line: "Abu ad-Darda warned: people who curse will not intercede.",
      facts: ["Some people curse others easily.", "On Judgment Day they will not be witnesses.", "They will not intercede for anyone either."],
      source: hadith("muslim", "2598c", "Abu Darda", "Sahih", "I heard the Prophet ﷺ say: those who curse will be neither witnesses nor intercessors on the Day of Resurrection.", "neither be witness nor intercessor"),
      difficulty: 3,
      questions: [
        { q: "What will a curser not be on Judgment Day?", a: "A witness or intercessor", wrong: ["A guest", "A traveler", "A king"], why: "Neither witness nor intercessor." },
        { q: "What should a Muslim do with his tongue?", a: "Keep it from cursing", wrong: ["Curse when angry", "Shout at people", "Mock others"], why: "Cursing costs a great honor on that Day." },
        { q: "Cursing people is a small, harmless thing.", tf: false, why: "Cursers lose the honor of interceding." }
      ]
    },
    {
      slug: "360-brothers",
      title: "360 brothers in his prayers",
      line: "Abu ad-Darda prayed for 360 brothers in Allah by name.",
      facts: ["He had 360 brothers in Allah", "He prayed for them in his prayer", "He wanted the angels to pray for him"],
      source: siyar(2, 351, "Abu ad-Darda", "Jubayr ibn Nufayr: when Cyprus was conquered, the captives passed by Abu ad-Darda and he wept. I said: you weep on a day when Allah has honoured Islam and its people? He said: O Jubayr, this nation was strong and on top, then they disobeyed Allah, and they met what you see; how small the servants are to Allah when they disobey Him. Umm ad-Darda: Abu ad-Darda had three hundred and sixty brothers in Allah he prayed for in his prayer. I asked him about it, and he said: no man prays for his brother in his absence except that Allah sets two angels with him who say: and for you the same. Should I not want the angels to pray for me?", "كان لأبي الدرداء ستون وثلاث مائة خليل في الله"),
      difficulty: 3,
      questions: [
        { q: "How many brothers in Allah did Abu ad-Darda pray for?", a: "360", wrong: ["36", "100", "1,000"], why: "Abu ad-Darda had three hundred and sixty brothers in Allah." },
        { q: "Who asked him why he prayed for so many?", a: "Umm ad-Darda", wrong: ["His son Bilal", "Salman", "Mu'adh"], why: "Umm ad-Darda said: I asked him about it." },
        { q: "What do the angels say when you pray for an absent brother?", a: "And for you the same", wrong: ["Ameen only", "Pray more", "Nothing"], source: siyar(2, 351, "Abu ad-Darda", "Jubayr ibn Nufayr: when Cyprus was conquered, the captives passed by Abu ad-Darda and he wept. I said: you weep on a day when Allah has honoured Islam and its people? He said: O Jubayr, this nation was strong and on top, then they disobeyed Allah, and they met what you see; how small the servants are to Allah when they disobey Him. Umm ad-Darda: Abu ad-Darda had three hundred and sixty brothers in Allah he prayed for in his prayer. I asked him about it, and he said: no man prays for his brother in his absence except that Allah sets two angels with him who say: and for you the same. Should I not want the angels to pray for me?", "وكل الله به ملكين يقولان: ولك بمثل"), why: "Allah sets two angels with him who say: and for you the same." }
      ]
    },
    {
      slug: "cyprus",
      title: "Tears at Cyprus",
      line: "On the day Cyprus was conquered, Abu ad-Darda wept.",
      facts: ["The captives passed by him", "Jubayr asked: you weep on such a day?", "He said: how small sinners are to Allah"],
      source: siyar(2, 351, "Abu ad-Darda", "Jubayr ibn Nufayr: when Cyprus was conquered, the captives passed by Abu ad-Darda and he wept. I said: you weep on a day when Allah has honoured Islam and its people? He said: O Jubayr, this nation was strong and on top, then they disobeyed Allah, and they met what you see; how small the servants are to Allah when they disobey Him. Umm ad-Darda: Abu ad-Darda had three hundred and sixty brothers in Allah he prayed for in his prayer. I asked him about it, and he said: no man prays for his brother in his absence except that Allah sets two angels with him who say: and for you the same. Should I not want the angels to pray for me?", "لما فتحت قبرس، مر بالسبي على أبي الدرداء، فبكى"),
      difficulty: 4,
      questions: [
        { q: "When did Abu ad-Darda weep?", a: "When Cyprus was conquered", wrong: ["When Makkah was opened", "At his wedding", "At Badr"], why: "When Cyprus was conquered, the captives passed by him and he wept." },
        { q: "Who asked Abu ad-Darda why he wept?", a: "Jubayr ibn Nufayr", wrong: ["Mu'adh", "Umar", "Salman"], source: siyar(2, 351, "Abu ad-Darda", "Jubayr ibn Nufayr: when Cyprus was conquered, the captives passed by Abu ad-Darda and he wept. I said: you weep on a day when Allah has honoured Islam and its people? He said: O Jubayr, this nation was strong and on top, then they disobeyed Allah, and they met what you see; how small the servants are to Allah when they disobey Him. Umm ad-Darda: Abu ad-Darda had three hundred and sixty brothers in Allah he prayed for in his prayer. I asked him about it, and he said: no man prays for his brother in his absence except that Allah sets two angels with him who say: and for you the same. Should I not want the angels to pray for me?", "قال: يا جبير! بينا هذه الأمة قاهرة ظاهرة"), why: "He answered: O Jubayr, this nation was strong and on top." },
        { q: "What brought that people down, said Abu ad-Darda?", a: "They disobeyed Allah", wrong: ["They were too few", "They had no ships", "Bad weather"], source: siyar(2, 351, "Abu ad-Darda", "Jubayr ibn Nufayr: when Cyprus was conquered, the captives passed by Abu ad-Darda and he wept. I said: you weep on a day when Allah has honoured Islam and its people? He said: O Jubayr, this nation was strong and on top, then they disobeyed Allah, and they met what you see; how small the servants are to Allah when they disobey Him. Umm ad-Darda: Abu ad-Darda had three hundred and sixty brothers in Allah he prayed for in his prayer. I asked him about it, and he said: no man prays for his brother in his absence except that Allah sets two angels with him who say: and for you the same. Should I not want the angels to pray for me?", "إذ عصوا الله، فلقوا ما ترى"), why: "They disobeyed Allah, and they met what you see." },
        { q: "Servants who disobey Allah are small in His sight.", tf: true, source: siyar(2, 351, "Abu ad-Darda", "Jubayr ibn Nufayr: when Cyprus was conquered, the captives passed by Abu ad-Darda and he wept. I said: you weep on a day when Allah has honoured Islam and its people? He said: O Jubayr, this nation was strong and on top, then they disobeyed Allah, and they met what you see; how small the servants are to Allah when they disobey Him. Umm ad-Darda: Abu ad-Darda had three hundred and sixty brothers in Allah he prayed for in his prayer. I asked him about it, and he said: no man prays for his brother in his absence except that Allah sets two angels with him who say: and for you the same. Should I not want the angels to pray for me?", "ما أهون العباد على الله إذا هم عصوه"), why: "How small the servants are to Allah when they disobey Him." }
      ]
    },
    {
      slug: "prayer-remains",
      title: "Only the prayer is left",
      line: "In old age, Abu ad-Darda grieved that good habits were fading.",
      facts: ["He came home angry near the end of his life.", "People had left many good habits of the early days.", "Only the prayer in congregation still remained."],
      source: hadith("bukhari", "650", "Umm ad-Darda", "Sahih", "Abu ad-Darda came in angry and said: by Allah, I do not see the followers of Muhammad ﷺ keep the good they used to do, except praying in congregation.", "except the offering of congregational prayer"),
      difficulty: 4,
      questions: [
        { q: "Why was Abu ad-Darda angry?", a: "People left their good habits", wrong: ["He lost money", "He was hungry", "Someone took his camel"], why: "I do not find them doing the good things they used to do." },
        { q: "Which good deed did people still keep?", a: "Praying in congregation", wrong: ["Fasting every day", "Night travel", "Long trade trips"], why: "Except the offering of congregational prayer." },
        { q: "Who told this story about Abu ad-Darda?", a: "His wife Umm ad-Darda", wrong: ["Abu Jahl", "Caesar", "Alqamah"], why: "Salim heard Umm ad-Darda saying it." }
      ]
    },
    {
      slug: "his-last-words",
      title: "Who will work for a day like this?",
      line: "Dying, he asked: who will work for a day like this?",
      facts: ["Umm ad-Darda heard his last words", "He spoke of his day and his resting place", "He urged people to prepare"],
      source: siyar(2, 352, "Abu ad-Darda", "Umm ad-Darda: when death came to Abu ad-Darda, he began to say: who will work for a day like this day of mine? Who will work for a resting place like this one of mine?", "من يعمل لمثل يومي هذا، من يعمل لمثل مضجعي هذا"),
      difficulty: 4,
      questions: [
        { q: "What did Abu ad-Darda keep saying as he died?", a: "Who will work for a day like this?", wrong: ["Bring me water", "Call my son", "Where is Mu'adh?"], why: "Who will work for a day like this day of mine?" },
        { q: "Who reported his last words?", a: "Umm ad-Darda", wrong: ["Jubayr ibn Nufayr", "Salman", "Ibn Amir"], why: "Umm ad-Darda: when death came to him, he began to say this." },
        { q: "Whoever remembers death much, what grows less, he said?", a: "His joy and his envy", wrong: ["His sleep and food", "His wealth and land", "His friends"], source: siyar(2, 353, "Abu ad-Darda", "Al-Waqidi, Abu Mushir and Ibn Numayr: Abu ad-Darda died in the year thirty-two. When the news of Ibn Mas'ud's death reached Abu ad-Darda, he said: he has not left anyone like him after him. Abu Abdullah al-Ash'ari: Abu ad-Darda died before the killing of Uthman. It is said that those in Abu ad-Darda's reading circle were more than a thousand men, with a teacher for every ten, and Abu ad-Darda walked round them standing; when a man had mastered it, he moved up to recite to Abu ad-Darda himself. Abu ad-Darda said: whoever remembers death much, his joy grows less and his envy grows less.", "من أكثر ذكر الموت، قل فرحه، وقل حسده"), why: "Whoever remembers death much, his joy and his envy grow less." }
      ]
    },
    {
      slug: "his-death",
      title: "Before the days of trial",
      line: "Abu ad-Darda died in the year 32, before Uthman's killing.",
      facts: ["Al-Waqidi and others: the year 32", "He died before Uthman was killed", "He mourned Ibn Mas'ud before he died"],
      source: siyar(2, 353, "Abu ad-Darda", "Al-Waqidi, Abu Mushir and Ibn Numayr: Abu ad-Darda died in the year thirty-two. When the news of Ibn Mas'ud's death reached Abu ad-Darda, he said: he has not left anyone like him after him. Abu Abdullah al-Ash'ari: Abu ad-Darda died before the killing of Uthman. It is said that those in Abu ad-Darda's reading circle were more than a thousand men, with a teacher for every ten, and Abu ad-Darda walked round them standing; when a man had mastered it, he moved up to recite to Abu ad-Darda himself. Abu ad-Darda said: whoever remembers death much, his joy grows less and his envy grows less.", "مات أبو الدرداء سنة اثنتين وثلاثين"),
      difficulty: 3,
      questions: [
        { q: "In which year after the Hijrah did Abu ad-Darda die?", a: "32", wrong: ["11", "40", "60"], why: "Al-Waqidi, Abu Mushir and Ibn Numayr: he died in the year thirty-two." },
        { q: "Did Abu ad-Darda die before or after Uthman's killing?", a: "Before it", wrong: ["After it", "On the same day", "Years after it"], source: siyar(2, 353, "Abu ad-Darda", "Al-Waqidi, Abu Mushir and Ibn Numayr: Abu ad-Darda died in the year thirty-two. When the news of Ibn Mas'ud's death reached Abu ad-Darda, he said: he has not left anyone like him after him. Abu Abdullah al-Ash'ari: Abu ad-Darda died before the killing of Uthman. It is said that those in Abu ad-Darda's reading circle were more than a thousand men, with a teacher for every ten, and Abu ad-Darda walked round them standing; when a man had mastered it, he moved up to recite to Abu ad-Darda himself. Abu ad-Darda said: whoever remembers death much, his joy grows less and his envy grows less.", "مات أبو الدرداء قبل مقتل عثمان"), why: "Abu ad-Darda died before the killing of Uthman." },
        { q: "What did he say when Ibn Mas'ud's death reached him?", a: "He left no one like him", wrong: ["He was young", "Bury him here", "I will lead now"], source: siyar(2, 353, "Abu ad-Darda", "Al-Waqidi, Abu Mushir and Ibn Numayr: Abu ad-Darda died in the year thirty-two. When the news of Ibn Mas'ud's death reached Abu ad-Darda, he said: he has not left anyone like him after him. Abu Abdullah al-Ash'ari: Abu ad-Darda died before the killing of Uthman. It is said that those in Abu ad-Darda's reading circle were more than a thousand men, with a teacher for every ten, and Abu ad-Darda walked round them standing; when a man had mastered it, he moved up to recite to Abu ad-Darda himself. Abu ad-Darda said: whoever remembers death much, his joy grows less and his envy grows less.", "أما إنه لم يخلف بعده مثله"), why: "He has not left anyone like him after him." }
      ]
    },
    {
      slug: "his-hadith",
      title: "179 hadith",
      line: "One hundred and seventy-nine hadith are narrated from him.",
      facts: ["179 hadith are narrated from him", "Two are in both Sahihs", "Anas ibn Malik narrated from him"],
      source: siyar(2, 337, "Abu ad-Darda", "One hundred and seventy-nine hadith are narrated from him. Al-Bukhari and Muslim agree on two of them, al-Bukhari alone has three, and Muslim alone eight. Al-A'mash, from Khaythamah: Abu ad-Darda said: I was a merchant before the Prophet ﷺ was sent. When Islam came, I tried to join trade and worship, but they did not come together,", "ويروى له: مائة وتسعة وسبعون حديثا"),
      difficulty: 4,
      questions: [
        { q: "How many hadith are narrated from Abu ad-Darda?", a: "179", wrong: ["79", "1,179", "17"], why: "One hundred and seventy-nine hadith are narrated from him." },
        { q: "How many of Abu ad-Darda's hadith are in both Sahihs?", a: "2", wrong: ["12", "20", "8"], source: siyar(2, 337, "Abu ad-Darda", "One hundred and seventy-nine hadith are narrated from him. Al-Bukhari and Muslim agree on two of them, al-Bukhari alone has three, and Muslim alone eight. Al-A'mash, from Khaythamah: Abu ad-Darda said: I was a merchant before the Prophet ﷺ was sent. When Islam came, I tried to join trade and worship, but they did not come together,", "واتفقا له على حديثين"), why: "Al-Bukhari and Muslim agree on two of them." },
        { q: "How many of Abu ad-Darda's hadith are in Muslim alone?", a: "8", wrong: ["3", "18", "80"], source: siyar(2, 337, "Abu ad-Darda", "One hundred and seventy-nine hadith are narrated from him. Al-Bukhari and Muslim agree on two of them, al-Bukhari alone has three, and Muslim alone eight. Al-A'mash, from Khaythamah: Abu ad-Darda said: I was a merchant before the Prophet ﷺ was sent. When Islam came, I tried to join trade and worship, but they did not come together,", "وانفرد البخاري بثلاثة، ومسلم بثمانية"), why: "Al-Bukhari alone has three, and Muslim alone eight." },
        { q: "Which Companion narrated from Abu ad-Darda?", a: "Anas ibn Malik", wrong: ["Abu Bakr", "Umar", "Bilal"], source: siyar(2, 336, "Abu ad-Darda", "He is counted among those who recited the Quran to the Prophet ﷺ, and we never heard that he recited to anyone else. He is counted among those who gathered the whole Quran in the lifetime of the Messenger of Allah ﷺ. He sat to teach recitation in Damascus in the caliphate of Uthman and before it. Anas, Fadalah ibn Ubayd, Ibn Abbas, Abu Umamah, Abdullah ibn Amr and other senior Companions narrated from him, as did Jubayr ibn Nufayr, Abu Idris al-Khawlani, Alqamah, Sa'id ibn al-Musayyib, his wife Umm ad-Darda the scholar, and his son Bilal ibn Abi ad-Darda. He became judge of Damascus in the time of Uthman, and he is the first of its judges we know of. His house was at Bab al-Barid.", "روى عنه: أنس بن مالك، وفضالة بن عبيد، وابن عباس"), why: "Anas, Fadalah ibn Ubayd and Ibn Abbas narrated from him." }
      ]
    }
  ]
};

const UBADAH: DeepUnit = {
  key: "ubadah",
  topicId: "sahabah",
  branchId: "sahabi-ubadah-ibn-as-samit",
  branch: { title: "Ubadah ibn as-Samit", description: "A leader of the Ansar at Aqabah who spoke the truth without fear." },
  name: "Ubadah ibn as-Samit",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "aqabah-and-badr",
      title: "From Aqabah to Badr",
      line: "Ubadah pledged at Aqabah and later fought at Badr.",
      facts: ["He was one of the Ansar at the night of Aqabah.", "He pledged to worship Allah alone and avoid sins.", "He then fought at Badr with the Prophet ﷺ."],
      source: hadith("bukhari", "3892", "Ubadah ibn as-Samit", "Sahih", "Ubadah, who fought at Badr and was at the Aqabah pledge, said: the Prophet ﷺ said: pledge to me not to worship anything besides Allah, not to steal and not to disobey me in good. So I gave him the pledge.", "had taken part in the battle of Badr"),
      difficulty: 2,
      questions: [
        { q: "Where did Ubadah give his first pledge?", a: "At Aqabah", wrong: ["At Tabuk", "In Taif", "In Sham"], why: "He was among the companions on the night of Aqabah." },
        { q: "Which battle did Ubadah fight in?", a: "Badr", wrong: ["Qadisiyyah", "Yarmuk only", "None"], why: "He had taken part in the battle of Badr." },
        { q: "The pledge said: worship nothing besides Allah.", tf: true, why: "You will not worship anything besides Allah." }
      ]
    },
    {
      slug: "speak-the-truth",
      title: "No fear of blame",
      line: "Ubadah pledged to say the truth and fear no one's blame.",
      facts: ["They pledged to listen and obey, active or tired.", "They promised to say the truth wherever they were.", "For Allah, they would not fear anyone's blame."],
      source: hadith("bukhari", "7199", "Ubadah ibn as-Samit", "Sahih", "We pledged to listen and obey when active and when tired, to say the truth wherever we were, and not to fear the blame of anyone for the sake of Allah.", "would not be afraid of the blame of the blamers"),
      difficulty: 3,
      questions: [
        { q: "What did they promise to say wherever they were?", a: "The truth", wrong: ["Only nice things", "Nothing at all", "Poems"], why: "We would say the truth wherever we might be." },
        { q: "What would they not fear for Allah's sake?", a: "People's blame", wrong: ["Allah", "The Day of Judgment", "Sins"], why: "We would not be afraid of the blame of the blamers." },
        { q: "They pledged to obey only when they felt active.", tf: false, why: "Both when active and when tired." }
      ]
    },
    {
      slug: "quarrel-and-qadr",
      title: "A quarrel and a lost date",
      line: "Ubadah told how a quarrel hid the date of Laylat al-Qadr.",
      facts: ["The Prophet ﷺ came out to tell the night's date.", "Two Muslims were quarreling, so the knowledge was taken.", "He said: that might be better; seek it on the 29th, 27th and 25th."],
      source: hadith("bukhari", "2023", "Ubadah ibn as-Samit", "Sahih", "The Prophet ﷺ came to tell us the date of the Night of Qadr, but two Muslims were quarreling, so it was taken away. That might be for your own good, so seek it on the 29th, 27th and 25th.", "that might be for your own good"),
      difficulty: 3,
      questions: [
        { q: "Why was the date of Laylat al-Qadr taken away?", a: "Two Muslims were quarreling", wrong: ["Rain fell", "The Quran ended", "A war began"], why: "Such-and-such persons were quarreling." },
        { q: "Which nights did he say to search?", a: "The 29th, 27th and 25th", wrong: ["The 1st and 2nd", "Only the 15th", "Any night of Shawwal"], why: "Search for it on the 29th, 27th and 25th." },
        { q: "Quarreling can take away blessings.", tf: true, why: "The news was taken away because of the quarrel." }
      ]
    },
    {
      slug: "ask-for-firdaus",
      title: "Ask for Al-Firdaus",
      line: "Ubadah narrated: Paradise has a hundred levels.",
      facts: ["Between two levels is like heaven and earth.", "Al-Firdaus is the highest level.", "The four rivers of Paradise flow from it."],
      source: hadith("tirmidhi", "2531", "Ubadah ibn as-Samit", "Sahih (Al-Albani)", "In Paradise there are a hundred levels; between every two is like between heaven and earth. Al-Firdaus is the highest, the four rivers flow from it, so when you ask Allah, ask Him for Al-Firdaus.", "ask Him for Al-Firdaus"),
      difficulty: 2,
      questions: [
        { q: "How many levels does Paradise have?", a: "A hundred", wrong: ["Seven", "Ten", "Three"], why: "In Paradise there are a hundred levels." },
        { q: "What is the highest level called?", a: "Al-Firdaus", wrong: ["Al-Kawthar", "As-Sirat", "Al-Bayt"], why: "Al-Firdaus is its highest level." },
        { q: "What should we ask Allah for?", a: "Al-Firdaus", wrong: ["The lowest level", "Only this world", "Nothing"], why: "When you ask Allah, ask Him for Al-Firdaus." }
      ]
    },
    {
      slug: "good-dreams",
      title: "A believer's good dream",
      line: "Ubadah narrated that a believer's good dream has great worth.",
      facts: ["Good dreams can come to a believer.", "They are one part of forty-six parts of prophethood.", "Prophethood ended, but good dreams remain."],
      source: hadith("bukhari", "6987", "Ubadah ibn as-Samit", "Sahih", "The Prophet ﷺ said: the good dream of a believer is one of forty-six parts of prophethood.", "forty-six parts of prophetism"),
      difficulty: 3,
      questions: [
        { q: "A good dream is one of how many parts?", a: "Forty-six", wrong: ["Ten", "Seven", "A hundred"], why: "A part of the forty-six parts of prophetism." },
        { q: "Whose good dreams are meant?", a: "A believer's", wrong: ["Anyone's at all", "Only kings'", "Only children's"], why: "The good dreams of a faithful believer." },
        { q: "Good dreams are a gift to believers.", tf: true, why: "They are a part of prophethood." }
      ]
    },
    {
      slug: "by-the-sea",
      title: "A home by the sea",
      line: "Ubadah later lived by the sea at Hims with Umm Haram.",
      facts: ["His wife was Umm Haram bint Milhan.", "She heard about the first sea army of Muslims.", "The Prophet ﷺ told her: you are among them."],
      source: hadith("bukhari", "2924", "Umm Haram", "Sahih", "Umair visited Ubadah ibn as-Samit at his house on the coast of Hims with his wife Umm Haram. She said she heard the Prophet ﷺ say: Paradise is granted to the first of my ummah who sail to fight in Allah's way. She asked: will I be among them? He said: you are among them.", "the first batch of my followers who will undertake a naval expedition"),
      difficulty: 4,
      questions: [
        { q: "Where did Ubadah live in later years?", a: "By the sea at Hims", wrong: ["In Yemen", "In Makkah", "In Egypt"], why: "His house at the sea-shore of Hims." },
        { q: "Who was Ubadah's wife?", a: "Umm Haram", wrong: ["Umm Salamah", "Umm Ayman", "Umm al-Ala"], why: "He stayed with his wife Um Haram." },
        { q: "What was promised to the first sea army?", a: "Paradise", wrong: ["Gold", "Ships", "Land"], why: "Paradise is granted to the first batch." }
      ]
    },
    {
      slug: "last-hadith",
      title: "Saved for his last day",
      line: "Before dying, Ubadah shared a hadith he had kept back.",
      facts: ["A student cried at his bedside.", "Ubadah said: I kept one hadith to tell you now.", "Whoever testifies to the Shahadah, Allah forbids him the Fire."],
      source: hadith("muslim", "29", "Ubadah ibn as-Samit", "Sahih", "As-Sunabihi visited Ubadah at his death and wept. Ubadah said: I have told you all I heard that benefits you, except one hadith I tell you today: whoever testifies there is no god but Allah and Muhammad is His Messenger, Allah forbids the Fire for him.", "Allah would prohibit the fire of Hell for him"),
      difficulty: 4,
      questions: [
        { q: "When did Ubadah share that hadith?", a: "At his deathbed", wrong: ["At Badr", "In Ramadan", "At a wedding"], why: "I am going to breathe my last." },
        { q: "What does Allah forbid for one who says the Shahadah?", a: "The Fire", wrong: ["Hunger", "Sadness", "Questioning in the grave"], why: "Allah would prohibit the fire of Hell for him." },
        { q: "Who wept at Ubadah's bedside?", a: "As-Sunabihi", wrong: ["Abu Jahl", "Umm Haram", "Alqamah"], why: "Sunabihi went to him when he was about to die." }
      ]
    }
  ]
};

const SAD_UBADAH: DeepUnit = {
  key: "sad-ubadah",
  topicId: "sahabah",
  branchId: "sahabi-sad-ibn-ubadah",
  branch: { title: "Sa'd ibn Ubadah", description: "The generous chief of the Khazraj, famous for his charity." },
  name: "Sa'd ibn Ubadah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "into-the-sea",
      title: "Into the sea with you",
      line: "Before Badr, Sa'd said: we would ride into the sea for you.",
      facts: ["News came that Abu Sufyan's caravan was near.", "The Prophet ﷺ asked his companions for advice.", "Sa'd stood up for the Ansar and promised to follow."],
      source: hadith("muslim", "1779", "Anas ibn Malik", "Sahih", "When news of Abu Sufyan came, the Prophet ﷺ asked for advice. Sa'd ibn Ubadah stood and said: you want us to speak? By Allah, if you order us to plunge our horses into the sea, we would do so. Then they set out and camped at Badr.", "plunge our horses into the sea, we would do so"),
      difficulty: 3,
      questions: [
        { q: "What did Sa'd say they would ride into?", a: "The sea", wrong: ["A fire", "A cave", "A desert storm"], why: "If you order us to plunge our horses into the sea, we would." },
        { q: "Where did the Muslims camp after that?", a: "At Badr", wrong: ["At Tabuk", "At Hunayn", "At Khaybar"], why: "They set out and encamped at Badr." },
        { q: "The Prophet ﷺ asked his companions for advice.", tf: true, why: "He held consultations with his Companions." }
      ]
    },
    {
      slug: "garden-for-mother",
      title: "A garden for his mother",
      line: "Sa'd gave his garden Al-Mikhraf as charity for his mother.",
      facts: ["His mother died while he was away.", "He asked: will charity for her benefit her?", "The Prophet ﷺ said yes, so he gave his garden."],
      source: hadith("bukhari", "2756", "Ibn Abbas", "Sahih", "Sa'd ibn Ubadah's mother died while he was away. He asked: will charity on her behalf benefit her? The Prophet ﷺ said yes. Sa'd said: I make you witness that my garden Al-Mikhraf is charity for her.", "I gave my garden called Al Makhraf in charity on her behalf"),
      difficulty: 2,
      questions: [
        { q: "What did Sa'd give for his mother?", a: "His garden", wrong: ["His sword", "His house", "His camel"], why: "I gave my garden called Al-Makhraf in charity." },
        { q: "Does charity for a dead parent help them?", a: "Yes", wrong: ["No", "Only gold helps", "Only in Ramadan"], why: "The Prophet ﷺ said yes." },
        { q: "Sa'd was with his mother when she died.", tf: false, why: "She died in his absence." }
      ]
    },
    {
      slug: "her-vow",
      title: "Keeping her promise",
      line: "Sa'd asked what to do about a vow his mother never kept.",
      facts: ["His mother made a vow to Allah.", "She died before she could fulfil it.", "The Prophet ﷺ told Sa'd: fulfil it for her."],
      source: hadith("bukhari", "6959", "Ibn Abbas", "Sahih", "Sa'd ibn Ubadah asked the Prophet ﷺ about a vow his mother made and died before keeping. He said: fulfil it on her behalf.", "Fulfill it on her behalf"),
      difficulty: 3,
      questions: [
        { q: "What had his mother left unfinished?", a: "A vow", wrong: ["A journey", "A house", "A poem"], why: "A vow made by his mother who died before fulfilling it." },
        { q: "What did the Prophet ﷺ tell Sa'd to do?", a: "Fulfil it for her", wrong: ["Forget it", "Pay a fine", "Wait a year"], why: "Fulfill it on her behalf." },
        { q: "A child can help a parent after death.", tf: true, why: "He could fulfil her vow for her." }
      ]
    },
    {
      slug: "visiting-sad",
      title: "Barefoot to visit him",
      line: "The Prophet ﷺ and his companions walked barefoot to visit Sa'd.",
      facts: ["The Prophet ﷺ asked: how is my brother Sa'd?", "He asked: who will visit him with me?", "Over ten went, without shoes, across rough ground."],
      source: hadith("muslim", "925", "Abdullah ibn Umar", "Sahih", "The Prophet ﷺ asked an Ansari: how is my brother Sa'd ibn Ubadah? Then he said: who will visit him? He stood and more than ten of us went with him, without shoes or caps, across barren land until we reached him.", "Who amongst you would visit him"),
      difficulty: 2,
      questions: [
        { q: "What did the Prophet ﷺ call Sa'd?", a: "My brother", wrong: ["My son", "My servant", "My guard"], why: "How is my brother Sa'd?" },
        { q: "How many went with the Prophet ﷺ?", a: "More than ten", wrong: ["Two", "A hundred", "None"], why: "We were more than ten persons." },
        { q: "Visiting the sick is a good Sunnah.", tf: true, why: "The Prophet ﷺ himself went to visit Sa'd." }
      ]
    },
    {
      slug: "tears-are-allowed",
      title: "Tears are not a sin",
      line: "At Sa'd's sickbed, the Prophet ﷺ wept and taught about tears.",
      facts: ["Sa'd was very ill, with his family around him.", "The Prophet ﷺ wept, and the people wept too.", "He said: Allah does not punish for tears or a sad heart."],
      source: hadith("bukhari", "1304", "Abdullah ibn Umar", "Sahih", "Sa'd ibn Ubadah fell ill and the Prophet ﷺ visited him with Abdur-Rahman ibn Awf, Sa'd ibn Abi Waqqas and Ibn Mas'ud. He wept and the people wept. He said: Allah does not punish for tears or for the grief of the heart, but for this, and he pointed to his tongue.", "Allah does not punish for shedding tears, nor for the grief of the heart"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ do at Sa'd's bedside?", a: "He wept", wrong: ["He laughed", "He left", "He shouted"], why: "The Prophet ﷺ wept and the people wept." },
        { q: "What does Allah not punish for?", a: "Tears and a sad heart", wrong: ["Lying", "Stealing", "Cursing"], why: "Allah does not punish for shedding tears." },
        { q: "To what did he point as the real danger?", a: "His tongue", wrong: ["His eyes", "His hands", "His feet"], why: "He pointed to his tongue." }
      ]
    },
    {
      slug: "among-the-best",
      title: "Among the best is enough",
      line: "Sa'd learned that being among the best is enough.",
      facts: ["The Prophet ﷺ ranked the best families of the Ansar.", "Sa'd's clan, Banu Sa'idah, came fourth.", "He was told: is being among the best not enough?"],
      source: hadith("bukhari", "3791", "Abu Humayd as-Sa'idi", "Sahih", "The Prophet ﷺ named the best homes of the Ansar, with Banu Sa'idah after three others, and said: in all the homes of the Ansar there is good. Sa'd ibn Ubadah said: you made us last. He said: is it not enough that you are among the best?", "sufficient that you are regarded amongst the best"),
      difficulty: 4,
      questions: [
        { q: "What was Sa'd's clan called?", a: "Banu Sa'idah", wrong: ["Banu Hashim", "Banu Umayyah", "Quraysh"], why: "Then that of Banu Saida." },
        { q: "What did the Prophet ﷺ say about all Ansar homes?", a: "There is good in all of them", wrong: ["Some are bad", "Only one is good", "None is good"], why: "There is good in all the homes of the Ansar." },
        { q: "Sa'd's clan was named among the best.", tf: true, why: "You are regarded amongst the best." }
      ]
    }
  ]
};

const IBN_AMR: DeepUnit = {
  key: "ibn-amr",
  topicId: "sahabah",
  branchId: "sahabi-abdullah-ibn-amr",
  branch: { title: "Abdullah ibn Amr", description: "The young companion who wrote down hadith and loved worship." },
  name: "Abdullah ibn Amr",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "write-it-down",
      title: "Write it down",
      line: "Abdullah ibn Amr wrote down what he heard from the Prophet ﷺ.",
      facts: ["He wrote every word to memorise it.", "Some told him to stop, as people speak in anger too.", "The Prophet ﷺ said: write, only truth comes from me."],
      source: hadith("abudawud", "3646", "Abdullah ibn Amr", "Sahih (Al-Albani)", "I used to write everything I heard from the Prophet ﷺ to memorise it. Quraysh told me to stop, saying he speaks in anger and pleasure. He pointed to his mouth and said: write, by Him in Whose hand is my soul, only truth comes out of it.", "only right comes out from it"),
      difficulty: 2,
      questions: [
        { q: "What did Abdullah ibn Amr do with hadith?", a: "He wrote them down", wrong: ["He hid them", "He sold them", "He forgot them"], why: "I used to write everything which I heard." },
        { q: "What did the Prophet ﷺ tell him?", a: "Write", wrong: ["Stop writing", "Burn them", "Only listen"], why: "Write, only right comes out from it." },
        { q: "The Prophet ﷺ only spoke the truth.", tf: true, why: "Only right comes out from it." }
      ]
    },
    {
      slug: "more-than-abu-hurairah",
      title: "Even more than Abu Hurairah",
      line: "Abu Hurairah said Abdullah ibn Amr had more hadith: he wrote.",
      facts: ["Abu Hurairah narrated a great number of hadith.", "He said only Abdullah ibn Amr had more.", "Writing them down kept them safe."],
      source: hadith("bukhari", "113", "Abu Hurairah", "Sahih", "None of the companions narrated more hadith than me except Abdullah ibn Amr, who used to write them, and I did not.", "who used to write them and I never did the same"),
      difficulty: 3,
      questions: [
        { q: "Who said Abdullah ibn Amr had more hadith?", a: "Abu Hurairah", wrong: ["Abu Jahl", "Wahshi", "Caesar"], why: "There is none who narrated more than I except Abdullah ibn Amr." },
        { q: "Why did Abdullah ibn Amr have more?", a: "He wrote them down", wrong: ["He was older", "He was a king", "He traveled less"], why: "He used to write them and I never did the same." },
        { q: "Abu Hurairah also wrote his hadith down.", tf: false, why: "I never did the same." }
      ]
    },
    {
      slug: "seven-days",
      title: "Not faster than seven days",
      line: "He was told: never finish the Quran in under seven days.",
      facts: ["He wanted to recite the whole Quran very often.", "The Prophet ﷺ first said: finish it in a month.", "He asked for more, and was told: not less than seven days."],
      source: hadith("bukhari", "5054", "Abdullah ibn Amr", "Sahih", "The Prophet ﷺ said: recite the whole Quran in a month. I said: I can do more. He said: then finish it in seven days, and not in less than that.", "in seven days, and do not finish it in less than this period"),
      difficulty: 3,
      questions: [
        { q: "What was the first advice for finishing the Quran?", a: "Once a month", wrong: ["Once a year", "Once a day", "Never"], why: "Recite the whole Quran in one month." },
        { q: "What was the shortest time he was allowed?", a: "Seven days", wrong: ["One day", "Three hours", "One night"], why: "Do not finish it in less than this period." },
        { q: "Islam asks for steady worship we can keep.", tf: true, why: "He was given a limit he could keep up." }
      ]
    },
    {
      slug: "fast-of-dawud",
      title: "The fast of Prophet Dawud",
      line: "Abdullah ibn Amr learned the best fast: one day on, one off.",
      facts: ["He vowed to fast every day and pray all night.", "The Prophet ﷺ said: you cannot keep that up.", "The best is Dawud's fast: fast one day, eat the next."],
      source: hadith("bukhari", "1976", "Abdullah ibn Amr", "Sahih", "I had vowed to fast daily and pray all night. The Prophet ﷺ said: you cannot do that; fast three days a month. I said I could do more, until he said: fast one day and leave one day, that is the fasting of Dawud, and it is the best fasting.", "and that is the fasting of Prophet … David and that is the best fasting"),
      difficulty: 4,
      questions: [
        { q: "What had Abdullah ibn Amr vowed?", a: "To fast every day", wrong: ["To never fast", "To travel", "To build a masjid"], why: "I had taken an oath to fast daily." },
        { q: "What is the fast of Dawud?", a: "One day on, one day off", wrong: ["Every single day", "Once a year", "Only Mondays"], why: "Fast one day and give up fasting for a day." },
        { q: "Which fast did the Prophet ﷺ call the best?", a: "The fast of Dawud", wrong: ["Fasting every day", "Fasting with no suhur", "Fasting all year"], why: "That is the best fasting." }
      ]
    },
    {
      slug: "tongue-and-hand",
      title: "Safe from your tongue",
      line: "He narrated: a Muslim keeps people safe from his tongue.",
      facts: ["A true Muslim does not hurt people.", "Not with words, and not with his hands.", "A true emigrant leaves what Allah forbade."],
      source: hadith("bukhari", "10", "Abdullah ibn Amr", "Sahih", "The Prophet ﷺ said: a Muslim is one from whose tongue and hand the Muslims are safe, and an emigrant is one who leaves what Allah has forbidden.", "A Muslim is the one who avoids harming Muslims with his tongue and hands"),
      difficulty: 2,
      questions: [
        { q: "A Muslim keeps others safe from what?", a: "His tongue and hand", wrong: ["His money", "His house", "His camel"], why: "Avoids harming Muslims with his tongue and hands." },
        { q: "Who is a true emigrant?", a: "One who leaves what Allah forbade", wrong: ["One who moves often", "One who travels for trade", "One who never moves"], why: "Gives up all that Allah has forbidden." },
        { q: "Hurtful words go against being a good Muslim.", tf: true, why: "A Muslim avoids harm with his tongue." }
      ]
    },
    {
      slug: "even-one-ayah",
      title: "Pass on even one ayah",
      line: "He narrated: pass on from me, even if just one ayah.",
      facts: ["Everyone can teach something they know.", "Even one sentence of the religion is worth passing on.", "Lying about the Prophet ﷺ is a grave sin."],
      source: hadith("bukhari", "3461", "Abdullah ibn Amr", "Sahih", "The Prophet ﷺ said: convey from me even if it is one ayah. Whoever lies about me on purpose, let him take his seat in the Fire.", "Convey (my teachings) to the people even if it were a single sentence"),
      difficulty: 3,
      questions: [
        { q: "How much should we pass on?", a: "Even one ayah", wrong: ["Only whole books", "Nothing", "Only when old"], why: "Even if it were a single sentence." },
        { q: "What is the punishment for lying about him ﷺ on purpose?", a: "A seat in the Fire", wrong: ["Nothing", "A small fine", "A warning only"], why: "He will surely take his place in the Fire." },
        { q: "Only scholars may share what they learned.", tf: false, why: "Convey even a single sentence." }
      ]
    }
  ]
};

const IBN_SALAM: DeepUnit = {
  key: "ibn-salam",
  topicId: "sahabah",
  branchId: "sahabi-abdullah-ibn-salam",
  branch: { title: "Abdullah ibn Salam", description: "A learned rabbi of Madinah who knew the truth and accepted Islam." },
  name: "Abdullah ibn Salam",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "not-a-liars-face",
      title: "Not the face of a liar",
      line: "One look at the Prophet's ﷺ face, and Abdullah saw truth.",
      facts: ["People rushed out when the Prophet ﷺ reached Madinah.", "Abdullah looked at his face and saw honesty.", "His first words: spread salam, feed people, pray at night."],
      source: hadith("tirmidhi", "2485", "Abdullah ibn Salam", "Sahih (Al-Albani)", "When the Prophet ﷺ arrived in Madinah I went to look at him, and when I saw his face I knew it was not the face of a liar. The first thing he said was: spread the salam, feed people, and pray while people sleep; you will enter Paradise in peace.", "this face was not the face of a liar"),
      difficulty: 2,
      questions: [
        { q: "What did Abdullah see in the Prophet's ﷺ face?", a: "Truthfulness", wrong: ["Anger", "Fear", "Pride"], why: "This face was not the face of a liar." },
        { q: "Which deed was among the first words?", a: "Spread the salam", wrong: ["Build towers", "Collect gold", "Fight everyone"], why: "Spread the Salam, feed others." },
        { q: "He told people to pray while others sleep.", tf: true, why: "Perform Salat while the people are sleeping." }
      ]
    },
    {
      slug: "three-questions",
      title: "Three questions",
      line: "He asked three questions only a prophet could answer.",
      facts: ["He asked about the first sign of the Hour.", "He asked about the first food of Paradise.", "Hearing the answers, he said: you are Allah's Messenger."],
      source: hadith("bukhari", "3329", "Anas ibn Malik", "Sahih", "Abdullah ibn Salam came and said: I will ask you three things only a prophet knows: the first sign of the Hour, the first meal of the people of Paradise, and why a child looks like a parent. The Prophet ﷺ answered, and Abdullah said: I testify that you are the Messenger of Allah.", "I testify that you are the Messenger of Allah"),
      difficulty: 3,
      questions: [
        { q: "How many questions did he ask?", a: "Three", wrong: ["One", "Ten", "Seven"], why: "I am going to ask you about three things." },
        { q: "Who could answer such questions, he said?", a: "Only a prophet", wrong: ["Any poet", "A king", "A merchant"], why: "Nobody knows them except a prophet." },
        { q: "What did he say after the answers?", a: "You are Allah's Messenger", wrong: ["I need more time", "I will ask my friends", "I am not sure"], why: "I testify that you are the Messenger of Allah." }
      ]
    },
    {
      slug: "a-witness",
      title: "A witness from Bani Isra'il",
      line: "Sa'd said Abdullah ibn Salam was named a man of Paradise.",
      facts: ["Sa'd heard the Prophet ﷺ say he is of Paradise's people.", "An ayah tells of a witness from Bani Isra'il.", "The witness believed, as Abdullah did."],
      quote: quranQuote(46, 10),
      source: hadith("bukhari", "3812", "Sa'd ibn Abi Waqqas", "Sahih", "I never heard the Prophet ﷺ say of anyone walking on earth that he is of the people of Paradise except Abdullah ibn Salam, and about him came the ayah: a witness from the Children of Israel testifies.", "And a witness from the children of Israel testifies"),
      difficulty: 3,
      questions: [
        { q: "Who told of his place in Paradise?", a: "Sa'd ibn Abi Waqqas", wrong: ["Abu Jahl", "Abu Lahab", "Musaylimah"], why: "Sa'd heard the Prophet ﷺ say it." },
        { q: "Where is the ayah about the witness?", a: "Surah Al-Ahqaf", wrong: ["Surah Al-Fatihah", "Surah An-Nas", "Surah Al-Kawthar"], why: "Quran 46:10, in Surah Al-Ahqaf." },
        { q: "The witness came from Bani Isra'il.", tf: true, why: "A witness from the children of Israel testifies." }
      ]
    },
    {
      slug: "the-handhold",
      title: "The firm handhold",
      line: "Abdullah dreamt he held a handhold at the top of a pillar.",
      facts: ["He saw a green garden with a tall pillar.", "He climbed it and held a handhold at the top.", "The Prophet ﷺ said: you will hold Islam until you die."],
      source: hadith("bukhari", "7010", "Abdullah ibn Salam", "Sahih", "People said he is of the people of Paradise. He said: they should not say what they do not know. I dreamt of a pillar in a green garden with a handhold at its top, and I climbed and held it. The Prophet ﷺ said: Abdullah will die holding the firm handhold.", "will die while still holding the firm reliable handhold"),
      difficulty: 4,
      questions: [
        { q: "What did he hold in his dream?", a: "A handhold on a pillar", wrong: ["A sword", "A lamp", "A book"], why: "I got hold of the handhold." },
        { q: "What does the firm handhold mean?", a: "Islam", wrong: ["Wealth", "The tribe", "The sword"], why: "The firm reliable handhold, which is Islam." },
        { q: "What did he say about praising people?", a: "Do not say what you do not know", wrong: ["Praise everyone", "Praise only kings", "Never speak"], why: "They ought not to have said things of which they have no knowledge." }
      ]
    },
    {
      slug: "a-blessed-bowl",
      title: "A bowl he drank from",
      line: "Ibn Salam served guests from a bowl the Prophet ﷺ used.",
      facts: ["Abu Burdah visited him in Madinah.", "He served him sawiq and dates.", "He let him drink from a bowl the Prophet ﷺ drank from."],
      source: hadith("bukhari", "7342", "Abu Burdah", "Sahih", "When I came to Madinah, Abdullah ibn Salam said: come to my house so I can give you a drink from a bowl the Prophet ﷺ drank from, and you can pray in the masjid he prayed in. He gave me sawiq and dates, then I prayed in his masjid.", "drink from a bowl from which … used to drink"),
      difficulty: 2,
      questions: [
        { q: "What did he serve his guest?", a: "Sawiq and dates", wrong: ["Roast meat", "Honey cakes", "Nothing"], why: "He made me drink Sawiq and gave me dates." },
        { q: "What was special about the bowl?", a: "The Prophet ﷺ drank from it", wrong: ["It was gold", "It was huge", "It came from Rome"], why: "A bowl from which the Messenger ﷺ used to drink." },
        { q: "Abdullah ibn Salam was a kind host.", tf: true, why: "He invited his guest home and fed him." }
      ]
    }
  ]
};

const BARA: DeepUnit = {
  key: "bara",
  topicId: "sahabah",
  branchId: "sahabi-al-bara-ibn-azib",
  branch: { title: "Al-Bara ibn Azib", description: "A young Ansari who grew up beside the Prophet ﷺ and told what he saw." },
  name: "Al-Bara ibn Azib",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "too-young-for-badr",
      title: "Too young for Badr",
      line: "Al-Bara and Ibn Umar were sent home, too young for Badr.",
      facts: ["Al-Bara wanted to join the army at Badr.", "He and Ibn Umar were judged too young.", "The emigrants at Badr were over sixty men."],
      source: hadith("bukhari", "3956", "Al-Bara ibn Azib", "Sahih", "I and Ibn Umar were considered too young for Badr. The emigrants there were over sixty and the Ansar over two hundred and forty.", "were considered too young (to take part) in the battle of Badr"),
      difficulty: 2,
      questions: [
        { q: "Why did Al-Bara miss Badr?", a: "He was too young", wrong: ["He was ill", "He was traveling", "He was afraid"], why: "We were considered too young." },
        { q: "Who else was too young for Badr?", a: "Ibn Umar", wrong: ["Hamzah", "Abu Bakr", "Umar"], why: "I and Ibn Umar were considered too young." },
        { q: "Young companions were eager to serve Islam.", tf: true, why: "They came forward even as boys." }
      ]
    },
    {
      slug: "the-new-qiblah",
      title: "Turning to the Kaaba",
      line: "Al-Bara told how the qiblah turned from Jerusalem to the Kaaba.",
      facts: ["In Madinah, Muslims first faced Jerusalem in prayer.", "That lasted sixteen or seventeen months.", "Then the qiblah became the Kaaba, first at Asr."],
      source: hadith("bukhari", "40", "Al-Bara ibn Azib", "Sahih", "The Prophet ﷺ prayed facing Jerusalem for sixteen or seventeen months, wishing to face the Kaaba. The first prayer he prayed facing the Kaaba was Asr. A man who prayed with him passed people bowing toward Jerusalem, told them, and they turned to the Kaaba at once.", "for sixteen or seventeen months"),
      difficulty: 3,
      questions: [
        { q: "Which way did Muslims first pray in Madinah?", a: "Toward Jerusalem", wrong: ["Toward Yemen", "Toward the sea", "Any direction"], why: "He offered his prayers facing Baitul-Maqdis." },
        { q: "Which was the first prayer toward the Kaaba?", a: "Asr", wrong: ["Fajr", "Isha", "Jumu'ah"], why: "The first prayer facing the Kaaba was the Asr prayer." },
        { q: "The people bowing turned to the Kaaba right away.", tf: true, why: "They changed their direction immediately." }
      ]
    },
    {
      slug: "bedtime-dua",
      title: "Words before sleep",
      line: "The Prophet ﷺ taught Al-Bara a du'a to say before sleeping.",
      facts: ["Make wudu, then lie on your right side.", "Say: O Allah, I surrender myself to You.", "If you die that night, you die on Islam."],
      source: hadith("bukhari", "247", "Al-Bara ibn Azib", "Sahih", "The Prophet ﷺ told me: when you go to bed, make wudu as for prayer, lie on your right side and say: O Allah, I submit myself to You, entrust my affairs to You and rely on You. If you die that night, you die on the fitrah; make these your last words.", "Whenever you go to bed perform ablution like that for the prayer"),
      difficulty: 3,
      questions: [
        { q: "What should you do before bed?", a: "Make wudu", wrong: ["Eat a big meal", "Watch the stars", "Run"], why: "Perform ablution like that for the prayer." },
        { q: "On which side should you lie?", a: "The right side", wrong: ["The left side", "On your back", "Face down"], why: "Lie on your right side." },
        { q: "What if you die that night?", a: "You die on Islam", wrong: ["Nothing at all", "You lose reward", "You wake up"], why: "You will die with faith." }
      ]
    },
    {
      slug: "digging-the-trench",
      title: "Dust on his chest",
      line: "Al-Bara saw the Prophet ﷺ carry earth while digging the Trench.",
      facts: ["The Muslims dug a trench around Madinah.", "The Prophet ﷺ carried earth until dust covered him.", "He sang: without You, O Allah, we would have no guidance."],
      source: hadith("bukhari", "2837", "Al-Bara ibn Azib", "Sahih", "On the day of Al-Ahzab I saw the Prophet ﷺ carrying earth until it covered his belly, and he was saying: O Allah, without You we would not have been guided, nor given charity, nor prayed; send down calm on us and make our feet firm.", "Without You (O Allah!) we would have got no guidance"),
      difficulty: 2,
      questions: [
        { q: "What was the Prophet ﷺ carrying?", a: "Earth from the trench", wrong: ["A flag", "Water jars", "Swords"], why: "I saw the Prophet ﷺ carrying earth." },
        { q: "What did he ask Allah for?", a: "Calm and firm feet", wrong: ["Gold and silver", "A palace", "Rain"], why: "Bless us with tranquility and make firm our feet." },
        { q: "The Prophet ﷺ worked alongside his companions.", tf: true, why: "He carried earth himself." }
      ]
    },
    {
      slug: "seven-and-seven",
      title: "Seven to do",
      line: "Al-Bara narrated seven good things the Prophet ﷺ told us to do.",
      facts: ["Follow funerals and visit the sick.", "Accept invitations and help the wronged.", "Keep oaths, return salam, and answer a sneezer."],
      source: hadith("bukhari", "1239", "Al-Bara ibn Azib", "Sahih", "The Prophet ﷺ ordered us seven things: to follow funerals, visit the sick, accept invitations, help the oppressed, fulfil oaths, return the greeting and reply to one who sneezes. He forbade us silver vessels, gold rings and silk.", "ordered us to do seven things"),
      difficulty: 3,
      questions: [
        { q: "How many things were they ordered to do?", a: "Seven", wrong: ["Two", "Ten", "Forty"], why: "He ordered us to do seven things." },
        { q: "Which is one of the seven?", a: "Visiting the sick", wrong: ["Skipping prayer", "Mocking others", "Wasting food"], why: "To visit the sick." },
        { q: "Helping the wronged is one of the seven.", tf: true, why: "To help the oppressed." }
      ]
    },
    {
      slug: "no-retreat",
      title: "He did not run",
      line: "Al-Bara told how the Prophet ﷺ stood firm at Hunayn.",
      facts: ["Arrows fell on the Muslims at Hunayn.", "Hasty ones ran, but the Prophet ﷺ did not.", "On his white mule he said: I am the Prophet ﷺ in truth."],
      source: hadith("bukhari", "2874", "Al-Bara ibn Azib", "Sahih", "A man asked: did you flee at Hunayn? He said: no, by Allah, the Prophet ﷺ did not flee, but hasty people did when Hawazin shot arrows. He was on his white mule saying: I am the Prophet in truth, I am the son of Abdul-Muttalib.", "the Prophet (ﷺ) did not flee"),
      difficulty: 4,
      questions: [
        { q: "What did the Prophet ﷺ ride at Hunayn?", a: "A white mule", wrong: ["A black horse", "A camel", "A donkey"], why: "He was riding his white mule." },
        { q: "What did the Prophet ﷺ say?", a: "I am the Prophet ﷺ in truth", wrong: ["Run away", "I give up", "Hide quickly"], why: "I am the Prophet ﷺ in truth." },
        { q: "The Prophet ﷺ fled from the arrows.", tf: false, why: "The Prophet ﷺ did not flee." }
      ]
    }
  ]
};

const ASMA: DeepUnit = {
  key: "asma",
  topicId: "sahabah",
  branchId: "sahabi-asma-bint-abi-bakr",
  branch: { title: "Asma bint Abi Bakr", description: "Abu Bakr's brave daughter, who helped the Hijrah and lived a life of giving." },
  name: "Asma bint Abi Bakr",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "two-belts",
      title: "The woman of two belts",
      line: "Asma cut her belt in two to tie food for the Hijrah.",
      facts: ["She packed food for the Prophet ﷺ and Abu Bakr.", "Nothing was found to tie the bags with.", "She split her waist belt and was called Dhat an-Nitaqayn."],
      source: hadith("bukhari", "2979", "Asma bint Abi Bakr", "Sahih", "I prepared the journey food for the Prophet ﷺ in Abu Bakr's house when he set out for Madinah, and found nothing to tie it with except my waist belt. Abu Bakr said: cut it in two, and tie the water skin with one and the food with the other. So she was called Dhat an-Nitaqayn.", "except my waist belt"),
      difficulty: 2,
      questions: [
        { q: "What did Asma use to tie the food?", a: "Her waist belt, cut in two", wrong: ["A camel rope", "Her shoes", "A palm leaf"], why: "I do not find anything to tie except my waist belt." },
        { q: "What does Dhat an-Nitaqayn mean?", a: "The one with two belts", wrong: ["The brave rider", "The poet", "The trader"], why: "That was the reason for calling her two-belted woman." },
        { q: "Asma helped the Hijrah journey.", tf: true, why: "She prepared the journey food." }
      ]
    },
    {
      slug: "hard-work",
      title: "Date stones on her head",
      line: "Asma carried date stones on her head from far fields.",
      facts: ["Her husband was Az-Zubair ibn al-Awwam.", "She carried date stones from his land.", "She walked about two miles each way."],
      source: hadith("bukhari", "3151", "Asma bint Abi Bakr", "Sahih", "I used to carry date stones on my head from the land of Az-Zubair that the Prophet ﷺ had given him, two thirds of a farsakh from my house.", "I used to carry the date stones on my head"),
      difficulty: 3,
      questions: [
        { q: "What did Asma carry on her head?", a: "Date stones", wrong: ["Gold", "Books", "Water only"], why: "I used to carry the date stones on my head." },
        { q: "Who was Asma's husband?", a: "Az-Zubair", wrong: ["Khalid", "Bilal", "Salman"], why: "From the land of Az-Zubair." },
        { q: "Asma worked hard for her family.", tf: true, why: "She carried loads from a far field." }
      ]
    },
    {
      slug: "give-freely",
      title: "Do not hold it back",
      line: "The Prophet ﷺ told Asma: give charity and do not hold back.",
      facts: ["Asma had only what her husband gave her.", "She asked: may I give charity from it?", "He said: give, or Allah will hold back from you."],
      source: hadith("bukhari", "2590", "Asma bint Abi Bakr", "Sahih", "I said: I have nothing except what Az-Zubair gives me; may I give charity? He said: give in charity and do not hold it back, or Allah will hold it back from you.", "Give in charity and do not withhold it"),
      difficulty: 2,
      questions: [
        { q: "What did Asma ask the Prophet ﷺ?", a: "May I give charity?", wrong: ["May I travel?", "May I fast?", "May I sell land?"], why: "May I give in charity?" },
        { q: "What happens if we hold back charity?", a: "Allah holds back from us", wrong: ["Nothing", "We get richer", "We get praise"], why: "Otherwise Allah will withhold it back from you." },
        { q: "Even a little charity is worth giving.", tf: true, why: "He told her to give from what she had." }
      ]
    },
    {
      slug: "her-mother",
      title: "Kind to her mother",
      line: "Asma was told: be kind to your mother, though not Muslim.",
      facts: ["Her mother visited during the treaty with Quraysh.", "Asma asked if she should keep good ties.", "The Prophet ﷺ said: yes, keep good ties with her."],
      quote: quranQuote(60, 8),
      source: hadith("bukhari", "3183", "Asma bint Abi Bakr", "Sahih", "During the treaty with Quraysh my mother came to visit me, and she was not Muslim. I asked the Prophet ﷺ: shall I keep good ties with her? He said: yes, keep good ties with her.", "Yes, keep good relation with her"),
      difficulty: 3,
      questions: [
        { q: "Who came to visit Asma?", a: "Her mother", wrong: ["Her uncle", "A king", "A trader"], why: "My mother came to visit me." },
        { q: "What did the Prophet ﷺ tell her?", a: "Keep good ties with her", wrong: ["Send her away", "Do not speak to her", "Ignore her"], why: "Yes, keep good relation with her." },
        { q: "Muslims are kind to parents who are not Muslim.", tf: true, why: "She was told to keep good ties." }
      ]
    },
    {
      slug: "the-eclipse",
      title: "The day of the eclipse",
      line: "During an eclipse, Asma prayed so long she nearly fainted.",
      facts: ["She saw people praying and asked Aishah why.", "Aishah pointed to the sky: a sign.", "After it, the Prophet ﷺ spoke of the questions in the grave."],
      source: hadith("bukhari", "184", "Asma bint Abi Bakr", "Sahih", "During the eclipse I came to Aishah while people prayed. She pointed to the sky and said: Subhan Allah. I stood to pray until I nearly fainted. Afterwards the Prophet ﷺ said: you will be tested in your graves, and asked: what do you know about this man?", "you will be put to trials in your graves"),
      difficulty: 4,
      questions: [
        { q: "What happened in the sky that day?", a: "An eclipse", wrong: ["A storm", "A rainbow", "A meteor"], why: "I came to Aishah during the solar eclipse." },
        { q: "What did the Prophet ﷺ speak about after?", a: "The test in the grave", wrong: ["Trade", "Poetry", "Farming"], why: "You will be put to trials in your graves." },
        { q: "What will a believer answer in the grave?", a: "He is Muhammad, Allah's Messenger ﷺ", wrong: ["I do not know", "I heard people say", "He was a poet"], why: "A believer will reply: he is Muhammad, Allah's Messenger." }
      ]
    }
  ]
};

const SAHL: DeepUnit = {
  key: "sahl",
  topicId: "sahabah",
  branchId: "sahabi-sahl-ibn-sad",
  branch: { title: "Sahl ibn Sa'd", description: "An Ansari who was a boy in the Prophet's ﷺ time and told many small, warm stories." },
  name: "Sahl ibn Sa'd",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "friday-lunch",
      title: "Looking forward to Friday",
      line: "Sahl remembered a kind old woman who fed them on Fridays.",
      facts: ["She grew silq, a leafy plant, by the streams.", "On Fridays she cooked its roots with barley.", "After Jumu'ah she fed them, so they loved Fridays."],
      source: hadith("bukhari", "938", "Sahl ibn Sa'd", "Sahih", "A woman among us grew silq by the streams. On Fridays she cooked its roots with barley; after the Jumu'ah prayer we greeted her and she gave us that food, so we looked forward to Friday.", "we used to look forward to Friday"),
      difficulty: 2,
      questions: [
        { q: "What did the woman cook on Fridays?", a: "Silq roots with barley", wrong: ["Roast lamb", "Honey cake", "Fish"], why: "She put a handful of powdered barley over it and cooked it." },
        { q: "When did she feed them?", a: "After Jumu'ah", wrong: ["Before Fajr", "At midnight", "In Ramadan only"], why: "After finishing the Jumua prayer we used to greet her." },
        { q: "Small kindness can make people love a day.", tf: true, why: "Because of that meal, we used to look forward to Friday." }
      ]
    },
    {
      slug: "the-boy-on-the-right",
      title: "The boy on the right",
      line: "The Prophet ﷺ asked a boy's permission before serving old men.",
      facts: ["A boy sat on his right, old men on his left.", "He asked the boy: may I give the drink to them?", "The boy wished to drink after him, and he gave it to him."],
      source: hadith("bukhari", "2351", "Sahl ibn Sa'd", "Sahih", "A drink was brought to the Prophet ﷺ and he drank. A boy, the youngest, was on his right and old men on his left. He said: boy, will you allow me to give it to the old men? The boy said: I will not give anyone my share of what is left from you. So he gave it to him.", "will you allow me to give it"),
      difficulty: 3,
      questions: [
        { q: "Who sat on the Prophet's ﷺ right?", a: "A young boy", wrong: ["An old man", "A king", "Nobody"], why: "On his right side there was sitting a boy." },
        { q: "What did the Prophet ﷺ do first?", a: "Asked the boy's permission", wrong: ["Gave it to the old men", "Poured it away", "Drank it all"], why: "Will you allow me to give it to the old men?" },
        { q: "The right side has the first turn when serving.", tf: true, why: "He asked the boy because he was on the right." }
      ]
    },
    {
      slug: "ar-rayyan",
      title: "The gate of Ar-Rayyan",
      line: "Sahl narrated: Paradise has a gate only for those who fast.",
      facts: ["The gate's name is Ar-Rayyan.", "Only people who fasted will enter by it.", "Once they are in, it will be closed."],
      source: hadith("bukhari", "1896", "Sahl bin Sa'd", "Sahih", "There is a gate in Paradise called Ar-Rayyan; those who fast will enter through it on the Day of Resurrection and none but them. Once they enter, it is closed.", "There is a gate in Paradise called Ar-Raiyan"),
      difficulty: 2,
      questions: [
        { q: "What is the gate called?", a: "Ar-Rayyan", wrong: ["Al-Firdaus", "Al-Kawthar", "As-Salam"], why: "A gate in Paradise called Ar-Raiyan." },
        { q: "Who enters by that gate?", a: "Those who fasted", wrong: ["Everyone", "Only kings", "Traders"], why: "Those who observe fasts will enter through it." },
        { q: "The gate closes once they have entered.", tf: true, why: "After their entry the gate will be closed." }
      ]
    },
    {
      slug: "two-things-to-guard",
      title: "Guard two things",
      line: "Sahl narrated: guard tongue and chastity, and win Paradise.",
      facts: ["The Prophet ﷺ named two things to guard.", "The tongue, from bad words.", "And chastity, from what Allah forbade."],
      source: hadith("bukhari", "6474", "Sahl ibn Sa'd", "Sahih", "The Prophet ﷺ said: whoever guarantees me what is between his jaws and what is between his legs, I guarantee him Paradise.", "I guarantee Paradise for him"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ promise for guarding both?", a: "Paradise", wrong: ["A long life", "Wealth", "Victory"], why: "I guarantee Paradise for him." },
        { q: "Which body part speaks words?", a: "The tongue", wrong: ["The feet", "The ears", "The hair"], why: "What is between his two jaw-bones, his tongue." },
        { q: "Guarding the tongue is part of faith.", tf: true, why: "The tongue is one of the two things to guard." }
      ]
    },
    {
      slug: "caring-for-orphans",
      title: "Like two fingers",
      line: "Sahl narrated: an orphan's carer is near him ﷺ in Paradise.",
      facts: ["He held up two fingers side by side.", "The one who looks after an orphan will be that close.", "Caring for orphans is a great deed."],
      source: hadith("bukhari", "5304", "Sahl bin Sa'd", "Sahih", "The Prophet ﷺ said: I and the one who looks after an orphan will be like this in Paradise, showing his index and middle fingers.", "I and the one who looks after an orphan will be like this in Paradise"),
      difficulty: 2,
      questions: [
        { q: "Whom should we look after?", a: "Orphans", wrong: ["Only the rich", "Only ourselves", "Nobody"], why: "The one who looks after an orphan." },
        { q: "What did he show with his hand?", a: "Two fingers together", wrong: ["A fist", "An open palm", "One finger"], why: "Showing his middle and index fingers." },
        { q: "Caring for orphans brings one near him in Paradise.", tf: true, why: "Will be like this in Paradise." }
      ]
    }
  ]
};

const ABU_QATADAH: DeepUnit = {
  key: "abu-qatadah",
  topicId: "sahabah",
  branchId: "sahabi-abu-qatadah",
  branch: { title: "Abu Qatadah al-Ansari", description: "The Prophet's ﷺ horseman, who kept him steady on a night journey." },
  name: "Abu Qatadah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "night-ride",
      title: "Holding him steady",
      line: "Abu Qatadah held the sleepy Prophet ﷺ steady on his camel.",
      facts: ["On a night journey, the Prophet ﷺ dozed on his camel.", "Three times Abu Qatadah held him up without waking him.", "He prayed: may Allah protect you as you protected His Prophet."],
      source: hadith("muslim", "681", "Abu Qatadah", "Sahih", "On a night journey the Prophet ﷺ dozed and leaned on his camel. Three times I supported him without waking him. He asked: who is this? I said: Abu Qatadah. He said: may Allah protect you, as you have protected His Messenger.", "May Allah protect you, as you have protected His Apostle"),
      difficulty: 3,
      questions: [
        { q: "What happened to the Prophet ﷺ on the ride?", a: "He dozed off", wrong: ["He fell ill", "He got lost", "He sang"], why: "He began to doze and leaned to one side." },
        { q: "How many times did Abu Qatadah hold him up?", a: "Three", wrong: ["Once", "Ten", "Never"], why: "He leaned three times and was supported." },
        { q: "What du'a did Abu Qatadah receive?", a: "May Allah protect you", wrong: ["May you be rich", "May you be king", "May you be famous"], why: "May Allah protect you, as you have protected His Apostle." }
      ]
    },
    {
      slug: "the-wild-donkey",
      title: "A meal from Allah",
      line: "Abu Qatadah hunted a wild donkey, and it fed the pilgrims.",
      facts: ["His companions were in ihram, but he was not.", "He hunted a wild donkey alone.", "The Prophet ﷺ said: a meal Allah has fed you."],
      source: hadith("bukhari", "2914", "Abu Qatadah", "Sahih", "On the road to Makkah my companions were in ihram and I was not. I saw a wild donkey; they would not hand me my whip or spear, so I took it and hunted it. Some ate and some refused. The Prophet ﷺ said: that was a meal Allah fed you.", "That was a meal Allah fed you with"),
      difficulty: 4,
      questions: [
        { q: "Why did the others not help him hunt?", a: "They were in ihram", wrong: ["They were asleep", "They were afraid", "They were full"], why: "They were in a state of Ihram, while he was not." },
        { q: "What did he hunt?", a: "A wild donkey", wrong: ["A lion", "A deer", "A bird"], why: "He saw an onager and killed it." },
        { q: "What did the Prophet ﷺ call it?", a: "A meal Allah fed you", wrong: ["A sin", "A waste", "A mistake"], why: "That was a meal Allah fed you with." }
      ]
    },
    {
      slug: "day-of-arafah",
      title: "The fast of Arafah",
      line: "Abu Qatadah narrated the great reward for fasting on Arafah.",
      facts: ["The day of Arafah is the 9th of Dhul-Hijjah.", "Fasting it wipes out sins of two years.", "Fasting Ashura wipes out a year."],
      source: hadith("muslim", "1162b", "Abu Qatadah", "Sahih", "The Prophet ﷺ was asked about fasting the day of Arafah and said it expiates the sins of the year before and the year after; and Ashura expiates the year before.", "It expiates the sins of the preceding year and the coming year"),
      difficulty: 3,
      questions: [
        { q: "Fasting Arafah covers sins of how many years?", a: "Two", wrong: ["One", "Ten", "Five"], why: "The preceding year and the coming year." },
        { q: "When is the day of Arafah?", a: "9th of Dhul-Hijjah", wrong: ["1st of Ramadan", "10th of Muharram", "27th of Rajab"], why: "The day of Arafa, 9th of Dhu'l-Hijja." },
        { q: "Fasting Ashura wipes out one year of sins.", tf: true, why: "It expiates the sins of the preceding year." }
      ]
    },
    {
      slug: "good-and-bad-dreams",
      title: "Good dreams and bad dreams",
      line: "Abu Qatadah taught what to do after a bad dream.",
      facts: ["A good dream is from Allah.", "A bad dream is from Shaytan.", "Spit lightly to the left and seek Allah's refuge."],
      source: hadith("bukhari", "3292", "Abu Qatadah", "Sahih", "A good dream is from Allah and a bad dream is from Shaytan; if one of you has a bad dream that frightens him, let him spit to his left and seek refuge with Allah from its evil, and it will not harm him.", "A good dream is from Allah"),
      difficulty: 2,
      questions: [
        { q: "Where does a good dream come from?", a: "From Allah", wrong: ["From Shaytan", "From food", "From nowhere"], why: "A good dream is from Allah." },
        { q: "What should you do after a bad dream?", a: "Seek Allah's refuge", wrong: ["Tell everyone", "Stay up all night", "Be scared"], why: "Seek refuge with Allah from its evil." },
        { q: "A bad dream will not harm you if you seek refuge.", tf: true, why: "Then it will not harm him." }
      ]
    },
    {
      slug: "umamah-in-prayer",
      title: "A child in his arms",
      line: "Abu Qatadah saw the Prophet ﷺ pray carrying his granddaughter.",
      facts: ["Umamah was the daughter of Zaynab.", "He carried her while standing in prayer.", "When he went down to prostrate, he set her down."],
      source: hadith("bukhari", "516", "Abu Qatadah", "Sahih", "The Prophet ﷺ prayed carrying Umamah, daughter of Zaynab. When he prostrated he put her down, and when he stood he carried her.", "When he prostrated, he put her down"),
      difficulty: 3,
      questions: [
        { q: "Whom did the Prophet ﷺ carry in prayer?", a: "Umamah, his granddaughter", wrong: ["A lamb", "A sword", "A book"], why: "He was carrying Umama the daughter of Zainab." },
        { q: "What did he do when prostrating?", a: "Put her down", wrong: ["Kept holding her", "Stopped praying", "Called someone"], why: "When he prostrated, he put her down." },
        { q: "The Prophet ﷺ was gentle with children.", tf: true, why: "He carried his granddaughter even in prayer." }
      ]
    },
    {
      slug: "greet-the-masjid",
      title: "Two rak'ahs first",
      line: "He narrated: pray two rak'ahs before sitting in a masjid.",
      facts: ["When you enter a masjid, do not sit straight away.", "First pray two rak'ahs.", "This prayer honors the house of Allah."],
      source: hadith("bukhari", "1167", "Abu Qatadah", "Sahih", "The Prophet ﷺ said: if one of you enters a masjid, let him not sit until he has prayed two rak'ahs.", "If anyone of you enters a Mosque, he should not sit until he has offered"),
      difficulty: 2,
      questions: [
        { q: "What do we do before sitting in a masjid?", a: "Pray two rak'ahs", wrong: ["Read the Quran", "Make wudu again", "Sit facing the qiblah"], why: "He should not sit until he has offered two rak'ahs." },
        { q: "How many rak'ahs are prayed?", a: "Two", wrong: ["Four", "One", "Ten"], why: "A two-rak'ah prayer." },
        { q: "You should sit first, then pray later.", tf: false, why: "He should not sit until he has prayed." }
      ]
    }
  ]
};

const NUMAN: DeepUnit = {
  key: "numan",
  topicId: "sahabah",
  branchId: "sahabi-an-numan-ibn-bashir",
  branch: { title: "An-Nu'man ibn Bashir", description: "The first Ansari baby born after the Hijrah, who passed on wise parables." },
  name: "An-Nu'man ibn Bashir",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "a-fair-gift",
      title: "Fair to every child",
      line: "Nu'man's father learned to be fair with gifts to his children.",
      facts: ["His father gave him a gift.", "His mother asked for the Prophet ﷺ as witness.", "He said: fear Allah and be just to your children."],
      source: hadith("bukhari", "2587", "An-Nu'man ibn Bashir", "Sahih", "My father gave me a gift, and my mother wanted the Prophet ﷺ as witness. He asked: have you given the same to all your sons? He said no. He said: fear Allah and be just to your children. So my father took back the gift.", "be just to your children"),
      difficulty: 2,
      questions: [
        { q: "What did the Prophet ﷺ ask Nu'man's father?", a: "Did all your sons get the same?", wrong: ["How much was it?", "Where is your house?", "Who is your king?"], why: "Have you given the like of it to everyone of your sons?" },
        { q: "What did he tell parents to be?", a: "Just to their children", wrong: ["Strict only", "Rich", "Silent"], why: "Be afraid of Allah, and be just to your children." },
        { q: "Nu'man's father took the gift back.", tf: true, why: "My father then returned and took back his gift." }
      ]
    },
    {
      slug: "clear-and-doubtful",
      title: "Clear and doubtful",
      line: "Nu'man narrated: halal and haram are clear; avoid the doubtful.",
      facts: ["Some things are clearly halal, some clearly haram.", "In between are doubtful things.", "Whoever avoids them keeps his religion and honor safe."],
      source: hadith("bukhari", "52", "An-Nu'man bin Bashir", "Sahih", "The halal is clear and the haram is clear, and between them are doubtful things many do not know. Whoever avoids them protects his religion and honor. In the body is a piece of flesh: if it is good the whole body is good. It is the heart.", "Both legal and illegal things are evident"),
      difficulty: 3,
      questions: [
        { q: "What lies between halal and haram?", a: "Doubtful things", wrong: ["Nothing", "Only halal", "Only gold"], why: "In between them there are doubtful things." },
        { q: "What does avoiding doubtful things protect?", a: "Religion and honor", wrong: ["Wealth only", "Health", "Friendships"], why: "He saves his religion and his honor." },
        { q: "Which body part decides if the body is good?", a: "The heart", wrong: ["The hand", "The foot", "The eye"], why: "There is a piece of flesh in the body: the heart." }
      ]
    },
    {
      slug: "one-body",
      title: "Like one body",
      line: "Nu'man narrated: believers are like one body in mercy.",
      facts: ["Believers love and care for each other.", "When one part hurts, the whole body feels it.", "So a Muslim feels his brother's pain."],
      source: hadith("bukhari", "6011", "An-Nu'man ibn Bashir", "Sahih", "You see the believers in their mercy, love and kindness to each other like one body: if one part is ill, the whole body shares the sleeplessness and fever.", "resembling one body"),
      difficulty: 2,
      questions: [
        { q: "Believers are like what?", a: "One body", wrong: ["Separate stones", "Strangers", "Rival teams"], why: "Resembling one body." },
        { q: "What happens when one part hurts?", a: "The whole body feels it", wrong: ["Nothing", "Only that part feels it", "The body gets stronger"], why: "The whole body shares the sleeplessness and fever." },
        { q: "Muslims should care when others suffer.", tf: true, why: "They are like one body." }
      ]
    },
    {
      slug: "the-ship",
      title: "Holes in the ship",
      line: "Nu'man narrated the parable of people sharing one ship.",
      facts: ["Some sat on the top deck, some below.", "Those below wanted to drill a hole for water.", "If stopped, all are saved; if not, all drown."],
      source: hadith("bukhari", "2493", "An-Nu'man ibn Bashir", "Sahih", "Those who keep Allah's limits and those who break them are like people sharing a ship by lot, some above and some below. Those below said: let us make a hole in our part for water. If the others let them, all would drown; if they stopped them, all would be saved.", "all the people of the ship would be destroyed"),
      difficulty: 3,
      questions: [
        { q: "What did the people below want to do?", a: "Make a hole for water", wrong: ["Swim to the shore", "Leave the ship", "Fish from below"], why: "Let us make a hole in our share of the ship." },
        { q: "What if nobody stopped them?", a: "Everyone would drown", wrong: ["Only they would drown", "Nothing", "The ship would fly"], why: "All the people of the ship would be destroyed." },
        { q: "Stopping wrong protects the whole community.", tf: true, why: "If they prevented them, both parties would be safe." }
      ]
    },
    {
      slug: "straight-rows",
      title: "Straighten the rows",
      line: "Nu'man narrated: straighten your rows in prayer.",
      facts: ["Rows in prayer should be straight.", "Crooked rows can bring division.", "Straight rows unite the hearts."],
      source: hadith("muslim", "436a", "An-Nu'man ibn Bashir", "Sahih", "I heard the Prophet ﷺ say: straighten your rows, or Allah will put division between you.", "Straighten your rows"),
      difficulty: 2,
      questions: [
        { q: "How should prayer rows be?", a: "Straight", wrong: ["Crooked", "Far apart", "In circles"], why: "Straighten your rows." },
        { q: "What may crooked rows bring?", a: "Division between people", wrong: ["More reward", "Rain", "Wealth"], why: "Or Allah would create dissension amongst you." },
        { q: "Standing straight in rows is a small, unimportant thing.", tf: false, why: "Crooked rows can bring division." }
      ]
    },
    {
      slug: "jumuah-surahs",
      title: "Surahs for Friday and Eid",
      line: "Nu'man told which surahs the Prophet ﷺ read on Friday and Eid.",
      facts: ["He recited Al-A'la in the first rak'ah.", "He recited Al-Ghashiyah in the second.", "He did this on Jumu'ah and both Eids."],
      quote: quranQuote(87, 1),
      source: hadith("muslim", "878a", "An-Nu'man ibn Bashir", "Sahih", "The Prophet ﷺ used to recite on the two Eids and on Friday: Glorify the name of your Lord, the Most High, and: Has there come to you the news of the Overwhelming.", "used to recite on two"),
      difficulty: 3,
      questions: [
        { q: "Which surah did he recite first?", a: "Al-A'la", wrong: ["Al-Baqarah", "Yasin", "Al-Kahf"], why: "Glorify the name of your Lord, the Most High, 87:1." },
        { q: "Which surah came second?", a: "Al-Ghashiyah", wrong: ["Al-Fatihah", "An-Nas", "Al-Ikhlas"], why: "Has there come to you the news of the overwhelming event." },
        { q: "When did he recite these two?", a: "Jumu'ah and the two Eids", wrong: ["Only at Fajr", "Only in Ramadan", "Only at funerals"], why: "On two Ids and in Friday prayer." }
      ]
    }
  ]
};

const JARIR: DeepUnit = {
  key: "jarir",
  topicId: "sahabah",
  branchId: "sahabi-jarir-ibn-abdullah",
  branch: { title: "Jarir ibn Abdullah al-Bajali", description: "The chief of Bajilah, met with a smile and sent to tear down an idol house." },
  name: "Jarir ibn Abdullah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "always-a-smile",
      title: "Always a smile",
      line: "The Prophet ﷺ always met Jarir with a smile.",
      facts: ["Since Jarir became Muslim, he was always welcomed in.", "The Prophet ﷺ smiled every time he saw him.", "A smile to your brother is a good deed."],
      source: hadith("bukhari", "3035", "Jarir ibn Abdullah", "Sahih", "Since I became Muslim the Prophet ﷺ never kept me away, and whenever he saw me he smiled. I told him I could not sit firm on a horse, so he struck my chest and said: O Allah, make him firm and make him a guide, rightly guided.", "he would receive me with a smile"),
      difficulty: 2,
      questions: [
        { q: "How did the Prophet ﷺ greet Jarir?", a: "With a smile", wrong: ["With a frown", "In silence", "With a shout"], why: "Whenever he saw me he would receive me with a smile." },
        { q: "What was Jarir's problem with horses?", a: "He could not sit firm", wrong: ["He had none", "He feared them", "He sold them"], why: "I could not sit firm on horses." },
        { q: "The Prophet ﷺ made du'a to make Jarir firm.", tf: true, why: "O Allah! Make him firm." }
      ]
    },
    {
      slug: "sincere-to-all",
      title: "Sincere to every Muslim",
      line: "Jarir pledged to pray, pay zakat and be sincere to every Muslim.",
      facts: ["Jarir gave his pledge to the Prophet ﷺ.", "He promised prayer and zakat.", "He also promised good will to every Muslim."],
      source: hadith("bukhari", "57", "Jarir ibn Abdullah", "Sahih", "I pledged to the Prophet ﷺ to pray perfectly, pay zakat, and be sincere and true to every Muslim.", "be sincere and true to every Muslim"),
      difficulty: 2,
      questions: [
        { q: "To whom did Jarir pledge sincerity?", a: "Every Muslim", wrong: ["Only his tribe", "Only kings", "Only himself"], why: "Be sincere and true to every Muslim." },
        { q: "Which worship was in his pledge?", a: "Prayer and zakat", wrong: ["Only Hajj", "Only fasting", "None"], why: "Offer prayers perfectly and pay the Zakat." },
        { q: "Wishing good for others is part of Islam.", tf: true, why: "He pledged sincerity to every Muslim." }
      ]
    },
    {
      slug: "the-full-moon",
      title: "Like the full moon",
      line: "Jarir heard: believers will see their Lord like the full moon.",
      facts: ["They sat with the Prophet ﷺ on a full moon night.", "He said believers will see their Lord clearly.", "So do not miss Fajr and Asr."],
      source: hadith("bukhari", "554", "Jarir ibn Abdullah", "Sahih", "The Prophet ﷺ looked at the full moon and said: you will see your Lord as you see this moon, with no trouble. So if you can, do not miss the prayer before sunrise and the prayer before sunset.", "Certainly you will see your Lord as you see this moon"),
      difficulty: 3,
      questions: [
        { q: "What were they looking at?", a: "The full moon", wrong: ["The sun", "A star", "The sea"], why: "He looked at the moon, the full moon." },
        { q: "Which two prayers did he urge them to keep?", a: "Fajr and Asr", wrong: ["Dhuhr and Isha", "Eid and Jumu'ah", "Witr and Duha"], why: "Before the sunrise and before sunset." },
        { q: "Believers will see their Lord in the Hereafter.", tf: true, why: "You will see your Lord as you see this moon." }
      ]
    },
    {
      slug: "dhul-khalasah",
      title: "The false Kaaba of Yemen",
      line: "Jarir was sent to tear down an idol house in Yemen.",
      facts: ["Dhul-Khalasah was an idol house of the Khath'am tribe.", "Jarir rode out with 150 horsemen of Ahmas.", "He took it down and sent the good news."],
      source: hadith("bukhari", "3020", "Jarir ibn Abdullah", "Sahih", "The Prophet ﷺ said: will you relieve me of Dhul-Khalasah, an idol house of Khath'am called the Yemeni Kaaba? I set out with 150 horsemen of Ahmas, pulled it down and burnt it, and sent word to the Prophet ﷺ.", "Will you relieve me from Dhul-Khalasa"),
      difficulty: 4,
      questions: [
        { q: "What was Dhul-Khalasah?", a: "An idol house", wrong: ["A masjid", "A market", "A well"], why: "A house of an idol belonging to the tribe of Khath'am." },
        { q: "How many horsemen went with Jarir?", a: "150", wrong: ["10", "1,000", "3"], why: "One hundred and fifty cavalry men from Ahmas." },
        { q: "Jarir brought down the idol house.", tf: true, why: "He dismantled and burnt it." }
      ]
    },
    {
      slug: "be-merciful",
      title: "Mercy for mercy",
      line: "Jarir narrated: Allah is not merciful to the merciless.",
      facts: ["Mercy to people brings Allah's mercy.", "Whoever has no mercy for people loses it.", "Be kind to everyone around you."],
      source: hadith("bukhari", "7376", "Jarir ibn Abdullah", "Sahih", "The Prophet ﷺ said: Allah will not be merciful to those who are not merciful to people.", "Allah will not be merciful to those who are not merciful to mankind"),
      difficulty: 2,
      questions: [
        { q: "Who does not receive Allah's mercy?", a: "Those with no mercy for people", wrong: ["The poor", "Travelers", "Children"], why: "Those who are not merciful to mankind." },
        { q: "What brings Allah's mercy?", a: "Being merciful to people", wrong: ["Being harsh", "Being proud", "Being lazy"], why: "Allah is merciful to the merciful." },
        { q: "Mercy is only for family, not strangers.", tf: false, why: "Merciful to mankind." }
      ]
    },
    {
      slug: "gentleness",
      title: "Gentleness is good",
      line: "Jarir narrated: whoever loses gentleness loses all good.",
      facts: ["Gentleness makes things beautiful.", "Harshness spoils them.", "Without gentleness, much good is lost."],
      source: hadith("muslim", "2592a", "Jarir ibn Abdullah", "Sahih", "The Prophet ﷺ said: whoever is deprived of gentleness is deprived of good.", "deprived of good"),
      difficulty: 3,
      questions: [
        { q: "Whoever lacks gentleness loses what?", a: "Good", wrong: ["Wealth", "Friends only", "Respect"], why: "He who is deprived of tenderly feelings is deprived of good." },
        { q: "Which is better in dealing with people?", a: "Gentleness", wrong: ["Harshness", "Shouting", "Ignoring"], why: "Gentleness brings good." },
        { q: "Being harsh brings more good than being gentle.", tf: false, why: "Without gentleness good is lost." }
      ]
    }
  ]
};

const THAWBAN: DeepUnit = {
  key: "thawban",
  topicId: "sahabah",
  branchId: "sahabi-thawban",
  branch: { title: "Thawban", description: "The freed servant of the Prophet ﷺ who stayed close to him and passed on his words." },
  name: "Thawban",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "many-sajdahs",
      title: "Prostrate often",
      line: "Thawban taught: prostrate often, each sajdah raises you a level.",
      facts: ["A man asked him three times for the most loved deed.", "Thawban said he had asked the Prophet ﷺ the same.", "Each sajdah raises a level and removes a sin."],
      source: hadith("muslim", "488", "Thawban", "Sahih", "Ma'dan asked Thawban, freed servant of the Prophet ﷺ, about a deed that takes one to Paradise. On the third ask he said: I asked the Prophet ﷺ and he said: prostrate often to Allah, for every prostration raises you a degree and removes a sin.", "Make frequent prostrations before Allah"),
      difficulty: 3,
      questions: [
        { q: "What deed did Thawban recommend?", a: "Prostrating often", wrong: ["Traveling far", "Buying land", "Sleeping early"], why: "Make frequent prostrations before Allah." },
        { q: "What does each sajdah do?", a: "Raises a level, removes a sin", wrong: ["Nothing", "Makes you rich", "Makes you tired"], why: "Raising you a degree and removing a sin." },
        { q: "Thawban was a freed servant of the Prophet ﷺ.", tf: true, why: "Thauban, the freed slave of Allah's Messenger." }
      ]
    },
    {
      slug: "after-the-prayer",
      title: "Words after salah",
      line: "Thawban told what the Prophet ﷺ said after each prayer.",
      facts: ["He asked Allah's forgiveness three times.", "Then he said: O Allah, You are As-Salam.", "And peace comes from You, Owner of Majesty."],
      source: hadith("muslim", "591", "Thawban", "Sahih", "When the Prophet ﷺ finished his prayer he asked forgiveness three times and said: O Allah, You are Peace and from You is peace; blessed are You, Owner of Majesty and Honor.", "He begged forgiveness three times"),
      difficulty: 2,
      questions: [
        { q: "How many times did he ask forgiveness?", a: "Three", wrong: ["One", "Seven", "Ten"], why: "He begged forgiveness three times." },
        { q: "Which name of Allah did he say next?", a: "As-Salam", wrong: ["Al-Malik", "Al-Ghani", "Al-Qawi"], why: "O Allah! Thou art Peace." },
        { q: "He said Astaghfirullah after finishing prayer.", tf: true, why: "I beg forgiveness from Allah." }
      ]
    },
    {
      slug: "best-dinar",
      title: "The best coin",
      line: "Thawban narrated: the best coin is the one spent on family.",
      facts: ["A coin spent on your family is the best.", "Then one spent on a mount in Allah's way.", "Then one spent on companions in Allah's way."],
      source: hadith("muslim", "994", "Thawban", "Sahih", "The best dinar is one a man spends on his family, then one he spends on his mount in Allah's way, then one he spends on his companions in Allah's way.", "The most excellent dinar is one that a person spends on his family"),
      difficulty: 3,
      questions: [
        { q: "Which coin is the best?", a: "One spent on your family", wrong: ["One kept hidden", "One spent on games", "One thrown away"], why: "The most excellent dinar is one spent on his family." },
        { q: "Spending on family earns reward.", tf: true, why: "It is the most excellent dinar." },
        { q: "What comes after family in the list?", a: "A mount in Allah's way", wrong: ["New clothes", "A palace", "Perfume"], why: "The dinar which he spends on his animal in Allah's path." }
      ]
    },
    {
      slug: "garden-of-fruit",
      title: "In Paradise's orchard",
      line: "Thawban narrated: visiting the sick is picking Paradise fruit.",
      facts: ["Visiting a sick Muslim is a great deed.", "While visiting, you are in Paradise's orchard.", "Khurfat al-Jannah means its fruit garden."],
      source: hadith("muslim", "2568d", "Thawban", "Sahih", "The Prophet ﷺ said: whoever visits the sick remains in the khurfah of Paradise. He was asked: what is the khurfah? He said: its harvest of fruit.", "It is a place abounding in fruits"),
      difficulty: 2,
      questions: [
        { q: "Visiting the sick is like being where?", a: "In Paradise's fruit garden", wrong: ["In a market", "At sea", "In a desert"], why: "He remains in the fruit garden of Paradise." },
        { q: "What is Khurfat al-Jannah?", a: "Paradise's fruit garden", wrong: ["A river", "A gate", "A tent"], why: "It is a place abounding in fruits." },
        { q: "Visiting the sick brings great reward.", tf: true, why: "Until he returns, he is in Paradise's garden." }
      ]
    },
    {
      slug: "like-foam",
      title: "Foam on the flood",
      line: "Thawban warned: many but weak, like foam on a flood.",
      facts: ["Nations will call each other against Muslims like diners to a dish.", "Muslims will be many, but like foam on a flood.", "The cause: love of this world and dislike of death."],
      source: hadith("abudawud", "4297", "Thawban", "Sahih (Al-Albani)", "Nations will call each other against you as diners call each other to a dish. Will we be few? No, you will be many, but like the foam of a flood, and Allah will put wahn in your hearts. What is wahn? Love of the world and dislike of death.", "Love of the world and dislike of death"),
      difficulty: 4,
      questions: [
        { q: "Will Muslims be few at that time?", a: "No, they will be many", wrong: ["Yes, very few", "None will remain", "Only ten"], why: "No, you will be numerous at that time." },
        { q: "What is wahn?", a: "Love of the world and dislike of death", wrong: ["Love of prayer", "Fear of Allah", "Hard work"], why: "Love of the world and dislike of death." },
        { q: "Being many is enough without strong faith.", tf: false, why: "They will be many but like foam." }
      ]
    },
    {
      slug: "deeds-like-dust",
      title: "Deeds turned to dust",
      line: "Thawban narrated: sins done alone can turn good deeds to dust.",
      facts: ["Their good deeds were like the mountains of Tihamah.", "Allah will make them like scattered dust.", "When alone, they break the sacred limits of Allah."],
      source: hadith("ibnmajah", "4245", "Thawban", "Hasan (Darussalam)", "Thawban said: the Prophet ﷺ said: I know people of my nation who will come on the Day of Resurrection with good deeds like the mountains of Tihamah, but Allah will make them like scattered dust. Thawban said: O Messenger of Allah ﷺ, describe them to us, so that we do not become like them without knowing. He ﷺ said: they are your brothers and of your own people, and they worship at night as you do, but when they are alone they break the sacred limits of Allah.", "but they will be people who, when they are alone, transgress the sacred limits of Allah"),
      difficulty: 3,
      questions: [
        { q: "What will Allah make their good deeds like?", a: "Scattered dust", wrong: ["Shining stars", "Flowing rivers", "Shady trees"], why: "Deeds like the mountains of Tihamah will be made like scattered dust, he ﷺ said." },
        { q: "What do these people do when they are alone?", a: "Break Allah's sacred limits", wrong: ["Count their coins", "Cook their food", "Sweep their homes"], why: "They worship at night as you do, but alone they transgress His limits, he ﷺ said." },
        { q: "Sins done when no one sees still matter to Allah.", tf: true, why: "Those who break His limits when alone will find their deeds made like dust, he ﷺ said." }
      ]
    }
  ]
};

const UQBAH: DeepUnit = {
  key: "uqbah",
  topicId: "sahabah",
  branchId: "sahabi-uqbah-ibn-amir",
  branch: { title: "Uqbah ibn Amir al-Juhani", description: "A shepherd of the Suffah who loved the Quran and taught the two surahs of refuge." },
  name: "Uqbah ibn Amir",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "the-two-refuges",
      title: "Verses like no others",
      line: "Uqbah heard about two surahs of refuge sent down in one night.",
      facts: ["The Prophet ﷺ told Uqbah about wonderful new verses.", "They were Al-Falaq and An-Nas.", "Nothing like them had been seen before."],
      quote: quranQuote(113, 1),
      source: hadith("muslim", "814a", "Uqbah ibn Amir", "Sahih", "The Prophet ﷺ said: What wonderful verses have been sent down today, the like of which has never been seen! They are: Say, I seek refuge with the Lord of the dawn, and Say, I seek refuge with the Lord of mankind.", "What wonderful verses have been sent down today"),
      difficulty: 2,
      questions: [
        { q: "Which two surahs did the Prophet ﷺ praise to Uqbah?", a: "Al-Falaq and An-Nas", wrong: ["Al-Baqarah and Al-Imran", "Yasin and Al-Mulk", "Al-Kahf and Maryam"], why: "Say: I seek refuge with the Lord of the dawn, and with the Lord of mankind." },
        { q: "Verses like these had been seen many times before.", tf: false, why: "The like of which has never been seen." },
        { q: "What do both surahs begin with?", a: "Say: I seek refuge", wrong: ["Praise be to Allah", "O you who believe", "By the time"], why: "Say: I seek refuge with the Lord." }
      ]
    },
    {
      slug: "better-than-camels",
      title: "Better than camels",
      line: "Uqbah learned two verses are worth more than two big camels.",
      facts: ["Uqbah was one of the people of the Suffah.", "Everyone wanted two fine she-camels.", "Learning two verses in the masjid is better."],
      source: hadith("muslim", "803", "Uqbah ibn Amir", "Sahih", "We were in the Suffah when the Prophet ﷺ asked who would like to bring home two big she-camels each morning. We all said yes. He said: going to the masjid to learn or recite two verses of Allah's Book is better than two she-camels, three verses better than three, and so on.", "That is better for him than two she-camels"),
      difficulty: 2,
      questions: [
        { q: "What is better than two big she-camels?", a: "Learning two verses", wrong: ["Two horses", "A new house", "A bag of gold"], why: "Two verses from the Book of Allah are better than two she-camels." },
        { q: "Where was Uqbah when he heard this?", a: "In the Suffah", wrong: ["In Yemen", "At sea", "In a market"], why: "When we were in Suffa." },
        { q: "Three verses are better than three she-camels.", tf: true, why: "Three verses are better than three she-camels." }
      ]
    },
    {
      slug: "fear-of-the-world",
      title: "Not shirk but the world",
      line: "Uqbah heard the Prophet ﷺ fear a race for this world.",
      facts: ["He prayed for the martyrs of Uhud.", "Then he spoke from the minbar like a farewell.", "He feared competing for this world, not shirk."],
      source: hadith("bukhari", "6426", "Uqbah ibn Amir", "Sahih", "The Prophet ﷺ prayed for the martyrs of Uhud, then went up the minbar and said: I am your predecessor and a witness over you. By Allah, I see my Cistern now. I do not fear that you will worship others after me, but I fear you will compete for this world.", "I am afraid that you will start competing for"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ fear most for his ummah?", a: "Racing for this world", wrong: ["Worshipping idols", "Too much prayer", "Learning too much"], why: "I am afraid that you will start competing for this world." },
        { q: "Whom did he pray for before this speech?", a: "The martyrs of Uhud", wrong: ["The people of Badr", "A king", "The Jinn"], why: "He offered the funeral prayer for the martyrs of Uhud." },
        { q: "What did he say he was looking at?", a: "His Cistern", wrong: ["The sea", "Makkah", "A mountain"], why: "By Allah, I am now looking at my Tank-lake." }
      ]
    },
    {
      slug: "the-last-goat",
      title: "The last young goat",
      line: "Uqbah shared out sheep for Eid and got the last one himself.",
      facts: ["The Prophet ﷺ gave Uqbah sheep to share for sacrifice.", "One young goat was left over.", "He told Uqbah: sacrifice it yourself."],
      source: hadith("bukhari", "2500", "Uqbah ibn Amir", "Sahih", "The Prophet ﷺ gave him sheep to share among his companions for sacrifice, and one young goat was left. He told the Prophet ﷺ, who said: sacrifice it on your behalf.", "Sacrifice it on your behalf"),
      difficulty: 1,
      questions: [
        { q: "What job did Uqbah get?", a: "Sharing out sheep", wrong: ["Guarding a gate", "Writing letters", "Building a wall"], why: "He gave him some sheep to distribute among his companions." },
        { q: "What did he do with the last young goat?", a: "Sacrificed it himself", wrong: ["Sold it", "Set it free", "Gave it back"], why: "Sacrifice it on your behalf." },
        { q: "Uqbah was trusted to share things fairly.", tf: true, why: "He was given the sheep to distribute." }
      ]
    },
    {
      slug: "brother-of-a-believer",
      title: "Your brother's deal",
      line: "Uqbah said from the minbar: a believer is a believer's brother.",
      facts: ["A believer is the brother of a believer.", "Do not outbid your brother in a sale.", "Do not propose where he already proposed."],
      source: hadith("muslim", "1414", "Uqbah ibn Amir", "Sahih", "Uqbah said on the minbar that the Prophet ﷺ said: A believer is the brother of a believer, so he must not outbid his brother, nor propose marriage over his brother's proposal until he leaves it.", "A believer is the brother of a believer"),
      difficulty: 2,
      questions: [
        { q: "What is a believer to another believer?", a: "His brother", wrong: ["His rival", "His servant", "A stranger"], why: "A believer is the brother of a believer." },
        { q: "What must you not do in your brother's sale?", a: "Outbid him", wrong: ["Greet him", "Help him", "Pray for him"], why: "It is not lawful for a believer to outbid his brother." },
        { q: "You may propose marriage over your brother's proposal.", tf: false, why: "He should not propose when his brother has proposed until he gives it up." }
      ]
    },
    {
      slug: "the-guest-right",
      title: "The right of a guest",
      line: "Uqbah asked what to do when hosts would not feed travelers.",
      facts: ["The Prophet ﷺ sent Uqbah and others on trips.", "Some people did not host them.", "A guest has a right, and good hosts honor it."],
      source: hadith("bukhari", "6137", "Uqbah ibn Amir", "Sahih", "We said: you send us out and we stay with people who do not host us. He said: if they host you as a guest should be hosted, accept it; if not, take from them the right of the guest that they should give.", "the right of the guest"),
      difficulty: 3,
      questions: [
        { q: "What was Uqbah's problem on trips?", a: "Hosts did not feed them", wrong: ["They got lost", "Their camels ran off", "They had no shoes"], why: "We stay with such people as do not entertain us." },
        { q: "What does a traveler guest have?", a: "A right to hosting", wrong: ["No rights", "A right to gold", "A right to rule"], why: "The right of the guest, which they ought to give." },
        { q: "When hosts are good, what should guests do?", a: "Accept their hosting", wrong: ["Refuse it", "Leave at once", "Complain"], why: "If they entertain you as they should for a guest, accept it." }
      ]
    }
  ]
};

const ABU_UMAMAH: DeepUnit = {
  key: "abu-umamah",
  topicId: "sahabah",
  branchId: "sahabi-abu-umamah",
  branch: { title: "Abu Umamah al-Bahili", description: "A companion who settled in Hims and passed on words about the Quran and good deeds." },
  name: "Abu Umamah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "the-intercessor",
      title: "The Quran will speak up",
      line: "Abu Umamah heard: the Quran will plead for those who read it.",
      facts: ["The Quran will intercede on the Day of Resurrection.", "Al-Baqarah and Al Imran will come like two clouds.", "Reading Al-Baqarah is a blessing."],
      source: hadith("muslim", "804a", "Abu Umamah", "Sahih", "Recite the Quran, for on the Day of Resurrection it will come as an intercessor for its readers. Recite the two bright ones, Al-Baqarah and Al Imran, for they will come like two clouds or two flocks of birds pleading for their readers.", "it will come as an intercessor"),
      difficulty: 2,
      questions: [
        { q: "What will the Quran do for its readers?", a: "Intercede for them", wrong: ["Forget them", "Judge them harshly", "Stay silent"], why: "It will come as an intercessor for those who recite it." },
        { q: "Which are the two bright surahs?", a: "Al-Baqarah and Al Imran", wrong: ["Al-Falaq and An-Nas", "Yasin and Ar-Rahman", "Al-Mulk and Al-Kahf"], why: "Recite the two bright ones, al-Baqara and Surah Al Imran." },
        { q: "How will the two surahs come?", a: "Like two clouds", wrong: ["Like two lions", "Like two rivers", "Like two stars"], why: "They will come as two clouds or two shades." }
      ]
    },
    {
      slug: "the-upper-hand",
      title: "The upper hand",
      line: "Abu Umamah narrated: spend what is extra, start with family.",
      facts: ["Spending your extra wealth is good for you.", "Holding it back is bad for you.", "Begin with those you look after."],
      source: hadith("muslim", "1036", "Abu Umamah", "Sahih", "O son of Adam, spending your surplus is better for you, and holding it back is bad for you. There is no blame for keeping what you need to live. Begin with your dependents, and the upper hand is better than the lower hand.", "the upper hand is better than the lower hand"),
      difficulty: 2,
      questions: [
        { q: "Whom should you begin your charity with?", a: "Your dependents", wrong: ["Strangers only", "The rich", "Nobody"], why: "Begin charity with your dependents." },
        { q: "Which hand is better?", a: "The upper, giving hand", wrong: ["The lower hand", "The left hand", "An empty hand"], why: "The upper hand is better than the lower hand." },
        { q: "Keeping what you need to live is blamed.", tf: false, why: "There is no reproach for you if you withhold what you need for a living." }
      ]
    },
    {
      slug: "prayer-wipes-sin",
      title: "Wudu and prayer cleanse",
      line: "Abu Umamah saw a sorry man forgiven after wudu and prayer.",
      facts: ["A man kept saying he had sinned.", "The Prophet ﷺ was silent, then prayed with him.", "He said Allah had forgiven his sin."],
      source: hadith("muslim", "2765", "Abu Umamah", "Sahih", "A man kept saying he had done a sin. The Prophet ﷺ stayed silent and the prayer began. Afterward he asked: did you make wudu well and pray with us? He said yes. He said: Allah has forgiven you your sin.", "Allah has exempted you"),
      difficulty: 3,
      questions: [
        { q: "What had the man done before the reply?", a: "Made wudu and prayed", wrong: ["Paid money", "Left the city", "Fasted a month"], why: "You performed ablution well, then you observed prayer along with us." },
        { q: "Abu Umamah followed to hear the answer.", tf: true, why: "I too followed so that I should know what answer he would give." },
        { q: "What did the man get in the end?", a: "Forgiveness from Allah", wrong: ["A punishment", "A reward of gold", "A new job"], why: "Allah has exempted you from your sin." }
      ]
    },
    {
      slug: "thanks-after-eating",
      title: "Thanks after a meal",
      line: "Abu Umamah taught the praise the Prophet ﷺ said after meals.",
      facts: ["The Prophet ﷺ praised Allah when he finished eating.", "He thanked Allah for food and drink.", "No one can repay Allah's favor."],
      source: hadith("bukhari", "5459", "Abu Umamah", "Sahih", "When the Prophet ﷺ finished his meal he would say: Praise be to Allah who has satisfied our needs and quenched our thirst. Your favor cannot be repaid or denied.", "Praise be to Allah Who has satisfied our needs"),
      difficulty: 1,
      questions: [
        { q: "When did the Prophet ﷺ say this praise?", a: "After finishing a meal", wrong: ["Before sleep", "At sunrise", "In the market"], why: "Whenever the Prophet ﷺ finished his meals." },
        { q: "What did he thank Allah for?", a: "Food and drink", wrong: ["Victory", "Wealth", "His health"], why: "Satisfied our needs and quenched our thirst." },
        { q: "Allah's favor can be fully paid back.", tf: false, why: "Your favor cannot be compensated." }
      ]
    },
    {
      slug: "leave-the-argument",
      title: "A house in Paradise",
      line: "Abu Umamah narrated: leave arguing, lying, and gain a house.",
      facts: ["Leave arguing even when right: a house in Paradise.", "Leave lying even in jest: a house in its middle.", "Good character: a house at its top."],
      source: hadith("abudawud", "4800", "Abu Umamah", "Hasan (Al-Albani)", "The Prophet ﷺ said: I guarantee a house on the edge of Paradise for one who leaves arguing even if he is right, one in the middle for one who leaves lying even in jest, and one at the top for one with good character."),
      difficulty: 3,
      questions: [
        { q: "What earns a house at Paradise's edge?", a: "Leaving arguing when right", wrong: ["Winning every debate", "Being loud", "Telling jokes"], why: "One who leaves arguing even if he is right." },
        { q: "What earns the house at the top?", a: "Good character", wrong: ["Praying the most", "Giving the most", "Fasting the most"], why: "One at the top for one with good character." },
        { q: "Lying is fine if only joking.", tf: false, why: "One who leaves lying even in jest." }
      ]
    },
    {
      slug: "plain-swords",
      title: "Plain swords, open lands",
      line: "Abu Umamah saw that the first Muslims lived without luxury.",
      facts: ["Early Muslims reached many lands.", "Their swords had no gold or silver.", "The swords had leather, lead and iron."],
      source: hadith("bukhari", "2909", "Abu Umamah", "Sahih", "Some people opened many lands, and their swords were decorated neither with gold nor silver, but with leather, lead and iron.", "decorated neither with gold nor silver"),
      difficulty: 2,
      questions: [
        { q: "How were the early swords decorated?", a: "With leather, lead and iron", wrong: ["With gold", "With silver", "With jewels"], why: "Decorated with leather, lead and iron." },
        { q: "The early Muslims loved showing off wealth.", tf: false, why: "Their swords had neither gold nor silver." },
        { q: "What lesson does Abu Umamah teach?", a: "Simple living is strength", wrong: ["Gold wins battles", "Swords must shine", "Wealth comes first"], why: "They opened lands without gold or silver." }
      ]
    }
  ]
};

const IMRAN: DeepUnit = {
  key: "imran-ibn-husayn",
  topicId: "sahabah",
  branchId: "sahabi-imran-ibn-husayn",
  branch: { title: "Imran ibn Husayn", description: "A patient companion of Khuza'ah who kept praying through long illness." },
  name: "Imran ibn Husayn",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "pray-as-you-can",
      title: "Pray as you can",
      line: "Imran was ill and asked how to pray when standing is hard.",
      facts: ["Imran had a painful illness.", "Pray standing; if you cannot, sit.", "If you cannot sit, pray on your side."],
      source: hadith("bukhari", "1117", "Imran ibn Husayn", "Sahih", "I had piles, so I asked the Prophet ﷺ about prayer. He said: pray standing, and if you cannot, then sitting, and if you cannot, then lying on your side.", "pray while sitting"),
      difficulty: 1,
      questions: [
        { q: "If you cannot stand, how do you pray?", a: "Sitting", wrong: ["You skip it", "Running", "Only in your mind"], why: "If you can't, pray while sitting." },
        { q: "If you cannot sit, how do you pray?", a: "Lying on your side", wrong: ["You skip it", "Standing on one leg", "Next week"], why: "If you cannot do even that, then pray lying on your side." },
        { q: "Islam makes prayer easy for the sick.", tf: true, why: "Each person prays as he is able." }
      ]
    },
    {
      slug: "earth-instead-of-water",
      title: "No water? Tayammum",
      line: "Imran saw a man taught tayammum when there was no water.",
      facts: ["A man sat apart and did not pray.", "He needed ghusl but had no water.", "The Prophet ﷺ told him: use clean earth."],
      source: hadith("bukhari", "348", "Imran ibn Husayn", "Sahih", "The Prophet ﷺ saw a man not praying with the people and asked why. He said: I need a bath and there is no water. He said: do tayammum with clean earth, that is enough for you.", "Perform Tayammum with clean earth"),
      difficulty: 2,
      questions: [
        { q: "Why did the man not pray with them?", a: "He had no water for ghusl", wrong: ["He was asleep", "He was eating", "He was traveling ahead"], why: "I am Junub and there is no water." },
        { q: "What did the Prophet ﷺ tell him to use?", a: "Clean earth", wrong: ["Sea water", "Perfume", "Sand from Makkah only"], why: "Perform Tayammum with clean earth." },
        { q: "Tayammum was enough for him to pray.", tf: true, why: "That will be sufficient for you." }
      ]
    },
    {
      slug: "the-water-skins",
      title: "The blessed water-skins",
      line: "Imran saw forty thirsty men drink from one woman's water-skins.",
      facts: ["On a journey the army ran out of water.", "They found a woman with two water-skins.", "Forty men drank and filled their vessels."],
      source: hadith("bukhari", "3571", "Imran ibn Husayn", "Sahih", "On a journey we became very thirsty and met a woman with two water-skins. The Prophet ﷺ rubbed their mouths, and forty of us drank and filled our vessels. She went back to her people, and they all accepted Islam.", "we drank till we quenched our thirst and we were forty men"),
      difficulty: 3,
      questions: [
        { q: "How many men drank from the water-skins?", a: "Forty", wrong: ["Four", "Ten", "Two hundred"], why: "We drank till we quenched our thirst and we were forty men." },
        { q: "What happened to the woman's people?", a: "They accepted Islam", wrong: ["They moved away", "They went to war", "They forgot her"], why: "She embraced Islam and they all embraced Islam." },
        { q: "The water-skins were nearly bursting full.", tf: true, why: "The waterskin was so full that it was almost about to burst." }
      ]
    },
    {
      slug: "the-best-generation",
      title: "The best generation",
      line: "Imran narrated: the best people are the Prophet's ﷺ generation.",
      facts: ["The best are the Prophet's ﷺ own generation.", "Then those after them, then those after them.", "Later some will break trust and promises."],
      source: hadith("bukhari", "3650", "Imran ibn Husayn", "Sahih", "The best of my ummah are my generation, then those who follow them, then those who follow them. After you will come people who testify without being asked, betray trusts and do not keep their vows.", "The best of my followers are those living in my generation"),
      difficulty: 2,
      questions: [
        { q: "Which generation is the best?", a: "The Prophet's ﷺ own", wrong: ["The last one", "Ours", "None"], why: "The best of my followers are those living in my generation." },
        { q: "What will some later people fail to keep?", a: "Their vows", wrong: ["Their houses", "Their names", "Their camels"], why: "They will vow and never fulfill their vows." },
        { q: "Imran was sure how many generations were named.", tf: false, why: "I do not remember whether he mentioned two or three generations." }
      ]
    },
    {
      slug: "made-easy",
      title: "Made easy for each",
      line: "Imran heard: each person is helped toward deeds for his end.",
      facts: ["A man asked why people should do deeds.", "Each is eased toward the deeds he was made for.", "So keep doing good deeds."],
      source: hadith("bukhari", "6596", "Imran ibn Husayn", "Sahih", "A man asked: can the people of Paradise be known from the people of the Fire? He said yes. He asked: then why do people do deeds? He said: everyone will do the deeds he was created for, or that are made easy for him.", "made easy for him to do"),
      difficulty: 3,
      questions: [
        { q: "What did the man ask about?", a: "Why people do deeds", wrong: ["When to eat", "How to trade", "Where to travel"], why: "Why do people try to do good deeds?" },
        { q: "What is made easy for each person?", a: "The deeds he was made for", wrong: ["Wealth", "A long life", "Every deed he wants"], why: "Everyone will do the deeds for which he has been created." },
        { q: "The answer means we should stop doing deeds.", tf: false, why: "Everyone will do the deeds which will be made easy for him." }
      ]
    },
    {
      slug: "modesty-brings-good",
      title: "Modesty brings good",
      line: "Imran narrated: modesty brings nothing but good.",
      facts: ["Haya means modesty and shyness from wrong.", "Haya brings only good.", "Imran put the Prophet's ﷺ words above books of wisdom."],
      source: hadith("muslim", "37a", "Imran ibn Husayn", "Sahih", "The Prophet ﷺ said: modesty brings nothing but good. A man said the books of wisdom say it brings calm. Imran said: I tell you the words of the Messenger of Allah ﷺ and you talk of your books?", "Modesty brings forth nothing but goodness"),
      difficulty: 2,
      questions: [
        { q: "What does modesty bring?", a: "Nothing but good", wrong: ["Weakness", "Sadness", "Loss"], why: "Modesty brings forth nothing but goodness." },
        { q: "Why was Imran upset with the man?", a: "He compared the hadith to books", wrong: ["He was late", "He was rude to a guest", "He forgot salah"], why: "I am narrating the tradition and you talk of your books." },
        { q: "What is the Arabic word for modesty?", a: "Haya", wrong: ["Sabr", "Shukr", "Zuhd"], why: "Haya means modesty." }
      ]
    }
  ]
};

const IBN_MUGHAFFAL: DeepUnit = {
  key: "ibn-mughaffal",
  topicId: "sahabah",
  branchId: "sahabi-abdullah-ibn-mughaffal",
  branch: { title: "Abdullah ibn Mughaffal al-Muzani", description: "A companion of the Tree pledge who remembered the Prophet's ﷺ recitation at the Conquest." },
  name: "Abdullah ibn Mughaffal",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "surah-al-fath-on-the-camel",
      title: "Al-Fath on the camel",
      line: "Ibn Mughaffal saw the Prophet ﷺ recite Al-Fath entering Makkah.",
      facts: ["The day Makkah was opened, he rode his she-camel.", "He recited Surah Al-Fath in a moving voice.", "Ibn Mughaffal never forgot that sound."],
      quote: quranQuote(48, 1),
      source: hadith("bukhari", "4281", "Abdullah ibn Mughaffal", "Sahih", "I saw the Prophet ﷺ on the day of the Conquest of Makkah on his she-camel, reciting Surah Al-Fath in a beautiful, vibrating voice.", "reciting Surat-al-Fath in a vibrant quivering tone"),
      difficulty: 1,
      questions: [
        { q: "Which surah did the Prophet ﷺ recite at the Conquest?", a: "Al-Fath", wrong: ["Al-Fatihah", "Al-Kahf", "Yasin"], why: "Reciting Surat-al-Fath on the day of the Conquest of Mecca." },
        { q: "What was he riding?", a: "His she-camel", wrong: ["A horse", "A donkey", "A boat"], why: "Over his she-camel." },
        { q: "Al-Fath means the victory or opening.", tf: true, why: "Indeed, We have given you a clear victory, 48:1." }
      ]
    },
    {
      slug: "prayer-between-adhans",
      title: "A prayer between two calls",
      line: "Ibn Mughaffal heard: there is a prayer between adhan and iqamah.",
      facts: ["The Prophet ﷺ said it three times.", "There is a voluntary prayer between the two calls.", "The third time he said: for whoever wishes."],
      source: hadith("bukhari", "624", "Abdullah ibn Mughaffal", "Sahih", "The Prophet ﷺ said three times: there is a prayer between every two calls, and the third time he added: for whoever wishes.", "There is a prayer between the two Adhans"),
      difficulty: 2,
      questions: [
        { q: "When is this extra prayer?", a: "Between adhan and iqamah", wrong: ["After sunset only", "At midnight only", "After Eid only"], why: "There is a prayer between the two Adhans." },
        { q: "How many times did he say it?", a: "Three", wrong: ["Once", "Seven", "Ten"], why: "Allah's Messenger ﷺ said it three times." },
        { q: "This prayer is a must for everyone.", tf: false, why: "For the one who wants to pray." }
      ]
    },
    {
      slug: "the-bag-of-fat",
      title: "Shy at Khaybar",
      line: "Ibn Mughaffal ran for a bag of fat, then felt shy.",
      facts: ["During the siege of Khaybar, a bag of fat was thrown out.", "Ibn Mughaffal rushed to grab it.", "He turned, saw the Prophet ﷺ, and felt shy."],
      source: hadith("bukhari", "4214", "Abdullah ibn Mughaffal", "Sahih", "While we were besieging Khaybar, someone threw out a leather bag of fat and I ran to take it. I turned and saw the Prophet ﷺ behind me, and I felt shy.", "So I felt shy"),
      difficulty: 2,
      questions: [
        { q: "What was thrown from the fort?", a: "A leather bag of fat", wrong: ["A sword", "A letter", "A shield"], why: "A person threw a leather container containing some fat." },
        { q: "Why did he stop?", a: "He felt shy before the Prophet ﷺ", wrong: ["He was hurt", "The bag broke", "It was locked"], why: "I looked behind and the Prophet ﷺ was there, so I felt shy." },
        { q: "Where did this happen?", a: "At Khaybar", wrong: ["At Badr", "In Makkah", "At Tabuk"], why: "While we were besieging Khaibar." }
      ]
    },
    {
      slug: "no-flicking-stones",
      title: "Do not flick stones",
      line: "Ibn Mughaffal taught: flicking stones only breaks eyes, teeth.",
      facts: ["The Prophet ﷺ forbade flicking small stones.", "A flicked stone does not hunt or stop an enemy.", "Harm comes from it, like a hurt eye."],
      source: hadith("bukhari", "6220", "Abdullah ibn Mughaffal", "Sahih", "The Prophet ﷺ forbade flicking stones with the fingers and said: it neither hunts game nor hurts an enemy, but it puts out an eye or breaks a tooth.", "it gouges out an eye or breaks a tooth"),
      difficulty: 1,
      questions: [
        { q: "What kind of throwing did the Prophet ﷺ forbid?", a: "Flicking small stones", wrong: ["Swimming", "Archery", "Riding"], why: "He forbade the throwing of stones with the fingers." },
        { q: "What harm can a flicked stone do?", a: "Hurt an eye or tooth", wrong: ["Nothing at all", "Catch a fish", "Stop an army"], why: "It gouges out an eye or breaks a tooth." },
        { q: "Flicking stones is a good way to hunt.", tf: false, why: "It neither hunts a game nor kills an enemy." }
      ]
    }
  ]
};

const MUGHIRAH: DeepUnit = {
  key: "mughirah",
  topicId: "sahabah",
  branchId: "sahabi-al-mughirah-ibn-shubah",
  branch: { title: "Al-Mughirah ibn Shu'bah", description: "A clever companion who served the Prophet ﷺ on journeys and told how he worshipped." },
  name: "Al-Mughirah ibn Shu'bah",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "wiping-the-khuffs",
      title: "Wiping over leather socks",
      line: "Mughirah poured water as the Prophet ﷺ made wudu on a journey.",
      facts: ["Mughirah carried water for the Prophet ﷺ.", "He helped him make wudu.", "The Prophet ﷺ wiped over his leather socks."],
      source: hadith("bukhari", "388", "Al-Mughirah ibn Shu'bah", "Sahih", "I helped the Prophet ﷺ make wudu, and he wiped his wet hands over his leather socks and prayed.", "he passed his wet hands over his Khuffs and prayed"),
      difficulty: 1,
      questions: [
        { q: "What did the Prophet ﷺ wipe over?", a: "His leather socks", wrong: ["His sandals", "His turban only", "His cloak"], why: "He passed his wet hands over his Khuffs." },
        { q: "How did Mughirah help?", a: "He poured water", wrong: ["He cooked", "He led prayer", "He rode ahead"], why: "I poured water and he performed ablution." },
        { q: "Wiping over khuffs makes wudu easier on journeys.", tf: true, why: "He wiped over his Khuffs and prayed." }
      ]
    },
    {
      slug: "the-eclipse",
      title: "The eclipse and Ibrahim",
      line: "Mughirah heard: eclipses are not for anyone's death or birth.",
      facts: ["The sun eclipsed the day Ibrahim, the Prophet's ﷺ son, died.", "People said it was because of his death.", "He said: pray and call on Allah at an eclipse."],
      source: hadith("bukhari", "1043", "Al-Mughirah ibn Shu'bah", "Sahih", "The sun eclipsed on the day Ibrahim died and people said it was for his death. The Prophet ﷺ said: the sun and moon do not eclipse for anyone's death or birth. When you see it, pray and call on Allah.", "do not eclipse because of the death or life"),
      difficulty: 2,
      questions: [
        { q: "What did people wrongly think?", a: "The eclipse was for Ibrahim", wrong: ["The sun was gone forever", "Rain was coming", "Night had ended"], why: "The people said that the sun had eclipsed because of the death of Ibrahim." },
        { q: "What should we do at an eclipse?", a: "Pray and call on Allah", wrong: ["Stay inside", "Fast that day", "Look at the sky"], why: "When you see the eclipse pray and invoke Allah." },
        { q: "The Prophet ﷺ let a wrong belief spread to honor his son.", tf: false, why: "He said the sun and moon do not eclipse because of anyone's death." }
      ]
    },
    {
      slug: "forbidden-and-disliked",
      title: "What Allah dislikes",
      line: "Mughirah narrated what Allah forbade and what He dislikes.",
      facts: ["Allah forbade harming mothers and burying daughters.", "He forbade withholding rights and begging.", "He dislikes gossip, too many questions and waste."],
      source: hadith("bukhari", "2408", "Al-Mughirah ibn Shu'bah", "Sahih", "Allah has forbidden you to be undutiful to mothers, to bury daughters alive, to withhold others' rights, and to beg. He dislikes idle talk, asking too many questions, and wasting wealth.", "Allah has forbidden for you"),
      difficulty: 3,
      questions: [
        { q: "Who did Allah forbid us to be undutiful to?", a: "Our mothers", wrong: ["Our rivals", "Strangers only", "Kings"], why: "Allah has forbidden for you to be undutiful to your mothers." },
        { q: "Which of these does Allah dislike?", a: "Wasting wealth", wrong: ["Giving charity", "Saying salam", "Smiling"], why: "And to waste the wealth by extravagance." },
        { q: "Idle talk about others is loved by Allah.", tf: false, why: "Allah has hated for you vain, useless talk." }
      ]
    },
    {
      slug: "a-thankful-servant",
      title: "A thankful servant",
      line: "Mughirah saw the Prophet ﷺ pray until his feet swelled.",
      facts: ["The Prophet ﷺ prayed long at night.", "His feet would swell from standing.", "He said: shall I not be a thankful servant?"],
      source: hadith("bukhari", "6471", "Al-Mughirah ibn Shu'bah", "Sahih", "The Prophet ﷺ used to pray so long that his feet swelled. When asked why, he said: shall I not be a thankful servant?", "Shall I not be a thankful slave"),
      difficulty: 2,
      questions: [
        { q: "What happened to his feet?", a: "They swelled", wrong: ["They bled", "They froze", "Nothing"], why: "His feet used to become swollen." },
        { q: "Why did he pray so much?", a: "To be a thankful servant", wrong: ["To be seen", "Out of fear of people", "To win a prize"], why: "Shall I not be a thankful slave to Allah?" },
        { q: "Worship is a way of saying thank you to Allah.", tf: true, why: "Shall I not be a thankful slave?" }
      ]
    },
    {
      slug: "a-group-on-the-truth",
      title: "Always a group on the truth",
      line: "Mughirah heard: some of this ummah will stay on the truth.",
      facts: ["A group of the ummah will always stay on the truth.", "They will remain until the Last Day.", "So the truth will never be lost."],
      source: hadith("bukhari", "3640", "Al-Mughirah ibn Shu'bah", "Sahih", "The Prophet ﷺ said: some of my followers will remain victorious on the truth until the Last Day comes, and they will still be victorious.", "Some of my followers will remain victorious"),
      difficulty: 2,
      questions: [
        { q: "How long will this group remain?", a: "Until the Last Day", wrong: ["One year", "Until Badr", "Ten years"], why: "Till the Last Day comes." },
        { q: "The truth will one day vanish completely.", tf: false, why: "Some of my followers will remain victorious till the Last Day." },
        { q: "What will the group stay on?", a: "The truth", wrong: ["Wealth", "Power only", "A mountain"], why: "They will remain on the right path." }
      ]
    },
    {
      slug: "questions-about-dajjal",
      title: "Asking about Dajjal",
      line: "Mughirah asked more about Dajjal than anyone else.",
      facts: ["Mughirah asked many questions about Dajjal.", "People said Dajjal would bring bread and water.", "He said: Dajjal is too low before Allah for that."],
      source: hadith("bukhari", "7122", "Al-Mughirah ibn Shu'bah", "Sahih", "Nobody asked the Prophet ﷺ as much about Dajjal as I did. He asked: what worries you? I said: people say he will have mountains of bread and rivers of water. He said: he is too lowly before Allah for that.", "Nobody asked the Prophet"),
      difficulty: 3,
      questions: [
        { q: "What did Mughirah ask about most?", a: "Dajjal", wrong: ["Trade", "Poetry", "Horses"], why: "Nobody asked as many questions as I asked regarding Ad-Dajjal." },
        { q: "What did people say Dajjal would carry?", a: "Bread and water", wrong: ["Gold coins", "Swords", "Books"], why: "A mountain of bread and a river of water." },
        { q: "Dajjal is honored by Allah.", tf: false, why: "He is too mean to be allowed such a thing by Allah." }
      ]
    }
  ]
};

const SAMURAH: DeepUnit = {
  key: "samurah",
  topicId: "sahabah",
  branchId: "sahabi-samurah-ibn-jundub",
  branch: { title: "Samurah ibn Jundub", description: "A young companion who told the long dream the Prophet ﷺ described after Fajr." },
  name: "Samurah ibn Jundub",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "who-saw-a-dream",
      title: "Who saw a dream?",
      line: "Samurah said the Prophet ﷺ asked after Fajr who saw a dream.",
      facts: ["After Fajr he would face the people.", "He asked: who among you saw a dream?", "One day he told his own long dream."],
      source: hadith("bukhari", "1386", "Samurah ibn Jundub", "Sahih", "Whenever the Prophet ﷺ finished the morning prayer, he faced us and asked: who among you saw a dream last night? One day he said: I saw that two men came to me and took me by the hands.", "Who amongst you had a dream last night"),
      difficulty: 1,
      questions: [
        { q: "When did the Prophet ﷺ ask about dreams?", a: "After the Fajr prayer", wrong: ["At noon", "Before sleep", "On Eid only"], why: "Whenever the Prophet ﷺ finished the morning prayer." },
        { q: "What did he ask the people?", a: "Who saw a dream last night?", wrong: ["Who ate today?", "Who is tired?", "Who has money?"], why: "Who amongst you had a dream last night?" },
        { q: "He faced the people after the prayer.", tf: true, why: "He would face us and ask." }
      ]
    },
    {
      slug: "the-torn-cheek",
      title: "The punishment of lying",
      line: "Samurah told of the liar in the dream whose lies spread far.",
      facts: ["In the dream a man's cheek was being torn.", "He was a liar whose lies spread everywhere.", "Lies told to many bring a heavy punishment."],
      source: hadith("bukhari", "6096", "Samurah ibn Jundub", "Sahih", "The one whose cheek you saw being torn was a liar who told lies that people spread all over the world. He will be punished like that until the Day of Resurrection.", "was a liar and used to tell lies"),
      difficulty: 2,
      questions: [
        { q: "What sin did the torn-cheek man do?", a: "Telling lies", wrong: ["Stealing food", "Missing Eid", "Being lazy"], why: "He was a liar and used to tell lies." },
        { q: "How far did his lies go?", a: "All over the world", wrong: ["Only his home", "Nowhere", "One street"], why: "The people would report those lies till they spread all over the world." },
        { q: "Spreading lies is a small matter.", tf: false, why: "He will be punished like that till the Day of Resurrection." }
      ]
    },
    {
      slug: "the-crushed-head",
      title: "Quran without action",
      line: "Samurah told of one who learned the Quran but ignored it.",
      facts: ["A man's head was struck with a rock in the dream.", "He learned the Quran but did not act on it.", "He slept through the obligatory prayers."],
      source: hadith("bukhari", "1143", "Samurah ibn Jundub", "Sahih", "The one whose head was being crushed with a stone learned the Quran but never acted on it, and slept through the obligatory prayers.", "never acted on it"),
      difficulty: 2,
      questions: [
        { q: "What did the man fail to do?", a: "Act on the Quran", wrong: ["Learn to swim", "Build a house", "Travel"], why: "One who learnt the Quran but never acted on it." },
        { q: "What did he sleep through?", a: "The obligatory prayers", wrong: ["A wedding", "The market", "A journey"], why: "Slept ignoring the compulsory prayers." },
        { q: "Knowing the Quran is enough without acting.", tf: false, why: "He learnt the Quran but never acted on it." }
      ]
    },
    {
      slug: "the-river-of-blood",
      title: "The river of blood",
      line: "Samurah told of a riba-eater in a river of blood.",
      facts: ["In the dream a man stood in a river of blood.", "Each time he tried to leave, a stone pushed him back.", "He was one who ate riba, interest."],
      source: hadith("bukhari", "2085", "Samurah ibn Jundub", "Sahih", "We reached a river of blood with a man in it. Whenever he tried to come out, a man on the bank threw a stone into his mouth. I was told: the person in the river was a riba-eater.", "The person in the river was a Riba-eater"),
      difficulty: 3,
      questions: [
        { q: "Who was the man in the river?", a: "One who ate riba", wrong: ["A thief of camels", "A lazy guard", "A poet"], why: "The person in the river was a Riba-eater." },
        { q: "What was the river made of?", a: "Blood", wrong: ["Milk", "Honey", "Water"], why: "We reached a river of blood." },
        { q: "Riba means taking interest on loans.", tf: true, why: "Those dealing in Riba (usury)." }
      ]
    },
    {
      slug: "ibrahim-and-the-children",
      title: "Ibrahim and the children",
      line: "Samurah told of Prophet Ibrahim with children in a garden.",
      facts: ["The dream reached a green garden with a great tree.", "Ibrahim sat at its root with children.", "They were children who died on the fitrah."],
      source: hadith("bukhari", "7047", "Samurah ibn Jundub", "Sahih", "In the green garden was an old man with children around him. He was Ibrahim, and the children around him were those who die on the fitrah, the natural faith.", "those children who die with Al-Fitra"),
      difficulty: 2,
      questions: [
        { q: "Who sat with the children in the garden?", a: "Prophet Ibrahim", wrong: ["Prophet Nuh", "A king", "An angel of rain"], why: "Abraham and the children around him." },
        { q: "Who were the children?", a: "Children who died on the fitrah", wrong: ["Children of kings", "Angels", "Grown men"], why: "Those children who die with Al-Fitra." },
        { q: "Where was this scene?", a: "A green garden", wrong: ["A desert", "A river", "A cave"], why: "A well-flourished green garden having a huge tree." }
      ]
    }
  ]
};

export const COMPANION_UNITS: DeepUnit[] = [JAFAR, ABU_HURAIRAH, KAB, SAD_MUADH, ABDUR_RAHMAN, MUADH, UBAYY, ZAYD_THABIT, ABU_MUSA, JABIR, ABU_TALHAH, HUDHAYFAH, HAMZAH, ZAYD_HARITHAH, USAMAH, AMMAR, ABU_AYYUB, IBN_RAWAHAH, KHABBAB, UTHMAN_MAZUN, ABU_SAID, ABU_DARDA, UBADAH, SAD_UBADAH, BARA, IBN_AMR, IBN_SALAM, ASMA, SAHL, ABU_QATADAH, NUMAN, JARIR, THAWBAN, UQBAH, ABU_UMAMAH, IMRAN, IBN_MUGHAFFAL, MUGHIRAH, SAMURAH];
