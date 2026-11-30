import type { TierEntry } from "../questionTiers";

/**
 * Five levels for the lessons that tell a Companion's whole life in order (Fahad, 2026-11-29: "everything about them
 * from hadiths and their life from writing, so people can look at their life from start to finish"). The lesson's own
 * question is Easy, then Medium (harder), Hard (expert), Super hard (superHard) and Extremely hard (extreme). Every
 * version keeps the question's answer and its source; a true/false version keeps the same truth.
 */
export const COMPANION_LIVES_TIERS: Record<string, TierEntry> = {
  // Bilal. Siyar A'lam an-Nubala 1/353: bought from under the stones.
  "When Abu Bakr bought Bilal, where was Bilal?": {
    answer: "Held down under stones",
    harder: ["Qays ibn Abi Hazim tells of the day Bilal was bought. Where was Bilal then?", "Asleep in his house", "Out in the market", "Away on a trade trip"],
    expert: ["Siyar 1/353: in what state did Abu Bakr find Bilal when he bought him?", "Resting in the shade", "Guarding a herd of camels", "Sitting in the Ka'bah"],
    superHard: ["The report adh-Dhahabi calls strong: where was Bilal when the price was paid?", "Hiding in a cave", "Locked in a storehouse", "Working at a well"],
    extreme: ["Five uqiyah of gold were paid for a man buried in what?", "In the sand by the sea", "In a pile of date stones", "In a field of grass"]
  },
  "What did Abu Bakr pay for Bilal?": {
    answer: "Five uqiyah of gold",
    harder: ["Qays ibn Abi Hazim says Abu Bakr paid how much for Bilal?", "One silver coin", "Two sheep", "A load of wheat"],
    expert: ["Siyar 1/353: the price of Bilal, by the report with a strong chain, was what?", "A hundred camels", "Ten silver coins", "A horse and a sword"],
    superHard: ["Bought from under the stones, Bilal cost Abu Bakr what?", "A house in Makkah", "Seven sheep", "A garden of palms"],
    extreme: ["In Qays's report, what did Abu Bakr give for the man he then set free?", "One uqiyah of silver", "Forty camels", "A slave of his own"]
  },
  "The sellers said they would have sold Bilal for just one uqiyah.": {
    answer: "True",
    harder: "After the sale, Bilal's sellers told Abu Bakr one uqiyah would have been enough for them.",
    expert: "Siyar 1/353: the men who sold Bilal said they would have taken a single uqiyah.",
    superHard: "By Qays's report, Bilal's owners would have let him go for far less than five uqiyah.",
    extreme: "Had you offered only one uqiyah, we would have sold him: Bilal's sellers said this to Abu Bakr."
  },
  "What did Abu Bakr answer the sellers?": {
    answer: "He would have paid a hundred",
    harder: ["Told they would have taken one uqiyah, what did Abu Bakr say?", "He asked for a lower price", "He paid with camels instead", "He went home to think"],
    expert: ["Siyar 1/353: Abu Bakr's reply to the men who sold him Bilal was what?", "He wanted his gold back", "He would buy two more", "He thanked them for the price"],
    superHard: ["The sellers mocked the price. How did Abu Bakr show what Bilal was worth to him?", "He paid them twice over", "He gave them a sheep too", "He stayed silent"],
    extreme: ["Siyar 1/353: how much would Abu Bakr have paid to free Bilal, he told the sellers?", "He would have paid ten", "He would have paid fifty", "He would have paid a thousand"]
  },

  // Sunan Abi Dawud 499: a louder voice.
  "Why was Bilal the one to call the words of the dream?": {
    answer: "His voice was louder",
    harder: ["Abu Dawud 499: why did he ﷺ tell Abdullah ibn Zayd to teach the words to Bilal?", "He was the oldest", "He was the richest", "He had seen the dream"],
    expert: ["Abdullah ibn Zayd saw the adhan in his sleep, yet Bilal called it. Why?", "He was the Prophet's ﷺ cousin", "He could read and write", "He lived next to the masjid"],
    superHard: ["Which gift of Bilal's made him the one to call the adhan, he ﷺ said?", "He knew more Quran", "He came to Islam first", "He was always awake"],
    extreme: ["The words came in a dream to one man and were called by another. What made the second man fit?", "His strong faith alone", "His fine handwriting", "His long life"]
  },
  "What did he ﷺ call Abdullah ibn Zayd's dream?": {
    answer: "A genuine vision",
    harder: ["Abu Dawud 499: told of the man with the bell in a dream, what did he ﷺ say it was?", "Just a wish", "A bad dream", "A story to forget"],
    expert: ["How did he ﷺ judge the dream that taught the words of the adhan?", "A dream from Shaytan", "A dream to keep secret", "A dream with no meaning"],
    superHard: ["Abdullah ibn Zayd told his dream in the morning. What did he ﷺ call it?", "A sign of rain", "A dream about trade", "A story from the past"],
    extreme: ["Abu Dawud 499: before having Bilal call it, what did he ﷺ say of the vision?", "That it needed more proof", "That it was only for Abdullah", "That it was a poem"]
  },
  "In the dream, what was the man carrying?": {
    answer: "A bell",
    harder: ["Abu Dawud 499: what did Abdullah ibn Zayd ask to buy from the man in his dream?", "A drum", "A horn", "A lamp"],
    expert: ["The man in the dream offered something better than what he held. What did he hold?", "A flag", "A trumpet", "A torch"],
    superHard: ["Abdullah ibn Zayd wanted it to call people to prayer, but was taught the adhan instead. What was it?", "A big fire", "A banner", "A wooden clapper"],
    extreme: ["The Muslims had thought of striking one to gather people. What did the man in the dream carry?", "A copper pot", "A whistle", "A lantern"]
  },
  "Umar said he had seen the same words.": {
    answer: "True",
    harder: "Abu Dawud 499: when Umar heard Bilal call, he said he had seen the same in a dream.",
    expert: "Hearing the new adhan from his house, Umar came out and said he had been shown the same.",
    superHard: "Umar came out trailing his cloak and swore that he too had seen what Abdullah ibn Zayd saw.",
    extreme: "Abdullah ibn Zayd was not the only one shown the adhan: Umar said he had seen the same."
  },

  // Siyar A'lam an-Nubala 1/347: from the first days to Badr.
  "Bilal was at the Battle of Badr.": {
    answer: "True",
    harder: "Adh-Dhahabi lists Badr among the battles Bilal was at.",
    expert: "Siyar 1/347: Bilal, one of the first Muslims, was present at Badr.",
    superHard: "The man harmed for Allah in Makkah stood with the Muslims at Badr.",
    extreme: "Adh-Dhahabi says of Bilal: he was at Badr, and he was named for Paradise."
  },
  "What did he ﷺ say Bilal would have?": {
    answer: "Paradise",
    harder: ["Siyar 1/347: what did he ﷺ promise Bilal by name?", "A big house in Makkah", "A lot of wealth", "Rule over Sham"],
    expert: ["Adh-Dhahabi says he ﷺ bore witness for Bilal by name. To what?", "A long life", "Great riches", "A high post"],
    superHard: ["Bilal is one of those named by him ﷺ for which reward?", "Victory at Uhud", "A garden in Madinah", "A tribe of his own"],
    extreme: ["Which reward did he ﷺ name for Bilal, adh-Dhahabi says?", "Gold from Yemen", "The keys of Makkah", "A horse from Sham"]
  },
  "Adh-Dhahabi counts Bilal among which Muslims?": {
    answer: "The first ones, harmed for Allah",
    harder: ["Siyar 1/347: which group of Muslims was Bilal part of?", "Those who came late to Islam", "The rulers of Sham", "The poets of Makkah"],
    expert: ["How does adh-Dhahabi describe Bilal before naming Badr?", "A trader of Quraysh", "A leader of an army", "A judge of Madinah"],
    superHard: ["As-sabiqun al-awwalun: what does adh-Dhahabi call Bilal?", "The last to accept Islam", "Those who fled the battles", "The wealthy of Makkah"],
    extreme: ["Before Badr, Bilal was one of whom, in adh-Dhahabi's words?", "The Ansar of Madinah", "The people of Ta'if", "The rulers of Yemen"]
  },

  // Sahih al-Bukhari 2312: two for one.
  "What did Bilal give to get the good Barni dates?": {
    answer: "Two sa' of poor dates",
    harder: ["Bukhari 2312: Bilal swapped what for one sa' of Barni dates?", "One silver coin", "A sheep", "A load of wheat"],
    expert: ["Abu Sa'id tells of Bilal's swap. What did he hand over?", "Three sa' of barley", "A gold coin", "A camel"],
    superHard: ["Bilal wanted fine dates for the Prophet ﷺ. What did he trade for them?", "His sword", "A bag of raisins", "A woolen cloak"],
    extreme: ["Which swap did he ﷺ call riba itself?", "One sa' of dates for silver", "Wheat for barley, hand to hand", "A camel for a horse"]
  },
  "What did he ﷺ call the two-for-one swap?": {
    answer: "Riba",
    harder: ["Bukhari 2312: Beware! This is definitely ____. What did he ﷺ say?", "Charity", "A fair trade", "A gift"],
    expert: ["Two sa' of poor dates for one good sa': what was this, he ﷺ said?", "A good bargain", "A kind of zakat", "A gift to the poor"],
    superHard: ["Bilal swapped to get better dates. Why did he ﷺ say do not do so?", "A waste of dates", "A rude way to trade", "Selling on credit"],
    extreme: ["Abu Sa'id says he ﷺ repeated one word twice about Bilal's swap. Which?", "Barakah", "Sadaqah", "Hadiyyah"]
  },
  "What is the right way to get the better dates?": {
    answer: "Sell the poor dates, then buy",
    harder: ["Bukhari 2312: after forbidding the swap, what did he ﷺ tell Bilal to do?", "Swap three for one", "Ask for them as a gift", "Mix the two kinds"],
    expert: ["How can poor dates be turned into good ones without riba, he ﷺ said?", "Swap them at night", "Swap one for one only", "Give them away"],
    superHard: ["He ﷺ did not only forbid; he showed a way. What was it?", "Keep the poor dates", "Pay more poor dates", "Ask a trader to choose"],
    extreme: ["Bukhari 2312 gives a way to get better dates without riba. Which?", "Swap for barley first", "Borrow the good dates", "Trade only in Ramadan"]
  },
  "Bilal got the Barni dates for the Prophet ﷺ to eat.": {
    answer: "True",
    harder: "Bukhari 2312: Bilal made the swap so the Prophet ﷺ could eat the better dates.",
    expert: "The Barni dates Bilal brought were meant for the Prophet ﷺ himself.",
    superHard: "Bilal said he exchanged two sa' for one in order to give the Prophet ﷺ to eat.",
    extreme: "Abu Sa'id says the Barni swap was made so that the Prophet ﷺ could eat them."
  },

  // Sahih al-Bukhari 4213: mats for the wedding feast.
  "What did he ﷺ ask Bilal to spread at the wedding feast?": {
    answer: "Leather mats",
    harder: ["Bukhari 4213: on the way back from Khaybar, what did Bilal spread for the feast?", "Silk carpets", "Palm leaves", "Woolen cloaks"],
    expert: ["Anas says the food of that feast was put on what?", "Clay plates", "Wooden boards", "Copper trays"],
    superHard: ["For Safiyyah's wedding feast, what was Bilal told to lay out?", "Tents", "Cushions", "Carpets from Sham"],
    extreme: ["Bukhari 4213: three nights between Khaybar and Madinah, and Bilal spread what?", "A big cloth tent", "Straw baskets", "Painted rugs"]
  },
  "What food was put on the mats?": {
    answer: "Dates, dried yogurt and butter",
    harder: ["Bukhari 4213: there was neither meat nor bread. What was served?", "Meat and bread", "Roast lamb", "Honey cakes"],
    expert: ["Anas tells of the wedding feast after Khaybar. What was on Bilal's mats?", "Barley soup", "Grapes and figs", "Milk and honey"],
    superHard: ["What did his ﷺ wedding feast with Safiyyah have in place of meat?", "Fish and rice", "Olives and oil", "Lentils"],
    extreme: ["A simple feast: name the three foods on the mats.", "Bread, salt and vinegar", "Dates, figs and grapes", "Meat, broth and bread"]
  },
  "Whom did he ﷺ marry on the way back from Khaybar?": {
    answer: "Safiyyah bint Huyayy",
    harder: ["Bukhari 4213: Bilal spread the mats for his ﷺ wedding with whom?", "Khadijah", "Sawdah", "Hafsah"],
    expert: ["Three nights between Khaybar and Madinah: whose wedding feast was it?", "Zaynab bint Jahsh", "Juwayriyah", "Umm Salamah"],
    superHard: ["Anas invited the Muslims to his ﷺ wedding feast after Khaybar. Who was the bride?", "Maymunah", "Umm Habibah", "Zaynab bint Khuzaymah"],
    extreme: ["The people asked if she would be a Mother of the Believers; then he ﷺ veiled her. Who?", "Aishah", "Mariyah", "Sawdah bint Zam'ah"]
  },
  "There was plenty of meat at that wedding feast.": {
    answer: "False",
    harder: "Bukhari 4213: the wedding feast after Khaybar had meat and bread for everyone.",
    expert: "Anas says the feast Bilal set out after Khaybar was full of roast meat.",
    superHard: "His ﷺ wedding feast with Safiyyah was served with bread and meat on the mats.",
    extreme: "The leather mats Bilal spread after Khaybar held meat, and dates were left out."
  },

  // Sahih al-Bukhari 4328: good news at Al-Ji'ranah.
  "Which two did he ﷺ tell to accept the good news?": {
    answer: "Bilal and Abu Musa",
    harder: ["Bukhari 4328: the Bedouin refused, so you both accept them. Who were the two?", "Abu Bakr and Umar", "Ali and Uthman", "Anas and Jabir"],
    expert: ["At Al-Ji'ranah, which two drank and poured the blessed water on their faces?", "Khalid and Amr", "Salman and Suhayb", "Mu'adh and Ubayy"],
    superHard: ["Abu Musa tells who was with him ﷺ at Al-Ji'ranah and took the good news. Who were they?", "Hudhayfah and Ammar", "Talhah and Az-Zubayr", "Usamah and Zayd"],
    extreme: ["Umm Salamah asked two men to leave her some water. Which two?", "Ibn Mas'ud and Ibn Abbas", "Abu Hurairah and Anas", "Sa'd and Sa'id"]
  },
  "Who had turned the good news down?": {
    answer: "A Bedouin",
    harder: ["Bukhari 4328: who said 'you have told me rejoice too often'?", "Abu Sufyan", "A trader from Sham", "A man of Quraysh"],
    expert: ["At Al-Ji'ranah, who asked for a promise and then refused the good news?", "A Jewish rabbi", "A king's messenger", "A poet of Ta'if"],
    superHard: ["Bilal and Abu Musa took the good news after whom refused it?", "A chief of Hawazin", "A Christian monk", "Abu Talib"],
    extreme: ["Abu Musa calls the man who refused the good tidings what?", "A hypocrite", "A Roman soldier", "A boy of Makkah"]
  },
  "Who asked them to leave some of the water for her?": {
    answer: "Umm Salamah",
    harder: ["Bukhari 4328: who called from behind a screen, keep some for your mother?", "Aishah", "Fatimah", "Asma"],
    expert: ["At Al-Ji'ranah, which Mother of the Believers asked for some of the water?", "Hafsah", "Sawdah", "Zaynab"],
    superHard: ["Bilal and Abu Musa left some water for which woman?", "Umm Sulaym", "Umm Ayman", "Safiyyah"],
    extreme: ["Abu Musa says a woman spoke from behind a screen. Who was she?", "Maymunah", "Juwayriyah", "Umm Habibah"]
  },
  "Bilal and Abu Musa said: we accept them.": {
    answer: "True",
    harder: "Bukhari 4328: told to accept the good news the Bedouin refused, Bilal and Abu Musa said yes.",
    expert: "At Al-Ji'ranah, Bilal and Abu Musa took the good tidings that a Bedouin turned down.",
    superHard: "Abu Musa says he and Bilal answered him ﷺ at once: we accept them.",
    extreme: "The good news one man refused was taken up by Bilal and Abu Musa."
  },

  // Sahih al-Bukhari 633: the short spear at Al-Abtah.
  "What did Bilal plant in front of him ﷺ at Al-Abtah?": {
    answer: "A short spear",
    harder: ["Bukhari 633: what did Bilal bring out and set in the ground before him ﷺ?", "A palm branch", "A flag", "A big stone"],
    expert: ["Abu Juhayfah tells what marked the place in front of him ﷺ at Al-Abtah. What?", "A camel saddle", "A tent pole", "A row of stones"],
    superHard: ["Before the iqamah at Al-Abtah, Bilal planted what in the ground?", "A bow", "A walking stick of palm", "A water skin"],
    extreme: ["Bukhari 633: what was put in front of him ﷺ as he led the prayer at Al-Abtah?", "A shield", "A banner of Quraysh", "A wooden box"]
  },
  "What did Bilal call after planting the spear?": {
    answer: "The iqamah",
    harder: ["Bukhari 633: after setting the short spear, what did Bilal pronounce?", "A poem", "A war cry", "The market news"],
    expert: ["At Al-Abtah, what came right after Bilal planted the spear?", "A long speech", "A song", "The names of the army"],
    superHard: ["Abu Juhayfah says Bilal planted the spear and then said what?", "A call to travel", "A call to eat", "The news of a guest"],
    extreme: ["What last call before prayer did Bilal give at Al-Abtah?", "The call to battle", "The call to Hajj", "The call to rest"]
  },
  "What did Bilal tell him ﷺ first?": {
    answer: "That the prayer had come",
    harder: ["Bukhari 633: what did Bilal come and tell him ﷺ before planting the spear?", "That a guest had come", "That rain was coming", "That the army was ready"],
    expert: ["At Al-Abtah, why did Bilal first go to him ﷺ?", "To bring him food", "To ask him a question", "To tell him of a quarrel"],
    superHard: ["Abu Juhayfah says Bilal came and informed him ﷺ of what?", "That the camels were lost", "That Makkah had news", "That the water was gone"],
    extreme: ["Bukhari 633: what was Bilal's news before the iqamah?", "That a letter had come", "That a caravan had come", "That a friend was ill"]
  },

  // Siyar A'lam an-Nubala 1/357: one more adhan in Sham.
  "Bilal called the adhan in Sham when which caliph came?": {
    answer: "Umar",
    harder: ["Siyar 1/357: Aslam came to Sham with whom, and Bilal called the adhan?", "Abu Bakr", "Uthman", "Umar ibn Abdul-Aziz"],
    expert: ["Which caliph's visit to Sham brought Bilal to call the adhan once more?", "Ali", "Mu'awiyah ibn Yazid", "Abdul-Malik"],
    superHard: ["Aslam, a freed man of which caliph, saw Bilal's adhan in Sham?", "Al-Hasan", "Abu Ubaydah", "Khalid"],
    extreme: ["Siyar 1/357: we came to Sham with ____, and Bilal called. Who fills the gap?", "Abu Hurairah", "Mu'adh", "Amr ibn al-As"]
  },
  "Whom did the people remember when they heard Bilal?": {
    answer: "The Prophet ﷺ",
    harder: ["Siyar 1/357: hearing Bilal's adhan in Sham, whom did the people call to mind?", "Their old homes", "Their lost trade", "Their old battles"],
    expert: ["Why did Bilal's adhan in Sham bring so many tears?", "They missed Makkah", "They feared the Romans", "They had lost a battle"],
    superHard: ["Aslam says the weeping came from remembering whom?", "Abu Bakr", "Their fathers", "The kings of old"],
    extreme: ["Bilal's voice had called for him ﷺ for years. Whom did it bring back to mind?", "Hamzah", "Khadijah", "Ja'far"]
  },
  "Aslam never saw a day with more weeping than that one.": {
    answer: "True",
    harder: "Siyar 1/357: Aslam said no day he saw had more weeping than the day of Bilal's adhan in Sham.",
    expert: "The day Bilal called the adhan before Umar in Sham was, for Aslam, the day of the most tears.",
    superHard: "Aslam, who came with Umar, said he never saw more people weeping than that day.",
    extreme: "By Aslam's report, Bilal's adhan in Sham left more people weeping than any other day he saw."
  },

  // Siyar A'lam an-Nubala 1/359-360: back to his Lord in Sham.
  "In which land did Bilal pass away?": {
    answer: "Sham",
    harder: ["Siyar 1/359: Bilal passed away in Damascus. Which land is that in?", "Yemen", "Iraq", "Egypt"],
    expert: ["Bilal went out for jihad after the Prophet ﷺ and never came back. Where did he die?", "Abyssinia", "Persia", "Najd"],
    superHard: ["Freed in Makkah, caller of the adhan in Madinah, buried where?", "In Yemen", "In Ta'if", "In Bahrain"],
    extreme: ["Adh-Dhahabi gives several places for Bilal's death, all in one land. Which?", "Khurasan", "Oman", "Andalus"]
  },
  "In which year after the Hijrah did Bilal pass away, most say?": {
    answer: "The year 20",
    harder: ["Siyar 1/359: Ibn Ishaq and others give which year for Bilal's death?", "The year 1", "The year 11", "The year 60"],
    expert: ["Bilal passed away in Umar's time, in which year after the Hijrah?", "The year 5", "The year 40", "The year 100"],
    superHard: ["Muhammad ibn Ibrahim at-Taymi dates Bilal's death to which year?", "The year 8", "The year 35", "The year 70"],
    extreme: ["Some say 21, but most say which year for Bilal's death?", "The year 2", "The year 50", "The year 90"]
  },
  "How many hadiths came from Bilal, adh-Dhahabi says?": {
    answer: "Forty-four",
    harder: ["Siyar 1/360: how many hadiths are reported from Bilal?", "Five thousand", "Only two", "One thousand"],
    expert: ["Adh-Dhahabi counts Bilal's hadiths, four in the two Sahihs. How many in all?", "Four hundred", "Seven", "Ten thousand"],
    superHard: ["Bilal called the adhan for years but narrated few hadiths. How many?", "Two hundred", "Three", "Eight hundred"],
    extreme: ["Siyar 1/360: four of them in the Sahihs, out of how many from Bilal?", "Twelve", "Ninety-nine", "Three hundred"]
  },
  // Abu Dharr. Sahih Muslim 2473a: praying before he met him ﷺ.
  "Before he met the Prophet ﷺ, to whom did Abu Dharr pray?": {
    answer: "To Allah",
    harder: ["Muslim 2473a: Abu Dharr prayed for years before meeting him ﷺ. For whom?", "To the idols of Makkah", "To the sun", "To no one"],
    expert: ["Abdullah ibn as-Samit asked Abu Dharr: for whom did you pray back then? What did he say?", "To the stars", "To his fathers' idols", "To the fire"],
    superHard: ["Ghifar made the sacred months lawful, yet one of them prayed already. To whom?", "To the moon", "To the Ka'bah's idols", "To his tribe's god"],
    extreme: ["Before Islam reached him, Abu Dharr's prayer was for whom, in his own words?", "To Hubal", "To Al-Lat", "To the jinn"]
  },
  "Which way did Abu Dharr face when he prayed back then?": {
    answer: "Wherever Allah turned him",
    harder: ["Muslim 2473a: asked which way he faced before Islam, what did Abu Dharr answer?", "Toward the sunrise", "Toward Jerusalem", "Toward his tent"],
    expert: ["With no qiblah taught to him yet, how did Abu Dharr choose where to face?", "Toward the sea", "Toward the mountains", "Toward the setting sun"],
    superHard: ["I turned my face as ____ directed me. Who, said Abu Dharr?", "Toward his father's grave", "Toward the north star", "Toward Yemen"],
    extreme: ["Abu Dharr's answer to the question of direction, before he knew the qiblah, was what?", "Toward the Ka'bah's idols", "Toward Sham", "Toward Ta'if"]
  },
  "What did Abu Dharr's tribe, Ghifar, do with the sacred months?": {
    answer: "Made them lawful",
    harder: ["Muslim 2473a: Abu Dharr left a tribe that did what with the sacred months?", "Kept them carefully", "Fasted in them", "Went to Hajj in them"],
    expert: ["How did Ghifar treat the months in which fighting was forbidden?", "Prayed more in them", "Gave charity in them", "Stayed home in them"],
    superHard: ["Muslim 2473a opens with Ghifar's way with the sacred months. What was it?", "Kept them as holy", "Counted them twice", "Moved them to winter"],
    extreme: ["We set out from our tribe Ghifar, who took the sacred months as what?", "Months of feasting", "Months of travel", "Months of silence"]
  },

  // Sahih Muslim 2473a: what his brother heard.
  "What was Unays, Abu Dharr's brother, known as?": {
    answer: "One of the poets",
    harder: ["Muslim 2473a: Abu Dharr's brother Unays was himself what?", "A rich trader", "A judge", "A soldier"],
    expert: ["Unays knew poetry well. What was he?", "A kahin", "A teacher of children", "A shepherd"],
    superHard: ["The brother who first went to Makkah for Abu Dharr was known as what?", "A camel breeder", "A tribal chief", "A doctor"],
    extreme: ["Abu Dharr says of Unays: he was himself one of whom?", "One of the kahins", "One of the rulers", "One of the scholars"]
  },
  "What did Unays say of the man in Makkah and his enemies?": {
    answer: "He is truthful, they are liars",
    harder: ["Muslim 2473a: Unays came back from Makkah. What did he say of him ﷺ and his enemies?", "He is a poet like me", "He is a kahin", "No one can tell"],
    expert: ["Unays compared his ﷺ words with poetry and kahins' words. His verdict?", "He is a magician", "They are all the same", "He copies the poets"],
    superHard: ["By Allah, ____. What did Unays swear about the man and his people?", "He will soon give up", "They are both right", "He is from Yemen"],
    extreme: ["The people called him ﷺ poet, kahin, magician. What did Unays the poet say?", "He is a poet", "He is a kahin", "He is a magician"]
  },
  "Unays said the Prophet's ﷺ words were just like poetry.": {
    answer: "False",
    harder: "Muslim 2473a: Unays, a poet, found his ﷺ words to be poetry like any other.",
    expert: "Unays said the words he heard in Makkah were the words of a kahin.",
    superHard: "Unays told Abu Dharr that any poet could say such words.",
    extreme: "After weighing his ﷺ words against the poets, Unays said they matched."
  },

  // Sahih Muslim 2473a: thirty days on Zamzam.
  "How long did Abu Dharr live on Zamzam water in Makkah?": {
    answer: "Thirty days and nights",
    harder: ["Muslim 2473a: since how long have you been here? What did Abu Dharr answer?", "Three days", "One night", "A whole year"],
    expert: ["Abu Dharr had no food but Zamzam. For how long?", "Seven days", "Two months", "A single morning"],
    superHard: ["Hurt in Makkah, Abu Dharr drank only Zamzam. For how long, before meeting him ﷺ?", "Forty days", "Ten nights", "A week"],
    extreme: ["Abu Dharr grew fat on Zamzam alone. Over how many days and nights?", "Twelve", "Sixty", "Ninety"]
  },
  "What did he ﷺ say about Zamzam water?": {
    answer: "It is blessed, and it is food",
    harder: ["Muslim 2473a: told Abu Dharr lived on Zamzam, what did he ﷺ say of it?", "It is only for wudu", "It is too salty", "It is for the sick only"],
    expert: ["Who has been feeding you? Only Zamzam. What did he ﷺ answer?", "It is not enough", "It is for pilgrims only", "It is like sea water"],
    superHard: ["Two things he ﷺ said about Zamzam when he heard of Abu Dharr's thirty days?", "It is cold and sweet", "It is old and deep", "It is free and near"],
    extreme: ["Muslim 2473a: Zamzam is blessed, and what else, he ﷺ said?", "It is medicine only", "It is like milk", "It is for Ramadan"]
  },
  "Abu Dharr felt hungry all through those days on Zamzam.": {
    answer: "False",
    harder: "Muslim 2473a: living on Zamzam alone, Abu Dharr felt weak with hunger.",
    expert: "Abu Dharr grew thin and hungry in his thirty days on Zamzam.",
    superHard: "Abu Dharr said Zamzam kept him alive but his stomach ached from hunger.",
    extreme: "With only Zamzam to drink, Abu Dharr lost weight and felt hunger every day."
  },

  // Sahih Muslim 2473a: the first to say salam to him ﷺ.
  "What was Abu Dharr the first person to do?": {
    answer: "Greet him ﷺ with the salam",
    harder: ["Muslim 2473a: after he ﷺ prayed at the Ka'bah, Abu Dharr was the first to do what?", "Write down the Quran", "Pray in the Masjid of Madinah", "Call the adhan"],
    expert: ["Abu Dharr says: I was the first to ____ him. What fills the gap?", "Host him in his tent", "Give him a gift", "Ride beside him"],
    superHard: ["What first did Abu Dharr claim, in his own story of meeting him ﷺ?", "First to fast Ramadan", "First to go to Madinah", "First to learn Surah Al-Fatihah"],
    extreme: ["Peace be upon you, Messenger of Allah ﷺ. Abu Dharr says he was the first to say what?", "The takbir of Eid", "The talbiyah", "The shahadah aloud"]
  },
  "Who asked to host Abu Dharr that night?": {
    answer: "Abu Bakr",
    harder: ["Muslim 2473a: who said, let me host him tonight, O Messenger of Allah ﷺ?", "Abu Jahl", "Abu Lahab", "Al-Abbas"],
    expert: ["Who opened his door to Abu Dharr and fed him raisins of Ta'if?", "Ali", "Uthman", "Hamzah"],
    superHard: ["His ﷺ companion at the Ka'bah stopped Abu Dharr taking his hand, then hosted him. Who?", "Umar", "Az-Zubayr", "Talhah"],
    extreme: ["Muslim 2473a: whose house gave Abu Dharr his first food in Makkah?", "Khadijah", "Al-Arqam", "Abu Talib"]
  },
  "What was the first food Abu Dharr ate in Makkah?": {
    answer: "Raisins of Ta'if",
    harder: ["Muslim 2473a: what did Abu Bakr bring Abu Dharr, his first food there?", "Roast meat", "Barley bread", "Fresh fish"],
    expert: ["After thirty days on Zamzam, what was Abu Dharr's first food?", "Dates of Madinah", "Milk and honey", "Figs of Sham"],
    superHard: ["Abu Bakr opened a door and took out what for his guest?", "Grapes of Yemen", "Wheat cakes", "Olives"],
    extreme: ["The first food Abu Dharr ate in Makkah came from where?", "Dates from Khaybar", "Bread from Sham", "Honey from Yemen"]
  },

  // Sahih Muslim 2473a: half of Ghifar, then the rest.
  "Who became Muslim first, after Abu Dharr came home?": {
    answer: "His brother and his mother",
    harder: ["Muslim 2473a: told of his Islam, who said: I have no dislike for your religion?", "His uncle's whole tribe", "The chief of Quraysh", "No one at all"],
    expert: ["Before the tribe of Ghifar, which two in Abu Dharr's family became Muslim?", "His father and uncle", "His two sons", "His wife and daughter"],
    superHard: ["Unays and someone else embraced Islam before Ghifar. Who were they?", "His cousins", "His neighbors", "His servants"],
    extreme: ["Muslim 2473a: we came to our mother. Who became Muslim then?", "His uncle and aunt", "The kahin and his son", "The poets of Ghifar"]
  },
  "How much of Ghifar became Muslim at first?": {
    answer: "Half of the tribe",
    harder: ["Muslim 2473a: when Abu Dharr came back to Ghifar, how many of them became Muslim?", "All of it", "One man only", "None"],
    expert: ["Abu Dharr's tribe Ghifar answered his call how, at first?", "A quarter", "Ten men", "Only the women"],
    superHard: ["Abu Dharr called his tribe to Islam. What part answered at once?", "Two thirds", "Only the young", "Only his family"],
    extreme: ["Muslim 2473a: the other half waited. How many did not wait?", "Most of them", "A few", "Nine in ten"]
  },
  "When did the other half of Ghifar become Muslim?": {
    answer: "When he ﷺ came to Madinah",
    harder: ["Muslim 2473a: half of Ghifar said they would wait. Until when?", "After the Battle of Badr", "Before Abu Dharr came", "Never"],
    expert: ["When did the rest of Abu Dharr's tribe embrace Islam?", "After the opening of Makkah", "In the Year of Delegations", "After his ﷺ death"],
    superHard: ["We will embrace Islam when he comes to ____. Where, said half of Ghifar?", "When he came to Ta'if", "When he came to Abyssinia", "When he came to Sham"],
    extreme: ["Muslim 2473a: the second half of Ghifar became Muslim at which event?", "The Treaty of Hudaybiyah", "The Battle of Khandaq", "The Farewell Hajj"]
  },

  // Siyar A'lam an-Nubala 2/46: with his people, then Madinah.
  "After becoming Muslim, where did Abu Dharr stay at first?": {
    answer: "With his own people",
    harder: ["Siyar 2/46: after his Islam, where did Abu Dharr live, as he ﷺ told him?", "In Abyssinia", "In Abu Bakr's house", "In Sham"],
    expert: ["Adh-Dhahabi says Abu Dharr was sent back where, by his ﷺ order?", "To Yemen", "To Ta'if", "To the Ka'bah"],
    superHard: ["Before the Hijrah, where was Abu Dharr's home as a Muslim?", "In Madinah", "In the Cave of Hira", "In Najran"],
    extreme: ["Siyar 2/46: he stayed in the land of whom until the Hijrah?", "With Quraysh in Makkah", "With the Ansar", "With the Romans"]
  },
  "When did Abu Dharr come to live in Madinah?": {
    answer: "After the Hijrah",
    harder: ["Siyar 2/46: Abu Dharr moved to be with him ﷺ when?", "Before the Hijrah", "After the Prophet ﷺ died", "Never"],
    expert: ["Abu Dharr waited among his people. What ended the wait?", "The Battle of Uhud", "The Treaty of Hudaybiyah", "The opening of Khaybar"],
    superHard: ["Adh-Dhahabi says: when the Prophet ﷺ made ____, Abu Dharr went to him. What?", "The Farewell Hajj", "The Night Journey", "Umrah"],
    extreme: ["Siyar 2/46: what move of the Prophet ﷺ was Abu Dharr's sign to come?", "His Isra and Mi'raj", "His trip to Ta'if", "His trip to Sham as a boy"]
  },
  "In Madinah, Abu Dharr stayed close to him ﷺ and fought with him.": {
    answer: "True",
    harder: "Siyar 2/46: after the Hijrah, Abu Dharr kept close to the Prophet ﷺ and went out to fight with him.",
    expert: "Adh-Dhahabi says Abu Dharr joined him ﷺ in Madinah and stayed by him, in war and peace.",
    superHard: "Once he came to Madinah, Abu Dharr did not leave the Prophet ﷺ and fought beside him.",
    extreme: "Siyar 2/46: Abu Dharr emigrated to him ﷺ, kept close to him, and made jihad with him."
  },

  // Sahih Muslim 1826: not even over two.
  "Over how many people did he ﷺ tell Abu Dharr not to rule?": {
    answer: "Not even two",
    harder: ["Muslim 1826: he ﷺ told Abu Dharr not to take charge of how many?", "Not more than ten", "Not over his tribe", "Not over a city"],
    expert: ["Out of love, what was the smallest group he ﷺ told Abu Dharr not to lead?", "Not over an army", "Not over Makkah", "Not over a hundred"],
    superHard: ["I love for you what I love for myself, so do not rule over how many?", "Not over the Ansar", "Not over a village", "Not over a caravan"],
    extreme: ["Muslim 1826: the words were, do not rule over even ____. How many?", "Not over a thousand", "Not over a province", "Not over seven"]
  },
  "Whose wealth did he ﷺ tell Abu Dharr not to look after?": {
    answer: "An orphan's",
    harder: ["Muslim 1826: along with leading, what property did he ﷺ tell Abu Dharr not to manage?", "A trader's", "His own tribe's", "The masjid's"],
    expert: ["Do not rule over two, and do not manage whose property, he ﷺ said?", "A widow's", "The army's", "A neighbor's"],
    superHard: ["Which trust, besides leadership, did he ﷺ keep Abu Dharr away from?", "The Bayt al-Mal's", "A travelers' camp", "A friend's"],
    extreme: ["Muslim 1826: two jobs he ﷺ told Abu Dharr to avoid: ruling and handling whose wealth?", "A ruler's", "The zakat collector's", "A merchant's"]
  },
  "He ﷺ said: I love for you what I love for myself.": {
    answer: "True",
    harder: "Muslim 1826: before his advice, he ﷺ told Abu Dharr he loved for him what he loved for himself.",
    expert: "He ﷺ advised Abu Dharr out of love: I like for you what I like for myself.",
    superHard: "In Muslim 1826 he ﷺ calls Abu Dharr weak, and says he wants for him what he wants for himself.",
    extreme: "The words do not rule over even two came with: I like for you what I like for myself."
  },

  // Sahih Muslim 648b: pray it on time.
  "What would some rulers after him ﷺ do with the prayer?": {
    answer: "Delay it past its time",
    harder: ["Muslim 648b: what did he ﷺ say rulers after him would do with their prayers?", "Make it longer", "Pray it in the street", "Add a new prayer"],
    expert: ["Rulers who make the prayer dead: what does that mean here?", "Shorten it to one rak'ah", "Pray it twice", "Pray it in Persian"],
    superHard: ["He ﷺ warned Abu Dharr of leaders who would treat the prayer how?", "Pray it before its time", "Pray it only on Fridays", "Pray it sitting down"],
    extreme: ["Muslim 648b: what trouble with the prayer would Abu Dharr live to see?", "People praying without wudu", "No one calling the adhan", "Masjids closed"]
  },
  "What did he ﷺ tell Abu Dharr to do then?": {
    answer: "Pray at its proper time",
    harder: ["Muslim 648b: if rulers delay the prayer, what should Abu Dharr do?", "Stop going to the masjid", "Pray only at home", "Wait for the rulers"],
    expert: ["Under rulers who delay the prayer, what comes first, he ﷺ said?", "Argue with the ruler", "Leave the city", "Skip that prayer"],
    superHard: ["He ﷺ told Abu Dharr to keep his prayer safe by doing what?", "Praying it twice alone", "Praying it late too", "Praying at night only"],
    extreme: ["Muslim 648b: say the prayer at its ____ time. What fills the gap?", "At the ruler's time", "At any time he likes", "At the end of the day"]
  },
  "If he then prayed with them, what would that prayer be?": {
    answer: "An extra prayer for him",
    harder: ["Muslim 648b: after praying on time, Abu Dharr prays again with the people. That prayer is what?", "A wasted prayer", "A sin", "His only prayer"],
    expert: ["He ﷺ said praying again with the late rulers counts as what?", "A make-up prayer", "A prayer with no reward", "A prayer to avoid"],
    superHard: ["Praying again with them would be a nafl for Abu Dharr. What is that?", "A fard prayer", "A broken prayer", "A janazah prayer"],
    extreme: ["Muslim 648b: the first prayer is kept safe; the second with the people is what?", "The real one", "The one that counts", "A duty"]
  },

  // Siyar A'lam an-Nubala 2/64: seven things he was told.
  "Whom was Abu Dharr told to love and stay close to?": {
    answer: "The poor",
    harder: ["Siyar 2/64: the first of the seven things Abu Dharr was told: love whom?", "The rich", "The rulers", "The poets"],
    expert: ["My beloved friend ﷺ told me to love them and draw near to them. Whom?", "The traders", "The scholars only", "The strong"],
    superHard: ["Abu Dharr's seven pieces of advice start with which people?", "The kings", "The judges", "The travelers only"],
    extreme: ["Siyar 2/64: hubb al-masakin. Abu Dharr was told to love whom?", "The famous", "The soldiers", "The old men of Quraysh"]
  },
  "At whom was Abu Dharr told to look, to stay thankful?": {
    answer: "Those below him",
    harder: ["Siyar 2/64: Abu Dharr was told to look at whom, not at those above?", "Those above him", "The kings", "The traders"],
    expert: ["To stay thankful for what he had, whom did Abu Dharr keep his eyes on?", "The rich of Madinah", "The rulers of Sham", "His richer friends"],
    superHard: ["The second of the seven things: look at whom?", "The stars", "Those richer than him", "The famous"],
    extreme: ["Siyar 2/64: an nanzura ila man huwa duni. Look at whom?", "Those ahead of him", "Those in charge", "Those with more"]
  },
  "How was Abu Dharr told to say the truth?": {
    answer: "Even if it is bitter",
    harder: ["Siyar 2/64: Abu Dharr was told to say the truth when?", "Only when it is easy", "Only in secret", "Only to friends"],
    expert: ["One of the seven: say the truth, even when it is what?", "Only when asked", "Only once", "Only to rulers"],
    superHard: ["The truth even when it tastes like what, Abu Dharr was told?", "Only when sweet", "Only when safe", "Only when short"],
    extreme: ["Siyar 2/64: an aqula al-haqqa wa in kana murran. Say the truth how?", "In poems only", "When others agree", "When no one is near"]
  },
  "Abu Dharr was told to keep ties of kin only with those who are kind to him.": {
    answer: "False",
    harder: "Siyar 2/64: Abu Dharr was told to keep ties only with relatives who keep ties with him.",
    expert: "One of the seven things: cut off kin who turn their backs on you.",
    superHard: "Abu Dharr's beloved friend ﷺ told him to keep ties of kin only while they stay close.",
    extreme: "Siyar 2/64: Abu Dharr was told he could let go of relatives who turn away."
  },

  // Siyar A'lam an-Nubala 2/46-47: teaching under three caliphs.
  "Under which caliphs did Abu Dharr give answers on the deen?": {
    answer: "Abu Bakr, Umar and Uthman",
    harder: ["Siyar 2/46: in whose caliphates did Abu Dharr give fatwa?", "Only Ali", "No caliph at all", "Only the Abbasids"],
    expert: ["Abu Dharr answered people's questions on the deen for how many caliphs, and which?", "Umar only", "Abu Bakr only", "Uthman and Ali"],
    superHard: ["Adh-Dhahabi says Abu Dharr was a mufti in which caliphates?", "Umar and Ali", "Abu Bakr and Ali", "All four"],
    extreme: ["Siyar 2/46: kana yufti fi khilafati ____. Whose?", "Abdul-Malik's", "Ali and al-Hasan", "Only Uthman"]
  },
  "Which city's opening did Abu Dharr see with Umar?": {
    answer: "Jerusalem",
    harder: ["Siyar 2/47: Abu Dharr was with Umar at the opening of which city?", "Constantinople", "Cairo", "Samarkand"],
    expert: ["Bayt al-Maqdis was opened with Umar there. Which city is it, which Abu Dharr also saw?", "Baghdad", "Cordoba", "Delhi"],
    superHard: ["Adh-Dhahabi says Abu Dharr was present at the opening of which holy city?", "Rome", "Isfahan", "Tunis"],
    extreme: ["Siyar 2/47: shahida fath Bayt al-Maqdis. Which city?", "Antioch", "Alexandria", "Bukhara"]
  },
  "Adh-Dhahabi calls Abu Dharr a leader in simple living and truthfulness.": {
    answer: "True",
    harder: "Siyar 2/47: adh-Dhahabi says Abu Dharr was a leader in zuhd and truthfulness.",
    expert: "Adh-Dhahabi says Abu Dharr was a head in zuhd, truth, knowledge and deeds.",
    superHard: "Adh-Dhahabi says Abu Dharr spoke the truth and feared no one's blame for Allah.",
    extreme: "Siyar 2/47: kana ra'san fi az-zuhd wa as-sidq. Adh-Dhahabi says this of Abu Dharr."
  },

  // Siyar A'lam an-Nubala 2/67: his few camels at ar-Rabadhah.
  "Where did Abu Dharr ask to go and live?": {
    answer: "Ar-Rabadhah",
    harder: ["Siyar 2/67: Abu Dharr asked Uthman to let him go where?", "Damascus", "Kufah", "Yemen"],
    expert: ["Uthman wanted Abu Dharr near him in Madinah. Where did Abu Dharr choose instead?", "Basrah", "Makkah", "Egypt"],
    superHard: ["Abdullah ibn as-Samit says Abu Dharr asked for leave to go to which place?", "Ta'if", "Jerusalem", "Bahrain"],
    extreme: ["Siyar 2/67: i'dhan li ila ____. Where did Abu Dharr ask to go?", "Khaybar", "Badr", "Tabuk"]
  },
  "What did Uthman offer him for his new home?": {
    answer: "Camels from the charity",
    harder: ["Siyar 2/67: Uthman said yes, and offered Abu Dharr what?", "A big house", "A post as governor", "A bag of gold"],
    expert: ["To help Abu Dharr at ar-Rabadhah, what did Uthman order for him?", "A servant", "A garden", "A horse"],
    superHard: ["Uthman offered camels to come and go to Abu Dharr. From where?", "From his own herd", "From the army", "From the traders"],
    extreme: ["Siyar 2/67: na'amun min na'am as-sadaqah. What was offered?", "Sheep from Sham", "Gold from Yemen", "Dates from Khaybar"]
  },
  "Abu Dharr said his own few camels were enough for him.": {
    answer: "True",
    harder: "Siyar 2/67: Abu Dharr turned down the charity camels: his own few camels were enough.",
    expert: "Offered camels from the charity, Abu Dharr said he had no need of them.",
    superHard: "Abu Dharr told Uthman that his small herd was all that Abu Dharr needed.",
    extreme: "Siyar 2/67: yakfi Aba Dharrin suraymatuhu. Abu Dharr said this of himself."
  },

  // Siyar A'lam an-Nubala 2/74-75: back to his Lord at ar-Rabadhah.
  "In which year after the Hijrah did Abu Dharr pass away?": {
    answer: "The year 32",
    harder: ["Siyar 2/74: al-Fallas and others give which year for Abu Dharr's death?", "The year 3", "The year 60", "The year 11"],
    expert: ["Abu Dharr passed away in Uthman's caliphate. In which year?", "The year 13", "The year 40", "The year 100"],
    superHard: ["Some say in Dhul-Hijjah of which year Abu Dharr passed away?", "The year 20", "The year 50", "The year 8"],
    extreme: ["Siyar 2/74: mata sanata ithnatayn wa thalathin. Which year?", "The year 23", "The year 42", "The year 64"]
  },
  "Where were Abu Dharr's last days?": {
    answer: "Ar-Rabadhah",
    harder: ["Siyar 2/67: the place Abu Dharr chose to live, and where he passed away, was where?", "Makkah", "Damascus", "Basrah"],
    expert: ["Abu Dharr asked Uthman to let him live in one place, and died there. Where?", "Madinah", "Kufah", "Jerusalem"],
    superHard: ["Away from the cities, where did Abu Dharr spend his last years?", "Ta'if", "Yemen", "Egypt"],
    extreme: ["Abu Dharr passed away and was buried where?", "Quba", "Uhud", "Al-Baqi"]
  },
  "How many hadiths came from Abu Dharr, adh-Dhahabi says?": {
    answer: "Two hundred and eighty-one",
    harder: ["Siyar 2/75: how many hadiths does adh-Dhahabi count from Abu Dharr?", "Forty-four", "Five thousand", "Only ten"],
    expert: ["Twelve of them are in both Sahihs. How many hadiths came from Abu Dharr in all?", "Ninety-nine", "One thousand", "Seven"],
    superHard: ["Abu Dharr narrated more than Bilal. How many hadiths, by adh-Dhahabi?", "Sixty", "Two thousand", "Twenty"],
    extreme: ["Siyar 2/75: mi'ata hadithin wa wahid wa thamanun. How many?", "One hundred and eighty", "Three hundred and twelve", "Two hundred and eighteen"]
  },
  // Salman. His life in order: Siyar A'lam an-Nubala 1/506-556 and Tirmidhi 3804.
  // Siyar 1/506: Salman's homeland and early faith.
  "Near which city did Salman grow up?": {
    answer: "Isfahan",
    harder: ["Salman told Ibn Abbas he was a Persian from which city?", "Damascus", "Makkah", "Baghdad"],
    expert: ["Siyar 1/506: the village of Jayy, Salman's home, was near which city?", "Shiraz", "Basra", "Kufa"],
    superHard: ["Before his long search began, Salman lived in a village of which Persian city?", "Rayy", "Merv", "Hamadan"],
    extreme: ["Jayy, where Salman's father was chief, belongs to which city?", "Nishapur", "Samarkand", "Tabriz"]
  },
  "What was Salman's father in their village?": {
    answer: "Its chief",
    harder: ["Siyar 1/506: Salman's father held what place in Jayy?", "Its blacksmith", "Its poet", "Its shepherd"],
    expert: ["Salman calls his father the dihqan of the village. What is that?", "Its priest", "Its doctor", "Its guard"],
    superHard: ["The man who loved Salman most and kept him at home was what in Jayy?", "Its fire keeper", "Its judge", "Its merchant"],
    extreme: ["Wa kana abi dihqanaha: what was Salman's father in the village?", "Its teacher", "Its baker", "Its tax collector"]
  },
  "What was Salman's task in his people's fire religion?": {
    answer: "Keeping the fire burning",
    harder: ["Siyar 1/506: how hard did Salman work in the fire religion? What was his task?", "Reading their book", "Leading their army", "Selling their goods"],
    expert: ["Salman says he became qatin an-nar. What did that mean?", "Writing their hymns", "Guarding their gold", "Teaching their children"],
    superHard: ["Before he heard of Islam, Salman never let what die down for an hour?", "His father's herd", "The village market", "The temple lamps of Rum"],
    extreme: ["Adh-Dhahabi explains qatin an-nar as one who stays by the fire. What did Salman do with it?", "Put it out each night", "Moved it to Sham", "Sold its wood"]
  },
  "Salman's father loved him so much that he kept him at home.": {
    answer: "True",
    harder: "Siyar 1/506: Salman's father kept him in the house out of love.",
    expert: "Salman said: I was the most beloved of Allah's creation to my father, so he kept me at home.",
    superHard: "His father's love kept Salman inside the house, the way a girl was kept.",
    extreme: "Salman, the chief's son of Jayy, was kept at home because his father loved him so much."
  },
  // Siyar 1/507: the church and the chains.
  "Where was Salman going when he passed the church?": {
    answer: "To his father's farm",
    harder: ["Siyar 1/507: Salman passed a church on his way where?", "To the market", "To a wedding", "To the fire temple"],
    expert: ["His father was busy with a building. Where did he send Salman that day?", "To the river", "To the king's court", "To a friend's house"],
    superHard: ["Salman's first sight of Christian prayer came on an errand. Where to?", "To buy wood for the fire", "To fetch water", "To meet a caravan"],
    extreme: ["Sent to see to a great estate, Salman stopped at a church instead. Whose estate?", "His uncle's", "The king's", "A neighbour's"]
  },
  "How long did Salman stay with the praying Christians?": {
    answer: "Until the sun set",
    harder: ["Siyar 1/507: Salman left the church when?", "One hour later", "Three days later", "At noon"],
    expert: ["Fa-wallahi ma taraktuhum hatta ____. When did Salman leave them?", "At dawn", "After the night prayer", "At midday"],
    superHard: ["Liking their prayer, Salman forgot his father's farm. How long did he stay?", "Until morning", "For a week", "Only a moment"],
    extreme: ["His father sent men to look for him because Salman stayed at the church until when?", "Until the stars faded", "Until the moon rose", "Until the next day"]
  },
  "Where did they say their religion came from?": {
    answer: "Sham",
    harder: ["Siyar 1/507: Salman asked the Christians where their religion began. They said?", "Egypt", "Yemen", "Persia"],
    expert: ["Ayna aslu hadha ad-din? The Christians named which land?", "Iraq", "Abyssinia", "India"],
    superHard: ["The land Salman ran away to, after the church, was where?", "Rome", "Makkah", "Khurasan"],
    extreme: ["Salman's first journey from home took him to where the root of that religion was. Which land?", "Armenia", "Bahrain", "Oman"]
  },
  "What did Salman's father do when Salman praised that religion?": {
    answer: "Put iron on his feet",
    harder: ["Siyar 1/507: Salman's father feared for him. What did he do?", "Sent him to Sham", "Gave him a gift", "Made him a chief"],
    expert: ["After Salman said the Christians' prayer was better, how did his father keep him?", "Took his horse", "Sent him to the king", "Gave him to the priests"],
    superHard: ["Your religion and your fathers' is better, his father said, and then did what?", "Let him go", "Married him off", "Moved the family away"],
    extreme: ["Fa-ja'ala fi rijli qaydan: what did Salman's father put on him?", "A gold ring", "A new cloak", "A mark of the fire"]
  },
  // Siyar 1/507: off to Sham.
  "How did Salman learn that a caravan from Sham had come?": {
    answer: "The Christians told him",
    harder: ["Siyar 1/507: chained at home, how did Salman hear the traders had come?", "His father told him", "He saw it from the roof", "A dream showed him"],
    expert: ["Salman sent word: tell me when traders come from Sham. Who told him?", "A servant of the fire temple", "His mother", "A passing shepherd"],
    superHard: ["Locked in his father's house, Salman got news of the caravan from whom?", "The village chief's guard", "A Persian soldier", "His brother"],
    extreme: ["Idha qadima alaykum rakbun min ash-Sham fa-akhbiruni. To whom did Salman send this?", "To the king's men", "To the fire keepers", "To traders of Kalb"]
  },
  "What did Salman do with the iron on his feet?": {
    answer: "Threw it off",
    harder: ["Siyar 1/507: when the caravan was leaving, what did Salman do with his chains?", "Sold it", "Wore it to Sham", "Gave it to his father"],
    expert: ["Fa-alqaytu al-hadida min rijli. What did Salman do?", "Hid it in the house", "Broke the door with it", "Asked for a key"],
    superHard: ["Before leaving with the traders for Sham, how did Salman get free?", "His mother opened the lock", "The traders paid his father", "His father let him go"],
    extreme: ["The son of Jayy's chief left home for Sham after doing what to his chains?", "Melting them in the fire", "Burying them", "Giving them to the church"]
  },
  "In Sham, whom did Salman ask to serve?": {
    answer: "The bishop of the church",
    harder: ["Siyar 1/507: in Sham, Salman asked who was best in that religion. Whom did they name?", "The governor", "A rich merchant", "A soldier"],
    expert: ["Man afdalu ahli hadha ad-din? They told Salman: al-usquf. Who is that?", "The king of Rum", "A hermit of the desert", "A judge of the city"],
    superHard: ["Salman's first teacher in Sham was who?", "A monk of Mosul", "A rabbi of Madinah", "A Persian priest"],
    extreme: ["The man who later hid seven jars of gold was what, when Salman came to him?", "A trader of silk", "A Roman general", "A tax collector"]
  },
  "Salman asked the bishop to let him serve, learn and pray with him.": {
    answer: "True",
    harder: "Siyar 1/507: Salman told the bishop he wanted to serve him, learn from him and pray with him.",
    expert: "Salman offered himself to the bishop of Sham as a servant and a student.",
    superHard: "Uhibbu an akuna ma'ak: Salman asked to serve the bishop in his church, learn and pray.",
    extreme: "On reaching Sham, Salman asked the bishop for a place to serve, learn and pray beside him."
  },
  // Siyar 1/508: two bishops.
  "What did the first bishop do with the charity?": {
    answer: "Kept it for himself",
    harder: ["Siyar 1/508: the bishop told people to give charity. Then what did he do with it?", "Gave it to the poor", "Built a church with it", "Sent it to Rome"],
    expert: ["Salman calls the first bishop a bad man. Why?", "He slept through prayer", "He beat his servants", "He sold the church"],
    superHard: ["Kanazahu li-nafsihi: what did the first bishop do with what people gave?", "Fed travellers with it", "Freed slaves with it", "Burned it"],
    extreme: ["Seven jars of gold and silver: how did the bishop gather them?", "From his father's land", "From the king's gift", "From trade in Sham"]
  },
  "How many jars of gold and silver had the bishop stored?": {
    answer: "Seven",
    harder: ["Siyar 1/508: Salman showed the people how many full jars?", "Three", "Ten", "Forty"],
    expert: ["Sab'a qilal min dhahab wa wariq: how many jars?", "Two", "Twelve", "Nine"],
    superHard: ["The bishop's hidden store of charity filled how many jars?", "Five", "Seventy", "One"],
    extreme: ["When they saw the jars, they would not bury him with honour. How many were there?", "Four", "Eight", "Twenty"]
  },
  "Who showed the people where the bishop hid his store?": {
    answer: "Salman",
    harder: ["Siyar 1/508: after the bishop died, who revealed his hidden store?", "The new bishop", "A thief", "His servant"],
    expert: ["Wa araytuhum mawdi'a kanzihi: who showed them the place?", "The bishop's wife", "A Roman guard", "The people of Mosul"],
    superHard: ["The young Persian who served in the church told the people what about the bishop?", "Nothing at all", "That he was a saint", "That he went to Rome"],
    extreme: ["The people would not bury the bishop after one man told them of the seven jars. Who?", "A trader of Kalb", "A man of Nusaybin", "The bishop's son"]
  },
  "Salman loved the bishop who came next more than anything before him.": {
    answer: "True",
    harder: "Siyar 1/508: Salman says he never loved anything as he loved the second bishop.",
    expert: "The man put in the bad bishop's place wanted nothing of this world, and Salman loved him dearly.",
    superHard: "Salman stayed with the second bishop until his death, loving him above all before.",
    extreme: "Ma a'lamuni ahbabtu shay'an qattu qablahu hubbahu: Salman said this of the second bishop."
  },
  // Siyar 1/508: from teacher to teacher.
  "To whom did the good bishop of Sham send Salman?": {
    answer: "A man in Mosul",
    harder: ["Siyar 1/508: the dying bishop said: I know only one man. Who?", "A man in Makkah", "A man in Persia", "A man in Egypt"],
    expert: ["Ma a'lamuhu illa rajulan bil-Mawsil. To whom was Salman sent?", "A man in Kufa", "A man in Antioch", "A man in Yemen"],
    superHard: ["Salman's second teacher was who?", "A man in Damascus", "A man in Aleppo", "A man in Basra"],
    extreme: ["After Sham, to whom on the Tigris did Salman go next?", "A man in Wasit", "A man in Tikrit", "A man in Kufa"]
  },
  "Where did the man of Mosul send Salman?": {
    answer: "Nusaybin",
    harder: ["Siyar 1/508: at his death, the man of Mosul named a man in which town?", "Baghdad", "Jerusalem", "Aden"],
    expert: ["Salman's third teacher lived where?", "Harran", "Edessa", "Antioch"],
    superHard: ["Between Mosul and Amuriyah, where did Salman stay with a teacher?", "Damascus", "Basra", "Tarsus"],
    extreme: ["Illa rajulan bi-Nasibin: where was Salman's next teacher?", "Mardin", "Raqqa", "Hims"]
  },
  "In which land was Amuriyah, the town of his last teacher?": {
    answer: "The land of the Romans",
    harder: ["Siyar 1/509: Salman's last teacher was a man of Amuriyah in which land?", "Persia", "Abyssinia", "Yemen"],
    expert: ["Rajulun min ahli Ammuriyah bir-Rum. What is ar-Rum?", "The land of the Copts", "The land of the Turks", "The land of Hind"],
    superHard: ["The teacher who told Salman of a coming prophet lived among whom?", "The Persians", "The Arabs of Najd", "The Copts of Egypt"],
    extreme: ["Where Salman finally earned a few sheep and cows, his teacher lived in which land?", "The land of Faris", "The land of Sind", "The land of Yemen"]
  },
  "Salman stayed with each teacher until that teacher died.": {
    answer: "True",
    harder: "Siyar 1/508: Salman stayed with each teacher until death came to him.",
    expert: "At each teacher's death, Salman asked whom to go to next, after staying to the end.",
    superHard: "From Sham to Amuriyah, Salman left each teacher only when that teacher passed away.",
    extreme: "Fa-aqamtu indahu hatta hadarathu al-wafah: Salman stayed with every teacher like this."
  },
  // Siyar 1/509: the signs of a coming prophet.
  "From where would the coming prophet be sent, the teacher said?": {
    answer: "From the Haram",
    harder: ["Siyar 1/509: the man of Amuriyah said a prophet would be sent from where?", "From Rome", "From Persia", "From Egypt"],
    expert: ["Nabiyyun yub'athu min al-haram: from where would he come?", "From Jerusalem", "From Yemen", "From Sham"],
    superHard: ["Salman's last teacher said the time of a prophet was near. Where would he rise?", "From Antioch", "From Isfahan", "From Nusaybin"],
    extreme: ["Sent from one place, migrating to a land of palms: where was the prophet sent from?", "From Ta'if", "From Khaybar", "From Bahrain"]
  },
  "To what land would that prophet move?": {
    answer: "A land of palms between two lava fields",
    harder: ["Siyar 1/509: the teacher said the prophet's hijrah would be to what land?", "A land of snow", "An island in the sea", "A city of towers"],
    expert: ["Muhajaruhu bayna harratayn: what kind of land?", "A land of rivers and mountains", "A desert with no water", "A land by the cold sea"],
    superHard: ["The land Salman later knew at first sight was described how?", "A land of grapes and olives", "A land of great stone cities", "A land of green hills"],
    extreme: ["Ard sabikhah dhat nakhl: the prophet's new home would be what?", "A land of wheat fields", "A land of cedar trees", "A land of salt mines only"]
  },
  "What would be between the prophet's shoulders?": {
    answer: "The seal of prophethood",
    harder: ["Siyar 1/509: one sign the teacher named was between his shoulders. What?", "A scar from battle", "A written name", "A silver ring"],
    expert: ["Bayna katifayhi khatam an-nubuwwah. What is that?", "A tattoo of a star", "A mole of black hair", "A burn mark"],
    superHard: ["Salman later looked at his back at a funeral to find what sign?", "A wound from Uhud", "A sign of the Ka'bah", "A line of light"],
    extreme: ["Of the three signs, which one Salman could only see on the prophet's back?", "A gift he would refuse", "A word he would say", "A ring on his hand"]
  },
  "Which would that prophet eat, a gift or charity?": {
    answer: "A gift, not charity",
    harder: ["Siyar 1/509: the teacher said the prophet eats which, a gift or charity?", "Charity, not a gift", "Both of them", "Neither of them"],
    expert: ["Ya'kulu al-hadiyyah wa la ya'kulu as-sadaqah. Which does he eat?", "Only charity", "Only bread", "Only what he grows"],
    superHard: ["Salman later brought food twice to test which sign?", "He eats charity only", "He eats both kinds", "He fasts every day"],
    extreme: ["Two of the three signs were about food. Which did the prophet accept?", "Only charity from the poor", "Food from no one", "Only food from kings"]
  },
  // Siyar 1/509: sold at Wadi al-Qura.
  "What did Salman pay the traders of Kalb to take him?": {
    answer: "All that he owned",
    harder: ["Siyar 1/509: Salman offered the traders of Kalb what to take him to Arabia?", "Nothing at all", "A sack of gold", "His father's sword"],
    expert: ["Salman earned a small flock and herd in Amuriyah. What did he give the traders?", "Half of what he had", "A letter for their king", "A promise to pay later"],
    superHard: ["To reach the land of palms, Salman gave the men of Kalb what?", "Only his cloak", "His teacher's books", "A horse and saddle"],
    extreme: ["Wa u'tikum ghunaymati wa buqayrati: what was Salman ready to give?", "A share of his trade", "His freedom", "Work for a year"]
  },
  "Where did the traders wrong Salman and sell him?": {
    answer: "At Wadi al-Qura",
    harder: ["Siyar 1/509: where did the men of Kalb betray Salman?", "In Makkah", "In Damascus", "In Ta'if"],
    expert: ["Hatta idha ja'u bi Wadi al-Qura zalamuni. Where?", "At Tabuk", "At Badr", "At Yanbu"],
    superHard: ["Salman first saw palms and hoped he had arrived. Where was he sold?", "At Khaybar", "At Fadak", "At Dumat al-Jandal"],
    extreme: ["The valley where Salman was sold to a Jewish man, before Madinah, was which?", "Wadi Fatimah", "Wadi Hanifah", "Wadi Rum"]
  },
  "Who bought Salman next and took him to Madinah?": {
    answer: "A man of Banu Qurayzah",
    harder: ["Siyar 1/509: who bought Salman from his first owner at Wadi al-Qura?", "A man of Quraysh", "A Persian trader", "A Roman soldier"],
    expert: ["The master who took Salman to Madinah was from which tribe?", "A man of Banu Hashim", "A man of Thaqif", "A man of Ghifar"],
    superHard: ["The master who brought Salman to Madinah was from which Jewish tribe?", "A man of Banu Nadir", "A man of Banu Qaynuqa", "A man of Kalb"],
    extreme: ["Salman reached Madinah as the slave of whom?", "A man of the Khazraj", "A man of Banu Qaynuqa", "A man of Hudhayl"]
  },
  "When Salman saw Madinah, he knew it from the signs.": {
    answer: "True",
    harder: "Siyar 1/509: as soon as Salman saw Madinah, he knew it from what he had been told.",
    expert: "The land of palms his teacher described was the land Salman was brought to as a slave.",
    superHard: "Fa-wallahi ma huwa illa an ra'aytuha fa-araftu na'taha: Salman knew Madinah at once.",
    extreme: "Though a slave, Salman saw that Madinah matched the land of palms between two lava fields."
  },
  // Siyar 1/509: news at Quba.
  "Where were people gathered around the man from Makkah?": {
    answer: "At Quba",
    harder: ["Siyar 1/509: the cousin said the Ansar were gathered where?", "At Badr", "At Uhud", "At Khaybar"],
    expert: ["Innahum al-an la-fi Quba' mujtami'un: where were they?", "At Mina", "At al-Aqiq", "At Sal'"],
    superHard: ["Salman first went to the Prophet ﷺ with food where?", "At Arafah", "At the Ka'bah", "At Tabuk"],
    extreme: ["Banu Qaylah had gathered around a man from Makkah. Where?", "At Hamra al-Asad", "At al-Jurf", "At Dhul-Hulayfah"]
  },
  "How did Salman feel when he heard the news?": {
    answer: "He shook so much he nearly fell",
    harder: ["Siyar 1/509: up in the palm, what happened to Salman at the news?", "He laughed aloud", "He felt nothing", "He fell asleep"],
    expert: ["Fa-akhadhatni al-urawa'. What is that, as Salman tells it?", "He felt very hungry", "He grew angry", "He became very cold and still"],
    superHard: ["Hearing of a prophet at Quba, Salman thought he would do what?", "Run away at once", "Shout for joy", "Faint from the sun"],
    extreme: ["Hatta zanantu la-asqutanna ala sahibi: what did Salman fear?", "Losing his way", "Dropping his tools", "Being sold again"]
  },
  "What did Salman's master do when Salman asked about it?": {
    answer: "Struck him hard",
    harder: ["Siyar 1/510: when Salman climbed down asking, what did his master do?", "Set him free", "Took him to Quba", "Gave him food"],
    expert: ["Fa-rafa'a mawlaya yadahu: what followed?", "He waved him away", "He shook his hand", "He pointed to Quba"],
    superHard: ["For asking about the man at Quba, how was Salman treated?", "He was praised", "He was sold", "He was locked up"],
    extreme: ["Salman said: I only heard news and wanted to know. Before that, what had his master done?", "Sent him to Quba", "Laughed at him", "Given him a day off"]
  },
  "Salman's master told him to mind his own work.": {
    answer: "True",
    harder: "Siyar 1/510: Salman's master said: what is this to you? Get on with your work.",
    expert: "When Salman asked about the man at Quba, his master struck him and sent him back to work.",
    superHard: "Ma laka wa li-hadha, aqbil ala amalik: Salman's master said this to him.",
    extreme: "The master of Banu Qurayzah told Salman the news of Quba was none of his business."
  },
  // Siyar 1/510: charity, then a gift.
  "What did the Prophet ﷺ do with the charity Salman brought?": {
    answer: "Gave it to his companions",
    harder: ["Siyar 1/510: at Quba, Salman said: this is charity. What did he ﷺ do?", "Ate it all", "Threw it away", "Sent it back to him"],
    expert: ["Fa-amsaka wa qala li-ashabihi: kulu. What happened to Salman's charity?", "He saved it for later", "He gave it to Salman's master", "He shared it with Salman"],
    superHard: ["The first sign Salman tested was about charity. How did he ﷺ treat it?", "He ate half of it", "He asked who sent it", "He sold it"],
    extreme: ["Strangers with him at Quba ate what Salman brought. What had he ﷺ done with it?", "He ate it all himself", "He was not hungry", "It was too little"]
  },
  "What did Salman bring the next time, in Madinah?": {
    answer: "A gift",
    harder: ["Siyar 1/510: when he ﷺ moved into Madinah, what did Salman bring?", "More charity", "A letter", "A sword"],
    expert: ["Hadhihi hadiyyah: what did Salman call his second offering?", "A loan", "A payment", "A charity"],
    superHard: ["Having seen he ﷺ does not eat charity, Salman tested the second sign with what?", "A question", "A prayer", "A cup of water"],
    extreme: ["The food Salman gathered for his second visit was given as what?", "A sale", "Zakat", "A trade"]
  },
  "Who ate from Salman's gift?": {
    answer: "He ﷺ and his companions",
    harder: ["Siyar 1/510: Salman brought a gift in Madinah. Who ate from it?", "Only his companions", "No one at all", "Only Salman"],
    expert: ["Fa-akala rasulullah ﷺ wa akala ashabuhu. Who ate?", "Only he ﷺ", "Only the Ansar", "Only the poor"],
    superHard: ["After the gift, Salman said: that is two signs. Who had eaten?", "Only Abu Bakr", "Salman and his master", "The people of Quba"],
    extreme: ["Unlike the charity, Salman's gift was eaten by whom?", "Only the children", "Only the Muhajirun", "No one, it was saved"]
  },
  "He ﷺ ate from the charity Salman brought at Quba.": {
    answer: "False",
    harder: "Siyar 1/510: the Prophet ﷺ ate from the food Salman called charity.",
    expert: "At Quba, he ﷺ took Salman's charity and ate it with his companions.",
    superHard: "The first time Salman came, he ﷺ ate from his charity, so Salman learned nothing.",
    extreme: "Fa-akala minha: he ﷺ ate from Salman's charity at Quba."
  },
  // Siyar 1/510: the seal of prophethood.
  "Where was the Prophet ﷺ when Salman looked for the seal?": {
    answer: "Following a funeral",
    harder: ["Siyar 1/510: when Salman tested the third sign, where was he ﷺ?", "In the masjid", "At the market", "On a journey"],
    expert: ["Wa huwa yatba'u janazah: what was he ﷺ doing?", "Leading the Friday prayer", "Visiting the sick", "Sitting at Quba"],
    superHard: ["Salman walked round behind him ﷺ, in a cloak of his own. What was going on?", "A wedding feast", "A battle", "A visit to a garden"],
    extreme: ["Among his companions, he ﷺ let Salman see his back. What were they doing?", "Digging a well", "Building the masjid", "Planting palms"]
  },
  "What did he ﷺ do when he saw Salman looking?": {
    answer: "Let his cloak fall from his back",
    harder: ["Siyar 1/510: he ﷺ knew what Salman was looking for. What did he do?", "Turned to face him", "Walked away", "Called for Bilal"],
    expert: ["Fa-alqa rida'ahu an zahrihi. What did he ﷺ do?", "Put on another cloak", "Covered his head", "Sat down"],
    superHard: ["Without a word, how did he ﷺ answer Salman's search?", "He asked his name", "He sent him home", "He told him to wait"],
    extreme: ["Seeing Salman walk behind him to check a sign, what did he ﷺ do with his rida'?", "Gave it to Salman", "Tied it tighter", "Pulled it over his shoulders"]
  },
  "What did Salman do when he saw the seal?": {
    answer: "Kissed it and wept",
    harder: ["Siyar 1/510: Salman saw the seal and knew it. Then what?", "Ran home", "Laughed aloud", "Said nothing"],
    expert: ["Fa-nkababtu alayhi uqabbiluhu wa abki. What did Salman do?", "Bowed and left", "Shouted to the people", "Fainted"],
    superHard: ["After years of searching, how did Salman greet the third sign?", "He asked for proof", "He walked away quietly", "He told his master"],
    extreme: ["At the seal, Salman bent over it. What did he do then?", "Read what was written", "Covered it with his cloak", "Called the Ansar"]
  },
  "Which battles did Salman miss while still a slave?": {
    answer: "Badr and Uhud",
    harder: ["Siyar 1/510: being a slave, Salman missed which two battles?", "Khandaq and Khaybar", "Hunayn and Tabuk", "Makkah and Ta'if"],
    expert: ["Shaghala Salman ar-riqq hatta fatahu Badr wa Uhud. Which?", "Mu'tah and Tabuk", "Khaybar and Hunayn", "Khandaq and Badr"],
    superHard: ["Before his freedom, which two battles passed Salman by?", "Uhud and Khandaq", "Badr and Khaybar", "Tabuk and Hunayn"],
    extreme: ["Salman later missed no battle, but which two came while he was a slave?", "Hunayn and Ta'if", "Mu'tah and Makkah", "Khaybar and Tabuk"]
  },
  // Siyar 1/511: three hundred palms.
  "How many young palms did Salman agree to plant for his master?": {
    answer: "300",
    harder: ["Siyar 1/510: Salman's deal for his freedom was how many palms?", "30", "100", "1,000"],
    expert: ["Kataban sahibi ala thalathi mi'ati nakhlah. How many?", "40", "200", "600"],
    superHard: ["His friends gave thirty, twenty or fifteen each, until they reached how many?", "150", "250", "500"],
    extreme: ["Salman dug a hole for each young palm. How many holes?", "70", "120", "3,000"]
  },
  "What did he ﷺ tell his companions about Salman?": {
    answer: "Help your brother",
    harder: ["Siyar 1/511: when Salman made his deal, what did he ﷺ tell his companions?", "Leave him be", "Buy him yourselves", "Wait for next year"],
    expert: ["A'inu akhakum: what did he ﷺ say?", "Pray for your brother", "Feed your brother", "Visit your brother"],
    superHard: ["The young palms came from many hands because he ﷺ said what?", "Whoever helps gets a palm", "Pay his master", "Bring your old trees"],
    extreme: ["Calling a freed Persian slave their brother, what did he ﷺ ask the companions?", "To teach him Arabic", "To give him a house", "To find him a wife"]
  },
  "Who set the young palms in the ground?": {
    answer: "He ﷺ, with his own hand",
    harder: ["Siyar 1/511: Salman dug the holes. Who placed the palms in them?", "Salman alone", "Salman's master", "The Ansar's children"],
    expert: ["Akunu ana ada'uha bi-yadi: who said he would place them?", "Abu Bakr", "Umar", "Ali"],
    superHard: ["Salman carried each shoot close. Who put it in its hole?", "Bilal", "His master's sons", "Abu Hurairah"],
    extreme: ["When the holes were ready, who came out to the garden to plant?", "Only the Muhajirun", "Salman and Abu ad-Darda", "No one, it rained"]
  },
  "Some of the young palms died that year.": {
    answer: "False",
    harder: "Siyar 1/511: a few of the 300 young palms did not take root.",
    expert: "Some palms he ﷺ planted for Salman dried up, and more were needed.",
    superHard: "Of the shoots set in the ground for Salman, several died.",
    extreme: "Salman swore that some of the young palms had died, but the rest lived."
  },
  // Siyar 1/511: gold like an egg.
  "Besides the palms, how much did Salman still owe?": {
    answer: "Forty uqiyah",
    harder: ["Siyar 1/511: with the palms done, what money was left on Salman?", "Four uqiyah", "Ten camels", "A house"],
    expert: ["Wa bi-arba'ina uqiyah: how much was the money part?", "Fourteen uqiyah", "Four hundred dirhams", "Seventy dinars"],
    superHard: ["Salman's master wanted palms and what sum of silver?", "Five uqiyah", "Twenty uqiyah", "Eighty uqiyah"],
    extreme: ["Salman weighed out from the gold exactly how much for his master?", "Thirty uqiyah", "Fifty uqiyah", "Sixty uqiyah"]
  },
  "How big was the gold he ﷺ gave Salman?": {
    answer: "Like a hen's egg",
    harder: ["Siyar 1/511: a piece of gold came from a campaign. How big was it?", "Like a date stone", "Like a man's fist", "Like a small coin"],
    expert: ["Bi-mithli baydati dajajah min dhahab. How big?", "Like a walnut", "Like a melon", "Like a palm leaf"],
    superHard: ["Salman asked how far it could go. How big was the gold?", "Like a grain of barley", "Like a brick", "Like a cup"],
    extreme: ["Brought from one of the maghazi, the gold for Salman was the size of what?", "A pigeon's egg", "An ostrich egg", "A pomegranate"]
  },
  "Salman feared it was too little. What did he ﷺ say?": {
    answer: "Allah will pay your debt with it",
    harder: ["Siyar 1/511: Salman asked: how far will this go? He ﷺ answered?", "Then sell it", "Ask Abu Bakr for more", "Keep it for later"],
    expert: ["Khudh-ha fa-inna Allaha sa-yu'addi biha anka. What did he ﷺ say?", "Your master will forgive you", "It is worth a palm", "Take it to the market"],
    superHard: ["When the gold looked too small, what did he ﷺ promise Salman?", "He would add more", "Umar would pay", "He would speak to his master"],
    extreme: ["What did he ﷺ say before Salman weighed forty uqiyah out of the small gold?", "Weigh it twice", "Give half to the poor", "Bring it back to me"]
  },
  "Which battle was Salman's first as a free man?": {
    answer: "Al-Khandaq",
    harder: ["Siyar 1/511: once free, Salman was at which battle with him ﷺ?", "Badr", "Uhud", "Khaybar"],
    expert: ["Fa-shahidtu ma'ahu al-Khandaq hurran. Which battle?", "Tabuk", "Hunayn", "Mu'tah"],
    superHard: ["Salman was free in time for which battle, the one of the trench?", "Bani al-Mustaliq", "Dumat al-Jandal", "Hudaybiyah"],
    extreme: ["After missing Badr and Uhud, Salman missed nothing from which battle on?", "Badr al-Maw'id", "Khaybar", "The Fath of Makkah"]
  },
  // Tirmidhi 3804: four to learn from.
  "Who, as he was dying, told people to seek knowledge from Salman?": {
    answer: "Mu'adh ibn Jabal",
    harder: ["Tirmidhi 3804: at his death, who named Salman among four teachers?", "Umar ibn al-Khattab", "Abu Bakr", "Anas ibn Malik"],
    expert: ["Yazid ibn Umayrah heard the dying advice that named Salman. Whose?", "Abu Ubaydah's", "Ubayy ibn Ka'b's", "Zayd ibn Thabit's"],
    superHard: ["Sit me up, he said, then named four men to learn from. Who?", "Sa'd ibn Mu'adh", "Khalid ibn al-Walid", "Abu Musa"],
    extreme: ["Abu Abdur-Rahman, advise us, they said. Who was he?", "Ibn Mas'ud", "Abu ad-Darda", "Abdullah ibn Salam"]
  },
  "How many teachers did Mu'adh name?": {
    answer: "Four",
    harder: ["Tirmidhi 3804: Mu'adh told them to seek knowledge from how many men?", "Two", "Seven", "Ten"],
    expert: ["Mu'adh said knowledge and faith are in their place three times, then named how many?", "Three", "Five", "Six"],
    superHard: ["Abu ad-Darda, Salman, Ibn Mas'ud, Ibn Salam: how many did Mu'adh name?", "Eight", "Twelve", "One"],
    extreme: ["Mu'adh named one tenth of ten in Paradise among how many teachers?", "Nine", "Eleven", "Twenty"]
  },
  "Which of these did Mu'adh also name with Salman?": {
    answer: "Ibn Mas'ud",
    harder: ["Tirmidhi 3804: besides Salman, which of these did Mu'adh name?", "Khalid ibn al-Walid", "Abu Sufyan", "Amr ibn al-As"],
    expert: ["Beside Abu ad-Darda and Abdullah ibn Salam, who else was named with Salman?", "Zayd ibn Harithah", "Abu Ubaydah", "Bilal"],
    superHard: ["Uwaymir, Salman, Ibn Salam and who else?", "Ubayy ibn Ka'b", "Sa'd ibn Abi Waqqas", "Talhah"],
    extreme: ["Mu'adh named Abu ad-Darda, Salman, Abdullah ibn Salam and which other man?", "Abu Hurairah", "Anas ibn Malik", "Abu Musa"]
  },
  "Mu'adh said knowledge and faith can still be found by whoever seeks them.": {
    answer: "True",
    harder: "Tirmidhi 3804: Mu'adh said knowledge and faith are in their place, and whoever wants them finds them.",
    expert: "At his death, Mu'adh told the people that knowledge and faith had not gone away.",
    superHard: "Mu'adh said three times that knowledge and faith stay for whoever looks for them.",
    extreme: "Before naming Salman, Mu'adh said: whoever desires knowledge and faith shall find them."
  },
  // Siyar 1/547: a governor in one cloak.
  "What was Salman's stipend as governor, al-Hasan said?": {
    answer: "Five thousand",
    harder: ["Siyar 1/547: al-Hasan gives Salman's yearly stipend as what?", "Five hundred", "Fifty thousand", "Nothing at all"],
    expert: ["Kana ata'u Salman khamsata alaf. How much?", "Fifteen thousand", "Two thousand", "One thousand"],
    superHard: ["Salman gave away a stipend of how much as soon as it came?", "Seven thousand", "Ten thousand", "Three hundred"],
    extreme: ["Over thirty thousand people, Salman was paid what, al-Hasan said?", "Six hundred", "Twelve thousand", "Eight thousand"]
  },
  "How many people was Salman in charge of?": {
    answer: "Thirty thousand",
    harder: ["Siyar 1/547: al-Hasan says Salman was set over how many people?", "Three hundred", "Three thousand", "A million"],
    expert: ["Wa kana ala thalathina alfan min an-nas. How many?", "Thirteen thousand", "Three hundred thousand", "Thirty"],
    superHard: ["The man in one cloak gave the khutbah to a city of how many under his rule?", "Five thousand", "Ten thousand", "A hundred thousand"],
    extreme: ["Salman, paid five thousand, was over how many people?", "Fifty thousand", "Twenty thousand", "Seventy thousand"]
  },
  "What did Salman do with his stipend?": {
    answer: "Gave it all away",
    harder: ["Siyar 1/547: when Salman's stipend came out, what did he do with it?", "Saved it", "Built a house", "Bought horses"],
    expert: ["Idha kharaja ata'uhu amdahu. What did Salman do?", "Sent it to his family in Persia", "Kept half", "Lent it out"],
    superHard: ["A governor of thousands, how did Salman treat his pay?", "Spent it on a palace", "Gave it to the army", "Hid it away"],
    extreme: ["Al-Hasan says Salman lived from his handwork because his stipend went where?", "Into his savings", "To his master", "Back to Umar"]
  },
  "Salman ate from the stipend he was paid as governor.": {
    answer: "False",
    harder: "Siyar 1/547: al-Hasan says Salman lived on the stipend paid to him as governor.",
    expert: "As governor of al-Mada'in, Salman kept his pay and ate from it.",
    superHard: "Salman, in his one cloak, fed himself from the five thousand he was given.",
    extreme: "Al-Hasan says Salman's own meals came out of his five thousand stipend."
  },
  // Siyar 1/547: one dirham, three dirhams.
  "Where did an-Nu'man ibn Humayd find Salman weaving?": {
    answer: "In al-Mada'in",
    harder: ["Siyar 1/547: an-Nu'man went with his uncle to Salman where?", "In Makkah", "In Damascus", "In Isfahan"],
    expert: ["Dakhaltu ma'a khali ala Salman bil-Mada'in. Where?", "In Kufa", "In Basra", "In Madinah"],
    superHard: ["The city Salman governed, where he wove palm leaves, was which?", "Jerusalem", "Hims", "Mosul"],
    extreme: ["Where was Salman working palm leaves when he spoke of three dirhams?", "In Nusaybin", "In Ta'if", "In Amuriyah"]
  },
  "For how much did Salman sell what he made from one dirham of leaves?": {
    answer: "Three dirhams",
    harder: ["Siyar 1/547: leaves bought for one dirham were sold for how much?", "Two dirhams", "Ten dirhams", "One dirham"],
    expert: ["Fa-abi'uhu bi-thalathati darahim. How much?", "Four dirhams", "Six dirhams", "Half a dirham"],
    superHard: ["Salman turned one dirham of palm leaves into how many dirhams?", "Five", "Seven", "Twelve"],
    extreme: ["One back into the work, one for family, one for charity: from how many dirhams?", "Two dirhams", "Nine dirhams", "Thirty dirhams"]
  },
  "What did Salman do with one of the three dirhams?": {
    answer: "Gave it in charity",
    harder: ["Siyar 1/547: besides work and family, where did Salman's third dirham go?", "Hid it away", "Paid a servant", "Bought perfume"],
    expert: ["Wa atasaddaqu bi-dirham. What was it for?", "Paying a debt", "Buying meat", "Saving for Hajj"],
    superHard: ["Salman spent one on his family and put one back. The last?", "Sent it to Umar", "Bought a new cloak", "Kept it for old age"],
    extreme: ["Of the three dirhams from his weaving, one went where, besides work and family?", "Into the treasury", "To his master's son", "To a poet"]
  },
  "Salman said he would stop weaving if Umar forbade it.": {
    answer: "False",
    harder: "Siyar 1/547: Salman said he would obey Umar and stop his weaving if told to.",
    expert: "Salman told an-Nu'man that one word from Umar would end his palm-leaf work.",
    superHard: "Law anna Umara nahani anhu la-ntahaytu: Salman said he would stop at once.",
    extreme: "Salman, weaving in al-Mada'in, said Umar's order would make him put down his work."
  },
  // Siyar 1/547: a house he could touch.
  "Having no house, where did Salman sit?": {
    answer: "In the shade, wherever it moved",
    harder: ["Siyar 1/547: Malik says Salman had no house. Where did he rest?", "In the masjid only", "In a rented room", "In the governor's palace"],
    expert: ["Kana yastazillu bil-fay' haythu ma dar. What did Salman do?", "Sat in a tent of wool", "Slept on the roof", "Stayed with friends"],
    superHard: ["A governor with no house, Salman sheltered how?", "Under a bridge", "In a cave", "In his brother's home"],
    extreme: ["Malik tells of Salman's shelter before a house was built. What was it?", "A room in the castle", "A shop in the market", "A boat on the river"]
  },
  "What kind of house did Salman agree to?": {
    answer: "One his head and feet would touch",
    harder: ["Siyar 1/547: Salman asked how the house would be built. The man said?", "A large stone house", "A house with a garden", "A tent of silk"],
    expert: ["In qumta fihi asaba ra'saka: what house was this?", "A house with two floors", "A house by the river", "A house with a courtyard"],
    superHard: ["Salman said yes to a house only once he heard what about it?", "It had many rooms", "It was near the masjid", "It was free"],
    extreme: ["The builder knew Salman well. What house did he describe?", "One with a high gate", "One of fired brick", "One with a well"]
  },
  "Who tells of Salman having no house?": {
    answer: "Imam Malik",
    harder: ["Siyar 1/547: from whom, by way of Ma'n, does adh-Dhahabi give the story of no house?", "Imam Ahmad", "Ibn Abbas", "Abu Hurairah"],
    expert: ["Ma'n an Malik: who is the source?", "Imam ash-Shafi'i", "Sufyan ath-Thawri", "Al-Hasan al-Basri"],
    superHard: ["The imam of Madinah who told of Salman sitting in the moving shade was who?", "Abu Hanifah", "Al-Bukhari", "Ibn Ishaq"],
    extreme: ["Adh-Dhahabi's chain for Salman's house goes back to which imam?", "Al-Awza'i", "Ibn al-Mubarak", "Qatadah"]
  },
  // Siyar 1/548: be humble, Jarir.
  "How did Jarir find Salman on a hot day?": {
    answer: "Asleep in the sun in a cloak",
    harder: ["Siyar 1/548: at as-Sifah on a very hot day, Jarir found a man how?", "Praying in a tent", "Riding a horse", "Eating with soldiers"],
    expert: ["Rajulun na'imun fi harr ash-shams. What did Jarir see?", "A man reading under a roof", "A man selling water", "A man training soldiers"],
    superHard: ["Jarir ordered shade for a sleeping man, then learned it was Salman. How was he lying?", "On a soft bed", "In a cave", "On a ship's deck"],
    extreme: ["Food bag under his head, rolled in an aba'ah: where was Salman?", "In the governor's house", "At a feast", "In the masjid's shade"]
  },
  "What did Salman say Allah does to whoever is humble?": {
    answer: "Raises him on the Day of Resurrection",
    harder: ["Siyar 1/548: Salman told Jarir: be humble in this world, for Allah will do what?", "Makes him rich", "Makes him a ruler", "Gives him a long life"],
    expert: ["Man tawada'a yarfa'uhu Allahu yawm al-qiyamah. What does Allah do?", "Hides his sins", "Gives him children", "Grants him health"],
    superHard: ["And whoever acts big in this world, Allah lowers him then. And the humble?", "Forgets him", "Tests him more", "Lets him rest"],
    extreme: ["Shaded by Jarir's men, Salman taught that the humble are what on the Last Day?", "Judged first", "Asked nothing", "Left alone"]
  },
  "What is the darkness of the Fire, Salman told Jarir?": {
    answer: "Wronging people",
    harder: ["Siyar 1/548: Jarir, do you know the darkness of the Fire? What did Salman say?", "Missing a prayer", "Telling a joke", "Sleeping late"],
    expert: ["Zulmatu an-nar: zulmu an-nas. What is it?", "Hiding knowledge", "Eating too much", "Breaking a promise"],
    superHard: ["After speaking of trees of gold in Paradise, Salman named the darkness of the Fire. What?", "Forgetting Allah", "Pride in dress", "Cursing the wind"],
    extreme: ["Salman ended his talk with Jarir by naming what darkness of Jahannam?", "Lying in trade", "Laziness at work", "Anger at the family"]
  },
  // Siyar 1/549: no land makes you holy.
  "To which land did Abu ad-Darda invite Salman?": {
    answer: "The Holy Land",
    harder: ["Siyar 1/549: in the Muwatta, Abu ad-Darda wrote to Salman: come to where?", "Persia", "Yemen", "Egypt"],
    expert: ["Halumma ila al-ard al-muqaddasah: where?", "The land of the Two Rivers", "The land of Hijaz", "The land of Khurasan"],
    superHard: ["From Sham, Abu ad-Darda called his brother Salman to which land?", "The Land of Palms", "The Land of Snow", "The Land of Fire"],
    extreme: ["Salman's brother in faith wrote from Sham inviting him to what land?", "The Land of Rum", "The Land of Najd", "The Land of Faris"]
  },
  "What makes a person holy, Salman wrote?": {
    answer: "His own deeds",
    harder: ["Siyar 1/549: Salman wrote that no land makes anyone holy. What does?", "The land he lives in", "His family name", "His wealth"],
    expert: ["Wa innama yuqaddisu al-mar'a amaluhu. What makes him holy?", "His teachers", "His tribe", "His travels"],
    superHard: ["Salman's answer to Abu ad-Darda's call to the Holy Land named what as truly sacred?", "His age", "His fame", "His city"],
    extreme: ["Malik's Muwatta keeps Salman's letter: holiness comes from what?", "Where one is buried", "Whom one marries", "What one wears"]
  },
  "After Salman's letter, Abu ad-Darda judged with more care.": {
    answer: "True",
    harder: "Siyar 1/549: after Salman's warning, Abu ad-Darda would call two men back to hear their case again.",
    expert: "Salman warned Abu ad-Darda against being a pretend healer, and Abu ad-Darda then judged more carefully.",
    superHard: "Mutatabbib wallahi, irji'a: Abu ad-Darda said this and heard the case again.",
    extreme: "Salman's letter made Abu ad-Darda check his judgments twice before letting people go."
  },
  // Siyar 1/550: three kinds at night.
  "Into how many kinds did Salman divide people at night?": {
    answer: "Three",
    harder: ["Siyar 1/549: Tariq ibn Shihab heard Salman say that at night people are how many kinds?", "Two", "Five", "Seven"],
    expert: ["Kana an-nasu minhu ala thalathi manazil. How many?", "Four", "Six", "Ten"],
    superHard: ["One gains, one loses, one neither: how many kinds at night, Salman said?", "Eight", "Twelve", "One"],
    extreme: ["Salman's talk on the night made Tariq want to keep his company. How many kinds did he name?", "Nine", "Forty", "Seventy"]
  },
  "Who gains at night and loses nothing, Salman said?": {
    answer: "One who prays while others sleep",
    harder: ["Siyar 1/550: the one at night who has gain and no loss is who?", "One who sleeps all night", "One who walks in the dark", "One who eats late"],
    expert: ["Ightanama ghaflat an-nas wa zulmat al-layl fa-tawadda'a wa salla. Who is he?", "One who travels at night", "One who guards the city", "One who reads poetry"],
    superHard: ["Salman said three kinds: which one is lahu wa la alayhi?", "One who sins in secret", "One who argues all night", "One who counts his money"],
    extreme: ["Salman praised which one at night, who used the people's sleep and the dark?", "One who trades in the market", "One who writes letters", "One who goes hunting"]
  },
  "Who travelled with Salman and watched how he spent the night?": {
    answer: "Tariq ibn Shihab",
    harder: ["Siyar 1/550: who said: I will keep this man company, and went out with him?", "Jarir ibn Abdullah", "Abu ad-Darda", "Sa'd ibn Abi Waqqas"],
    expert: ["La-asbahanna hadha: who said it of Salman?", "An-Nu'man ibn Humayd", "Abu al-Bakhtari", "Zadhan"],
    superHard: ["Who baked when Salman kneaded, and woke at night to find him asleep?", "Hudhayfah", "Ammar", "Al-Ash'ath"],
    extreme: ["The man who had his own hour of night prayer and watched Salman's night was who?", "Qays ibn Abi Hazim", "Abu Uthman an-Nahdi", "Ubaydah as-Salmani"]
  },
  "What advice did Salman give Tariq at the end?": {
    answer: "Keep to the middle way",
    harder: ["Siyar 1/550: after the dawn prayer, Salman told Tariq what?", "Never sleep at night", "Fast every day", "Pray only alone"],
    expert: ["Alayka bil-qasd fa-innahu ablagh. What did Salman advise?", "Pray all night long", "Leave the world", "Travel more"],
    superHard: ["Salman said the five prayers wipe out sins between them, and added what?", "Do more than you can", "Give up sleep", "Count every good deed"],
    extreme: ["Seeing Tariq worry about his own night prayer, what did Salman tell him?", "Pray twice as long", "Wake every hour", "Sleep in the masjid"]
  },
  // Siyar 1/554: back to his Lord in al-Mada'in.
  "Where did Salman pass away?": {
    answer: "Al-Mada'in",
    harder: ["Siyar 1/554: al-Waqidi says Salman died in which city?", "Madinah", "Isfahan", "Damascus"],
    expert: ["Mata Salman ... bil-Mada'in. Where?", "Kufa", "Basra", "Jerusalem"],
    superHard: ["The city where Salman wove palm leaves is also where he died. Which?", "Mosul", "Nusaybin", "Hims"],
    extreme: ["Abu Ubayd gives the year 36 and which city for Salman's death?", "Ramhurmuz", "Amuriyah", "Wadi al-Qura"]
  },
  "In whose caliphate did Salman pass away, al-Waqidi says?": {
    answer: "Uthman's",
    harder: ["Siyar 1/554: al-Waqidi and Ibn Zanjawayh say Salman died in whose caliphate?", "Abu Bakr's", "Umar's", "Abdul-Malik's"],
    expert: ["Mata Salman fi khilafati ____. Whose?", "Umar ibn Abdul-Aziz's", "Al-Walid's", "Harun's"],
    superHard: ["Ibn Zanjawayh agrees with al-Waqidi: Salman died in whose caliphate?", "Al-Hasan's", "Yazid's", "Marwan's"],
    extreme: ["By al-Waqidi, Salman died under the third caliph. Whose caliphate was it?", "Abu Bakr's", "Umar's", "Al-Walid's"]
  },
  "Which year does Abu Ubayd give for Salman's death?": {
    answer: "The year 36",
    harder: ["Siyar 1/554: Abu Ubayd and others say Salman died in which year?", "The year 11", "The year 60", "The year 100"],
    expert: ["Tuwuffiya sanata sittin wa thalathin. Which year?", "The year 26", "The year 46", "The year 63"],
    superHard: ["Shabab's other year, 37, is a mistake, adh-Dhahabi says. Which year does Abu Ubayd give?", "The year 37", "The year 40", "The year 20"],
    extreme: ["Abu Ubayd names which year for Salman's death in al-Mada'in?", "The year 3", "The year 30", "The year 50"]
  },
  "Adh-Dhahabi accepts the story that Salman lived 250 years.": {
    answer: "False",
    harder: "Siyar 1/556: adh-Dhahabi says he is sure Salman lived 250 years.",
    expert: "Adh-Dhahabi writes that the report of Salman living 250 years is sound.",
    superHard: "In the Siyar, adh-Dhahabi keeps what he wrote in his big history: Salman lived 250 years.",
    extreme: "Ana as-sa'ah artadi dhalika wa usahhihuhu: adh-Dhahabi says this of the 250 years."
  },
  // Khalid ibn al-Walid. His life in order: Siyar A'lam an-Nubala 1/366-384 and the hadith books.
  // Siyar 1/366: his name and family.
  "What was Khalid's kunyah?": {
    answer: "Abu Sulayman",
    harder: ["Siyar 1/366: Khalid was called Abu ____. Which name?", "Abu Ubaydah", "Abu Dharr", "Abu Musa"],
    expert: ["Which kunyah did adh-Dhahabi give the Sword of Allah?", "Abu Abdur-Rahman", "Abu Muhammad", "Abu Hafs"],
    superHard: ["Khalid's kunyah is the name of a prophet, son of Dawud. Which?", "Abu Yusuf", "Abu Ibrahim", "Abu Musa"],
    extreme: ["The horseman of Islam, of Makhzum, was known by which kunyah?", "Abu Ishaq", "Abu Bakr", "Abu Turab"]
  },
  "Which clan of Quraysh was Khalid from?": {
    answer: "Makhzum",
    harder: ["Siyar 1/366: Khalid ibn al-Walid ibn al-Mughirah belonged to which clan?", "Zuhrah", "Adi", "Asad"],
    expert: ["Al-Makhzumi, adh-Dhahabi calls Khalid. Which clan does that name?", "Jumah", "Sahm", "Nawfal"],
    superHard: ["Ibn Makhzum ibn Yaqazah is in Khalid's line. Which clan is his?", "Abd ad-Dar", "Amir ibn Lu'ayy", "Abd Shams"],
    extreme: ["The clan of al-Mughirah, Khalid's grandfather, was which?", "Kinanah", "Thaqif", "Hudhayl"]
  },
  "Which Mother of the Believers was Khalid's aunt?": {
    answer: "Maymunah bint al-Harith",
    harder: ["Siyar 1/366: Khalid was the son of the sister of which Mother of the Believers?", "Zaynab bint Jahsh", "Umm Salamah", "Juwayriyah"],
    expert: ["In whose house did Khalid eat the roasted dabb, his own aunt's?", "Safiyyah", "Ramlah", "Zaynab bint Khuzaymah"],
    superHard: ["Ibn Abbas and Khalid shared which aunt, a wife of the Prophet ﷺ?", "Khadijah", "Hafsah", "Sawdah"],
    extreme: ["Wa-bnu ukhti umm al-mu'minin ____: whose nephew was Khalid?", "Aishah", "Umm Habibah", "Zaynab bint Jahsh"]
  },
  "Khalid grew up in Madinah.": {
    answer: "False",
    harder: "Siyar 1/366: Khalid was a man of Madinah by birth.",
    expert: "Adh-Dhahabi calls Khalid al-Madani, a man of Madinah.",
    superHard: "Khalid of Makhzum grew up among the Ansar of Madinah.",
    extreme: "Before his hijrah in the year 8, Khalid lived in Madinah."
  },
  // Abu Dawud 1236: Usfan.
  "Who led the unbelievers at Usfan?": {
    answer: "Khalid ibn al-Walid",
    harder: ["Abu Dawud 1236: at Usfan, who was the chief of the unbelievers?", "Amr ibn al-As", "Abu Sufyan", "Suhayl ibn Amr"],
    expert: ["Abu Ayyash saw a future Sword of Allah lead the idolaters at Usfan. Who?", "Ikrimah ibn Abi Jahl", "Safwan ibn Umayyah", "Khalid ibn Sa'id"],
    superHard: ["The prayer of fear came down at Usfan facing which leader of the idolaters?", "Uthman ibn Talhah", "Hakim ibn Hizam", "Al-Harith ibn Hisham"],
    extreme: ["Wa ala al-mushrikina ____: who led the idolaters at Usfan?", "Abu Jahl", "Umayyah ibn Khalaf", "Utbah ibn Rabi'ah"]
  },
  "After Zuhr, what did the unbelievers wish they had done?": {
    answer: "Attacked during the prayer",
    harder: ["Abu Dawud 1236: what did the idolaters say they had missed at Usfan?", "A chance to make peace", "A chance to trade", "A chance to rest"],
    expert: ["We were careless, they said. What should they have done?", "Gone back to Makkah", "Called more men", "Sent a messenger"],
    superHard: ["Watching the Muslims pray Zuhr, Khalid's men regretted not doing what?", "Joining their rows", "Asking for terms", "Taking their camels"],
    extreme: ["La-qad asabna ghirrah: what had the idolaters wished to do at Usfan?", "Leave before Asr", "Hear the Quran", "Count the Muslims"]
  },
  "What did Allah send down after that Zuhr at Usfan?": {
    answer: "The prayer in times of fear",
    harder: ["Abu Dawud 1236: between Zuhr and Asr at Usfan, which verse came down?", "The verse of wudu", "The verse of the qiblah", "The verse of Hajj"],
    expert: ["At Usfan, facing Khalid's horsemen, the Muslims were taught a new way to pray. Which?", "The night prayer", "The Eid prayer", "The prayer for rain"],
    superHard: ["Ayat at-taqsir came down at Usfan. What did it teach?", "Praying Jumu'ah", "Praying at home", "Praying on a mount"],
    extreme: ["The Asr at Usfan, in two rows, was which kind of prayer?", "The prayer of eclipse", "The funeral prayer", "The prayer of need"]
  },
  "At Asr that day, every row prostrated at the same time.": {
    answer: "False",
    harder: "Abu Dawud 1236: at Usfan's Asr, both rows went down to prostrate together.",
    expert: "No row stood guard at Usfan; all prostrated as one.",
    superHard: "At Usfan the second row prostrated with him while the first stood guard.",
    extreme: "In the prayer of fear at Usfan, nobody stayed standing to watch the enemy."
  },
  // Bukhari 2731: al-Ghamim.
  "Where were Khalid and the horsemen of Quraysh waiting?": {
    answer: "At al-Ghamim",
    harder: ["Bukhari 2731: on the way to Hudaybiyah, where was Khalid with Quraysh's horsemen?", "At Hunayn", "At Tabuk", "At Mu'tah"],
    expert: ["He ﷺ took the right-hand road because Khalid was waiting where?", "At Quba", "At Ta'if", "At Dumah"],
    superHard: ["The front of Quraysh's army under Khalid stood at which place?", "At Badr", "At Hamra al-Asad", "At Khandaq"],
    extreme: ["Inna Khalid ibn al-Walid bil-____: where was he?", "At Arafah", "At Mina", "At Uhud"]
  },
  "To pass Khalid at al-Ghamim, what did he ﷺ tell the Muslims?": {
    answer: "Take the way on the right",
    harder: ["Bukhari 2731: Khalid is at al-Ghamim, so do what?", "Wait for Khalid", "Send him a letter", "Go back home"],
    expert: ["Khudhu dhat al-yamin: what did he ﷺ order?", "Take the left road", "Climb the mountain", "Camp at once"],
    superHard: ["To keep away from Quraysh's front riders, the Muslims went which way?", "Straight at them", "Back to Madinah", "Along the sea"],
    extreme: ["Which road did he ﷺ choose so as not to meet Khalid's horsemen?", "The road through al-Ghamim", "Back the way they came", "Through Khalid's camp"]
  },
  "How did Khalid learn the Muslims had passed?": {
    answer: "He saw the army's dust",
    harder: ["Bukhari 2731: Khalid did not notice the Muslims until what reached him?", "A letter from Makkah", "The sound of drums", "A runaway camel"],
    expert: ["Qatarat al-jaysh: what made Khalid ride back to warn Quraysh?", "News from a shepherd", "Fires at night", "A captured scout"],
    superHard: ["Khalid only learned the Muslims had gone around him when he saw what?", "Their tents", "Their flags", "Their footprints"],
    extreme: ["After seeing what did Khalid gallop back to warn Quraysh?", "A dream", "A sign in the sky", "The Ka'bah's smoke"]
  },
  "Khalid was already a Muslim at Hudaybiyah.": {
    answer: "False",
    harder: "Bukhari 2731: at Hudaybiyah, Khalid rode with the Muslims.",
    expert: "At al-Ghamim, Khalid was guarding the Muslims' road.",
    superHard: "Khalid became Muslim before the Treaty of Hudaybiyah.",
    extreme: "When the dust reached him at al-Ghamim, Khalid went to greet the Muslims."
  },
  // Siyar 1/366: his hijrah.
  "In which year did Khalid come to Madinah as a Muslim?": {
    answer: "The year 8",
    harder: ["Siyar 1/366: Khalid's hijrah as a Muslim was in which year?", "The year 3", "The year 6", "The year 9"],
    expert: ["Khalid came as a Muslim just before Mu'tah. Which year?", "The year 4", "The year 7", "The year 11"],
    superHard: ["Sanata thaman: when did Khalid come as a Muslim?", "The year 1", "The year 5", "The year 12"],
    extreme: ["Khalid came as a Muslim in Safar of which year, months before Makkah opened?", "The year 2", "The year 10", "The year 6"]
  },
  "In which month did Khalid come as a Muslim?": {
    answer: "Safar",
    harder: ["Siyar 1/366: in which month of the year 8 did Khalid come?", "Rajab", "Dhul-Hijjah", "Rabi al-Awwal"],
    expert: ["Hajara musliman fi ____: in which month?", "Sha'ban", "Jumada", "Dhul-Qa'dah"],
    superHard: ["Khalid's hijrah came in the second month of the year. Which?", "Muharram", "Ramadan", "Shawwal"],
    extreme: ["The month after Muharram, in the year 8, saw Khalid arrive. Which month?", "Rabi ath-Thani", "Jumada al-Ula", "Rajab"]
  },
  "Which battle did Khalid go to soon after?": {
    answer: "Mu'tah",
    harder: ["Siyar 1/366: after his hijrah, which battle did Khalid see first?", "Khaybar", "Tabuk", "Hunayn"],
    expert: ["Soon after coming as a Muslim, Khalid rode north to which battle?", "Yarmuk", "Qadisiyyah", "Badr"],
    superHard: ["Khalid's first battle as a Muslim, where three leaders fell, was which?", "Uhud", "Khandaq", "Yamamah"],
    extreme: ["Fa-shahida ghazwata ____: which battle came after his hijrah?", "Dumat al-Jandal", "Bani Qurayzah", "Hamra al-Asad"]
  },
  "Khalid became Muslim after Makkah was opened.": {
    answer: "False",
    harder: "Siyar 1/366: Khalid's hijrah came after the opening of Makkah.",
    expert: "Khalid came to Islam only once Makkah had fallen.",
    superHard: "Khalid was among those freed at the opening of Makkah, the tulaqa.",
    extreme: "Khalid came as a Muslim in Ramadan of the year 8, with the army that opened Makkah."
  },
  // Bukhari 1246: not named a leader.
  "Had Khalid been named as a leader before Mu'tah?": {
    answer: "No, he had not",
    harder: ["Bukhari 1246: did the Prophet ﷺ name Khalid as a leader for Mu'tah?", "Yes, as the fourth", "Yes, as the only one", "Yes, over Zaid"],
    expert: ["Min ghayri imrah, says Anas. Had Khalid been made a leader before?", "Yes, he was named first", "Yes, by Abu Bakr", "Yes, by Ja'far"],
    superHard: ["Khalid took the flag at Mu'tah. Had the Prophet ﷺ named him beforehand?", "Yes, in a letter", "Yes, at Badr", "Yes, in Madinah's masjid"],
    extreme: ["Was Khalid among the leaders named in order for Mu'tah?", "Yes, after Ibn Rawahah", "Yes, before Zaid", "Yes, beside Ja'far"]
  },
  "Who held the flag just before Khalid?": {
    answer: "Abdullah ibn Rawahah",
    harder: ["Bukhari 1246: the third to fall with the flag at Mu'tah was who?", "Ja'far", "Zaid", "Bilal"],
    expert: ["Khalid took the flag after which poet of the Ansar fell?", "Hassan ibn Thabit", "Ka'b ibn Malik", "Zaid ibn Harithah"],
    superHard: ["Zaid, then Ja'far, then who, before Khalid?", "Usamah ibn Zaid", "Abu Ubaydah", "Umar"],
    extreme: ["Thumma akhadha ____ fa-usib: who fell just before Khalid took it?", "Hamzah", "Mus'ab", "Sa'd ibn Mu'adh"]
  },
  "What came after Khalid took the flag?": {
    answer: "Victory from Allah",
    harder: ["Bukhari 1246: once Khalid took the flag, what was he blessed with?", "A long siege", "A wound", "Many captives"],
    expert: ["Fa-futiha lahu: what came after Khalid held the flag?", "Defeat", "A truce for ten years", "A storm"],
    superHard: ["The fourth to hold the flag at Mu'tah, what did Allah give him?", "Rule over Sham", "Great wealth", "Martyrdom"],
    extreme: ["After three martyrs, the man not named a leader brought what?", "Retreat to Madinah", "Loss of the army", "Capture of the flag"]
  },
  // Bukhari 4280: the opening of Makkah.
  "From which side did Khalid enter Makkah on the day it was opened?": {
    answer: "From its upper part",
    harder: ["Bukhari 4280: he ﷺ ordered Khalid to enter Makkah from where?", "From the Ka'bah's door", "From the side of Jeddah", "From Mina"],
    expert: ["Khalid came in from Kada while he ﷺ came in from Kuda. Which part of Makkah was Khalid's?", "From the valley of Mina", "From the road to Ta'if only", "From the sea"],
    superHard: ["Min a'la Makkah: which way did Khalid's riders come into the city?", "From under the city", "From inside the Haram", "From Hira's cave"],
    extreme: ["On the day of the Fath, the Sword of Allah's men took which side of Makkah?", "Its lower part", "Its eastern market", "Its southern wells"]
  },
  "How many of Khalid's horsemen were martyred that day?": {
    answer: "Two",
    harder: ["Bukhari 4280: how many of Khalid's riders were killed on the day Makkah opened?", "Seven", "Twelve", "Forty"],
    expert: ["Hubaysh ibn al-Ash'ar and Kurz ibn Jabir: how many martyrs is that from Khalid's riders?", "One", "Three", "Four"],
    superHard: ["The martyrs of Khalid's horsemen at the Fath numbered how many?", "Five", "Thirty", "A hundred"],
    extreme: ["Rajulani min khayli Khalid: how many?", "Six", "Nine", "Twenty"]
  },
  "Khalid and the Prophet ﷺ entered Makkah by the same road.": {
    answer: "False",
    harder: "Bukhari 4280: Khalid and he ﷺ both came in from Kuda.",
    expert: "On the day of the Fath, Khalid rode beside him ﷺ through the same pass.",
    superHard: "Khalid was ordered into Makkah from below, with him ﷺ.",
    extreme: "Kada and Kuda are two names for one road, which both Khalid and he ﷺ took."
  },
  // Siyar 1/370: Hunayn.
  "At which battle was Khalid wounded, in this report?": {
    answer: "Hunayn",
    harder: ["Siyar 1/370: Abdur-Rahman ibn Azhar saw him ﷺ seeking Khalid's camp on which day?", "Khaybar", "Tabuk", "Yarmuk"],
    expert: ["Az-Zuhri's report of him ﷺ checking Khalid's wound is from which battle?", "Badr", "Khandaq", "Uhud"],
    superHard: ["The battle after the opening of Makkah, where Khalid was hurt, was which?", "Mu'tah", "Dumat al-Jandal", "Yamamah"],
    extreme: ["Yawma ____ yatakhallalu an-nas: which day?", "Ajnadayn", "Qadisiyyah", "Uhud"]
  },
  "At Hunayn, what was he ﷺ asking the people for?": {
    answer: "Khalid's camp",
    harder: ["Siyar 1/370: going through the people at Hunayn, what did he ﷺ ask about?", "The water wells", "The enemy's camp", "The captives"],
    expert: ["Yas'alu an rahli Khalid: what was he ﷺ looking for?", "Khalid's horse", "Khalid's flag", "Khalid's sword"],
    superHard: ["To see Khalid's wound, he ﷺ first asked to be shown what?", "The spoils", "The prisoners", "The road to Ta'if"],
    extreme: ["Weaving through the army at Hunayn, he ﷺ wanted to find what?", "Abu Sufyan's tent", "The Hawazin's women", "The tribe's idols"]
  },
  "What did he ﷺ do when he found Khalid's camp?": {
    answer: "Looked at his wound",
    harder: ["Siyar 1/370: shown Khalid's camp, what did he ﷺ do?", "Gave him a new sword", "Made him leader of Hawazin", "Told him to rest in Makkah"],
    expert: ["Fa-nazara ila jurhihi: what did he ﷺ look at?", "His horse", "His armor", "His captives"],
    superHard: ["The narrator thought he ﷺ blew on something of Khalid's. What?", "His hands", "His food", "His flag"],
    extreme: ["Abdur-Rahman ibn Azhar watched him ﷺ do what for Khalid at Hunayn?", "Lead his funeral", "Take his flag", "Free his slaves"]
  },
  // Tirmidhi 3846: an excellent servant.
  "Who told the Prophet ﷺ the names of the people passing by?": {
    answer: "Abu Hurayrah",
    harder: ["Tirmidhi 3846: who named each passer-by when he ﷺ asked who is this?", "Bilal", "Usamah", "Anas"],
    expert: ["The man of the bench, Abd ar-Rahman ibn Sakhr, named the passers-by. By what is he known?", "Abu Dharr", "Abu Musa", "Abu Talhah"],
    superHard: ["When Khalid passed by the camp, who told him ﷺ: this is Khalid?", "Abu Bakr", "Ibn Mas'ud", "Mu'adh"],
    extreme: ["Man hadha ya Aba ____? Whom did he ﷺ ask?", "Abu Ayyub", "Abu Sa'id", "Abu Qatadah"]
  },
  "What did he ﷺ say when Khalid passed?": {
    answer: "What an excellent servant of Allah",
    harder: ["Tirmidhi 3846: of Khalid, what did he ﷺ say?", "What a bad servant of Allah", "Who let him in?", "Let him wait outside"],
    expert: ["Ni'ma abdullah: what did he ﷺ say of Khalid?", "Keep away from him", "He is not one of us", "He talks too much"],
    superHard: ["Of some passers-by he ﷺ said: what a bad servant. Of Khalid?", "Nothing at all", "Call him back", "He is late again"],
    extreme: ["Among many who passed the camp, which words did he ﷺ use for Khalid?", "He has forgotten his prayer", "Tell him to go home", "He will not succeed"]
  },
  "What else did he ﷺ call Khalid then?": {
    answer: "A sword from Allah's swords",
    harder: ["Tirmidhi 3846: besides an excellent servant, Khalid was called what?", "A gate of knowledge", "The trustworthy one", "The lion of Allah"],
    expert: ["Sayfun min suyufillah: what did he ﷺ call Khalid?", "A star of guidance", "The best reciter", "A pillar of the masjid"],
    superHard: ["The same name he ﷺ gave Khalid at Mu'tah came again here. Which?", "The disciple", "The truthful one", "The two-winged one"],
    extreme: ["Ni'ma abdullah Khalid, and what more did he ﷺ say?", "The best of the Ansar", "A friend of the poor", "The scholar of the ummah"]
  },
  // Abu Dawud 3037: Ukaydir.
  "To whom did the Prophet ﷺ send Khalid?": {
    answer: "Ukaydir of Dumah",
    harder: ["Abu Dawud 3037: Khalid was sent to which ruler?", "The ruler of Yamamah", "The king of Yemen", "The Negus"],
    expert: ["Anas says Khalid was sent to a ruler of Dumah. Who?", "Hurmuz", "Al-Muqawqis", "Musaylimah"],
    superHard: ["The ruler caught and brought back by Khalid was who?", "Abu Sufyan", "Ka'b ibn al-Ashraf", "Abu Jahl"],
    extreme: ["Ila Ukaydir ____: where was he ruler?", "Ukaydir of Ta'if", "Ukaydir of Khaybar", "Ukaydir of Najran"]
  },
  "What happened to Ukaydir when he was brought in?": {
    answer: "His life was spared",
    harder: ["Abu Dawud 3037: what did he ﷺ do with Ukaydir?", "Had him killed", "Sent him to Persia", "Kept him a slave"],
    expert: ["Fa-haqana damahu: what happened to Ukaydir?", "He was exiled to Rome", "He was beaten", "He was held for ransom"],
    superHard: ["Caught by Khalid's riders, Ukaydir met what?", "Death", "Life in prison", "Sale at the market"],
    extreme: ["Ukaydir of Dumah, once seized, was dealt with how?", "Put to death", "Left in chains", "Given to Quraysh"]
  },
  "On what condition was peace made with Ukaydir?": {
    answer: "That he pay the jizyah",
    harder: ["Abu Dawud 3037: peace with Ukaydir rested on what?", "That he leave his city", "That he fight Rome", "That he marry into Quraysh"],
    expert: ["Sallahahu ala al-____: what did Ukaydir agree to pay?", "Zakat", "A ransom of camels", "A tenth of his dates"],
    superHard: ["Ukaydir's life was spared, and his town kept peace by doing what?", "Giving up his religion", "Sending hostages", "Breaking his idols"],
    extreme: ["The peace terms Anas reports for Ukaydir were what?", "Handing over Khalid's killers", "Giving all his horses", "Serving in the army"]
  },
  // Tirmidhi 3455: the milk.
  "Who sat on the Prophet's ﷺ left when the milk came?": {
    answer: "Khalid",
    harder: ["Tirmidhi 3455: in Maymunah's house, who was on his ﷺ left?", "Umar", "Ali", "Usamah"],
    expert: ["Ibn Abbas sat on the right. Who sat on the left?", "Anas", "Abu Hurayrah", "Bilal"],
    superHard: ["The other nephew of Maymunah at that meal sat on his ﷺ left. Who?", "Abu Bakr", "Zaid", "Ja'far"],
    extreme: ["Ibn Abbas: I was on his right, and ____ on his left. Who?", "Ibn Umar", "Mu'awiyah", "Amr"]
  },
  "In Maymunah's house, whose turn was it to drink next?": {
    answer: "Ibn Abbas, on the right",
    harder: ["Tirmidhi 3455: after he ﷺ drank, whose turn came first?", "Khalid, on the left", "Maymunah, who served it", "The oldest man present"],
    expert: ["Ash-sharbah laka: to whom did he ﷺ say the turn belongs?", "Khalid, being older", "Maymunah, the host", "Whoever is thirstiest"],
    superHard: ["By the sunnah of starting on the right, who drank next in Maymunah's house?", "Khalid, the guest of honour", "No one, it was finished", "Maymunah herself"],
    extreme: ["He ﷺ asked one boy if he would give up his turn to Khalid. Whose turn was it?", "Khalid's own turn", "Maymunah's turn", "Umar's turn"]
  },
  "What dua did he ﷺ teach for milk?": {
    answer: "O Allah, bless it for us and give us more of it",
    harder: ["Tirmidhi 3455: whoever is given milk should say what?", "O Allah, give us better than it", "Praise be to Allah who fed us", "In the name of Allah, the Merciful"],
    expert: ["Allahumma barik lana fihi wa ____: how does the milk dua end?", "O Allah, feed us better than it", "O Allah, forgive us", "O Allah, guide us"],
    superHard: ["For food he ﷺ taught: and feed us better than it. For milk, what?", "O Allah, keep it from us", "O Allah, make it last a year", "O Allah, make it sweet"],
    extreme: ["Nothing takes the place of food and drink but milk, he ﷺ said. Its dua?", "O Allah, protect us from it", "O Allah, cool it for us", "O Allah, cover our sins"]
  },
  "Ibn Abbas gave his turn to Khalid.": {
    answer: "False",
    harder: "Tirmidhi 3455: Ibn Abbas let Khalid drink first.",
    expert: "Asked if he would give the drink to Khalid, Ibn Abbas said yes.",
    superHard: "Ibn Abbas put Khalid before himself for what the Prophet ﷺ left.",
    extreme: "La u'thiru ala su'rika ahadan, said Khalid to Ibn Abbas, and drank first."
  },
  // Ibn Majah 455: complete the wudu.
  "What did Khalid and three others hear the Prophet ﷺ say about wudu?": {
    answer: "Complete the wudu",
    harder: ["Ibn Majah 455: what did the four men hear about wudu?", "Wudu once a day is enough", "Leave out the feet when cold", "Wash only the face"],
    expert: ["Asbighu al-wudu': what did they hear?", "Speed up the wudu", "Use only sand", "Make wudu sitting"],
    superHard: ["Khalid, Yazid, Shurahbil and Amr all heard what command?", "Pray in the open", "Fast on Mondays", "Wear white"],
    extreme: ["Before woe to the heels, which order did he ﷺ give?", "Use hot water", "Wipe the head twice", "Pray before wudu"]
  },
  "Which part of the body did he ﷺ warn about?": {
    answer: "The heels",
    harder: ["Ibn Majah 455: woe to which part from the Fire?", "The hands", "The knees", "The neck"],
    expert: ["Waylun lil-a'qab: which part is that?", "The toes", "The ankles' bones", "The palms"],
    superHard: ["The part most often missed in washing the feet, which he ﷺ warned of, is which?", "The forehead", "The beard", "The wrists"],
    extreme: ["Woe to the ____ because of the Fire, the four heard. Which part?", "Tongues", "Eyes", "Shoulders"]
  },
  "Which of these heard it together with Khalid?": {
    answer: "Amr ibn al-As",
    harder: ["Ibn Majah 455: who heard it with Khalid?", "Abu Lahab", "Umayyah ibn Khalaf", "Utbah"],
    expert: ["Khalid, Yazid ibn Abi Sufyan, Shurahbil ibn Hasanah and who?", "Abu Sufyan", "Suhayl", "Ikrimah"],
    superHard: ["The four narrators were Khalid, Yazid, Shurahbil and which conqueror of Egypt?", "Sa'd ibn Abi Waqqas", "Abu Musa", "An-Nu'man ibn Muqarrin"],
    extreme: ["Which Qurashi who became Muslim the same year as Khalid also heard it?", "Abu Jahl", "Walid ibn Utbah", "Abu al-Bakhtari"]
  },
  // Siyar 1/374: a letter to Persia.
  "To whom did Khalid write this letter?": {
    answer: "The Persians",
    harder: ["Siyar 1/374: Abu Wa'il says Khalid wrote to whom?", "The Abyssinians", "The Jews of Khaybar", "The Arabs of Najd"],
    expert: ["Kataba Khalid ila al-____: to whom?", "The Turks", "The people of Sham", "The Byzantines"],
    superHard: ["The letter likening love of death to love of wine went to which nation?", "The Egyptians", "The people of Yemen", "The Indians"],
    extreme: ["Khalid's warning letter from Iraq went to the people of which land?", "Rome", "Abyssinia", "Sind"]
  },
  "What did Khalid say his soldiers loved?": {
    answer: "Being killed for Allah",
    harder: ["Siyar 1/374: what did Khalid tell the Persians his army loved?", "Peace treaties", "Hunting", "Poetry"],
    expert: ["Yuhibbuna al-qatl: what do his men love?", "Rest", "Feasting", "Trade"],
    superHard: ["Khalid's men loved what as much as Persia loved its wine?", "Wealth", "Their homes", "Sleep"],
    extreme: ["An army that loves what, Khalid warned Persia?", "Long life", "Silk clothes", "Their camels"]
  },
  "Khalid said his men love death as Persia loves what?": {
    answer: "Wine",
    harder: ["Siyar 1/374: as Persia loves what, Khalid wrote?", "Its kings", "Its fire", "Its rivers"],
    expert: ["Kama tuhibbu Faris al-____: what?", "Silk", "Horses", "Palaces"],
    superHard: ["In the letter to Persia, the thing Persia loved was what?", "Its gold", "Its gardens", "Its songs"],
    extreme: ["Khalid compared his soldiers' love of death with Persia's love of which drink?", "Milk", "Water", "Honey"]
  },
  // Siyar 1/366-367: Iraq to Sham.
  "How many nights did Khalid's desert crossing take?": {
    answer: "Five",
    harder: ["Siyar 1/366: Khalid crossed from Iraq to Sham in how many nights?", "Ten", "Three", "Forty"],
    expert: ["Fi khamsi layal: how many?", "Seven", "Two", "Twelve"],
    superHard: ["The waterless crossing of the desert by Khalid's army lasted how many nights?", "A hundred", "Fifteen", "Nine"],
    extreme: ["As-samawah desert, from Iraq's edge to Sham's start: how many nights?", "One", "Twenty", "Sixty"]
  },
  "From where to where did Khalid cross the desert?": {
    answer: "From Iraq to Sham",
    harder: ["Siyar 1/366: Khalid's desert crossing went from where to where?", "From Yemen to Makkah", "From Egypt to Sham", "From Sham to Iraq"],
    expert: ["Min hadd al-Iraq ila awwal ash-Sham: what is that?", "From Persia to India", "From Madinah to Iraq", "From Sham to Rome"],
    superHard: ["After his wars in Iraq, Khalid led his army across the desert to which land?", "From Iraq to Persia", "From Iraq to Yemen", "From Iraq to Egypt"],
    extreme: ["Khalid's famous crossing joined which two fronts?", "From Najd to Hijaz", "From Bahrain to Oman", "From Egypt to Libya"]
  },
  "Which city did Khalid open with Abu Ubaydah?": {
    answer: "Damascus",
    harder: ["Siyar 1/367: Khalid besieged and opened which city with Abu Ubaydah?", "Jerusalem", "Antioch", "Alexandria"],
    expert: ["Hasara ____ fa-ftatahaha: which city?", "Hims", "Aleppo", "Basra"],
    superHard: ["The great city of Sham opened by Khalid and Abu Ubaydah together was which?", "Kufa", "Mosul", "Ctesiphon"],
    extreme: ["Khalid and Abu Ubaydah besieged it, then opened it. Which?", "Makkah", "Ta'if", "Khaybar"]
  },
  "Abu Bakr set Khalid over all the leaders of the armies.": {
    answer: "True",
    harder: "Siyar 1/367: as-Siddiq made Khalid leader over all the army leaders.",
    expert: "Ammarahu as-Siddiq ala sa'ir umara' al-ajnad: Abu Bakr put Khalid over every army leader.",
    superHard: "In Abu Bakr's time, the other leaders of the armies in Sham were under Khalid.",
    extreme: "The man Abu Bakr placed above all the leaders of the Muslim armies was Khalid."
  },
  // Bukhari 3069: Ibn Umar's horse.
  "Who had made Khalid leader of this army?": {
    answer: "Abu Bakr",
    harder: ["Bukhari 3069: who appointed Khalid over the army fighting Rome?", "Abu Ubaydah", "Ali", "Uthman"],
    expert: ["Ammarahu Abu ____: who put Khalid in charge?", "Umar", "Talhah", "Sa'd"],
    superHard: ["Ibn Umar fought under Khalid. Which caliph had made Khalid leader then?", "Umar", "Uthman", "Mu'awiyah"],
    extreme: ["The first caliph's choice of leader against the Romans was Khalid. Who chose him?", "The Ansar", "Amr ibn al-As", "Yazid ibn Abi Sufyan"]
  },
  "Whose horse did the enemy take?": {
    answer: "Ibn Umar's",
    harder: ["Bukhari 3069: the Romans took a horse from which young Companion?", "Ibn Abbas's", "Usamah's", "Anas's"],
    expert: ["The son of Umar lost his mount to the Romans. Whose horse was it?", "Khalid's", "Umar's", "Abu Ubaydah's"],
    superHard: ["Ibn Umar rode it; the enemy took it. Whose horse?", "Bilal's", "Abu Bakr's", "Ja'far's"],
    extreme: ["Faras li-bni ____: whose horse was taken?", "Ibn Mas'ud's", "Ibn Rawahah's", "Ibn Jubayr's"]
  },
  "What did Khalid do with the horse after the victory?": {
    answer: "Gave it back to Ibn Umar",
    harder: ["Bukhari 3069: when the Romans were beaten, what became of Ibn Umar's horse?", "Khalid rode it", "It went to the treasury", "It was sold"],
    expert: ["Raddahu alayhi Khalid: what did Khalid do?", "Kept it for the army", "Gave it to Abu Bakr", "Set it free"],
    superHard: ["Khalid did not count Ibn Umar's horse as spoils. What did he do?", "Split its price", "Gave it to the poor", "Sent it to Madinah"],
    extreme: ["Ibn Umar's horse, recovered from the Romans, went where?", "Into the fifth for Allah", "To Khalid's stable", "To the bravest fighter"]
  },
  // Siyar 1/375: a cold night.
  "What night did Khalid love more than a wedding night?": {
    answer: "An icy night before battle",
    harder: ["Siyar 1/375: what was dearer to Khalid than a night with a bride he loved?", "A night of poetry", "A night in the masjid", "A night with his horse"],
    expert: ["Laylatun shadidat al-bard, kathirat al-jalid: what kind of night?", "A hot summer night", "A night of rain at home", "A moonlit night of travel"],
    superHard: ["Khalid preferred a night in a raid, reaching the enemy at dawn, when it was what?", "Warm and calm", "Dark and quiet", "Long and starry"],
    extreme: ["Which night was better to Khalid than one when a bride was brought to him?", "A night of Eid", "A feast night", "A night at the market"]
  },
  "What did Khalid say jihad kept him from?": {
    answer: "Much reading",
    harder: ["Siyar 1/375: man'ani al-jihad kathiran min ____. What?", "Trade", "Sleep", "Hunting"],
    expert: ["Qays heard Khalid regret that jihad kept him from what?", "His children", "Building houses", "Riding for sport"],
    superHard: ["Busy in battles, Khalid said he could not do much of what?", "Fighting", "Travel", "Leading armies"],
    extreme: ["What did Khalid miss because of jihad, Qays reports?", "Marriage", "Fasting", "Prayer"]
  },
  "Who heard Khalid say jihad kept him from much reading?": {
    answer: "Qays ibn Abi Hazim",
    harder: ["Siyar 1/375: who reports Khalid's words on jihad and reading?", "Abu Wa'il", "Nafi", "Az-Zuhri"],
    expert: ["The Kufan who met many Companions and heard Khalid say it was who?", "Al-Hasan al-Basri", "Ibn Sirin", "Mujahid"],
    superHard: ["Ibn Abi Khalid reports it from which man, who heard Khalid?", "Sa'id ibn al-Musayyib", "Ata", "Ikrimah"],
    extreme: ["Sami'tu Khalidan yaqul: who said this?", "Ash-Sha'bi", "Ibrahim an-Nakha'i", "Tawus"]
  },
  // Siyar 1/373 and 1/380: Abu Ubaydah.
  "Whom did Umar make leader over Sham?": {
    answer: "Abu Ubaydah",
    harder: ["Siyar 1/373: Umar put whom over Sham, in Khalid's place?", "Mu'awiyah", "Yazid ibn Abi Sufyan", "Shurahbil"],
    expert: ["Ista'mala Umar ____ ala ash-Sham: whom?", "Amr ibn al-As", "Sa'd ibn Abi Waqqas", "Ammar"],
    superHard: ["The trustworthy one of the ummah became leader of Sham under Umar. Who?", "Mu'adh ibn Jabal", "Abu ad-Darda", "Bilal"],
    extreme: ["When Umar took the command in Sham from Khalid, who was given it?", "Habib ibn Maslamah", "Abu Musa", "Al-Mughirah ibn Shu'bah"]
  },
  "What did Abu Ubaydah then say of Khalid?": {
    answer: "A sword of Allah's swords",
    harder: ["Siyar 1/373: taking command, what did Abu Ubaydah report about Khalid?", "He should rest now", "He is a man of trade", "He is the best reciter"],
    expert: ["Sami'tu rasulallah ﷺ yaqul: Khalid ____. What?", "The trustworthy one", "The disciple of the Prophet", "The lion of Allah"],
    superHard: ["Abu Ubaydah spoke up for Khalid with a hadith. What did it call him?", "A gate of Paradise", "A friend of the poor", "The truthful one"],
    extreme: ["The hadith Abu Ubaydah recalled about Khalid in Sham said what?", "A man of the Fire", "A lover of the world", "A man without fault"]
  },
  "Abu Ubaydah called Khalid the best young man of what?": {
    answer: "The clan",
    harder: ["Siyar 1/373: ni'ma fata al-____. Of what?", "The Ansar", "The army", "Quraysh's poets"],
    expert: ["Abu Ubaydah, in Ahmad's report, called Khalid the best young man of which group?", "The city", "The desert Arabs", "The traders"],
    superHard: ["After a sword of Allah, the hadith Abu Ubaydah told adds: the best young man of what?", "The night", "The masjid", "The market"],
    extreme: ["Khalid sayfun min suyufillah, ni'ma fata ____. What is missing?", "Al-Madinah", "Makkah", "Al-Yaman"]
  },
  "How did Khalid learn he no longer led the army?": {
    answer: "From other people",
    harder: ["Siyar 1/380: who told Khalid he no longer led the army?", "Abu Ubaydah at once", "Umar in person", "A letter from Abu Bakr"],
    expert: ["Hatta alima min al-ghayr: how did the news reach Khalid?", "From Abu Ubaydah's own letter", "From the Romans", "From his son"],
    superHard: ["Abu Ubaydah held back the news. How did Khalid come to know it?", "Abu Ubaydah announced it", "Umar wrote to him", "He read it on the flag"],
    extreme: ["Umar's order reached Abu Ubaydah, but Khalid heard it how?", "From the herald in the masjid", "From Bilal's adhan", "From a dream"]
  },
  "What did Khalid say first to Abu Ubaydah?": {
    answer: "May Allah have mercy on you",
    harder: ["Siyar 1/380: on learning the news, Khalid first said to Abu Ubaydah what?", "You have betrayed me", "Return the army to me", "I will go to Umar"],
    expert: ["Yarhamuka Allah: who said it to whom?", "You are not fit to lead", "I am going home", "Keep your secret"],
    superHard: ["Before asking why he was not told, Khalid made what dua for Abu Ubaydah?", "May Allah punish you", "May Allah ask you about this", "May Allah never forgive you"],
    extreme: ["Khalid's first words, on hearing he had been replaced, were what?", "I will fight you", "Umar has wronged me", "I refuse"]
  },
  "Why had Abu Ubaydah kept quiet?": {
    answer: "He did not want to alarm Khalid",
    harder: ["Siyar 1/380: why did Abu Ubaydah not tell Khalid?", "He wanted the command for himself", "Umar ordered secrecy", "He thought Khalid knew"],
    expert: ["Karihtu an aru'aka: what did Abu Ubaydah mean?", "I wanted to surprise you", "I was too busy", "I did not trust you"],
    superHard: ["Asked why he kept quiet, what reason did Abu Ubaydah give?", "He was saving it for Friday", "He wanted Umar to tell it", "He was ill"],
    extreme: ["The trustworthy one of the ummah hid Umar's order for what reason?", "To test Khalid", "To win a battle first", "He forgot"]
  },
  "Khalid answered Abu Ubaydah in anger.": {
    answer: "False",
    harder: "Siyar 1/380: Khalid shouted at Abu Ubaydah when he learned the news.",
    expert: "Khalid's first words were a complaint, not a dua.",
    superHard: "On learning of his removal, Khalid cursed the one who hid it from him.",
    extreme: "Abu Ubaydah kept the news to spare Khalid, and Khalid met him with anger."
  },
  // Siyar 1/381: his last wish.
  "What did Khalid ask to be done with his weapons and horse?": {
    answer: "Kept ready for Allah's cause",
    harder: ["Siyar 1/381: dying, what did Khalid say to do with his weapons and horse?", "Sold to pay his debts", "Sent to his mother", "Given to his sons"],
    expert: ["Fa-j'aluhu uddatan fi sabilillah: what does it mean?", "Bury them in Hims", "Give them to Rome", "Break them"],
    superHard: ["Khalid's war gear, after his death, was to go where?", "To Umar's house", "To the market", "To the Ka'bah"],
    extreme: ["Look to my weapons and my horse, Khalid said, and then what?", "Burn them", "Hide them", "Leave them alone"]
  },
  "After tawhid, which deed gave Khalid the most hope?": {
    answer: "A rainy night on guard",
    harder: ["Siyar 1/381: which deed did Khalid hope in most, after tawhid?", "The opening of Damascus", "Killing Hurmuz", "His many battles"],
    expert: ["Laylatun bittuha wa ana mutatarris: what kind of night?", "A night of feasting", "A night of travel", "A night of sleep"],
    superHard: ["Behind his shield, the sky pouring, waiting for dawn: what was that to Khalid?", "His worst night", "A night he regretted", "A night of fear only"],
    extreme: ["Arja shay'in indi ba'd at-tawhid: what was it?", "His wealth", "His leadership", "His family"]
  },
  "Where did Khalid say it was decreed for him to die?": {
    answer: "In his bed",
    harder: ["Siyar 1/381: I sought death in its places, but it was decreed I die where?", "In battle", "In Madinah's masjid", "In prison"],
    expert: ["Ala firashi: where did Khalid die?", "At sea", "On the road", "On his horse"],
    superHard: ["Khalid sought to be killed in battle; instead he died how?", "Killed by poison", "Killed in a duel", "Lost in the desert"],
    extreme: ["Lam yuqaddar li illa an amuta ____. Where?", "In the field", "At Yarmuk", "At the Ka'bah"]
  },
  // Siyar 1/383: what he left.
  "What did Khalid leave behind when he died?": {
    answer: "His horse, weapons and servant",
    harder: ["Siyar 1/383: Nafi says Khalid left only what?", "A great house and gold", "Farms in Sham", "Many camels"],
    expert: ["Lam yada' illa farasahu wa silahahu wa ghulamah: what was it?", "His sword and a ring", "A palace in Hims", "Gold coins"],
    superHard: ["The Sword of Allah, after all his battles, left what estate?", "Shops in Makkah", "A fortune in silver", "A herd of horses"],
    extreme: ["Nafi lists three things Khalid left. What were they?", "Books, land and slaves", "Tents, camels and gold", "A mosque, a well and a farm"]
  },
  "What did Umar say of Khalid then?": {
    answer: "He was as we thought of him",
    harder: ["Siyar 1/383: when he heard what Khalid left, Umar said what?", "He was too rich", "He wasted his wealth", "I was right to remove him"],
    expert: ["Kana ala ma zanannahu bih: what did Umar mean?", "He fell short", "He left debts", "He spent too little"],
    superHard: ["May Allah have mercy on Abu Sulayman, Umar said, and what?", "He was a hard man", "He made many mistakes", "He loved the world"],
    extreme: ["Umar's words on Khalid's small estate were what?", "He hid his gold", "He should have saved more", "He owed the treasury"]
  },
  "When the women of Banu al-Mughirah wept, what did Umar allow?": {
    answer: "Tears, with no wailing",
    harder: ["Siyar 1/383: in Khalid's house, what did Umar allow the weeping women?", "Wailing aloud", "Throwing dust", "Nothing at all"],
    expert: ["Ma lam yakun naq'an aw laqlaqah: what did Umar allow?", "Shrieking", "Dust on the head", "Tearing the hair"],
    superHard: ["Naq' is dust on the head, laqlaqah is shrieking. What did Umar permit?", "Both, for one day", "Shrieking only", "Dust only"],
    extreme: ["The women of Khalid's clan wept for him. Umar's ruling was what?", "They must stop at once", "They must leave the house", "They must wail softly"]
  },
  // Siyar 1/383-384: his death.
  "In which city did Khalid pass away?": {
    answer: "Hims",
    harder: ["Siyar 1/383: Abu Ubayd says Khalid died in which city?", "Jerusalem", "Aleppo", "Basra"],
    expert: ["Mata Khalid bi-____: where?", "Al-Mada'in", "Kufa", "Ta'if"],
    superHard: ["Duhaym said Madinah, but adh-Dhahabi says Khalid died where?", "Makkah", "Damascus", "Yarmuk"],
    extreme: ["The Sword of Allah lived out his last years on guard in which city of Sham?", "Antioch", "Gaza", "Tabuk"]
  },
  "In which year did Khalid pass away?": {
    answer: "The year 21",
    harder: ["Siyar 1/383: in which year did Khalid die in Hims?", "The year 15", "The year 30", "The year 13"],
    expert: ["Sanata ihda wa ishrin: which year?", "The year 12", "The year 25", "The year 36"],
    superHard: ["Abu Ubayd, Ibn Numayr and Ibrahim ibn al-Mundhir agree on which year?", "The year 18", "The year 23", "The year 11"],
    extreme: ["Khalid died two years before Umar. In which year?", "The year 19", "The year 24", "The year 17"]
  },
  "About how long did Khalid live?": {
    answer: "Sixty years",
    harder: ["Siyar 1/367: Khalid lived how many years?", "Forty years", "Seventy years", "Eighty years"],
    expert: ["Asha sittina sanah: how long?", "Fifty years", "Forty-five years", "Seventy-five years"],
    superHard: ["The Sword of Allah, who died in his bed, lived about how long?", "Thirty-five years", "Ninety years", "A hundred years"],
    extreme: ["Adh-Dhahabi gives Khalid's age at death as what?", "Thirty years", "Fifty years", "Eighty years"]
  },
  "Adh-Dhahabi says the sound view is that Khalid died in Madinah.": {
    answer: "False",
    harder: "Siyar 1/384: adh-Dhahabi agrees with Duhaym that Khalid died in Madinah.",
    expert: "As-sahih mawtuhu bil-Madinah, adh-Dhahabi writes of Khalid.",
    superHard: "Adh-Dhahabi prefers Duhaym's word over Abu Ubayd's on where Khalid died.",
    extreme: "Of the two views, Hims or Madinah, adh-Dhahabi judges Madinah to be sound."
  },
  // Abu Ubaydah ibn al-Jarrah. His life in order: Siyar A'lam an-Nubala 1/5-23 and the hadith books.
  // Siyar 1/5-6: his name and family.
  "What was Abu Ubaydah's own name?": {
    answer: "Amir ibn Abdullah",
    harder: ["Siyar 1/5: Abu Ubaydah ibn al-Jarrah's real name was what?", "Amir ibn al-Jarrah", "Abdullah ibn Amir", "Amr ibn Abdullah"],
    expert: ["Abu Ubaydah is his kunyah. What name did his parents give him?", "Ubaydah ibn Amir", "Abdullah ibn al-Jarrah", "Amr ibn Hilal"],
    superHard: ["Son of Abdullah, grandson of al-Jarrah: what was Abu Ubaydah called?", "Hilal ibn Abdullah", "Uhayb ibn Abdullah", "Dabbah ibn Abdullah"],
    extreme: ["Adh-Dhahabi opens Abu Ubaydah's life with his own name. Which?", "Amir ibn Uhayb", "Abdullah ibn Hilal", "Al-Harith ibn Fihr"]
  },
  "Abu Ubaydah's line meets the Prophet's ﷺ line at which forefather?": {
    answer: "Fihr",
    harder: ["Siyar 1/6: Abu Ubaydah and the Prophet ﷺ meet in the line at whom?", "Kilab", "Murrah", "Ka'b"],
    expert: ["Al-Fihri, adh-Dhahabi calls him. The two lines join at which forefather?", "Luayy", "Ghalib", "Zuhrah"],
    superHard: ["Yajtami'u fin-nasab huwa wan-nabiyy ﷺ fi ____: at whom?", "Hashim", "Abd al-Muttalib", "Abd Manaf"],
    extreme: ["Quraysh all go back to one forefather, where Abu Ubaydah's line meets the Prophet's ﷺ. Who?", "Qusayy", "Zuhrah", "Taym"]
  },
  "Adh-Dhahabi counts Abu Ubaydah among the first forerunners in Islam.": {
    answer: "True",
    harder: "Siyar 1/5: adh-Dhahabi calls Abu Ubaydah one of the first forerunners.",
    expert: "Ahad as-sabiqin al-awwalin: adh-Dhahabi says this of Abu Ubaydah.",
    superHard: "Abu Ubaydah was among the early Muslims, not those who came late.",
    extreme: "Adh-Dhahabi places Abu Ubaydah with the earliest Muslims of Makkah."
  },
  "How many of Abu Ubaydah's hadiths are in Sahih Muslim, says adh-Dhahabi?": {
    answer: "One",
    harder: ["Siyar 1/6: Sahih Muslim holds how many hadiths from Abu Ubaydah?", "Two", "Five", "Twenty"],
    expert: ["Lahu fi Sahih Muslim hadithun ____: how many?", "Three", "Seven", "Twelve"],
    superHard: ["Musnad Baqi holds fifteen of his hadiths. And Sahih Muslim?", "Fifteen", "Ten", "None"],
    extreme: ["Abu Ubaydah narrated few hadiths. How many reached Sahih Muslim?", "Four", "Nine", "Thirty"]
  },
  // Muslim 2528: brothers in faith.
  "Whom did the Prophet ﷺ make Abu Ubaydah's brother in faith?": {
    answer: "Abu Talhah",
    harder: ["Muslim 2528: Abu Ubaydah was made brother to whom?", "Abu Dujanah", "Abu Ayyub", "Ubayy ibn Ka'b"],
    expert: ["Akha baynahu wa bayna Abi ____: who was paired with Abu Ubaydah?", "Abu Hurayrah", "Abu Dharr", "Abu Bakr"],
    superHard: ["Anas served a drink to Abu Ubaydah and his brother in faith, Anas's stepfather. Who?", "Ubayy ibn Ka'b", "Mu'adh ibn Jabal", "Usayd ibn Hudayr"],
    extreme: ["Which Ansari archer of Uhud was Abu Ubaydah's brother in faith?", "Abu Ayyub", "Abu Dujanah", "Abu Musa"]
  },
  "Who reported the bond between Abu Ubaydah and Abu Talhah?": {
    answer: "Anas ibn Malik",
    harder: ["Muslim 2528: who tells of Abu Ubaydah's brotherhood with Abu Talhah?", "Jabir ibn Abdullah", "Abu Hurayrah", "Abu Sa'id"],
    expert: ["The servant of the Prophet ﷺ, stepson of Abu Talhah, reports it. Who?", "Ibn Abbas", "Zayd ibn Arqam", "Usamah"],
    superHard: ["Which young Ansari, who lived in Abu Talhah's house, told of this bond?", "Jabir", "Al-Bara", "Ibn Umar"],
    extreme: ["The Companion who served him ﷺ for ten years reports the pairing. Who?", "Bilal", "Abu Rafi", "Thawban"]
  },
  "Abu Ubaydah and Abu Talhah were brothers by birth.": {
    answer: "False",
    harder: "Muslim 2528: Abu Ubaydah and Abu Talhah were born to the same parents.",
    expert: "Abu Ubaydah of Quraysh and Abu Talhah of the Ansar shared one father.",
    superHard: "The bond Anas reports between Abu Ubaydah and Abu Talhah was one of blood.",
    extreme: "A Qurashi of Fihr and an Ansari were brothers from birth, Anas says."
  },
  // Bukhari 5582: when wine was forbidden.
  "Anas was serving a drink to Abu Ubaydah and which two men?": {
    answer: "Abu Talhah and Ubayy ibn Ka'b",
    harder: ["Bukhari 5582: Anas served the date drink to Abu Ubaydah and whom?", "Mu'adh and Sa'd", "Ali and Zubayr", "Umar and Uthman"],
    expert: ["With Abu Ubaydah sat Anas's stepfather and the master reciter. Who were they?", "Abu Ayyub and Zayd", "Usayd and Ubayy", "Abu Talhah and Mu'adh"],
    superHard: ["At that drink, which two Ansar sat with Abu Ubaydah?", "Sa'd and Usayd", "Abu Ayyub and Abu Dujanah", "Mu'adh and Ubadah"],
    extreme: ["Muslim 1980 tells it too: with whom did Abu Ubaydah sit drinking?", "Abu Bakr and Umar", "Bilal and Salman", "Khalid and Amr"]
  },
  "What news did a man bring while they drank?": {
    answer: "Wine had been forbidden",
    harder: ["Bukhari 5582: what did the man who came in tell them?", "The Prophet ﷺ had travelled", "Makkah had opened", "The fast had begun"],
    expert: ["Hurrimat al-khamr: what was the news?", "Prayer times had changed", "War was declared", "Zakat was due"],
    superHard: ["Their date drink was poured out at once because of what news?", "A guest had arrived", "Ramadan had begun", "The water was spoiled"],
    extreme: ["Which ruling came as Abu Ubaydah and his friends were drinking?", "Fasting became due", "Jumu'ah was made a duty", "The qiblah changed"]
  },
  "What was done with the drink?": {
    answer: "It was poured out",
    harder: ["Bukhari 5582: Abu Talhah told Anas to do what with the drink?", "Give it to the poor", "Cover it", "Mix it with water"],
    expert: ["Qum ya Anas fa-ahriqha: what did that mean?", "Keep it for medicine", "Sell it at the market", "Drink it quickly"],
    superHard: ["Hearing of the ban, what did these Companions do with the drink?", "Asked for proof first", "Finished their cups", "Waited until morning"],
    extreme: ["What became of the date drink once they heard the news?", "It was turned to vinegar", "It was given away", "It was buried"]
  },
  "They waited to ask questions before pouring the drink out.": {
    answer: "False",
    harder: "Bukhari 5582: Abu Talhah asked the Prophet ﷺ first before pouring it out.",
    expert: "The three men finished their drink, then poured out the rest.",
    superHard: "Abu Talhah told Anas to wait until they were sure.",
    extreme: "Hearing of the ban, Abu Ubaydah and his friends kept the drink for later."
  },
  // Siyar 1/8-9: Dhat as-Salasil.
  "At Dhat as-Salasil, whose army did Abu Ubaydah bring help to?": {
    answer: "Amr ibn al-As",
    harder: ["Siyar 1/8: the raid of Dhat as-Salasil was led by whom?", "Ja'far ibn Abi Talib", "Abdullah ibn Rawahah", "Sa'd ibn Abi Waqqas"],
    expert: ["Ghazwatu ____ hiya ghazwatu Dhat as-Salasil: whose raid?", "Usamah ibn Zayd", "Khalid ibn al-Walid", "Zayd ibn Harithah"],
    superHard: ["On the edges of Sham, one leader feared for his flank and asked for help. Who?", "Shurahbil ibn Hasanah", "Yazid ibn Abi Sufyan", "Al-Ala al-Hadrami"],
    extreme: ["Abu Ubaydah's helpers joined the army of the later opener of Egypt. Who?", "Abu Musa al-Ash'ari", "An-Nu'man ibn Muqarrin", "Sa'd ibn Abi Waqqas"]
  },
  "Which two great men were in Abu Ubaydah's group of helpers?": {
    answer: "Abu Bakr and Umar",
    harder: ["Siyar 1/9: which two were among the leading Muhajirun sent under Abu Ubaydah?", "Uthman and Ali", "Talhah and Zubayr", "Sa'd and Abd ar-Rahman"],
    expert: ["Fa-ntadaba Aba ____ wa ____ fi sarat min al-Muhajirin: which two?", "Khalid and Amr", "Bilal and Salman", "Mus'ab and Hamzah"],
    superHard: ["The two who later became the first caliphs served under Abu Ubaydah here. Who?", "Khalid and Amr", "Sa'd and Sa'id", "Talhah and Zubayr"],
    extreme: ["The help sent to Amr held the Prophet's ﷺ two closest Companions. Who?", "Sa'd and Sa'id", "Khalid and Bilal", "Zayd and Usamah"]
  },
  "When Amr said 'I am your leader', what did Abu Ubaydah do?": {
    answer: "Handed him the command",
    harder: ["Siyar 1/9: what did Abu Ubaydah do when Amr claimed the command?", "Took the command himself", "Asked Madinah to decide", "Left with his men"],
    expert: ["Fa-sallama al-imarata li-Amr: what does that mean?", "He shared the command", "He refused the command", "He gave it to Abu Bakr"],
    superHard: ["The Muhajirun said: our leader is Abu Ubaydah. What did Abu Ubaydah choose?", "To keep his own command", "To split the army in two", "To write to the Prophet ﷺ"],
    extreme: ["Keeping to the Prophet's ﷺ order, how did Abu Ubaydah settle the dispute?", "He let the Muhajirun vote", "He gave the command to Umar", "He drew lots with Amr"]
  },
  "Adh-Dhahabi's source calls Abu Ubaydah good-natured and gentle.": {
    answer: "True",
    harder: "Siyar 1/9: Musa ibn Uqbah calls Abu Ubaydah a man of good character and soft nature.",
    expert: "Hasan al-khuluq, layyin ash-shimah: this is said of Abu Ubaydah.",
    superHard: "Abu Ubaydah's handing over the command is put down to his gentleness.",
    extreme: "Musa ibn Uqbah praises Abu Ubaydah for following the Prophet's ﷺ order and for his gentle nature."
  },
  // Muslim 1935: the army of leaves.
  "How many dates did Abu Ubaydah give each man a day?": {
    answer: "One",
    harder: ["Muslim 1935: Abu Ubaydah handed each man how many dates a day?", "Two", "Five", "A handful"],
    expert: ["Yu'tina tamratan tamratan: how many each?", "Three", "Seven", "Ten"],
    superHard: ["The men sucked their date like a baby and drank water after. How many dates was that?", "Half", "Four", "Twenty"],
    extreme: ["With one bag of dates for three hundred men, the daily share was what?", "Ten", "A bowlful", "None at all"]
  },
  "Finding the sea creature dead, why did Abu Ubaydah still say eat?": {
    answer: "They were in Allah's path and in need",
    harder: ["Muslim 1935: after saying 'it is dead', why did Abu Ubaydah allow it?", "It had just died", "Jabir had tasted it", "The Prophet ﷺ was with them"],
    expert: ["Nahnu rusulu rasulillah wa fi sabilillah: why did he say this?", "To make them march on", "To praise the army", "To explain the fast"],
    superHard: ["First he called it maytah, then changed his ruling. On what grounds?", "It was a gift from Rome", "It was halal on Fridays", "They had prayed over it"],
    extreme: ["Abu Ubaydah judged the dead sea creature lawful because they were what?", "Lost and far from home", "Strong and well fed", "Close to Madinah"]
  },
  "How many men sat inside the creature's eye socket?": {
    answer: "Thirteen",
    harder: ["Muslim 1935: how many men did Abu Ubaydah seat in the creature's eye?", "Twelve", "Twenty", "Fifty"],
    expert: ["Thalatha ashara rajulan: how many men was that?", "Three", "Thirty", "Ten"],
    superHard: ["The creature was so big that a group fit in its eye socket. How many men?", "Seven", "Forty", "Three hundred"],
    extreme: ["Under one rib passed a saddled camel; in one eye sat how many men?", "Two", "Nineteen", "A hundred"]
  },
  "What did he ﷺ call the creature when they told him?": {
    answer: "Provision Allah brought out for you",
    harder: ["Muslim 1935: back in Madinah, what did he ﷺ call the creature?", "Something to leave alone", "A test of patience", "Food only for the poor"],
    expert: ["Huwa rizqun akhrajahullahu lakum: what did he ﷺ mean?", "It was not lawful", "You should have thrown it back", "It was a punishment"],
    superHard: ["He ﷺ asked for some of its meat. What had he said it was?", "A sign of the Last Day", "A wonder of the sea only", "A gift from Quraysh"],
    extreme: ["Did he ﷺ blame them for eating the creature? What did he call it?", "A mistake they must make up", "Doubtful food", "A sin forgiven"]
  },
  // Abu Dawud 3024: entering Makkah.
  "Entering Makkah, he ﷺ put Abu Ubaydah on the horses with which two?": {
    answer: "Zubayr and Khalid",
    harder: ["Abu Dawud 3024: who else were on the horses with Abu Ubaydah?", "Sa'd and Talhah", "Ali and Ja'far", "Abu Bakr and Umar"],
    expert: ["Az-Zubayr ibn al-Awwam, Abu Ubaydah and ____: who was the third?", "Amr ibn al-As", "Sa'd ibn Ubadah", "Bilal"],
    superHard: ["Abu Ubaydah rode in with the Prophet's ﷺ disciple and the Sword of Allah. Who?", "Ali and Hamzah", "Abu Dujanah and Talhah", "Usamah and Zayd"],
    extreme: ["Three riders led the horses into Makkah. Abu Ubaydah and who?", "Sa'd and Talhah", "Mus'ab and Hamzah", "Amr and Abu Sufyan"]
  },
  "On the day Makkah opened, who did he ﷺ say was safe?": {
    answer: "Whoever entered a house",
    harder: ["Abu Dawud 3024: as Abu Ubaydah rode in, whom did he ﷺ call safe?", "Only those in the Ka'bah", "No one of Quraysh", "Only the old"],
    expert: ["Man dakhala daran fa-huwa amin: who was safe?", "Whoever left the city", "Whoever paid gold", "Whoever fought on"],
    superHard: ["Besides one who threw down his weapon, who else was safe that day?", "Only the Ansar", "Only the women", "Only Banu Hashim"],
    extreme: ["The chiefs of Quraysh hid in the Ka'bah. Who did he ﷺ say was safe?", "Whoever climbed a hill", "Whoever stood by the gate", "Whoever came to the market"]
  },
  "Whom did he ﷺ tell to call the Ansar that day?": {
    answer: "Abu Hurayrah",
    harder: ["Abu Dawud 3024: who was told to call the Ansar?", "Anas ibn Malik", "Usamah", "Abu Dharr"],
    expert: ["Ya Aba Hurayrah, ud'u li al-Ansar: who heard this?", "Abu Ubaydah", "Bilal", "Zubayr"],
    superHard: ["The narrator of this report was told to call the Ansar. Who?", "Ibn Abbas", "Jabir", "Abu Sa'id"],
    extreme: ["As the horses entered Makkah, who called the Ansar to him ﷺ?", "Sa'd ibn Ubadah", "Abu Talhah", "Khalid"]
  },
  // Bukhari 3158: the wealth of Bahrain.
  "Where did he ﷺ send Abu Ubaydah to collect the jizyah?": {
    answer: "Bahrain",
    harder: ["Bukhari 3158: Abu Ubaydah went where to bring back the jizyah?", "Oman", "Ta'if", "Dumah"],
    expert: ["Ba'atha Aba Ubaydah ila al-____ ya'ti bi-jizyatiha: where?", "Yamamah", "Hijr", "Sham"],
    superHard: ["Which land, made peace with and given al-Ala as governor, sent its jizyah with Abu Ubaydah?", "Yemen", "Najran", "Khaybar"],
    extreme: ["Abu Ubaydah's errand for the jizyah took him to which land by the Gulf?", "Persia", "Iraq", "Egypt"]
  },
  "Who was governor of Bahrain when Abu Ubaydah was sent?": {
    answer: "Al-Ala ibn al-Hadrami",
    harder: ["Bukhari 3158: whom had he ﷺ made governor over Bahrain?", "Amr ibn al-As", "Abu Musa al-Ash'ari", "Khalid ibn Sa'id"],
    expert: ["Wa ammara alayhim al-Ala ibn ____: who?", "Al-Harith", "Zayd", "Umayyah"],
    superHard: ["Abu Ubaydah collected the money; who governed the people of Bahrain?", "Abu Ubaydah himself", "Mu'adh ibn Jabal", "Uthman ibn Abi al-As"],
    extreme: ["Bahrain's peace treaty was kept under which governor?", "Abu Sufyan", "Jarir al-Bajali", "Abu Hurayrah"]
  },
  "Hearing Abu Ubaydah had come, which prayer did the Ansar come to?": {
    answer: "Fajr",
    harder: ["Bukhari 3158: the Ansar heard the news and met him ﷺ at which prayer?", "Maghrib", "Zuhr", "Eid"],
    expert: ["Salat as-subh: which prayer is that?", "Isha", "Asr", "Duha"],
    superHard: ["After which prayer did he ﷺ smile at the Ansar and say: rejoice?", "Jumu'ah", "Tahajjud", "Witr"],
    extreme: ["The Ansar hoped for a share of Bahrain's wealth. They gathered at which prayer?", "Taraweeh", "Istisqa", "Janazah"]
  },
  "What did he ﷺ say he feared for them, more than poverty?": {
    answer: "The world opening to them",
    harder: ["Bukhari 3158: he ﷺ said: it is not poverty I fear for you, but what?", "Weak faith", "Their enemies", "Long journeys"],
    expert: ["An tubsata alaykum ad-dunya: what did he ﷺ fear?", "Hunger", "Sickness", "Cold winters"],
    superHard: ["Seeing the Ansar come for Bahrain's wealth, he ﷺ warned of what?", "Losing battles", "Leaving Madinah", "Fighting Rome"],
    extreme: ["He ﷺ feared they would compete for something, as nations before did. What?", "Leadership only", "Knowledge", "Land in Makkah"]
  },
  // Muslim 2419: a teacher for Yemen.
  "Which people asked for a man to teach them the Sunnah and Islam?": {
    answer: "The people of Yemen",
    harder: ["Muslim 2419: who came asking for a teacher of the Sunnah and Islam?", "The people of Bahrain", "The people of Najd", "The people of Sham"],
    expert: ["Anna ahla al-____ qadimu: which people came?", "Iraq", "Hijaz", "Oman"],
    superHard: ["Anas reports a people who came to him ﷺ for a teacher, and got Abu Ubaydah. Who?", "The Jews of Madinah", "The people of Makkah", "The Romans"],
    extreme: ["Which land in the south asked him ﷺ to send them a teacher?", "Persia", "Ta'if", "Egypt"]
  },
  "What did he ﷺ do when they asked for a teacher?": {
    answer: "Took Abu Ubaydah by the hand",
    harder: ["Muslim 2419: how did he ﷺ answer the people of Yemen?", "Pointed to Mu'adh", "Wrote them a book", "Told them to come back"],
    expert: ["Fa-akhadha bi-yadi Abi Ubaydah: what did he ﷺ do?", "Hugged Abu Ubaydah", "Called for Abu Bakr", "Gave them a sword"],
    superHard: ["Without a word first, how did he ﷺ choose their teacher?", "He drew lots", "He asked for volunteers", "He waited a day"],
    extreme: ["Asked for a man to teach the Sunnah, what did he ﷺ take hold of?", "His own staff", "A copy of the Quran", "Bilal's shoulder"]
  },
  "Holding his hand, what did he ﷺ call Abu Ubaydah?": {
    answer: "The man of trust of this ummah",
    harder: ["Muslim 2419: taking his hand, he ﷺ said: this is what?", "The best of the Muhajirun", "The scholar of the ummah", "The sword of Allah"],
    expert: ["Hadha aminu hadhihil-ummah: what did he ﷺ call him?", "The leader of the army", "The judge of Yemen", "The reader of Quraysh"],
    superHard: ["The same title as in the Najran report came here. Which?", "The disciple", "The truthful one", "The lion of Allah"],
    extreme: ["Sent to Yemen as a teacher, Abu Ubaydah was named what?", "The first of the Muslims", "The best young man", "The father of the poor"]
  },
  // Tirmidhi 3657 and Muslim 2385: most loved.
  "Asked who was most loved by the Prophet ﷺ, whom did Aishah name third?": {
    answer: "Abu Ubaydah",
    harder: ["Tirmidhi 3657: after Abu Bakr and Umar, whom did Aishah name?", "Mu'adh", "Zayd ibn Harithah", "Sa'd"],
    expert: ["Abdullah ibn Shaqiq asked Aishah: then who, after Umar?", "Usamah", "Abu Hurayrah", "Anas"],
    superHard: ["Aishah named three men as most loved by him ﷺ. Who was the last of the three?", "Talhah", "Zubayr", "Abd ar-Rahman ibn Awf"],
    extreme: ["Aishah's list of the most loved: Abu Bakr, Umar and whom?", "Khalid", "Salman", "Bilal"]
  },
  "What did Aishah do after naming Abu Ubaydah?": {
    answer: "She was silent",
    harder: ["Tirmidhi 3657: after naming Abu Ubaydah, what did Aishah do?", "She named Mu'adh", "She named the ten", "She smiled"],
    expert: ["Fa-sakatat: what did Aishah do?", "She cried", "She stood up", "She asked a question"],
    superHard: ["Abdullah ibn Shaqiq asked again: then who? What was her answer?", "She named Bilal", "She said: everyone", "She said: Usamah"],
    extreme: ["How did Aishah end her answer about the most loved men?", "With a long list", "With a dua", "With a story"]
  },
  "In Muslim 2385, whom did Aishah name as his ﷺ choice after Umar?": {
    answer: "Abu Ubaydah",
    harder: ["Muslim 2385: had he ﷺ named a successor, who would come after Umar?", "Usamah", "Abd ar-Rahman ibn Awf", "Sa'd ibn Abi Waqqas"],
    expert: ["Ibn Abi Mulaykah heard Aishah: then whom after Umar?", "Talhah", "Zubayr", "Mu'adh"],
    superHard: ["Aishah's third name for who might follow him ﷺ was whom?", "Khalid", "Usamah", "Bilal"],
    extreme: ["After Abu Bakr and Umar, who was Aishah's choice to follow him ﷺ, before she said no more?", "Salman", "Abu Hurayrah", "Anas"]
  },
  // Tirmidhi 3795: what an excellent man.
  "In Tirmidhi 3795, who is named right after Abu Bakr and Umar?": {
    answer: "Abu Ubaydah",
    harder: ["Tirmidhi 3795: ni'ma ar-rajul is said third of whom?", "Thabit ibn Qays", "Mu'adh ibn Amr", "Usayd ibn Hudayr"],
    expert: ["Ni'ma ar-rajulu ____ ibn al-Jarrah: who?", "Abu Talhah", "Abu Ayyub", "Abu Dujanah"],
    superHard: ["Third in the list of excellent men, before Usayd ibn Hudayr, is whom?", "Khalid", "Salman", "Mu'adh ibn Jabal"],
    extreme: ["Of seven men praised as excellent, which Qurashi comes third?", "Khalid", "Talhah", "Zubayr"]
  },
  "Who reported 'what an excellent man is Abu Ubaydah'?": {
    answer: "Abu Hurayrah",
    harder: ["Tirmidhi 3795: who narrated the seven excellent men?", "Anas", "Ibn Umar", "Jabir"],
    expert: ["The great narrator of Daws reports this praise. Who?", "Abu Sa'id", "Abu Musa", "Abu Dharr"],
    superHard: ["Which Companion, famous for narrating most, reports these seven names?", "Aishah", "Ibn Abbas", "Ibn Mas'ud"],
    extreme: ["The list of seven excellent men comes from which narrator?", "Mu'adh", "Usayd", "Thabit"]
  },
  "In the same hadith, Mu'adh ibn Jabal is praised as well.": {
    answer: "True",
    harder: "Tirmidhi 3795: he ﷺ said: what an excellent man is Mu'adh ibn Jabal.",
    expert: "Ni'ma ar-rajulu Mu'adh ibn Jabal is in the same list as Abu Ubaydah.",
    superHard: "The list praising Abu Ubaydah also names Usayd and Mu'adh ibn Jabal.",
    extreme: "Two men named Mu'adh are among the excellent men in Abu Ubaydah's hadith."
  },
  // Bukhari 3668: one of these two.
  "At the Saqifah, which two men did Abu Bakr put forward?": {
    answer: "Umar and Abu Ubaydah",
    harder: ["Bukhari 3668: Abu Bakr said: elect either ____ or ____. Who?", "Sa'd and Abd ar-Rahman", "Talhah and Khalid", "Zubayr and Mu'adh"],
    expert: ["Fa-bayi'u Umara aw Aba Ubaydah: who are named?", "Umar and Khalid", "Abu Ubaydah and Sa'd", "Umar and Salman"],
    superHard: ["At the Saqifah of Banu Sa'idah, Abu Bakr was pleased to see the people take which two?", "Sa'd ibn Ubadah and Umar", "Al-Hubab and Abu Ubaydah", "Bashir and Usayd"],
    extreme: ["Abu Bakr named the trusted one of the ummah and one other man at the Saqifah. Who?", "Abu Ubaydah and Khalid", "Abu Ubaydah and Salman", "Abu Ubaydah and Bilal"]
  },
  "What did Umar say to Abu Bakr instead?": {
    answer: "We pledge to you",
    harder: ["Bukhari 3668: Umar said: no, we do what?", "Wait for the Ansar", "Pick Abu Ubaydah", "Ask the Muhajirun"],
    expert: ["Bal nubayi'uka anta: what did Umar mean?", "We choose Abu Ubaydah", "We go home", "We split the rule"],
    superHard: ["Calling Abu Bakr the best of us, what did Umar then say?", "Walked out", "Named himself", "Sent for Abu Ubaydah"],
    extreme: ["Turning down the two names, what did Umar tell Abu Bakr?", "Choose the Ansar", "Wait a few days", "Let us cast lots"]
  },
  "Abu Bakr said at the Saqifah: I am pleased for you with one of two men.": {
    answer: "True",
    harder: "Siyar 1/8: at the Saqifah Abu Bakr said: I am pleased for you with one of these two men.",
    expert: "Qad raditu lakum ahada hadhayn ar-rajulayn: Abu Bakr said this of Umar and Abu Ubaydah.",
    superHard: "At the Saqifah of Banu Sa'idah, Abu Bakr offered Abu Ubaydah as one of two choices.",
    extreme: "Adh-Dhahabi reports Abu Bakr naming Umar and Abu Ubaydah when the Prophet ﷺ had died."
  },
  // Siyar 1/15: over the wealth, then to Sham.
  "What did Abu Bakr first put Abu Ubaydah in charge of?": {
    answer: "The Muslims' wealth",
    harder: ["Siyar 1/15: Khalifah says Abu Bakr gave Abu Ubaydah charge of what?", "The army of Iraq", "The masjid of Madinah", "The Hajj caravan"],
    expert: ["Walla Aba Ubaydah bayt al-mal: what did he look after?", "The wells of Madinah", "The prisoners", "The horses"],
    superHard: ["Before Sham, Abu Ubaydah served Abu Bakr as keeper of what?", "The keys of the Ka'bah", "The Quran pages", "The adhan"],
    extreme: ["There was no treasury house yet, so what did Abu Ubaydah really look after?", "The caliph's own money", "Trade in the market", "The zakat of Makkah only"]
  },
  "Who first set up a treasury house, adh-Dhahabi says?": {
    answer: "Umar",
    harder: ["Siyar 1/15: the first to make a real bayt al-mal was whom?", "Ali", "Mu'awiyah", "Abu Ubaydah"],
    expert: ["Fa-awwalu man ittakhadhahu ____: who?", "Abu Bakr", "Uthman", "Khalid"],
    superHard: ["In Abu Bakr's time there was no treasury house. Under whom was one first made?", "Abu Ubaydah", "Mu'awiyah", "Abd al-Malik"],
    extreme: ["Adh-Dhahabi explains Khalifah's words: the first treasury came under which caliph?", "Abu Bakr", "Uthman", "Ali"]
  },
  "In which year did Abu Bakr send Abu Ubaydah to Sham?": {
    answer: "The year 13",
    harder: ["Siyar 1/15: Abu Ubaydah went to Sham as a leader in which year?", "The year 11", "The year 15", "The year 17"],
    expert: ["Sanata thalath ashrah: which year?", "The year 10", "The year 23", "The year 30"],
    superHard: ["The same year Umar became caliph, Abu Ubaydah went to Sham. Which year?", "The year 12", "The year 14", "The year 16"],
    extreme: ["Abu Bakr died the year he sent Abu Ubaydah to Sham. Which year?", "The year 9", "The year 19", "The year 20"]
  },
  // Siyar 1/12: Khalid would not go ahead.
  "At Damascus, what did Abu Ubaydah ask Khalid to do?": {
    answer: "Lead the prayer",
    harder: ["Siyar 1/12: when Khalid's army arrived, Abu Ubaydah told him to do what?", "Lead the army", "Go back to Iraq", "Rest his horses"],
    expert: ["Taqaddam fa-salli: what did Abu Ubaydah mean?", "Lead the attack", "Write the treaty", "Divide the spoils"],
    superHard: ["Saying 'you have more right, as you came to help me', Abu Ubaydah offered Khalid what?", "The flag of Sham", "His house", "The spoils"],
    extreme: ["The help from Iraq reached the siege. What honour did Abu Ubaydah give Khalid?", "Leading the army home", "Sitting at the head", "Speaking first"]
  },
  "Why did Khalid refuse to go ahead of Abu Ubaydah?": {
    answer: "He was the trusted one of the ummah",
    harder: ["Siyar 1/12: Khalid recalled which hadith to refuse?", "He was older than Khalid", "He was the first Muslim", "He was the Prophet's ﷺ cousin"],
    expert: ["Ma kuntu li-ataqaddama rajulan sami'tu rasulallah ﷺ yaqul: what had Khalid heard?", "He was the bravest", "He was the best reader", "He was the richest"],
    superHard: ["Khalid would not lead a man the Prophet ﷺ had given which title?", "The disciple", "The sword of Allah", "The lion of Allah"],
    extreme: ["Honouring a hadith, Khalid stood behind Abu Ubaydah. What did the hadith say of him?", "He would open Damascus", "He was the best of Quraysh", "He would lead Iraq"]
  },
  "Which Companion, in Khalid's army, reports this?": {
    answer: "Jabir",
    harder: ["Siyar 1/12: who says: I was in the army with Khalid at Damascus?", "Abu Hurayrah", "Anas", "Sa'id ibn Zayd"],
    expert: ["Kuntu fil-jaysh alladhina ma'a Khalid, said whom?", "Ibn Umar", "Abu Sa'id", "Mu'adh"],
    superHard: ["Abu az-Zubayr reports this from which Ansari Companion?", "Abu Ayyub", "Ubadah", "Abu Talhah"],
    extreme: ["The son of Abdullah ibn Amr of the Ansar was there. Who?", "Anas", "Ibn Umar", "Abu Hurayrah"]
  },
  // Siyar 1/21-22: he kept the letter hidden.
  "What did Abu Ubaydah do when Umar's letter of command came?": {
    answer: "Hid it for a while",
    harder: ["Siyar 1/21: what did Abu Ubaydah do with Umar's letter at first?", "Read it at once", "Sent it to Khalid", "Burned it"],
    expert: ["Fa-katamahu muddatan: what did he do?", "Showed it to all", "Sent it back", "Wrote a reply"],
    superHard: ["Until Damascus opened, how did Abu Ubaydah treat the news of his command?", "He boasted of it", "He gave it up", "He asked for proof"],
    extreme: ["Made leader over Khalid, Abu Ubaydah did what to spare him?", "Wrote to Umar to change it", "Left the army", "Shared the command"]
  },
  "Adh-Dhahabi says this came from his religion, gentleness and what?": {
    answer: "Patience",
    harder: ["Siyar 1/21: hiding the letter came from his religion, gentleness and what?", "Fear of Khalid", "Love of rule", "Shyness"],
    expert: ["Min dinihi wa linihi wa ____: what is missing?", "Courage", "Knowledge", "Wealth"],
    superHard: ["Adh-Dhahabi lists three traits behind hiding the letter. Hilm is the third. What is hilm?", "Pride", "Anger", "Haste"],
    extreme: ["Not a weakness: adh-Dhahabi puts it down to religion, softness and which trait?", "Shyness", "Cunning", "Hope of reward"]
  },
  "Which gate of Damascus opened to Abu Ubaydah in peace?": {
    answer: "Al-Jabiyah gate",
    harder: ["Siyar 1/22: the Romans opened which gate to Abu Ubaydah in peace?", "The Thomas gate", "The Paradise gate", "The small gate"],
    expert: ["Fa-fatahu lahu bab ____ sulhan: which gate?", "The Faradis gate", "The Kaysan gate", "The Saghir gate"],
    superHard: ["Khalid came in by force from the east gate. Abu Ubaydah came in by which?", "The east gate too", "The river gate", "The Rome gate"],
    extreme: ["Abu Ubaydah kept the peace terms. They were made at which gate?", "The Baghdad gate", "The sea gate", "The Persian gate"]
  },
  "At which battle was Abu Ubaydah the head of the Muslims?": {
    answer: "Yarmuk",
    harder: ["Siyar 1/22: Abu Ubaydah was the head of Islam on the day of which battle?", "Mu'tah", "Jalula", "Tustar"],
    expert: ["Ra'su al-Islam yawma waq'ati al-____: which battle?", "Buwayb", "Jisr", "Tustar"],
    superHard: ["The battle in which Allah broke the armies of Rome, with Abu Ubaydah at the head?", "Badr", "Hunayn", "Khandaq"],
    extreme: ["Rome's great army was wiped out in Sham with Abu Ubaydah leading. Which battle?", "Dhat as-Sawari", "Nahawand", "Qadisiyyah"]
  },
  // Siyar 1/15-16: Umar's letter in the siege.
  "Umar wrote: one hardship will never beat how many eases?": {
    answer: "Two",
    harder: ["Siyar 1/15: Umar wrote: one hardship will not beat how many eases?", "One", "Four", "Five"],
    expert: ["La yaghlibu usrun yusrayn: how many eases?", "Three", "Seven", "Ten"],
    superHard: ["Besieged in Sham, Abu Ubaydah read: one hardship can't beat how many eases?", "A hundred", "Six", "Twelve"],
    extreme: ["Umar's comfort: after hardship comes relief, and one hardship can't beat how many eases?", "Seventy", "Nine", "Eight"]
  },
  "What ayah did Abu Ubaydah send back to Umar?": {
    answer: "This world is but play and amusement",
    harder: ["Siyar 1/15: Abu Ubaydah answered Umar with Al-Hadid 20. What does it say?", "Allah is with the patient", "Help is near", "Fight in Allah's way"],
    expert: ["Annama al-hayatu ad-dunya la'ibun wa lahw: what did he send?", "Hold fast to the rope of Allah", "Be patient and steadfast", "Hasten to forgiveness"],
    superHard: ["Umar quoted Al Imran 200; Abu Ubaydah answered with which meaning?", "Victory comes from Allah", "Do not lose heart", "Every soul will die"],
    extreme: ["Under siege, what did Abu Ubaydah remind Umar this world is?", "A home to stay in forever", "A road to honour", "A gift to hold on to"]
  },
  "What did Umar then tell the people of Madinah?": {
    answer: "Long for jihad",
    harder: ["Siyar 1/16: reading the letter on the pulpit, what did Umar urge?", "Go to your homes", "Send your money", "Pray for rain"],
    expert: ["Irghabu fil-jihad: what did Umar say?", "Stay in Madinah", "Fear Rome", "Give zakat"],
    superHard: ["Umar said: Abu Ubaydah is hinting at you, or at me. So what must you do?", "Write to him", "Leave the world", "Pray at night"],
    extreme: ["After the letter, Umar told the people to want what?", "Wealth", "Peace with Rome", "The caliphate"]
  },
  "Umar read Abu Ubaydah's letter out on the pulpit.": {
    answer: "True",
    harder: "Siyar 1/16: Umar went out with Abu Ubaydah's letter and read it on the pulpit.",
    expert: "Fa-qara'ahu alal-minbar: Umar read Abu Ubaydah's letter to the people.",
    superHard: "The reply from the siege was read to the people of Madinah from the pulpit.",
    extreme: "Umar did not keep Abu Ubaydah's letter to himself but read it to the people."
  },
  // Siyar 1/16-17: the governor's empty house.
  "What food did Abu Ubaydah bring out for Umar?": {
    answer: "A few dry pieces of bread",
    harder: ["Siyar 1/17: what did Abu Ubaydah take from his basket for Umar?", "Dates and butter", "A bowl of soup", "Roasted meat"],
    expert: ["Fa-akhadha minha kusayrat: what were they?", "Fresh loaves", "Sweet cakes", "Figs"],
    superHard: ["Asked: do you have food? What did the governor of Sham bring?", "A feast", "Nothing at all", "A plate of rice"],
    extreme: ["Umar wept at the food the leader of Sham ate. What was it?", "Milk and honey", "Barley soup", "Grapes"]
  },
  "What did Umar say the world had done to all of them but Abu Ubaydah?": {
    answer: "Changed them",
    harder: ["Siyar 1/17: Umar said: the world has done what to all of us but you?", "Tired us", "Made us proud", "Left us"],
    expert: ["Ghayyaratna ad-dunya kulluna ghayraka: what did the world do?", "Spoiled them", "Honoured them", "Fed them"],
    superHard: ["Seeing the bare house, what did Umar say of everyone except Abu Ubaydah?", "The world made them poor", "The world forgot them", "The world beat them"],
    extreme: ["Umar's words: all of us, except you, Abu Ubaydah, the world has what?", "Tested", "Raised", "Humbled"]
  },
  "What did Abu Ubaydah say was enough for him?": {
    answer: "What gets us to the midday rest",
    harder: ["Siyar 1/17: Abu Ubaydah told Umar what was enough?", "A house in Damascus", "A full storeroom", "A fine horse"],
    expert: ["Yakfika ma yuballighuka al-maqil: what is enough?", "A year's food", "A good bed", "A strong fort"],
    superHard: ["Abu Ubaydah saw this world as a journey. What did he say was enough?", "Gold for his children", "A farm in Sham", "A servant for each task"],
    extreme: ["The maqil is the midday stop on a journey. What did Abu Ubaydah want?", "A palace on the road", "A large caravan", "Many tents"]
  },
  "In Urwah's report, what did Umar see in Abu Ubaydah's house?": {
    answer: "His sword, shield and saddle",
    harder: ["Siyar 1/16: Urwah says Umar found only what in Abu Ubaydah's house?", "Books and pens", "Rugs and pillows", "A chest of coins"],
    expert: ["Sayfahu wa tursahu wa rahlahu: what were these?", "His bow, arrows and tent", "His horse, camel and cart", "His cloak, turban and shoes"],
    superHard: ["The leader of all the armies of Sham owned little but what?", "Two houses", "Fine clothes", "A herd of camels"],
    extreme: ["Abu Ubaydah came to meet Umar on a camel led by a rope. What was in his house?", "A store of grain", "Gifts from Rome", "A treasury box"]
  },
  // Siyar 1/17-18: shared out at once.
  "Sending money to Abu Ubaydah, what did Umar tell the messenger?": {
    answer: "See what he does with it",
    harder: ["Siyar 1/17: Umar sent money with a messenger and told him what?", "Bring back a receipt", "Make him spend it on himself", "Leave it at the door"],
    expert: ["Unzur ma yasna'u biha: what was the order?", "Count it twice", "Give it at night", "Take half back"],
    superHard: ["Umar tested Abu Ubaydah with a gift. What did he tell his messenger?", "Ask him why he is poor", "Tell no one", "Wait a month"],
    extreme: ["Four thousand, or four hundred dinars, went to Abu Ubaydah. What was the messenger to do?", "Buy him a house", "Hand it to Mu'adh", "Hide it in the masjid"]
  },
  "What did Abu Ubaydah do with Umar's money?": {
    answer: "Shared it out",
    harder: ["Siyar 1/17: Malik says Abu Ubaydah did what with the dinars?", "Kept it for the army", "Gave it back", "Buried it"],
    expert: ["Fa-qasamaha Abu Ubaydah: what did he do?", "He counted it", "He refused it", "He saved it"],
    superHard: ["The messenger watched. What did the governor of Sham do with the gift?", "Bought horses", "Built a masjid", "Paid his debts"],
    extreme: ["Umar's gift did not stay with Abu Ubaydah. What happened to it?", "It went to his family", "It went to Madinah", "It was lost"]
  },
  "Who was sent the same money next, and shared it out too?": {
    answer: "Mu'adh",
    harder: ["Siyar 1/17: after Abu Ubaydah, Umar sent the like to whom?", "Abu ad-Darda", "Bilal", "Salman"],
    expert: ["Thumma arsala ila ____ bi-mithliha: to whom?", "Khalid", "Amr ibn al-As", "Yazid"],
    superHard: ["Which Companion, Abu Ubaydah's deputy later, shared out Umar's gift but kept a little his wife needed?", "Abu Musa", "Ubadah", "Shurahbil"],
    extreme: ["The scholar of the halal and haram did the same as Abu Ubaydah with Umar's gift. Who?", "Ibn Mas'ud", "Ubayy", "Zayd ibn Thabit"]
  },
  "What did Umar say on hearing what they did?": {
    answer: "Praise Allah who put such men in Islam",
    harder: ["Siyar 1/17: told what Abu Ubaydah and Mu'adh did, Umar said what?", "They should have saved it", "I will send no more", "Bring it to me"],
    expert: ["Al-hamdu lillahi alladhi ja'ala fil-Islam man yasna'u hadha: what did Umar praise Allah for?", "For the victory in Sham", "For the rain", "For the gold"],
    superHard: ["Umar heard both men gave his gift away. How did he answer?", "He was angry", "He sent more", "He wrote a warning"],
    extreme: ["Umar's test ended with what words?", "Woe to them", "They are foolish", "They wasted it"]
  },
  // Siyar 1/18: walking through the camp.
  "Abu Ubaydah warned of a man who whitens his clothes but does what?": {
    answer: "Soils his religion",
    harder: ["Siyar 1/18: Abu Ubaydah said: many whiten their clothes and do what?", "Wear them out", "Sell them", "Lose them"],
    expert: ["Rubba mubayyidin li-thiyabihi, mudannisin li-____: what?", "His house", "His horse", "His name"],
    superHard: ["Walking through the army, Abu Ubaydah said the outside can be clean while what is dirty?", "The tents", "The roads", "The weapons"],
    extreme: ["Clean garments, said Abu Ubaydah, may hide what?", "A poor family", "A weak body", "Old wounds"]
  },
  "What did he tell the army to wipe old bad deeds with?": {
    answer: "New good deeds",
    harder: ["Siyar 1/18: Abu Ubaydah told the army: wipe out old bad deeds with what?", "Long fasts", "Hard work", "Silence"],
    expert: ["Badiru as-sayyi'at al-qadimat bi-____: with what?", "Charity only", "Tears", "Battles"],
    superHard: ["Hurry, Abu Ubaydah said, before old sins pile up. Cover them with what?", "Excuses", "More wealth", "Prayers for others"],
    extreme: ["Abu Ubaydah's advice to the soldiers: answer an old sin with what?", "Regret only", "Hiding it", "Waiting for Hajj"]
  },
  "Abu Ubaydah said: whoever beats me in taqwa, I wish I were in his what?": {
    answer: "Skin",
    harder: ["Siyar 1/18: red or black, whoever beats him in taqwa, Abu Ubaydah wished to be in his what?", "Place in the army", "Tribe", "House"],
    expert: ["Illa wadidtu anni fi maslakhih: what is maslakh?", "Clothes", "Shoes", "Tent"],
    superHard: ["Abu Ubaydah, of Quraysh, said no tribe matters before taqwa. He wished to be in the better man's what?", "Seat", "Clan", "Row"],
    extreme: ["Taqwa, not being of Quraysh, is what counts. Abu Ubaydah wished he were in the God-fearing man's what?", "Robe", "Saddle", "Shadow"]
  },
  // Siyar 1/18-19: he would not leave his soldiers.
  "In the plague, what did Umar write to Abu Ubaydah?": {
    answer: "Come to me quickly",
    harder: ["Siyar 1/18: Tariq says Umar wrote to Abu Ubaydah in the plague: what?", "Send me the army", "Stay where you are", "Make peace with Rome"],
    expert: ["Fa-ajjil ilayya: what did Umar ask?", "Write to me often", "Send me Mu'adh", "Pray for me"],
    superHard: ["Umar said he had a need he could not meet without Abu Ubaydah. What did he ask?", "Move the army to Egypt", "Burn the town", "Leave Mu'adh in charge"],
    extreme: ["Hoping to save him, Umar called Abu Ubaydah how?", "Leave Sham for Iraq", "Go to Makkah for Hajj", "Wait for my letter"]
  },
  "What did Abu Ubaydah understand Umar really wanted?": {
    answer: "To keep him alive",
    harder: ["Siyar 1/18: Abu Ubaydah said Umar wants to do what to one who will not stay?", "Punish him", "Reward him", "Teach him"],
    expert: ["Yurid an yastabqiya man laysa bi-baq: what did Umar want?", "To make him rich", "To make him a judge", "To send him home"],
    superHard: ["Abu Ubaydah saw through Umar's 'need'. What was it really?", "Help with a war", "Help with the treasury", "Advice on a ruling"],
    extreme: ["'He wants to keep one who will not stay', said Abu Ubaydah. What did Umar want for him?", "To be caliph after him", "To retire in Makkah", "To lead Iraq"]
  },
  "Why would Abu Ubaydah not leave Sham in the plague?": {
    answer: "He was one of the army",
    harder: ["Siyar 1/19: Abu Ubaydah wrote that he was in what, and would not leave them?", "A city under siege", "A house of illness", "A land of Rome"],
    expert: ["La arghabu bi-nafsi anhum: what did he mean?", "I am too weak to come", "I fear the road", "I am waiting for orders"],
    superHard: ["Abu Ubaydah asked Umar to release him from his order. What reason did he give?", "He disliked Madinah", "He had a fever", "The roads were closed"],
    extreme: ["In the plague of Amwas, why did the leader of Sham stay?", "To guard the treasury", "To finish a fort", "To wait for Khalid"]
  },
  "Umar wept at the reply. Asked if Abu Ubaydah had died, what did he say?": {
    answer: "No, but it is as if he has",
    harder: ["Siyar 1/19: when they asked Umar 'has Abu Ubaydah died?', what did he say?", "Yes, he has died", "No, he will live long", "I do not know"],
    expert: ["La, wa ka-an qad: what did Umar mean?", "Yes, he is gone", "No, he is well", "Not yet, he will come"],
    superHard: ["Umar knew Abu Ubaydah would stay and die with his army. What did he say?", "He will come back to us", "He has disobeyed me", "He is safe"],
    extreme: ["Reading the letter, Umar wept. What did he answer the people's question?", "He has gone to Rome", "He is sick but safe", "He is on his way"]
  },
  // Siyar 1/19-20: fasting is a shield.
  "Spending in Allah's way is rewarded how many times over, he ﷺ said?": {
    answer: "Seven hundred",
    harder: ["Siyar 1/19: in Abu Ubaydah's hadith, a good spending in Allah's way earns how much?", "Seventy", "Ten", "A thousand"],
    expert: ["Fa-bi-sab'i mi'ah: how many?", "Three hundred", "Seventy", "Ten"],
    superHard: ["Spending on one's family earns ten. Spending in Allah's way earns how much?", "Twenty", "Forty", "A hundred"],
    extreme: ["Abu Ubaydah, sick, told of the reward for spending in Allah's path. How many?", "Two", "Fifty", "Nine hundred"]
  },
  "Fasting is a shield as long as one does not do what to it?": {
    answer: "Tear it",
    harder: ["Siyar 1/20: fasting is a shield as long as one does not what?", "Break it early", "Tell people", "Sleep in it"],
    expert: ["As-siyamu junnatun ma lam yakhriqha: what must one not do?", "Make it short", "Fast alone", "Fast on Fridays"],
    superHard: ["A shield with holes protects no one. What spoils the shield of fasting?", "Eating at suhur", "Fasting in heat", "Fasting many days"],
    extreme: ["Abu Ubaydah repeated it twice in his illness: fasting is a shield, unless one does what?", "Drinks water at sunset", "Fasts while sick", "Prays at night"]
  },
  "Abu Ubaydah's hadith: what is a test in one's body?": {
    answer: "A wiping away of sins",
    harder: ["Siyar 1/20: whoever Allah tests in his body, it is what for him?", "A punishment only", "A sign of anger", "Bad luck"],
    expert: ["Fa-huwa lahu hittah: what is hittah?", "A reward of gold", "A warning", "A lesson"],
    superHard: ["Abu Ubaydah's own illness, by this hadith, was what for him?", "A sign he did wrong", "A loss of reward", "Nothing at all"],
    extreme: ["Lying ill, Abu Ubaydah told visitors a test in the body brings what?", "Wealth", "Long life", "Fame"]
  },
  "Who visited Abu Ubaydah in his illness and reports this?": {
    answer: "Iyad ibn Ghutayf",
    harder: ["Siyar 1/19: who says: I went in to Abu Ubaydah in his illness?", "Tariq ibn Shihab", "Al-Harith ibn Umayrah", "Abdur-Rahman ibn Ghanm"],
    expert: ["Dakhaltu ala Abi Ubaydah fi maradih, said whom?", "Al-Walid ibn Abd ar-Rahman", "Ibn Abi Sayf", "Jarir ibn Hazim"],
    superHard: ["Whose question 'how did Abu Ubaydah spend the night?' began this hadith?", "His wife Tuhayfah", "Mu'adh", "Umar"],
    extreme: ["The visitor heard Abu Ubaydah say: I did not spend the night in reward. Who?", "Abu Hurayrah", "Anas", "Jabir"]
  },
  // Siyar 1/22-23: the plague of Amwas.
  "In which year did Abu Ubaydah die?": {
    answer: "The year 18",
    harder: ["Siyar 1/23: al-Fallas says Abu Ubaydah died in which year?", "The year 15", "The year 17", "The year 20"],
    expert: ["Sanata thaman ashrah: which year?", "The year 8", "The year 28", "The year 11"],
    superHard: ["Ibn A'idh alone says the year 17. Al-Fallas and a group say which?", "The year 16", "The year 19", "The year 21"],
    extreme: ["The plague of Amwas took Abu Ubaydah three years before Khalid died. Which year?", "The year 22", "The year 13", "The year 24"]
  },
  "How old was Abu Ubaydah when he died?": {
    answer: "Fifty-eight",
    harder: ["Siyar 1/23: al-Fallas gives Abu Ubaydah's age at death as what?", "Sixty", "Forty-eight", "Seventy"],
    expert: ["Thaman wa khamsuna sanah: how old?", "Eighty-five", "Thirty-eight", "Fifty-three"],
    superHard: ["Abu Ubaydah, who dyed his hair with henna, died at what age?", "Forty-five", "Sixty-eight", "Seventy-two"],
    extreme: ["One of the first forerunners died in the plague of Amwas aged how much?", "Thirty", "Ninety", "Sixty-five"]
  },
  "Setting out for Bayt al-Maqdis, whom did he leave in charge?": {
    answer: "Mu'adh ibn Jabal",
    harder: ["Siyar 1/23: leaving al-Jabiyah, whom did Abu Ubaydah put over the people?", "Abu ad-Darda", "Shurahbil", "Iyad ibn Ghanm"],
    expert: ["Fa-stakhlafa alan-nas Mu'adh ibn ____: who?", "Mu'adh ibn Amr", "Mu'adh ibn Afra", "Mu'adh ibn al-Harith"],
    superHard: ["The Companion who knew halal and haram best was left in charge. Who?", "Ubadah ibn as-Samit", "Abu Musa", "Salman"],
    extreme: ["Abu Ubaydah set out to pray in Jerusalem. Who led the people in his place?", "Khalid ibn al-Walid", "Amr ibn al-As", "Yazid ibn Abi Sufyan"]
  },
  "Where is the village that gave the plague of Amwas its name?": {
    answer: "Between ar-Ramlah and Jerusalem",
    harder: ["Siyar 1/23: Amwas lies between which two places?", "Between Damascus and Hims", "Between Makkah and Ta'if", "Between Kufa and Basra"],
    expert: ["Amwas, adh-Dhahabi says, lies between ar-Ramlah and which city?", "Between ar-Ramlah and Damascus", "Between ar-Ramlah and Gaza", "Between ar-Ramlah and Hims"],
    superHard: ["Where is Amwas, whose name the plague of Abu Ubaydah's death carries?", "Near Baghdad", "On the Nile", "In the Hijaz"],
    extreme: ["Adh-Dhahabi places Amwas, of the great plague, where?", "Near Aleppo", "Near Kufa", "Near Madinah"]
  },
  // Abdullah ibn Mas'ud. His life in order: Siyar A'lam an-Nubala 1/461-500 and the hadith books.
  // Siyar 1/461-463: his family and looks.
  "In Makkah, Ibn Mas'ud was the ally of which clan?": {
    answer: "Banu Zuhrah",
    harder: ["Siyar 1/461: adh-Dhahabi calls Ibn Mas'ud the ally of whom?", "Banu Taym", "Banu Adi", "Banu Asad"],
    expert: ["Halifu Bani ____: whose ally was Ibn Mas'ud?", "Banu Hashim", "Banu Makhzum", "Banu Sahm"],
    superHard: ["Not of Quraysh by birth, Ibn Mas'ud was tied by alliance to which clan of it?", "Banu Umayyah", "Banu Nawfal", "Banu Jumah"],
    extreme: ["His mother's clan was also the clan he was allied to. Which?", "Banu Abd ad-Dar", "Banu Amir", "Banu Abd Shams"]
  },
  "Who gave Ibn Mas'ud the kunya Abu Abd ar-Rahman?": {
    answer: "The Prophet ﷺ",
    harder: ["Siyar 1/462: Kannani ____ Aba Abd ar-Rahman: who?", "Abu Bakr", "My father", "Umar"],
    expert: ["Before any child was born to him, who named Ibn Mas'ud Abu Abd ar-Rahman?", "His mother", "Az-Zubayr", "His uncle"],
    superHard: ["A kunya usually comes from a son. Who gave Ibn Mas'ud his before he had one?", "His tribe", "Uthman", "Sa'd ibn Abi Waqqas"],
    extreme: ["Alqamah reports who named Ibn Mas'ud Abu Abd ar-Rahman, child or no child?", "Hamzah", "Khadijah", "Al-Abbas"]
  },
  "What was Ibn Mas'ud's mother called?": {
    answer: "Umm Abd",
    harder: ["Siyar 1/462: Ibn Sa'd names Ibn Mas'ud's mother as whom?", "Umm Ayman", "Umm Sulaym", "Umm Habibah"],
    expert: ["Ummuhu: hiya ____ bint Abd Wudd: who?", "Umm Hani", "Umm Ruman", "Umm Kulthum"],
    superHard: ["People called him by his mother: Ibn ____. Fill in her name.", "Umm Salamah", "Umm Haram", "Umm Amarah"],
    extreme: ["Of Banu Zuhrah, she was daughter of Abd Wudd. Who was she?", "Umm Atiyyah", "Umm Shurayk", "Umm al-Fadl"]
  },
  "What was Ibn Mas'ud in charge of at Yarmuk?": {
    answer: "The spoils",
    harder: ["Siyar 1/461: on the day of Yarmuk, Ibn Mas'ud was over what?", "The left wing", "The archers", "The camp guard"],
    expert: ["Wa kana yawm al-Yarmuk ala an-____: over what?", "The horsemen", "The banners", "The prisoners"],
    superHard: ["At the great battle in Sham, Ibn Mas'ud was trusted with what?", "The water", "The right wing", "The scouts"],
    extreme: ["In Abu Ubaydah's army at Yarmuk, Ibn Mas'ud's task was what?", "Leading the prayer", "Carrying the flag", "Writing the letters"]
  },
  "Ibn Mas'ud made both hijrahs and was at Badr.": {
    answer: "True",
    harder: "Siyar 1/461: adh-Dhahabi says Ibn Mas'ud was at Badr and made the two hijrahs.",
    expert: "Shahida Badran wa hajara al-hijratayn: adh-Dhahabi says this of Ibn Mas'ud.",
    superHard: "Ibn Mas'ud went to Abyssinia and Madinah both, and fought at Badr.",
    extreme: "Adh-Dhahabi counts Ibn Mas'ud a man of Badr and of the two hijrahs."
  },
  "How does Ubaydullah describe Ibn Mas'ud's build?": {
    answer: "Thin and short",
    harder: ["Siyar 1/462: Ubaydullah ibn Abdullah says Abdullah was what kind of man?", "Tall and thin", "Short and heavy", "Broad and tall"],
    expert: ["Kana Abdullah rajulan nahifan, qasiran: what does it mean?", "Strong and tall", "Plump and short", "Big and broad"],
    superHard: ["Seated men could nearly hide him. How does Ubaydullah describe him?", "Of middle height", "Tall and lean", "Heavy and broad"],
    extreme: ["Qays saw him light of flesh. What else does Ubaydullah say of his build?", "Large and tall", "Fat and short", "Tall with long legs"]
  },
  "What did Ibn Mas'ud do with his gray hair?": {
    answer: "Left it as it was",
    harder: ["Siyar 1/462: what did Ubaydullah say of Ibn Mas'ud's gray hair?", "Dyed it yellow", "Dyed it with henna", "Hid it under a cloth"],
    expert: ["Wa kana la yughayyiru shaybahu: what does it mean?", "Dyed it black", "Shaved it off", "Cut it short"],
    superHard: ["Many dyed their gray with henna. What did Ibn Mas'ud do?", "Dyed it red", "Plucked it out", "Dyed it with saffron"],
    extreme: ["Unlike Abu Ubaydah, who used henna, Ibn Mas'ud's gray hair was what?", "Dyed every Friday", "Dyed with katam", "Shaved at Hajj"]
  },
  "Adh-Dhahabi counts Ibn Mas'ud among which scholars?": {
    answer: "The clever ones",
    harder: ["Siyar 1/462: kana ma'dudan fi ____ al-ulama: among which?", "The old ones", "The poets", "The quiet ones"],
    expert: ["Ibrahim called him gentle and sharp. Adh-Dhahabi counts him among which scholars?", "The slow ones", "The traders", "The rich ones"],
    superHard: ["Adhkiya al-ulama: what kind of scholars are these?", "The strict ones", "The young ones", "The travelling ones"],
    extreme: ["Gentle and quick-witted, Ibn Mas'ud is placed by adh-Dhahabi among whom?", "The judges only", "The reciters only", "The writers only"]
  },
  "His freed man said Ibn Mas'ud wore fine white clothes and smelled good.": {
    answer: "True",
    harder: "Siyar 1/463: Nuwayfi says Ibn Mas'ud wore the finest white clothes and had the best scent.",
    expert: "Min ajwad an-nasi thawban abyad: Nuwayfi says this of Ibn Mas'ud.",
    superHard: "Ibn Mas'ud kept clean white clothes and a good scent, says his freed man.",
    extreme: "Nuwayfi, who served him, praised Ibn Mas'ud's white clothes and scent."
  },
  // Siyar 1/464-466: the young shepherd becomes a Muslim.
  "Why did young Ibn Mas'ud first say he could not give milk?": {
    answer: "He was trusted with the sheep",
    harder: ["Siyar 1/465: na'am, wa lakinni mu'taman: why no milk?", "The sheep were sick", "The owner was near", "It was night"],
    expert: ["Herding for Uqbah, what kept the boy from giving milk away?", "He feared a beating", "The milk was counted", "He had none left"],
    superHard: ["Asked for milk, the shepherd boy said yes, but what?", "The sheep are dry", "I am fasting", "It is sold"],
    extreme: ["Honest even before Islam: what did the boy say of Uqbah's sheep?", "They are mine to give", "They are too young", "They have no milk today"]
  },
  "Which ewe did the Prophet ﷺ ask for?": {
    answer: "One no male had covered",
    harder: ["Siyar 1/465: shatun lam yanzu alayha al-fahl: which ewe?", "The oldest one", "The one with twins", "The biggest one"],
    expert: ["With no milk to take, he ﷺ asked the boy for what kind of ewe?", "The fattest one", "A sick one", "One with a lamb"],
    superHard: ["Which ewe could give no milk at all, yet gave milk at his ﷺ touch?", "A lost one", "A black one", "A stolen one"],
    extreme: ["Ibn Mas'ud brought a ewe that should have had no milk. Which?", "One just sold", "One that had a lamb", "One with a hurt leg"]
  },
  "After drinking, what did he ﷺ tell the udder?": {
    answer: "Shrink back",
    harder: ["Siyar 1/465: thumma qala lid-dar': ____: what?", "Grow", "Be blessed", "Fill up"],
    expert: ["Uqlus: what did he ﷺ tell the udder?", "Give more", "Stay full", "Dry for good"],
    superHard: ["He ﷺ drank and gave Abu Bakr. Then he spoke to the udder: what?", "Be full for the boy", "Wait for evening", "Give to the poor"],
    extreme: ["The udder obeyed and went back as it was. What had he ﷺ said?", "Pour", "Be still", "Rise"]
  },
  "What did Ibn Mas'ud ask when he came again?": {
    answer: "Teach me this saying",
    harder: ["Siyar 1/465: allimni min hadha al-qawl: what did he ask?", "Give me a ewe", "Take me to Madinah", "Tell me your name"],
    expert: ["Back to the Prophet ﷺ after the milk, what did the boy ask?", "Make me rich", "Make me a leader", "Pray for my sheep"],
    superHard: ["What made him say: you are a little boy who is taught?", "He asked for milk", "He brought a ewe", "He herded well"],
    extreme: ["The first thing the shepherd asked to learn was what?", "How to herd", "How to trade", "How to fight"]
  },
  "He ﷺ wiped Ibn Mas'ud's head and prayed for mercy on him.": {
    answer: "True",
    harder: "Siyar 1/465: he ﷺ wiped Ibn Mas'ud's head and said: may Allah have mercy on you.",
    expert: "Fa-masaha ra'si wa qala: yarhamukallah: Ibn Mas'ud says this.",
    superHard: "The shepherd boy's head was wiped by him ﷺ, with a prayer for mercy.",
    extreme: "Ibn Mas'ud's first lesson came with a hand on his head and a dua for mercy."
  },
  "Ibn Ishaq says Ibn Mas'ud became Muslim after how many people?": {
    answer: "Twenty-two",
    harder: ["Siyar 1/464: Ibn Ishaq: aslama ibn Mas'ud ba'd ithnayn wa ishrin: after how many?", "Twelve", "Thirty-two", "Fifty"],
    expert: ["Ba'da ithnayn wa ishrina nafsan: after how many?", "Two", "Twenty", "Forty"],
    superHard: ["He saw himself the sixth of six, yet Ibn Ishaq counts him after how many?", "Six", "Ten", "Sixty"],
    extreme: ["Ibn Ishaq counts how many people as Muslim before Ibn Mas'ud?", "Seventy", "Eleven", "Thirty"]
  },
  "Yazid ibn Ruman says Ibn Mas'ud became Muslim before what?": {
    answer: "The Prophet ﷺ entered Dar al-Arqam",
    harder: ["Siyar 1/464: qabla dukhul an-nabiyy ﷺ ____: before what?", "The first revelation", "The Night Journey", "The boycott"],
    expert: ["Qabla dukhul an-nabiyy ﷺ dar al-____: before what?", "Umar became Muslim", "Hamzah became Muslim", "Abu Talib died"],
    superHard: ["Before the Muslims began to meet in secret in one house, Ibn Mas'ud was Muslim. Which house?", "The hijrah to Madinah", "The Treaty of Hudaybiyah", "The Battle of Uhud"],
    extreme: ["Yazid ibn Ruman dates Ibn Mas'ud's Islam by which early event?", "The first hijrah to Abyssinia", "The pledge of Aqabah", "The death of Khadijah"]
  },
  "Ibn Mas'ud was one of the last people of Makkah to become Muslim.": {
    answer: "False",
    harder: "Siyar 1/464: Ibn Mas'ud was among the last of Makkah to accept Islam.",
    expert: "Ibn Mas'ud became Muslim only when Makkah was opened.",
    superHard: "Ibn Mas'ud, sixth of six, was among the latecomers to Islam.",
    extreme: "Ibn Mas'ud came to Islam after Dar al-Arqam had long been used."
  },
  "What did the idolaters ask the Prophet ﷺ to do with the six?": {
    answer: "Drive them away",
    harder: ["Siyar 1/466: utrud ha'ula'i ank: what did they ask?", "Seat them at the back", "Give them gold", "Send them to Yathrib"],
    expert: ["So they do not dare against us, said Quraysh. What did they want done with the six?", "Make them leaders", "Free them", "Feed them"],
    superHard: ["The chiefs would sit with him ﷺ only if what happened to Ibn Mas'ud and the others?", "They were made slaves", "They were made judges", "They were sent to Ta'if"],
    extreme: ["What did Quraysh ask him ﷺ to do with the weak six, Sa'd among them?", "Teach them apart", "Marry them in", "Put them in charge"]
  },
  "Who reported it, being one of the six?": {
    answer: "Sa'd ibn Abi Waqqas",
    harder: ["Siyar 1/466: who says: we were six with the Messenger of Allah ﷺ?", "Sa'id ibn Zayd", "Az-Zubayr", "Talhah"],
    expert: ["Kunna ma'a rasulillah ﷺ wa nahnu sittah: who said it?", "Khabbab", "Suhayb", "Ammar"],
    superHard: ["One of the six, a man who later opened Iraq, told this story. Who?", "Khalid ibn al-Walid", "Abu Ubaydah", "Amr ibn al-As"],
    extreme: ["Who named himself, Ibn Mas'ud and a man of Hudhayl among the six?", "Abdur-Rahman ibn Awf", "Mus'ab ibn Umayr", "Uthman ibn Maz'un"]
  },
  "What did Allah reveal about them?": {
    answer: "Do not drive away those who call upon their Lord",
    harder: ["Siyar 1/466: wa la tatrud: what did Allah reveal?", "Sit with the chiefs first", "Leave the weak to themselves", "Speak only to the rich"],
    expert: ["Wa la tatrud alladhina yad'una rabbahum: what does it say?", "Do not speak to those who mock", "Do not sit with the chiefs", "Do not leave Makkah"],
    superHard: ["Allah answered Quraysh's demand about the six with which words?", "Give the chiefs the best seats", "Teach the poor at night", "Turn away from the ignorant"],
    extreme: ["Morning and evening they call upon their Lord. What did Allah command about them?", "Do not argue with them", "Do not let them pray aloud", "Do not take their charity"]
  },
  "Do not drive away those who call on their Lord: in which surah?": {
    answer: "Al-An'am",
    harder: ["Siyar 1/466: the ayah about the six is 6:52. Which surah?", "Al-A'raf", "Yunus", "Hud"],
    expert: ["Al-____, ayah 52: which surah?", "Al-Isra", "Al-Hijr", "Al-Ma'idah"],
    superHard: ["The surah named after cattle holds the ayah about the six. Which?", "Al-Baqarah", "An-Nahl", "Al-Anfal"],
    extreme: ["Surah 6, a Makkan surah, holds 6:52. Its name?", "Al-Mu'minun", "Ar-Ra'd", "Ibrahim"]
  },
  // Bukhari 240, 1199, 3869, Muslim 450: the Makkah years.
  "Where was the Prophet ﷺ praying when this happened?": {
    answer: "At the Ka'bah",
    harder: ["Bukhari 240: where was he ﷺ in prostration when the entrails were put on him?", "At Safa", "In Dar al-Arqam", "In the valley of Mina"],
    expert: ["Abu Jahl sat with his men nearby. Where was he ﷺ praying?", "In his house", "At the cave of Hira", "At Quba"],
    superHard: ["Quraysh thought duas made in this place were answered. Where was he ﷺ praying?", "At Arafah", "In Ta'if", "At Badr"],
    extreme: ["Ibn Mas'ud watched from close by. Where was he ﷺ when he prostrated?", "At the well of Zamzam only", "On Mount Abu Qubays", "In the market of Ukaz"]
  },
  "Why could Ibn Mas'ud not stop them?": {
    answer: "He had no people to defend him",
    harder: ["Bukhari 240: why, Ibn Mas'ud says, could he not help?", "He had no sword", "He had no horse", "He had no shield"],
    expert: ["I was watching but could not do any thing. Why, in his words?", "He was too young to see", "He was far away", "He was afraid of Abu Jahl alone"],
    superHard: ["An ally of Banu Zuhrah, not of Quraysh by blood: why could he do nothing?", "He was praying himself", "He did not care", "He was told to wait"],
    extreme: ["An outsider in Makkah, why could Ibn Mas'ud do nothing that day?", "He had no wealth", "He had no letter from the chiefs", "He had nowhere to hide"]
  },
  "Who came and threw it off his ﷺ back?": {
    answer: "Fatimah",
    harder: ["Bukhari 240: who came and threw the entrails off his ﷺ back?", "Zaynab", "Ruqayyah", "Umm Kulthum"],
    expert: ["He ﷺ did not lift his head until whom came?", "Abu Talib", "Abu Bakr", "Hamzah"],
    superHard: ["His young daughter cleared it while the men laughed. Which daughter?", "Khadijah", "Umm Ayman", "Asma"],
    extreme: ["Who freed him ﷺ while he stayed in prostration?", "Ibn Mas'ud himself", "Al-Abbas", "Zayd ibn Harithah"]
  },
  "Ibn Mas'ud later saw those men dead in the well of Badr.": {
    answer: "True",
    harder: "Bukhari 240: Ibn Mas'ud swore he saw the men he ﷺ named dead in the well of Badr.",
    expert: "Those who laughed at the Ka'bah ended in the Qalib of Badr, Ibn Mas'ud says.",
    superHard: "The men he ﷺ prayed against, Ibn Mas'ud saw lying in the well at Badr.",
    extreme: "Ibn Mas'ud saw the end of Abu Jahl's men at Badr with his own eyes."
  },
  "Back from an-Najashi, what changed when they greeted him ﷺ in prayer?": {
    answer: "He no longer answered",
    harder: ["Bukhari 1199: when they came back from an-Najashi, how did he ﷺ answer their greeting in prayer?", "He answered by voice", "He nodded and smiled", "He stopped the prayer"],
    expert: ["Before Abyssinia he ﷺ answered greetings in prayer. After?", "He answered aloud", "He moved his hand", "He made it shorter"],
    superHard: ["Lam yarudda alayna: what does Ibn Mas'ud mean?", "He answered us", "He sent us away", "He was not there"],
    extreme: ["What was new in the prayer when the Abyssinia men returned?", "They could talk in it", "They prayed four not two", "They faced Makkah"]
  },
  "Why did he ﷺ not answer during the prayer?": {
    answer: "The prayer keeps one busy",
    harder: ["Bukhari 1199: what reason did he ﷺ give after the prayer?", "He was tired", "He had not heard", "It was a new rule from Umar"],
    expert: ["Inna fis-salati la-shughlan: what does it mean?", "Greet only after Fajr", "The prayer is short", "Speak only to the imam"],
    superHard: ["Why is a greeting not answered by voice in the prayer, he ﷺ said?", "Greeting is not allowed", "The angels answer", "It breaks the wudu"],
    extreme: ["He ﷺ explained it after the prayer to Ibn Mas'ud. What did he say?", "You came too late", "I was upset with you", "Abyssinia changed you"]
  },
  "Musa ibn Uqbah says Ibn Mas'ud came back to Makkah from which hijrah?": {
    answer: "The first hijrah to Abyssinia",
    harder: ["Siyar 1/467: Musa ibn Uqbah names Ibn Mas'ud among those back from where?", "The second hijrah to Abyssinia", "The hijrah to Madinah", "The trip to Ta'if"],
    expert: ["Min muhajirat al-Habashah al-hijrah al-ula: from where?", "The trade to Sham", "The hijrah to Yathrib", "The march to Badr"],
    superHard: ["Before Madinah, Ibn Mas'ud had already left Makkah once. To where?", "Yemen", "Iraq", "Bahrain"],
    extreme: ["Ibn Mas'ud made two hijrahs. Which came first?", "The hijrah to Madinah", "The hijrah to Khaybar", "The hijrah to Ta'if"]
  },
  "After coming back, Ibn Mas'ud later made the hijrah to Madinah.": {
    answer: "True",
    harder: "Siyar 1/467: Musa ibn Uqbah says Ibn Mas'ud came back from Abyssinia, then went to Madinah.",
    expert: "Thumma hajara ilal-Madinah: Musa ibn Uqbah says this of Ibn Mas'ud.",
    superHard: "Ibn Mas'ud's road went Makkah, Abyssinia, Makkah, then Madinah.",
    extreme: "Back from the first hijrah, Ibn Mas'ud made a second hijrah, to Madinah."
  },
  "Where was Ibn Mas'ud with him ﷺ when the moon split?": {
    answer: "Mina",
    harder: ["Bukhari 3869: where were they when the moon split?", "Arafah", "Muzdalifah", "Quba"],
    expert: ["Wa nahnu ma'a an-nabiyy ﷺ bi-____: where?", "Badr", "Hunayn", "Uhud"],
    superHard: ["The moon split in the valley of the stoning. Where were they?", "Ta'if", "Tabuk", "Hira"],
    extreme: ["Ibn Mas'ud saw the moon split while with him ﷺ near Makkah. Where?", "Madinah", "Khaybar", "Jerusalem"]
  },
  "What did he ﷺ tell those at Mina as the moon split?": {
    answer: "Be witnesses",
    harder: ["Bukhari 3869: as the moon split, what did he ﷺ say?", "Look away", "Pray now", "Go home"],
    expert: ["Ishhadu: what did he ﷺ say?", "Be silent", "Be afraid", "Be quick"],
    superHard: ["He ﷺ called on those at Mina to do what about the split moon?", "Hide it", "Forget it", "Count it"],
    extreme: ["The sign was for all to see. What did he ﷺ tell them?", "Ask no questions", "Tell no one", "Write it down"]
  },
  "Where did a piece of the moon go?": {
    answer: "Toward the mountain",
    harder: ["Bukhari 3869: after the split, where did one piece go?", "Toward the sea", "Toward Madinah", "Toward the Ka'bah"],
    expert: ["Then a piece of the moon went where, says Ibn Mas'ud?", "Into the clouds", "Down to Mina", "Behind the sun"],
    superHard: ["One half stayed, one half moved. Toward what did it move?", "The valley", "The desert", "The east"],
    extreme: ["Ibn Mas'ud saw one part of the split moon go where?", "Into the well", "Over Ta'if", "Toward Sham"]
  },
  "Ibn Mas'ud saw the moon split with his own eyes.": {
    answer: "True",
    harder: "Bukhari 3869: Ibn Mas'ud was with him ﷺ at Mina when the moon split.",
    expert: "The splitting of the moon is told by Ibn Mas'ud as one who was there.",
    superHard: "Ibn Mas'ud was a witness of the split moon, not one who only heard of it.",
    extreme: "Ibn Mas'ud saw the moon split while standing with the Prophet ﷺ."
  },
  "Was Ibn Mas'ud with him ﷺ on the night of the jinn?": {
    answer: "No, they had lost him",
    harder: ["Muslim 450: Alqamah asked if Ibn Mas'ud was with him ﷺ that night. The answer?", "Yes, he waited outside", "Yes, he walked with him", "No, he was asleep at home"],
    expert: ["Was any of you with him ﷺ on the night of the jinn, Ibn Mas'ud said?", "Yes, all of us", "Only Abu Bakr", "Only Zayd"],
    superHard: ["They searched the valleys and hills that night. Was Ibn Mas'ud with him ﷺ?", "Yes, beside him", "Yes, he led the way", "No, he was ill"],
    extreme: ["Close to him ﷺ in Makkah, was Ibn Mas'ud there when he met the jinn?", "No, he was sent to Abyssinia", "Yes, he held the lamp", "Yes, he recited with him"]
  },
  "How did they spend that night, Ibn Mas'ud said?": {
    answer: "The worst night people could spend",
    harder: ["Muslim 450: what does Ibn Mas'ud say of the night they lost him ﷺ?", "A night of joy", "A night of rest", "A long night of prayer"],
    expert: ["Bitna bi-sharri laylatin bata biha qawm: what does it mean?", "We had a quiet night", "We slept early", "We feasted all night"],
    superHard: ["Fearing he ﷺ was taken or killed, how did they spend that night?", "Calmly", "In a battle", "Asleep"],
    extreme: ["They feared he had been taken away. Ibn Mas'ud calls that night what?", "A blessed night", "A short night", "An ordinary night"]
  },
  "From which side did he ﷺ come at dawn?": {
    answer: "From near Hira",
    harder: ["Muslim 450: at dawn, from which side did they see him ﷺ coming?", "From Safa", "From Arafah", "From Thawr"],
    expert: ["Ja'a min qibali Hira: from where?", "From Mina", "From the Ka'bah", "From Ta'if"],
    superHard: ["He ﷺ came back at dawn from the side of which mountain?", "Uhud", "Abu Qubays", "Sinai"],
    extreme: ["The mountain where revelation began: from its side he ﷺ came at dawn. Which?", "Thawr", "Ar-Rumah", "Sal'"]
  },
  "Why had he ﷺ gone that night?": {
    answer: "To recite the Quran to the jinn",
    harder: ["Muslim 450: why did he ﷺ go with the caller that night?", "To talk with Quraysh", "To pray with the angels", "To take a pledge from Yathrib"],
    expert: ["Ataani da'i al-jinn: why did he ﷺ go?", "To meet a caravan", "To fight the jinn", "To see the stars"],
    superHard: ["He ﷺ showed them traces of the jinn's fires. Why had he gone?", "To hide from Quraysh", "To pray alone", "To meet Waraqah"],
    extreme: ["Why did he ﷺ go out with the caller of the jinn?", "To see their lands", "To ask their help", "To warn Quraysh"]
  },
  "What did he ﷺ say not to clean oneself with?": {
    answer: "Bones and dung",
    harder: ["Muslim 450: what must not be used for istinja, he ﷺ said?", "Stones and earth", "Water and leaves", "Sand and cloth"],
    expert: ["Fa-la tastanju bihima: with which two things?", "Wood and grass", "Cloth and paper", "Snow and water"],
    superHard: ["They are the food of your brothers. What are they?", "Dates and bread", "Milk and honey", "Grass and seeds"],
    extreme: ["The jinn's provision, and their animals' fodder. What are they?", "Stones and sticks", "Leaves and twigs", "Salt and sand"]
  },
  // Siyar 1/467-470 and Muslim 2169: close to the Prophet ﷺ.
  "Whom did he ﷺ make Ibn Mas'ud's brother in faith?": {
    answer: "Az-Zubayr ibn al-Awwam",
    harder: ["Siyar 1/467: Abu Dawud reports Ibn Mas'ud was made brother to whom?", "Sa'd ibn Mu'adh", "Abu Talhah", "Talhah ibn Ubaydullah"],
    expert: ["Akha bayna ____ wa-bni Mas'ud: who?", "Abu Bakr", "Uthman ibn Maz'un", "Salman"],
    superHard: ["The Prophet's ﷺ cousin, later trusted with Ibn Mas'ud's will, was his brother. Who?", "Hamzah", "Ja'far ibn Abi Talib", "Abdur-Rahman ibn Awf"],
    extreme: ["Anas, then Ibn Abbas, report Ibn Mas'ud's brother in faith. Who was he?", "Mu'adh ibn Jabal", "Ubayy ibn Ka'b", "Mus'ab ibn Umayr"]
  },
  "What were most of the pairs he ﷺ made, says adh-Dhahabi?": {
    answer: "A Muhajir with an Ansari",
    harder: ["Siyar 1/467: adh-Dhahabi says most brother pairs were what?", "Two Muhajirun", "Two Ansar", "Two of one clan"],
    expert: ["Aktharu man akha bayna-hum: what were they mostly?", "Father and son", "Freed man and master", "Two from Yemen"],
    superHard: ["Az-Zubayr and Ibn Mas'ud were both of Makkah. Most other pairs joined whom?", "Two cousins", "An Arab with a Persian", "A rich man with a poor man"],
    extreme: ["Adh-Dhahabi notes the Zubayr pair was unusual. Why? Most pairs were what?", "Two Makkans", "Two men of Banu Zuhrah", "Two reciters"]
  },
  "Az-Zubayr and Ibn Mas'ud were both Muhajirun from Makkah.": {
    answer: "True",
    harder: "Siyar 1/467: Ibn Mas'ud's brother in faith, az-Zubayr, was also of the Muhajirun.",
    expert: "Ibn Mas'ud and az-Zubayr were a pair from Makkah, not a Muhajir with an Ansari.",
    superHard: "Both az-Zubayr and Ibn Mas'ud had made the hijrah from Makkah.",
    extreme: "The Zubayr and Ibn Mas'ud pair joined two Makkans, unlike most pairs."
  },
  "What was Ibn Mas'ud's sign that he could come in?": {
    answer: "The curtain raised",
    harder: ["Muslim 2169: what was the sign of Ibn Mas'ud's permission to enter?", "A call from inside", "The door left open", "A servant at the door"],
    expert: ["Idhnuka alayya an yurfa'a al-____: what is raised?", "The lamp", "The flag", "The voice"],
    superHard: ["No knocking needed. What told Ibn Mas'ud he could come in?", "A light at the window", "Bilal's call", "A sign from Aishah"],
    extreme: ["His permission to enter was a raised curtain, or what else?", "A clap of hands", "The adhan", "A word from Anas"]
  },
  "Until when did this permission last?": {
    answer: "Until he ﷺ forbade him",
    harder: ["Muslim 2169: hatta anhak: until when?", "Until the hijrah", "Until he grew up", "Until Ramadan"],
    expert: ["Hatta anhak: until when could Ibn Mas'ud come in?", "Until Badr", "For one year", "Until he married"],
    superHard: ["The curtain was his sign of permission. How long did that hold?", "Only at night", "Only on journeys", "Until Umar came"],
    extreme: ["Ibn Mas'ud's open permission had no set end. When would it stop?", "When he was told to knock", "When the house was full", "At sunset"]
  },
  "Ibn Mas'ud had to ask each time before coming in.": {
    answer: "False",
    harder: "Muslim 2169: Ibn Mas'ud had to ask permission every time before entering.",
    expert: "Ibn Mas'ud waited at the door like any visitor, every time.",
    superHard: "Ibn Mas'ud could never come in unless called by name.",
    extreme: "Ibn Mas'ud had no standing permission to enter his ﷺ house."
  },
  "Ibn Mas'ud was called the keeper of his ﷺ sawad. What does it mean?": {
    answer: "His secret",
    harder: ["Siyar 1/469: sahib sawad rasulillah: what is the sawad?", "His shield", "His tent", "His flag"],
    expert: ["As-sawad: as-sirar: what is it?", "His horse", "His cloak", "His purse"],
    superHard: ["Adh-Dhahabi explains sawad as private talk. So what did Ibn Mas'ud keep?", "His sandals only", "His letters", "His treasury"],
    extreme: ["Keeper of the sawad, of the pillow, of the siwak: the first means what?", "His seat", "His army", "His water"]
  },
  "What did Ibn Mas'ud carry as he walked ahead of him ﷺ?": {
    answer: "The staff",
    harder: ["Siyar 1/469: walking ahead of him ﷺ, Ibn Mas'ud held what?", "A torch", "A banner", "A spear"],
    expert: ["Yamshi amamahu bil-____: with what?", "Sword", "Lamp", "Shield"],
    superHard: ["At the sitting place, Ibn Mas'ud gave him ﷺ back what?", "A cup", "A cloak", "A mat"],
    extreme: ["Al-Qasim says he went into the room ahead of him ﷺ with what?", "The water jug", "The pillow", "A lamp"]
  },
  "At the sitting place, where did he keep the sandals?": {
    answer: "In his arm",
    harder: ["Siyar 1/469: when he ﷺ sat, where did Ibn Mas'ud put the sandals?", "At the door", "Under the mat", "In a bag"],
    expert: ["Fa-adkhalahuma fi dhira'ih: where?", "On his head", "In the window", "Beside the staff"],
    superHard: ["He took off his ﷺ sandals and held them where?", "On a shelf", "In his lap", "Behind him"],
    extreme: ["Ready to put them back on him ﷺ, where did Ibn Mas'ud hold the sandals?", "With Bilal", "In the corner", "Outside the house"]
  },
  "Besides the sandals, what else did he look after?": {
    answer: "His siwak, pillow and water",
    harder: ["Siyar 1/469: Ubaydullah names what Ibn Mas'ud kept for him ﷺ on journeys?", "His sword, shield and bow", "His camel and saddle", "His books and pens"],
    expert: ["Wisaduhu wa siwakuhu wa tahuruhu: what are these?", "His tent, lamp and rope", "His food, dates and milk", "His robe, turban and belt"],
    superHard: ["On journeys, Ibn Mas'ud kept which things for him ﷺ?", "His treasury", "His letters", "His banners"],
    extreme: ["Keeper of the pillow, the siwak and the water jug: which items?", "His armor and helmet", "His horse and spear", "His ring and seal"]
  },
  "Abu ad-Darda called Ibn Mas'ud the keeper of the sandals and pillow.": {
    answer: "True",
    harder: "Siyar 1/495: Abu ad-Darda called Ibn Umm Abd the keeper of the sandals, pillow and water jug.",
    expert: "Sahib an-na'layn wal-wisad wal-mithara: Abu ad-Darda says this of Ibn Mas'ud.",
    superHard: "Abu ad-Darda asked Alqamah: is not the keeper of the sandals among you in Kufa?",
    extreme: "In Sham, Abu ad-Darda named Ibn Mas'ud by the things he kept for him ﷺ."
  },
  // Bukhari 3962, Siyar 1/478 and Muslim 2459: Badr and after.
  "Who went to see what had happened to Abu Jahl?": {
    answer: "Ibn Mas'ud",
    harder: ["Bukhari 3962: who went to see what had happened to Abu Jahl?", "Zayd ibn Harithah", "Bilal", "Ammar"],
    expert: ["Fa-ntalaqa ____ fa-wajadahu: who went?", "Abu Ubaydah", "Az-Zubayr", "Sa'd"],
    superHard: ["The one who once could not help at the Ka'bah stood over Abu Jahl. Who?", "Khabbab", "Suhayb", "Mus'ab"],
    extreme: ["Anas says one man went out to find Abu Jahl after Badr. Who?", "Anas himself", "Abu Talhah", "Usamah"]
  },
  "Who had struck Abu Jahl down?": {
    answer: "The two sons of Afra",
    harder: ["Bukhari 3962: whom did Ibn Mas'ud find had struck Abu Jahl?", "Two men of Aws", "Hamzah and Ubaydah", "Az-Zubayr and Talhah"],
    expert: ["Ibna ____ qad darabahu: who?", "Ibna Rabi'ah", "Ibna Harithah", "Ibna Jahsh"],
    superHard: ["Two young Ansar, named after their mother, struck him. Who?", "The two sons of Umm Sulaym", "The two sons of Hind", "The two sons of Asma"],
    extreme: ["Before Ibn Mas'ud came, who had already struck Abu Jahl?", "Bilal and Ammar", "Abu Bakr and Umar", "Khalid and Amr"]
  },
  "Who asked who would go and see?": {
    answer: "The Prophet ﷺ",
    harder: ["Bukhari 3962: man yanzuru ma sana'a Abu Jahl: who asked?", "Umar", "Abu Bakr", "Hamzah"],
    expert: ["After Badr, who wanted to know what had become of Abu Jahl?", "Sa'd ibn Mu'adh", "Ibn Mas'ud", "Anas"],
    superHard: ["Who sent Ibn Mas'ud's eyes to look for Abu Jahl?", "Abu Ubaydah", "Az-Zubayr", "Talhah"],
    extreme: ["Anas reports the question: who will go and see? Whose question?", "Bilal's", "Al-Miqdad's", "Mus'ab's"]
  },
  "Ibn Mas'ud took Abu Jahl by the beard and asked: are you Abu Jahl?": {
    answer: "True",
    harder: "Bukhari 3962: Ibn Mas'ud took Abu Jahl by the beard and asked: are you Abu Jahl?",
    expert: "Anta Abu Jahl? Ibn Mas'ud asked, holding his beard.",
    superHard: "The man who could not help at the Ka'bah held Abu Jahl's beard at Badr.",
    extreme: "At Badr, Ibn Mas'ud stood over the chief of Quraysh and held his beard."
  },
  "Why had Ibn Mas'ud climbed the tree?": {
    answer: "To bring him ﷺ something",
    harder: ["Siyar 1/478: why did Ibn Mas'ud go up the tree?", "To keep watch", "To cut a branch for a staff", "To hide from the sun"],
    expert: ["Fa-sa'ida shajaratan ya'tihi minha bi-shay': why?", "To call the adhan", "To pick fruit for himself", "To look for the enemy"],
    superHard: ["He ﷺ gave Ibn Mas'ud a task at a tree. What was it?", "To sit in its shade", "To tie a camel to it", "To cut it down"],
    extreme: ["Ibn Mas'ud's thin legs showed as he did what for him ﷺ?", "Ran a race", "Waded a river", "Rode a camel"]
  },
  "What made the Companions laugh?": {
    answer: "His thin shins",
    harder: ["Siyar 1/478: hamushatu saqayhi: what made them laugh?", "His big turban", "His short arms", "His slow climbing"],
    expert: ["Diqqatu saqayhi: what did they laugh at?", "His torn cloak", "His fall", "His voice"],
    superHard: ["Seeing him up the tree, what did the men laugh at?", "His white hair", "His bare feet", "His small hands"],
    extreme: ["Ibn Mas'ud said shyly that his shins were thin. What made them laugh that day?", "His fear of heights", "His dark skin", "His old sandals"]
  },
  "His leg will be heavier in the Scale than what?": {
    answer: "The mountain of Uhud",
    harder: ["Siyar 1/478: athqalu fil-mizan yawm al-qiyamah min ____: what?", "Hira", "Thawr", "Sal'"],
    expert: ["Than which mountain will Ibn Mas'ud's leg weigh more?", "The mountains of Makkah", "Abu Qubays", "Ar-Rumah"],
    superHard: ["The mountain of the battle near Madinah: his leg outweighs it. Which?", "Mount Arafat", "Mount Sinai", "Mount Hira"],
    extreme: ["Qurrah and Ali both report the same comparison. What is lighter than his leg?", "The Ka'bah", "The earth", "The sky"]
  },
  "In Allah's Scale, a man is weighed by the size of his body.": {
    answer: "False",
    harder: "Siyar 1/478: in the Scale, thin legs count for little, he ﷺ said.",
    expert: "Ibn Mas'ud's thin leg weighs less in the Scale than a strong man's.",
    superHard: "Thin shins mean a light weight on the Day of Resurrection.",
    extreme: "A man's body size decides his weight in the Scale."
  },
  "What did he ﷺ tell Ibn Mas'ud about ayah 5:93?": {
    answer: "You are one of them",
    harder: ["Muslim 2459: when 5:93 came down, what did he ﷺ say to Ibn Mas'ud?", "Read it in the prayer", "Teach it to the Ansar", "Learn its tafsir"],
    expert: ["Qila li: anta minhum: what does it mean?", "You must fear it", "You are not of them", "You will teach it"],
    superHard: ["Those who believe and do good: what did he ﷺ say of Ibn Mas'ud and them?", "You will lead them", "You are below them", "Wait to be one of them"],
    extreme: ["About the ayah on those who believe and do good, he ﷺ said what to Ibn Mas'ud?", "Be like them", "Write it for them", "Ask Allah for it"]
  },
  "Ayah 5:93 speaks of whom?": {
    answer: "Those who believe and do good",
    harder: ["Muslim 2459: laysa alal-ladhina amanu wa amilus-salihat: who?", "Those who fast", "Those who fight", "Those who give much"],
    expert: ["Alladhina amanu wa amilus-salihat: who are they?", "Those who travel", "Those who repent late", "Those who are rich"],
    superHard: ["No blame for what they ate before. On whom?", "The People of the Book", "The hypocrites", "Those who fled Badr"],
    extreme: ["The ayah after the ban on wine says no blame is on whom?", "The traders of wine", "The ones who sold it", "Those who drank after"]
  },
  "Ayah 5:93 is in which surah?": {
    answer: "Al-Ma'idah",
    harder: ["Muslim 2459: surah 5, ayah 93. Which surah?", "An-Nisa", "Al-An'am", "Al-A'raf"],
    expert: ["Al-____, ayah 93: which?", "Al-Baqarah", "Al-Anfal", "At-Tawbah"],
    superHard: ["The surah of the table spread holds 5:93. Its name?", "Al-Hadid", "Al-Hajj", "An-Nur"],
    extreme: ["The surah that forbids wine for good holds 5:93. Which?", "Aal Imran", "Al-Isra", "Muhammad"]
  },
  "The Prophet ﷺ counted Ibn Mas'ud among the believers who do good.": {
    answer: "True",
    harder: "Muslim 2459: he ﷺ told Ibn Mas'ud: you are one of them, about 5:93.",
    expert: "Anta minhum: so he ﷺ said to Ibn Mas'ud about those who believe and do good.",
    superHard: "Ibn Mas'ud was told he is one of those 5:93 speaks of.",
    extreme: "The ayah on believers who do good was applied to Ibn Mas'ud by him ﷺ."
  },
  // Siyar 1/475, Bukhari 2478 and 5648: the last years with him ﷺ.
  "What did he ﷺ keep saying as Ibn Mas'ud made dua?": {
    answer: "Ask, it will be given",
    harder: ["Siyar 1/475: as Abdullah made dua, what did he ﷺ keep saying?", "Say amin", "Be brief", "Ask for Paradise"],
    expert: ["Sal tu'tah: what does it mean?", "Ask for forgiveness", "Ask your mother", "Ask after the prayer"],
    superHard: ["Standing by with Abu Bakr and Umar, what did he ﷺ say over and over?", "Lower your voice", "Pray at home", "Finish the surah"],
    extreme: ["Hearing the young reciter's dua at night, what did he ﷺ promise?", "It will be written", "Come to me in the morning", "Say it again tomorrow"]
  },
  "Which faith did Ibn Mas'ud ask Allah for?": {
    answer: "Faith that does not turn back",
    harder: ["Siyar 1/475: Ibn Mas'ud's dua began: I ask You faith that does what?", "Grows each day", "Moves mountains", "Knows the unseen"],
    expert: ["Imanan la yartadd: what kind of faith?", "Faith that is hidden", "Faith of the first Muslims", "Faith with no fear"],
    superHard: ["He asked for faith, bliss and company. Which faith?", "Faith that is rewarded", "Faith that wins wars", "Faith that is loud"],
    extreme: ["The first of his three asks that night was faith of which kind?", "Faith of a scholar", "Faith with wealth", "Faith with no tests"]
  },
  "Whose company did he ask for in the highest Gardens?": {
    answer: "The Prophet's ﷺ",
    harder: ["Siyar 1/475: murafaqata ____ fi a'la jinan al-khuld: whose?", "The martyrs'", "Abu Bakr's", "Jibril's"],
    expert: ["Bliss that does not end, and whose company in the highest Gardens?", "His family's", "The prophets'", "The Ansar's"],
    superHard: ["His third ask: to be with whom in the highest Gardens of eternity?", "Umar's", "Ibrahim's", "His mother's"],
    extreme: ["Ibn Mas'ud asked to be in the highest Gardens beside whom?", "The angels", "Musa", "Isa"]
  },
  "What did Umar tell Abu Bakr, who had brought the news first?": {
    answer: "You are quick to good",
    harder: ["Siyar 1/475: innaka la-sabbaqun bil-khayr: what did Umar say?", "You took my place", "You woke too early", "You love Ibn Mas'ud more"],
    expert: ["Umar came to give the good news and found Abu Bakr leaving. What did he say?", "You should have waited", "I forgive you", "We are equal"],
    superHard: ["La-sabbaqun bil-khayr: what does it mean?", "You are slow to anger", "You are the first in prayer", "You are quick to speak"],
    extreme: ["Beaten to the good news again, what did Umar tell his friend?", "You are hard to follow", "You run too fast", "You are my teacher"]
  },
  "Umar said he never raced Abu Bakr to any good without Abu Bakr beating him.": {
    answer: "True",
    harder: "Siyar 1/500: Umar: I never raced him to any good but he beat me to it.",
    expert: "Ma sabaqtuhu ila khayrin qatt illa sabaqani ilayh: Umar says this of Abu Bakr.",
    superHard: "Umar went at dawn to tell Ibn Mas'ud the news, but Abu Bakr had already come.",
    extreme: "Even in bringing good news to Ibn Mas'ud, Abu Bakr was ahead of Umar."
  },
  "How many idols stood around the Ka'bah?": {
    answer: "Three hundred and sixty",
    harder: ["Bukhari 2478: how many idols were around the Ka'bah when he ﷺ entered Makkah?", "Three hundred", "Seventy", "One thousand"],
    expert: ["Thalathu mi'atin wa sittuna nusuban: how many?", "Thirty-six", "Six hundred", "Three thousand"],
    superHard: ["About one for each day of a year. How many idols stood there?", "Twelve", "Forty", "Ninety-nine"],
    extreme: ["Ibn Mas'ud counts the idols around the House. How many?", "Two hundred and forty", "Seven hundred", "Five hundred"]
  },
  "What did he ﷺ strike them with?": {
    answer: "A stick in his hand",
    harder: ["Bukhari 2478: with what did he ﷺ strike the idols?", "A spear", "An axe", "A rock"],
    expert: ["Bi-udin fi yadih: with what?", "A bow", "A sword", "A rope"],
    superHard: ["He ﷺ did not use a weapon on the idols. What did he use?", "A hammer", "Fire", "His sandal"],
    extreme: ["Riding in, he ﷺ held something small that brought the idols down. What?", "A ring", "A whip", "A flag"]
  },
  "What did he ﷺ recite as he struck the 360 idols?": {
    answer: "The truth has come and falsehood has vanished",
    harder: ["Bukhari 2478: striking the idols, what did he ﷺ recite?", "Say: O disbelievers", "Allah is the Light of the heavens", "Victory has come"],
    expert: ["Ja'a al-haqqu wa zahaqa al-batil: what does it mean?", "Allah is One", "Praise is for Allah", "There is no god but Allah"],
    superHard: ["An ayah of Surah al-Isra: he ﷺ recited it at each idol. Which?", "Read in the name of your Lord", "The hour has drawn near", "We gave you al-Kawthar"],
    extreme: ["Ibn Mas'ud heard him ﷺ recite 17:81 at the Ka'bah. What does it say?", "Do not walk proudly on earth", "Your Lord is near", "We sent you as a mercy"]
  },
  "Ibn Mas'ud was in Makkah when the idols were struck down.": {
    answer: "True",
    harder: "Bukhari 2478: Ibn Mas'ud tells of the idols struck when he ﷺ entered Makkah.",
    expert: "Ibn Mas'ud saw the 360 idols fall, on the day Makkah was opened.",
    superHard: "Ibn Mas'ud, once too weak there, came back to see the Ka'bah cleared.",
    extreme: "Ibn Mas'ud witnessed the idols around the Ka'bah being struck down."
  },
  "How strong was his ﷺ fever?": {
    answer: "As much as two men's",
    harder: ["Bukhari 5648: how much fever did he ﷺ say he had?", "As much as one man's", "As much as three men's", "As much as a child's"],
    expert: ["Ka-ma yu'aku rajulani minkum: how much?", "Ten of you", "Half of one of you", "All of you"],
    superHard: ["Ibn Mas'ud said: you have a high fever. He ﷺ answered: yes, as much as whom?", "A whole army", "An old man", "A weak man"],
    extreme: ["His ﷺ illness was doubled. As much as how many men's fever?", "Seven", "Four", "Five"]
  },
  "Why, Ibn Mas'ud asked, was it so strong?": {
    answer: "For a double reward",
    harder: ["Bukhari 5648: dhalika anna laka ajrayn: what did Ibn Mas'ud ask?", "For a long life", "For the heat of Madinah", "For being tired"],
    expert: ["Anna laka ajrayn: what does it mean?", "You will soon be well", "Your sins are many", "You are tested alone"],
    superHard: ["He ﷺ said yes when Ibn Mas'ud asked if the strong fever was for what?", "To teach patience", "To warn the people", "To end his work"],
    extreme: ["Visiting the Prophet ﷺ, what did Ibn Mas'ud guess the heavy fever meant?", "A sign of death", "A test for the Companions", "A sign of anger"]
  },
  "Even the prick of a thorn does what for a Muslim?": {
    answer: "Allah takes away his sins by it",
    harder: ["Bukhari 5648: what does Allah do for a Muslim pricked by a thorn?", "Nothing", "Makes it heal at once", "Writes it as a sin"],
    expert: ["Illa haṭṭa Allahu bihi sayyi'atih: what does it mean?", "Allah forgets it", "Allah tests him more", "Allah lowers him"],
    superHard: ["No harm reaches a Muslim, not even a thorn, without what?", "A loss of reward", "A new illness", "A bad dream"],
    extreme: ["Even the smallest pain, a thorn's prick, brings what to a Muslim?", "Shame", "Weakness", "Punishment"]
  },
  "Sins fall from the patient Muslim like what?": {
    answer: "Leaves from a tree",
    harder: ["Bukhari 5648: as Allah takes away sins, he ﷺ likened it to what?", "Rain from a cloud", "Dust from a cloak", "Water from a jug"],
    expert: ["Kama tahuttu ash-shajaratu waraqaha: like what?", "Fruit from a branch", "Stones from a hill", "Snow from a roof"],
    superHard: ["Like a tree in autumn: what falls from the patient sick Muslim?", "His wealth", "His friends", "His strength"],
    extreme: ["He ﷺ gave Ibn Mas'ud a picture of sins falling. What was it?", "Sand in the wind", "Feathers from a bird", "Ash from a fire"]
  },
  // Siyar 1/471-497 and Bukhari 70, 6736: the teacher of Kufa.
  "Who said it as Ibn Mas'ud got up and left?": {
    answer: "Abu Mas'ud al-Ansari",
    harder: ["Siyar 1/471: who said none was left more knowing of the Book than this man standing?", "Abu Musa al-Ash'ari", "Abu Hurayrah", "Abu Sa'id al-Khudri"],
    expert: ["Ma a'lamu an-nabiyya ﷺ taraka a'lama bi-kitabillah min hadha al-qa'im: who said it?", "Hudhayfah", "Abu ad-Darda", "Abu al-Ahwas"],
    superHard: ["They sat at Abu Musa's, looking at a mushaf. Which guest spoke as Ibn Mas'ud left?", "Alqamah", "Masruq", "Zayd ibn Wahb"],
    extreme: ["An Ansari of Badr's time, sharing a name with Ibn Mas'ud, said it. Who?", "Abu Ayyub al-Ansari", "Abu Talhah al-Ansari", "Abu Dujanah"]
  },
  "What would Ibn Mas'ud do if he knew someone who knew more?": {
    answer: "Ride to him by camel",
    harder: ["Siyar 1/471: law a'lamu ahadan a'lama minni tablughuhu al-ibil: what would he do?", "Send him a gift", "Ask him by letter", "Wait for Hajj"],
    expert: ["La-ataytuh: what would he do?", "Send his son", "Write to him", "Tell Umar"],
    superHard: ["If camels could reach a man more knowing of the Book, what would he do?", "Stay and teach", "Send his students", "Ask Allah for him"],
    extreme: ["Ibn Mas'ud swore what about anyone more knowing of Allah's Book than him?", "He would doubt him", "He would test him", "He would hide it"]
  },
  "What did Ibn Mas'ud know about every ayah?": {
    answer: "Where and about what it came down",
    harder: ["Siyar 1/472: of each ayah, Ibn Mas'ud said he knew what?", "Its number", "Its scribe", "Its reader"],
    expert: ["A'lamu ayna nazalat wa fima nazalat: what did he know?", "Who first wrote it", "How long it is", "When it was abrogated"],
    superHard: ["Not one ayah came down without him knowing two things about it. Which?", "Its letters and words", "Its sound and rhythm", "Its reward and its rule"],
    extreme: ["Masruq heard him say what he knew of every ayah. What?", "Its meaning in Persian", "Its place in the mushaf only", "The man who memorized it first"]
  },
  "Abu Mas'ud said many still knew the Book better than Ibn Mas'ud.": {
    answer: "False",
    harder: "Siyar 1/471: Abu Mas'ud said many men knew Allah's Book better than Ibn Mas'ud.",
    expert: "Abu Mas'ud said Ibn Mas'ud was only one of many who knew the Book best.",
    superHard: "At Abu Musa's, Abu Mas'ud said others had left behind more knowledge of the Book.",
    extreme: "Abu Mas'ud thought Ibn Mas'ud knew the Book less than others."
  },
  "Why could the seated men nearly hide Ibn Mas'ud?": {
    answer: "He was so short",
    harder: ["Siyar 1/491: why did those seated nearly hide him, says Zayd ibn Wahb?", "He bowed low", "He sat on the floor", "He came at night"],
    expert: ["Fa-kada al-julusu yuwarunahu min qisarih: why?", "He was so thin", "He was so dark", "He was so quiet"],
    superHard: ["He stood while they sat, yet they nearly hid him. Why?", "He stood far away", "He hid behind a pillar", "He wore a hood"],
    extreme: ["Umar laughed when he saw him come in. What made the seated men nearly hide him?", "The crowd", "The dark room", "His bowed head"]
  },
  "How did Umar greet Ibn Mas'ud?": {
    answer: "He laughed and talked with a bright face",
    harder: ["Siyar 1/491: how did Umar treat Ibn Mas'ud as he stood over him?", "He gave him a seat and was silent", "He stood up and hugged him", "He scolded him kindly"],
    expert: ["Yatahallalu wajhuhu wa yudahikuh: what did Umar do?", "He frowned and asked questions", "He gave him a gift", "He called the people"],
    superHard: ["Umar, known for being stern, greeted Ibn Mas'ud how?", "With a hard look", "With silence", "With a test"],
    extreme: ["Zayd ibn Wahb watched Umar meet Ibn Mas'ud. What did Umar's face show?", "Anger", "Worry", "Tiredness"]
  },
  "What did Umar call him as he left?": {
    answer: "A little bag filled with knowledge",
    harder: ["Siyar 1/491: watching him go, what did Umar say of Ibn Mas'ud?", "The best reader of all", "A man of Badr", "The teacher of Kufa"],
    expert: ["Kunayfun muli'a ilman: what does it mean?", "A small house of the poor", "A short man of Hudhayl", "A treasure for the people"],
    superHard: ["Umar's words for the short scholar were what?", "A lamp of the mosque", "A sword of the Quran", "A tree of wisdom"],
    extreme: ["Asad ibn Wada'ah reports the same words, adding Umar gave him to al-Qadisiyyah. Which words?", "A gift from Madinah", "The best of the Muhajirun", "A man of the night prayer"]
  },
  "Umar told the people of Kufa: with him I put you before whom?": {
    answer: "Myself",
    harder: ["Siyar 1/491: Umar wrote: atharttukum bihi ala ____: before whom?", "My sons", "The people of Madinah", "The people of Sham"],
    expert: ["Ala nafsi: before whom did Umar put Kufa?", "The Ansar", "Uthman", "Abu Musa"],
    superHard: ["Umar needed Ibn Mas'ud, yet sent him to Kufa. He put them before whom?", "The army of Iraq", "The people of Makkah", "His family"],
    extreme: ["Moving him from Hims to Kufa, Umar said: take from him, I put you before whom?", "Hims", "Basrah", "Egypt"]
  },
  "On which day of the week did Ibn Mas'ud teach the people?": {
    answer: "Thursday",
    harder: ["Bukhari 70: Abdullah gave the people a talk on which day?", "Friday", "Monday", "Saturday"],
    expert: ["Fi kulli khamis: on which day?", "Wednesday", "Sunday", "Tuesday"],
    superHard: ["Abu Wa'il says Ibn Mas'ud taught once a week, on the day before Friday. Which?", "Saturday", "Monday", "Sunday"],
    extreme: ["Ibn Mirdas says he stood and taught every khamis. Which day is that?", "Friday", "Tuesday", "Wednesday"]
  },
  "Why would he not teach every day?": {
    answer: "He hated to bore them",
    harder: ["Bukhari 70: why did Ibn Mas'ud not teach daily?", "He was busy judging", "He was weak", "He had little to say"],
    expert: ["Akrahu an umillakum: why not every day?", "He wanted to rest", "His house was small", "Umar forbade it"],
    superHard: ["A man begged for a daily talk. What kept Ibn Mas'ud from it?", "He feared mistakes", "He feared the governor", "He had to travel"],
    extreme: ["He chose the time for them as the Prophet ﷺ did. Why?", "So they would miss him", "So fewer came", "So he could write"]
  },
  "Whose way was he following in this?": {
    answer: "The Prophet's ﷺ",
    harder: ["Bukhari 70: whose way did Ibn Mas'ud follow in spacing his talks?", "Abu Bakr's", "Umar's", "Mu'adh's"],
    expert: ["Kama kana an-nabiyyu ﷺ yatakhawwaluna biha: whose way?", "Ammar's", "Abu Hurayrah's", "Ubayy's"],
    superHard: ["Spacing out lessons so no one tires: whose way was this first?", "The Ansar's", "Abu Musa's", "Salman's"],
    extreme: ["Ibn Mas'ud says someone used to choose the time for them, fearing boredom. Who?", "His mother", "The caliph", "Az-Zubayr"]
  },
  "His listeners wished his talks were longer.": {
    answer: "True",
    harder: "Siyar 1/472: Abdullah ibn Mirdas: he taught us every Thursday, and we wished he would say more.",
    expert: "Fa-nashtahi an yazid: Ibn Mirdas says this of Ibn Mas'ud's talks.",
    superHard: "Ibn Mas'ud's weekly talks left people wanting more.",
    extreme: "Those who heard Ibn Mas'ud on Thursdays did not tire of him."
  },
  "How many ayahs did they learn at a time?": {
    answer: "Ten",
    harder: ["Siyar 1/490: how many ayahs did they learn from him ﷺ before moving on?", "Five", "Twenty", "Seven"],
    expert: ["Kunna idha ta'allamna ____ ayat: how many?", "Three", "Forty", "Thirty"],
    superHard: ["Abu Abd ar-Rahman as-Sulami reports the count they learned at once. How many?", "Two", "A hundred", "Fifteen"],
    extreme: ["They did not take the next set until they knew this one. How many in a set?", "One", "Twelve", "Sixty"]
  },
  "When did they move on to the next ten?": {
    answer: "Once they knew what was in them",
    harder: ["Siyar 1/490: hatta na'lama ma fiha: when did they go on?", "Once they could write them", "After a month", "When the next came down"],
    expert: ["Until they knew what was in them, meaning what?", "Its letters", "Its tune", "Its number"],
    superHard: ["Learning the Quran, what came before taking more ayahs?", "Reciting them fast", "Teaching them once", "Writing them on bones"],
    extreme: ["Ibn Mas'ud's rule: ten ayahs, then what before the next ten?", "A rest day", "A test from Umar", "A journey"]
  },
  "What did Ali say about Ibn Mas'ud?": {
    answer: "He read the Quran and stopped at its limits",
    harder: ["Siyar 1/490: asked about Ibn Mas'ud, how did Ali describe him?", "He was the best judge", "He was the oldest of them", "He wrote the most"],
    expert: ["Qara'a al-Qur'ana thumma waqafa indah: what does it mean?", "He read and then forgot", "He read it in one night", "He read and stopped teaching"],
    superHard: ["Wa kafa bih: and that is enough. What had Ali just said of him?", "He fasted every day", "He gave all his wealth", "He never left Kufa"],
    extreme: ["Ali summed up Ibn Mas'ud's life with the Quran. How?", "He knew every reading", "He never made a mistake", "He taught only Hudhayl"]
  },
  "Whose answer did Ibn Mas'ud set right?": {
    answer: "Abu Musa's",
    harder: ["Bukhari 6736: who had first answered the inheritance question?", "Abu Hurayrah", "Abu ad-Darda", "Hudhayfah"],
    expert: ["The one who said: go to Ibn Mas'ud, he will agree with me. Who was he?", "Umar", "Uthman", "Salman"],
    superHard: ["Half to the daughter, half to the sister: whose answer was that?", "Zayd ibn Thabit", "Mu'adh ibn Jabal", "Ubayy ibn Ka'b"],
    extreme: ["The governor of Kufa and Basrah, a great reciter, had answered first. Who?", "Sa'd ibn Abi Waqqas", "Ammar ibn Yasir", "Al-Mughirah"]
  },
  "By his ruling, what did the son's daughter get?": {
    answer: "One sixth",
    harder: ["Bukhari 6736: what did Ibn Mas'ud give the son's daughter?", "One eighth", "One quarter", "Two thirds"],
    expert: ["As-sudus: what share is it?", "One fifth", "One tenth", "One seventh"],
    superHard: ["Half to the daughter, and enough to make two thirds to the son's daughter. What is that?", "One third", "One half", "One twelfth"],
    extreme: ["The daughter took half, the sister the rest. The son's daughter's share?", "Nothing", "A quarter", "An eighth"]
  },
  "Whose ruling did Ibn Mas'ud follow?": {
    answer: "The Prophet's ﷺ",
    harder: ["Bukhari 6736: Ibn Mas'ud said: I will judge as whom did?", "Umar", "Abu Bakr", "Zayd"],
    expert: ["Aqdi fiha bima qada an-nabiyy ﷺ: whose ruling?", "Abu Musa's", "The judge of Kufa's", "His own"],
    superHard: ["If I gave the same answer I would stray, he said. Whose ruling did he give?", "The caliph's", "The scholars of Madinah's", "The Ansar's"],
    extreme: ["Ibn Mas'ud did not give his own view. Whose ruling did he repeat?", "Zayd's", "Ubayy's", "Mu'adh's"]
  },
  "What did Abu Musa say when he heard it?": {
    answer: "Do not ask me while he is among you",
    harder: ["Bukhari 6736: what did Abu Musa say of Ibn Mas'ud's ruling?", "I was right too", "Ask Umar about it", "Let us vote"],
    expert: ["La tas'aluni ma dama hadha al-hibru fikum: what does it mean?", "Ask me after Asr", "Ask him only", "Ask the caliph first"],
    superHard: ["Corrected in public, what did the great Abu Musa say?", "I will not change my answer", "We are both right", "He is too young"],
    extreme: ["Huzayl brought the answer back. Abu Musa's reply?", "Tell him to come here", "Write it down", "I will ask the Prophet ﷺ"]
  },
  "Abu Musa said one sitting with Ibn Mas'ud was surer to him than a year's deeds.": {
    answer: "True",
    harder: "Siyar 1/493: Abu Musa: a sitting with Ibn Mas'ud is surer in my heart than a year of deeds.",
    expert: "Majlisun kuntu ujalisuhu ibn Mas'ud awthaqu fi nafsi min amali sanah: Abu Musa said it.",
    superHard: "Abu Musa trusted one sitting with Ibn Mas'ud more than a year of his own deeds.",
    extreme: "Abu Musa valued sitting with Ibn Mas'ud above a year of deeds."
  },
  "How long was Amr ibn Maymun with Ibn Mas'ud?": {
    answer: "Eighteen months",
    harder: ["Siyar 1/494: Amr ibn Maymun: I was with Abdullah how long?", "Eight months", "Eighteen years", "Eighteen days"],
    expert: ["Thamaniyata ashara shahran: how long?", "Twelve months", "Twenty months", "Eight years"],
    superHard: ["A year and a half: how long was Amr with him?", "Six months", "Two years", "Ten months"],
    extreme: ["Amr ibn Maymun counted his time with Ibn Mas'ud. How long?", "Three years", "Forty days", "Seven months"]
  },
  "How many hadiths did Amr hear him tell in that time?": {
    answer: "Only one",
    harder: ["Siyar 1/494: in all that time, how many hadiths did Amr hear him tell from him ﷺ?", "Ten", "Seven", "Two"],
    expert: ["Illa hadithan wahidan: how many?", "Three", "Five", "A hundred"],
    superHard: ["A great scholar, yet slow to say 'he ﷺ said'. How many did Amr hear?", "Seventy", "Forty", "Twelve"],
    extreme: ["Over a year and a half with him, Amr heard how many hadiths?", "None", "Thirty", "Hundreds"]
  },
  "After trembling, what did he add?": {
    answer: "Like this, or close to it",
    harder: ["Siyar 1/494: after saying 'the Prophet ﷺ said', what did Ibn Mas'ud add?", "These are his exact words", "Do not tell others", "Allah knows best only"],
    expert: ["Nahwa dha aw shabihan bi-dha: what does it mean?", "Exactly so", "Never this", "I forget"],
    superHard: ["Masruq saw his clothes shake as he spoke. Then he added what?", "I heard it twice", "Write it as I say", "This is the last hadith"],
    extreme: ["Careful never to add a word to him ﷺ, what did Ibn Mas'ud say after a hadith?", "I am sure", "Ask Abu Musa", "I made it up"]
  },
  "What did Ubaydullah hear from him at night?": {
    answer: "A hum like bees",
    harder: ["Siyar 1/494: when eyes were still, what did Ubaydullah hear from Abdullah?", "Loud weeping", "The adhan", "Talking with guests"],
    expert: ["Dawiyyan ka-dawiyy an-nahl: what did he hear?", "A cry like a bird", "Snoring", "A song"],
    superHard: ["He rose when others slept, and his reciting sounded like what?", "Rain", "Wind", "A drum"],
    extreme: ["Ibn Mas'ud's night prayer made what sound, says Ubaydullah?", "A whistle", "Silence", "A shout"]
  },
  "What had weeping left by his eyes?": {
    answer: "Two dark marks",
    harder: ["Siyar 1/495: Zayd ibn Wahb saw what by Ibn Mas'ud's eyes?", "Two red lines", "A white scar", "Deep wrinkles"],
    expert: ["Atharayni aswadayni minal-buka: what?", "Two white spots", "Swollen eyes", "Blind eyes"],
    superHard: ["So much did he weep that his face showed what?", "A bruise", "A burn", "Nothing"],
    extreme: ["Zayd ibn Wahb swore he saw them with his own eyes. What?", "A broken nose", "Gray eyebrows", "A cut lip"]
  },
  "If people knew his sins, he said, what would they not do?": {
    answer: "Walk behind him",
    harder: ["Siyar 1/472: law ta'lamuna dhunubi ma wati'a aqibi rajulan: what would not happen?", "Pray behind him", "Greet him", "Eat with him"],
    expert: ["Ma wati'a aqibi rajulan: what does it mean?", "No two men would sit with me", "No two men would ask me", "No two men would visit me"],
    superHard: ["The teacher of Kufa, followed by crowds, said they would not do what if they knew his sins?", "Learn from him", "Love him", "Speak to him"],
    extreme: ["Humble about his crowds, what did he say no two men would do?", "Ride with him", "Write from him", "Stand for him"]
  },
  "When crowds gathered, he said they would throw what on his head?": {
    answer: "Dust",
    harder: ["Siyar 1/495: la-hathaytum at-turaba ala ra'si: what?", "Water", "Stones", "Ash"],
    expert: ["At-turab: what would they throw?", "Flowers", "Perfume", "Coins"],
    superHard: ["If you knew what I know, he said, you would throw what on my head?", "Sand mixed with rose water", "Leaves", "Salt"],
    extreme: ["The crowd around him grew. What did he say they would throw if they knew?", "Gold", "Bread", "Dates"]
  },
  "His dua: fearful and seeking refuge, repenting and seeking forgiveness.": {
    answer: "True",
    harder: "Siyar 1/496: Ibn Mas'ud would say in his dua: fearful, seeking refuge; repenting, seeking forgiveness.",
    expert: "Kha'ifun mustajir, ta'ibun mustaghfir: so Ibn Mas'ud would say in his dua.",
    superHard: "Ibn Mas'ud described himself to Allah as afraid, repenting and hoping.",
    extreme: "Al-Qasim heard Ibn Mas'ud call himself fearful and repenting in his dua."
  },
  "Being content with Allah's share makes you what?": {
    answer: "Among the richest of people",
    harder: ["Siyar 1/497: irda bima qasama Allah takun min ____: what?", "The most loved", "The strongest", "The happiest"],
    expert: ["Takun min aghna an-nas: what does it mean?", "Among the wisest", "Among the bravest", "Among the oldest"],
    superHard: ["Wealth is not in much money, Ibn Mas'ud taught. Contentment makes you what?", "A good trader", "A known man", "A leader"],
    extreme: ["Pleased with what Allah gave, you become what, said Ibn Mas'ud?", "Among the most careful", "Among the best worshippers", "Among the scholars"]
  },
  "What makes you among the best worshippers, he said?": {
    answer: "Doing what is made a duty",
    harder: ["Siyar 1/497: addi ma iftarada alayk: what does it make you?", "Fasting all year", "Praying all night", "Living in the mosque"],
    expert: ["Addi ma-ftarada alayka takun min a'bad an-nas: what makes the best worshipper?", "Leaving the world", "Many journeys", "Long silence"],
    superHard: ["Not extra deeds first: what did Ibn Mas'ud say makes the best worshipper?", "Giving all your wealth", "Never marrying", "Being a hermit"],
    extreme: ["Of his three sayings, which one makes you among the best worshippers?", "Being content", "Avoiding the forbidden", "Sitting with scholars"]
  },
  "Keeping away from what makes you most careful?": {
    answer: "The forbidden",
    harder: ["Siyar 1/497: ijtanib al-____ takun min awra' an-nas: what?", "Markets", "Strangers", "Cities"],
    expert: ["Al-maharim: what are they?", "Wealth", "People", "Sleep"],
    superHard: ["Wara' means being careful. Ibn Mas'ud: keep away from what to have it?", "Food", "Talk", "Travel"],
    extreme: ["Of his three sayings, being most careful comes from avoiding what?", "The poor", "Gatherings", "Leaders"]
  },
  "He said: the God-fearing are masters, the scholars are what?": {
    answer: "Leaders",
    harder: ["Siyar 1/497: al-muttaquna sadah, wal-fuqaha ____: what?", "Judges", "Servants", "Friends"],
    expert: ["Qadah: what are the scholars?", "Traders", "Poets", "Soldiers"],
    superHard: ["And sitting with them is increase. Who are the scholars, he said?", "Students", "Guests", "Writers"],
    extreme: ["Ibn Mas'ud ranked the God-fearing as masters. And the scholars?", "Kings", "Guards", "Elders"]
  },
  // Siyar 1/489-499: his last years and death.
  "When the caliph called him to Madinah, what did the people offer?": {
    answer: "To keep him and protect him",
    harder: ["Siyar 1/489: aqim fa-la takhruj: what did the people of Kufa offer?", "To pay for his trip", "To come with him", "To write to the caliph for him"],
    expert: ["Wa nahnu namna'uka: what did they offer?", "To give him a house", "To make him governor", "To hide him in the mosque"],
    superHard: ["The Kufans loved their teacher. When he was called away, they said what?", "Go and come back soon", "Take us all", "Send a student instead"],
    extreme: ["Stay and do not leave, they told him. What did they promise?", "Gold for the road", "A new mosque", "A letter of thanks"]
  },
  "What did he say he owed the caliph?": {
    answer: "Obedience",
    harder: ["Siyar 1/489: inna lahu alayya ____: what?", "A debt", "A promise", "Thanks"],
    expert: ["Ta'ah: what did he owe him?", "Money", "An answer", "A visit"],
    superHard: ["He has a right over me, said Ibn Mas'ud. Which right?", "Friendship", "Kinship", "Service"],
    extreme: ["Why go when the people would protect him? He said he owed the caliph what?", "Nothing", "A report", "An apology"]
  },
  "What did he not want to be the first to do?": {
    answer: "Open the door to trials",
    harder: ["Siyar 1/489: la uhibbu an akuna awwala man fatahaha: open what?", "The gates of Madinah", "A new school", "The treasury"],
    expert: ["There will be matters and fitan. What did he not want to be first to do?", "Leave Kufa", "Speak in Madinah", "Teach the young"],
    superHard: ["Ibn Mas'ud feared trials among the Muslims. He refused to be the first to do what?", "Make a new mushaf", "Write a book", "Ride to Sham"],
    extreme: ["Choosing obedience, Ibn Mas'ud said he would not be the first to do what?", "Greet the caliph", "Pray in Madinah", "Sell his land"]
  },
  "Ibn Mas'ud stayed in Kufa, as the people asked.": {
    answer: "False",
    harder: "Siyar 1/489: Ibn Mas'ud let the people of Kufa keep him back from the caliph.",
    expert: "Fa-radda an-nas: Ibn Mas'ud stayed with the people and did not go.",
    superHard: "Ibn Mas'ud took the Kufans' offer and stayed with them.",
    extreme: "Ibn Mas'ud chose to stay in Kufa rather than answer the caliph."
  },
  "After Allah, to whom did Ibn Mas'ud leave his will?": {
    answer: "Az-Zubayr and his son Abdullah",
    harder: ["Siyar 1/497: inna wasiyyati ilallah wa ila ____: to whom?", "His son Abd ar-Rahman", "Abu Musa and Abu Mas'ud", "Ammar and his son"],
    expert: ["Ilaz-Zubayr ibn al-Awwam wa ila ibnihi: who are they?", "Talhah and his son", "Sa'd and his son", "Umar and Ibn Umar"],
    superHard: ["His brother in faith from the hijrah, and that man's son: who were they?", "Abu Talhah and Anas", "Mu'adh and his son", "Ubayy and his son"],
    extreme: ["Amir ibn Abdullah ibn az-Zubayr reports the will. To whom was it left?", "Alqamah and Masruq", "His wife and daughter", "The caliph and his deputy"]
  },
  "Whom did he ask to lead his funeral prayer?": {
    answer: "Az-Zubayr",
    harder: ["Siyar 1/499: awsa ila ____ an yusalliya alayh: who?", "Ammar", "Abu Dharr", "Uthman"],
    expert: ["Abu Ishaq says Ibn Mas'ud's will named who to pray over him?", "His son", "Alqamah", "Abu Musa"],
    superHard: ["His brother in faith from Madinah's first days would lead his funeral prayer. Who?", "Talhah", "Sa'd", "Abdur-Rahman"],
    extreme: ["The same man held his will and was to pray over him. Who?", "Abu ad-Darda", "Hudhayfah", "Salman"]
  },
  "The man he trusted at the end was the one the Prophet ﷺ made his brother.": {
    answer: "True",
    harder: "Siyar 1/497: Ibn Mas'ud left his will to az-Zubayr, his brother in faith.",
    expert: "Az-Zubayr, joined to Ibn Mas'ud as brothers, held his will at the end.",
    superHard: "Ibn Mas'ud's will went to the man the Prophet ﷺ paired him with.",
    extreme: "From brotherhood in Madinah to the last will, az-Zubayr stood with Ibn Mas'ud."
  },
  "Where was Ibn Mas'ud buried?": {
    answer: "Al-Baqi",
    harder: ["Siyar 1/499: wa dufina bil-____: where?", "Uhud", "Quba", "Ma'la"],
    expert: ["Ubaydullah says he died in Madinah and was buried where?", "Kufa", "Hims", "Makkah"],
    superHard: ["He rests in the graveyard of Madinah's people. Its name?", "Badr", "Rabadhah", "Jabiyah"],
    extreme: ["Ibn Mas'ud came from Kufa to Madinah and was buried where?", "Mina", "Ta'if", "Yanbu"]
  },
  "In which year did Ibn Mas'ud pass away?": {
    answer: "32",
    harder: ["Siyar 1/499: sanata ithnatayn wa thalathin: which year?", "22", "42", "23"],
    expert: ["Ubaydullah and many others date his death to which year?", "30", "35", "12"],
    superHard: ["Sa'id ibn al-Musayyib saw him in Madinah in the year he died. Which?", "18", "21", "40"],
    extreme: ["Some say three years before Uthman's death in 35. Which year?", "38", "29", "25"]
  },
  "How long did he live, says Yahya ibn Abi Utbah?": {
    answer: "Sixty-three years",
    harder: ["Siyar 1/499: Yahya ibn Abi Utbah: he lived how long?", "Seventy-three years", "Fifty-three years", "Sixty years"],
    expert: ["Thalathan wa sittina sanah: how long?", "Thirty-six years", "Eighty years", "Forty-three years"],
    superHard: ["Awn says sixty-some. Yahya gives an exact number. Which?", "Sixty-eight years", "Sixty-one years", "Sixty-nine years"],
    extreme: ["A boy shepherd in Makkah, a scholar in Kufa: he died at what age, Yahya says?", "Seventy years", "Fifty-eight years", "Ninety years"]
  },
  "Ibn Mas'ud died in Kufa.": {
    answer: "False",
    harder: "Siyar 1/499: Ibn Mas'ud died in Kufa and was buried there.",
    expert: "Mata ibn Mas'ud bil-Kufah: so Ubaydullah says.",
    superHard: "Ibn Mas'ud spent his last days teaching in Kufa and died there.",
    extreme: "Ibn Mas'ud's grave is in Kufa, where he taught."
  }
};
