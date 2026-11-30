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
  }
};
