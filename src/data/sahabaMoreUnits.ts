import { hadith, quran, quranQuote, siyar, type DeepUnit } from "./deepKit";

// New companions for the Sahabah topic, each a unit of its own: Khubayb and Asim, Usayd ibn Hudayr, Thabit ibn
// Qays, Al-Miqdad, Hakim ibn Hizam, and Sa'id ibn Zayd with his father. Every lesson is one sahih hadith of
// al-Bukhari (number as sunnah.com gives it) or an ayah, with its exact English words to highlight. Usayd's hug is
// from Sunan Abi Dawud, with its grade. Usayd, Sa'id, al-Miqdad and Hakim also tell their lives start to finish
// from Siyar A'lam an-Nubala, with the exact Arabic line to highlight.

const KHUBAYB: DeepUnit = {
  key: "khubayb",
  topicId: "sahabah",
  branchId: "sahabi-khubayb-ibn-adi",
  branch: { title: "Khubayb and Asim", description: "Ten brave men, a kind prisoner, grapes out of season, two rak'ahs, and a cloud of wasps." },
  name: "Khubayb and Asim",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "the-ten",
      title: "Ten men on a hill",
      line: "Asim led ten men, and refused to surrender to the enemy.",
      facts: [
        "The Prophet ﷺ sent them to bring news, after Badr.",
        "About two hundred archers followed their tracks by date stones.",
        "Asim prayed: O Allah, tell Your Prophet ﷺ our news."
      ],
      source: hadith("bukhari", "3045", "Abu Hurairah", "Sahih", "The Prophet ﷺ sent ten men under Asim ibn Thabit. Two hundred archers followed them by the date stones they left. Asim said: By Allah, I will not come down under the protection of a disbeliever. O Allah, tell Your Prophet our news.", "O Allah! Convey our news to Your Prophet"),
      difficulty: 1,
      questions: [
        { q: "Who led the ten men?", a: "Asim ibn Thabit", wrong: ["Khalid ibn al-Walid", "Zayd ibn Harithah", "Abu Ubaydah"], why: "They went under the leadership of Asim ibn Thabit al-Ansari." },
        { q: "How did the enemy find them?", a: "By the date stones they left", wrong: ["By their fire smoke", "By a spy among them", "By their horses' tracks"], why: "They found the place where they had eaten dates from Madinah." },
        { q: "Asim asked Allah to tell the Prophet ﷺ their news.", tf: true, why: "O Allah! Convey our news to Your Prophet." }
      ]
    },
    {
      slug: "the-kind-prisoner",
      title: "A kind prisoner",
      line: "A captive in Makkah, Khubayb would not harm a little child.",
      facts: [
        "Khubayb was held by the family of a man killed at Badr.",
        "Their small boy wandered to him while he held a razor.",
        "He said: are you afraid I would harm him? I never would."
      ],
      source: hadith("bukhari", "3045", "Abu Hurairah", "Sahih", "The daughter of Al-Harith said: I saw him with my son on his thigh and the razor in his hand. He saw my fear and said: Are you afraid that I will kill him? I will never do so. By Allah, I never saw a prisoner better than Khubaib.", "By Allah, I never saw a prisoner better than Khubaib"),
      difficulty: 2,
      questions: [
        { q: "Where was Khubayb held as a prisoner?", a: "In Makkah", wrong: ["In Madinah", "In Ta'if", "In Yemen"], why: "They sold him in Makkah, after Badr." },
        { q: "What did Khubayb say about the little boy?", a: "I will never harm him", wrong: ["Give me the boy", "Free me or else", "Take him away"], why: "He saw her fear and said: I will never do so." },
        { q: "The boy's mother said she never saw a better prisoner.", tf: true, why: "By Allah, I never saw a prisoner better than Khubaib." }
      ]
    },
    {
      slug: "grapes-in-chains",
      title: "Grapes in chains",
      line: "In chains, Khubayb ate fresh grapes when Makkah had no fruit.",
      facts: [
        "He was tied in iron chains.",
        "There was no fruit in Makkah at that time.",
        "She said: it was provision Allah gave to Khubayb."
      ],
      source: hadith("bukhari", "3045", "Abu Hurairah", "Sahih", "She said: I saw him eating from a bunch of grapes in his hand while he was chained in irons, and there was no fruit in Makkah at that time. It was provision that Allah gave to Khubaib.", "It was a boon Allah bestowed upon Khubaib"),
      difficulty: 3,
      questions: [
        { q: "What was Khubayb eating in his chains?", a: "Fresh grapes", wrong: ["Dry bread", "Dates from Madinah", "Nothing at all"], why: "She saw him eating from a bunch of grapes." },
        { q: "Why was it so strange?", a: "Makkah had no fruit then", wrong: ["Grapes were forbidden", "He hated grapes", "It was Ramadan"], why: "There was no fruit in Makkah at that time." },
        { q: "The woman called the grapes a gift from Allah.", tf: true, why: "It was a boon Allah bestowed upon Khubaib." }
      ]
    },
    {
      slug: "two-rakahs",
      title: "Two rak'ahs first",
      line: "Before he was killed, Khubayb asked to pray two rak'ahs.",
      facts: [
        "They took him out of the Haram to be killed.",
        "He kept the prayer short, so they would not think he was afraid.",
        "He began the Sunnah of two rak'ahs before being killed."
      ],
      source: hadith("bukhari", "3045", "Abu Hurairah", "Sahih", "Khubaib asked to pray two rak'ahs, and they let him. He said: Had I not feared you would think I was afraid, I would have prayed longer. So Khubaib began the practice of praying two rak'ahs for any Muslim about to be killed in captivity.", "Khubaib who set the tradition for any Muslim sentenced to death in captivity"),
      difficulty: 4,
      questions: [
        { q: "What did Khubayb ask for before he was killed?", a: "To pray two rak'ahs", wrong: ["A last meal", "To see his family", "To be set free"], why: "He asked them to let him offer two rak'ahs." },
        { q: "Why did he keep his prayer short?", a: "So they would not think he was afraid", wrong: ["He was tired", "He forgot the surahs", "It was very hot"], why: "Had I not feared you would think I was afraid, I would have prayed longer." },
        { q: "Khubayb began the Sunnah of two rak'ahs before being killed.", tf: true, why: "It was Khubaib who set this practice for any Muslim in that state." }
      ]
    },
    {
      slug: "the-wasps",
      title: "Guarded by wasps",
      line: "Allah sent a cloud of wasps to guard Asim's body.",
      facts: [
        "Quraysh sent men to take a part of Asim's body.",
        "A swarm like a shady cloud came over him.",
        "They could not touch him."
      ],
      source: hadith("bukhari", "3045", "Abu Hurairah", "Sahih", "Quraysh sent people to bring a part of Asim's body. A swarm of wasps, like a shady cloud, was sent to hover over Asim and protect him, so they could not cut anything from him.", "a swarm of wasps, resembling a shady cloud, were sent to hover over"),
      difficulty: 5,
      questions: [
        { q: "What guarded Asim's body?", a: "A swarm of wasps", wrong: ["A pack of lions", "A great flood", "His brothers"], why: "A swarm of wasps, like a shady cloud, protected him." },
        { q: "What did the swarm look like?", a: "A shady cloud", wrong: ["A burning fire", "A flock of birds", "A sandstorm"], why: "A swarm of wasps, resembling a shady cloud." },
        { q: "Quraysh managed to take a part of Asim's body.", tf: false, why: "They could not cut off anything from his flesh." }
      ]
    }
  ]
};

