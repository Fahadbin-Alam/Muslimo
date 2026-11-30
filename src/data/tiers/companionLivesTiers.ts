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
  }
};