const USAYD: DeepUnit = {
  key: "usayd",
  topicId: "sahabah",
  branchId: "sahabi-usayd-ibn-hudayr",
  branch: { title: "Usayd ibn Hudayr", description: "An Ansari whose Quran brought the angels near, who thanked Abu Bakr's family, and who hugged the Prophet ﷺ." },
  name: "Usayd ibn Hudayr",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "son-of-the-battalions",
      title: "Son of Hudayr of the Battalions",
      line: "His father led the Aws on the day of Bu'ath.",
      facts: ["His kunya was Abu Yahya", "His father was called Hudayr of the Battalions", "His father led the Aws on the day of Bu'ath"],
      source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "وكان أبوه شريفا مطاعا، يدعى: حضير الكتائب، وكان رئيس الأوس يوم بعاث"),
      difficulty: 2,
      questions: [
        { q: "What was Usayd's father called?", a: "Hudayr of the Battalions", wrong: ["Hudayr the Poet", "Hudayr the Merchant", "Hudayr of the Camels"], why: "His father was a noble man called Hudayr al-Kata'ib, of the Battalions." },
        { q: "Which tribe did Usayd's father lead on the day of Bu'ath?", a: "The Aws", wrong: ["The Khazraj", "Quraysh", "Thaqif"], why: "He was the head of the Aws on the day of Bu'ath." },
        { q: "What was Usayd ibn Hudayr's kunya?", a: "Abu Yahya", wrong: ["Abu Hafs", "Abu Sulayman", "Abu Muhammad"], source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "الإمام أبو يحيى - وقيل: أبو عتيك - الأنصاري، الأوسي، الأشهلي"), why: "He was the imam Abu Yahya, and it is also said Abu Atik." },
        { q: "Usayd's father was killed six years before the Hijrah.", tf: true, source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "فقتل يومئذ، قبل عام الهجرة بست سنين"), why: "He was killed on the day of Bu'ath, six years before the year of the Hijrah." }
      ]
    },
    {
      slug: "one-of-the-twelve",
      title: "One of the twelve at al-Aqabah",
      line: "A leader at al-Aqabah who became Muslim through Mus'ab.",
      facts: ["He was one of the twelve leaders at al-Aqabah", "He accepted Islam through Mus'ab ibn Umayr", "His brother in Islam was Zayd ibn Harithah"],
      source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "أحد النقباء الاثني عشر ليلة العقبة، أسلم قديما"),
      difficulty: 2,
      questions: [
        { q: "Usayd was one of how many leaders on the night of al-Aqabah?", a: "Twelve", wrong: ["Seven", "Forty", "Seventy"], why: "He was one of the twelve nuqaba, the leaders, on the night of al-Aqabah." },
        { q: "At whose hand did Usayd accept Islam?", a: "Mus'ab ibn Umayr", wrong: ["Abu Bakr", "Ammar ibn Yasir", "Ali ibn Abi Talib"], source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "وأنه ممن أسلم على يد مصعب بن عمير، هو وسعد بن معاذ"), why: "He accepted Islam at the hand of Mus'ab ibn Umayr." },
        { q: "Which leader of the Aws accepted Islam with Usayd at Mus'ab's hand?", a: "Sa'd ibn Mu'adh", wrong: ["Sa'd ibn Ubadah", "Ubayy ibn Ka'b", "Abu Ayyub"], source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "وأنه ممن أسلم على يد مصعب بن عمير، هو وسعد بن معاذ"), why: "He and Sa'd ibn Mu'adh both accepted Islam at Mus'ab's hand." },
        { q: "Whom did the Prophet ﷺ make Usayd's brother in Islam?", a: "Zayd ibn Harithah", wrong: ["Abu Bakr", "Bilal", "Ammar ibn Yasir"], source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "آخى النبي -صلى الله عليه وسلم- بينه وبين زيد بن حارثة"), why: "Ibn Sa'd said the Prophet ﷺ made brotherhood between him and Zayd ibn Harithah." }
      ]
    },
    {
      slug: "three-of-abd-al-ashhal",
      title: "Three of Banu Abd al-Ashhal",
      line: "Aishah named Usayd among three Ansar no one surpassed in virtue.",
      facts: ["He was counted among the wise nobles", "Aishah praised three men of Abd al-Ashhal", "He had a beautiful voice with the Quran"],
      source: siyar(1, 342, "Usayd ibn Hudayr", "Aishah said: Three of the Ansar, of Banu Abd al-Ashhal, no one surpassed in virtue after the Messenger of Allah ﷺ: Sa'd ibn Mu'adh, Usayd ibn Hudayr and Abbad ibn Bishr. Ibn Ishaq said: Usayd ibn Hudayr was a naqib who was not at Badr; his kunya was Abu Yahya. Ibn Umar said: When Usayd ibn al-Hudayr died and his creditors stood up for their money, Umar asked in how many years the fruit of his land would pay off his debt. He was told: in four years. He said to his creditors: Would you agree that it not be sold? They said: Decide, and we will take our due over four years. They agreed to that, and he left the property for them.", "سعد بن معاذ، وأسيد بن حضير، وعباد بن بشر"),
      difficulty: 3,
      questions: [
        { q: "Aishah named Sa'd ibn Mu'adh, Usayd, and which third man?", a: "Abbad ibn Bishr", wrong: ["Ubayy ibn Ka'b", "Mu'adh ibn Jabal", "Abu Ayyub"], why: "She said: Sa'd ibn Mu'adh, Usayd ibn Hudayr and Abbad ibn Bishr." },
        { q: "Which clan were Aishah's three praised men from?", a: "Banu Abd al-Ashhal", wrong: ["Banu an-Najjar", "Banu Sa'idah", "Banu Salimah"], source: siyar(1, 342, "Usayd ibn Hudayr", "Aishah said: Three of the Ansar, of Banu Abd al-Ashhal, no one surpassed in virtue after the Messenger of Allah ﷺ: Sa'd ibn Mu'adh, Usayd ibn Hudayr and Abbad ibn Bishr. Ibn Ishaq said: Usayd ibn Hudayr was a naqib who was not at Badr; his kunya was Abu Yahya. Ibn Umar said: When Usayd ibn al-Hudayr died and his creditors stood up for their money, Umar asked in how many years the fruit of his land would pay off his debt. He was told: in four years. He said to his creditors: Would you agree that it not be sold? They said: Decide, and we will take our due over four years. They agreed to that, and he left the property for them.", "ثلاثة من الأنصار من بني عبد الأشهل، لم يكن أحد يعتد عليهم فضلا"), why: "She said: three of the Ansar, of Banu Abd al-Ashhal." },
        { q: "Among which men was Usayd counted?", a: "The wise nobles", wrong: ["The poets of the Aws", "The traders of Khaybar", "The horsemen of Quraysh"], source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "وكان أسيد يعد من عقلاء الأشراف، وذوي الرأي"), why: "He was counted among the wise nobles and men of sound opinion." },
        { q: "Adh-Dhahabi reports that Usayd had one of the most beautiful voices with the Quran.", tf: true, source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "وروي أن أسيدا كان من أحسن الناس صوتا بالقرآن"), why: "Adh-Dhahabi says it is reported that he had one of the best voices with the Quran." }
      ]
    },
    {
      slug: "missing-badr",
      title: "Missing Badr, and Uhud's wounds",
      line: "Usayd thought Badr was only a caravan, then bled at Uhud.",
      facts: ["He was not at Badr", "He thought the march was for the caravan", "He was wounded seven times at Uhud"],
      source: siyar(1, 343, "Usayd ibn Hudayr", "Ibn Umar said: Usayd died owing four thousand, and his land brought in a thousand each year, and they wanted to sell it. Umar sent to his creditors: Will you take a thousand every year? They said: Yes. Yahya ibn Bukayr said: Usayd died in the year twenty, and Umar carried him between the two poles of the bier until he laid him in al-Baqi', then prayed over him. He regretted staying behind from Badr, and said: I thought it was the caravan; had I thought it was a battle, I would not have stayed behind. He was wounded seven times on the day of Uhud.", "ظننت أنها العير، ولو ظننت أنه غزو ما تخلفت"),
      difficulty: 3,
      questions: [
        { q: "Which battle did Usayd ibn Hudayr miss?", a: "Badr", wrong: ["Uhud", "The Trench", "Khaybar"], source: siyar(1, 342, "Usayd ibn Hudayr", "Aishah said: Three of the Ansar, of Banu Abd al-Ashhal, no one surpassed in virtue after the Messenger of Allah ﷺ: Sa'd ibn Mu'adh, Usayd ibn Hudayr and Abbad ibn Bishr. Ibn Ishaq said: Usayd ibn Hudayr was a naqib who was not at Badr; his kunya was Abu Yahya. Ibn Umar said: When Usayd ibn al-Hudayr died and his creditors stood up for their money, Umar asked in how many years the fruit of his land would pay off his debt. He was told: in four years. He said to his creditors: Would you agree that it not be sold? They said: Decide, and we will take our due over four years. They agreed to that, and he left the property for them.", "أسيد بن حضير نقيب لم يشهد بدرا"), why: "Ibn Ishaq said: Usayd was a naqib who was not at Badr." },
        { q: "Why did Usayd stay behind from Badr?", a: "He thought it was only the caravan", wrong: ["He was ill in bed", "He was guarding Madinah", "He was in Abyssinia"], why: "He said: I thought it was the caravan." },
        { q: "Had he known Badr was a battle, Usayd said, he would have?", a: "Not stayed behind", wrong: ["Sent his son", "Sent his wealth", "Stayed all the same"], why: "He said: Had I thought it was a battle, I would not have stayed behind." },
        { q: "Usayd was wounded seven times on the day of Uhud.", tf: true, source: siyar(1, 343, "Usayd ibn Hudayr", "Ibn Umar said: Usayd died owing four thousand, and his land brought in a thousand each year, and they wanted to sell it. Umar sent to his creditors: Will you take a thousand every year? They said: Yes. Yahya ibn Bukayr said: Usayd died in the year twenty, and Umar carried him between the two poles of the bier until he laid him in al-Baqi', then prayed over him. He regretted staying behind from Badr, and said: I thought it was the caravan; had I thought it was a battle, I would not have stayed behind. He was wounded seven times on the day of Uhud.", "وقد جرح يوم أحد"), why: "Adh-Dhahabi says he was wounded seven times on the day of Uhud." }
      ]
    },
    {
      slug: "the-horse",
      title: "The startled horse",
      line: "Usayd recited Al-Baqarah at night, and his horse jumped.",
      facts: [
        "Each time he recited, the horse was startled.",
        "Each time he stopped, the horse was calm.",
        "His little son Yahya was near the horse, so he stopped."
      ],
      source: hadith("bukhari", "5018", "Usaid bin Hudair", "Sahih", "While Usaid was reciting Surat Al-Baqarah at night, his horse tied beside him was startled. When he stopped, it was quiet; when he recited again, it was startled again. His son Yahya was near it, so he stopped.", "the horse was suddenly startled and troubled"),
      difficulty: 1,
      questions: [
        { q: "Which surah was Usayd reciting at night?", a: "Al-Baqarah", wrong: ["Al-Kahf", "Ya-Sin", "Al-Mulk"], why: "He was reciting Surat Al-Baqarah at night." },
        { q: "What did the horse do when he recited?", a: "It was startled", wrong: ["It fell asleep", "It ran away", "It ate its food"], why: "When he started again, the horse was startled again." },
        { q: "Usayd stopped because his son was near the horse.", tf: true, why: "He was afraid the horse might trample Yahya." }
      ]
    },
    {
      slug: "lamps-in-the-sky",
      title: "Lamps in the sky",
      line: "Usayd saw a cloud like lamps, and it was angels listening.",
      facts: [
        "He looked up and saw something like a cloud with lamps.",
        "He told the Prophet ﷺ the next morning.",
        "He ﷺ said: those were angels, come near for your voice."
      ],
      source: hadith("bukhari", "5018", "Usaid bin Hudair", "Sahih", "He saw something like a cloud with what looked like lamps. The Prophet ﷺ said: Those were angels who came near to you for your voice. Had you kept reciting till dawn, people would have seen them in the morning.", "Those were Angels who came near to you for your voice"),
      difficulty: 2,
      questions: [
        { q: "What did Usayd see in the sky?", a: "A cloud like lamps", wrong: ["A shooting star", "A full moon", "A flock of birds"], why: "Something like a cloud containing what looked like lamps." },
        { q: "What was the cloud, he ﷺ said?", a: "Angels come to hear him", wrong: ["Jinn", "A storm", "Smoke from a fire"], why: "Those were angels who came near to you for your voice." },
        { q: "If he had kept reciting, people would have seen them at dawn.", tf: true, why: "It would have remained till morning when people would have seen it." }
      ]
    },
    {
      slug: "what-usayd-wanted",
      title: "What Usayd wanted",
      line: "Usayd only wanted to hug the Prophet ﷺ and kiss his side.",
      facts: ["Told by Usayd ibn Hudayr", "He was joking and making people laugh", "He ﷺ poked him under the ribs with a stick"],
      source: hadith("abudawud", "5224", "Usayd ibn Hudayr", "Sahih isnad (Al-Albani)", "Usayd ibn Hudayr was joking and making the people laugh when the Prophet ﷺ poked him under the ribs with a stick. Usayd said: let me take my due. He ﷺ said: take it. Usayd said: you are wearing a shirt, and I am not. So he ﷺ raised his shirt, and Usayd hugged him and began to kiss his side, and said: this is what I wanted, Messenger of Allah ﷺ.", "This is what I wanted, Messenger of Allah"),
      difficulty: 2,
      questions: [
        { q: "What was Usayd doing when he ﷺ poked him with a stick?", a: "Joking and making people laugh", wrong: ["Selling dates in the market", "Drawing water at a well", "Mending his sandals"], why: "He was given to jesting and was talking to the people and making them laugh, Usayd told." },
        { q: "What did Usayd do when he ﷺ raised his shirt?", a: "He hugged him and kissed his side", wrong: ["He sat down quietly", "He walked away smiling", "He called his friends over"], why: "The man embraced him and began to kiss his side, as Usayd ibn Hudayr told." },
        { q: "Usayd said: this is what I wanted, Messenger of Allah ﷺ.", tf: true, why: "He hugged him ﷺ, kissed his side, and said: this is what I wanted." }
      ]
    },
    {
      slug: "family-of-abu-bakr",
      title: "Not your first blessing",
      line: "When tayammum came down, Usayd thanked Abu Bakr's family.",
      facts: [
        "Aishah's necklace was lost, and the army stopped with no water.",
        "Then Allah sent down the ayah of tayammum.",
        "Usayd said: this is not your first blessing, family of Abu Bakr."
      ],
      source: hadith("bukhari", "334", "Aishah", "Sahih", "The army stopped to look for Aishah's lost necklace where there was no water. Allah revealed the ayah of tayammum. Usaid bin Hudair said: O family of Abu Bakr, this is not the first blessing of yours.", "This is not the first blessing of yours"),
      difficulty: 3,
      questions: [
        { q: "Why did the army stop with no water?", a: "To look for Aishah's necklace", wrong: ["A camel was sick", "A storm came", "They were lost"], why: "Her necklace was lost, and they stayed to search for it." },
        { q: "What did Allah send down then?", a: "The ayah of tayammum", wrong: ["The ayah of fasting", "The ayah of Hajj", "The ayah of zakat"], why: "Allah revealed the verses of tayammum." },
        { q: "Usayd said it was not the first blessing from Abu Bakr's family.", tf: true, why: "O the family of Abu Bakr! This is not the first blessing of yours." }
      ]
    },
    {
      slug: "patient-till-the-hawd",
      title: "Be patient till you meet me",
      line: "Usayd heard the Prophet ﷺ tell the Ansar to be patient.",
      facts: ["An Ansari asked to be given a post", "Others would be preferred over the Ansar", "They would meet him ﷺ at the Hawd"],
      source: hadith("bukhari", "3792", "Usaid bin Hudair", "Sahih", "A man from the Ansar said: O Messenger of Allah, will you appoint me as you have appointed so-and-so? He ﷺ said: After me you will see others given preference to you; so be patient till you meet me at the Tank.", "After me you will see others given preference to you; so be patient till you meet me at the Tank"),
      difficulty: 3,
      questions: [
        { q: "Who narrated: be patient till you meet me at the Hawd?", a: "Usayd ibn Hudayr", wrong: ["Abu Hurayrah", "Ibn Umar", "Abu Musa"], why: "Al-Bukhari records it from Usaid bin Hudair." },
        { q: "What did the man from the Ansar ask for?", a: "To be appointed like another man", wrong: ["A larger share of the spoils", "A horse for jihad", "A house near the masjid"], why: "He said: Will you appoint me as you have appointed so-and-so?" },
        { q: "Where did the Prophet ﷺ say they would meet him?", a: "At the Hawd", wrong: ["At Badr", "At the Ka'bah", "At Mount Uhud"], why: "He ﷺ said: Be patient till you meet me at the Tank, the Hawd." },
        { q: "The Prophet ﷺ said the Ansar would see others preferred over them after him.", tf: true, why: "He ﷺ said: After me you will see others given preference to you." }
      ]
    },
    {
      slug: "with-umar-at-al-jabiyah",
      title: "With Umar at al-Jabiyah",
      line: "Usayd led a quarter of the Ansar to al-Jabiyah with Umar.",
      facts: ["He came to al-Jabiyah with Umar", "He led a quarter of the Ansar", "Aishah and Ka'b ibn Malik narrated from him"],
      source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "أنه قدم الجابية مع عمر، وكان مقدما على ربع الأنصار"),
      difficulty: 3,
      questions: [
        { q: "Where did Usayd go with Umar?", a: "Al-Jabiyah", wrong: ["Al-Qadisiyyah", "Egypt", "Yemen"], why: "Al-Waqidi said he came to al-Jabiyah with Umar." },
        { q: "What part of the Ansar did Usayd lead on that march?", a: "A quarter of the Ansar", wrong: ["All of the Ansar", "Half of the Ansar", "A tenth of the Ansar"], why: "He was in command of a quarter of the Ansar." },
        { q: "Which Mother of the Believers narrated from Usayd?", a: "Aishah", wrong: ["Hafsah", "Umm Salamah", "Maymunah"], source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "روت عنه: عائشة، وكعب بن مالك، وعبد الرحمن بن أبي ليلى، ولم يلحقه"), why: "Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla narrated from him." },
        { q: "Abd ar-Rahman ibn Abi Layla met Usayd in person.", tf: false, source: siyar(1, 341, "Usayd ibn Hudayr", "The imam Abu Yahya (and it is said Abu Atik) al-Ansari, al-Awsi, al-Ashhali. One of the twelve leaders on the night of al-Aqabah; he accepted Islam early. He was not at Badr. His father was a noble man whose word was obeyed, called Hudayr of the Battalions, and he was the head of the Aws on the day of Bu'ath, and was killed that day, six years before the year of the Hijrah. Usayd was counted among the wise nobles and men of sound opinion. Muhammad ibn Sa'd said: The Prophet ﷺ made brotherhood between him and Zayd ibn Harithah. He narrated hadiths. Aishah, Ka'b ibn Malik and Abd ar-Rahman ibn Abi Layla (who did not meet him) narrated from him. Al-Waqidi mentioned that he came to al-Jabiyah with Umar, in command of a quarter of the Ansar, and that he was among those who accepted Islam at the hand of Mus'ab ibn Umayr, he and Sa'd ibn Mu'adh. It is reported that Usayd had one of the most beautiful voices with the Quran.", "روت عنه: عائشة، وكعب بن مالك، وعبد الرحمن بن أبي ليلى، ولم يلحقه"), why: "Adh-Dhahabi says Ibn Abi Layla narrated from him but did not meet him." }
      ]
    },
    {
      slug: "a-debt-paid-from-the-palms",
      title: "A debt paid from his palms",
      line: "Usayd died in debt, and Umar kept his land from being sold.",
      facts: ["He died owing four thousand", "His land brought a thousand each year", "Umar paid the creditors over four years"],
      source: siyar(1, 343, "Usayd ibn Hudayr", "Ibn Umar said: Usayd died owing four thousand, and his land brought in a thousand each year, and they wanted to sell it. Umar sent to his creditors: Will you take a thousand every year? They said: Yes. Yahya ibn Bukayr said: Usayd died in the year twenty, and Umar carried him between the two poles of the bier until he laid him in al-Baqi', then prayed over him. He regretted staying behind from Badr, and said: I thought it was the caravan; had I thought it was a battle, I would not have stayed behind. He was wounded seven times on the day of Uhud.", "هلك أسيد، وترك عليه أربعة آلاف، وكانت أرضه تغل في العام ألفا"),
      difficulty: 4,
      questions: [
        { q: "How much did Usayd owe when he died?", a: "Four thousand", wrong: ["Forty thousand", "Four hundred", "One thousand"], why: "He died owing four thousand." },
        { q: "How much did Usayd's land bring in each year?", a: "One thousand", wrong: ["Four thousand", "One hundred", "Ten thousand"], why: "His land brought in a thousand each year." },
        { q: "Over how many years did the creditors take their due?", a: "Four years", wrong: ["One year", "Ten years", "Forty years"], source: siyar(1, 342, "Usayd ibn Hudayr", "Aishah said: Three of the Ansar, of Banu Abd al-Ashhal, no one surpassed in virtue after the Messenger of Allah ﷺ: Sa'd ibn Mu'adh, Usayd ibn Hudayr and Abbad ibn Bishr. Ibn Ishaq said: Usayd ibn Hudayr was a naqib who was not at Badr; his kunya was Abu Yahya. Ibn Umar said: When Usayd ibn al-Hudayr died and his creditors stood up for their money, Umar asked in how many years the fruit of his land would pay off his debt. He was told: in four years. He said to his creditors: Would you agree that it not be sold? They said: Decide, and we will take our due over four years. They agreed to that, and he left the property for them.", "قالوا: احتكم، وإنما نقتص في أربع سنين"), why: "They said: we will take our due over four years." },
        { q: "Umar sold Usayd's land at once to pay the debt.", tf: false, source: siyar(1, 342, "Usayd ibn Hudayr", "Aishah said: Three of the Ansar, of Banu Abd al-Ashhal, no one surpassed in virtue after the Messenger of Allah ﷺ: Sa'd ibn Mu'adh, Usayd ibn Hudayr and Abbad ibn Bishr. Ibn Ishaq said: Usayd ibn Hudayr was a naqib who was not at Badr; his kunya was Abu Yahya. Ibn Umar said: When Usayd ibn al-Hudayr died and his creditors stood up for their money, Umar asked in how many years the fruit of his land would pay off his debt. He was told: in four years. He said to his creditors: Would you agree that it not be sold? They said: Decide, and we will take our due over four years. They agreed to that, and he left the property for them.", "فقال لغرمائه: ما عليكم أن لا تباع"), why: "Umar asked the creditors to agree that it not be sold, and they agreed." }
      ]
    },
    {
      slug: "carried-by-umar",
      title: "Carried by Umar to al-Baqi'",
      line: "Usayd died in the year twenty, and Umar carried his bier.",
      facts: ["He died in the year 20", "Umar carried his bier", "Umar prayed over him at al-Baqi'"],
      source: siyar(1, 343, "Usayd ibn Hudayr", "Ibn Umar said: Usayd died owing four thousand, and his land brought in a thousand each year, and they wanted to sell it. Umar sent to his creditors: Will you take a thousand every year? They said: Yes. Yahya ibn Bukayr said: Usayd died in the year twenty, and Umar carried him between the two poles of the bier until he laid him in al-Baqi', then prayed over him. He regretted staying behind from Badr, and said: I thought it was the caravan; had I thought it was a battle, I would not have stayed behind. He was wounded seven times on the day of Uhud.", "مات أسيد سنة عشرين، وحمله عمر بين العمودين عمودي السرير حتى وضعه بالبقيع"),
      difficulty: 4,
      questions: [
        { q: "In which year did Usayd ibn Hudayr die?", a: "20 AH", wrong: ["11 AH", "35 AH", "40 AH"], why: "Yahya ibn Bukayr said: Usayd died in the year twenty." },
        { q: "Who carried Usayd's bier between its two poles?", a: "Umar", wrong: ["Abu Ubaydah", "Khalid ibn al-Walid", "Sa'd ibn Mu'adh"], why: "Umar carried him between the two poles of the bier." },
        { q: "Where was Usayd laid to rest?", a: "Al-Baqi'", wrong: ["Uhud", "Quba", "Al-Jabiyah"], why: "Umar carried him until he laid him in al-Baqi'." },
        { q: "Umar prayed the funeral prayer over Usayd.", tf: true, source: siyar(1, 343, "Usayd ibn Hudayr", "Ibn Umar said: Usayd died owing four thousand, and his land brought in a thousand each year, and they wanted to sell it. Umar sent to his creditors: Will you take a thousand every year? They said: Yes. Yahya ibn Bukayr said: Usayd died in the year twenty, and Umar carried him between the two poles of the bier until he laid him in al-Baqi', then prayed over him. He regretted staying behind from Badr, and said: I thought it was the caravan; had I thought it was a battle, I would not have stayed behind. He was wounded seven times on the day of Uhud.", "حتى وضعه بالبقيع"), why: "He laid him in al-Baqi', then prayed over him." }
      ]
    }
  ]
};

const THABIT: DeepUnit = {
  key: "thabit",
  topicId: "sahabah",
  branchId: "sahabi-thabit-ibn-qays",
  branch: { title: "Thabit ibn Qays", description: "The speaker of the Ansar, who feared his loud voice, and was given good news of Jannah." },
  name: "Thabit ibn Qays",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "lower-your-voices",
      title: "Lower your voices",
      line: "Allah said: do not raise your voices over the Prophet's ﷺ.",
      facts: [
        "It is from good manners with the Messenger ﷺ.",
        "Raising the voice over his could ruin a person's deeds.",
        "Thabit had a naturally loud voice, so he was afraid."
      ],
      quote: quranQuote(49, 2),
      source: quran(49, 2, "O you who believe, do not raise your voices above the voice of the Prophet, or be loud to him in speech as you are loud to one another, lest your deeds become worthless while you do not notice."),
      difficulty: 1,
      questions: [
        { q: "What did Allah tell the believers about their voices?", a: "Do not raise them over the Prophet's ﷺ", wrong: ["Always speak loudly", "Never speak at all", "Only whisper at home"], why: "Do not raise your voices above the voice of the Prophet ﷺ." },
        { q: "Why was Thabit afraid of the ayah on voices?", a: "He had a loud voice", wrong: ["He could not hear", "He never spoke", "He was far away"], why: "Thabit had a naturally loud voice." },
        { q: "Raising the voice over the Prophet's ﷺ could ruin deeds.", tf: true, why: "Lest your deeds become worthless while you do not notice." }
      ]
    },
    {
      slug: "sad-at-home",
      title: "Sad at home",
      line: "Thabit sat at home, head down, sure his deeds were lost.",
      facts: [
        "The Prophet ﷺ noticed he was missing and asked about him.",
        "A man found him sitting sadly in his house.",
        "Thabit said: I raised my voice over his, so I am of the Fire."
      ],
      source: hadith("bukhari", "3613", "Anas ibn Malik", "Sahih", "The Prophet ﷺ noticed Thabit was missing. A man found him sitting at home, his head drooping. Thabit said: I used to raise my voice over the Prophet's, so my good deeds are lost and I am of the people of the Fire.", "sitting in his house drooping his head"),
      difficulty: 2,
      questions: [
        { q: "Who noticed that Thabit was missing?", a: "The Prophet ﷺ", wrong: ["Thabit's wife", "No one", "Abu Jahl"], why: "The Prophet ﷺ noticed the absence of Thabit." },
        { q: "How did the man find Thabit?", a: "Sitting sadly with his head down", wrong: ["Laughing with friends", "Asleep in the masjid", "Working in his farm"], why: "He saw him sitting in his house drooping his head." },
        { q: "The Prophet ﷺ cared about a companion who went missing.", tf: true, why: "He noticed and sent someone to ask about him." }
      ]
    },
    {
      slug: "people-of-jannah",
      title: "You are of the people of Jannah",
      line: "Thabit was told: you are of the people of Jannah.",
      facts: [
        "The man went back to Thabit with great good news.",
        "He ﷺ said Thabit was of the people of Paradise.",
        "His fear of Allah was itself a sign of his faith."
      ],
      source: hadith("bukhari", "3613", "Anas ibn Malik", "Sahih", "The Prophet ﷺ said: Go and say to Thabit, You are not from the people of the Fire, but from the people of Paradise.", "You are not from the people of Fire, but from the people of Paradise"),
      difficulty: 3,
      questions: [
        { q: "What good news did Thabit get?", a: "He is of the people of Jannah", wrong: ["He would be rich", "He would rule Madinah", "He would live long"], why: "You are not from the people of the Fire, but from the people of Paradise." },
        { q: "Who sent Thabit the good news?", a: "The Prophet ﷺ", wrong: ["Abu Bakr", "His father", "The people of Makkah"], why: "He ﷺ said: go and say to Thabit." },
        { q: "Thabit was told he was of the people of the Fire.", tf: false, why: "He was told the opposite: of the people of Paradise." }
      ]
    },
    {
      slug: "the-speaker",
      title: "He will answer you",
      line: "He ﷺ took Thabit to answer Musaylimah the liar for him.",
      facts: [
        "Musaylimah came to Madinah wanting to rule after the Prophet ﷺ.",
        "He ﷺ said: if you asked me for this stick, I would not give it.",
        "Then: this is Thabit ibn Qays, who will answer you for me."
      ],
      source: hadith("bukhari", "4373", "Ibn Abbas", "Sahih", "Musaylimah the liar came to Madinah. The Prophet ﷺ went to him with Thabit ibn Qays, holding a palm stick, and said: If you ask me for this piece, I will not give it to you. And this is Thabit ibn Qays, who will answer your questions on my behalf.", "this is Thabit bin Qais who will answer your questions on my behalf"),
      difficulty: 4,
      questions: [
        { q: "Whom did Thabit answer for the Prophet ﷺ?", a: "Musaylimah the liar", wrong: ["Abu Sufyan", "The king of Rome", "The Negus"], why: "Musaylimah came to Madinah, and Thabit answered him." },
        { q: "What did he ﷺ hold in his hand?", a: "A palm stick", wrong: ["A sword", "A letter", "A flag"], why: "He had a stick of a date palm in his hand." },
        { q: "He ﷺ said he would not give Musaylimah even the stick.", tf: true, why: "If you ask me for this piece, I will not give it to you." }
      ]
    }
  ]
};

const MIQDAD: DeepUnit = {
  key: "miqdad",
  topicId: "sahabah",
  branchId: "sahabi-al-miqdad",
  branch: { title: "Al-Miqdad ibn al-Aswad", description: "A rider of Badr whose words made the Prophet's ﷺ face shine, and a hard question about mercy." },
  name: "Al-Miqdad",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "called-ibn-al-aswad",
      title: "Why he was called Ibn al-Aswad",
      line: "A man of Kindah raised in Makkah by al-Aswad, who adopted him.",
      facts: ["His father was Amr of Kindah", "Al-Aswad az-Zuhri raised and adopted him", "He was one of the first forerunners"],
      source: siyar(1, 385, "Al-Miqdad ibn al-Aswad", "Al-Miqdad ibn Amr ibn Tha'labah ibn Malik al-Kindi. The Companion of the Messenger of Allah ﷺ and one of the first forerunners. He is al-Miqdad ibn Amr ibn Tha'labah ibn Malik ibn Rabi'ah al-Quda'i, al-Kindi, al-Bahrani. He is also called al-Miqdad ibn al-Aswad, because he was raised in the care of al-Aswad ibn Abd Yaghuth", "لأنه ربي في حجر الأسود بن عبد يغوث"),
      difficulty: 2,
      questions: [
        { q: "Why was al-Miqdad called Ibn al-Aswad?", a: "Al-Aswad raised and adopted him", wrong: ["His father's name was al-Aswad", "He fought a man called al-Aswad", "He came from the land of al-Aswad"], why: "He was raised in the care of al-Aswad ibn Abd Yaghuth az-Zuhri, who adopted him." },
        { q: "What was the name of al-Miqdad's real father?", a: "Amr ibn Tha'labah", wrong: ["Al-Aswad ibn Abd Yaghuth", "Abd Manaf", "Khuwaylid"], source: siyar(1, 385, "Al-Miqdad ibn al-Aswad", "Al-Miqdad ibn Amr ibn Tha'labah ibn Malik al-Kindi. The Companion of the Messenger of Allah ﷺ and one of the first forerunners. He is al-Miqdad ibn Amr ibn Tha'labah ibn Malik ibn Rabi'ah al-Quda'i, al-Kindi, al-Bahrani. He is also called al-Miqdad ibn al-Aswad, because he was raised in the care of al-Aswad ibn Abd Yaghuth", "وهو المقداد بن عمرو بن ثعلبة بن مالك بن ربيعة القضاعي، الكندي، البهراني"), why: "He is al-Miqdad ibn Amr ibn Tha'labah of Kindah." },
        { q: "Which tribe was al-Miqdad's father from?", a: "Kindah", wrong: ["Quraysh", "The Aws", "Thaqif"], source: siyar(1, 385, "Al-Miqdad ibn al-Aswad", "Al-Miqdad ibn Amr ibn Tha'labah ibn Malik al-Kindi. The Companion of the Messenger of Allah ﷺ and one of the first forerunners. He is al-Miqdad ibn Amr ibn Tha'labah ibn Malik ibn Rabi'ah al-Quda'i, al-Kindi, al-Bahrani. He is also called al-Miqdad ibn al-Aswad, because he was raised in the care of al-Aswad ibn Abd Yaghuth", "وهو المقداد بن عمرو بن ثعلبة بن مالك بن ربيعة القضاعي، الكندي، البهراني"), why: "He was al-Kindi, of Kindah, and al-Bahrani." },
        { q: "Adh-Dhahabi counts al-Miqdad among the first forerunners.", tf: true, source: siyar(1, 385, "Al-Miqdad ibn al-Aswad", "Al-Miqdad ibn Amr ibn Tha'labah ibn Malik al-Kindi. The Companion of the Messenger of Allah ﷺ and one of the first forerunners. He is al-Miqdad ibn Amr ibn Tha'labah ibn Malik ibn Rabi'ah al-Quda'i, al-Kindi, al-Bahrani. He is also called al-Miqdad ibn al-Aswad, because he was raised in the care of al-Aswad ibn Abd Yaghuth", "صاحب رسول الله -صلى الله عليه وسلم- وأحد السابقين الأولين"), why: "He calls him the Companion of the Messenger ﷺ and one of the first forerunners." }
      ]
    },
    {
      slug: "the-horseman-of-badr",
      title: "The horseman of Badr",
      line: "At Badr, al-Miqdad rode a horse into battle.",
      facts: ["He was at Badr and every battle", "He was on horseback at Badr", "He was called the horseman of the Messenger ﷺ"],
      source: siyar(1, 386, "Al-Miqdad ibn al-Aswad", "az-Zuhri, who adopted him. It is also said he was his servant, dark in colour, and he adopted him. It is also said that he shed blood among Kindah, fled to Makkah, and became an ally of al-Aswad. He was present at Badr and the battles, and it is established that he was on horseback on the day of Badr, while there is a difference about az-Zubayr that day. He has a number of hadiths. Those who narrated from him: Ali, Ibn Mas'ud, Ibn Abbas, Jubayr ibn Nufayr, Ibn Abi Layla, Hammam ibn al-Harith, Ubaydullah ibn Adi ibn al-Khiyar, and others. It is said he was brown, tall, with a large belly, much hair on his head, wide eyes, joined eyebrows, and a presence that made people respect him. He lived about seventy years. He died in the year thirty-three, and Uthman ibn Affan prayed over him, and his grave is in al-Baqi'. His hadith in the Six Books: one hadith in the Two Sahihs, and Muslim alone has four more.", "شهد بدرا والمشاهد، وثبت أنه كان يوم بدر فارسا"),
      difficulty: 2,
      questions: [
        { q: "How did al-Miqdad fight at Badr?", a: "On horseback", wrong: ["On foot with a spear", "As an archer on a hill", "Guarding the tent"], why: "It is established that he was on horseback on the day of Badr." },
        { q: "Which battles was al-Miqdad present at?", a: "Badr and the battles after it", wrong: ["Only Badr", "Only the conquest of Makkah", "None, he stayed in Makkah"], why: "He was present at Badr and the battles." },
        { q: "What did Abu Rashid call al-Miqdad?", a: "The horseman of the Messenger ﷺ", wrong: ["The poet of the Messenger ﷺ", "The scribe of the Messenger ﷺ", "The guard of the masjid"], source: siyar(1, 388, "Al-Miqdad ibn al-Aswad", "a post. When I came back, he said: How did you find leadership? I said: O Messenger of Allah, I came to think that all the people were my servants. By Allah, I will never take charge of any post as long as I live. Abu Rashid al-Hubrani said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims, sitting on one of the money-changers' chests, his body spilling over it, wanting to go out on a campaign. I said to him: Allah has excused you. He said: The surah of searching out, at-Tawbah, would not let us off: March out, light or heavy. Jubayr ibn Nufayr said: We sat with al-Miqdad one day, and a man passed by and said: Blessed are these two eyes that saw the Messenger of Allah ﷺ. By Allah, we wish we had seen what you saw. I listened and was surprised, for he had said nothing but good. Then al-Miqdad turned to him and said: What makes one of you wish to have been at a scene Allah kept him away from, not knowing how he would have been had he been there? By Allah, people were present with the Messenger of Allah ﷺ whom Allah threw on their faces into Hell, because they did not answer him or believe him. Do you not praise Allah, that you", "وافيت المقداد فارس رسول الله -صلى الله عليه وسلم- بحمص"), why: "He said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims." },
        { q: "Adh-Dhahabi says it is firm that al-Miqdad was a horseman at Badr.", tf: true, why: "Adh-Dhahabi says it is established, while there is a difference about az-Zubayr." }
      ]
    },
    {
      slug: "not-like-musas-people",
      title: "Not like Musa's people",
      line: "At Badr, Al-Miqdad said: we will fight on your right and left.",
      facts: [
        "Musa's people once told him: go, you and your Lord, and fight.",
        "Al-Miqdad said: we will not say that.",
        "The Prophet's ﷺ face shone with joy at his words."
      ],
      source: hadith("bukhari", "3952", "Abdullah ibn Mas'ud", "Sahih", "Al-Miqdad said: We will not say as the people of Musa said, Go you and your Lord and fight. We shall fight on your right and on your left, in front of you and behind you. I saw the face of the Prophet ﷺ shine with happiness.", "we shall fight on your right and on your left and in front of you and behind you"),
      difficulty: 1,
      questions: [
        { q: "Whose words did Al-Miqdad refuse to repeat?", a: "Musa's people", wrong: ["Nuh's people", "Pharaoh's army", "The hypocrites of Madinah"], why: "We will not say as the people of Moses said." },
        { q: "Where did Al-Miqdad say they would fight?", a: "On his right, left, front and back", wrong: ["Only behind him", "Far away from him", "Nowhere"], why: "We shall fight on your right and left, in front and behind." },
        { q: "His words made the Prophet's ﷺ face shine with joy.", tf: true, why: "I saw the face of the Prophet ﷺ getting bright with happiness." }
      ]
    },
    {
      slug: "how-he-looked",
      title: "How al-Miqdad looked",
      line: "Tall and brown, with joined brows and an air of awe.",
      facts: ["It is said he was brown and tall", "He had wide eyes and joined eyebrows", "Ali and Ibn Mas'ud narrated from him"],
      source: siyar(1, 386, "Al-Miqdad ibn al-Aswad", "az-Zuhri, who adopted him. It is also said he was his servant, dark in colour, and he adopted him. It is also said that he shed blood among Kindah, fled to Makkah, and became an ally of al-Aswad. He was present at Badr and the battles, and it is established that he was on horseback on the day of Badr, while there is a difference about az-Zubayr that day. He has a number of hadiths. Those who narrated from him: Ali, Ibn Mas'ud, Ibn Abbas, Jubayr ibn Nufayr, Ibn Abi Layla, Hammam ibn al-Harith, Ubaydullah ibn Adi ibn al-Khiyar, and others. It is said he was brown, tall, with a large belly, much hair on his head, wide eyes, joined eyebrows, and a presence that made people respect him. He lived about seventy years. He died in the year thirty-three, and Uthman ibn Affan prayed over him, and his grave is in al-Baqi'. His hadith in the Six Books: one hadith in the Two Sahihs, and Muslim alone has four more.", "وقيل: كان آدم، طوالا، ذا بطن، أشعر الرأس، أعين، مقرون الحاجبين، مهيبا"),
      difficulty: 3,
      questions: [
        { q: "How were al-Miqdad's eyebrows described?", a: "Joined together", wrong: ["Thin and far apart", "White with age", "Missing"], why: "It is said he had joined eyebrows." },
        { q: "What was al-Miqdad's presence like?", a: "People held him in awe", wrong: ["He was easily missed", "People laughed at him", "He was feared as cruel"], why: "He was described as mahib, a man people held in awe." },
        { q: "Which of these narrated hadith from al-Miqdad?", a: "Ali ibn Abi Talib", wrong: ["Abu Bakr", "Umar ibn al-Khattab", "Uthman ibn Affan"], source: siyar(1, 386, "Al-Miqdad ibn al-Aswad", "az-Zuhri, who adopted him. It is also said he was his servant, dark in colour, and he adopted him. It is also said that he shed blood among Kindah, fled to Makkah, and became an ally of al-Aswad. He was present at Badr and the battles, and it is established that he was on horseback on the day of Badr, while there is a difference about az-Zubayr that day. He has a number of hadiths. Those who narrated from him: Ali, Ibn Mas'ud, Ibn Abbas, Jubayr ibn Nufayr, Ibn Abi Layla, Hammam ibn al-Harith, Ubaydullah ibn Adi ibn al-Khiyar, and others. It is said he was brown, tall, with a large belly, much hair on his head, wide eyes, joined eyebrows, and a presence that made people respect him. He lived about seventy years. He died in the year thirty-three, and Uthman ibn Affan prayed over him, and his grave is in al-Baqi'. His hadith in the Six Books: one hadith in the Two Sahihs, and Muslim alone has four more.", "حدث عنه: علي، وابن مسعود، وابن عباس، وجبير بن نفير"), why: "Ali, Ibn Mas'ud, Ibn Abbas and Jubayr ibn Nufayr narrated from him." },
        { q: "Al-Miqdad was described as short and pale.", tf: false, why: "It is said he was brown and tall." }
      ]
    },
    {
      slug: "how-did-you-find-leadership",
      title: "How did you find leadership?",
      line: "After one post, al-Miqdad swore never to lead again.",
      facts: ["The Prophet ﷺ gave him a post", "He felt people became like servants", "He swore never to take a post again"],
      source: siyar(1, 388, "Al-Miqdad ibn al-Aswad", "a post. When I came back, he said: How did you find leadership? I said: O Messenger of Allah, I came to think that all the people were my servants. By Allah, I will never take charge of any post as long as I live. Abu Rashid al-Hubrani said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims, sitting on one of the money-changers' chests, his body spilling over it, wanting to go out on a campaign. I said to him: Allah has excused you. He said: The surah of searching out, at-Tawbah, would not let us off: March out, light or heavy. Jubayr ibn Nufayr said: We sat with al-Miqdad one day, and a man passed by and said: Blessed are these two eyes that saw the Messenger of Allah ﷺ. By Allah, we wish we had seen what you saw. I listened and was surprised, for he had said nothing but good. Then al-Miqdad turned to him and said: What makes one of you wish to have been at a scene Allah kept him away from, not knowing how he would have been had he been there? By Allah, people were present with the Messenger of Allah ﷺ whom Allah threw on their faces into Hell, because they did not answer him or believe him. Do you not praise Allah, that you", "والله لا ألي على عمل ما دمت حيا"),
      difficulty: 3,
      questions: [
        { q: "What did the Prophet ﷺ ask al-Miqdad when he came back?", a: "How did you find leadership?", wrong: ["How much did you collect?", "Did they pray behind you?", "Did you fight them?"], source: siyar(1, 388, "Al-Miqdad ibn al-Aswad", "a post. When I came back, he said: How did you find leadership? I said: O Messenger of Allah, I came to think that all the people were my servants. By Allah, I will never take charge of any post as long as I live. Abu Rashid al-Hubrani said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims, sitting on one of the money-changers' chests, his body spilling over it, wanting to go out on a campaign. I said to him: Allah has excused you. He said: The surah of searching out, at-Tawbah, would not let us off: March out, light or heavy. Jubayr ibn Nufayr said: We sat with al-Miqdad one day, and a man passed by and said: Blessed are these two eyes that saw the Messenger of Allah ﷺ. By Allah, we wish we had seen what you saw. I listened and was surprised, for he had said nothing but good. Then al-Miqdad turned to him and said: What makes one of you wish to have been at a scene Allah kept him away from, not knowing how he would have been had he been there? By Allah, people were present with the Messenger of Allah ﷺ whom Allah threw on their faces into Hell, because they did not answer him or believe him. Do you not praise Allah, that you", "فلما رجعت، قال: (كيف وجدت الإمارة؟)"), why: "He ﷺ said: How did you find leadership?" },
        { q: "How did al-Miqdad say leadership made him feel?", a: "As if all people were his servants", wrong: ["As if he were a king's slave", "Too tired to pray", "Richer than Quraysh"], source: siyar(1, 388, "Al-Miqdad ibn al-Aswad", "a post. When I came back, he said: How did you find leadership? I said: O Messenger of Allah, I came to think that all the people were my servants. By Allah, I will never take charge of any post as long as I live. Abu Rashid al-Hubrani said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims, sitting on one of the money-changers' chests, his body spilling over it, wanting to go out on a campaign. I said to him: Allah has excused you. He said: The surah of searching out, at-Tawbah, would not let us off: March out, light or heavy. Jubayr ibn Nufayr said: We sat with al-Miqdad one day, and a man passed by and said: Blessed are these two eyes that saw the Messenger of Allah ﷺ. By Allah, we wish we had seen what you saw. I listened and was surprised, for he had said nothing but good. Then al-Miqdad turned to him and said: What makes one of you wish to have been at a scene Allah kept him away from, not knowing how he would have been had he been there? By Allah, people were present with the Messenger of Allah ﷺ whom Allah threw on their faces into Hell, because they did not answer him or believe him. Do you not praise Allah, that you", "ما ظننت إلا أن الناس كلهم خول لي"), why: "He said: I came to think that all the people were my servants." },
        { q: "What did al-Miqdad swear after his post?", a: "Never to lead again", wrong: ["To lead every raid", "To give all his wealth", "To leave Madinah"], why: "He said: By Allah, I will never take charge of any post as long as I live." },
        { q: "Al-Miqdad asked to be given a second post.", tf: false, why: "He swore never to take charge of a post as long as he lived." }
      ]
    },
    {
      slug: "he-said-la-ilaha",
      title: "After he said the words",
      line: "Al-Miqdad asked about an enemy who said the shahadah.",
      facts: [
        "Al-Miqdad asked about an enemy who said the shahadah to escape.",
        "He ﷺ said: leave him, his life is now protected.",
        "Words of faith protect a person's life."
      ],
      source: hadith("bukhari", "4019", "Ubaydullah ibn Adi", "Sahih", "Al-Miqdad asked: If a disbeliever cut off my hand, then hid behind a tree and said, I submit to Allah, may I kill him? The Prophet ﷺ said: You should not kill him.", "You should not kill him"),
      difficulty: 3,
      questions: [
        { q: "What did he ﷺ say about the enemy who said the words of faith?", a: "Leave him, his life is protected", wrong: ["Fight him anyway", "Make him a slave", "Chase him away"], why: "He ﷺ said: you should not take his life." },
        { q: "What protected the enemy's life, in Al-Miqdad's question?", a: "Saying the words of faith", wrong: ["Hiding behind a tree", "Being strong", "Having money"], why: "Once he said those words, his life was protected." },
        { q: "Al-Miqdad fought at Badr.", tf: true, why: "He was one of those who fought at Badr with the Prophet ﷺ." }
      ]
    },
    {
      slug: "dust-for-the-flatterer",
      title: "Dust for the flatterer",
      line: "When a man praised a ruler to his face, al-Miqdad threw dust.",
      facts: ["A man praised Uthman to his face", "Al-Miqdad knelt and threw pebbles", "The Prophet ﷺ ordered dust for flatterers"],
      source: hadith("muslim", "3002a", "Al-Miqdad ibn al-Aswad", "Sahih", "A man praised a ruler, and al-Miqdad began to throw dust at him, and said: The Messenger of Allah ﷺ commanded us to throw dust upon the faces of those who shower too much praise.", "throw dust upon the faces of those who shower too much praise"),
      difficulty: 3,
      questions: [
        { q: "What did al-Miqdad throw at the man praising a ruler?", a: "Dust", wrong: ["Water", "Dates", "His sandal"], why: "He began to throw dust at him." },
        { q: "Whom did the Prophet ﷺ command dust for?", a: "Those who praise too much", wrong: ["Those who lie in trade", "Those who sleep in the masjid", "Those who beg"], why: "He ﷺ commanded dust for the faces of those who shower too much praise." },
        { q: "Which caliph was being praised when al-Miqdad threw pebbles?", a: "Uthman", wrong: ["Abu Bakr", "Umar", "Ali"], source: hadith("muslim", "3002b", "Hammam ibn al-Harith", "Sahih", "A man began to praise Uthman, and al-Miqdad sat upon his knees, and he was a bulky man, and began to throw pebbles at his face.", "and Miqdad sat upon his knee; and he was a bulky person and began to throw pebbles upon his"), why: "Hammam said a man began to praise Uthman, and al-Miqdad threw pebbles at him." },
        { q: "Al-Miqdad thanked the man for praising the ruler.", tf: false, why: "He threw dust, as the Prophet ﷺ had commanded." }
      ]
    },
    {
      slug: "do-not-wish-to-have-seen",
      title: "Do not wish you had been there",
      line: "Al-Miqdad told a man to thank Allah for being spared.",
      facts: ["A man wished he had seen the Prophet ﷺ", "Some who saw him ﷺ did not believe", "Thank Allah you were spared that trial"],
      source: siyar(1, 388, "Al-Miqdad ibn al-Aswad", "a post. When I came back, he said: How did you find leadership? I said: O Messenger of Allah, I came to think that all the people were my servants. By Allah, I will never take charge of any post as long as I live. Abu Rashid al-Hubrani said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims, sitting on one of the money-changers' chests, his body spilling over it, wanting to go out on a campaign. I said to him: Allah has excused you. He said: The surah of searching out, at-Tawbah, would not let us off: March out, light or heavy. Jubayr ibn Nufayr said: We sat with al-Miqdad one day, and a man passed by and said: Blessed are these two eyes that saw the Messenger of Allah ﷺ. By Allah, we wish we had seen what you saw. I listened and was surprised, for he had said nothing but good. Then al-Miqdad turned to him and said: What makes one of you wish to have been at a scene Allah kept him away from, not knowing how he would have been had he been there? By Allah, people were present with the Messenger of Allah ﷺ whom Allah threw on their faces into Hell, because they did not answer him or believe him. Do you not praise Allah, that you", "طوبى لهاتين العينين اللتين رأتا رسول الله -صلى الله عليه وسلم-"),
      difficulty: 4,
      questions: [
        { q: "What did the man wish, sitting with al-Miqdad?", a: "To have seen what he saw", wrong: ["To be rich like him", "To be a horseman", "To live in Hims"], source: siyar(1, 388, "Al-Miqdad ibn al-Aswad", "a post. When I came back, he said: How did you find leadership? I said: O Messenger of Allah, I came to think that all the people were my servants. By Allah, I will never take charge of any post as long as I live. Abu Rashid al-Hubrani said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims, sitting on one of the money-changers' chests, his body spilling over it, wanting to go out on a campaign. I said to him: Allah has excused you. He said: The surah of searching out, at-Tawbah, would not let us off: March out, light or heavy. Jubayr ibn Nufayr said: We sat with al-Miqdad one day, and a man passed by and said: Blessed are these two eyes that saw the Messenger of Allah ﷺ. By Allah, we wish we had seen what you saw. I listened and was surprised, for he had said nothing but good. Then al-Miqdad turned to him and said: What makes one of you wish to have been at a scene Allah kept him away from, not knowing how he would have been had he been there? By Allah, people were present with the Messenger of Allah ﷺ whom Allah threw on their faces into Hell, because they did not answer him or believe him. Do you not praise Allah, that you", "والله لوددنا أنا رأينا ما رأيت"), why: "He said: By Allah, we wish we had seen what you saw." },
        { q: "Why did al-Miqdad warn against that wish?", a: "No one knows how he would have been", wrong: ["The Prophet ﷺ forbade it", "It was only for the Ansar", "It would make him proud"], source: siyar(1, 388, "Al-Miqdad ibn al-Aswad", "a post. When I came back, he said: How did you find leadership? I said: O Messenger of Allah, I came to think that all the people were my servants. By Allah, I will never take charge of any post as long as I live. Abu Rashid al-Hubrani said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims, sitting on one of the money-changers' chests, his body spilling over it, wanting to go out on a campaign. I said to him: Allah has excused you. He said: The surah of searching out, at-Tawbah, would not let us off: March out, light or heavy. Jubayr ibn Nufayr said: We sat with al-Miqdad one day, and a man passed by and said: Blessed are these two eyes that saw the Messenger of Allah ﷺ. By Allah, we wish we had seen what you saw. I listened and was surprised, for he had said nothing but good. Then al-Miqdad turned to him and said: What makes one of you wish to have been at a scene Allah kept him away from, not knowing how he would have been had he been there? By Allah, people were present with the Messenger of Allah ﷺ whom Allah threw on their faces into Hell, because they did not answer him or believe him. Do you not praise Allah, that you", "لا يدري لو شهده كيف كان يكون فيه"), why: "He would not know how he would have been had he been there." },
        { q: "What should they thank Allah for, al-Miqdad said?", a: "Being spared the trial by others", wrong: ["Seeing the Prophet ﷺ", "Their great wealth", "Living in Madinah"], source: siyar(1, 389, "Al-Miqdad ibn al-Aswad", "know none but your Lord, believing in what your Prophet brought, and you were spared the trial by others? By Allah, the Prophet ﷺ was sent in the hardest state any prophet was sent, in a gap between prophets and in ignorance, when they saw no religion better than worshipping idols. Karimah bint al-Miqdad said: Al-Miqdad left in his will thirty-six thousand for al-Hasan and al-Husayn, and seven thousand dirhams for each of the Mothers of the Believers.", "مصدقين بما جاء به نبيكم، وقد كفيتم البلاء بغيركم"), why: "You know none but your Lord, believing, and you were spared the trial by others." },
        { q: "Jubayr ibn Nufayr was surprised at first by al-Miqdad's reply.", tf: true, source: siyar(1, 388, "Al-Miqdad ibn al-Aswad", "a post. When I came back, he said: How did you find leadership? I said: O Messenger of Allah, I came to think that all the people were my servants. By Allah, I will never take charge of any post as long as I live. Abu Rashid al-Hubrani said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims, sitting on one of the money-changers' chests, his body spilling over it, wanting to go out on a campaign. I said to him: Allah has excused you. He said: The surah of searching out, at-Tawbah, would not let us off: March out, light or heavy. Jubayr ibn Nufayr said: We sat with al-Miqdad one day, and a man passed by and said: Blessed are these two eyes that saw the Messenger of Allah ﷺ. By Allah, we wish we had seen what you saw. I listened and was surprised, for he had said nothing but good. Then al-Miqdad turned to him and said: What makes one of you wish to have been at a scene Allah kept him away from, not knowing how he would have been had he been there? By Allah, people were present with the Messenger of Allah ﷺ whom Allah threw on their faces into Hell, because they did not answer him or believe him. Do you not praise Allah, that you", "فاستمعت، فجعلت أعجب، ما قال إلا خيرا"), why: "Jubayr said: I was surprised, for the man had said nothing but good." }
      ]
    },
    {
      slug: "light-or-heavy",
      title: "March out, light or heavy",
      line: "Old and heavy in Hims, al-Miqdad still set out to fight.",
      facts: ["Abu Rashid met him in Hims", "He was old and heavy", "He recited: March out, light or heavy"],
      source: siyar(1, 388, "Al-Miqdad ibn al-Aswad", "a post. When I came back, he said: How did you find leadership? I said: O Messenger of Allah, I came to think that all the people were my servants. By Allah, I will never take charge of any post as long as I live. Abu Rashid al-Hubrani said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims, sitting on one of the money-changers' chests, his body spilling over it, wanting to go out on a campaign. I said to him: Allah has excused you. He said: The surah of searching out, at-Tawbah, would not let us off: March out, light or heavy. Jubayr ibn Nufayr said: We sat with al-Miqdad one day, and a man passed by and said: Blessed are these two eyes that saw the Messenger of Allah ﷺ. By Allah, we wish we had seen what you saw. I listened and was surprised, for he had said nothing but good. Then al-Miqdad turned to him and said: What makes one of you wish to have been at a scene Allah kept him away from, not knowing how he would have been had he been there? By Allah, people were present with the Messenger of Allah ﷺ whom Allah threw on their faces into Hell, because they did not answer him or believe him. Do you not praise Allah, that you", "فقال: أبت علينا سورة البحوث: {انفروا خفافا وثقالا}"),
      difficulty: 4,
      questions: [
        { q: "In which city did Abu Rashid find al-Miqdad ready to march?", a: "Hims", wrong: ["Makkah", "Basrah", "Ta'if"], why: "He came upon al-Miqdad in Hims, wanting to go on a campaign." },
        { q: "What was al-Miqdad sitting on?", a: "A money-changer's chest", wrong: ["A camel's saddle", "The minbar", "A palm trunk"], source: siyar(1, 388, "Al-Miqdad ibn al-Aswad", "a post. When I came back, he said: How did you find leadership? I said: O Messenger of Allah, I came to think that all the people were my servants. By Allah, I will never take charge of any post as long as I live. Abu Rashid al-Hubrani said: I came upon al-Miqdad, the horseman of the Messenger of Allah ﷺ, in Hims, sitting on one of the money-changers' chests, his body spilling over it, wanting to go out on a campaign. I said to him: Allah has excused you. He said: The surah of searching out, at-Tawbah, would not let us off: March out, light or heavy. Jubayr ibn Nufayr said: We sat with al-Miqdad one day, and a man passed by and said: Blessed are these two eyes that saw the Messenger of Allah ﷺ. By Allah, we wish we had seen what you saw. I listened and was surprised, for he had said nothing but good. Then al-Miqdad turned to him and said: What makes one of you wish to have been at a scene Allah kept him away from, not knowing how he would have been had he been there? By Allah, people were present with the Messenger of Allah ﷺ whom Allah threw on their faces into Hell, because they did not answer him or believe him. Do you not praise Allah, that you", "على تابوت من توابيت الصيارفة، قد أفضل عليها من عظمه، يريد الغزو"), why: "He sat on a money-changer's chest, his body spilling over it." },
        { q: "Abu Rashid said Allah has excused you. Al-Miqdad recited?", a: "March out, light or heavy", wrong: ["Allah does not burden a soul", "There is no blame on the sick", "Remain with those who stay"], why: "He said: The surah would not let us off: March out, light or heavy." },
        { q: "Al-Miqdad agreed his age excused him from going out.", tf: false, why: "He said the surah would not let them off: March out, light or heavy." }
      ]
    },
    {
      slug: "died-in-thirty-three",
      title: "Died in the year thirty-three",
      line: "Al-Miqdad lived about seventy years and lies in al-Baqi'.",
      facts: ["He died in the year 33", "Uthman prayed over him", "He left gifts for al-Hasan and al-Husayn"],
      source: siyar(1, 386, "Al-Miqdad ibn al-Aswad", "az-Zuhri, who adopted him. It is also said he was his servant, dark in colour, and he adopted him. It is also said that he shed blood among Kindah, fled to Makkah, and became an ally of al-Aswad. He was present at Badr and the battles, and it is established that he was on horseback on the day of Badr, while there is a difference about az-Zubayr that day. He has a number of hadiths. Those who narrated from him: Ali, Ibn Mas'ud, Ibn Abbas, Jubayr ibn Nufayr, Ibn Abi Layla, Hammam ibn al-Harith, Ubaydullah ibn Adi ibn al-Khiyar, and others. It is said he was brown, tall, with a large belly, much hair on his head, wide eyes, joined eyebrows, and a presence that made people respect him. He lived about seventy years. He died in the year thirty-three, and Uthman ibn Affan prayed over him, and his grave is in al-Baqi'. His hadith in the Six Books: one hadith in the Two Sahihs, and Muslim alone has four more.", "مات في سنة ثلاث وثلاثين، وصلى عليه عثمان بن عفان، وقبره بالبقيع"),
      difficulty: 4,
      questions: [
        { q: "In which year did al-Miqdad die?", a: "33 AH", wrong: ["11 AH", "20 AH", "60 AH"], why: "He died in the year thirty-three." },
        { q: "Who led the funeral prayer for al-Miqdad?", a: "Uthman ibn Affan", wrong: ["Abu Bakr", "Umar", "Mu'awiyah"], why: "Uthman ibn Affan prayed over him." },
        { q: "About how long did al-Miqdad live?", a: "About seventy years", wrong: ["About forty years", "About fifty years", "About a hundred years"], source: siyar(1, 386, "Al-Miqdad ibn al-Aswad", "az-Zuhri, who adopted him. It is also said he was his servant, dark in colour, and he adopted him. It is also said that he shed blood among Kindah, fled to Makkah, and became an ally of al-Aswad. He was present at Badr and the battles, and it is established that he was on horseback on the day of Badr, while there is a difference about az-Zubayr that day. He has a number of hadiths. Those who narrated from him: Ali, Ibn Mas'ud, Ibn Abbas, Jubayr ibn Nufayr, Ibn Abi Layla, Hammam ibn al-Harith, Ubaydullah ibn Adi ibn al-Khiyar, and others. It is said he was brown, tall, with a large belly, much hair on his head, wide eyes, joined eyebrows, and a presence that made people respect him. He lived about seventy years. He died in the year thirty-three, and Uthman ibn Affan prayed over him, and his grave is in al-Baqi'. His hadith in the Six Books: one hadith in the Two Sahihs, and Muslim alone has four more.", "عاش نحوا من سبعين سنة"), why: "He lived about seventy years." },
        { q: "Al-Miqdad left each Mother of the Believers seven thousand dirhams.", tf: true, source: siyar(1, 389, "Al-Miqdad ibn al-Aswad", "know none but your Lord, believing in what your Prophet brought, and you were spared the trial by others? By Allah, the Prophet ﷺ was sent in the hardest state any prophet was sent, in a gap between prophets and in ignorance, when they saw no religion better than worshipping idols. Karimah bint al-Miqdad said: Al-Miqdad left in his will thirty-six thousand for al-Hasan and al-Husayn, and seven thousand dirhams for each of the Mothers of the Believers.", "ولأمهات المؤمنين لكل واحدة بسبعة آلاف درهم"), why: "Karimah bint al-Miqdad said he left seven thousand dirhams for each of them." }
      ]
    }
  ]
};

const HAKIM: DeepUnit = {
  key: "hakim",
  topicId: "sahabah",
  branchId: "sahabi-hakim-ibn-hizam",
  branch: { title: "Hakim ibn Hizam", description: "A generous man of Quraysh, his good deeds before Islam, and the upper hand." },
  name: "Hakim ibn Hizam",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "born-in-the-kabah",
      title: "Born inside the Ka'bah",
      line: "Khadijah's nephew was born inside the Ka'bah, it is reported.",
      facts: ["His kunya was Abu Khalid", "Khadijah was his aunt", "Az-Zubayr was his cousin"],
      source: siyar(3, 46, "Hakim ibn Hizam", "Ibn Mandah said: Hakim was born inside the Ka'bah, and lived a hundred and twenty years. He died in the year fifty-four. Mus'ab ibn Uthman said: Hakim's mother went into the Ka'bah with some women, and labour came upon her, so a leather mat was brought when the birth hurried her, and she gave birth in the Ka'bah. Hakim was one of the chiefs of Quraysh. Az-Zubayr ibn Bakkar said: He was very brown and lean. Musnad Ahmad: Hakim ibn Hizam said: Muhammad ﷺ was the most beloved of people to me in the Jahiliyyah. When he was made a prophet and emigrated, Hakim attended the season of Hajj as a disbeliever, and found a robe of Dhu Yazan for sale, and bought it for fifty dinars to give to the Messenger of Allah. He brought it to him in Madinah and wanted him to take it as a gift, but he refused. Ubaydullah said: I think he said: We do not accept anything from the idolaters, but if you wish, for its price. So I gave it to him when he refused the gift.", "ولد حكيم في جوف الكعبة، وعاش مائة وعشرين سنة"),
      difficulty: 2,
      questions: [
        { q: "Where was Hakim ibn Hizam born, says Ibn Mandah?", a: "Inside the Ka'bah", wrong: ["In Ta'if", "In Madinah", "In the valley of Mina"], why: "Ibn Mandah said: Hakim was born inside the Ka'bah." },
        { q: "Hakim was the nephew of which Mother of the Believers?", a: "Khadijah", wrong: ["Aishah", "Umm Salamah", "Sawdah"], source: siyar(3, 44, "Hakim ibn Hizam", "Hakim ibn Hizam ibn Khuwaylid ibn Asad ibn Abd al-Uzza ibn Qusayy ibn Kilab, Abu Khalid al-Qurashi al-Asadi. He accepted Islam on the day of the Conquest, and his Islam was excellent. He fought at Hunayn and at-Ta'if. He was one of the nobles of Quraysh, and of its wise and honoured men. Khadijah was his aunt, and az-Zubayr was his cousin. His sons Hisham, who was a Companion, and Hizam narrated from him, as did Abdullah ibn al-Harith ibn Nawfal, Sa'id ibn al-Musayyib, Urwah and others. He came to Damascus as a trader. Ibrahim ibn al-Mundhir said: He lived a hundred and twenty years. He was born thirteen years before the Year of the Elephant.", "وكانت خديجة عمته، وكان الزبير ابن عمه"), why: "Khadijah was his aunt." },
        { q: "Which great Companion was Hakim's cousin?", a: "Az-Zubayr", wrong: ["Talhah", "Abu Ubaydah", "Sa'd ibn Abi Waqqas"], source: siyar(3, 44, "Hakim ibn Hizam", "Hakim ibn Hizam ibn Khuwaylid ibn Asad ibn Abd al-Uzza ibn Qusayy ibn Kilab, Abu Khalid al-Qurashi al-Asadi. He accepted Islam on the day of the Conquest, and his Islam was excellent. He fought at Hunayn and at-Ta'if. He was one of the nobles of Quraysh, and of its wise and honoured men. Khadijah was his aunt, and az-Zubayr was his cousin. His sons Hisham, who was a Companion, and Hizam narrated from him, as did Abdullah ibn al-Harith ibn Nawfal, Sa'id ibn al-Musayyib, Urwah and others. He came to Damascus as a trader. Ibrahim ibn al-Mundhir said: He lived a hundred and twenty years. He was born thirteen years before the Year of the Elephant.", "وكانت خديجة عمته، وكان الزبير ابن عمه"), why: "Az-Zubayr was his cousin." },
        { q: "Hakim was born thirteen years before the Year of the Elephant.", tf: true, source: siyar(3, 44, "Hakim ibn Hizam", "Hakim ibn Hizam ibn Khuwaylid ibn Asad ibn Abd al-Uzza ibn Qusayy ibn Kilab, Abu Khalid al-Qurashi al-Asadi. He accepted Islam on the day of the Conquest, and his Islam was excellent. He fought at Hunayn and at-Ta'if. He was one of the nobles of Quraysh, and of its wise and honoured men. Khadijah was his aunt, and az-Zubayr was his cousin. His sons Hisham, who was a Companion, and Hizam narrated from him, as did Abdullah ibn al-Harith ibn Nawfal, Sa'id ibn al-Musayyib, Urwah and others. He came to Damascus as a trader. Ibrahim ibn al-Mundhir said: He lived a hundred and twenty years. He was born thirteen years before the Year of the Elephant.", "وولد قبل عام الفيل بثلاث عشرة سنة"), why: "Adh-Dhahabi says he was born thirteen years before the Year of the Elephant." }
      ]
    },
    {
      slug: "trader-of-quraysh",
      title: "The trader of Quraysh",
      line: "He traded to Yemen and Sham and gave profit to the poor.",
      facts: ["He traded to Yemen and Sham", "He gave profits to the poor of his people", "He bought Zayd ibn Harithah for his aunt"],
      source: siyar(3, 47, "Hakim ibn Hizam", "In Ibn Salih's report there is more: He wore it, and I saw it on him on the minbar, and I have never seen anything more beautiful than him that day in it. Then he gave it to Usamah. Hakim said: I was a trader; I would go out to Yemen and come to Sham, and make great profits, and give them back to the poor of my people. At the market of Ukaz I bought Zayd ibn Harithah for my aunt for six hundred dirhams; when the Messenger of Allah ﷺ married her, she gave Zayd to him, and he freed him. No one would come to him asking to be carried in the path of Allah but that he carried him. Ibrahim ibn Hamzah said: When the idolaters of Quraysh besieged Banu Hashim in the valley, caravans of wheat would come to Hakim, and he would turn them toward the valley, then strike their backs so they went in to them, and they took what was on them.", "كنت تاجرا أخرج إلى اليمن وآتي الشام، فكنت أربح أرباحا كثيرة، فأعود على فقراء قومي"),
      difficulty: 2,
      questions: [
        { q: "To which two lands did Hakim travel to trade?", a: "Yemen and Sham", wrong: ["Egypt and Iraq", "Abyssinia and Persia", "India and Rome"], why: "He said: I would go out to Yemen and come to Sham." },
        { q: "What did Hakim do with his great profits?", a: "Gave them to his people's poor", wrong: ["Built a palace", "Bought more idols", "Hid them in the desert"], why: "He said: I would give them back to the poor of my people." },
        { q: "Whom did Hakim buy at the market of Ukaz for his aunt?", a: "Zayd ibn Harithah", wrong: ["Bilal", "Salman", "Suhayb"], source: siyar(3, 47, "Hakim ibn Hizam", "In Ibn Salih's report there is more: He wore it, and I saw it on him on the minbar, and I have never seen anything more beautiful than him that day in it. Then he gave it to Usamah. Hakim said: I was a trader; I would go out to Yemen and come to Sham, and make great profits, and give them back to the poor of my people. At the market of Ukaz I bought Zayd ibn Harithah for my aunt for six hundred dirhams; when the Messenger of Allah ﷺ married her, she gave Zayd to him, and he freed him. No one would come to him asking to be carried in the path of Allah but that he carried him. Ibrahim ibn Hamzah said: When the idolaters of Quraysh besieged Banu Hashim in the valley, caravans of wheat would come to Hakim, and he would turn them toward the valley, then strike their backs so they went in to them, and they took what was on them.", "وابتعت بسوق عكاظ زيد بن حارثة لعمتي بست مائة درهم"), why: "He bought Zayd ibn Harithah at Ukaz for six hundred dirhams." },
        { q: "Khadijah gave Zayd to the Prophet ﷺ, and he freed him.", tf: true, source: siyar(3, 47, "Hakim ibn Hizam", "In Ibn Salih's report there is more: He wore it, and I saw it on him on the minbar, and I have never seen anything more beautiful than him that day in it. Then he gave it to Usamah. Hakim said: I was a trader; I would go out to Yemen and come to Sham, and make great profits, and give them back to the poor of my people. At the market of Ukaz I bought Zayd ibn Harithah for my aunt for six hundred dirhams; when the Messenger of Allah ﷺ married her, she gave Zayd to him, and he freed him. No one would come to him asking to be carried in the path of Allah but that he carried him. Ibrahim ibn Hamzah said: When the idolaters of Quraysh besieged Banu Hashim in the valley, caravans of wheat would come to Hakim, and he would turn them toward the valley, then strike their backs so they went in to them, and they took what was on them.", "فلما تزوج بها رسول الله -صلى الله عليه وسلم - وهبته زيدا، فأعتقه"), why: "When he ﷺ married her, she gave Zayd to him, and he freed him." }
      ]
    },
    {
      slug: "counsel-at-fifteen",
      title: "In the council at fifteen",
      line: "Men entered Dar an-Nadwah at forty. Hakim entered at fifteen.",
      facts: ["Dar an-Nadwah was Quraysh's council house", "Men entered it at forty", "Hakim entered it at fifteen"],
      source: siyar(3, 50, "Hakim ibn Hizam", "house of an-Nadwah for counsel until he reached forty, except Hakim ibn Hizam, who entered it for counsel at fifteen. Abu Hazim said: We never heard that anyone in Madinah carried more people in the path of Allah than Hakim.", "إلا حكيم بن حزام، فإنه دخل للرأي وهو ابن خمس عشرة"),
      difficulty: 3,
      questions: [
        { q: "At what age did men usually enter Dar an-Nadwah for counsel?", a: "Forty", wrong: ["Fifteen", "Twenty", "Sixty"], source: siyar(3, 50, "Hakim ibn Hizam", "house of an-Nadwah for counsel until he reached forty, except Hakim ibn Hizam, who entered it for counsel at fifteen. Abu Hazim said: We never heard that anyone in Madinah carried more people in the path of Allah than Hakim.", "الندوة للرأي أحد حتى بلغ أربعين سنة"), why: "No one entered it for counsel until he reached forty." },
        { q: "How old was Hakim when he entered Dar an-Nadwah?", a: "Fifteen", wrong: ["Forty", "Ten", "Thirty"], why: "He entered it for counsel at fifteen." },
        { q: "Adh-Dhahabi describes Hakim as one of Quraysh's?", a: "Wise and honoured nobles", wrong: ["Poets", "Wrestlers", "Idol keepers"], source: siyar(3, 44, "Hakim ibn Hizam", "Hakim ibn Hizam ibn Khuwaylid ibn Asad ibn Abd al-Uzza ibn Qusayy ibn Kilab, Abu Khalid al-Qurashi al-Asadi. He accepted Islam on the day of the Conquest, and his Islam was excellent. He fought at Hunayn and at-Ta'if. He was one of the nobles of Quraysh, and of its wise and honoured men. Khadijah was his aunt, and az-Zubayr was his cousin. His sons Hisham, who was a Companion, and Hizam narrated from him, as did Abdullah ibn al-Harith ibn Nawfal, Sa'id ibn al-Musayyib, Urwah and others. He came to Damascus as a trader. Ibrahim ibn al-Mundhir said: He lived a hundred and twenty years. He was born thirteen years before the Year of the Elephant.", "وكان من أشراف قريش، وعقلائها، ونبلائها"), why: "He was one of the nobles of Quraysh, and its wise and honoured men." },
        { q: "Hakim was a great scholar of lineage.", tf: true, source: siyar(3, 51, "Hakim ibn Hizam", "Hakim ibn Hizam said: Never did I wake to find no one at my door with a need, but that I knew it was one of the calamities for which I ask Allah's reward. Al-Haytham, al-Mada'ini, Abu Ubayd and Khalifah said: He died in the year fifty-four. Hakim was a great scholar of lineage, wise in himself, of great standing. His hadiths number about forty. He has four hadiths in the Two Sahihs agreed upon by both.", "وكان حكيم علامة بالنسب، فقيه النفس، كبير الشأن"), why: "Adh-Dhahabi says Hakim was a great scholar of lineage, of great standing." }
      ]
    },
    {
      slug: "wheat-into-the-valley",
      title: "Wheat into the valley",
      line: "During the boycott, Hakim drove wheat to Banu Hashim.",
      facts: ["Quraysh besieged Banu Hashim in a valley", "Hakim's caravans brought wheat", "He drove the camels in to them"],
      source: siyar(3, 47, "Hakim ibn Hizam", "In Ibn Salih's report there is more: He wore it, and I saw it on him on the minbar, and I have never seen anything more beautiful than him that day in it. Then he gave it to Usamah. Hakim said: I was a trader; I would go out to Yemen and come to Sham, and make great profits, and give them back to the poor of my people. At the market of Ukaz I bought Zayd ibn Harithah for my aunt for six hundred dirhams; when the Messenger of Allah ﷺ married her, she gave Zayd to him, and he freed him. No one would come to him asking to be carried in the path of Allah but that he carried him. Ibrahim ibn Hamzah said: When the idolaters of Quraysh besieged Banu Hashim in the valley, caravans of wheat would come to Hakim, and he would turn them toward the valley, then strike their backs so they went in to them, and they took what was on them.", "كان مشركو قريش لما حصروا بني هاشم في الشعب، كان حكيم تأتيه العير بالحنطة"),
      difficulty: 3,
      questions: [
        { q: "Whom did Quraysh besiege in the valley?", a: "Banu Hashim", wrong: ["Banu Asad", "The Ansar", "Banu Thaqif"], why: "The idolaters of Quraysh besieged Banu Hashim in the valley." },
        { q: "What did Hakim's caravans carry to the valley?", a: "Wheat", wrong: ["Weapons", "Wine", "Silk"], why: "Caravans of wheat would come to Hakim." },
        { q: "How did Hakim get the camels into the valley?", a: "He struck their backs to send them in", wrong: ["He bribed the guards", "He dug a tunnel", "He came at Hajj"], why: "He turned them toward the valley, then struck their backs so they went in." },
        { q: "Hakim helped the besieged before he became Muslim.", tf: true, source: siyar(3, 44, "Hakim ibn Hizam", "Hakim ibn Hizam ibn Khuwaylid ibn Asad ibn Abd al-Uzza ibn Qusayy ibn Kilab, Abu Khalid al-Qurashi al-Asadi. He accepted Islam on the day of the Conquest, and his Islam was excellent. He fought at Hunayn and at-Ta'if. He was one of the nobles of Quraysh, and of its wise and honoured men. Khadijah was his aunt, and az-Zubayr was his cousin. His sons Hisham, who was a Companion, and Hizam narrated from him, as did Abdullah ibn al-Harith ibn Nawfal, Sa'id ibn al-Musayyib, Urwah and others. He came to Damascus as a trader. Ibrahim ibn al-Mundhir said: He lived a hundred and twenty years. He was born thirteen years before the Year of the Elephant.", "أسلم يوم الفتح، وحسن إسلامه"), why: "The boycott was in Makkah, and Hakim only accepted Islam at the Conquest." }
      ]
    },
    {
      slug: "the-robe-of-dhi-yazan",
      title: "The robe of Dhu Yazan",
      line: "Hakim loved the Prophet ﷺ, and brought him a king's robe.",
      facts: ["He bought it for fifty dinars", "The Prophet ﷺ took no gift from idolaters", "He paid its price and later gave it to Usamah"],
      source: siyar(3, 46, "Hakim ibn Hizam", "Ibn Mandah said: Hakim was born inside the Ka'bah, and lived a hundred and twenty years. He died in the year fifty-four. Mus'ab ibn Uthman said: Hakim's mother went into the Ka'bah with some women, and labour came upon her, so a leather mat was brought when the birth hurried her, and she gave birth in the Ka'bah. Hakim was one of the chiefs of Quraysh. Az-Zubayr ibn Bakkar said: He was very brown and lean. Musnad Ahmad: Hakim ibn Hizam said: Muhammad ﷺ was the most beloved of people to me in the Jahiliyyah. When he was made a prophet and emigrated, Hakim attended the season of Hajj as a disbeliever, and found a robe of Dhu Yazan for sale, and bought it for fifty dinars to give to the Messenger of Allah. He brought it to him in Madinah and wanted him to take it as a gift, but he refused. Ubaydullah said: I think he said: We do not accept anything from the idolaters, but if you wish, for its price. So I gave it to him when he refused the gift.", "فوجد حلة لذي يزن تباع؛ فاشتراها بخمسين دينارا ليهديها إلى رسول الله"),
      difficulty: 3,
      questions: [
        { q: "Hakim said who was most beloved to him in the Jahiliyyah?", a: "Muhammad ﷺ", wrong: ["Abu Jahl", "Abu Sufyan", "Umayyah"], source: siyar(3, 46, "Hakim ibn Hizam", "Ibn Mandah said: Hakim was born inside the Ka'bah, and lived a hundred and twenty years. He died in the year fifty-four. Mus'ab ibn Uthman said: Hakim's mother went into the Ka'bah with some women, and labour came upon her, so a leather mat was brought when the birth hurried her, and she gave birth in the Ka'bah. Hakim was one of the chiefs of Quraysh. Az-Zubayr ibn Bakkar said: He was very brown and lean. Musnad Ahmad: Hakim ibn Hizam said: Muhammad ﷺ was the most beloved of people to me in the Jahiliyyah. When he was made a prophet and emigrated, Hakim attended the season of Hajj as a disbeliever, and found a robe of Dhu Yazan for sale, and bought it for fifty dinars to give to the Messenger of Allah. He brought it to him in Madinah and wanted him to take it as a gift, but he refused. Ubaydullah said: I think he said: We do not accept anything from the idolaters, but if you wish, for its price. So I gave it to him when he refused the gift.", "الناس إلي في الجاهلية، فلما نبئ وهاجر"), why: "He said: Muhammad ﷺ was the most beloved of people to me in the Jahiliyyah." },
        { q: "How much did Hakim pay for the robe of Dhu Yazan?", a: "Fifty dinars", wrong: ["Five dinars", "Five hundred dinars", "A hundred camels"], why: "He bought it for fifty dinars to give to the Messenger of Allah." },
        { q: "Why did the Prophet ﷺ not take the robe as a gift?", a: "He took no gifts from idolaters", wrong: ["It was too costly", "It was silk", "He had a robe"], source: siyar(3, 46, "Hakim ibn Hizam", "Ibn Mandah said: Hakim was born inside the Ka'bah, and lived a hundred and twenty years. He died in the year fifty-four. Mus'ab ibn Uthman said: Hakim's mother went into the Ka'bah with some women, and labour came upon her, so a leather mat was brought when the birth hurried her, and she gave birth in the Ka'bah. Hakim was one of the chiefs of Quraysh. Az-Zubayr ibn Bakkar said: He was very brown and lean. Musnad Ahmad: Hakim ibn Hizam said: Muhammad ﷺ was the most beloved of people to me in the Jahiliyyah. When he was made a prophet and emigrated, Hakim attended the season of Hajj as a disbeliever, and found a robe of Dhu Yazan for sale, and bought it for fifty dinars to give to the Messenger of Allah. He brought it to him in Madinah and wanted him to take it as a gift, but he refused. Ubaydullah said: I think he said: We do not accept anything from the idolaters, but if you wish, for its price. So I gave it to him when he refused the gift.", "إنا لا نقبل من المشركين شيئا، ولكن إن شئت بالثمن"), why: "He said: We do not accept anything from the idolaters, but if you wish, for its price." },
        { q: "The Prophet ﷺ later gave the robe to Usamah.", tf: true, source: siyar(3, 47, "Hakim ibn Hizam", "In Ibn Salih's report there is more: He wore it, and I saw it on him on the minbar, and I have never seen anything more beautiful than him that day in it. Then he gave it to Usamah. Hakim said: I was a trader; I would go out to Yemen and come to Sham, and make great profits, and give them back to the poor of my people. At the market of Ukaz I bought Zayd ibn Harithah for my aunt for six hundred dirhams; when the Messenger of Allah ﷺ married her, she gave Zayd to him, and he freed him. No one would come to him asking to be carried in the path of Allah but that he carried him. Ibrahim ibn Hamzah said: When the idolaters of Quraysh besieged Banu Hashim in the valley, caravans of wheat would come to Hakim, and he would turn them toward the valley, then strike their backs so they went in to them, and they took what was on them.", "ثم أعطاها أسامة"), why: "He wore it on the minbar, then gave it to Usamah." }
      ]
    },
    {
      slug: "deeds-before-islam",
      title: "Good deeds before Islam",
      line: "Hakim asked: will I be rewarded for good I did before Islam?",
      facts: [
        "Before Islam he gave charity, freed slaves and kept family ties.",
        "He ﷺ said: you became Muslim with all that good.",
        "Islam kept the reward of his good deeds."
      ],
      source: hadith("bukhari", "1436", "Hakim bin Hizam", "Sahih", "Hakim said: Before Islam I used to give charity, free slaves and keep good ties with my relatives. Shall I be rewarded? The Prophet ﷺ said: You became Muslim with all those good deeds.", "You became Muslim with all those good deeds"),
      difficulty: 1,
      questions: [
        { q: "What did Hakim ask the Prophet ﷺ?", a: "If his good before Islam counted", wrong: ["If he could be a leader", "If he could leave Makkah", "If he could keep his idols"], why: "Shall I be rewarded for those deeds?" },
        { q: "What did he ﷺ answer?", a: "You became Muslim with all that good", wrong: ["It is all lost", "Only half counts", "Do them again"], why: "You became Muslim with all those good deeds." },
        { q: "Hakim kept good ties with his family before Islam.", tf: true, why: "He gave charity, freed slaves and kept family ties." }
      ]
    },
    {
      slug: "islam-at-the-conquest",
      title: "Islam at the Conquest",
      line: "Hakim became Muslim at the Conquest, and fought at Hunayn.",
      facts: ["He accepted Islam on the day of the Conquest", "He fought at Hunayn and at-Ta'if", "He was given a hundred camels at Hunayn"],
      source: siyar(3, 44, "Hakim ibn Hizam", "Hakim ibn Hizam ibn Khuwaylid ibn Asad ibn Abd al-Uzza ibn Qusayy ibn Kilab, Abu Khalid al-Qurashi al-Asadi. He accepted Islam on the day of the Conquest, and his Islam was excellent. He fought at Hunayn and at-Ta'if. He was one of the nobles of Quraysh, and of its wise and honoured men. Khadijah was his aunt, and az-Zubayr was his cousin. His sons Hisham, who was a Companion, and Hizam narrated from him, as did Abdullah ibn al-Harith ibn Nawfal, Sa'id ibn al-Musayyib, Urwah and others. He came to Damascus as a trader. Ibrahim ibn al-Mundhir said: He lived a hundred and twenty years. He was born thirteen years before the Year of the Elephant.", "أسلم يوم الفتح، وحسن إسلامه"),
      difficulty: 3,
      questions: [
        { q: "When did Hakim ibn Hizam accept Islam?", a: "On the day of the Conquest", wrong: ["Before the Hijrah", "At Badr", "At al-Hudaybiyah"], why: "He accepted Islam on the day of the Conquest, and his Islam was excellent." },
        { q: "Which battles did Hakim fight after becoming Muslim?", a: "Hunayn and at-Ta'if", wrong: ["Badr and Uhud", "Khaybar and Mu'tah", "The Trench and Tabuk"], source: siyar(3, 44, "Hakim ibn Hizam", "Hakim ibn Hizam ibn Khuwaylid ibn Asad ibn Abd al-Uzza ibn Qusayy ibn Kilab, Abu Khalid al-Qurashi al-Asadi. He accepted Islam on the day of the Conquest, and his Islam was excellent. He fought at Hunayn and at-Ta'if. He was one of the nobles of Quraysh, and of its wise and honoured men. Khadijah was his aunt, and az-Zubayr was his cousin. His sons Hisham, who was a Companion, and Hizam narrated from him, as did Abdullah ibn al-Harith ibn Nawfal, Sa'id ibn al-Musayyib, Urwah and others. He came to Damascus as a trader. Ibrahim ibn al-Mundhir said: He lived a hundred and twenty years. He was born thirteen years before the Year of the Elephant.", "وغزا حنينا والطائف"), why: "He fought at Hunayn and at-Ta'if." },
        { q: "How many camels was Hakim given from Hunayn's spoils?", a: "A hundred", wrong: ["Ten", "Forty", "A thousand"], source: siyar(3, 45, "Hakim ibn Hizam", "Ahmad ibn al-Barqi said: He was one of those whose hearts were won over; the Prophet ﷺ gave him a hundred camels from the spoils of Hunayn, as Ibn Ishaq mentioned. His children were Hisham, Khalid, Hizam, Abdullah, Yahya, Umm Sumayyah, Umm Amr and Umm Hisham. Al-Bukhari said in his Tarikh: He lived sixty years in Jahiliyyah and sixty in Islam. I say: He did not live in Islam more than forty-some years.", "أعطاه النبي -صلى الله عليه وسلم - من غنائم حنين مائة بعير"), why: "The Prophet ﷺ gave him a hundred camels from the spoils of Hunayn." },
        { q: "Hakim's Islam stayed weak to the end.", tf: false, why: "Adh-Dhahabi says his Islam was excellent." }
      ]
    },
    {
      slug: "the-upper-hand",
      title: "The upper hand",
      line: "The upper, giving hand is better than the lower hand.",
      facts: [
        "Hakim asked the Prophet ﷺ three times, and was given each time.",
        "He ﷺ said: wealth taken without greed is blessed.",
        "Hakim promised to never ask anyone again, and kept it."
      ],
      source: hadith("bukhari", "1472", "Urwah and Sa'id ibn al-Musayyib", "Sahih", "The Prophet ﷺ told Hakim: This wealth is like sweet fresh fruit; whoever takes it without greed is blessed in it. The upper hand is better than the lower hand. Hakim never took anything from anyone after that until he died.", "So Hakim never took anything from anybody after the Prophet"),
      difficulty: 3,
      questions: [
        { q: "Which hand is better, he ﷺ said?", a: "The upper, giving hand", wrong: ["The lower, taking hand", "The left hand", "Both are the same"], why: "The upper giving hand is better than the lower receiving hand." },
        { q: "What did Hakim do after that day?", a: "He never took from anyone again", wrong: ["He asked every day", "He became a beggar", "He left Islam"], why: "Hakim never took anything from anybody after the Prophet ﷺ till he died." },
        { q: "Wealth taken with greed is blessed.", tf: false, why: "Whoever takes it with greed is not blessed in it." }
      ]
    },
    {
      slug: "do-not-sell-what-you-do-not-have",
      title: "Do not sell what you do not have",
      line: "Hakim the trader asked how to sell, and learned a rule.",
      facts: ["Men asked Hakim for goods he did not own", "He asked the Prophet ﷺ about it", "He ﷺ said: do not sell what you do not possess"],
      source: hadith("abudawud", "3503", "Hakim ibn Hizam", "Sahih (Al-Albani)", "Hakim asked: Messenger of Allah, a man comes to me and wants me to sell him something which is not in my possession. Should I buy it for him from the market? He replied: Do not sell what you do not possess.", "a man comes to me and wants me to sell him something which is not in my possession"),
      difficulty: 3,
      questions: [
        { q: "What did men ask Hakim to sell them?", a: "Goods he did not yet own", wrong: ["Wine", "Idols", "Stolen camels"], why: "A man wants me to sell him something which is not in my possession." },
        { q: "What did the Prophet ﷺ tell Hakim?", a: "Do not sell what you do not possess", wrong: ["Sell it at half price", "Sell only to Muslims", "Sell it on credit"], why: "He replied: Do not sell what you do not possess." },
        { q: "Where did Hakim plan to buy the goods after selling?", a: "From the market", wrong: ["From Yemen", "From the spoils", "From his aunt"], why: "He asked: Should I buy it for him from the market?" },
        { q: "The Prophet ﷺ allowed Hakim to sell first and buy later.", tf: false, why: "He ﷺ said: Do not sell what you do not possess." }
      ]
    },
    {
      slug: "a-need-at-my-door",
      title: "A need at my door",
      line: "Hakim felt a morning without someone in need was a loss.",
      facts: ["He wanted the needy at his door", "He carried many in Allah's path", "He died in the year 54"],
      source: siyar(3, 51, "Hakim ibn Hizam", "Hakim ibn Hizam said: Never did I wake to find no one at my door with a need, but that I knew it was one of the calamities for which I ask Allah's reward. Al-Haytham, al-Mada'ini, Abu Ubayd and Khalifah said: He died in the year fifty-four. Hakim was a great scholar of lineage, wise in himself, of great standing. His hadiths number about forty. He has four hadiths in the Two Sahihs agreed upon by both.", "ما أصبحت وليس ببابي صاحب حاجة، إلا علمت أنها من المصائب التي أسأل الله الأجر عليها"),
      difficulty: 4,
      questions: [
        { q: "How did Hakim feel on a morning with no one in need at his door?", a: "It was a calamity", wrong: ["It was a rest", "It was a blessing", "It was a holiday"], why: "He said he knew it was one of the calamities for which he asked Allah's reward." },
        { q: "Abu Hazim said no one in Madinah did more of what than Hakim?", a: "Carrying people in Allah's path", wrong: ["Teaching the Quran", "Calling the adhan", "Judging disputes"], source: siyar(3, 50, "Hakim ibn Hizam", "house of an-Nadwah for counsel until he reached forty, except Hakim ibn Hizam, who entered it for counsel at fifteen. Abu Hazim said: We never heard that anyone in Madinah carried more people in the path of Allah than Hakim.", "ما بلغنا أنه كان بالمدينة أكثر حملا في سبيل الله من حكيم"), why: "No one in Madinah carried more people in the path of Allah than Hakim." },
        { q: "In which year did Hakim ibn Hizam die?", a: "54 AH", wrong: ["11 AH", "35 AH", "73 AH"], source: siyar(3, 51, "Hakim ibn Hizam", "Hakim ibn Hizam said: Never did I wake to find no one at my door with a need, but that I knew it was one of the calamities for which I ask Allah's reward. Al-Haytham, al-Mada'ini, Abu Ubayd and Khalifah said: He died in the year fifty-four. Hakim was a great scholar of lineage, wise in himself, of great standing. His hadiths number about forty. He has four hadiths in the Two Sahihs agreed upon by both.", "مات سنة أربع وخمسين"), why: "Al-Haytham, al-Mada'ini, Abu Ubayd and others said he died in the year fifty-four." },
        { q: "Hakim lived a hundred and twenty years.", tf: true, source: siyar(3, 44, "Hakim ibn Hizam", "Hakim ibn Hizam ibn Khuwaylid ibn Asad ibn Abd al-Uzza ibn Qusayy ibn Kilab, Abu Khalid al-Qurashi al-Asadi. He accepted Islam on the day of the Conquest, and his Islam was excellent. He fought at Hunayn and at-Ta'if. He was one of the nobles of Quraysh, and of its wise and honoured men. Khadijah was his aunt, and az-Zubayr was his cousin. His sons Hisham, who was a Companion, and Hizam narrated from him, as did Abdullah ibn al-Harith ibn Nawfal, Sa'id ibn al-Musayyib, Urwah and others. He came to Damascus as a trader. Ibrahim ibn al-Mundhir said: He lived a hundred and twenty years. He was born thirteen years before the Year of the Elephant.", "قال إبراهيم بن المنذر: عاش مائة وعشرين سنة"), why: "Ibrahim ibn al-Mundhir said: He lived a hundred and twenty years." }
      ]
    }
  ]
};

const SAID: DeepUnit = {
  key: "said-ibn-zayd",
  topicId: "sahabah",
  branchId: "sahabi-said-ibn-zayd",
  branch: { title: "Sa'id ibn Zayd", description: "His father who kept to Ibrahim's way before Islam, and a son who feared to take a span of land." },
  name: "Sa'id ibn Zayd",
  kind: "story",
  lessonType: "story",
  lessons: [
    {
      slug: "religion-of-ibrahim",
      title: "On the religion of Ibrahim",
      line: "Before Islam, Sa'id's father Zayd kept to the way of Ibrahim.",
      facts: [
        "Zayd ibn Amr stood with his back to the Ka'bah.",
        "He said: none of you, Quraysh, follows Ibrahim's religion but me.",
        "He saved baby girls whose fathers wanted to bury them."
      ],
      source: hadith("bukhari", "3828", "Asma bint Abi Bakr", "Sahih", "Asma said: I saw Zayd ibn Amr ibn Nufayl leaning against the Ka'bah, saying: O people of Quraysh, none of you is on the religion of Ibrahim except me. He used to save little girls, saying to a father: do not kill her, I will feed her for you.", "none amongst you is on the religion of Abraham except me"),
      difficulty: 1,
      questions: [
        { q: "Whose religion did Zayd ibn Amr follow?", a: "The religion of Ibrahim", wrong: ["The religion of Quraysh", "No religion", "The religion of Rome"], why: "None amongst you is on the religion of Abraham except me." },
        { q: "Whom did Zayd save?", a: "Baby girls", wrong: ["Captured soldiers", "Lost camels", "Trapped birds"], why: "He told the fathers: leave her, I will feed her for you." },
        { q: "Zayd ibn Amr was the father of Sa'id ibn Zayd.", tf: true, why: "Sa'id ibn Zayd ibn Amr ibn Nufayl was his son." }
      ]
    },
    {
      slug: "allahs-name",
      title: "Only in Allah's name",
      line: "Zayd ate only meat over which Allah's name was said.",
      facts: [
        "Quraysh sacrificed animals in the names of their idols.",
        "Zayd said: Allah made the sheep and sent it rain and grass.",
        "So why sacrifice it in any name but His?"
      ],
      source: hadith("bukhari", "3826", "Abdullah ibn Umar", "Sahih", "Zayd ibn Amr said: I do not eat what you slaughter in the name of your idols. I eat only that on which Allah's name has been mentioned. Allah created the sheep, sent water from the sky for it, and grew grass for it.", "Allah has created the sheep and He has sent the water for it from the sky"),
      difficulty: 2,
      questions: [
        { q: "What meat did Zayd refuse to eat?", a: "Meat offered to idols", wrong: ["All meat", "Camel meat", "Fish"], why: "He ate none but that over which Allah's name was said." },
        { q: "Who did Zayd say made the sheep and its grass?", a: "Allah", wrong: ["The idols", "The shepherds", "No one"], why: "Allah has created the sheep and sent the water and grown the grass." },
        { q: "Zayd lived before the revelation came to the Prophet ﷺ.", tf: true, why: "They met in Baldah before any revelation came." }
      ]
    },
    {
      slug: "one-of-the-ten",
      title: "One of the ten promised Paradise",
      line: "Abu al-A'war of Banu Adi, a forerunner promised Paradise.",
      facts: ["His kunya was Abu al-A'war", "He was of Banu Adi of Quraysh", "He was one of the ten promised Paradise"],
      source: siyar(1, 124, "Sa'id ibn Zayd", "Sa'id ibn Zayd ibn Amr ibn Nufayl ibn Abd al-Uzza ibn Riyah ibn Qurt ibn Razah ibn Adi ibn Ka'b ibn Lu'ayy ibn Ghalib, Abu al-A'war, al-Qurashi, al-Adawi. One of the ten who were promised Paradise, one of the first forerunners and the people of Badr, and one of those with whom Allah is pleased and who are pleased with Him. He was present at the battles with the Messenger of Allah ﷺ, and he was at the siege of Damascus and its conquest, and Abu Ubaydah ibn al-Jarrah appointed him", "أحد العشرة المشهود لهم بالجنة، ومن السابقين الأولين البدريين"),
      difficulty: 2,
      questions: [
        { q: "What was Sa'id ibn Zayd's kunya?", a: "Abu al-A'war", wrong: ["Abu Hafs", "Abu Abdullah", "Abu Yahya"], source: siyar(1, 124, "Sa'id ibn Zayd", "Sa'id ibn Zayd ibn Amr ibn Nufayl ibn Abd al-Uzza ibn Riyah ibn Qurt ibn Razah ibn Adi ibn Ka'b ibn Lu'ayy ibn Ghalib, Abu al-A'war, al-Qurashi, al-Adawi. One of the ten who were promised Paradise, one of the first forerunners and the people of Badr, and one of those with whom Allah is pleased and who are pleased with Him. He was present at the battles with the Messenger of Allah ﷺ, and he was at the siege of Damascus and its conquest, and Abu Ubaydah ibn al-Jarrah appointed him", "أبو الأعور، القرشي، العدوي"), why: "Adh-Dhahabi gives his kunya as Abu al-A'war, al-Qurashi, al-Adawi." },
        { q: "Which clan of Quraysh was Sa'id ibn Zayd from?", a: "Banu Adi", wrong: ["Banu Hashim", "Banu Taym", "Banu Umayyah"], source: siyar(1, 124, "Sa'id ibn Zayd", "Sa'id ibn Zayd ibn Amr ibn Nufayl ibn Abd al-Uzza ibn Riyah ibn Qurt ibn Razah ibn Adi ibn Ka'b ibn Lu'ayy ibn Ghalib, Abu al-A'war, al-Qurashi, al-Adawi. One of the ten who were promised Paradise, one of the first forerunners and the people of Badr, and one of those with whom Allah is pleased and who are pleased with Him. He was present at the battles with the Messenger of Allah ﷺ, and he was at the siege of Damascus and its conquest, and Abu Ubaydah ibn al-Jarrah appointed him", "أبو الأعور، القرشي، العدوي"), why: "He was al-Adawi, of Banu Adi ibn Ka'b, the clan of Umar." },
        { q: "Sa'id ibn Zayd was one of how many promised Paradise by name?", a: "Ten", wrong: ["Three", "Seven", "Forty"], why: "He was one of the ten who were promised Paradise." },
        { q: "Adh-Dhahabi counts Sa'id among those Allah is pleased with.", tf: true, source: siyar(1, 124, "Sa'id ibn Zayd", "Sa'id ibn Zayd ibn Amr ibn Nufayl ibn Abd al-Uzza ibn Riyah ibn Qurt ibn Razah ibn Adi ibn Ka'b ibn Lu'ayy ibn Ghalib, Abu al-A'war, al-Qurashi, al-Adawi. One of the ten who were promised Paradise, one of the first forerunners and the people of Badr, and one of those with whom Allah is pleased and who are pleased with Him. He was present at the battles with the Messenger of Allah ﷺ, and he was at the siege of Damascus and its conquest, and Abu Ubaydah ibn al-Jarrah appointed him", "ومن الذين رضي الله عنهم ورضوا عنه"), why: "He calls him one of those with whom Allah is pleased and who are pleased with Him." }
      ]
    },
    {
      slug: "before-dar-al-arqam",
      title: "Muslim before Dar al-Arqam",
      line: "Sa'id believed early, and his wife was Umar's sister Fatimah.",
      facts: ["He became Muslim before Dar al-Arqam", "His wife was his cousin Fatimah", "Fatimah was Umar's sister"],
      source: siyar(1, 136, "Sa'id ibn Zayd", "His wife was his cousin Fatimah, the sister of Umar ibn al-Khattab. Sa'id accepted Islam before the Prophet ﷺ entered the house of al-Arqam. Ibn Sa'd mentioned from al-Waqidi from his men: When the Messenger of Allah ﷺ awaited the arrival of the caravan of Quraysh from Sham, he sent Talhah and Sa'id ibn Zayd ten days before he left Madinah to find news of the caravan. They reached al-Hawra' and stayed there until the caravan passed them, and it went along the coast. News reached the Prophet of Allah before", "أسلم سعيد قبل دخول النبي -صلى الله عليه وسلم- دار الأرقم"),
      difficulty: 2,
      questions: [
        { q: "When did Sa'id ibn Zayd accept Islam?", a: "Before Dar al-Arqam", wrong: ["After the Hijrah", "At the conquest of Makkah", "After Badr"], why: "He accepted Islam before the Prophet ﷺ entered the house of al-Arqam." },
        { q: "Who was Sa'id ibn Zayd's wife?", a: "Fatimah bint al-Khattab", wrong: ["Asma bint Abi Bakr", "Umm Kulthum bint Uqbah", "Hafsah bint Umar"], source: siyar(1, 136, "Sa'id ibn Zayd", "His wife was his cousin Fatimah, the sister of Umar ibn al-Khattab. Sa'id accepted Islam before the Prophet ﷺ entered the house of al-Arqam. Ibn Sa'd mentioned from al-Waqidi from his men: When the Messenger of Allah ﷺ awaited the arrival of the caravan of Quraysh from Sham, he sent Talhah and Sa'id ibn Zayd ten days before he left Madinah to find news of the caravan. They reached al-Hawra' and stayed there until the caravan passed them, and it went along the coast. News reached the Prophet of Allah before", "وامرأته: هي ابنة عمه فاطمة، أخت عمر بن الخطاب"), why: "His wife was his cousin Fatimah, the sister of Umar ibn al-Khattab." },
        { q: "Sa'id's wife Fatimah was the sister of?", a: "Umar ibn al-Khattab", wrong: ["Abu Bakr", "Uthman ibn Affan", "Khalid ibn al-Walid"], source: siyar(1, 136, "Sa'id ibn Zayd", "His wife was his cousin Fatimah, the sister of Umar ibn al-Khattab. Sa'id accepted Islam before the Prophet ﷺ entered the house of al-Arqam. Ibn Sa'd mentioned from al-Waqidi from his men: When the Messenger of Allah ﷺ awaited the arrival of the caravan of Quraysh from Sham, he sent Talhah and Sa'id ibn Zayd ten days before he left Madinah to find news of the caravan. They reached al-Hawra' and stayed there until the caravan passed them, and it went along the coast. News reached the Prophet of Allah before", "وامرأته: هي ابنة عمه فاطمة، أخت عمر بن الخطاب"), why: "Fatimah was the sister of Umar ibn al-Khattab." },
        { q: "Sa'id's wife Fatimah was also his cousin.", tf: true, source: siyar(1, 136, "Sa'id ibn Zayd", "His wife was his cousin Fatimah, the sister of Umar ibn al-Khattab. Sa'id accepted Islam before the Prophet ﷺ entered the house of al-Arqam. Ibn Sa'd mentioned from al-Waqidi from his men: When the Messenger of Allah ﷺ awaited the arrival of the caravan of Quraysh from Sham, he sent Talhah and Sa'id ibn Zayd ten days before he left Madinah to find news of the caravan. They reached al-Hawra' and stayed there until the caravan passed them, and it went along the coast. News reached the Prophet of Allah before", "وامرأته: هي ابنة عمه فاطمة، أخت عمر بن الخطاب"), why: "She was ibnat ammihi, the daughter of his uncle." }
      ]
    },
    {
      slug: "scouts-before-badr",
      title: "The two scouts before Badr",
      line: "Sa'id and Talhah watched for the caravan while Badr was fought.",
      facts: ["He and Talhah went out ten days early", "They waited at al-Hawra' for the caravan", "They were given a share of Badr"],
      source: siyar(1, 136, "Sa'id ibn Zayd", "His wife was his cousin Fatimah, the sister of Umar ibn al-Khattab. Sa'id accepted Islam before the Prophet ﷺ entered the house of al-Arqam. Ibn Sa'd mentioned from al-Waqidi from his men: When the Messenger of Allah ﷺ awaited the arrival of the caravan of Quraysh from Sham, he sent Talhah and Sa'id ibn Zayd ten days before he left Madinah to find news of the caravan. They reached al-Hawra' and stayed there until the caravan passed them, and it went along the coast. News reached the Prophet of Allah before", "بعث طلحة وسعيد بن زيد قبل خروجه من المدينة بعشر، يتحسسان خبر العير"),
      difficulty: 3,
      questions: [
        { q: "Whom did the Prophet ﷺ send with Sa'id to watch for the caravan?", a: "Talhah", wrong: ["Az-Zubayr", "Abu Ubaydah", "Sa'd ibn Abi Waqqas"], why: "He ﷺ sent Talhah and Sa'id ibn Zayd to find news of the caravan." },
        { q: "How many days before leaving Madinah did he ﷺ send them?", a: "Ten", wrong: ["Two", "Thirty", "Forty"], why: "He sent them ten days before he left Madinah." },
        { q: "Where did Sa'id and Talhah wait for the caravan?", a: "Al-Hawra'", wrong: ["Al-Jabiyah", "Tabuk", "Hunayn"], source: siyar(1, 136, "Sa'id ibn Zayd", "His wife was his cousin Fatimah, the sister of Umar ibn al-Khattab. Sa'id accepted Islam before the Prophet ﷺ entered the house of al-Arqam. Ibn Sa'd mentioned from al-Waqidi from his men: When the Messenger of Allah ﷺ awaited the arrival of the caravan of Quraysh from Sham, he sent Talhah and Sa'id ibn Zayd ten days before he left Madinah to find news of the caravan. They reached al-Hawra' and stayed there until the caravan passed them, and it went along the coast. News reached the Prophet of Allah before", "فبلغا الحوراء، فلم يزالا مقيمين هناك حتى مرت بهم العير"), why: "They reached al-Hawra' and stayed there until the caravan passed." },
        { q: "The Prophet ﷺ gave Sa'id and Talhah their share and reward of Badr.", tf: true, source: siyar(1, 137, "Sa'id ibn Zayd", "they came, so he called his Companions and went out after the caravan, but it went along the coast. Talhah and Sa'id returned to tell him, and reached Madinah on the day of the battle, so they set out to meet him. The Messenger of Allah ﷺ gave them their share and their reward. Sa'id was present at Uhud, the Trench, al-Hudaybiyah and the other battles. Abdullah ibn Ahmad said: I asked my father about testifying that Abu Bakr and Umar are in Paradise. He said: Yes, go to the hadith of Sa'id ibn Zayd.", "وضرب لهما رسول الله -صلى الله عليه وسلم- بسهمهما وأجورهما"), why: "They missed the fighting on his errand, so he ﷺ gave them their share and reward." }
      ]
    },
    {
      slug: "every-battle-after",
      title: "Uhud, the Trench and al-Hudaybiyah",
      line: "Sa'id stood at every battle after Badr with the Prophet ﷺ.",
      facts: ["He was at Uhud and the Trench", "He was at al-Hudaybiyah", "Imam Ahmad pointed to his hadith of the ten"],
      source: siyar(1, 137, "Sa'id ibn Zayd", "they came, so he called his Companions and went out after the caravan, but it went along the coast. Talhah and Sa'id returned to tell him, and reached Madinah on the day of the battle, so they set out to meet him. The Messenger of Allah ﷺ gave them their share and their reward. Sa'id was present at Uhud, the Trench, al-Hudaybiyah and the other battles. Abdullah ibn Ahmad said: I asked my father about testifying that Abu Bakr and Umar are in Paradise. He said: Yes, go to the hadith of Sa'id ibn Zayd.", "وشهد سعيد أحدا، والخندق، والحديبية، والمشاهد"),
      difficulty: 3,
      questions: [
        { q: "Which treaty journey was Sa'id ibn Zayd present at?", a: "Al-Hudaybiyah", wrong: ["Ta'if", "Mu'tah", "The Farewell Hajj only"], why: "He was present at Uhud, the Trench, al-Hudaybiyah and the other battles." },
        { q: "Which battle defending Madinah was Sa'id at?", a: "The Trench", wrong: ["Mu'tah", "Yarmuk", "Al-Qadisiyyah"], why: "He was at Uhud, the Trench, al-Hudaybiyah and the battles." },
        { q: "To prove Abu Bakr and Umar are in Paradise, Imam Ahmad said go to?", a: "The hadith of Sa'id ibn Zayd", wrong: ["The hadith of Abu Hurayrah", "The book of al-Waqidi", "The poem of Hassan"], source: siyar(1, 137, "Sa'id ibn Zayd", "they came, so he called his Companions and went out after the caravan, but it went along the coast. Talhah and Sa'id returned to tell him, and reached Madinah on the day of the battle, so they set out to meet him. The Messenger of Allah ﷺ gave them their share and their reward. Sa'id was present at Uhud, the Trench, al-Hudaybiyah and the other battles. Abdullah ibn Ahmad said: I asked my father about testifying that Abu Bakr and Umar are in Paradise. He said: Yes, go to the hadith of Sa'id ibn Zayd.", "فقال: نعم، اذهب إلى حديث سعيد بن زيد"), why: "Ahmad said: Yes, go to the hadith of Sa'id ibn Zayd." },
        { q: "Sa'id ibn Zayd was present at the battle of Uhud.", tf: true, why: "Adh-Dhahabi says Sa'id was present at Uhud." }
      ]
    },
    {
      slug: "first-over-damascus",
      title: "The first governor of Damascus",
      line: "Abu Ubaydah made Sa'id the first Muslim to govern Damascus.",
      facts: ["He was at the siege and conquest of Damascus", "Abu Ubaydah made him its governor", "He was the first of the Ummah to govern it"],
      source: siyar(1, 125, "Sa'id ibn Zayd", "over it, so he was the first of this Ummah to govern Damascus as deputy. He has a few hadiths: two in the Two Sahihs, and one more in al-Bukhari alone. Those who narrated from him: Ibn Umar, Abu at-Tufayl, Amr ibn Hurayth, Zirr ibn Hubaysh, Abu Uthman an-Nahdi, Urwah ibn az-Zubayr, Abdullah ibn Zalim, Abu Salamah ibn Abd ar-Rahman, and others.", "فهو أول من عمل نيابة دمشق من هذه الأمة"),
      difficulty: 3,
      questions: [
        { q: "Which city did Sa'id govern after its conquest?", a: "Damascus", wrong: ["Kufah", "Basrah", "Jerusalem"], source: siyar(1, 124, "Sa'id ibn Zayd", "Sa'id ibn Zayd ibn Amr ibn Nufayl ibn Abd al-Uzza ibn Riyah ibn Qurt ibn Razah ibn Adi ibn Ka'b ibn Lu'ayy ibn Ghalib, Abu al-A'war, al-Qurashi, al-Adawi. One of the ten who were promised Paradise, one of the first forerunners and the people of Badr, and one of those with whom Allah is pleased and who are pleased with Him. He was present at the battles with the Messenger of Allah ﷺ, and he was at the siege of Damascus and its conquest, and Abu Ubaydah ibn al-Jarrah appointed him", "وشهد حصار دمشق، وفتحها"), why: "He was at the siege and conquest of Damascus, then governed it." },
        { q: "Who appointed Sa'id over Damascus?", a: "Abu Ubaydah ibn al-Jarrah", wrong: ["Khalid ibn al-Walid", "Amr ibn al-As", "Mu'adh ibn Jabal"], source: siyar(1, 125, "Sa'id ibn Zayd", "over it, so he was the first of this Ummah to govern Damascus as deputy. He has a few hadiths: two in the Two Sahihs, and one more in al-Bukhari alone. Those who narrated from him: Ibn Umar, Abu at-Tufayl, Amr ibn Hurayth, Zirr ibn Hubaysh, Abu Uthman an-Nahdi, Urwah ibn az-Zubayr, Abdullah ibn Zalim, Abu Salamah ibn Abd ar-Rahman, and others.", "عليها أبو عبيدة بن الجراح، فهو أول من عمل نيابة دمشق من هذه الأمة"), why: "Abu Ubaydah ibn al-Jarrah appointed him over it." },
        { q: "How many of Sa'id's hadiths are in both Sahihs together?", a: "Two", wrong: ["Twenty", "Forty", "None"], source: siyar(1, 125, "Sa'id ibn Zayd", "over it, so he was the first of this Ummah to govern Damascus as deputy. He has a few hadiths: two in the Two Sahihs, and one more in al-Bukhari alone. Those who narrated from him: Ibn Umar, Abu at-Tufayl, Amr ibn Hurayth, Zirr ibn Hubaysh, Abu Uthman an-Nahdi, Urwah ibn az-Zubayr, Abdullah ibn Zalim, Abu Salamah ibn Abd ar-Rahman, and others.", "وله أحاديث يسيرة: فله حديثان في (الصحيحين)"), why: "He has a few hadiths: two in the Two Sahihs, and one more in al-Bukhari alone." },
        { q: "Sa'id was the first of this Ummah to govern Damascus.", tf: true, why: "He was the first of this Ummah to govern Damascus as deputy." }
      ]
    },
    {
      slug: "left-out-of-the-shura",
      title: "Left out of the Shura",
      line: "Umar left his own cousin out of the Shura, for Allah's sake.",
      facts: ["Sa'id fit the rank of the Shura", "He was Umar's cousin and brother-in-law", "Umar left him out to avoid any favour"],
      source: siyar(1, 138, "Sa'id ibn Zayd", "I say: Sa'id was not below the rank of the people of the Shura in early Islam and in standing. Umar left him out only so that there would be no trace of favour for himself in it, because he was his brother-in-law and his cousin. Had he named him among the people of the Shura, a man of bias would have said: he favoured his cousin. So he left out his own son and his kin. So let deeds be like this, for Allah.", "لم يكن سعيدا متأخرا عن رتبة أهل الشورى في السابقة والجلالة"),
      difficulty: 4,
      questions: [
        { q: "Why did Umar leave Sa'id out of the Shura?", a: "To avoid any trace of favour", wrong: ["Sa'id was too young", "Sa'id refused to come", "Sa'id was in Damascus"], source: siyar(1, 138, "Sa'id ibn Zayd", "I say: Sa'id was not below the rank of the people of the Shura in early Islam and in standing. Umar left him out only so that there would be no trace of favour for himself in it, because he was his brother-in-law and his cousin. Had he named him among the people of the Shura, a man of bias would have said: he favoured his cousin. So he left out his own son and his kin. So let deeds be like this, for Allah.", "وإنما تركه عمر -رضي الله عنه- لئلا يبقى له فيه شائبة حظ"), why: "Umar left him out so there would be no trace of favour for himself in it." },
        { q: "What was Sa'id to Umar?", a: "His cousin and brother-in-law", wrong: ["His son", "His uncle", "His freed slave"], why: "Adh-Dhahabi says Sa'id was Umar's brother-in-law and his cousin." },
        { q: "Whom else did Umar leave out of the Shura, says adh-Dhahabi?", a: "His own son and kin", wrong: ["All of the Ansar", "Abd ar-Rahman ibn Awf", "Uthman"], source: siyar(1, 138, "Sa'id ibn Zayd", "I say: Sa'id was not below the rank of the people of the Shura in early Islam and in standing. Umar left him out only so that there would be no trace of favour for himself in it, because he was his brother-in-law and his cousin. Had he named him among the people of the Shura, a man of bias would have said: he favoured his cousin. So he left out his own son and his kin. So let deeds be like this, for Allah.", "فأخرج منها ولده وعصبته"), why: "He left out his own son and his kin." },
        { q: "Sa'id was below the people of the Shura in rank.", tf: false, why: "Adh-Dhahabi says Sa'id was not below them in early Islam and standing." }
      ]
    },
    {
      slug: "a-span-of-land",
      title: "A span of land",
      line: "Sa'id said: how could I take her land? I heard the warning.",
      facts: [
        "A woman named Arwa claimed Sa'id took some of her land.",
        "He said he heard the Prophet ﷺ warn about it.",
        "Whoever takes a span of land unjustly carries it from seven earths."
      ],
      source: hadith("bukhari", "3198", "Sa'id ibn Zayd", "Sahih", "When Arwa claimed he took her land, Sa'id said: How could I? I heard the Prophet ﷺ say: If anyone takes a span of land unjustly, his neck will be encircled with it down seven earths on the Day of Resurrection.", "If anyone takes a span of land unjustly, his neck will be encircled with it down seven earths"),
      difficulty: 3,
      questions: [
        { q: "What was Sa'id accused of?", a: "Taking a woman's land", wrong: ["Stealing a camel", "Missing a battle", "Telling a lie"], why: "Arwa claimed he had taken her land." },
        { q: "What happens to one who takes a span of land unjustly?", a: "It is put around his neck from seven earths", wrong: ["Nothing at all", "He pays a small fine", "He only loses the land"], why: "His neck will be encircled with it down seven earths." },
        { q: "Sa'id said he would never take someone's land unjustly.", tf: true, why: "How should I deprive her of her right? I heard the warning." }
      ]
    },
    {
      slug: "ibn-umar-at-al-aqiq",
      title: "Ibn Umar hurries to al-Aqiq",
      line: "When Sa'id fell ill, Ibn Umar rode out to him at al-Aqiq.",
      facts: ["Ibn Umar was called to him on a Friday", "He went to Sa'id at al-Aqiq", "Ibn Umar scented him with musk"],
      source: siyar(1, 139, "Sa'id ibn Zayd", "Ibn Umar was called for help to Sa'id ibn Zayd on a Friday, after the day had risen, so Ibn Umar went to him at al-Aqiq and left the Friday prayer. Al-Bukhari recorded it. Nafi said: Sa'id ibn Zayd died, and he had been ill with his stomach,", "فأتاه ابن عمر بالعقيق، وترك الجمعة"),
      difficulty: 4,
      questions: [
        { q: "On which day was Ibn Umar called to Sa'id?", a: "Friday", wrong: ["Monday", "The day of Eid", "The day of Arafah"], source: siyar(1, 139, "Sa'id ibn Zayd", "Ibn Umar was called for help to Sa'id ibn Zayd on a Friday, after the day had risen, so Ibn Umar went to him at al-Aqiq and left the Friday prayer. Al-Bukhari recorded it. Nafi said: Sa'id ibn Zayd died, and he had been ill with his stomach,", "أنه استصرخ على سعيد بن زيد يوم الجمعة"), why: "He was called for help to Sa'id ibn Zayd on a Friday." },
        { q: "Where was Sa'id when Ibn Umar came to him?", a: "Al-Aqiq", wrong: ["Damascus", "Kufah", "Quba"], why: "Ibn Umar went to him at al-Aqiq." },
        { q: "What scent did Ibn Umar use for Sa'id's body?", a: "Musk", wrong: ["Rose water", "Saffron", "Aloe wood smoke"], source: siyar(1, 140, "Sa'id ibn Zayd", "and Sa'id's mother said to Abdullah ibn Umar: Will you scent him with musk? He said: What scent is better than musk? So she handed him musk. Aishah bint Sa'd said: Sa'id ibn Zayd died at al-Aqiq, and Sa'd ibn Abi Waqqas washed him and shrouded him and went out with him. Al-Waqidi said: Sa'id ibn Zayd died in the year fifty-one, aged seventy and some years, and was buried in Madinah; Sa'd and Ibn Umar went down into his grave. Al-Waqidi said: Sa'id was a brown, tall man with much hair.", "فقال: وأي طيب أطيب من المسك"), why: "He said: What scent is better than musk?" },
        { q: "Sa'd ibn Abi Waqqas washed and shrouded Sa'id ibn Zayd.", tf: true, source: siyar(1, 140, "Sa'id ibn Zayd", "and Sa'id's mother said to Abdullah ibn Umar: Will you scent him with musk? He said: What scent is better than musk? So she handed him musk. Aishah bint Sa'd said: Sa'id ibn Zayd died at al-Aqiq, and Sa'd ibn Abi Waqqas washed him and shrouded him and went out with him. Al-Waqidi said: Sa'id ibn Zayd died in the year fifty-one, aged seventy and some years, and was buried in Madinah; Sa'd and Ibn Umar went down into his grave. Al-Waqidi said: Sa'id was a brown, tall man with much hair.", "فغسله سعد بن أبي وقاص وكفنه، وخرج معه"), why: "Aishah bint Sa'd said her father washed him, shrouded him and went out with him." }
      ]
    },
    {
      slug: "died-in-fifty-one",
      title: "Died in the year fifty-one",
      line: "Sa'id died past seventy, and Sa'd and Ibn Umar buried him.",
      facts: ["He died in the year 51", "He was seventy and some years old", "He was tall and brown with much hair"],
      source: siyar(1, 140, "Sa'id ibn Zayd", "and Sa'id's mother said to Abdullah ibn Umar: Will you scent him with musk? He said: What scent is better than musk? So she handed him musk. Aishah bint Sa'd said: Sa'id ibn Zayd died at al-Aqiq, and Sa'd ibn Abi Waqqas washed him and shrouded him and went out with him. Al-Waqidi said: Sa'id ibn Zayd died in the year fifty-one, aged seventy and some years, and was buried in Madinah; Sa'd and Ibn Umar went down into his grave. Al-Waqidi said: Sa'id was a brown, tall man with much hair.", "توفي سعيد بن زيد سنة إحدى وخمسين، وهو ابن بضع وسبعين سنة"),
      difficulty: 4,
      questions: [
        { q: "In which year did Sa'id ibn Zayd die, per al-Waqidi?", a: "51 AH", wrong: ["23 AH", "35 AH", "73 AH"], why: "Al-Waqidi said he died in the year fifty-one." },
        { q: "How old was Sa'id ibn Zayd when he died?", a: "Seventy and some years", wrong: ["Forty", "Fifty", "A hundred"], why: "He was seventy and some years old." },
        { q: "Who went down into Sa'id's grave with Sa'd?", a: "Ibn Umar", wrong: ["Abu Hurayrah", "Anas", "Jabir"], source: siyar(1, 140, "Sa'id ibn Zayd", "and Sa'id's mother said to Abdullah ibn Umar: Will you scent him with musk? He said: What scent is better than musk? So she handed him musk. Aishah bint Sa'd said: Sa'id ibn Zayd died at al-Aqiq, and Sa'd ibn Abi Waqqas washed him and shrouded him and went out with him. Al-Waqidi said: Sa'id ibn Zayd died in the year fifty-one, aged seventy and some years, and was buried in Madinah; Sa'd and Ibn Umar went down into his grave. Al-Waqidi said: Sa'id was a brown, tall man with much hair.", "وقبر بالمدينة، نزل في قبره سعد وابن عمر"), why: "Sa'd and Ibn Umar went down into his grave." },
        { q: "Al-Waqidi describes Sa'id as a short, fair man.", tf: false, source: siyar(1, 140, "Sa'id ibn Zayd", "and Sa'id's mother said to Abdullah ibn Umar: Will you scent him with musk? He said: What scent is better than musk? So she handed him musk. Aishah bint Sa'd said: Sa'id ibn Zayd died at al-Aqiq, and Sa'd ibn Abi Waqqas washed him and shrouded him and went out with him. Al-Waqidi said: Sa'id ibn Zayd died in the year fifty-one, aged seventy and some years, and was buried in Madinah; Sa'd and Ibn Umar went down into his grave. Al-Waqidi said: Sa'id was a brown, tall man with much hair.", "كان سعيد رجلا آدم، طويلا، أشعر"), why: "He was a brown, tall man with much hair." }
      ]
    }
  ]
};

export const SAHABA_MORE_UNITS: readonly DeepUnit[] = [KHUBAYB, USAYD, THABIT, MIQDAD, HAKIM, SAID];
