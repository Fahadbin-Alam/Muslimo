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
  },
  // Mu'adh ibn Jabal. His life in order: Siyar A'lam an-Nubala 1/443-461 and the hadith books.
  // Siyar 1/444-445: his youth and looks.
  "Mu'adh was of which tribe of the Ansar?": {
    answer: "The Khazraj",
    harder: ["Siyar 1/444: adh-Dhahabi calls Mu'adh al-Ansari al-____. Which tribe?", "The Aws", "Hudhayl", "Ghifar"],
    expert: ["Of Banu Jusham, Mu'adh belonged to which of the two tribes of Madinah?", "Banu Nadir", "Banu Qaynuqa", "Thaqif"],
    superHard: ["Sa'd ibn Mu'adh was of the Aws. Mu'adh ibn Jabal was of which tribe?", "Banu Hashim", "Juhaynah", "Aslam"],
    extreme: ["Abu Ayyub and Ubayy shared his tribe of the Ansar. Which?", "Banu Qurayzah", "Kinanah", "Tamim"]
  },
  "What was Mu'adh's kunya?": {
    answer: "Abu Abd ar-Rahman",
    harder: ["Siyar 1/444: adh-Dhahabi gives Mu'adh which kunya?", "Abu Abdullah", "Abu Hafs", "Abu Muhammad"],
    expert: ["Most say Abu ____; al-Hakim alone said Abu Abdullah. What do most say?", "Abu Sulayman", "Abu Ishaq", "Abu Ali"],
    superHard: ["Ibn Mas'ud shared this kunya with Mu'adh. Which?", "Abu Ubaydah", "Abu Bakr", "Abu Hurayrah"],
    extreme: ["The same kunya was called out by those asking Mu'adh about jihad. Which?", "Abu Zayd", "Abu Talhah", "Abu Ayyub"]
  },
  "How old was Mu'adh when he became Muslim, says Ata?": {
    answer: "Eighteen",
    harder: ["Siyar 1/445: aslama Mu'adh wa lahu ____ sanah. How many?", "Twelve", "Twenty-five", "Thirty-three"],
    expert: ["Ata gives his age at Islam. Which?", "Fifteen", "Twenty-one", "Twenty-eight"],
    superHard: ["A young man, not a boy nor an elder, when he believed. What age, says Ata?", "Ten", "Forty", "Sixty"],
    extreme: ["He was beardless at al-Aqabah. How old was he at Islam, by Ata's count?", "Thirteen", "Twenty-two", "Thirty"]
  },
  "At al-Aqabah, Mu'adh was a young man with no beard yet.": {
    answer: "True",
    harder: "Siyar 1/444: shahida al-Aqabah shabban amrad, says adh-Dhahabi of Mu'adh.",
    expert: "Mu'adh was still a beardless youth when he pledged at al-Aqabah.",
    superHard: "Mu'adh made the pledge at al-Aqabah while young, before his beard had grown.",
    extreme: "Among the seventy at al-Aqabah was Mu'adh, then a young man with no beard."
  },
  "With how many did Mu'adh pledge at al-Aqabah, says Ibn Sa'd?": {
    answer: "The seventy",
    harder: ["Siyar 1/444: Ibn Sa'd says all reports put Mu'adh at al-Aqabah with whom?", "The twelve", "The three hundred", "The ten"],
    expert: ["Ma'a as-sab'in: with how many did he pledge?", "The forty", "The hundred", "The seven"],
    superHard: ["Not the first, smaller pledge, but the second. Mu'adh was among how many?", "The twenty", "The sixty", "The thousand"],
    extreme: ["Ibn Ishaq lists him of Banu Jusham among which group at al-Aqabah?", "The eighty", "The fifty", "The five hundred"]
  },
  "Adh-Dhahabi calls Mu'adh al-Badri. What does it tell us?": {
    answer: "He fought at Badr",
    harder: ["Siyar 1/444: al-Madani, al-Badri: what does al-Badri say of Mu'adh?", "He was born at Badr", "He traded at Badr", "He was buried at Badr"],
    expert: ["Al-Badri is a title of honor. For what?", "He dug wells at Badr", "He was captured at Badr", "He missed Badr for illness"],
    superHard: ["Among the few who had this name of honor, what had Mu'adh done?", "He led the prayer at Badr", "He carried water to Uhud", "He went to Abyssinia"],
    extreme: ["A name like al-Badri is earned how?", "By living near Badr", "By being from Banu Badr", "By writing about Badr"]
  },
  "How does Abd as-Samad describe Mu'adh?": {
    answer: "Tall and handsome",
    harder: ["Siyar 1/445: kana tawilan, hasanan, jamilan: whom does it describe?", "Short and thin", "Short and heavy", "Broad and dark"],
    expert: ["The scholar of Hims was very good-looking and of what height?", "Of middle height and thin", "Short and bald", "Small and stooped"],
    superHard: ["Abd as-Samad on the man who settled in Hims: how did he look?", "Heavy and slow", "Dark and short", "Pale and weak"],
    extreme: ["Unlike Ibn Mas'ud, who was short, how was Mu'adh built?", "Short like him", "Fat and short", "Bent with age"]
  },
  "Al-Mada'ini says Mu'adh had fine teeth and what kind of eyes?": {
    answer: "Big eyes",
    harder: ["Siyar 1/445: hasan ath-thaghr, azim al-____: what?", "Small eyes", "Gray eyes", "Narrow eyes"],
    expert: ["Azim al-aynayn: what does it say of him?", "Weak eyes", "Red eyes", "Sunken eyes"],
    superHard: ["Fair, curly-haired, with fine teeth. What eyes does al-Mada'ini give him?", "One eye", "Squinting eyes", "Tired eyes"],
    extreme: ["In Hims, al-Khawlani saw his dark-lined eyes. Al-Mada'ini adds they were what?", "Closed eyes", "Hidden eyes", "Blue eyes"]
  },
  "In which city of Sham did Mu'adh settle?": {
    answer: "Hims",
    harder: ["Siyar 1/445: Nazala ____: where did he settle?", "Damascus", "Jerusalem", "Antioch"],
    expert: ["The city of the mosque where thirty elders asked him. Which?", "Gaza", "Aleppo", "Tiberias"],
    superHard: ["Abd as-Samad says where Mu'adh came to live in Sham. Where?", "Amman", "Tripoli", "Beirut"],
    extreme: ["Abu Bahriyyah saw people around him in its mosque. Which city?", "Ramla", "Basra", "Kufa"]
  },
  "Al-Mada'ini says Mu'adh's hair was straight and long.": {
    answer: "False",
    harder: "Siyar 1/445: al-Mada'ini says Mu'adh had straight, smooth hair.",
    expert: "Ja'd, qatat: al-Mada'ini says Mu'adh's hair was the opposite of this.",
    superHard: "Mu'adh's hair hung long and smooth, says al-Mada'ini.",
    extreme: "Abu Bahriyyah and al-Mada'ini both say Mu'adh's hair was straight."
  },
  "Bukhari 3810: how many men of the Ansar gathered the Quran in his ﷺ time?": {
    answer: "Four",
    harder: ["Jama'a al-Qur'an arba'ah: how many?", "Three", "Six", "Twelve"],
    expert: ["Anas counts those of the Ansar who gathered it in his ﷺ lifetime. How many?", "Two", "Five", "Seventy"],
    superHard: ["Ubayy, Mu'adh, Zayd and one uncle of Anas: how many in all?", "Eight", "Ten", "Nine"],
    extreme: ["Qatadah heard Anas name the Ansar who gathered the whole Quran. How many?", "Eleven", "Seven", "One"]
  },
  "Who was NOT one of the four Ansar in Bukhari 3810?": {
    answer: "Sa'd ibn Mu'adh",
    harder: ["Which of these is not in Anas's list of the four?", "Ubayy ibn Ka'b", "Zayd ibn Thabit", "Abu Zayd"],
    expert: ["Anas named four of the Ansar. Which man was not one?", "Mu'adh ibn Jabal", "Zayd ibn Thabit", "Ubayy ibn Ka'b"],
    superHard: ["A chief of the Aws, he was not among those four. Who?", "Abu Zayd", "Mu'adh ibn Jabal", "Ubayy ibn Ka'b"],
    extreme: ["Which name does Bukhari 3810 leave out?", "Zayd ibn Thabit", "Abu Zayd", "Mu'adh ibn Jabal"]
  },
  "Who was Abu Zayd to Anas?": {
    answer: "One of his uncles",
    harder: ["Bukhari 3810: ahadu umumati: what was Abu Zayd to Anas?", "His cousin", "His neighbor", "His grandfather"],
    expert: ["Qatadah asked: who is Abu Zayd? Anas said what?", "My brother", "My teacher", "My master"],
    superHard: ["The fourth Ansari of the gatherers was family to Anas. How?", "His father", "His son", "His wife's brother"],
    extreme: ["Anas knew Abu Zayd well, for he was what to him?", "His freed man", "His servant", "His student"]
  },
  "The four who gathered the Quran in Bukhari 3810 were all of the Ansar.": {
    answer: "True",
    harder: "Bukhari 3810: kulluhum min al-Ansar, Anas says of the four.",
    expert: "Anas names four men, every one of them of the Ansar.",
    superHard: "Ubayy, Mu'adh, Abu Zayd and Zayd were all men of Madinah's Ansar.",
    extreme: "None of the four in Anas's list was a Muhajir."
  },
  // Bukhari 2856, 2616 and Muslim 706: rides and journeys.
  "Bukhari 2856: what was the donkey called?": {
    answer: "Ufayr",
    harder: ["Ala himarin yuqalu lahu ____: what was its name?", "Sharif", "Ghazal", "Sakb"],
    expert: ["Mu'adh rode behind him ﷺ on a donkey. Its name?", "Qaswa", "Lizaz", "Murtajiz"],
    superHard: ["Adh-Dhahabi too names the donkey of Mu'adh's ride (Siyar 1/444). What name?", "Duldul", "Adba", "Sabhah"],
    extreme: ["Not a camel or a mule: the donkey they shared had which name?", "Jad'a", "Shahba", "Ward"]
  },
  "Asked about Allah's right, what did Mu'adh first answer?": {
    answer: "Allah and His Messenger know best",
    harder: ["Bukhari 2856: what was Mu'adh's first reply about Allah's right?", "To pray five times", "To give zakat", "To fast Ramadan"],
    expert: ["Do you know Allah's right over His servants? Mu'adh's reply?", "To build mosques", "I do not want to know", "To fight the enemy"],
    superHard: ["He did not guess. What did the young scholar say when asked?", "To obey the ruler", "To make Hajj", "To read the Quran"],
    extreme: ["The Companions' manner when asked what they did not know: what did Mu'adh say?", "To love the Ansar", "To feed the poor", "Tell me tomorrow"]
  },
  "Why did he ﷺ say: do not tell them?": {
    answer: "Lest they rely on it",
    harder: ["Bukhari 2856: la tubashshirhum fa-yattakilu: why not tell?", "It was a secret of Badr", "It was only for Mu'adh", "It was not yet revealed"],
    expert: ["Mu'adh asked to give the good news. He ﷺ said no. Why?", "They would not believe", "It would make them proud", "Quraysh would hear it"],
    superHard: ["Fa-yattakilu: what was he ﷺ afraid of?", "It was a dream", "They would forget it", "It would start a fight"],
    extreme: ["Good news held back for a time. For what reason?", "It was too long", "Only the scholars could hear it", "It was for the next world"]
  },
  "What is the servants' right over Allah in this ride?": {
    answer: "He does not punish those who join none with Him",
    harder: ["Bukhari 2856: wa haqq al-ibad ala Allah: what is it?", "He gives them wealth", "He makes them kings", "He gives each a long life"],
    expert: ["Their right, by Allah's promise, is what?", "He lets them do anything", "He answers every wish at once", "He keeps them healthy"],
    superHard: ["If a servant joins none with Allah, what is promised?", "He will be rich in this world", "He will never be tested", "He will lead others"],
    extreme: ["The other half of the answer on the donkey Ufayr: what is the servants' right?", "He gives them victory always", "He makes them famous", "He gives them children"]
  },
  "Mu'adh wanted to give the people this good news.": {
    answer: "True",
    harder: "Bukhari 2856: a-fala ubashshiru bihi an-nas? Mu'adh asked this.",
    expert: "Mu'adh asked him ﷺ if he should give the people the good news.",
    superHard: "On the donkey Ufayr, Mu'adh asked leave to spread the good news.",
    extreme: "Mu'adh's first wish, hearing the people's right, was to tell them."
  },
  "Tirmidhi 2616: what did Mu'adh ask for on the journey?": {
    answer: "A deed that takes him into Paradise",
    harder: ["Akhbirni bi-amalin yudkhiluni al-jannah: what did he ask?", "A horse for the road", "A post in Yemen", "A share of the spoils"],
    expert: ["Riding close to him ﷺ, what did Mu'adh ask?", "A dua for rain", "Leave to go home", "The date of the Hour"],
    superHard: ["He ﷺ called it a great question, yet easy for some. What was it?", "A camel of his own", "A wife from Quraysh", "A sword from Badr"],
    extreme: ["A deed that takes him into Paradise and keeps him from what?", "Poverty", "Illness", "Travel"]
  },
  "What is the pillar of the matter, he ﷺ said?": {
    answer: "The prayer",
    harder: ["Tirmidhi 2616: wa amuduhu ____: what?", "Zakat", "Hajj", "Fasting"],
    expert: ["The head is Islam and its peak is jihad. What holds it up?", "Charity", "Patience", "Good manners"],
    superHard: ["Like a tent's pole, which act holds up the religion?", "Dhikr", "Night prayer", "Truthfulness"],
    extreme: ["Islam has a head, a pillar and a peak. What is the pillar?", "Hijrah", "Knowledge", "Kindness to parents"]
  },
  "What puts out sins as water puts out fire?": {
    answer: "Charity",
    harder: ["Tirmidhi 2616: as-sadaqatu tutfi'u al-khati'ah: what puts out sins?", "Sleep", "Travel", "Silence"],
    expert: ["Among the doors of good, which one puts out sins like water on fire?", "Fasting", "Dhikr", "Hajj"],
    superHard: ["Water puts out fire. What does the same to sins?", "Prayer at night", "Patience", "Reading poetry"],
    extreme: ["Fasting is a shield. What is likened to water on fire?", "Jihad", "Good manners", "Visiting the sick"]
  },
  "What did he ﷺ take hold of and say: restrain this?": {
    answer: "His tongue",
    harder: ["Tirmidhi 2616: fa-akhadha bi-lisanih: what did he hold?", "His sword", "His hand", "His purse"],
    expert: ["Kuffa alayka hadha: he ﷺ said this, holding what?", "His beard", "His eyes", "His ears"],
    superHard: ["What governs all of that? He ﷺ showed it by taking hold of what?", "His heart", "His foot", "His staff"],
    extreme: ["The harvest of which part throws people into the Fire on their faces?", "Their eyes", "Their hands", "Their feet"]
  },
  "What did he ﷺ call fasting?": {
    answer: "A shield",
    harder: ["Tirmidhi 2616: as-sawmu junnah: what is fasting?", "A burden", "A feast", "A journey"],
    expert: ["Among the doors of good: fasting is what?", "A test", "A sword", "A rope"],
    superHard: ["Junnah protects as armor does. What is fasting?", "A light", "A cure", "A key"],
    extreme: ["Charity puts out sins. And fasting is a what?", "A wall", "A crown", "A river"]
  },
  "He ﷺ said our words will not be held against us.": {
    answer: "False",
    harder: "Tirmidhi 2616: will we be taken to account for what we say? He ﷺ said: no.",
    expert: "Mu'adh was told the tongue's harvest throws no one into the Fire.",
    superHard: "He ﷺ told Mu'adh that speech does not count against a man.",
    extreme: "Hold your tongue, he ﷺ said, though words do not count."
  },
  "Muslim 706: on which campaign was Mu'adh with him ﷺ?": {
    answer: "Tabuk",
    harder: ["Fi ghazwati ____: which campaign?", "Badr", "Khaybar", "Hunayn"],
    expert: ["Mu'adh joined him ﷺ on the long march north in the heat. Which?", "Uhud", "The Trench", "Mu'tah"],
    superHard: ["The campaign that ends with a spring and a promise of gardens: which?", "Ta'if", "Dhat ar-Riqa", "Bani Mustaliq"],
    extreme: ["Mu'adh tells of joined prayers on the march to which place?", "Makkah", "Hudaybiyah", "Dumat al-Jandal"]
  },
  "Which prayers did he ﷺ join on the march to Tabuk?": {
    answer: "Zuhr with Asr, Maghrib with Isha",
    harder: ["Muslim 706: fa-kana yajma'u bayna: which prayers?", "Fajr with Zuhr", "Asr with Maghrib", "Isha with Fajr"],
    expert: ["Two pairs were joined on the march. Which?", "Zuhr with Maghrib", "Asr with Isha", "Fajr with Isha"],
    superHard: ["So his ummah would not be in hardship, he ﷺ joined which prayers?", "Fajr with Asr", "Maghrib with Fajr", "Zuhr with Isha"],
    extreme: ["Mu'adh says the joining was by pairs. Which pairs?", "Only Zuhr and Asr", "Only Maghrib and Isha", "All five at once"]
  },
  "How thin was the spring of Tabuk when they came?": {
    answer: "Like a shoelace",
    harder: ["Muslim 706: mithl ash-shirak: how thin was it?", "Like a river", "Like a lake", "Like rain"],
    expert: ["Two men reached it first. How much water was flowing?", "Like a stream", "Like a well", "Like a flood"],
    superHard: ["Before he ﷺ washed in it, the spring flowed how?", "Like a fountain", "Like the sea", "Like a waterfall"],
    extreme: ["Shirak is the strap of a sandal. What was like it?", "The road", "The tent rope", "The camel's tail"]
  },
  "What did he ﷺ tell Mu'adh he might see if he lived long?": {
    answer: "The place filled with gardens",
    harder: ["Muslim 706: yusiku ya Mu'adh ... an tara ma hahuna qad muli'a ____: what?", "The place turned to sand", "A great city of kings", "A new mosque"],
    expert: ["After the water gushed, what did he ﷺ tell Mu'adh he might see?", "A river of gold", "An army from Rome", "The sea at Tabuk"],
    superHard: ["If you live long, Mu'adh: what would that dry place become?", "A market", "A fort", "A graveyard"],
    extreme: ["A promise about the desert of Tabuk, told to Mu'adh. What was it?", "Snow on its hills", "A castle on its rock", "A wall around it"]
  },
  "Mu'adh, asked why he ﷺ joined prayers, said: so his ummah would not be put to hardship.": {
    answer: "True",
    harder: "Muslim 706: arada an la yuhrija ummatah: Mu'adh gives this reason.",
    expert: "The reason for joining the prayers at Tabuk, says Mu'adh, was ease for the ummah.",
    superHard: "Mu'adh says he ﷺ joined prayers on that march to spare his ummah hardship.",
    extreme: "Joining prayers at Tabuk was to lift hardship from the ummah, Mu'adh explained."
  },
  // Bukhari 4344 and Siyar 1/448-456: Yemen, Umar's time, giving.
  "Bukhari 4344: how did Abu Musa recite the Quran?": {
    answer: "Bit by bit, standing, sitting and riding",
    harder: ["Atafawwaquhu tafawwuqan: how did Abu Musa read?", "Only in the mosque", "Once a month", "Only at Fajr"],
    expert: ["On the road to Yemen, Mu'adh asked his partner how he read. The answer?", "All of it in one night", "Only on Fridays", "Only from a written page"],
    superHard: ["Abu Musa read in prayer, on his mount, standing and sitting. In what way?", "In one long sitting", "Only when alone", "Only in Ramadan"],
    extreme: ["Mu'adh slept and rose. And Abu Musa, how did he recite?", "Only at night", "Only when traveling", "Only with a teacher"]
  },
  "Mu'adh said he hoped for reward for what, as for his night prayer?": {
    answer: "His sleep",
    harder: ["Bukhari 4344: fa-ahtasibu ____ kama ahtasibu qawmati: what?", "His food", "His trade", "His travel"],
    expert: ["Mu'adh slept, then rose to pray. What did he count as worship too?", "His walking", "His talking", "His riding"],
    superHard: ["Rest taken to rise for prayer: what did Mu'adh hope to be rewarded for?", "His silence", "His eating", "His fasting"],
    extreme: ["As he hoped for reward for standing at night, he hoped for it for what?", "His teaching", "His judging", "His writing"]
  },
  "What did he ﷺ say of every intoxicant when Abu Musa asked?": {
    answer: "It is forbidden",
    harder: ["Bukhari 4344: kullu muskirin ____: what?", "It is allowed in Yemen", "It is disliked only", "It is allowed for medicine"],
    expert: ["Al-bit' from honey and al-mizr from barley: what did he ﷺ answer?", "Only the barley one is forbidden", "Only the honey one is forbidden", "Both are fine in small amounts"],
    superHard: ["Abu Musa named Yemen's drinks. The ruling given for anything that intoxicates?", "It is allowed in winter", "It is allowed for guests", "It depends on the land"],
    extreme: ["Sending them to Yemen, he ﷺ ruled on drinks that intoxicate. How?", "It is allowed if cooked", "It is allowed if mixed", "It is up to the governor"]
  },
  "Besides making things easy, what did he ﷺ ask the two of them to do?": {
    answer: "Work together",
    harder: ["Bukhari 4344: wa tatawa'a: what does it ask of them?", "Compete", "Stay apart", "Write to Quraysh"],
    expert: ["Each over one part of Yemen, Mu'adh and Abu Musa were told to do what?", "Never meet", "Judge each other", "Send all zakat to Madinah"],
    superHard: ["Make things easy, give good news, and what else between the two?", "Race each other", "Keep secrets", "Take turns ruling"],
    extreme: ["Two governors, one land: what did he ﷺ ask of them toward each other?", "Avoid each other", "Report each other", "Split the people"]
  },
  "Mu'adh stayed up all night and never slept.": {
    answer: "False",
    harder: "Bukhari 4344: Mu'adh told Abu Musa he never slept at night.",
    expert: "Mu'adh prayed the whole night through, with no sleep at all.",
    superHard: "Unlike Abu Musa, Mu'adh never slept, says Bukhari 4344.",
    extreme: "Mu'adh counted only his standing, never sleeping, for reward."
  },
  "Siyar 1/448: seeing Mu'adh off to Yemen, how did he ﷺ go along?": {
    answer: "Walking beside Mu'adh's mount",
    harder: ["Yamshi tahta rahilatih: how did he ﷺ go?", "Riding ahead of him", "On a horse behind him", "He stayed at the mosque"],
    expert: ["Mu'adh rode while he ﷺ gave him advice. How did he ﷺ go with him?", "Carried in a litter", "Riding beside him", "Ahead with the flag"],
    superHard: ["Asim ibn Humayd says the Prophet ﷺ saw Mu'adh off in what way?", "From the roof", "At the door only", "On a camel of his own"],
    extreme: ["A teacher seeing off his student to Yemen: how did he ﷺ go?", "Sending Bilal in his place", "Riding a mule", "Waiting at Quba"]
  },
  "What did he ﷺ tell Mu'adh about meeting again?": {
    answer: "You may not meet me after this year",
    harder: ["Siyar 1/448: innaka asa an la talqani ba'da ____: what?", "Come back next Ramadan", "We meet at Hajj", "Write to me each month"],
    expert: ["Seeing Mu'adh off, he ﷺ hinted at what?", "They would meet in Yemen", "Mu'adh would come back rich", "He would follow soon"],
    superHard: ["The farewell words that made Mu'adh weep: what were they?", "Do not come back", "Stay in Yemen forever", "Bring me gifts"],
    extreme: ["In his last year, what did he ﷺ tell Mu'adh?", "Return before winter", "Meet me in Makkah", "Take your family"]
  },
  "What did he ﷺ say Mu'adh might pass by instead?": {
    answer: "His mosque and his grave",
    harder: ["Siyar 1/448: wa la'allaka an tamurra bi-____: what?", "His house and his garden", "The cave of Hira", "The well of Zamzam"],
    expert: ["Instead of meeting him, Mu'adh might pass by which two places?", "Badr and Uhud", "Quba and Safa", "Mina and Arafah"],
    superHard: ["You may not meet me after this year; perhaps you will pass by what?", "My tent and my camel", "The market of Madinah", "The Ka'bah only"],
    extreme: ["Mu'adh would come back to find what, he ﷺ hinted?", "His army", "His books", "His wives' houses"]
  },
  "Mu'adh wept, grieved at leaving the Messenger of Allah ﷺ.": {
    answer: "True",
    harder: "Siyar 1/448: fa-baka Mu'adh jasha'an li-firaq rasulillah, says Asim.",
    expert: "Hearing the farewell words, Mu'adh wept at the parting.",
    superHard: "Mu'adh cried, sad to leave the Prophet ﷺ for Yemen.",
    extreme: "The young governor of Yemen wept as he set out."
  },
  "Siyar 1/454: who sent Mu'adh to collect zakat from Banu Kilab?": {
    answer: "Umar",
    harder: ["Ba'atha ____ Mu'adhan sa'iyan: who sent him?", "Abu Bakr", "Abu Ubaydah", "Khalid"],
    expert: ["Sa'id ibn al-Musayyib names which caliph sending Mu'adh as collector?", "Uthman", "Amr ibn al-As", "Yazid ibn Abi Sufyan"],
    superHard: ["The caliph who later tested him with dinars first sent him to collect. Who?", "Mu'awiyah", "Sa'd", "Talhah"],
    extreme: ["Which caliph made Mu'adh a zakat collector over Banu Kilab?", "Az-Zubayr", "Salman", "Abu Musa"]
  },
  "What did Mu'adh do with what he collected from them?": {
    answer: "Shared it all among them",
    harder: ["Siyar 1/454: fa-qasama fihim fay'ahum: what does it mean?", "Kept a fifth", "Sent it to Madinah", "Bought land with it"],
    expert: ["Hatta lam yada' shay'an: what did Mu'adh leave over?", "Half for the caliph", "A tenth for himself", "The best camels"],
    superHard: ["The collector of Banu Kilab gave out what was theirs how?", "Only to his friends", "Only to the rich", "Over many years"],
    extreme: ["What did Mu'adh carry home of their zakat?", "A bag of silver", "Ten sheep", "A camel load"]
  },
  "What did Mu'adh come home with?": {
    answer: "The saddle cloth he went out with",
    harder: ["Siyar 1/454: ja'a bi-hilsihi: what did he bring back?", "A bag of gold", "Two camels", "A new sword"],
    expert: ["On his neck when he came home, Mu'adh carried what?", "A new robe", "A chest of coins", "A gift for Umar"],
    superHard: ["Sent as a collector, what was his whole load on return?", "Dates for his family", "A slave", "Silk cloth"],
    extreme: ["Sa'id ibn al-Musayyib says what lay on Mu'adh's neck at his return?", "A sword belt", "A water skin of gold", "A sack of wheat"]
  },
  "Mu'adh came home rich from collecting zakat.": {
    answer: "False",
    harder: "Siyar 1/454: Mu'adh brought back a share of Banu Kilab's zakat for himself.",
    expert: "The collector Mu'adh returned with wealth for his family.",
    superHard: "Mu'adh kept part of the zakat as his pay and came home with it.",
    extreme: "Sa'id ibn al-Musayyib says Mu'adh came home loaded with goods."
  },
  "Siyar 1/456: how many dinars did Umar send to Mu'adh?": {
    answer: "Four hundred",
    harder: ["Arba'a mi'ati dinar: how many?", "Forty", "Four thousand", "Ten"],
    expert: ["The same sum Abu Ubaydah got went to Mu'adh. How much?", "Two hundred", "One thousand", "Seventy"],
    superHard: ["Malik ad-Dar tells of a test with gold. How many dinars?", "Fifty", "Seven", "Three hundred"],
    extreme: ["Umar wrapped the sum in a cloth for Mu'adh. How many dinars?", "Eighty", "Six hundred", "Twelve"]
  },
  "What did Mu'adh's wife say when she looked in?": {
    answer: "We are poor too, give us",
    harder: ["Siyar 1/456: wa nahnu wallahi masakin: what did she say?", "Keep it all", "Send it back", "Buy a house"],
    expert: ["Seeing the gold leave the house, what did his wife say?", "Give it to the army", "Ask Umar for more", "Give it to my family"],
    superHard: ["The wife of the generous man spoke up. Her words?", "Do not tell anyone", "Save it for Hajj", "Pay off the debt first"],
    extreme: ["Mu'adh's wife watched the sharing. What did she ask?", "Give it to the mosque", "Return it to Umar", "Bury it"]
  },
  "How many dinars were left in the cloth for her?": {
    answer: "Two",
    harder: ["Siyar 1/456: lam yabqa fil-khirqah illa ____: how many?", "None", "Ten", "One hundred"],
    expert: ["Mu'adh tossed his wife what was left. How many dinars?", "Five", "Twenty", "Forty"],
    superHard: ["Of four hundred, how many reached Mu'adh's own home?", "Four", "Fifty", "Two hundred"],
    extreme: ["When his wife asked, how many dinars were still in the cloth?", "Seven", "Three", "Thirty"]
  },
  "What did Umar say of Abu Ubaydah and Mu'adh?": {
    answer: "They are brothers, one like the other",
    harder: ["Siyar 1/456: innahum ikhwatun ba'duhum min ba'd: what does it mean?", "They waste money", "They must pay it back", "Only one is wise"],
    expert: ["Umar heard both gave the gold away. His words?", "They should be blamed", "Give them no more", "They are foolish"],
    superHard: ["Glad at the report, what did Umar say of the two men?", "They will be rich", "They are not like me", "They are rivals"],
    extreme: ["Umar's test showed the two were alike. What did he say?", "One is better than the other", "They should keep more", "They should marry"]
  },
  "Umar was angry when he heard what Mu'adh did.": {
    answer: "False",
    harder: "Siyar 1/456: Umar was angry that Mu'adh gave the gold away.",
    expert: "Malik ad-Dar says Umar blamed Mu'adh for not keeping the dinars.",
    superHard: "When the boy told him, Umar took the gold back from Mu'adh.",
    extreme: "Umar scolded Mu'adh for sharing out his gift."
  },
  // Siyar 1/451-457: his knowledge and his sayings.
  "Siyar 1/452: where did Umar give the talk that named Mu'adh?": {
    answer: "Al-Jabiyah",
    harder: ["Khataba Umar an-nas bil-____: where?", "Madinah", "Makkah", "Kufa"],
    expert: ["Umar's famous talk in Sham, where he sent people to Mu'adh for fiqh. Where?", "Damascus", "Hims", "Jerusalem"],
    superHard: ["Ali ibn Rabah reports Umar's words to the people at which place?", "Basra", "Ta'if", "Yarmuk"],
    extreme: ["Visiting the army in Sham, Umar spoke at which camp?", "Qadisiyyah", "Amwas", "Tabuk"]
  },
  "Whoever wants fiqh, said Umar, should go to whom?": {
    answer: "Mu'adh ibn Jabal",
    harder: ["Siyar 1/452: man arada al-fiqh fal-ya'ti ____: who?", "Ubayy ibn Ka'b", "Khalid ibn al-Walid", "Abu Hurayrah"],
    expert: ["At al-Jabiyah, Umar named one man for those wanting fiqh. Who?", "Zayd ibn Thabit", "Abu Ubaydah", "Ibn Abbas"],
    superHard: ["Speaking to the people in Sham, Umar sent seekers of fiqh to whom?", "Amr ibn al-As", "Abu Musa", "Salman"],
    extreme: ["The man who knew halal and haram best: Umar sent seekers of fiqh to him. Who?", "Bilal", "Abu Dharr", "Hudhayfah"]
  },
  "What does fiqh mean?": {
    answer: "Understanding the religion",
    harder: ["Man arada al-fiqh: what was being sought?", "Poetry", "Horse riding", "Trade"],
    expert: ["Umar sent people to Mu'adh for fiqh. What is it?", "Arabic grammar", "Family lineages", "War plans"],
    superHard: ["The knowledge Umar said to take from Mu'adh: what is fiqh?", "Reading the stars", "Medicine", "Building"],
    extreme: ["Fiqh, which Mu'adh taught in Sham, is what?", "Recitation only", "Stories of kings", "Counting years"]
  },
  "Umar sent people to Mu'adh for fiqh.": {
    answer: "True",
    harder: "Siyar 1/452: at al-Jabiyah, Umar said: let whoever wants fiqh come to Mu'adh.",
    expert: "Umar pointed seekers of fiqh to Mu'adh ibn Jabal.",
    superHard: "Mu'adh was the man Umar named for fiqh in his talk in Sham.",
    extreme: "In Umar's talk at al-Jabiyah, Mu'adh was the one named for fiqh."
  },
  "Siyar 1/453: about how many older Companions sat in the mosque of Hims?": {
    answer: "Thirty",
    harder: ["Nahwun min thalathina kahlan: how many?", "Three", "Three hundred", "Seven"],
    expert: ["Al-Khawlani found how many older men of the Companions in Hims?", "Ten", "Seventy", "Five"],
    superHard: ["A crowd of elders, with one silent young man. How many elders?", "Twelve", "One hundred", "Forty"],
    extreme: ["In the mosque of Hims, Mu'adh sat with about how many older Companions?", "Twenty", "Sixty", "Eighty"]
  },
  "When the elders differed, what did they do?": {
    answer: "Turned to Mu'adh and asked him",
    harder: ["Siyar 1/453: fa-idha-mtara al-qawm: what did they then do?", "Left the mosque", "Wrote to Umar", "Cast lots"],
    expert: ["Thirty elders in Hims disagreed. To settle it, what did they do?", "Asked the oldest", "Waited a year", "Asked the governor of Egypt"],
    superHard: ["The silent young man in Hims: when did the elders turn to him?", "When they were hungry", "When they traveled", "When they left"],
    extreme: ["Aqbalu alayhi fa-sa'aluh: what did the elders do?", "They sent him away", "They asked him to lead the army", "They asked him to recite poetry"]
  },
  "How was the young Mu'adh sitting among them?": {
    answer: "Silent",
    harder: ["Siyar 1/453: barraq ath-thanaya, ____: how was he?", "Speaking loudly", "Reciting poetry", "Asleep"],
    expert: ["Until they asked, what did the young Mu'adh do among the elders?", "Taught them all", "Argued with them", "Laughed"],
    superHard: ["Sakit: how was Mu'adh sitting?", "Standing", "Weeping", "Writing"],
    extreme: ["The young man with dark-lined eyes said nothing until asked. He was what?", "Angry", "Busy", "Away"]
  },
  "Siyar 1/455: when Mu'adh spoke, what seemed to come from his mouth?": {
    answer: "Light and pearls",
    harder: ["Ka'annama yakhruju min fihi nurun wa lu'lu': what came out?", "Fire and smoke", "Gold and silver", "Honey and milk"],
    expert: ["Abu Bahriyyah saw people around a young man in Hims. His speech was like what?", "Thunder", "Rain", "Wind"],
    superHard: ["Abu Bahriyyah likens Mu'adh's words to which two things?", "Stars and moon", "Roses and musk", "Water and bread"],
    extreme: ["In the mosque of Hims, his words shone. Like what?", "Sun and fire", "Silver and iron", "Sea and sand"]
  },
  "The man from Khawlan said love for Mu'adh fell into his heart.": {
    answer: "True",
    harder: "Siyar 1/453: fa-waqa'at mahabbatuhu fi qalbi, says al-Khawlani of Mu'adh.",
    expert: "Seeing the elders ask the young Mu'adh, al-Khawlani came to love him.",
    superHard: "Al-Khawlani, visiting Hims, says he loved Mu'adh from that moment.",
    extreme: "Love for the silent young scholar came into al-Khawlani's heart in Hims."
  },
  "Siyar 1/451: Ibn Mas'ud said Mu'adh was an ummah. What does ummah mean in his words?": {
    answer: "A teacher of good",
    harder: ["Al-ummah: mu'allim al-____: what?", "A whole nation", "A king", "A traveler"],
    expert: ["Ibn Mas'ud explained the word ummah when Farwah objected. Its meaning?", "A great army", "A rich man", "A mother"],
    superHard: ["Ibrahim was an ummah, and so was Mu'adh. What is an ummah, says Ibn Mas'ud?", "A man alone in the desert", "A tribe", "A builder"],
    extreme: ["The first word Ibn Mas'ud used for Mu'adh means what?", "A judge", "A poet", "A ruler"]
  },
  "What does qanit mean, said Ibn Mas'ud?": {
    answer: "The obedient one",
    harder: ["Al-qanit: al-____: what?", "The rich one", "The loud one", "The fighter"],
    expert: ["Qanitan lillah: what was Mu'adh, as Ibn Mas'ud explained?", "Afraid of people", "Far from people", "Quick to anger"],
    superHard: ["Ibn Mas'ud's second word for Mu'adh, from 16:120, means what?", "The traveler", "The scholar", "The leader"],
    extreme: ["Qanit, as Ibn Mas'ud explained it to Farwah, means what?", "The sad one", "The young one", "The silent one"]
  },
  "The words come from 16:120, about which prophet?": {
    answer: "Ibrahim",
    harder: ["Inna ____ kana ummatan qanitan lillah: who?", "Musa", "Nuh", "Yunus"],
    expert: ["Farwah ibn Nawfal objected: it was said of whom?", "Isa", "Dawud", "Ismail"],
    superHard: ["Surah an-Nahl calls one prophet an ummah, obedient, upright. Who?", "Yusuf", "Sulayman", "Ayyub"],
    extreme: ["Ibn Mas'ud used an ayah on the friend of Allah for Mu'adh. Which prophet?", "Lut", "Ishaq", "Hud"]
  },
  "Whom did they liken Mu'adh to, said Ibn Mas'ud?": {
    answer: "Ibrahim",
    harder: ["Siyar 1/451: kunna nushabbihuhu bi-____: whom?", "Sulayman", "Yusuf", "Isa"],
    expert: ["Asked if he forgot the ayah, Ibn Mas'ud said they likened Mu'adh to whom?", "Musa", "Nuh", "Dawud"],
    superHard: ["The Companions saw in Mu'adh the likeness of which prophet?", "Yahya", "Idris", "Shu'ayb"],
    extreme: ["A teacher of good and obedient: Mu'adh was likened to which prophet?", "Zakariyya", "Harun", "Salih"]
  },
  "Ibn Mas'ud said these words about Mu'adh by mistake.": {
    answer: "False",
    harder: "Siyar 1/451: Ibn Mas'ud admitted he had mixed up Mu'adh and Ibrahim.",
    expert: "Asked: did you forget it? Ibn Mas'ud said: yes, I meant Ibrahim.",
    superHard: "Ibn Mas'ud took back his words when Farwah corrected him.",
    extreme: "Ibn Mas'ud called Mu'adh an ummah only through a slip of the tongue."
  },
  "Siyar 1/455: to which side did Mu'adh never spit?": {
    answer: "His right",
    harder: ["Ma bazaqtu ala ____ mundhu aslamt: which side?", "His left", "Behind him", "Toward the sky"],
    expert: ["Abdullah ibn as-Samit reports Mu'adh never spat to which side?", "Forward", "Down", "To the qiblah only"],
    superHard: ["The side of honor, which Mu'adh kept clean all his life. Which?", "The back", "Above", "None"],
    extreme: ["Mu'adh's lifelong manner was never to spit toward which side?", "The west", "The ground", "The east"]
  },
  "Since when had Mu'adh kept from spitting to his right?": {
    answer: "Since he became Muslim",
    harder: ["Siyar 1/455: mundhu ____: since when?", "Since Badr", "Since Yemen", "Since Umar's time"],
    expert: ["Mu'adh says he kept this from which day on?", "The day of Tabuk", "The day he married", "The day of Uhud"],
    superHard: ["Not once since what moment, says Mu'adh?", "Since al-Jabiyah", "Since Hunayn", "Since he was old"],
    extreme: ["From when did Mu'adh start this habit?", "From the Farewell Hajj", "From his move to Hims", "From the plague"]
  },
  "Mu'adh kept this small manner from the day he became Muslim.": {
    answer: "True",
    harder: "Siyar 1/455: Mu'adh never spat to his right from his Islam on.",
    expert: "Mu'adh says: I have not spat to my right since I became Muslim.",
    superHard: "A small good manner, kept by Mu'adh his whole life as a Muslim.",
    extreme: "Abdullah ibn as-Samit reports Mu'adh's lifelong care about his right side."
  },
  // Siyar 1/455-457 and Abu Dawud 4611: dhikr, the Hereafter, the truth.
  "Siyar 1/455: which deed saves most from Allah's punishment, said Mu'adh?": {
    answer: "The remembrance of Allah",
    harder: ["Anja lahu min adhab Allah min ____: what?", "Building houses", "Long journeys", "Keeping silent"],
    expert: ["No deed a person does saves him more than what, says Mu'adh?", "Fasting every day", "Giving all his wealth", "Studying poetry"],
    superHard: ["Abu Bahriyyah reports Mu'adh's word on the deed that saves most. Which?", "Guarding the border", "Visiting the sick", "Building wells"],
    extreme: ["Mu'adh read 29:45 to explain which deed saves most. Which?", "Long sleep", "Trade", "Night travel"]
  },
  "They asked Mu'adh: not even what?": {
    answer: "Jihad in Allah's way",
    harder: ["Siyar 1/455: wa la al-____ fi sabilillah? What did they ask about?", "Hajj", "Trade", "Sleep"],
    expert: ["Hearing that dhikr saves most, the people asked about which great deed?", "Charity", "Fasting", "Hijrah"],
    superHard: ["Ya Aba Abd ar-Rahman, not even this? What did they mean?", "Prayer", "Zakat", "Umrah"],
    extreme: ["Which deed did they think might beat dhikr?", "Marriage", "Teaching", "Building mosques"]
  },
  "When could jihad match it, said Mu'adh?": {
    answer: "If he strikes till his sword breaks",
    harder: ["Siyar 1/455: illa an yadriba bi-sayfihi hatta ____: until what?", "If he wins spoils", "If he rides a horse", "If he fights one day"],
    expert: ["Mu'adh made one exception for jihad. Which?", "If he leads the army", "If he dies old", "If he captures a fort"],
    superHard: ["Jihad beats dhikr only in one case, said Mu'adh. Which?", "If he fights at sea", "If he carries the flag", "If he guards a year"],
    extreme: ["Mu'adh said no, unless what happens in the fight?", "He returns safe", "He takes a prisoner", "He is the first to ride out"]
  },
  "Which ayah did Mu'adh give as his reason?": {
    answer: "And the remembrance of Allah is greater",
    harder: ["Siyar 1/456: wa la-dhikru Allahi ____: what?", "Allah is with the patient", "Read in the name of your Lord", "Say: He is Allah, One"],
    expert: ["Mu'adh quoted 29:45 for dhikr. What does it say?", "Seek help in patience", "Allah loves those who do good", "Every soul will taste death"],
    superHard: ["To prove dhikr beats other deeds, Mu'adh read which words?", "The prayer is at fixed times", "Fasting is written for you", "Give good news to the patient"],
    extreme: ["Surah al-Ankabut gave Mu'adh his proof. Which words?", "Allah is the Light of the heavens", "Indeed, with hardship is ease", "Your Lord is near"]
  },
  "Mu'adh said dhikr is a small deed with little reward.": {
    answer: "False",
    harder: "Siyar 1/455: Mu'adh said dhikr is less than jihad in every case.",
    expert: "Mu'adh said remembrance of Allah is a light deed of small reward.",
    superHard: "Asked about dhikr, Mu'adh put it below every other deed.",
    extreme: "Mu'adh taught that jihad always beats the remembrance of Allah."
  },
  "Siyar 1/455: you cannot do without your share of what, said Mu'adh?": {
    answer: "This world",
    harder: ["La ghina bika an nasibika min ____: what?", "Poetry", "Travel", "Sleep"],
    expert: ["Mu'adh's advice begins: you cannot do without your share of what?", "Knowledge", "The spoils", "Friends"],
    superHard: ["He did not tell the man to leave all. You need your share of what?", "Fame", "Power", "Lands"],
    extreme: ["Mu'adh first admits a need. Which share do you need?", "The past", "The night", "Your tribe"]
  },
  "Which share are you poorer for, said Mu'adh?": {
    answer: "Your share of the Hereafter",
    harder: ["Siyar 1/455: wa anta ila nasibika ____ afqar: what?", "Your share of the spoils", "Your share of land", "Your share of fame"],
    expert: ["You need this world, but you need what more?", "Your share of trade", "Your share of sleep", "Your share of food"],
    superHard: ["Afqar: you are in greater need of which share?", "Your share of praise", "Your share of youth", "Your share of houses"],
    extreme: ["Mu'adh's advice weighs two shares. Which do you need most?", "Your share of family", "Your share of wealth", "Your share of rest"]
  },
  "Which share should you begin with?": {
    answer: "The Hereafter",
    harder: ["Siyar 1/455: fa-bda' bi-nasibika min ____: what?", "This world", "Your trade", "Your house"],
    expert: ["Begin with it, and it will gather the other for you. Begin with which?", "Your wealth", "Your health", "Your tribe"],
    superHard: ["Mu'adh said one share brings the other with it. Which comes first?", "Knowledge of trade", "Your city", "Your army"],
    extreme: ["The share that gathers your share of this world for you: which?", "Your sleep", "Your fame", "Your land"]
  },
  "Where did Mu'adh stand among those giving advice?": {
    answer: "Last of them",
    harder: ["Siyar 1/455: kana Mu'adh fi akhir al-qawm: where was he?", "First of them", "He gave none", "In the middle"],
    expert: ["Many Companions advised the man. When did Mu'adh speak?", "Before them all", "On the next day", "He sent a letter"],
    superHard: ["Mu'adh said: they advised you well, and I will gather it for you. When did he say it?", "At the start", "He did not speak", "He spoke for them all first"],
    extreme: ["Abu Qilabah reports the order of the advisers. Where was Mu'adh?", "The second", "At the gate", "Outside the town"]
  },
  "Mu'adh told the man to leave the world fully.": {
    answer: "False",
    harder: "Siyar 1/455: Mu'adh told the man he needs no share of this world at all.",
    expert: "Mu'adh's advice was to give up this world completely.",
    superHard: "Mu'adh said the Hereafter is all, and this world is nothing to you.",
    extreme: "Mu'adh told the man to own nothing of this world."
  },
  "Abu Dawud 4611: with what words did Mu'adh open his sittings?": {
    answer: "Allah is a just Judge",
    harder: ["Siyar 1/457: Allahu hakamun ____: what?", "Peace be upon you all", "Let us begin quickly", "Listen to me"],
    expert: ["Yazid ibn Umayrah says Mu'adh began every sitting how?", "With a poem", "With a story of Yemen", "With the adhan"],
    superHard: ["The doubters are lost: Mu'adh said this after which words?", "Allah is the Greatest", "Praise be to Allah", "Glory be to Allah"],
    extreme: ["Never a gathering without Mu'adh saying what?", "Allah is Forgiving", "Allah is Near", "Allah is the Provider"]
  },
  "What did Mu'adh call what is newly made in the religion?": {
    answer: "Error",
    harder: ["Abu Dawud 4611: fa-inna ma ubtudi'a ____: what is it?", "A gift", "A help", "A light"],
    expert: ["A man will bring a new thing so people follow him. Mu'adh called it what?", "A good idea", "A small matter", "A mercy"],
    superHard: ["Mu'adh warned: avoid what is newly made, for it is what?", "A sunnah", "A blessing", "A shortcut"],
    extreme: ["The Quran will be easy for all, and some will invent new things. Which word for them?", "A favor", "A wisdom", "A way"]
  },
  "Why should a scholar's slip not turn you from him?": {
    answer: "He may come back to the truth",
    harder: ["Abu Dawud 4611: fa-innahu la'allahu an yurji': why stay with him?", "He is never wrong", "His words do not matter", "He will get angry"],
    expert: ["Avoid his strange saying, but do not leave him. Why?", "He is rich", "He is old", "He is your relative"],
    superHard: ["Mu'adh's reason to keep learning from a scholar who slipped?", "He has many students", "He is from Quraysh", "He knows poetry"],
    extreme: ["The wise man may say a word of error. Why still sit with him?", "Everyone slips the same", "He will pay you", "No one else teaches"]
  },
  "How will you know the truth when you hear it, said Mu'adh?": {
    answer: "The truth has a light",
    harder: ["Siyar 1/457: fa-inna ala al-haqqi ____: what?", "It is always loud", "It comes from the rich", "It is easy to say"],
    expert: ["Ala al-haqqi nur: what did Mu'adh mean?", "The truth is in books only", "The truth is with the many", "The truth is old"],
    superHard: ["Yazid asked how to tell truth from a slip. Mu'adh's answer?", "Ask the governor", "Count the votes", "Follow the eldest"],
    extreme: ["What makes the truth known when heard, said Mu'adh?", "Its long words", "Its speaker's fame", "Its many chains"]
  },
  "Mu'adh said a scholar never makes mistakes.": {
    answer: "False",
    harder: "Abu Dawud 4611: Mu'adh taught that a wise man's words are always right.",
    expert: "Mu'adh told Yazid that a scholar cannot say a word of error.",
    superHard: "Mu'adh said everything a learned man says is the truth.",
    extreme: "Yazid was told by Mu'adh to accept every word of a scholar."
  },
  // Siyar 1/457-461, Tirmidhi 3804 and Bukhari 128: his last days.
  "Siyar 1/457: whom did Abu Ubaydah leave in his place?": {
    answer: "Mu'adh ibn Jabal",
    harder: ["Istakhlafa ____: whom did Abu Ubaydah name?", "Khalid ibn al-Walid", "Amr ibn al-As", "Bilal"],
    expert: ["Struck in the plague, the trustworthy one of the ummah handed the people to whom?", "Yazid ibn Abi Sufyan", "Shurahbil ibn Hasanah", "Abu ad-Darda"],
    superHard: ["Umm Salamah reports who led after Abu Ubaydah in Sham. Who?", "Salman", "Ibn Mas'ud", "Abu Musa"],
    extreme: ["The scholar of halal and haram took Abu Ubaydah's place. Who?", "Ubayy ibn Ka'b", "Zayd ibn Thabit", "Sa'd ibn Abi Waqqas"]
  },
  "In which plague was Abu Ubaydah struck?": {
    answer: "The plague of Amwas",
    harder: ["Siyar 1/457: fi ta'un ____: which plague?", "The plague of Kufa", "The plague of Yemen", "The plague of Makkah"],
    expert: ["The plague named after a place in Sham near Jerusalem. Which?", "The plague of Egypt", "The plague of Persia", "The plague of Madinah"],
    superHard: ["Abu Ubaydah and many in the army of Sham died in which plague?", "The plague of Basra", "The plague of Ta'if", "The plague of Khaybar"],
    extreme: ["Which plague brought Mu'adh to lead the people?", "The plague of Iraq", "The plague of Hijaz", "The plague of Rome"]
  },
  "Abu Ubaydah left Khalid ibn al-Walid in his place.": {
    answer: "False",
    harder: "Siyar 1/457: struck by the plague, Abu Ubaydah handed command to Khalid.",
    expert: "Umm Salamah says Khalid took Abu Ubaydah's place in the plague.",
    superHard: "In the plague of Amwas, Abu Ubaydah named Khalid to lead after him.",
    extreme: "Abu Ubaydah's successor in Sham was Khalid ibn al-Walid."
  },
  "Tirmidhi 3804: what did Mu'adh say knowledge and faith are?": {
    answer: "In their place for whoever seeks them",
    harder: ["Al-ilmu wal-imanu makanuhuma: what did he mean?", "Gone with the Prophet ﷺ", "Only for the old", "Only in Madinah"],
    expert: ["Dying, Mu'adh comforted those who feared knowledge would end. How?", "It ends with him", "It is in Yemen only", "It is in books only"],
    superHard: ["Man ibtaghahuma wajadahuma: what are knowledge and faith?", "Lost forever", "Only for Quraysh", "Hidden from the young"],
    extreme: ["Mu'adh said it three times at his death. What of knowledge and faith?", "They need a king", "They belong to the rich", "They are for later"]
  },
  "How many times did Mu'adh say it?": {
    answer: "Three",
    harder: ["Tirmidhi 3804: qala dhalika ____ marrat: how many?", "Once", "Seven", "Ten"],
    expert: ["Knowledge and faith are in their place: how often did he repeat it?", "Twice", "Five", "Four"],
    superHard: ["Sitting up to advise them, Mu'adh repeated his words how many times?", "Six", "Nine", "Twelve"],
    extreme: ["Yazid ibn Umayrah counts how many times Mu'adh said it?", "Eight", "Forty", "Seventy"]
  },
  "Who was NOT one of the four Mu'adh named?": {
    answer: "Abu Hurayrah",
    harder: ["Tirmidhi 3804: seek knowledge from four. Who was not among them?", "Abu ad-Darda", "Salman al-Farisi", "Abdullah ibn Salam"],
    expert: ["Mu'adh's four teachers for after him: which name is not one?", "Abdullah ibn Mas'ud", "Uwaymir Abu ad-Darda", "Salman al-Farisi"],
    superHard: ["One was once a Jew, one a Persian. Which name was not among the four?", "Abdullah ibn Salam", "Abdullah ibn Mas'ud", "Abu ad-Darda"],
    extreme: ["Which of these did Mu'adh not name at his death?", "Salman al-Farisi", "Abdullah ibn Salam", "Abdullah ibn Mas'ud"]
  },
  "What did Mu'adh ask first when they asked his advice?": {
    answer: "Sit me up",
    harder: ["Tirmidhi 3804: ajlisuni: what did he ask?", "Bring water", "Call Umar", "Leave me"],
    expert: ["Too weak to lie and teach, Mu'adh asked what?", "Carry me to the mosque", "Bring my sword", "Bring my son"],
    superHard: ["Before his last advice, what did dying Mu'adh say?", "Open the door", "Light a lamp", "Read to me"],
    extreme: ["Asked: advise us, Abu Abd ar-Rahman. His first words?", "Wait for tomorrow", "I have nothing", "Ask Abu Ubaydah"]
  },
  "Mu'adh named Ibn Mas'ud among the four.": {
    answer: "True",
    harder: "Tirmidhi 3804: Abdullah ibn Mas'ud is one of the four Mu'adh named.",
    expert: "Dying, Mu'adh sent seekers of knowledge to Ibn Mas'ud among others.",
    superHard: "Ibn Mas'ud of Kufa was among those Mu'adh said to learn from.",
    extreme: "With Abu ad-Darda, Salman and Ibn Salam, Mu'adh named Ibn Mas'ud."
  },
  "Bukhari 128: how many times did he ﷺ call Mu'adh?": {
    answer: "Three",
    harder: ["Ya Mu'adh ... thalathan: how many calls?", "Once", "Five", "Seven"],
    expert: ["Labbayk wa sa'dayk: how many times did Mu'adh answer?", "Twice", "Four", "Ten"],
    superHard: ["To make him listen, he ﷺ called Mu'adh's name how often?", "Six", "Nine", "Seventy"],
    extreme: ["Anas reports the calls before the good news. How many?", "Eight", "Twelve", "Forty"]
  },
  "How did Mu'adh answer each call?": {
    answer: "Labbayk wa sa'dayk",
    harder: ["Bukhari 128: Mu'adh answered with what words?", "Wait a moment", "Who is calling?", "I am busy"],
    expert: ["Here I am, at your service: Mu'adh's answer in Arabic was what?", "Assalamu alaykum", "Alhamdulillah", "Insha'Allah"],
    superHard: ["Riding behind him ﷺ, Mu'adh replied to his name how?", "Subhan Allah", "Allahu akbar", "Bismillah"],
    extreme: ["The answer of a ready student: which words did Mu'adh say?", "Na'am, ya akhi", "Ma sha'a Allah", "Astaghfirullah"]
  },
  "When did Mu'adh tell the hadith of the ride to the people?": {
    answer: "Just before his death",
    harder: ["Bukhari 128: inda mawtihi: when did he tell it?", "The same day", "At Badr", "On reaching Yemen"],
    expert: ["Mu'adh kept the hadith back for years. When did he finally tell it?", "At the Farewell Hajj", "In the time of Abu Bakr", "At al-Jabiyah"],
    superHard: ["Told he should not spread it, when did Mu'adh speak of it?", "Never", "On the road to Tabuk", "When he was eighteen"],
    extreme: ["Anas says Mu'adh told the people at what time?", "After Umar asked him", "At his wedding", "When he left Yemen"]
  },
  "Why did Mu'adh tell it at last?": {
    answer: "He feared the sin of hiding knowledge",
    harder: ["Bukhari 128: ta'aththuman: why did he tell it?", "He forgot it before", "Umar ordered him", "He wanted fame"],
    expert: ["Held back at first, why did Mu'adh then tell the hadith?", "The people begged him", "He found it written", "It was abrogated"],
    superHard: ["Mu'adh feared one sin at his death. Which?", "Missing a prayer", "Owing a debt", "Leaving Madinah"],
    extreme: ["Why speak on his deathbed of what he had kept back?", "To win an argument", "For a reward of gold", "To please his tribe"]
  },
  "Who does Allah keep from the Fire, in Bukhari 128?": {
    answer: "Whoever testifies sincerely to the shahadah",
    harder: ["Bukhari 128: sidqan min qalbih: who is kept from the Fire?", "Whoever is born an Arab", "Whoever is rich", "Whoever lives in Madinah"],
    expert: ["The good news Mu'adh held back: who is saved from the Fire?", "Whoever fasts once", "Whoever travels to Makkah", "Whoever is of Quraysh"],
    superHard: ["Truly from the heart, not only the tongue: who is kept from the Fire?", "Whoever is the son of a Muslim", "Whoever has many children", "Whoever builds a mosque"],
    extreme: ["Anas's report on Mu'adh's ride: who does Allah keep from the Fire?", "Whoever is a scholar", "Whoever fights once", "Whoever is old"]
  },
  "Siyar 1/461: where did Mu'adh die, says Damrah?": {
    answer: "Qusayr Khalid in al-Urdunn",
    harder: ["Tuwuffiya Mu'adh bi-____ min al-Urdunn: where?", "Madinah", "Sana'a in Yemen", "Kufa"],
    expert: ["Mu'adh died in Sham, in the land of al-Urdunn. At which place?", "Damascus", "Hims", "Jerusalem"],
    superHard: ["Damrah ibn Rabi'ah names the place of Mu'adh's death. Where?", "Al-Jabiyah", "Amwas", "Gaza"],
    extreme: ["Not in Hims where he taught: where did Mu'adh die?", "Makkah", "Ta'if", "Basra"]
  },
  "In which year did Mu'adh die, say Ibn Ishaq and al-Fallas?": {
    answer: "18",
    harder: ["Siyar 1/461: sanata thaman ashrah: which year?", "8", "28", "40"],
    expert: ["Al-Waqidi agrees with Ibn Ishaq on his death year. Which?", "10", "13", "35"],
    superHard: ["Yazid ibn Ubaydah says seventeen. Ibn Ishaq says which year?", "11", "23", "32"],
    extreme: ["In the year of the plague under Umar, Mu'adh died. Which year, says al-Fallas?", "15", "21", "30"]
  },
  "How old was Mu'adh at death, says Sa'id ibn al-Musayyib?": {
    answer: "Thirty-three or thirty-four",
    harder: ["Siyar 1/460: ibn thalath aw arba' wa thalathin: what age?", "Sixty", "Seventy-three", "Fifty"],
    expert: ["Sa'id ibn al-Musayyib gives Mu'adh's age at death. Which?", "Forty-five", "Twenty", "Sixty-three"],
    superHard: ["A young scholar when he died: how old, by Ibn al-Musayyib's report?", "Fifty-five", "Seventy", "Forty"],
    extreme: ["Ibn al-Musayyib gives a young age for his death. Which?", "Eighty", "Sixty-five", "Twenty-five"]
  },
  "Every report gives Mu'adh's age at death as the same number.": {
    answer: "False",
    harder: "Siyar 1/460: all the reports agree on the age at which Mu'adh died.",
    expert: "Adh-Dhahabi gives only one age for Mu'adh's death, with no other view.",
    superHard: "No one differed about how old Mu'adh was when he died.",
    extreme: "Sa'id ibn al-Musayyib and the others give one and the same age for Mu'adh."
  },
  "Siyar 1/460: Mu'adh is ahead of whom, said Malik?": {
    answer: "The scholars",
    harder: ["Huwa amam al-____ ratwah: ahead of whom?", "The riders", "The traders", "The poets"],
    expert: ["Yahya ibn Bukayr heard Malik say Mu'adh is ahead of which people?", "The kings", "The soldiers", "The judges of Iraq"],
    superHard: ["Malik placed Mu'adh before which group by a stone's throw?", "The orators", "The governors", "The readers of Iraq"],
    extreme: ["The imam of Madinah said Mu'adh leads which people?", "The merchants", "The fighters", "The builders"]
  },
  "By how far is he ahead, said Malik?": {
    answer: "A stone's throw",
    harder: ["Siyar 1/460: ratwah: how far?", "A day's ride", "A mile", "A finger's width"],
    expert: ["Malik's word for the distance is ratwah. What is it?", "A spear's length", "A step", "A night's walk"],
    superHard: ["Ahead of the scholars by what, said Malik?", "A head", "A year", "A lifetime"],
    extreme: ["The distance Mu'adh leads by, says Malik: what?", "An arrow's shot", "A camel's length", "A door's width"]
  },
  "Which Imam called Mu'adh ahead of the scholars?": {
    answer: "Malik",
    harder: ["Siyar 1/460: Yahya ibn Bukayr heard which imam?", "Ahmad", "Ash-Shafi'i", "Al-Bukhari"],
    expert: ["The imam of Madinah who wrote al-Muwatta said it. Who?", "Abu Hanifah", "Sufyan ath-Thawri", "Al-Awza'i"],
    superHard: ["Which great imam said Mu'adh leads the scholars by a stone's throw?", "Ibn Taymiyyah", "Muslim", "At-Tirmidhi"],
    extreme: ["Yahya ibn Bukayr, a student of his, reports it. Which imam?", "Al-Layth", "Ibn al-Mubarak", "Abu Yusuf"]
  },
  "Malik counted Mu'adh among the scholars, and ahead of them.": {
    answer: "True",
    harder: "Siyar 1/460: Malik said Mu'adh is ahead of the scholars by a stone's throw.",
    expert: "Imam Malik placed Mu'adh at the front of the scholars.",
    superHard: "Malik's word on Mu'adh: ahead of the scholars by a ratwah.",
    extreme: "Yahya ibn Bukayr heard Malik put Mu'adh before the scholars."
  },
  // Ammar ibn Yasir. His life in order: Siyar A'lam an-Nubala 1/406-427 and the hadith books.
  // Siyar 1/406-411: his family, the torture years and the heart at rest.
  "What was Ammar's kunya?": {
    answer: "Abu al-Yaqzan",
    harder: ["Siyar 1/406: adh-Dhahabi gives Ammar which kunya?", "Abu Turab", "Abu Hafs", "Abu Muhammad"],
    expert: ["Al-Yaqzan means the wide-awake one. Which kunya was Ammar's?", "Abu an-Nur", "Abu al-Fadl", "Abu Ishaq"],
    superHard: ["Abu Wa'il called out to him after a short khutbah by which kunya?", "Abu Sa'id", "Abu Musa", "Abu Talhah"],
    extreme: ["The son of Sumayyah was known by which kunya?", "Abu Hamzah", "Abu Umarah", "Abu Ayyub"]
  },
  "Ammar was the freed client of which clan of Quraysh?": {
    answer: "Banu Makhzum",
    harder: ["Siyar 1/406: mawla bani ____: whose client was Ammar?", "Banu Taym", "Banu Adi", "Banu Asad"],
    expert: ["Abu Jahl and Khalid were of the clan whose client Ammar was. Which?", "Banu Abd Shams", "Banu Nawfal", "Banu Sahm"],
    superHard: ["Sumayyah too was a freed slave of which clan?", "Banu Jumah", "Banu Amir", "Banu Zuhrah"],
    extreme: ["Abu Hudhayfah ibn al-Mughirah, who freed Ammar, was of which clan?", "Banu Hashim", "Banu Umayyah", "Banu Muttalib"]
  },
  "Why did Ammar's father Yasir first come to Makkah?": {
    answer: "To look for a lost brother",
    harder: ["Siyar 1/407: yatlubuna akhan lahum: why did Yasir and his brothers come?", "To sell horses", "To join a war", "To learn to read"],
    expert: ["Yasir, al-Harith and Malik came from Yemen. What were they after?", "To find water", "To marry in Makkah", "To flee a famine"],
    superHard: ["Two brothers went home; Yasir stayed. What had brought all three?", "A dream", "A trade deal", "A debt to pay"],
    extreme: ["A search that ended with Yasir staying in Makkah: what were they searching for?", "A lost camel", "A buried treasure", "A teacher"]
  },
  "Who freed the baby Ammar?": {
    answer: "Abu Hudhayfah ibn al-Mughirah",
    harder: ["Siyar 1/407: fa-a'taqahu ____: who freed him?", "Umayyah ibn Khalaf", "Abu Sufyan", "Al-Walid ibn al-Mughirah"],
    expert: ["Yasir's ally married him to his slave girl Sumayyah, then freed their son. Who?", "Abu Talib", "Abu Lahab", "Utbah"],
    superHard: ["The man of Makhzum whom Yasir took as ally: who freed Ammar?", "Hisham ibn al-Mughirah", "Abu Jahl", "Ikrimah"],
    extreme: ["Sumayyah's master, who freed her son, was who?", "Abdullah ibn Jud'an", "Al-As ibn Wa'il", "Abu Bakr"]
  },
  "Ammar's father, mother and brother Abdullah all became Muslim.": {
    answer: "True",
    harder: "Siyar 1/407: Ammar, his parents and his brother Abdullah became Muslim.",
    expert: "When Islam came, Yasir, Sumayyah and both their sons became Muslim.",
    superHard: "Ibn Sa'd: the whole house of Yasir answered the call of Islam.",
    extreme: "Ammar's brother Abdullah became Muslim with him and their parents."
  },
  "Ibn Mas'ud counts the first to show their Islam openly. How many?": {
    answer: "Seven",
    harder: ["Siyar 1/409: sab'ah: how many showed their Islam first?", "Five", "Ten", "Two"],
    expert: ["The Prophet ﷺ, Abu Bakr, Ammar, Sumayyah, Suhayb, Bilal and al-Miqdad: how many?", "Six", "Eight", "Nine"],
    superHard: ["Ammar and his mother were in the first group to show Islam. How big was it?", "Four", "Twelve", "Twenty"],
    extreme: ["Zirr from Ibn Mas'ud: the first to make their Islam known numbered what?", "Three", "Forty", "Seventy"]
  },
  "Through whom did Allah guard Abu Bakr in those days?": {
    answer: "His people",
    harder: ["Siyar 1/409: fa-mana'ahu Allah bi-qawmih: whom does it mean?", "His slaves", "His trade", "His poetry"],
    expert: ["The Prophet ﷺ was guarded by his uncle. And Abu Bakr?", "His sons", "His camels", "His house"],
    superHard: ["Why was Abu Bakr spared the iron armor in the sun?", "He hid in a cave", "He paid the idolaters", "He left for Abyssinia"],
    extreme: ["Of the first seven, two were guarded. Abu Bakr was guarded through whom?", "His wife", "His teacher", "The king"]
  },
  "What did the idolaters put on Ammar and the others?": {
    answer: "Iron armor",
    harder: ["Siyar 1/409: adra' al-hadid: what were they dressed in?", "Leather sacks", "Wool cloaks", "Silk robes"],
    expert: ["Left in the sun, the first Muslims wore what the idolaters put on them. What?", "Crowns of thorns", "Masks", "Heavy turbans"],
    superHard: ["What made the heat of the sun worse for Ammar and the others?", "Salt on their skin", "Chains of silver", "Tar on their feet"],
    extreme: ["The idolaters dressed the weak Muslims in metal. What metal?", "Gold", "Copper", "Tin"]
  },
  "Where were they left in their iron armor?": {
    answer: "In the sun",
    harder: ["Siyar 1/409: wa saffaduhum fi ash-____: where?", "In the shade", "In the sea", "In the dark"],
    expert: ["Bound in iron armor, the first Muslims were left out where?", "In a pit", "In the snow", "In a tent"],
    superHard: ["The idolaters bound them where the heat was worst. Where?", "By the Ka'bah door", "In a cellar", "Under a tree"],
    extreme: ["The punishment of the iron armor came from what?", "The cold night", "Hunger only", "Smoke"]
  },
  "Allah guarded the Prophet ﷺ from that harm through his uncle.": {
    answer: "True",
    harder: "Siyar 1/409: fa-mana'ahu Allah bi-ammih, of the Messenger ﷺ.",
    expert: "Of the first seven, the Prophet ﷺ was guarded through his uncle.",
    superHard: "His uncle's place in Quraysh kept the iron armor from the Prophet ﷺ.",
    extreme: "Ibn Mas'ud: the Messenger ﷺ was guarded by his uncle, Abu Bakr by his people."
  },
  "Mujahid: who was the first woman martyr in Islam?": {
    answer: "Sumayyah",
    harder: ["Siyar 1/409: fa-kanat awwala shahidah: who was she?", "Khawlah", "Umm Sulaym", "Hafsah"],
    expert: ["Ammar's mother was killed by Abu Jahl. Who was she?", "Barakah", "Fatimah", "Asma"],
    superHard: ["Mujahid names the first shahidah of Islam. Who?", "Umm Haram", "Nusaybah", "Umm Kulthum"],
    extreme: ["The first of all women to die for Islam was the mother of whom?", "Bilal", "Suhayb", "Khabbab"]
  },
  "Who killed Ammar's mother Sumayyah?": {
    answer: "Abu Jahl",
    harder: ["Siyar 1/409: fa-ja'a ____ yashtumu Sumayyah: who came?", "Abu Sufyan", "Al-Walid", "Shaybah"],
    expert: ["Mujahid names the man who cursed Sumayyah and killed her. Who?", "Abu Talib", "Umayyah", "Al-Mughirah"],
    superHard: ["The man of Makhzum who killed the first woman martyr: who?", "Khalid", "Hisham", "Ikrimah"],
    extreme: ["Later killed at Badr, he had killed Sumayyah in Makkah. Who?", "Utbah", "Al-As", "Nadr"]
  },
  "Siyar 1/409: what weapon did Abu Jahl use on Sumayyah?": {
    answer: "His spear",
    harder: ["Siyar 1/409: yat'unu bi-harbatihi: with what?", "A dagger", "A stick", "A whip"],
    expert: ["Mujahid: Abu Jahl struck at her with what?", "A bow", "A club", "A stone"],
    superHard: ["The weapon that made Sumayyah the first martyr: what?", "A sword", "An axe", "Fire"],
    extreme: ["Harbah is the weapon Abu Jahl used. What is it?", "A shield", "A rope", "An arrow"]
  },
  "Umar ibn al-Hakam: Ammar was made to suffer until what?": {
    answer: "He did not know what he was saying",
    harder: ["Siyar 1/409: hatta la yadri ma yaqul: until what?", "He could not walk", "He could not see", "He forgot his name"],
    expert: ["Ammar and Suhayb were punished in Makkah until what?", "They ran away", "They fainted for days", "They lost their wealth"],
    superHard: ["The pain grew so great for Ammar that he reached what state?", "He fell asleep", "He became deaf", "He lost his teeth"],
    extreme: ["Umar ibn al-Hakam tells how far Ammar's suffering went. How far?", "He wept all night", "He could not eat", "He left his family"]
  },
  "Sumayyah gave up Islam when they harmed her.": {
    answer: "False",
    harder: "Siyar 1/409: Sumayyah left Islam before Abu Jahl struck her.",
    expert: "The first woman martyr turned back from her faith at the end.",
    superHard: "Mujahid says Sumayyah agreed to their gods to save her life.",
    extreme: "Abu Jahl spared Sumayyah because she gave up Islam."
  },
  "Asked how he found his heart, what did Ammar say?": {
    answer: "At rest with faith",
    harder: ["Siyar 1/411: mutma'innun bil-iman: what was his heart?", "Broken with shame", "Hard with anger", "Lost in fear"],
    expert: ["Kayfa tajidu qalbak? What was Ammar's answer?", "Full of sorrow only", "Sick with doubt", "Cold and empty"],
    superHard: ["After the forced words, the Prophet ﷺ asked about his heart. Its state?", "Ready to leave", "Turned to their gods", "Weak and wavering"],
    extreme: ["16:106 excuses the one whose heart is how?", "Angry at the forcer", "Sorry for nothing", "Not sure"]
  },
  "If they forced him again, what did he ﷺ tell Ammar?": {
    answer: "Then do it again",
    harder: ["Siyar 1/411: fa-in adu fa-____: what?", "Flee", "Fight", "Hide"],
    expert: ["Ammar feared for his words. What leave did he ﷺ give him?", "Never speak again", "Pay a fine", "Fast three days"],
    superHard: ["What was Ammar allowed if the idolaters forced him once more?", "To curse them back", "To leave Islam", "To stay in Makkah forever"],
    extreme: ["The Prophet ﷺ wiped away Ammar's fear. What did he tell him?", "Go to Abyssinia", "Stay silent forever", "Fight to the death"]
  },
  "Qatadah: which words of the Quran came down about Ammar?": {
    answer: "Except one who is forced",
    harder: ["Siyar 1/411: nazalat fi Ammar: which words, says Qatadah?", "Those who give in charity", "When the help of Allah comes", "Say: He is Allah, One"],
    expert: ["Part of 16:106 came down about Ammar, says Qatadah. Which part?", "Truly with hardship is ease", "Read in the name of your Lord", "Woe to the defrauders"],
    superHard: ["Which words excuse the forced believer and came about Ammar?", "Fight in the way of Allah", "Allah is with the patient", "Those who believe and do good"],
    extreme: ["Illa man ukriha: what does it mean?", "Except one who repents", "Except one who travels", "Except one who forgets"]
  },
  "In 16:106, whose words of disbelief are not held against him?": {
    answer: "One forced, his heart at rest in faith",
    harder: ["Quran 16:106: who is excused for words of disbelief?", "One who is very old", "One who is a child", "One who is far from home"],
    expert: ["Allah's anger is on those who open their hearts to disbelief. Who is spared?", "One who is rich", "One who is sick", "One who is a poet"],
    superHard: ["Ammar was forced, but his heart was firm. Whom does 16:106 excuse?", "One who says it for money", "One who says it twice", "One who is not sure"],
    extreme: ["16:106 makes one exception for words of disbelief. Which?", "Words said in a dream", "Words said at sea", "Words said in Ramadan"]
  },
  "Ammar left Islam when he was forced to speak.": {
    answer: "False",
    harder: "Siyar 1/411: Ammar's heart turned from faith when they forced him.",
    expert: "Because he spoke the forced words, Ammar was no longer Muslim.",
    superHard: "Qatadah says 16:106 came to blame Ammar for his words.",
    extreme: "The Prophet ﷺ told Ammar to make his Islam new after the forced words."
  },
  "Ibn Majah 4128: the ayah came down about how many, says Sa'd?": {
    answer: "Six",
    harder: ["Ibn Majah 4128: nazalat fina sittah: how many?", "Four", "Eight", "Twelve"],
    expert: ["Sa'd, Ibn Mas'ud, Suhayb, Ammar, al-Miqdad, Bilal: how many in all?", "Five", "Seven", "Nine"],
    superHard: ["Quraysh wanted the poor believers sent away. Sa'd counts how many?", "Three", "Forty", "Seventy"],
    extreme: ["Sa'd ibn Abi Waqqas names the believers 6:52 defended. How many?", "Two", "Ten", "Twenty"]
  },
  "Which of these was NOT among the six Sa'd named?": {
    answer: "Abu Bakr",
    harder: ["Ibn Majah 4128: which one is not in Sa'd's list?", "Ibn Mas'ud", "Al-Miqdad", "Sa'd himself"],
    expert: ["Quraysh did not want to sit with six. Which man was not one of them?", "Ammar", "Bilal", "Suhayb"],
    superHard: ["6:52 came about six weak believers. Who was not among them?", "Al-Miqdad", "Ibn Mas'ud", "Ammar"],
    extreme: ["One of these was a chief of Quraysh, not one of the six. Who?", "Bilal", "Suhayb", "Sa'd"]
  },
  "What did Quraysh want him ﷺ to do with the six?": {
    answer: "Send them away",
    harder: ["Ibn Majah 4128: utrudhum: what did Quraysh ask?", "Feed them", "Honor them", "Marry them"],
    expert: ["We do not want to sit with them. What did Quraysh ask next?", "Teach them", "Free them", "Pay them"],
    superHard: ["The chiefs would not sit with the poor believers. What did they want?", "Make them leaders", "Seat them first", "Give them gifts"],
    extreme: ["Allah answered with 6:52. What had Quraysh asked for?", "A new prophet", "Gold", "A sign from the sky"]
  },
  "Morning and evening, what were those believers seeking?": {
    answer: "His Face",
    harder: ["Quran 6:52: yuriduna wajhah: what did they seek?", "Glory", "Gold", "Revenge"],
    expert: ["They call on their Lord at dawn and evening. For what?", "Rain", "Power", "Praise from men"],
    superHard: ["Allah describes the six as seeking what?", "Land", "Fame", "A leader"],
    extreme: ["Those Quraysh scorned were seeking only what?", "Food", "Freedom", "Wealth"]
  },
  "Allah told him ﷺ to keep the poor believers near.": {
    answer: "True",
    harder: "Ibn Majah 4128: Allah revealed: do not send away those who call on their Lord.",
    expert: "6:52 told him ﷺ not to send away Ammar and the others.",
    superHard: "Sa'd says Allah defended the six with an ayah.",
    extreme: "Quraysh asked for the poor believers to go, and Allah said no."
  },
  "Bukhari 3924: who came to Madinah with Ammar?": {
    answer: "Bilal",
    harder: ["Bukhari 3924: thumma ja'ana Ammar wa ____: who?", "Umar", "Uthman", "Ali"],
    expert: ["After Mus'ab and Ibn Umm Maktum came Ammar and whom?", "Abu Bakr", "Hamzah", "Zayd"],
    superHard: ["Ammar arrived with the son of Rabah. Who was he?", "Ibn Umm Maktum", "Sa'd", "Mus'ab"],
    extreme: ["Ammar's partner on the road to Madinah, in Bukhari 3924?", "Suhayb", "Khabbab", "Al-Miqdad"]
  },
  "Al-Bara: who reached Madinah before Ammar?": {
    answer: "Mus'ab and Ibn Umm Maktum",
    harder: ["Bukhari 3924: the first to come to us were whom?", "Abu Bakr and Umar", "Bilal and Sa'd", "Uthman and Ruqayyah"],
    expert: ["The two teachers who came first, before Ammar and Bilal: who?", "Ali and Fatimah", "Zayd and Usamah", "Ja'far and Asma"],
    superHard: ["Ammar came third and fourth with Bilal. Who came first?", "Hamzah and Zayd", "Talhah and az-Zubayr", "Umar and his twenty"],
    extreme: ["Al-Bara ibn Azib names the first two to come. Who?", "Salman and Abu Dharr", "Khalid and Amr", "Abu Ubaydah and Mu'adh"]
  },
  "Ammar was among the very last to reach Madinah.": {
    answer: "False",
    harder: "Bukhari 3924: Ammar came last of all, after Umar.",
    expert: "Al-Bara says Ammar reached Madinah after everyone else.",
    superHard: "Ammar stayed in Makkah until the conquest.",
    extreme: "Mus'ab and Ibn Umm Maktum came after Ammar and Bilal."
  },
  // Madinah: the mosque, his faith and his narrations.
  "Bukhari 447: how many bricks did Ammar carry at a time?": {
    answer: "Two",
    harder: ["Bukhari 447: Ammar carried labinatayn: how many?", "Three", "Five", "Six"],
    expert: ["Abu Sa'id carried one brick at a time. Ammar carried how many?", "One", "Seven", "Twelve"],
    superHard: ["Building the mosque, Ammar did double the work of others. How many bricks a trip?", "Four", "Eight", "Ten"],
    extreme: ["The dust lay thick on Ammar, for each trip he carried how many?", "Half of one", "Nine", "Twenty"]
  },
  "What did he ﷺ do when he saw the dusty Ammar?": {
    answer: "Wiped the dust off him",
    harder: ["Bukhari 447: what did he ﷺ start doing to Ammar's body?", "Pouring water on it", "Covering it with a cloak", "Rubbing it with oil"],
    expert: ["Seeing him covered in dust, how did he ﷺ show his care for Ammar?", "Gave him his own cloak", "Took his bricks", "Made him sit in the shade"],
    superHard: ["Before speaking of Ammar's future, he ﷺ did what with his hand?", "Pointed to the sky", "Held his shoulder", "Took his bricks"],
    extreme: ["A kind act at the building of the mosque: what did he ﷺ do for Ammar?", "Fed him dates", "Sang a song", "Gave him a mule"]
  },
  "What were Ammar and the others building?": {
    answer: "The mosque",
    harder: ["Bukhari 447: Abu Sa'id was telling of the building of what?", "The house of Abu Ayyub", "A fort", "A market"],
    expert: ["Carrying bricks in Madinah, the Companions were raising what?", "A wall for the Jews", "A bridge", "A dam"],
    superHard: ["The work where Ammar carried two at a time: what was it?", "The well of Rumah", "The trench of the Ahzab", "The Ka'bah"],
    extreme: ["Ibn Abbas sent his son to Abu Sa'id, who told of building what?", "A school", "A tower", "A palace"]
  },
  "Ammar would call them to Paradise. To what would they call him?": {
    answer: "The Fire",
    harder: ["Bukhari 447: yad'unahu ila an-____: to what?", "The sea", "The city", "The mountain"],
    expert: ["He calls them to Paradise; what do they call him to, in Bukhari 447?", "Wealth", "Their tribe", "A truce"],
    superHard: ["Two calls in Bukhari 447: his to Paradise, and theirs to what?", "Prayer", "Peace", "A feast"],
    extreme: ["The Prophet ﷺ told of Ammar calling to Paradise and being called to what?", "Exile", "Silence", "Trade"]
  },
  "What did Ammar say when he heard it?": {
    answer: "I seek refuge with Allah from afflictions",
    harder: ["Bukhari 447: a'udhu billahi min al-fitan: what did Ammar say?", "Allah is enough for me", "Victory is near", "Glory be to Allah"],
    expert: ["Told of his end, Ammar asked Allah for protection from what?", "From hunger", "From the cold", "From poverty"],
    superHard: ["Ammar's reply in Bukhari 447 was a prayer. What was it?", "Forgive my sins", "Give me a son", "Grant me Makkah"],
    extreme: ["Not a question, but a dua: what did Ammar say?", "Make me a martyr soon", "Make me rich", "Keep me young"]
  },
  "Abu Sa'id carried two bricks at a time, like Ammar.": {
    answer: "False",
    harder: "Bukhari 447: Abu Sa'id says he too carried two bricks at a time.",
    expert: "Everyone at the mosque carried two bricks, Ammar like the rest.",
    superHard: "Abu Sa'id matched Ammar brick for brick.",
    extreme: "Ammar carried one brick, and Abu Sa'id two."
  },
  "Nasa'i 5007: what is Ammar's heart filled with?": {
    answer: "Faith",
    harder: ["Nasa'i 5007: mali'a ____: what was Ammar filled with?", "Knowledge", "Joy", "Sorrow"],
    expert: ["One of the Companions tells what the Prophet ﷺ said Ammar was full of. What?", "Courage", "Patience", "Strength"],
    superHard: ["Amr ibn Shurahbil reports Ammar's heart overflowed with what?", "Love of Madinah", "Poetry", "Hope"],
    extreme: ["Ali and the Prophet ﷺ both said Ammar is filled with what?", "Wisdom", "Light", "Mercy"]
  },
  "Ibn Majah 147: how far does Ammar's faith reach?": {
    answer: "To the top of his bones",
    harder: ["Ibn Majah 147: ila mushashih: to where?", "To his eyes", "To his hair", "To his heart only"],
    expert: ["Mushash are the tops of the bones. What reaches there in Ammar?", "His blood", "His strength", "His fear"],
    superHard: ["Filled with faith ila mushashihi: how deep is that?", "Skin deep", "To his tongue", "To his words"],
    extreme: ["Ali quoted him ﷺ: Ammar is filled with faith to where?", "To his chest", "To his knees", "To his lips"]
  },
  "Who welcomed Ammar as the good and purified one in Ibn Majah 147?": {
    answer: "Ali",
    harder: ["Ibn Majah 147: Ammar entered upon whom, who greeted him so?", "Hasan", "Talhah", "Az-Zubayr"],
    expert: ["Hani ibn Hani saw Ammar come in to whom?", "Umar", "Sa'd", "Abu Musa"],
    superHard: ["Marhaban bit-tayyib al-mutayyab: who said it to Ammar, in Ibn Majah 147?", "Uthman", "Abu Bakr", "Khalid"],
    extreme: ["Who repeated the Prophet's ﷺ welcome of Ammar years later?", "Hudhayfah", "Salman", "Ibn Mas'ud"]
  },
  "Ammar's faith stayed only on his tongue.": {
    answer: "False",
    harder: "Ibn Majah 147: Ammar's faith was in his words but not his heart.",
    expert: "Nasa'i 5007 says Ammar had little faith.",
    superHard: "Ammar's faith did not reach his bones.",
    extreme: "The Prophet ﷺ warned that Ammar's faith was weak."
  },
  "Ibn Majah 148: offered two things, which did Ammar choose?": {
    answer: "The better of the two",
    harder: ["Ibn Majah 148: ikhtara ____ minhuma: which?", "The bigger", "The first", "The cheaper"],
    expert: ["Aishah: whenever two things were put before Ammar, he took which?", "The one with more money", "The quicker one", "The one Umar liked"],
    superHard: ["Ammar's sound choices: given two matters, which did he take?", "The harder for others", "The older way", "Neither"],
    extreme: ["The Prophet ﷺ praised Ammar's judgement. Between two, he chose which?", "The safer for himself", "The newer one", "The popular one"]
  },
  "Who reports in Ibn Majah 148 that Ammar chose the better?": {
    answer: "Aishah",
    harder: ["Ibn Majah 148: which Mother of the Believers reports it?", "Zaynab", "Sawdah", "Maymunah"],
    expert: ["Qalat ____: who said the Prophet ﷺ praised Ammar's choices?", "Fatimah", "Khadijah", "Umm Habibah"],
    superHard: ["The wife of the Prophet ﷺ who reports it is the daughter of Abu Bakr. Who?", "Asma", "Hafsah", "Ruqayyah"],
    extreme: ["Ibn Majah 148 comes through the Prophet's ﷺ wife. Which one?", "Umm Salamah", "Juwayriyah", "Safiyyah"]
  },
  "Ammar often chose the worse of two things.": {
    answer: "False",
    harder: "Ibn Majah 148: Ammar mostly took the worse of two things.",
    expert: "Aishah says Ammar could not choose well between two.",
    superHard: "Given two choices, Ammar always took the easier for himself, not the better.",
    extreme: "The Prophet ﷺ warned Ammar about his choices."
  },
  "Siyar 1/415: who had harsh words with Ammar, then made peace?": {
    answer: "Khalid ibn al-Walid",
    harder: ["Siyar 1/415: fa-aghlaztu lahu: who was harsh with Ammar?", "Abu Hurayrah", "Sa'd", "Ubayy"],
    expert: ["The man who later said: nothing was dearer to me than Ammar's pleasure. Who?", "Amr ibn al-As", "Abu Musa", "Talhah"],
    superHard: ["Alqamah reports from this commander that he quarrelled with Ammar. Who?", "Abu Ubaydah", "Az-Zubayr", "Hamzah"],
    extreme: ["The Sword of Allah once spoke harshly to Ammar. Who was he?", "Umar", "Ali", "Abu Sufyan"]
  },
  "Whoever is an enemy to Ammar: what did he ﷺ say of him?": {
    answer: "Allah is an enemy to him",
    harder: ["Siyar 1/415: man ada Ammaran ____: what?", "He is cursed", "He is no Muslim", "He must leave"],
    expert: ["Whoever hates Ammar, Allah hates him. And whoever is his enemy?", "He loses his deeds", "He must fast", "He is a liar"],
    superHard: ["Defending Ammar from Khalid, he ﷺ spoke of Allah and Ammar's enemy. What?", "Allah forgives him", "Allah tests him", "Allah ignores him"],
    extreme: ["Ammar complained to him ﷺ about Khalid. What warning followed?", "Pay Ammar a camel", "Leave Madinah", "Fast three days"]
  },
  "After that, what did Khalid want most?": {
    answer: "That Ammar be pleased with him",
    harder: ["Siyar 1/415: fa-ma shay'un ahabbu ilayya min ____: what?", "Victory", "Wealth", "A new sword"],
    expert: ["Khalid went out after the warning. What was dearest to him then?", "Leading an army", "Seeing Makkah", "His horse"],
    superHard: ["Khalid's heart changed. What did he now want above all?", "Umar's praise", "A higher post", "To win the argument"],
    extreme: ["Nothing was dearer to Khalid than one thing. What?", "Going home", "Silence", "Spoils"]
  },
  "How did it end when Khalid found Ammar?": {
    answer: "Ammar was pleased with him",
    harder: ["Siyar 1/415: fa-laqituhu fa-____: what happened?", "He turned away", "He wept", "He left"],
    expert: ["Khalid met Ammar after the warning. Ammar's answer?", "He asked for money", "He refused", "He took it to Umar"],
    superHard: ["The quarrel between Khalid and Ammar ended how?", "With a duel", "With a fine", "Never"],
    extreme: ["Khalid sought him out. What was Ammar's reply?", "Anger", "Silence", "A complaint"]
  },
  "Khalid stayed angry with Ammar all his life.": {
    answer: "False",
    harder: "Siyar 1/415: Khalid never made peace with Ammar.",
    expert: "Ammar refused to forgive Khalid.",
    superHard: "Khalid and Ammar did not speak again after their quarrel.",
    extreme: "Khalid cared nothing for Ammar's pleasure after the warning."
  },
  "Abu Dawud 4873: what will the two-faced person have?": {
    answer: "Two tongues of fire",
    harder: ["Abu Dawud 4873: lisanani min nar: what?", "Two faces of fire", "Two chains", "Two walls"],
    expert: ["Dhu wajhayn in this world gets what on the Day of Resurrection?", "Two shadows", "Two masks", "Two judges"],
    superHard: ["Ammar's narration: the man with two faces will have two of what?", "Books", "Scales", "Gates"],
    extreme: ["Two faces here, and on that Day two of what, made of fire?", "Hands", "Crowns", "Eyes"]
  },
  "When will the two-faced have two tongues of fire?": {
    answer: "On the Day of Resurrection",
    harder: ["Abu Dawud 4873: yawm al-qiyamah: when?", "At death", "In old age", "In Ramadan"],
    expert: ["Two faces in this world. When come the two tongues of fire?", "Tomorrow", "In ten years", "In this life"],
    superHard: ["The punishment of the two-faced is set for which day?", "Friday", "The Day of Arafah", "The day of his wedding"],
    extreme: ["In Ammar's narration, when is the two-faced repaid?", "Before he dies", "At the age of forty", "In the grave only"]
  },
  "Who narrates the two-faced hadith in Abu Dawud 4873?": {
    answer: "Ammar ibn Yasir",
    harder: ["Abu Dawud 4873: an Ammar: who is the narrator?", "Abu Musa", "Jabir", "Abu Sa'id"],
    expert: ["The son of Sumayyah narrates which warning?", "Abu Bakr", "Mu'adh", "Salman"],
    superHard: ["Abu al-Yaqzan narrates the two tongues of fire. Who is he?", "Abu Dharr", "Bilal", "Khabbab"],
    extreme: ["A man of few words narrates a warning about two faces. Who?", "Ibn Abbas", "Aishah", "Anas"]
  },
  "Being two-faced brings no warning in the hadith.": {
    answer: "False",
    harder: "Abu Dawud 4873: the two-faced person is forgiven on the Day of Resurrection.",
    expert: "Ammar's narration praises the man with two faces.",
    superHard: "Being two-faced is a small matter, says Abu Dawud 4873.",
    extreme: "The two-faced gets two tongues of light."
  },
  "Tirmidhi 686: what food was brought to Ammar?": {
    answer: "A roasted sheep",
    harder: ["Tirmidhi 686: shatin masliyyah: what was it?", "Boiled fish", "A loaf of barley", "A bowl of milk"],
    expert: ["Silah ibn Zufar was with Ammar when what was brought?", "Dates and water", "Honey", "Soup"],
    superHard: ["On the day of doubt a dish came to Ammar. What?", "Bread and oil", "Grapes", "Cheese"],
    extreme: ["Ammar said: eat. Eat what?", "Rice", "Figs", "Lentils"]
  },
  "Fasting the day of doubt disobeys whom, said Ammar?": {
    answer: "Abu al-Qasim ﷺ",
    harder: ["Tirmidhi 686: faqad asa ____: whom?", "His father", "The caliph", "His teacher"],
    expert: ["Ammar names the one disobeyed by his kunya. Who?", "Abu Bakr", "Abu Hafs", "Abu Turab"],
    superHard: ["Whoever fasts the day of doubt goes against whom?", "The judge", "Ibn Mas'ud", "His people"],
    extreme: ["Ammar named the Prophet ﷺ by which kunya?", "Abu al-Yaqzan", "Abu Turab", "Abu Hafs"]
  },
  "What did Ammar tell the people to do with the sheep?": {
    answer: "Eat",
    harder: ["Tirmidhi 686: Ammar said kulu: what does it mean?", "Wait", "Leave it", "Share it later"],
    expert: ["The day of doubt, a roasted sheep: Ammar's word to them?", "Fast", "Sell it", "Keep it for tomorrow"],
    superHard: ["One said: I am fasting. What had Ammar told them?", "Pray first", "Go home", "Bury it"],
    extreme: ["Ammar's one word when the sheep came?", "Pray", "Give it away", "Cover it"]
  },
  "Ammar praised the man who fasted on the day of doubt.": {
    answer: "False",
    harder: "Tirmidhi 686: Ammar said fasting the day of doubt is the best fast.",
    expert: "Ammar told the people to fast the day of doubt with that man.",
    superHard: "Ammar said the man who fasted had obeyed Abu al-Qasim ﷺ.",
    extreme: "Ammar left the sheep and fasted too."
  },
  "Ibn Majah 153: who had more right to Umar's seat than Khabbab?": {
    answer: "Ammar",
    harder: ["Ibn Majah 153: illa ____: except whom?", "Abu Bakr", "Salman", "Ibn Mas'ud"],
    expert: ["Umar told Khabbab: come near. Only one man had more right. Who?", "Abu Dharr", "Hudhayfah", "Ali"],
    superHard: ["Abu Layla al-Kindi heard Umar rank one man above Khabbab. Who?", "Bilal", "Suhayb", "Mus'ab"],
    extreme: ["Of those who suffered in Makkah, Umar put whom first?", "Khalid", "Uthman", "Talhah"]
  },
  "What did Khabbab show Umar?": {
    answer: "The marks of harm on his back",
    harder: ["Ibn Majah 153: athar ma adhabuhu: what did Khabbab show?", "His deed of land", "His sword", "His Quran"],
    expert: ["Seated near Umar, Khabbab uncovered what?", "A gift", "His chest wound from Badr", "A letter"],
    superHard: ["Khabbab let Umar see what the idolaters had done. What?", "His broken hand", "His empty house", "His debts"],
    extreme: ["What on Khabbab's back did Umar see?", "A tattoo", "A sack", "Writing"]
  },
  "Who left those marks on Khabbab?": {
    answer: "The idolaters",
    harder: ["Ibn Majah 153: who had left the marks on Khabbab's back?", "The Persians", "The Romans", "Robbers"],
    expert: ["Khabbab's marks came from his time in Makkah, from whom?", "The Jews of Madinah", "The hypocrites", "Bandits"],
    superHard: ["The marks Umar saw were left by whom?", "Wild animals", "A fall", "A battle with Rome"],
    extreme: ["Khabbab, like Ammar, was harmed by whom in Makkah?", "His own family only", "Slaves", "Travellers"]
  },
  "Umar told Khabbab to sit far away from him.": {
    answer: "False",
    harder: "Ibn Majah 153: Umar sent Khabbab to the back of the gathering.",
    expert: "Umar would not let Khabbab sit near him.",
    superHard: "Umar said Khabbab had less right to the seat than anyone.",
    extreme: "Khabbab sat far from Umar and showed him nothing."
  },
  // Siyar 1/422-427: governor of Kufa, his manners and his end.
  "In his letter, what did Umar send Ammar to Kufa as?": {
    answer: "Governor",
    harder: ["Siyar 1/422: ba'athtu ilaykum Ammar ____: as what?", "Imam of prayer", "Muezzin", "Scribe"],
    expert: ["Ibn Mas'ud was teacher. What was Ammar in Umar's letter?", "Judge of the market", "Army scout", "Treasurer"],
    superHard: ["Umar wrote: I have sent you Ammar as amir. What is that?", "Poet", "Guest", "Messenger"],
    extreme: ["Kufa got Ammar from Umar in which role?", "Collector of zakat", "Teacher of children", "Guard"]
  },
  "Who went with Ammar to Kufa as teacher and helper?": {
    answer: "Ibn Mas'ud",
    harder: ["Siyar 1/422: mu'alliman wa waziran: who was it?", "Sa'd", "Al-Mughirah", "Jarir"],
    expert: ["The other noble man of Badr in Umar's letter to Kufa: who?", "Abu Ubaydah", "Mu'adh", "Ubayy"],
    superHard: ["Ammar governed Kufa. Who taught it, in Umar's letter?", "Abu ad-Darda", "Zayd ibn Thabit", "Anas"],
    extreme: ["Umar sent a teacher with Ammar. The son of Umm Abd: who?", "Abu Hurayrah", "Salman", "Bilal"]
  },
  "Umar's letter calls Ammar and Ibn Mas'ud men of which battle?": {
    answer: "Badr",
    harder: ["Siyar 1/422: min ahl ____: which battle?", "Khaybar", "Mu'tah", "Yarmuk"],
    expert: ["The noblest battle, which both Ammar and Ibn Mas'ud were at: which?", "The Trench", "Hunayn", "Ta'if"],
    superHard: ["Umar says both are of the nujaba, of the people of which battle?", "Tabuk", "Nahawand", "Qadisiyyah"],
    extreme: ["Umar told Kufa its governor and teacher fought at which battle?", "Uhud", "The conquest of Makkah", "Al-Yamamah"]
  },
  "Umar told Kufa to listen to the two and obey.": {
    answer: "True",
    harder: "Siyar 1/422: fa-sma'u lahuma wa ati'u, Umar wrote of Ammar and Ibn Mas'ud.",
    expert: "Umar's letter asked Kufa to obey Ammar and Ibn Mas'ud.",
    superHard: "Umar told the people of Kufa to listen to their governor and teacher.",
    extreme: "Umar wrote: listen to them, obey, and follow them."
  },
  "Ibrahim: which surah did Ammar recite from the minbar on Fridays?": {
    answer: "Ya-Sin",
    harder: ["Siyar 1/422: yaqra'u yawm al-jumu'ah bi-____: which surah?", "Al-Fatihah", "Al-Ikhlas", "Al-Asr"],
    expert: ["On Fridays in Kufa, the governor recited which surah from the minbar?", "Al-Waqi'ah", "Taha", "Maryam"],
    superHard: ["Surah 36 was Ammar's Friday recitation. What is its name?", "Al-Furqan", "Fatir", "As-Saffat"],
    extreme: ["Ibrahim an-Nakha'i reports Ammar's Friday surah. Which?", "Al-Hadid", "Al-Jumu'ah", "Qaf"]
  },
  "Reciting When the sky splits open on the minbar, what did Ammar do?": {
    answer: "Came down and prostrated",
    harder: ["Siyar 1/422: fa-nazala fa-____: what did Ammar do?", "Sat down", "Wept", "Prayed two rak'ahs"],
    expert: ["Zirr saw Ammar reach the sajdah of surah 84 on the minbar. What then?", "He skipped it", "He bowed his head", "He finished the khutbah"],
    superHard: ["On the minbar, al-Inshiqaq led Ammar to do what?", "Raise his hands", "Stop the khutbah", "Call the adhan"],
    extreme: ["Zirr ibn Hubaysh saw the governor leave the minbar. Why?", "To greet a guest", "To end the prayer", "To drink water"]
  },
  "Which surah begins: when the sky splits open?": {
    answer: "Al-Inshiqaq",
    harder: ["Idha as-sama'u nshaqqat: which surah begins so?", "Al-Mutaffifin", "At-Tariq", "Al-Inshirah"],
    expert: ["Surah 84 begins with the sky splitting. Its name?", "Al-Qadr", "An-Naba", "Al-Fajr"],
    superHard: ["Ammar prostrated for a surah of the sky splitting. Which?", "Al-Qamar", "Ash-Shams", "Al-Layl"],
    extreme: ["Not al-Infitar, the sky cleft: which surah is the sky split open?", "An-Najm", "Al-Ghashiyah", "Abasa"]
  },
  "Ammar stayed on the minbar and did not prostrate.": {
    answer: "False",
    harder: "Siyar 1/422: Zirr saw Ammar recite al-Inshiqaq and keep speaking.",
    expert: "On the minbar, Ammar passed the sajdah of surah 84 without prostrating.",
    superHard: "Zirr says Ammar only nodded his head on the minbar.",
    extreme: "Ammar never recited al-Inshiqaq from the minbar."
  },
  "At Nahawand, whom did Ammar lead?": {
    answer: "The people of Kufa",
    harder: ["Siyar 1/422: wa alayhim Ammar: whom did he lead?", "The army of Egypt", "The Ansar", "Banu Tamim"],
    expert: ["Basra raided Nahawand, and help came led by Ammar. From where?", "Madinah", "Damascus", "Makkah"],
    superHard: ["Tariq ibn Shihab: Ammar headed the army that came to help. Of which city?", "Mosul", "Hims", "Ta'if"],
    extreme: ["The governor of Kufa led its people to which battle?", "Yarmuk", "Qadisiyyah", "Ajnadayn"]
  },
  "What did the man of Tamim call Ammar?": {
    answer: "You with the cut ear",
    harder: ["Siyar 1/422: ayyuha al-ajda': what does it mean?", "You stranger", "You coward", "You latecomer"],
    expert: ["Wanting to keep the spoils, a man of Tamim mocked Ammar how?", "You freed slave", "You old one", "You man of Kufa"],
    superHard: ["Al-ajda' means one with a cut-off ear. Who called Ammar that?", "A man of Kufa", "A Roman", "A Persian prince"],
    extreme: ["Mocking Ammar's ear, what name did the Basran use?", "You blind one", "You lame one", "You short one"]
  },
  "Why did Ammar call the cut one the best of his ears?": {
    answer: "It was struck with the Prophet ﷺ",
    harder: ["Siyar 1/422: fa-innaha usibat ma'a rasulillah: what does it mean?", "It heard the first adhan", "It was cut at Nahawand", "It never heard a lie"],
    expert: ["Khayr udhuniyya sababt: why was that ear the best?", "It heard more Quran", "It was the left one", "It was healed"],
    superHard: ["Ammar was proud of his cut ear. What made it the best?", "A gift from Umar", "It was lost in Persia", "It was never cut"],
    extreme: ["Mocked for his ear, what did Ammar say made it the best?", "It heard the Quran first", "It was cut at Badr by Abu Jahl", "It belonged to his mother"]
  },
  "Umar's ruling: who gets the spoils of a battle?": {
    answer: "Those who were at the battle",
    harder: ["Siyar 1/422: al-ghanimah li-man shahida al-____: for whom?", "The caliph alone", "The city that asked", "The first to write"],
    expert: ["Kufa or Basra? Umar wrote that the spoils go to whom?", "Only to Basra", "Only to the leaders", "To those who stayed home"],
    superHard: ["After Nahawand, Umar settled the dispute. Spoils are for whom?", "For the poor of Madinah", "For the governor", "For the oldest"],
    extreme: ["Umar's letter: whoever witnessed the fighting gets what?", "Nothing", "A smaller share", "Only a tenth"]
  },
  "The Muslims lost at Nahawand.": {
    answer: "False",
    harder: "Siyar 1/422: Kufa came to help at Nahawand, but the Muslims were beaten.",
    expert: "Tariq ibn Shihab says Nahawand was a defeat.",
    superHard: "Ammar's army came too late, and Nahawand was lost.",
    extreme: "There were no spoils at Nahawand, for the Muslims lost."
  },
  "Siyar 1/423: what did Ammar buy for a dirham?": {
    answer: "Animal fodder",
    harder: ["Siyar 1/423: ishtara qattan: what is qatt?", "Firewood", "Meat", "Salt"],
    expert: ["The governor of Kufa spent a dirham at the market on what?", "A cloak", "Ink", "Oil"],
    superHard: ["Abdullah ibn Abi al-Hudhayl saw Ammar buy what?", "Sandals", "Dates", "Wheat"],
    extreme: ["Ammar carried something cheap on his back. What?", "Water", "Stones", "Bricks"]
  },
  "How did Ammar take the fodder home?": {
    answer: "On his own back",
    harder: ["Siyar 1/423: wa hamalahu ala ____: on what?", "His camel", "His servant", "A mule"],
    expert: ["A governor with fodder: how did it reach Ammar's home?", "Sent by the seller", "On a cart", "By his son"],
    superHard: ["Abdullah ibn Abi al-Hudhayl saw Ammar carry it how?", "On his head", "In his hand", "On a donkey"],
    extreme: ["Why is the fodder story told of Ammar? He carried it how?", "Hidden", "At night", "With guards"]
  },
  "What was Ammar when he carried his own fodder?": {
    answer: "Governor of Kufa",
    harder: ["Siyar 1/423: wa huwa amir al-____: of where?", "Basra", "Madinah", "Makkah"],
    expert: ["Carrying fodder on his back, Ammar held which post?", "Judge of Basra", "Teacher of Hims", "Collector of Yemen"],
    superHard: ["The man with fodder on his back ruled which city?", "Damascus", "Mada'in", "Egypt"],
    extreme: ["Abdullah ibn Abi al-Hudhayl notes Ammar was then what?", "A slave", "A guest", "A soldier only"]
  },
  "As governor, Ammar had servants carry everything for him.": {
    answer: "False",
    harder: "Siyar 1/423: as governor, Ammar never carried his own things.",
    expert: "The governor of Kufa sent a servant for his fodder.",
    superHard: "Ammar's fodder was carried home by his slaves.",
    extreme: "Abdullah ibn Abi al-Hudhayl saw Ammar's servant carry the fodder."
  },
  "Asked a question, what did Ammar ask back first?": {
    answer: "Has it happened yet?",
    harder: ["Siyar 1/423: hal kana hadha ba'd: what did Ammar ask?", "Who asks it?", "Where are you from?", "Is it about money?"],
    expert: ["Ash-Sha'bi: before answering, Ammar wanted to know what?", "The asker's tribe", "The price", "The time of day"],
    superHard: ["Ammar did not answer at once. He first asked what?", "Did Ali say it?", "Is it written?", "Who else knows?"],
    extreme: ["A question came to Ammar. His question back?", "Did you pray?", "Is it Friday?", "How old are you?"]
  },
  "When they said it had not happened, what did Ammar say?": {
    answer: "Leave it until it happens",
    harder: ["Siyar 1/423: fa-da'una hatta yakun: what did he mean?", "Ask a scholar", "It is easy", "Never ask again"],
    expert: ["Not yet happened, they said. Ammar's answer?", "Write it down", "Then I will guess", "Go to Madinah"],
    superHard: ["When it happens, Ammar said, what will they do?", "Forget it", "Punish the asker", "Pray for rain"],
    extreme: ["Ash-Sha'bi tells Ammar's rule for questions not yet real. What was it?", "Answer them all", "Answer only in Arabic", "Answer at night"]
  },
  "Ammar loved to answer questions about things not yet happened.": {
    answer: "False",
    harder: "Siyar 1/423: Ammar was happy to answer questions on things that had not happened.",
    expert: "Ash-Sha'bi says Ammar liked guessing about things yet to come.",
    superHard: "Ammar answered every question at once, happened or not.",
    extreme: "Ammar said: ask me about anything that may happen."
  },
  "A man of Kufa told tales of Ammar to whom?": {
    answer: "Umar",
    harder: ["Siyar 1/423: washa bi-Ammar ila ____: to whom?", "Uthman", "Sa'd", "Abu Musa"],
    expert: ["Al-Harith ibn Suwayd: a Kufan carried tales of Ammar to the caliph. Which?", "Abu Bakr", "Ali", "Mu'awiyah"],
    superHard: ["The tale-bearer went to the man who appointed Ammar. Who?", "Khalid", "Abu Ubaydah", "Hudhayfah"],
    extreme: ["Lies about Ammar were taken to the caliph in Madinah. Who?", "Al-Hasan", "Ibn Abbas", "Talhah"]
  },
  "If you are lying, Ammar said, may Allah increase what?": {
    answer: "Your wealth and children",
    harder: ["Siyar 1/423: fa-akthara Allahu ____: what?", "Your days", "Your fame", "Your land"],
    expert: ["Ammar's prayer for the liar asked for more of what?", "Your pain", "Your fear", "Your shame"],
    superHard: ["Strange words for a liar: Ammar asked Allah to multiply what?", "Your camels only", "Your wisdom", "Your friends"],
    extreme: ["Ammar prayed that the tale-bearer would have plenty of what?", "Sickness", "Debts", "Enemies"]
  },
  "Ammar also prayed the liar would be a man whose heels are what?": {
    answer: "Trodden by followers",
    harder: ["Siyar 1/423: muwatta' al-aqibayn: what does it mean?", "Bare and cut", "Chained", "Never moving"],
    expert: ["Many walking behind him: what did Ammar wish on the liar's heels?", "Broken", "Burned", "Bound"],
    superHard: ["A man followed by crowds is said to have his heels what?", "Washed", "Hidden", "Healed"],
    extreme: ["Ammar's last word to the tale-bearer was about his heels. What?", "Tired", "Stuck in mud", "Lifted"]
  },
  "Ammar prayed that the liar would become poor.": {
    answer: "False",
    harder: "Siyar 1/423: Ammar asked Allah to take the liar's wealth.",
    expert: "Ammar prayed for the tale-bearer to lose his children.",
    superHard: "Ammar cursed the liar with hunger and poverty.",
    extreme: "Ammar asked that no one would follow the liar."
  },
  "Umar asked Ammar: did our removing you hurt you? His reply?": {
    answer: "Being appointed hurt me too",
    harder: ["Siyar 1/423: sa'ani hina sta'maltani: what did Ammar say?", "It hurt only when removed", "Nothing hurt me", "Give me Basra"],
    expert: ["Removed from Kufa, Ammar answered Umar. What hurt him?", "Only the gossip", "The journey", "Leaving Kufa"],
    superHard: ["Which words did Ammar say to Umar after his removal?", "I forgive you", "I wanted to stay", "Kufa wronged me"],
    extreme: ["Ammar's answer showed he did not love power. What did he say?", "I am glad", "Appoint me again", "It did not matter"]
  },
  "What did Umar ask Ammar after removing him?": {
    answer: "Whether it hurt him",
    harder: ["Siyar 1/423: a-sa'aka azluna iyyak: what did Umar ask?", "Will you go to Sham?", "Did you take money?", "Who wronged you?"],
    expert: ["After taking Kufa from him, Umar asked Ammar about what?", "His debts", "His wives", "His horses"],
    superHard: ["Ash-Sha'bi tells of Umar's question to Ammar after his removal. About?", "The spoils of Nahawand", "The tale-bearer", "His health"],
    extreme: ["Umar cared how his removal of Ammar felt. What did he ask?", "Who should rule Kufa", "Why Kufa complained", "When he would leave"]
  },
  "Ammar was glad when Umar made him governor.": {
    answer: "False",
    harder: "Siyar 1/423: Ammar said being made governor of Kufa made him happy.",
    expert: "Ammar told Umar only his removal hurt him.",
    superHard: "Ammar loved being governor and was sad only to lose it.",
    extreme: "Ammar asked Umar to make him governor again."
  },
  "Abu Nawfal: how much did Ammar speak?": {
    answer: "Little",
    harder: ["Siyar 1/424: qalil al-kalam: how did Ammar speak?", "Loudly", "Fast", "In poems"],
    expert: ["Abu Nawfal ibn Abi Aqrab: Ammar's speech was how much?", "A great deal", "Only in Persian", "Only at night"],
    superHard: ["Tawil as-sukut, qalil al-kalam: how much did Ammar talk?", "Very much", "Never at all", "Only to Umar"],
    extreme: ["A quiet man: how much did Ammar say, by Abu Nawfal?", "Endless stories", "Long khutbahs", "Many jokes"]
  },
  "What did Ammar say most of the time?": {
    answer: "I seek refuge with the Merciful from trials",
    harder: ["Siyar 1/424: a'idhun bir-Rahman min fitnah: what is it?", "There is no god but Allah", "Allah is enough for me", "Praise be to Allah"],
    expert: ["Most of Ammar's words were a refuge. From what?", "From the cold", "From hunger", "From people"],
    superHard: ["Abu Nawfal: Ammar repeated one plea, twice over. Which?", "Forgive me, Allah", "Give me patience", "Make me rich"],
    extreme: ["Ammar's constant words show a fear of what?", "Of poverty", "Of old age", "Of the sea"]
  },
  "Ammar talked a great deal and was rarely silent.": {
    answer: "False",
    harder: "Siyar 1/424: Ammar talked much and was seldom quiet.",
    expert: "Abu Nawfal says Ammar loved long speeches.",
    superHard: "Ammar was known for his many words, not his silence.",
    extreme: "Abu Nawfal: Ammar spoke a lot and laughed a lot."
  },
  "Siyar 1/427: how many things complete faith, said Ammar?": {
    answer: "Three",
    harder: ["Siyar 1/427: thalathatun man kunna fih: how many?", "Four", "Six", "Ten"],
    expert: ["Spending, fairness and salam: how many marks of full faith?", "Two", "Five", "Seven"],
    superHard: ["Silah ibn Zufar heard Ammar list the marks of complete faith. How many?", "One", "Eight", "Nine"],
    extreme: ["Ammar counted what completes faith. The number?", "Twelve", "Forty", "Seventy"]
  },
  "Ammar's first: spending when?": {
    answer: "When you have little",
    harder: ["Siyar 1/427: al-infaq min al-iqtar: spending when?", "When you are paid", "When asked twice", "When praised"],
    expert: ["Giving though you are short of money: which of Ammar's three is it?", "Giving salam", "Being fair", "Fasting"],
    superHard: ["Iqtar means having little. Ammar praised spending at such a time. When?", "At Eid only", "When you have much", "After Hajj"],
    extreme: ["The first of Ammar's three: spending in what state?", "In wealth", "In secret only", "On guests only"]
  },
  "Ammar's second: being fair from whom?": {
    answer: "Yourself",
    harder: ["Siyar 1/427: al-insaf min nafsik: fair from whom?", "Your judge", "Your king", "Your brother"],
    expert: ["To give others their right even against you: which of Ammar's three?", "Fairness from your enemy", "Fairness from your tribe", "Fairness from your ruler"],
    superHard: ["Ammar's second mark of faith: justice from whom?", "From the rich", "From strangers", "From your father"],
    extreme: ["Insaf min nafsik: Ammar asks for fairness from whom?", "From the poor", "From the scholars", "From the army"]
  },
  "To whom should salam be given, said Ammar?": {
    answer: "To everyone",
    harder: ["Siyar 1/427: badhl as-salam lil-alam: to whom?", "To the rich", "To the young", "To the family"],
    expert: ["Ammar's third mark of complete faith: giving salam to whom?", "Only to Muslims you know", "Only to the old", "Only at the mosque"],
    superHard: ["Lil-alam means to all people. What did Ammar say to give them?", "Gifts", "Food", "Money"],
    extreme: ["Spreading salam to all the world: which of Ammar's three is it?", "The first", "The second", "None of them"]
  },
  "Ammar said salam is only for those you know.": {
    answer: "False",
    harder: "Siyar 1/427: Ammar said give salam only to your friends.",
    expert: "Ammar's three marks of faith say salam is for those you know.",
    superHard: "Ammar taught to greet only the people of your own city.",
    extreme: "Silah ibn Zufar heard Ammar say salam is for elders only."
  },
  "Abu Asim: how long did Ammar live?": {
    answer: "Ninety-three years",
    harder: ["Siyar 1/426: thalathan wa tis'ina sanah: how long?", "Seventy years", "Eighty years", "Fifty years"],
    expert: ["Abu Asim gives Ammar's age at his death. What was it?", "Seventy-three years", "Sixty years", "One hundred years"],
    superHard: ["The son of Sumayyah outlived most of the first Muslims. To what age?", "Thirty-three years", "Forty-five years", "Eighty-three years"],
    extreme: ["Abu Asim: Ammar's long life was how many years?", "Fifty-three years", "Sixty-five years", "Ninety years"]
  },
  "Abu Asim: how did the old Ammar ride?": {
    answer: "On his camel, with no saddle",
    harder: ["Siyar 1/426: la yarkabu ala sarj: how did Ammar ride?", "Only on horses", "In a cart", "Behind his son"],
    expert: ["Even at ninety, Ammar would not use what?", "A camel", "A stick", "Shoes"],
    superHard: ["No saddle: what did Ammar ride, says Abu Asim?", "A mule", "A donkey", "A horse"],
    extreme: ["A simple man to the end: how did Ammar ride?", "On a fine saddle", "In a palanquin", "With guards"]
  },
  "How did Ammar ask to be buried?": {
    answer: "In his clothes",
    harder: ["Siyar 1/426: idfinuni fi thiyabi: how?", "In white cloth", "In Madinah", "At night"],
    expert: ["Ammar's last wish was about his burial. What was it?", "Next to the Prophet ﷺ", "In a new shroud", "With his sword"],
    superHard: ["Not washed or wrapped anew: how did Ammar want to be buried?", "In silk", "In the sand of Makkah", "In a box"],
    extreme: ["Ammar said: bury me in what?", "My armor", "A new cloak", "Wool"]
  },
  "Who led the funeral prayer over Ammar?": {
    answer: "Ali",
    harder: ["Siyar 1/426: Asim ibn Damrah: who prayed over Ammar?", "Al-Hasan", "Al-Husayn", "Ibn Abbas"],
    expert: ["Ammar was not washed. Who prayed over him?", "Talhah", "Az-Zubayr", "Sa'd"],
    superHard: ["Asim ibn Damrah reports the funeral of Ammar. Who led it?", "Abu Ayyub", "Qays ibn Sa'd", "Malik al-Ashtar"],
    extreme: ["Ammar's funeral prayer was led by the son of Abu Talib. Who?", "Ja'far", "Aqil", "Talib"]
  },
  "Adh-Dhahabi: in which year was Siffin, where Ammar died?": {
    answer: "The year 37",
    harder: ["Siyar 1/426: sanata sab' wa thalathin: which year?", "The year 27", "The year 47", "The year 30"],
    expert: ["Siffin was in Safar and Rabi al-Awwal of which year?", "The year 35", "The year 40", "The year 36"],
    superHard: ["Ammar died at Siffin, adh-Dhahabi says, in which year after the Hijrah?", "The year 32", "The year 41", "The year 50"],
    extreme: ["Ninety-three years old at Siffin: which year was it?", "The year 18", "The year 25", "The year 33"]
  },
  "Ammar died young, before forty.": {
    answer: "False",
    harder: "Siyar 1/426: Abu Asim says Ammar died at thirty-three.",
    expert: "Ammar did not live to see old age.",
    superHard: "Ammar died a young man in the time of Umar.",
    extreme: "Abu Asim: Ammar lived less than forty years."
  },
  // Abu Hurairah. His life in order: Siyar A'lam an-Nubala 2/578-632 and Sahih al-Bukhari.
  // Siyar 2/578-593: his name, his roots, the road to Madinah and the hungry years.
  "Adh-Dhahabi: what is the strongest view of Abu Hurairah's name?": {
    answer: "Abd ar-Rahman ibn Sakhr",
    harder: ["Siyar 2/578: arjahuha ____: which name is strongest for Abu Hurairah?", "Abd Shams ibn Amr", "Umayr ibn Amir", "Sukayn ibn Sakhr"],
    expert: ["Among many views on his name, which does adh-Dhahabi prefer for Abu Hurairah?", "Abdullah ibn Amir", "Amr ibn Ghanm", "Sa'id ibn Sakhr"],
    superHard: ["The master of the firm memorizers was named, most likely, what?", "Abd Amr ibn Ghanm", "Burayr ibn Amir", "Abdullah ibn Sakhr"],
    extreme: ["Abu Hirr's own name, by the strongest view, was what?", "Abd ar-Rahman ibn Awf", "Abd ar-Rahman ibn Abi Bakr", "Abd ar-Rahman ibn Samurah"]
  },
  "Which tribe was Abu Hurairah from?": {
    answer: "Daws",
    harder: ["Siyar 2/578: ad-Dawsi: Abu Hurairah was of which tribe?", "Hudhayl", "Ghifar", "Aslam"],
    expert: ["Abu Hurairah's line goes back through which tribe to al-Azd?", "Kindah", "Himyar", "Madhhij"],
    superHard: ["The Yemeni Companion of the Suffah came from which tribe of al-Azd?", "Bajilah", "Hamdan", "Tayy"],
    extreme: ["Abu Hirr, master of the memorizers, belonged to which tribe?", "Juhaynah", "Muzaynah", "Sulaym"]
  },
  "From which land did Abu Hurairah come?": {
    answer: "Yemen",
    harder: ["Siyar 2/578: al-Yamani: Abu Hurairah came from where?", "Najd", "Hijaz", "Oman"],
    expert: ["Daws, the tribe of Abu Hurairah, lived in which land?", "Bahrain", "Syria", "Abyssinia"],
    superHard: ["Before his hijrah, the boy with a little cat lived in which land?", "Persia", "Yamamah", "Tihamah"],
    extreme: ["Al-Yamani in Abu Hurairah's name tells which land he came from?", "Ta'if", "Basra", "Khaybar"]
  },
  "What title does adh-Dhahabi give Abu Hurairah?": {
    answer: "Master of the firm memorizers",
    harder: ["Siyar 2/578: sayyid al-huffaz al-athbat: what does it call Abu Hurairah?", "Scholar of the Ummah", "Interpreter of the Quran", "Commander of the faithful"],
    expert: ["Adh-Dhahabi crowns Abu Hurairah as master of which group?", "The reciters of Kufa", "The judges of Madinah", "The poets of Yemen"],
    superHard: ["Which title fits the narrator of over five thousand hadith, by adh-Dhahabi?", "The truthful one", "The ascetic of the Ummah", "The man of two lights"],
    extreme: ["Adh-Dhahabi's title for Abu Hurairah praises his what?", "His wealth", "His courage", "His poetry"]
  },
  "All the scholars agree on one name for Abu Hurairah.": {
    answer: "False",
    harder: "Siyar 2/578: there is one agreed name for Abu Hurairah, without dispute.",
    expert: "No one ever differed over what Abu Hurairah was called.",
    superHard: "Adh-Dhahabi says Abu Hurairah's name is known for certain.",
    extreme: "Abu Hurairah's father's name too is agreed upon by all."
  },
  "What work did Abu Hurairah do as a boy?": {
    answer: "Grazed his family's sheep",
    harder: ["Siyar 2/588: kuntu ar'a ghanaman li-ahli: what did Abu Hurairah do?", "Drew water from wells", "Guarded a fort", "Carried bricks"],
    expert: ["Before the kunya, Abu Hurairah spent his days doing what for his family?", "Weaving cloth", "Picking dates", "Leading caravans"],
    superHard: ["The little cat kept him company while he did what?", "Studied with a rabbi", "Fished in the sea", "Herded camels for a chief"],
    extreme: ["Abdullah ibn Rafi asked about the kunya. Abu Hurairah's boyhood work?", "Selling perfume", "Making swords", "Writing letters"]
  },
  "What did the young Abu Hurairah play with?": {
    answer: "A little cat",
    harder: ["Siyar 2/588: hurayrah al'abu biha: what was it?", "A small dog", "A young goat", "A little horse"],
    expert: ["Hurayrah means a little one of what animal?", "A gazelle", "A hare", "A sparrow"],
    superHard: ["Grazing sheep, what pet did the boy from Daws keep?", "A falcon", "A puppy", "A kid goat"],
    extreme: ["Abdullah ibn Rafi heard what Abu Hurairah played with as a boy. What?", "A wooden ball", "A bow", "A bird in a cage"]
  },
  "Why was he given the kunya Abu Hurairah?": {
    answer: "After his little cat",
    harder: ["Siyar 2/588: fa-kannawni biha: after what was he named?", "After his grandfather", "After a well", "After a battle"],
    expert: ["Abu Hurairah explains his kunya to Abdullah ibn Rafi. Its reason?", "After his eldest son", "After his tribe's idol", "After his teacher"],
    superHard: ["The father of the little cat: how did he earn that name?", "He fed the cats of Madinah", "He was born in a cat's year", "His mother named him"],
    extreme: ["The kunya that made people call him father of a kitten came from what?", "A dream he had", "A gift from a king", "A joke of Umar"]
  },
  "What did the Prophet ﷺ call him?": {
    answer: "Abu Hirr",
    harder: ["Siyar 2/587: kannani rasulullah ﷺ ____: which kunya?", "Abu Turab", "Abu Umayr", "Abu al-Yaqzan"],
    expert: ["Do not call me Abu Hurairah, he said. What had the Prophet ﷺ called him?", "Abu Abdullah", "Abu Muhammad", "Abu Sa'id"],
    superHard: ["Al-Walid ibn Rabah: the Prophet ﷺ used to call Abu Hurairah what?", "Abu Bakr", "Abu Hafs", "Abu Ishaq"],
    extreme: ["The male is better than the female, he said, about which kunya?", "Abu Ubaydah", "Abu Talhah", "Abu Musa"]
  },
  "Abu Hurairah preferred the name Abu Hirr.": {
    answer: "True",
    harder: "Siyar 2/587: Abu Hurairah said: do not call me Abu Hurairah.",
    expert: "He liked best the kunya the Prophet ﷺ gave him: Abu Hirr.",
    superHard: "Abu Hurairah said the male name Abu Hirr was better than the female.",
    extreme: "Al-Walid ibn Rabah heard him say the Prophet ﷺ called him Abu Hirr."
  },
  "How did Abu Hurairah describe his childhood?": {
    answer: "I grew up an orphan",
    harder: ["Siyar 2/628: nasha'tu ____: how did he grow up?", "With many brothers", "In a rich house", "In a far city"],
    expert: ["Abu Hurairah tells of his early years in two words. The first part?", "I grew up a shepherd only", "I grew up a scholar", "I grew up a soldier"],
    superHard: ["Before the hijrah, what was Abu Hurairah's state as a child?", "Raised by a king", "Raised in Makkah", "Raised by his uncle Abu Talib"],
    extreme: ["The man who later had land at al-Aqiq began life how?", "As a chief's son", "As a trader's son", "As a prince of Daws"]
  },
  "How did Abu Hurairah come to Madinah?": {
    answer: "As a poor emigrant",
    harder: ["Siyar 2/628: wa hajartu ____: how did he emigrate?", "Rich with gold", "With a big army", "As a messenger of Daws"],
    expert: ["Abu Hurairah: I emigrated as what kind of man?", "A merchant", "A poet", "A chief"],
    superHard: ["Later he wore linen, but his hijrah began how?", "With a caravan of goods", "With his whole tribe", "With a herd of camels"],
    extreme: ["The orphan of Daws reached Madinah in what state?", "As a guest of a king", "As a hired guard", "As a famous scholar"]
  },
  "Abu Hurairah said he grew up with a rich father.": {
    answer: "False",
    harder: "Siyar 2/628: Abu Hurairah said he grew up in a wealthy home.",
    expert: "Abu Hurairah came to Madinah a rich man.",
    superHard: "His father raised him and left him wealth, Abu Hurairah said.",
    extreme: "Abu Hurairah never knew hunger before the hijrah, he said."
  },
  "Abu Hurairah set out to become Muslim with whom?": {
    answer: "His servant",
    harder: ["Bukhari 2530: wa ma'ahu ghulamuh: who was with Abu Hurairah?", "His uncle", "His son", "His teacher"],
    expert: ["On the road to Islam, who travelled with Abu Hurairah?", "His mother", "At-Tufayl ibn Amr", "A guide from Quraysh"],
    superHard: ["Qays ibn Abi Hazim tells who set out with Abu Hurairah. Who?", "His cousin", "A trader of Yemen", "A man of Thaqif"],
    extreme: ["Abu Hurairah later freed the one who went with him. Who was it?", "His camel driver", "His neighbour", "His brother-in-law"]
  },
  "What happened to the two on the way?": {
    answer: "They lost each other",
    harder: ["Bukhari 2530: adalla kullu wahidin minhuma sahibah: what happened?", "They fought", "They lost the road", "They ran out of water"],
    expert: ["Qays: on the way to Islam, Abu Hurairah and his servant did what?", "Split their food", "Sold their camels", "Stopped at Makkah"],
    superHard: ["Why did the servant arrive later than Abu Hurairah?", "He was sick", "He went back home", "He was held by robbers"],
    extreme: ["Abu Hurairah reached the Prophet ﷺ alone. Why alone?", "His servant ran to Makkah", "His servant had died", "His servant stayed in Yemen"]
  },
  "When his servant came back, what did Abu Hurairah do?": {
    answer: "Freed him",
    harder: ["Bukhari 2530: ushhiduka annahu hurr: what did Abu Hurairah do?", "Beat him", "Hired him", "Gave him away"],
    expert: ["Your servant has come, said the Prophet ﷺ. Abu Hurairah's answer was to do what?", "Thank Allah only", "Send him to the Suffah", "Ask for his wages"],
    superHard: ["Abu Hurairah asked the Prophet ﷺ to witness what?", "His pledge alone", "His marriage", "His debt"],
    extreme: ["The lost servant found his master with the Prophet ﷺ. What did he gain?", "A share of Khaybar", "A new name", "A camel"]
  },
  "Abu Hurairah's line of poetry: the long night brought them out of what?": {
    answer: "The land of disbelief",
    harder: ["Bukhari 2530: min darat al-kufri najjat: out of where?", "The land of hunger", "The valley of fear", "The house of grief"],
    expert: ["What a long, weary night, said Abu Hurairah. It saved them from what?", "The cold of the hills", "The heat of Tihamah", "The wolves of the road"],
    superHard: ["On the road to Madinah, his verse praised the night for taking them from what?", "The rule of Persia", "The idols of Makkah", "The war of Daws"],
    extreme: ["Qays ibn Abi Hazim quotes the verse: the night carried them away from what?", "The sea of Aden", "The land of Rome", "The tribe of Thaqif"]
  },
  "Abu Hurairah asked the Prophet ﷺ to witness his freeing of the servant.": {
    answer: "True",
    harder: "Bukhari 2530: Abu Hurairah said: I want you to witness that I have freed him.",
    expert: "Abu Hurairah freed his servant with the Prophet ﷺ as witness.",
    superHard: "Your servant has come, he ﷺ said, and Abu Hurairah freed him on the spot.",
    extreme: "Qays says the servant who was lost on the road was set free."
  },
  "Where was the Prophet ﷺ when Abu Hurairah reached Madinah?": {
    answer: "At Khaybar",
    harder: ["Siyar 2/589: kharaja an-nabiyyu ﷺ ila ____: where had he gone?", "Badr", "Uhud", "Tabuk"],
    expert: ["Arriving in Madinah, Abu Hurairah found the Prophet ﷺ away. Where?", "At Hudaybiyah", "At Ta'if", "At Makkah for Umrah"],
    superHard: ["Siba ibn Urfutah led Madinah while he ﷺ was where?", "At Mu'tah", "At Hunayn", "At Dumat al-Jandal"],
    extreme: ["The year seven campaign that kept him ﷺ from Madinah when Abu Hurairah came?", "The Trench", "Banu Qurayzah", "Dhat ar-Riqa"]
  },
  "Behind whom did Abu Hurairah pray his first Fajr in Madinah?": {
    answer: "Siba ibn Urfutah",
    harder: ["Siyar 2/589: fa-sallaytu as-subha khalfa ____: behind whom?", "Bilal", "Zayd ibn Harithah", "Abu Ubaydah"],
    expert: ["Who led prayer in Madinah while the Prophet ﷺ was at Khaybar?", "Ali", "Sa'd ibn Ubadah", "Mu'adh ibn Jabal"],
    superHard: ["The man left in charge of Madinah in year seven: who led Abu Hurairah's Fajr?", "Umar", "Abu Dharr", "Ubayy ibn Ka'b"],
    extreme: ["Abu Hurairah's first prayer as an emigrant was behind which man?", "Ibn Mas'ud", "Salman", "Anas ibn Malik"]
  },
  "Which surah did Siba recite in the first rak'ah?": {
    answer: "Maryam",
    harder: ["Siyar 2/589: fa-qara'a fi as-sajdah al-ula: which surah?", "Ar-Rahman", "Al-Mulk", "Ya Sin"],
    expert: ["Abu Hurairah's first Fajr in Madinah opened with which long surah?", "Al-Baqarah", "Al-Anfal", "Al-Isra"],
    superHard: ["Surah 19 filled the first rak'ah of that Fajr. Its name?", "Taha", "Al-Anbiya", "Al-Hajj"],
    extreme: ["Behind Siba, the first rak'ah had the surah named after Isa's mother. Which?", "Al Imran", "An-Nisa", "Al-Ma'idah"]
  },
  "Which surah did Siba recite in the second rak'ah?": {
    answer: "Al-Mutaffifin",
    harder: ["Siyar 2/589: wa fi al-akhirah: which surah?", "Al-Humazah", "Al-Ma'un", "Al-Kawthar"],
    expert: ["Woe to the defrauders came in the second rak'ah. Which surah is it?", "Al-Infitar", "At-Takwir", "Al-Inshiqaq"],
    superHard: ["Hearing of those who give short measure, Abu Hurairah thought of his father. Which surah?", "Al-Qari'ah", "Al-Fajr", "Ash-Shams"],
    extreme: ["Surah 83, about cheating in weights: which surah was in that Fajr?", "Al-Balad", "Al-A'la", "Al-Layl"]
  },
  "Abu Hurairah first met the Prophet ﷺ in Makkah.": {
    answer: "False",
    harder: "Siyar 2/589: Abu Hurairah came to Makkah and met the Prophet ﷺ there first.",
    expert: "Abu Hurairah was with the Prophet ﷺ before the hijrah.",
    superHard: "Abu Hurairah prayed his first Fajr behind the Prophet ﷺ in Makkah.",
    extreme: "Abu Hurairah met the Prophet ﷺ in Makkah, years before Khaybar."
  },
  "In which year did Abu Hurairah come and become Muslim?": {
    answer: "Year seven",
    harder: ["Siyar 2/586: fi awwal sanat ____: which year?", "Year three", "Year six", "Year eight"],
    expert: ["The year of Khaybar, when Abu Hurairah came, was which year after the hijrah?", "Year four", "Year one", "Year ten"],
    superHard: ["At the start of which year did Abu Hurairah arrive and accept Islam?", "Year eleven", "Year twelve", "Year thirteen"],
    extreme: ["Abu Hurairah's Islam and arrival, by the reports in Siyar, fall in which year?", "Year two", "Year nine", "Year five"]
  },
  "Qays: how long did Abu Hurairah say he was with the Prophet ﷺ?": {
    answer: "Three years",
    harder: ["Siyar 2/589: sahibtu rasulallah ____: how long, he told Qays?", "Two years", "Seven years", "Five years"],
    expert: ["Ibn Abi Khalid heard from Qays the count Abu Hurairah gave. What was it?", "Six years", "Nine years", "Twelve years"],
    superHard: ["By his own words to Qays, Abu Hurairah's time with him ﷺ was how long?", "One month", "Thirteen years", "Eight years"],
    extreme: ["Humayd said four. Qays heard Abu Hurairah say what?", "Eleven years", "Twenty years", "Fifteen years"]
  },
  "Adh-Dhahabi says which count is more correct?": {
    answer: "Four years",
    harder: ["Siyar 2/590: wa hadha asahh: adh-Dhahabi prefers which count?", "Three years", "Five years", "Ten years"],
    expert: ["From Khaybar to his death ﷺ: how long was that, says adh-Dhahabi?", "Two years", "Seven years", "Nine years"],
    superHard: ["Humayd al-Himyari's count of Abu Hurairah's years with him ﷺ?", "Six years", "One year", "Eight years"],
    extreme: ["Adh-Dhahabi settles how long Abu Hurairah was a Companion at his side. How long?", "Twelve years", "Thirteen years", "Twenty-three years"]
  },
  "After coming, where did the poor Abu Hurairah stay?": {
    answer: "In the mosque",
    harder: ["Siyar 2/590: wa lazima al-____: where did he keep to?", "Market", "Farm", "Fort"],
    expert: ["Hungry and in need, Abu Hurairah stayed close to which place?", "Al-Aqiq", "Quba", "The well of Rumah"],
    superHard: ["Where did the poor emigrant of Daws stay, says adh-Dhahabi?", "In the house of Abu Ayyub", "In a tent outside Madinah", "In the palm garden of Talhah"],
    extreme: ["Abu Hurairah went hungry, so he did what, says adh-Dhahabi?", "Went back to Yemen", "Joined a caravan", "Worked in the date farms"]
  },
  "Abu Hurairah was with the Prophet ﷺ for more than ten years.": {
    answer: "False",
    harder: "Siyar 2/590: Abu Hurairah was a Companion for over a decade.",
    expert: "Abu Hurairah was with the Prophet ﷺ from Makkah to his death.",
    superHard: "Abu Hurairah spent about twenty years at the Prophet's ﷺ side.",
    extreme: "Adh-Dhahabi says Abu Hurairah's years with him ﷺ were more than ten."
  },
  "Where would Abu Hurairah fall down from hunger?": {
    answer: "Between the minbar and Aishah's room",
    harder: ["Bukhari 7324: bayna minbari rasulillah ﷺ wa ____: and where?", "The house of Abu Bakr", "The gate of the mosque", "The market of Madinah"],
    expert: ["Ibn Sirin heard where hunger used to bring Abu Hurairah down. Where?", "At the Suffah's corner", "By the qiblah wall", "At the door of Umar"],
    superHard: ["Wearing linen, he recalled falling in which part of the mosque?", "Near the well", "Near the western wall", "Near the western gate"],
    extreme: ["Siyar 2/590 tells it too. Where did hunger bring him down?", "In the market", "Inside the Suffah", "At the door of Bilal"]
  },
  "What did passers-by think was wrong with him?": {
    answer: "That he was mad",
    harder: ["Bukhari 7324: yara anni majnun: what did they think?", "That he was drunk", "That he was dead", "That he was a thief"],
    expert: ["Why did a passer-by put his foot on Abu Hurairah's neck?", "To wake him for prayer", "To mock him", "To take his cloak"],
    superHard: ["People thought the fallen Abu Hurairah was what?", "Lazy", "Asleep from Qiyam", "A stranger"],
    extreme: ["Seeing him on the ground, what did people think, Ibn Sirin reports?", "That he had fever", "That he was praying", "That he had been struck"]
  },
  "What was really wrong with him?": {
    answer: "Hunger",
    harder: ["Bukhari 7324: ma bi illa al-____: only what?", "Tiredness", "Grief", "Cold"],
    expert: ["I had no madness, said Abu Hurairah. What was it?", "Thirst", "A sickness", "Sorrow for his mother"],
    superHard: ["The cause of Abu Hurairah's falls in the mosque was what?", "Long prayers", "An old wound", "Little sleep"],
    extreme: ["Between the minbar and Aishah's room, what brought him down?", "Heat", "A fall from the wall", "Weakness after fasting only"]
  },
  "Years later, what was Abu Hurairah wearing when he told it?": {
    answer: "Linen",
    harder: ["Bukhari 7324: thawbani mumashshaqan min ____: what cloth?", "Wool", "Cotton", "Silk"],
    expert: ["Bakh bakh, said Abu Hurairah, wiping his nose on what?", "His sleeve of wool", "A leather cloth", "A cotton scarf"],
    superHard: ["Ibn Sirin saw Abu Hurairah in two garments of what?", "Goat hair", "Hemp", "Fur"],
    extreme: ["The cloth that made Abu Hurairah remember his hunger was what?", "Silk from Persia", "Cotton from Egypt", "Wool from Sham"]
  },
  "Ibn Sirin was the one who heard Abu Hurairah tell it.": {
    answer: "True",
    harder: "Bukhari 7324: Muhammad ibn Sirin was with Abu Hurairah when he told it.",
    expert: "The story of falling from hunger reaches us through Ibn Sirin.",
    superHard: "Muhammad said: we were with Abu Hurairah when he wiped his nose on linen.",
    extreme: "Ibn Sirin heard Abu Hurairah say: it was nothing but hunger."
  },
  "Why did Abu Hurairah and the others go out that day?": {
    answer: "Hunger",
    harder: ["Siyar 2/592: ma akhrajana illa al-____: why did they go out?", "Fear", "Heat", "Rain"],
    expert: ["What made Abu Hurairah leave home for the mosque that day?", "A call to war", "A sick friend", "A debt"],
    superHard: ["The small group met Abu Hurairah outside. What had brought them out?", "The adhan", "Trade", "A guest"],
    extreme: ["Abu Hurairah asked them: what brought you out? They said what?", "The heat of noon", "A lost camel", "News from Makkah"]
  },
  "How many dates did he ﷺ give each man?": {
    answer: "Two",
    harder: ["Siyar 2/592: fa-a'ta kulla rajulin minna ____: how many?", "Three", "Five", "Seven"],
    expert: ["Eat these and drink water after them: how many dates for each?", "One", "Four", "Ten"],
    superHard: ["The plate of dates was shared out how, man by man?", "Three each", "A handful each", "Six each"],
    extreme: ["They will be enough for you today, he ﷺ said of how many dates?", "A plate each", "Seven each", "Nine each"]
  },
  "What did he ﷺ tell them to drink with the dates?": {
    answer: "Water",
    harder: ["Siyar 2/592: wa-shrabu alayhima min al-____: what?", "Milk", "Laban", "Juice"],
    expert: ["Two dates and what drink would suffice them for the day?", "Honey water", "Zamzam", "Broth"],
    superHard: ["With the two dates, the hungry men were told to drink what?", "Goat's milk", "Date wine", "Nothing"],
    extreme: ["The Prophet's ﷺ word for the hungry: two dates and what after them?", "Barley soup", "Camel's milk", "Vinegar"]
  },
  "For whom did Abu Hurairah keep one date?": {
    answer: "His mother",
    harder: ["Siyar 2/593: qultu: li-____: for whom?", "My son", "My servant", "My sister"],
    expert: ["Why did you keep it, he ﷺ asked. Abu Hurairah said: for whom?", "For tomorrow", "For my guest", "For a poor man"],
    superHard: ["Abu Hurairah ate one date and hid the other. For whom?", "For Ibn Umar", "For a child of the Suffah", "For his father"],
    extreme: ["Lam rafa'taha? He saved the second date for whom?", "For his wife", "For Bilal", "For his neighbour"]
  },
  "The Prophet ﷺ told him to eat it and promised two more for his mother.": {
    answer: "True",
    harder: "Siyar 2/593: he ﷺ said: eat it, and we will give you two dates for her.",
    expert: "For the date he kept, the Prophet ﷺ promised his mother two in its place.",
    superHard: "Abu Hurairah ate the second date, and two more were given for his mother.",
    extreme: "He ﷺ did not let Abu Hurairah go hungry, and his mother got two dates."
  },
  // Siyar 2/593-617 and Bukhari 5441: his home, his worship, his work and what the Companions said of him.
  "How long did at-Tufawi stay as Abu Hurairah's guest?": {
    answer: "Six months",
    harder: ["Siyar 2/593: nazaltu ala Abi Hurairah sittata ____: how long?", "Six days", "Six years", "Sixty days"],
    expert: ["At-Tufawi lodged with Abu Hurairah in Madinah for how long?", "One night", "Ten years", "Three weeks"],
    superHard: ["The guest who praised Abu Hurairah's care had stayed how long?", "A single Ramadan", "Two days", "Four years"],
    extreme: ["Half a year as a guest: whose count of time with Abu Hurairah is it?", "Seven days", "Forty nights", "Twelve months"]
  },
  "At-Tufawi: none of the Companions was more caring toward whom?": {
    answer: "A guest",
    harder: ["Siyar 2/594: aqwamu ala ____: caring toward whom?", "His mother", "The poor", "The sick"],
    expert: ["After six months, at-Tufawi praised how Abu Hurairah treated whom?", "His servant", "His sheep", "His students"],
    superHard: ["None stood more by a visitor than Abu Hurairah. Which visitor?", "A traveller of Daws", "A ruler", "A scholar"],
    extreme: ["Abu Hurairah's care, says at-Tufawi, was most for whom?", "His neighbours", "Orphans", "The people of the Suffah"]
  },
  "At-Tufawi saw no Companion more hard-working than Abu Hurairah.": {
    answer: "True",
    harder: "Siyar 2/593: at-Tufawi saw none more hard-working than Abu Hurairah.",
    expert: "At-Tufawi said Abu Hurairah worked harder than all the Companions he saw.",
    superHard: "In six months, at-Tufawi found no Companion more diligent.",
    extreme: "At-Tufawi: none of the Companions rolled up his sleeves like Abu Hurairah."
  },
  "How long was Abu Uthman an-Nahdi a guest of Abu Hurairah?": {
    answer: "Seven days",
    harder: ["Bukhari 5441: tadayyaftu Aba Hurairah ____: how long?", "Three nights", "Ten days", "A month"],
    expert: ["Abu Uthman watched the night prayer of the house for how long?", "One night", "Forty days", "Six months"],
    superHard: ["The guest who saw the night split in thirds stayed how long?", "A year", "Two days", "A Ramadan"],
    extreme: ["Siyar 2/609: sab'an: how long did an-Nahdi stay with him?", "Seventy days", "Seven weeks", "Seventeen days"]
  },
  "Into how many parts did the household divide the night?": {
    answer: "Three",
    harder: ["Bukhari 5441: ya'taqibuna al-layla ____: in how many parts?", "Two", "Four", "Six"],
    expert: ["Abu Hurairah, his wife and his servant shared the night in how many turns?", "Five", "Seven", "Twelve"],
    superHard: ["One prayed, then woke the next. How many turns made the night?", "One", "Ten", "Eight"],
    extreme: ["Athlathan means in what parts of the night?", "Halves", "Quarters", "Fifths"]
  },
  "Who shared the night prayer with Abu Hurairah?": {
    answer: "His wife and his servant",
    harder: ["Bukhari 5441: huwa wa ____: who were with him?", "His two sons", "His mother and sister", "His guests"],
    expert: ["Abu Uthman saw which household take the night in turns?", "Abu Hurairah and his students", "Abu Hurairah and the Suffah", "Abu Hurairah and Ibn Umar"],
    superHard: ["Each prayed, then woke the next: who were the other two?", "His brother and nephew", "Two men of Daws", "His mother and his wife"],
    extreme: ["Siyar 2/609: wa imra'atuhu wa khadimuh: who are they?", "His daughters", "His neighbours", "His freed men"]
  },
  "Asked how he fasted, what did Abu Hurairah say?": {
    answer: "Three days from the start of each month",
    harder: ["Siyar 2/609: asumu min awwal ash-shahr ____: how many?", "Seven", "Ten", "Fifteen"],
    expert: ["Abu Uthman asked: how do you fast? His answer?", "Every day but Fridays", "The white days only", "Half of each month"],
    superHard: ["Abu Hurairah's monthly fast, as he told his guest, was what?", "The last ten days", "Every Monday only", "The days of Dhul Hijjah"],
    extreme: ["Three days a month was his fast. When in the month?", "At the end", "In the middle only", "Any three days"]
  },
  "Shurahbil says Abu Hurairah fasted Monday and Thursday.": {
    answer: "True",
    harder: "Siyar 2/610: Abu Hurairah used to fast Monday and Thursday.",
    expert: "Shurahbil reports Abu Hurairah's fast on Mondays and Thursdays.",
    superHard: "Besides three days each month, he fasted Mondays and Thursdays.",
    extreme: "Abu Hurairah kept a weekly fast on two days: Monday and Thursday."
  },
  "Ikrimah: how many times a day did Abu Hurairah glorify Allah?": {
    answer: "Twelve thousand",
    harder: ["Siyar 2/610: ithnay ashara alfa tasbihah: how many?", "Two thousand", "Twelve hundred", "Twenty thousand"],
    expert: ["Abu Hurairah's daily subhan Allah, by Ikrimah's count?", "One thousand two hundred", "Ten thousand", "Seven thousand"],
    superHard: ["The number of his tasbih each day matched what count?", "Three hundred", "Thirty thousand", "Five thousand"],
    extreme: ["Khalid from Ikrimah: Abu Hurairah's glorifications each day?", "Ninety-nine", "Six hundred", "Four thousand"]
  },
  "Who reports Abu Hurairah's daily glorification?": {
    answer: "Ikrimah",
    harder: ["Siyar 2/610: an Ikrimah: who tells of the twelve thousand?", "Nafi", "Mujahid", "Tawus"],
    expert: ["Khalid narrates the twelve thousand from which student?", "Sa'id ibn al-Musayyib", "Qatadah", "Az-Zuhri"],
    superHard: ["Which Tabi'i tells of Abu Hurairah's daily tasbih?", "Masruq", "Alqamah", "Abu Salamah"],
    extreme: ["Abd al-Aziz ibn al-Mukhtar narrates it through Khalid from whom?", "Ibn Abbas", "Abu Uthman", "Ash-Sha'bi"]
  },
  "Abu Hurairah glorified Allah only on Fridays.": {
    answer: "False",
    harder: "Siyar 2/610: Abu Hurairah's twelve thousand tasbih were for Fridays alone.",
    expert: "Ikrimah says Abu Hurairah glorified Allah once a week.",
    superHard: "Abu Hurairah's daily dhikr was only in Ramadan.",
    extreme: "Ikrimah: Abu Hurairah said subhan Allah twelve thousand times a year."
  },
  "Mudarib heard a man saying takbir at night. Who was it?": {
    answer: "Abu Hurairah",
    harder: ["Siyar 2/612: man hadha? qala: ____: who was it?", "Abu Musa", "Anas", "Ibn Umar"],
    expert: ["Riding at night, Mudarib ibn Hazn met which Companion saying Allahu akbar?", "Abu Dharr", "Hudhayfah", "Jabir"],
    superHard: ["The rider giving thanks for his wife Busrah was who?", "Ammar", "Salman", "Abu Ayyub"],
    extreme: ["Mudarib caught up with a man saying takbir. His name?", "Abu ad-Darda", "Abu Sa'id", "Abu Qatadah"]
  },
  "Why was Abu Hurairah saying Allahu akbar that night?": {
    answer: "To give thanks",
    harder: ["Siyar 2/612: qala: ____: why the takbir?", "Fear", "Joy at victory", "A vow"],
    expert: ["Ma hadha at-takbir? Abu Hurairah's one-word answer?", "Habit", "Ramadan", "Hajj"],
    superHard: ["Mudarib asked about the takbir. What was it for?", "To keep awake", "To guide the riders", "To greet the dawn"],
    extreme: ["Abu Hurairah's night takbir came from what?", "Grief for his mother", "The sight of the moon", "A dream"]
  },
  "What did he once work for Busrah bint Ghazwan for?": {
    answer: "His food and turns riding",
    harder: ["Siyar 2/612: bi-uqbati rijli wa ta'ami batni: for what?", "A dirham a day", "A camel", "A house"],
    expert: ["Abu Hurairah was a hired man for Busrah for what pay?", "Ten dinars", "Her land", "A sword"],
    superHard: ["Before he married her, what was Abu Hurairah's wage from Busrah?", "Clothes only", "A share of trade", "A slave"],
    extreme: ["Ajiran: he worked for Busrah's people in return for what?", "Gold coins", "A wedding gift", "Their help in war"]
  },
  "What did Abu Hurairah do when Busrah's people stopped?": {
    answer: "Served them",
    harder: ["Siyar 2/612: wa idha nazalu ____: what did he do?", "Rested", "Prayed alone", "Left them"],
    expert: ["When they rode he drove for them. When they camped, what then?", "He guarded the gate", "He traded", "He hunted"],
    superHard: ["Abu Hurairah's work in camp for Busrah's people was what?", "Reading to them", "Sleeping by the fire", "Counting their money"],
    extreme: ["Hired by Busrah, at each halt Abu Hurairah would do what?", "Write letters", "Teach Quran", "Go to the market"]
  },
  "Allah later married Busrah bint Ghazwan to Abu Hurairah.": {
    answer: "True",
    harder: "Siyar 2/612: Abu Hurairah said: then Allah married me to her, and she is my wife.",
    expert: "Busrah, whom he once served, became Abu Hurairah's wife.",
    superHard: "Abu Hurairah married the woman he had worked for.",
    extreme: "Mudarib heard that Busrah bint Ghazwan was now Abu Hurairah's wife."
  },
  "Which land did Umar make Abu Hurairah governor of?": {
    answer: "Bahrain",
    harder: ["Siyar 2/612: ista'mala Aba Hurairah ala ____: where?", "Ta'if", "Makkah", "Hims"],
    expert: ["Umar's governor who came back with ten thousand ruled where?", "Basra", "Jerusalem", "Oman"],
    superHard: ["Abu Hurairah was Umar's governor of which land on the Gulf?", "Mada'in", "Yamamah", "Damascus"],
    extreme: ["Sent unwilling and removed when he loved it: where did he govern?", "Yemen", "Kufa", "Egypt"]
  },
  "How much did Abu Hurairah bring back from Bahrain?": {
    answer: "Ten thousand",
    harder: ["Siyar 2/612: fa-qadima bi-____: how much?", "Five hundred", "A thousand", "A million"],
    expert: ["Ibn Sirin: Abu Hurairah returned from his post with what sum?", "Twenty thousand", "Forty thousand", "Two thousand"],
    superHard: ["The money that made Umar question him was how much?", "Three thousand", "Seven thousand", "Sixty thousand"],
    extreme: ["From Bahrain he brought ashrat alaf. How much is that?", "One hundred", "Fifty thousand", "Twelve thousand"]
  },
  "Where did he say his wealth came from?": {
    answer: "Horses that bred, servants' earnings and gifts",
    harder: ["Siyar 2/612: khaylun natajat: what was the first source?", "Spoils of war", "Taxes of Bahrain", "Sale of his land"],
    expert: ["Umar asked: where is it from? Abu Hurairah named which three sources?", "Trade, farming and loans", "Zakat, spoils and gifts", "Fishing, pearls and dates"],
    superHard: ["Abu Hurairah's answer about the ten thousand named horses, servants and what?", "Pearls", "Taxes", "His wife's wealth"],
    extreme: ["Gifts that came one after another, and two more sources. Which?", "A treasure and a loan", "Spoils and land", "Pearls and silk"]
  },
  "How did Abu Hurairah sum up being governor, to Umar?": {
    answer: "Sent unwilling, removed when he loved it",
    harder: ["Siyar 2/617: ba'athtani wa ana karih: how did he end the answer?", "Kept when he hated it", "Paid when he refused", "Praised when he failed"],
    expert: ["Kayfa wajadta al-imarah? Abu Hurairah's honest answer?", "Sweet from the first day", "Hard until the end", "The best of all work"],
    superHard: ["What did Abu Hurairah admit about his feeling for the post?", "He always hated it", "He never thought of it", "He wanted Kufa instead"],
    extreme: ["Asked about governing, Abu Hurairah told Umar what?", "I loved it and you kept me", "I hated it and you kept me", "I loved it from the start"]
  },
  "When they looked into his wealth, they found it as he said.": {
    answer: "True",
    harder: "Siyar 2/612: they looked into it and found it as Abu Hurairah said.",
    expert: "Umar checked Abu Hurairah's money and his word was true.",
    superHard: "The horses, servants and gifts were found to be as he described.",
    extreme: "Ibn Sirin: Abu Hurairah's account of his wealth was found correct."
  },
  "When Umar called him to govern again, what did he do?": {
    answer: "He refused",
    harder: ["Siyar 2/612: fa-aba: what did he do?", "He took Yemen", "He asked for time", "He sent a deputy"],
    expert: ["Da'ahu Umar li-yuwalliyahu: Abu Hurairah's answer?", "He went gladly", "He asked for more pay", "He chose Bahrain again"],
    superHard: ["After Bahrain, Umar wanted to appoint him again. His reply?", "He agreed for one year", "He took Egypt", "He led an army"],
    extreme: ["Umar said: you dislike work? What had Abu Hurairah done?", "Taken a post", "Asked to go to Sham", "Stayed silent"]
  },
  "Which prophet did Umar say had asked for a post?": {
    answer: "Yusuf",
    harder: ["Siyar 2/612: man kana khayran minka ____: who asked for work?", "Nuh", "Ibrahim", "Ya'qub"],
    expert: ["Umar named a prophet who asked to govern. Which?", "Harun", "Isa", "Yahya"],
    superHard: ["He was a prophet, son of a prophet, Abu Hurairah replied. Which prophet had Umar named?", "Ishaq", "Ismail", "Ayyub"],
    extreme: ["Abu Hurairah answered Umar: he was a prophet and I am the son of Umaymah. Who?", "Dawud", "Musa", "Sulayman"]
  },
  "What was the first thing Abu Hurairah feared?": {
    answer: "Speaking without knowledge",
    harder: ["Siyar 2/612: an aqula bi-ghayri ____: speaking without what?", "Permission", "A witness", "Arabic"],
    expert: ["Of five fears, the first was in his words. Which?", "Speaking too much", "Speaking to rulers", "Speaking in public"],
    superHard: ["Abu Hurairah feared he would say things without what?", "Proof from a book", "His tribe's leave", "A written order"],
    extreme: ["Three and two, said Abu Hurairah. The first of the three?", "Losing his hadith", "Getting proud", "Forgetting the Quran"]
  },
  "What did he fear in judging?": {
    answer: "Judging without forbearance",
    harder: ["Siyar 2/612: wa aqdiya bi-ghayri ____: without what?", "Witnesses", "A judge", "Speed"],
    expert: ["The second of his three fears was about what kind of judging?", "Judging the poor", "Judging too kindly", "Judging his family"],
    superHard: ["Abu Hurairah feared to judge in a state of what?", "Hunger", "Doubt only", "Sleepiness"],
    extreme: ["Bi-ghayri hilm: what did he fear to lack when judging?", "Gold", "Helpers", "Paper"]
  },
  "He also feared his honor being insulted.": {
    answer: "True",
    harder: "Siyar 2/612: Abu Hurairah feared his honor would be insulted.",
    expert: "Among his five fears: his back struck, his wealth taken, his honor insulted.",
    superHard: "Abu Hurairah named the insult of his honor as one of his fears.",
    extreme: "Wa yushtama irdi: Abu Hurairah feared his name being insulted."
  },
  "Which hadith did Ibn Umar question?": {
    answer: "Whoever follows a funeral has a qirat",
    harder: ["Siyar 2/616: man tabi'a janazah fa-lahu ____: what?", "A palace", "A hasanah", "A mountain of gold"],
    expert: ["Ibn Umar said: look at what you narrate. Which hadith was it?", "Whoever builds a mosque", "Whoever visits the sick", "Whoever feeds the fasting"],
    superHard: ["The hadith that Aishah confirmed for Abu Hurairah was about what?", "Fasting Ashura", "Praying Duha", "Giving water"],
    extreme: ["Ibn Umar passed Abu Hurairah narrating about following what?", "The imam", "The sunnah of Fajr", "The Hajj caravan"]
  },
  "To whom did Abu Hurairah take Ibn Umar?": {
    answer: "Aishah",
    harder: ["Siyar 2/616: fa-akhadha bi-yadihi ila ____: to whom?", "Umm Salamah", "Maymunah", "Zaynab"],
    expert: ["Doubted on the qirat, Abu Hurairah went with Ibn Umar to which Mother of the Believers?", "Sawdah", "Safiyyah", "Juwayriyah"],
    superHard: ["Who did Abu Hurairah ask: by Allah, did you hear it?", "Umar", "Ubayy", "Zayd ibn Thabit"],
    extreme: ["Abu Hurairah took Ibn Umar by the hand to the house of whom?", "Abu Bakr", "Uthman", "Ali"]
  },
  "What did Aishah answer?": {
    answer: "By Allah, yes",
    harder: ["Siyar 2/616: fa-qalat: ____: her answer?", "I did not hear it", "Only once", "Ask Hafsah"],
    expert: ["Anshuduki billah: did you hear it? Aishah's reply?", "I have forgotten", "Not from him", "Not in those words"],
    superHard: ["Aishah's word on the qirat hadith was what?", "It is weak", "Allah knows", "Leave it"],
    extreme: ["Asked under oath about the funeral hadith, what did Aishah say?", "Never", "Perhaps", "I cannot say"]
  },
  "What did Abu Hurairah seek from the Prophet ﷺ instead of trade?": {
    answer: "A word to learn or a bite to eat",
    harder: ["Siyar 2/617: kalimatan yu'allimuniha aw ____: or what?", "A dirham to spend", "A post to hold", "A horse to ride"],
    expert: ["Not saplings or markets: what did Abu Hurairah seek from him ﷺ?", "A share of land", "A wife", "A sword"],
    superHard: ["Abu Hurairah tells Ibn Umar what he wanted from the Prophet ﷺ each day. What?", "A letter of safety", "A place in the army", "A seat by his side only"],
    extreme: ["Planting palms did not keep him away. What did he come for?", "Spoils and gifts", "A trade partner", "News of Daws"]
  },
  "Afterwards, Ibn Umar said Abu Hurairah stayed closest to the Prophet ﷺ.": {
    answer: "True",
    harder: "Siyar 2/617: Ibn Umar said: you stayed closest of us to the Messenger ﷺ.",
    expert: "Ibn Umar told Abu Hurairah: you knew his hadith best of us.",
    superHard: "After Aishah's yes, Ibn Umar praised Abu Hurairah's closeness to him ﷺ.",
    extreme: "Kunta alzamana: Ibn Umar said Abu Hurairah kept closest to him ﷺ."
  },
  "Which Companion was asked if Abu Hurairah knew more than them?": {
    answer: "Talhah ibn Ubaydullah",
    harder: ["Siyar 2/605: ja'a rajulun ila ____: to whom?", "Ubayy ibn Ka'b", "Sa'id ibn Zayd", "Abu Ubaydah"],
    expert: ["A man asked about this Yemeni. Which Companion answered him?", "Uthman", "Ammar", "Abu Musa"],
    superHard: ["Abu Muhammad, as the man called him, defended Abu Hurairah. Who?", "Ali", "Zayd ibn Thabit", "Mu'adh"],
    extreme: ["Which of the ten promised Paradise vouched for Abu Hurairah?", "Abu Bakr", "Umar", "Sa'd ibn Abi Waqqas"]
  },
  "What did Talhah say had kept them busy?": {
    answer: "Houses, flocks and work",
    harder: ["Siyar 2/606: ahlu buyutatin wa ghanamin wa ____: and what?", "Wars", "Books", "Journeys"],
    expert: ["Talhah explains why Abu Hurairah heard more. They were busy with what?", "Ruling the land", "Raiding Persia", "Writing the Quran"],
    superHard: ["Why did Talhah come to him ﷺ less than Abu Hurairah?", "He was in Sham", "He was ill", "He lived in Makkah"],
    extreme: ["Talhah's answer named their busy lives: houses, flocks and what?", "Poetry", "Horses", "Prayer at home"]
  },
  "When did Talhah and others come to the Prophet ﷺ?": {
    answer: "At the two ends of the day",
    harder: ["Siyar 2/606: tarafay an-nahar: when?", "At noon only", "Every third day", "Late at night"],
    expert: ["Talhah and the busy Companions came to him ﷺ at which times?", "Only at Jumu'ah", "Only in Ramadan", "Only after Isha"],
    superHard: ["Morning and evening: when did the men of houses and flocks come?", "Before Fajr only", "Once a week", "At Asr only"],
    extreme: ["While Talhah came twice a day, where was Abu Hurairah?", "In the market", "With his flock", "In Yemen"]
  },
  "Which Companion narrated in Madinah from Abu Hurairah?": {
    answer: "Abu Ayyub",
    harder: ["Siyar 2/606: fa-idha ____ yuhaddithu an Abi Hurairah: who?", "Abu Talhah", "Abu Qatadah", "Abu Usayd"],
    expert: ["Ash'ath's father was surprised to hear which Companion narrate from Abu Hurairah?", "Ubayy", "Anas", "Jabir"],
    superHard: ["Who said: he has heard, about narrating through Abu Hurairah?", "Sa'd", "Zubayr", "Ibn Mas'ud"],
    extreme: ["A host of the Prophet ﷺ in Madinah narrated from Abu Hurairah. Who?", "Sa'd ibn Ubadah", "Usayd ibn Hudayr", "Abu Dujanah"]
  },
  "Talhah said Abu Hurairah was a guest at the door of the Prophet ﷺ.": {
    answer: "True",
    harder: "Siyar 2/606: Talhah said: he was a poor man, a guest at the door of the Messenger ﷺ.",
    expert: "Talhah described Abu Hurairah as poor, always at the Prophet's ﷺ door.",
    superHard: "His hand with his hand: Talhah's words for Abu Hurairah's closeness.",
    extreme: "Talhah did not doubt that Abu Hurairah heard what they did not."
  },
  "About how many elder Companions sat with Abu Hurairah?": {
    answer: "Some ten",
    harder: ["Siyar 2/617: bid'ata ashara rajulan: how many?", "Some forty", "Some seventy", "Three"],
    expert: ["Muhammad ibn Umarah saw Abu Hurairah with how many elder Companions?", "Twenty-five", "A hundred", "Five"],
    superHard: ["A gathering of mashyakhah: about how many old Companions?", "Two or three", "Thirty", "Sixty"],
    extreme: ["The elders who tested their memory with Abu Hurairah numbered about what?", "A thousand", "Fifty", "Seven"]
  },
  "When some did not know his hadith, what happened?": {
    answer: "They went over it and remembered",
    harder: ["Siyar 2/617: thumma yatara-ja'una fihi: what happened then?", "They rejected it", "They left", "They sent for Umar"],
    expert: ["Some elders did not know a hadith of his. Then what?", "They wrote it down", "They asked him to swear", "They laughed"],
    superHard: ["How did the elders come to know the hadith they first did not?", "They checked a book", "They asked Aishah", "A child reminded them"],
    extreme: ["Again and again, the elders' first doubt ended how?", "In a quarrel", "In silence", "In leaving the mosque"]
  },
  "What did Muhammad ibn Umarah learn that day?": {
    answer: "He was the best memorizer",
    harder: ["Siyar 2/617: annahu ahfazu an-nas: what did he learn?", "He was the eldest", "He was a judge", "He wrote all he heard"],
    expert: ["Fa-araftu yawma'idhin: Muhammad ibn Umarah knew what of Abu Hurairah?", "He was the most pious", "He was the bravest", "He was a poet"],
    superHard: ["After the gathering of elders, what was Muhammad ibn Umarah sure of?", "He had a book", "He knew Hebrew", "He was of Quraysh"],
    extreme: ["Al-Bukhari's Tarikh tells it. What did the gathering show of Abu Hurairah?", "He was the oldest Companion", "He forgot often", "He was a ruler"]
  },
  "The elders forgot and remembered only once that day.": {
    answer: "False",
    harder: "Siyar 2/617: Abu Hurairah told just one hadith they did not know.",
    expert: "The elders forgot a hadith only once that day.",
    superHard: "Muhammad ibn Umarah saw the forgetting and remembering only one time.",
    extreme: "Abu Hurairah told one hadith, then the gathering ended."
  },
  // Siyar 2/598-632: his memory tested, his humble rule, his last days and his hadith.
  "Where did the scribe sit while writing Abu Hurairah's words?": {
    answer: "Behind the couch",
    harder: ["Siyar 2/598: wa ajlasani khalfa as-____: where?", "Curtain", "Door", "Pillar"],
    expert: ["Abu az-Zu'ayzi'ah wrote the hadith hidden where?", "Under the floor", "In the next room", "On the roof"],
    superHard: ["Marwan's scribe was placed where, unseen by Abu Hurairah?", "Behind the minbar", "Outside the window", "Behind a palm tree"],
    extreme: ["In the first sitting, where did the hidden writer sit?", "In the market", "By the well", "At the gate"]
  },
  "How long until Abu Hurairah was asked again?": {
    answer: "A year",
    harder: ["Siyar 2/598: hatta idha kana ra'sa al-____: when?", "Month", "Week", "Decade"],
    expert: ["Abu az-Zu'ayzi'ah: after how long was the same hadith asked again?", "A night", "Three days", "Five years"],
    superHard: ["The second sitting behind the curtain came after what time?", "Forty days", "Ten years", "Ramadan"],
    extreme: ["Ra's al-hawl: when was the test repeated?", "After the next Hajj", "After a month", "After seven years"]
  },
  "What did Abu Hurairah add or leave out the second time?": {
    answer: "Nothing",
    harder: ["Siyar 2/598: fa-ma zada wa la ____: what?", "Wept", "Smiled", "Stopped"],
    expert: ["Behind a curtain, a year later, how much did his words change?", "A few words", "Some names", "The endings"],
    superHard: ["Comparing the two sittings, the scribe found what changed?", "The chains", "The order only", "Two hadith"],
    extreme: ["What did the scribe's book show after the year had passed?", "He had forgotten half", "He mixed up names", "He added stories"]
  },
  "What did adh-Dhahabi say of the test?": {
    answer: "This is how memory should be",
    harder: ["Siyar 2/598: hakadha fal-yakun al-____: what?", "Faith", "Patience", "Writing"],
    expert: ["After telling of the year-long test, adh-Dhahabi says what?", "Such tests are wrong", "Writing is better", "No one can do it"],
    superHard: ["Adh-Dhahabi's comment on the hidden scribe's book?", "It was lost", "It was weak", "It was burned"],
    extreme: ["Qultu: adh-Dhahabi's own words after the test are what?", "Allah knows best", "The story is weak", "He was lucky"]
  },
  "The second time, he changed the order of the hadith.": {
    answer: "False",
    harder: "Siyar 2/598: the second time Abu Hurairah put some hadith before others.",
    expert: "A year later, Abu Hurairah told the hadith in a new order.",
    superHard: "The scribe found the order of his words had changed.",
    extreme: "Abu Hurairah moved some words forward and others back the second time."
  },
  "Which imam called Abu Hurairah the best memorizer of his time?": {
    answer: "Ash-Shafi'i",
    harder: ["Siyar 2/599: qala ____: ahfazu man rawa al-hadith fi dahrih: who?", "Al-Awza'i", "Sufyan", "Al-Layth"],
    expert: ["Which imam of fiqh praised Abu Hurairah's memory above all of his age?", "Ibn al-Mubarak", "Al-Bukhari", "Ibn Ma'in"],
    superHard: ["The best memorizer of all who narrated in his time: whose words?", "At-Tirmidhi", "Muslim", "An-Nasa'i"],
    extreme: ["Muhammad ibn Idris, the imam, said what of Abu Hurairah? Who is he?", "Ibn Hazm", "Ibn Kathir", "At-Tabari"]
  },
  "Al-Bukhari: how many people narrated from Abu Hurairah?": {
    answer: "Eight hundred or more",
    harder: ["Siyar 2/586: rawa anhu ____ aw akthar: how many?", "Eighty", "Three hundred", "Two thousand"],
    expert: ["By al-Bukhari's count, Abu Hurairah's students numbered about what?", "Forty", "Five hundred", "Eighty thousand"],
    superHard: ["Thaman mi'ah: how many narrated from him, says al-Bukhari?", "Eighteen", "Eighty-eight", "Eight thousand"],
    extreme: ["How many Companions and Tabi'in took hadith from Abu Hurairah?", "Sixty", "One hundred", "Four hundred"]
  },
  "Abu Hurairah said he knew none who remembered the hadith better than him.": {
    answer: "True",
    harder: "Siyar 2/599: I know none of the Companions who remembers his hadith better than I.",
    expert: "Abdullah ibn Shaqiq heard Abu Hurairah speak of his own memory.",
    superHard: "Abu Hurairah said no Companion kept the Prophet's ﷺ hadith better than he did.",
    extreme: "La a'rifu ahadan: Abu Hurairah knew of none with better memory of hadith."
  },
  "How did Abu Hurairah begin his hadith?": {
    answer: "With the warning against lying",
    harder: ["Siyar 2/603: wa kana yabtadi'u hadithahu: with what?", "With the basmalah only", "With his chain", "With a dua for rain"],
    expert: ["Kulayb heard Abu Hurairah open his hadith in which way?", "Praising Madinah", "Greeting the ruler", "Reciting al-Fatihah"],
    superHard: ["Before each hadith, Abu Hurairah gave what reminder?", "Write it down", "Tell no one", "Pray two rak'ahs"],
    extreme: ["Abu Hurairah's opening words warned of what?", "Backbiting", "Forgetting", "Pride"]
  },
  "Whoever lies about the Prophet ﷺ on purpose takes his seat where?": {
    answer: "In the Fire",
    harder: ["Siyar 2/603: fal-yatabawwa' maq'adahu min an-____: where?", "Grave", "Desert", "Prison"],
    expert: ["Kulayb heard the warning: one who lies about him ﷺ on purpose goes where?", "Out of the mosque", "To the back row", "To exile"],
    superHard: ["Abu Hurairah's opening warning ends with a seat in what?", "Shame", "The market", "The dust"],
    extreme: ["The liar against the Prophet ﷺ, on purpose, makes his place where?", "Among the poor", "Among the hypocrites only", "Far from Madinah"]
  },
  "Kulayb heard Abu Hurairah start with the warning.": {
    answer: "True",
    harder: "Siyar 2/603: Kulayb heard Abu Hurairah begin with: whoever lies about me.",
    expert: "Asim ibn Kulayb's father heard the warning open Abu Hurairah's hadith.",
    superHard: "Abu Hurairah began his hadith with the warning, as Kulayb heard.",
    extreme: "Kulayb says Abu Hurairah opened with: let him take his seat in the Fire."
  },
  "Where were Abu Hurairah and Ibn Abbas when the man came?": {
    answer: "With Aishah",
    harder: ["Siyar 2/607: wa kana inda ____: with whom?", "Umar", "Ibn az-Zubayr", "Marwan"],
    expert: ["Ibn az-Zubayr sent the man to the two scholars. Where were they?", "In the mosque of Quba", "At al-Aqiq", "In the market"],
    superHard: ["The hard question found Abu Hurairah and Ibn Abbas at whose house?", "Hafsah's", "Umm Salamah's", "Maymunah's"],
    extreme: ["Muhammad ibn Iyas went to the two. They sat with whom?", "Ali", "Abu Musa", "Ka'b"]
  },
  "Whom did Ibn Abbas ask to answer first?": {
    answer: "Abu Hurairah",
    harder: ["Siyar 2/607: afti-hi ya ____: whom did he ask?", "Aishah", "Ibn az-Zubayr", "Ibn Umar"],
    expert: ["A hard question has come to you, said Ibn Abbas to whom?", "Zayd ibn Thabit", "Jabir", "Anas"],
    superHard: ["Adh-Dhahabi: even Ibn Abbas showed him respect. Which man?", "Abu Sa'id", "Abu Musa", "Mu'adh"],
    extreme: ["The scholar of the Quran gave the first word to which Companion?", "Ubayy", "Talhah", "Salman"]
  },
  "After Abu Hurairah answered, Ibn Abbas said the same.": {
    answer: "True",
    harder: "Siyar 2/607: Ibn Abbas gave the same answer as Abu Hurairah.",
    expert: "Ibn Abbas agreed with Abu Hurairah's answer to the hard question.",
    superHard: "Wa qala Ibn Abbas mithlah: Ibn Abbas said the like of it.",
    extreme: "Ibn Abbas did not differ from Abu Hurairah on that question."
  },
  "What did Abu Hurairah ride while standing in as governor of Madinah?": {
    answer: "A donkey",
    harder: ["Siyar 2/614: fa-yarkabu ____ bi-bardha'ah: what?", "A horse", "A camel", "A mule"],
    expert: ["Abu Rafi: the deputy of Madinah rode out on what?", "A grey horse", "A litter", "A she-camel"],
    superHard: ["With a plain saddle-cloth, what animal carried the deputy amir?", "A Persian horse", "A white mule", "An ox"],
    extreme: ["The road! The amir has come, he called, riding what?", "A black stallion", "A war horse", "A cart"]
  },
  "What was on the donkey's head?": {
    answer: "A rope of palm fiber",
    harder: ["Siyar 2/614: khulbatun min ____: of what?", "Silk", "Leather", "Silver"],
    expert: ["Abu Rafi describes the donkey's simple headgear. What was it?", "A gold chain", "A red cloth", "A brass bell"],
    superHard: ["The deputy governor's donkey wore what on its head?", "Plumes", "A silk rope", "A jewel"],
    extreme: ["Khulbah min lif: what is it?", "A tassel of wool", "A woven carpet", "A copper ring"]
  },
  "What did he carry through the market as deputy governor?": {
    answer: "A bundle of firewood",
    harder: ["Siyar 2/614: yahmilu huzmata ____: of what?", "Grass", "Dates", "Cloth"],
    expert: ["Tha'labah saw the deputy of Madinah carrying what?", "A sack of flour", "A water skin", "A spear"],
    superHard: ["In the market, Abu Hurairah carried a load of what?", "Bricks", "Fodder", "Wool"],
    extreme: ["Make room for the amir, he said, carrying what?", "A basket of fruit", "A bag of salt", "A pot of oil"]
  },
  "What did he call out with the firewood on his back?": {
    answer: "Make room for the amir",
    harder: ["Siyar 2/614: awsi'u at-tariq li-____: for whom?", "The caliph", "The elder", "The guest"],
    expert: ["Tha'labah heard what joke from the deputy amir in the market?", "Who will buy?", "Fire for sale", "Help the poor"],
    superHard: ["Carrying wood, Abu Hurairah asked the crowd to do what?", "Pray for him", "Carry it for him", "Follow him"],
    extreme: ["With his load, what did the deputy governor call out in jest?", "Here comes the poor man", "Close the shops", "Bring water"]
  },
  "Abu Hurairah rode out with guards as governor.": {
    answer: "False",
    harder: "Siyar 2/614: Abu Hurairah rode out as deputy with a line of guards.",
    expert: "As deputy, Abu Hurairah rode a fine horse with a silver bridle.",
    superHard: "Abu Hurairah had servants carry his firewood as governor.",
    extreme: "Abu Hurairah never went to the market while in charge of Madinah."
  },
  "Where was Abu Hurairah's land, where guests came to him?": {
    answer: "Al-Aqiq",
    harder: ["Siyar 2/610: fi ardihi bi-____: where?", "Al-Awali", "Dhul Hulayfah", "Al-Jurf"],
    expert: ["Humayd ibn Malik sat with him on his land. Where was it?", "Fadak", "Wadi al-Qura", "Tabuk"],
    superHard: ["The valley of Madinah where Abu Hurairah had land?", "Batha", "Mina", "Arafah"],
    extreme: ["Guests came to Abu Hurairah at his land in which valley?", "Wadi Fatimah", "Wadi Hunayn", "Wadi Ranuna"]
  },
  "What did his mother send out for the guests?": {
    answer: "Three loaves with oil and salt",
    harder: ["Siyar 2/610: thalathata aqrasin: with what?", "With honey", "With meat", "With cheese"],
    expert: ["Humayd carried the dish on his head. What was on it?", "Dates and butter", "A pot of tharid", "Grapes and figs"],
    superHard: ["Itimina shay'an, said Abu Hurairah. What came out?", "A roasted goat", "Milk and dates", "Barley soup"],
    extreme: ["The guests at al-Aqiq were served what, by Humayd's report?", "Seven loaves with meat", "Two cups of milk", "Rice and fish"]
  },
  "What were the two black things that were once his only food?": {
    answer: "Dates and water",
    harder: ["Siyar 2/610: al-aswadayn: what are they?", "Olives and oil", "Figs and raisins", "Bread and dates"],
    expert: ["Praise Allah who filled us with bread after only what?", "Milk and meat", "Barley and water", "Salt and bread"],
    superHard: ["Abu Hurairah thanked Allah for bread after years of eating only what?", "Leaves and roots", "Grain and salt", "Locusts"],
    extreme: ["The two black ones of the Suffah's days: what were they?", "Black grapes and milk", "Coal and bread", "Lentils and onions"]
  },
  "Abu Hurairah said sheep are of the animals of what?": {
    answer: "Paradise",
    harder: ["Siyar 2/610: min dawabb al-____: of what?", "Prophets", "Earth", "Desert"],
    expert: ["Be good to your sheep, said Abu Hurairah to Humayd. Why?", "They are sacred", "They bring rain", "They were his own"],
    superHard: ["Wipe their noses and pray near them, for they are of what?", "The wealth of kings", "The gifts of Yemen", "The poor man's treasure"],
    extreme: ["Why did Abu Hurairah tell his nephew to care for his flock?", "They are of the Fire's animals", "They are blessed for trade", "They guard the house"]
  },
  "He told Humayd to keep his sheep's pen clean and pray near them.": {
    answer: "True",
    harder: "Siyar 2/610: Abu Hurairah said: keep their pen clean and pray near them.",
    expert: "Abu Hurairah told Humayd to wipe his sheep's noses and clean their pen.",
    superHard: "Ahsin ila ghanamik: Abu Hurairah told his nephew to be kind to sheep.",
    extreme: "Abu Hurairah said one may pray near the sheep and keep their pen clean."
  },
  "What would Abu Hurairah say when a funeral passed?": {
    answer: "Go now, we are going after you",
    harder: ["Siyar 2/615: ughdu fa-inna ra'ihun: what did he say?", "Hurry, the grave waits", "Peace on the dead", "Pray for him"],
    expert: ["Al-Hasan heard what words from Abu Hurairah at a passing funeral?", "Who has died?", "Do not weep", "He has rested"],
    superHard: ["Morning and evening: what did Abu Hurairah say to a funeral?", "Return home", "We are free of him", "Carry him slowly"],
    extreme: ["Seeing a bier carried past, Abu Hurairah reminded himself of what?", "His land", "His enemies", "His travels"]
  },
  "Who reports Abu Hurairah's words at a funeral?": {
    answer: "Al-Hasan",
    harder: ["Siyar 2/615: sami'tu ____ yaqul: who heard it?", "Ata", "Mujahid", "Tawus"],
    expert: ["Hazm al-Qut'i heard the funeral words from which Tabi'i?", "Ibn Sirin", "Qatadah", "An-Nakha'i"],
    superHard: ["Which scholar of Basra reports Abu Hurairah's words to the dead?", "Abu al-Aliyah", "Ash-Sha'bi", "Ikrimah"],
    extreme: ["Go in the morning, we follow: who passes it on?", "Sa'id ibn al-Musayyib", "Urwah", "Nafi"]
  },
  "His words reminded people that they too would follow soon.": {
    answer: "True",
    harder: "Siyar 2/615: Abu Hurairah told the dead: we are coming after you.",
    expert: "Abu Hurairah's funeral words said: you go first, we follow.",
    superHard: "Go in the evening, we go in the morning, said Abu Hurairah.",
    extreme: "At each funeral, Abu Hurairah reminded himself of his own death."
  },
  "What did Abu Hurairah hold on Fridays as he narrated?": {
    answer: "The two knobs of the minbar",
    harder: ["Siyar 2/623: fa-yaqbidu ala rummanatay al-____: what?", "Door", "Wall", "Lamp"],
    expert: ["Standing on Fridays, Abu Hurairah gripped what?", "A palm trunk", "A rope", "His sword"],
    superHard: ["Rummanatay al-minbar: what did he hold?", "The steps of the minbar", "The cloth of the minbar", "The base of the minbar"],
    extreme: ["Muhammad ibn Zayd saw him hold what as he told hadith?", "His staff", "A Quran", "A cup"]
  },
  "How did Abu Hurairah open his Friday narrating?": {
    answer: "Abu al-Qasim, the truthful, the believed, told us",
    harder: ["Siyar 2/623: as-sadiq al-masduq: whose words opened it?", "Umar, the just, told us", "My friend Ubayy told us", "Aishah told us"],
    expert: ["Before the imam came out, how did Abu Hurairah start each Friday?", "Listen, people of Madinah", "O you who believe", "Peace be upon you"],
    superHard: ["The truthful, the believed: whom did Abu Hurairah name with that?", "Jibril", "Abu Bakr", "Ibn Mas'ud"],
    extreme: ["Holding the minbar, Abu Hurairah began with what words?", "I swear I heard", "Write what I say", "This is my last word"]
  },
  "When did Abu Hurairah stop and sit down?": {
    answer: "When the imam's door opened",
    harder: ["Siyar 2/623: hatta yasma'a fath bab al-maqsurah: when?", "When the sun set", "When the call to Asr came", "When the crowd left"],
    expert: ["Abu Hurairah kept narrating on Fridays until what?", "Until noon", "Until he tired", "Until the market opened"],
    superHard: ["The maqsurah door opening for the imam: what did it mean for Abu Hurairah?", "Time to give the khutbah", "Time to leave", "Time to recite"],
    extreme: ["How did Abu Hurairah know to stop narrating before Jumu'ah?", "The adhan of Fajr", "A bell rang", "The guard told him"]
  },
  "Abu Hurairah gave the Friday khutbah himself every week.": {
    answer: "False",
    harder: "Siyar 2/623: Abu Hurairah gave the khutbah each Friday from the minbar.",
    expert: "Abu Hurairah was the Friday imam of Madinah every week.",
    superHard: "When the imam's door opened, Abu Hurairah climbed the minbar to preach.",
    extreme: "Abu Hurairah narrated hadith only after the Friday prayer ended."
  },
  "To whom did Abu Hurairah read the Quran?": {
    answer: "Ubayy ibn Ka'b",
    harder: ["Siyar 2/627: qara'a ala ____: to whom?", "Uthman", "Abu Musa", "Abu ad-Darda"],
    expert: ["Ad-Dani: Abu Hurairah presented the Quran to which Companion?", "Salim", "Mu'adh", "Abu Zayd"],
    superHard: ["The master of the reciters taught Abu Hurairah. Who was he?", "Ali", "Ibn Abbas", "Tamim ad-Dari"],
    extreme: ["Abu Hurairah's own Quran teacher, the reciter of the Ansar?", "Sa'd ibn Ubadah", "Abu Talhah", "Usayd"]
  },
  "Which reader of Madinah took the Quran from Abu Hurairah?": {
    answer: "Al-A'raj",
    harder: ["Siyar 2/627: akhadha anhu ____ wa Abu Ja'far: who?", "Nafi", "Ibn Kathir", "Abu Amr"],
    expert: ["Abd ar-Rahman ibn Hurmuz read to Abu Hurairah. By what name is he known?", "Al-A'mash", "Ibn Amir", "Ya'qub"],
    superHard: ["Abu Ja'far and whom: who read the Quran to Abu Hurairah?", "Qalun", "Warsh", "Shu'bah"],
    extreme: ["The student of Abu Hurairah in the Quran, known as the lame one?", "Hafs", "Al-Bazzi", "Qunbul"]
  },
  "Adh-Dhahabi: in what was Abu Hurairah a leader?": {
    answer: "The Quran, the Sunnah and fiqh",
    harder: ["Siyar 2/627: ra'sun fi al-Quran wa fi as-sunnah wa fi ____: what?", "Poetry", "Lineage", "Language"],
    expert: ["Adh-Dhahabi lists three fields where Abu Hurairah led. Which?", "Hadith, history and poems", "Quran, war and trade", "Fiqh, medicine and tafsir"],
    superHard: ["In Tadhkirat al-Huffaz and the reciters' book, Abu Hurairah leads in what?", "Rule and war", "Wealth and land", "Riding and shooting"],
    extreme: ["Ra'sun fi: in which three things was Abu Hurairah a head?", "Fasting, prayer and dhikr", "Arabic, grammar and poetry", "Judging, ruling and taxes"]
  },
  "Abu Hurairah knew only hadith and not the Quran.": {
    answer: "False",
    harder: "Siyar 2/627: Abu Hurairah never studied the Quran with a teacher.",
    expert: "Abu Hurairah was a narrator of hadith but no reader of the Quran.",
    superHard: "No one took the Quran from Abu Hurairah.",
    extreme: "Adh-Dhahabi says Abu Hurairah was weak in the Quran."
  },
  "Abu Hurairah said he did not weep for what?": {
    answer: "This world",
    harder: ["Siyar 2/625: ma abki ala ____: for what?", "My life", "My family", "My land"],
    expert: ["Weeping in illness, Abu Hurairah said: not for your what?", "Your Hajj", "Your houses", "Your gold"],
    superHard: ["Salm ibn Bashir heard Abu Hurairah say he did not weep for what?", "His youth", "His money", "His sins"],
    extreme: ["What was Abu Hurairah not sad to leave, by his last words?", "His Quran", "His students", "The Hereafter"]
  },
  "What two things made him weep in his last illness?": {
    answer: "A far journey and little provision",
    harder: ["Siyar 2/625: bu'du safari wa qillatu ____: what?", "Friends", "Time", "Money"],
    expert: ["Ibn al-Mubarak's report: why did Abu Hurairah weep at death?", "Pain and fever", "Leaving Madinah", "His debts"],
    superHard: ["Abu Hurairah wept over the road ahead. What troubled him about it?", "It was dark", "It was cold", "It was crowded"],
    extreme: ["On his deathbed Abu Hurairah feared what for the journey?", "Losing his way", "Robbers", "Thirst"]
  },
  "His slope's way down leads where, he said?": {
    answer: "To Paradise or the Fire",
    harder: ["Siyar 2/625: wa mahbituhu ala ____: where?", "To the grave", "To the Bridge", "To the Scales"],
    expert: ["I have come up a slope, said Abu Hurairah. Its descent leads to what?", "To the sea", "To the market", "To Daws"],
    superHard: ["Abu Hurairah's picture of death: a climb, and the way down ends where?", "At the Kawthar", "At the gate of Madinah", "At his house"],
    extreme: ["Mahbit: where does the way down from his slope end?", "At the Ka'bah", "At Uhud", "At the Suffah"]
  },
  "He said he was sure which way he would be taken.": {
    answer: "False",
    harder: "Siyar 2/625: Abu Hurairah said he knew for sure he would be taken to Paradise.",
    expert: "Abu Hurairah died certain of where he would go.",
    superHard: "On his deathbed Abu Hurairah said: I know my end.",
    extreme: "Abu Hurairah did not weep, for he was sure of Paradise."
  },
  "Who visited Abu Hurairah in his last illness and wished him a cure?": {
    answer: "Marwan",
    harder: ["Siyar 2/625: dakhala ____ ala Abi Hurairah fi shakwah: who?", "Al-Walid", "Ibn Abbas", "Abu Sa'id"],
    expert: ["Shafaka Allah, said a visitor to the dying Abu Hurairah. Who?", "Ibn az-Zubayr", "Ibn Umar", "Al-Hasan"],
    superHard: ["Al-Maqburi tells who came to see Abu Hurairah when he was ill. Who?", "Uthman", "Sa'd", "Ka'b"],
    extreme: ["Which governor of Madinah visited Abu Hurairah as he lay ill?", "Ziyad", "Mu'awiyah", "Amr ibn al-As"]
  },
  "Finish his dua: O Allah, I love to meet You, so...": {
    answer: "Love to meet me",
    harder: ["Siyar 2/625: Allahumma inni uhibbu liqa'ak, fa-____: what?", "Heal me", "Give me time", "Forgive them"],
    expert: ["The dying Abu Hurairah answered the wish for a cure with which dua?", "Keep me in Madinah", "Give me ten more years", "Make me well"],
    superHard: ["Abu Hurairah's last recorded dua asks Allah for what?", "Ease in pain", "Sons and wealth", "A long life"],
    extreme: ["Fa-ahbib liqa'i: what does Abu Hurairah ask of Allah?", "Let me return home", "Let me see Daws", "Let me finish my hadith"]
  },
  "Abu Hurairah asked Allah for a long life at the end.": {
    answer: "False",
    harder: "Siyar 2/625: Abu Hurairah prayed: O Allah, give me more years.",
    expert: "On his deathbed Abu Hurairah asked to be cured.",
    superHard: "Abu Hurairah agreed with Marwan's dua for a cure.",
    extreme: "Abu Hurairah's last dua was for a longer life in Madinah."
  },
  "Hisham ibn Urwah: in which year did Abu Hurairah die?": {
    answer: "Fifty-seven",
    harder: ["Siyar 2/626: sanata sab'in wa khamsin: which year?", "Forty-seven", "Sixty-seven", "Twenty-seven"],
    expert: ["Sufyan from Hisham: the year Aishah and Abu Hurairah died?", "Sixty", "Forty-four", "Seventy"],
    superHard: ["Two years before Mu'awiyah: when did Abu Hurairah die?", "Thirty-five", "Fifty", "Forty"],
    extreme: ["Ibn al-Madini and others follow Hisham: Abu Hurairah died when?", "Seventy-three", "Thirty-two", "Sixty-one"]
  },
  "Who died the same year, says Hisham ibn Urwah?": {
    answer: "Aishah",
    harder: ["Siyar 2/626: anna ____ wa Aba Hurairah mata: who?", "Hafsah", "Umm Salamah", "Maymunah"],
    expert: ["Hisham ibn Urwah pairs Abu Hurairah's death with whose?", "Sa'd", "Ibn Umar", "Abu Musa"],
    superHard: ["Which Mother of the Believers died in fifty-seven too?", "Sawdah", "Zaynab", "Safiyyah"],
    extreme: ["Hisham names one other who died in the year Abu Hurairah died. Who?", "Asma bint Abi Bakr", "Umm Habibah", "Juwayriyah"]
  },
  "Which two Companions walked with his funeral?": {
    answer: "Ibn Umar and Abu Sa'id",
    harder: ["Siyar 2/627: wa shayya'ahu ____: who?", "Anas and Jabir", "Hasan and Husayn", "Ibn Abbas and Zayd"],
    expert: ["Two Companions of Madinah followed Abu Hurairah's bier. Who?", "Talhah and Sa'd", "Ali and Ammar", "Ubayy and Mu'adh"],
    superHard: ["Behind the funeral of Abu Hurairah walked which pair?", "Abu Bakr and Umar", "Bilal and Salman", "Ibn Mas'ud and Abu Dharr"],
    extreme: ["The son of Umar and the son of Malik walked with him. Who are they?", "Ibn Abbas and Anas", "Usamah and Zayd", "Jabir and Ka'b"]
  },
  "Where was Abu Hurairah buried?": {
    answer: "Al-Baqi",
    harder: ["Siyar 2/627: wa dufina bi-____: where?", "Al-Aqiq", "Dhul Hulayfah", "Quba"],
    expert: ["The graveyard of Madinah where Abu Hurairah lies?", "Al-Ma'la", "Uhud", "Badr"],
    superHard: ["After Asr, Abu Hurairah was laid to rest where?", "In his house", "In Daws", "In Makkah"],
    extreme: ["Al-Walid ibn Utbah led the prayer, then he was buried where?", "In Bahrain", "In al-Jurf", "In Sham"]
  },
  "His funeral prayer was after Asr.": {
    answer: "True",
    harder: "Siyar 2/627: al-Walid ibn Utbah prayed over Abu Hurairah after Asr.",
    expert: "Abu Hurairah's funeral prayer was led after the Asr prayer.",
    superHard: "The governor al-Walid led Abu Hurairah's janazah after Asr.",
    extreme: "Ba'd al-asr: Abu Hurairah's funeral prayer came after Asr."
  },
  "How many hadith are in Abu Hurairah's musnad?": {
    answer: "5,374",
    harder: ["Siyar 2/632: khamsatu alafin wa thalathu mi'ah ____: how many?", "5,300", "5,474", "3,574"],
    expert: ["Adh-Dhahabi counts the hadith in his musnad. How many?", "2,210", "1,286", "7,500"],
    superHard: ["The musnad of the master of the memorizers holds how many hadith?", "4,000", "8,374", "3,000"],
    extreme: ["More than five thousand: the exact count of his musnad?", "5,147", "5,734", "4,537"]
  },
  "How many of his hadith do al-Bukhari and Muslim both have?": {
    answer: "326",
    harder: ["Siyar 2/632: al-muttafaq: how many?", "362", "236", "300"],
    expert: ["Of 5,374, how many are agreed on by both Sahihs?", "216", "426", "632"],
    superHard: ["Thalathu mi'atin wa sittatun wa ishrun: what number is that?", "306", "336", "226"],
    extreme: ["The shared hadith of Abu Hurairah in both Sahihs number?", "98", "191", "516"]
  },
  "How many of his hadith are in al-Bukhari alone?": {
    answer: "93",
    harder: ["Siyar 2/632: infarada al-Bukhari bi-____: how many?", "39", "73", "113"],
    expert: ["Al-Bukhari has some of his hadith that Muslim lacks. How many?", "193", "83", "63"],
    superHard: ["Thalathatun wa tis'una: al-Bukhari alone has how many?", "90", "103", "53"],
    extreme: ["Five fewer than Muslim alone: how many does al-Bukhari alone have?", "88", "99", "103"]
  },
  "How many of his hadith are in Muslim alone?": {
    answer: "98",
    harder: ["Siyar 2/632: wa Muslim bi-____: how many?", "89", "108", "68"],
    expert: ["Muslim alone has some of his hadith that al-Bukhari lacks. How many?", "198", "78", "48"],
    superHard: ["Thamaniyatun wa tis'una: Muslim alone has how many?", "90", "118", "58"],
    extreme: ["Five more than al-Bukhari alone: how many does Muslim alone have?", "96", "88", "103"]
  },
  "Muslim alone has fewer of his hadith than al-Bukhari alone.": {
    answer: "False",
    harder: "Siyar 2/632: Muslim alone has fewer hadith of Abu Hurairah than al-Bukhari alone.",
    expert: "Al-Bukhari alone has more of Abu Hurairah's hadith than Muslim alone.",
    superHard: "Muslim alone has 93 of his hadith and al-Bukhari alone 98.",
    extreme: "Al-Bukhari's own share of his hadith is larger than Muslim's own share."
  },
  // Hamzah. His life in order: Siyar A'lam an-Nubala 1/171-184 and the hadith of Bukhari, Abu Dawud and Ibn Majah.
  // Siyar 1/171-184: Hamzah's name, Badr, Uhud and the martyrs.
  "What title does adh-Dhahabi give Hamzah?": {
    answer: "The lion of Allah",
    harder: ["Siyar 1/172: al-batal, ad-dirgham, ____: which title?", "The sword of Islam", "The firm one", "The hero of Hunayn"],
    expert: ["Ad-Dirgham, the fierce one, is followed in Siyar by which title of Hamzah?", "The guardian of the Kaaba", "The father of the poor", "The sword of Allah"],
    superHard: ["Asad Allah: what does Hamzah's famous title mean?", "The pride of Quraysh", "The servant of the Kaaba", "The friend of Allah"],
    extreme: ["Adh-Dhahabi's list for Hamzah: the imam, the hero, the fierce one, and what?", "The scholar of Makkah", "The first caller to prayer", "The guardian of the poor"]
  },
  "Which kunya was Hamzah known by?": {
    answer: "Abu Umarah",
    harder: ["Siyar 1/172: Abu ____, wa Abu Ya'la: which kunya?", "Abu Hafs", "Abu Sulayman", "Abu Muhammad"],
    expert: ["Besides Abu Ya'la, by which kunya was the lion of Allah known?", "Abu Turab", "Abu al-Fadl", "Abu Abdillah"],
    superHard: ["Hamzah's kunyas in Siyar are Abu Ya'la and which other?", "Abu Talib", "Abu Salamah", "Abu Ishaq"],
    extreme: ["Which kunya, after a son, did Hamzah carry first in Siyar?", "Abu Sufyan", "Abu Ubaydah", "Abu Bakr"]
  },
  "Which clan of Quraysh was Hamzah from?": {
    answer: "Banu Hashim",
    harder: ["Siyar 1/172: al-Qurashi, al-____, al-Makki: which clan?", "Banu Zuhrah", "Banu Adiyy", "Banu Asad"],
    expert: ["The uncle of the Prophet ﷺ belonged to which clan, like Abd al-Muttalib?", "Banu Nawfal", "Banu Jumah", "Banu Sahm"],
    superHard: ["Hamzah ibn Abd al-Muttalib ibn Hashim: which clan does his name show?", "Banu Abd Shams", "Banu Taym", "Banu Makhzum"],
    extreme: ["Adh-Dhahabi calls Hamzah al-Hashimi. Which clan is that?", "Banu Umayyah", "Banu Kinanah", "Banu Amir"]
  },
  "Hamzah was both a man of Badr and a martyr.": {
    answer: "True",
    harder: "Siyar 1/172: adh-Dhahabi calls Hamzah al-Badri, ash-Shahid.",
    expert: "Hamzah fought at Badr and fell as a martyr at Uhud.",
    superHard: "Hamzah's titles in Siyar include both Badri and martyr.",
    extreme: "Adh-Dhahabi lists Hamzah among the men of Badr and the martyrs."
  },
  "When Hamzah became Muslim, what did Quraysh understand?": {
    answer: "The Prophet ﷺ was now protected",
    harder: ["Siyar 1/172: alimat Quraysh anna rasulallah ﷺ qad ____: what?", "He would leave Makkah", "He would stop preaching", "He had become a king"],
    expert: ["Ibn Ishaq: Hamzah's Islam showed Quraysh what about the Prophet ﷺ?", "He had many followers", "He had wealth", "He would fight them at once"],
    superHard: ["Imtana': what did Quraysh see had changed for the Prophet ﷺ?", "He had left Banu Hashim", "He was going to Ta'if", "He had stopped praying at the Kaaba"],
    extreme: ["Quraysh knew Hamzah would stand by the Prophet ﷺ. What did that mean for him?", "He would be driven out", "He would lose his uncle", "He would need to hide"]
  },
  "What did Quraysh do after Hamzah became Muslim?": {
    answer: "Held back from some of their harm",
    harder: ["Siyar 1/172: fa-kaffu an ba'di ____: what?", "They made peace", "They left Makkah", "They asked for a duel"],
    expert: ["Ibn Ishaq: after Hamzah's Islam, Quraysh did what to their harm?", "Doubled it", "Hid it", "Turned it on Hamzah only"],
    superHard: ["Kaffu: with Hamzah standing by him ﷺ, Quraysh did what?", "Made Hamzah their chief", "Sent him to Abyssinia", "Asked Abu Talib to judge"],
    extreme: ["How did Quraysh treat the Prophet ﷺ once Hamzah was Muslim?", "Exactly as before", "Much worse", "With full respect"]
  },
  "Who reports how Quraysh changed when Hamzah became Muslim?": {
    answer: "Ibn Ishaq",
    harder: ["Siyar 1/172: qala ____: lamma aslama Hamzah: who said it?", "Az-Zuhri", "Musa ibn Uqbah", "Urwah"],
    expert: ["The writer of the Sirah who says Quraysh held back after Hamzah's Islam?", "Ibn Hisham", "Al-Waqidi", "Ibn Sa'd"],
    superHard: ["Which early historian does adh-Dhahabi quote on Hamzah's Islam?", "At-Tabari", "Ibn Kathir", "Al-Baladhuri"],
    extreme: ["The Sirah writer quoted in Siyar 1/172 on Hamzah's Islam?", "Abu Ishaq as-Sabi'i", "Ishaq ibn Rahawayh", "Ibn Abi Ishaq"]
  },
  "Quraysh became harsher on the Prophet ﷺ after Hamzah's Islam.": {
    answer: "False",
    harder: "Siyar 1/172: after Hamzah's Islam, Quraysh did more harm to the Prophet ﷺ.",
    expert: "Ibn Ishaq says Hamzah's Islam made Quraysh harm the Prophet ﷺ more.",
    superHard: "Quraysh saw Hamzah's Islam as a reason to attack the Prophet ﷺ harder.",
    extreme: "Hamzah's Islam gave the Prophet ﷺ no protection in Makkah."
  },
  "At Badr, whom did the Prophet ﷺ tell Ali to call?": {
    answer: "Hamzah",
    harder: ["Siyar 1/172: qala li rasulullah ﷺ: nadi ____: whom?", "Ubaydah", "Mus'ab", "Bilal"],
    expert: ["Ali was told on the day of Badr to call which man?", "Sa'd ibn Mu'adh", "Umar", "Abu Bakr"],
    superHard: ["Harithah ibn Mudarrib from Ali: Call him, he ﷺ said. Who?", "Az-Zubayr", "Abu Ubaydah", "Talhah"],
    extreme: ["Before the man on the red camel was named, he ﷺ told Ali to call whom?", "Al-Abbas", "Ja'far", "Zayd"]
  },
  "Whom did Hamzah face in single combat at Badr?": {
    answer: "Utbah ibn Rabi'ah",
    harder: ["Siyar 1/172: fa-baraza yawma'idhin Hamzah ____: whom?", "Shaybah ibn Rabi'ah", "Al-Walid ibn Utbah", "Umayyah ibn Khalaf"],
    expert: ["Hamzah's opponent at Badr was a chief of Abd Shams. Who?", "Zam'ah ibn al-Aswad", "Uqbah ibn Abi Mu'ayt", "Al-Walid ibn al-Mughirah"],
    superHard: ["Hamzah named the man on the red camel. Who was he, his foe that day?", "Abu Jahl", "Abu Lahab", "An-Nadr ibn al-Harith"],
    extreme: ["Mubarazah at Badr: Hamzah's man was Shaybah's brother. Who?", "Amr ibn Hisham", "Ubayy ibn Khalaf", "Nawfal ibn Khuwaylid"]
  },
  "Who tells of the call to Hamzah at Badr?": {
    answer: "Ali",
    harder: ["Siyar 1/172: Abu Ishaq an Harithah ibn Mudarrib an ____: from whom?", "Ibn Mas'ud", "Al-Bara", "Ammar"],
    expert: ["Harithah ibn Mudarrib narrates the red camel story from which Companion?", "Abu Talhah", "Az-Zubayr", "Sa'd"],
    superHard: ["The Companion who was told: call Hamzah, and narrates it?", "Ubaydah", "Abu Bakr", "Bilal"],
    extreme: ["Which of the three Badr duelists narrates the call to Hamzah?", "Ubaydah ibn al-Harith", "Hamzah himself", "Mus'ab"]
  },
  "Utbah won the duel against Hamzah.": {
    answer: "False",
    harder: "Siyar 1/172: Utbah overcame Hamzah in the duel at Badr.",
    expert: "Ali reports that Hamzah fell to Utbah at Badr.",
    superHard: "Hamzah lost his duel at Badr and was carried away.",
    extreme: "The man on the red camel defeated Hamzah at Badr."
  },
  "Whose slave was Wahshi?": {
    answer: "Jubayr ibn Mut'im",
    harder: ["Siyar 1/174: kuntu abda ____: whose slave?", "Hind", "Abu Sufyan", "Ikrimah"],
    expert: ["Wahshi's master, whose uncle fell at Badr, was who?", "Tu'aymah ibn Adiyy", "Safwan ibn Umayyah", "Amr ibn al-As"],
    superHard: ["Bukhari 4072: my master said to me: who was Wahshi's master?", "Suhayl ibn Amr", "Abu Jahl", "Ubayy ibn Khalaf"],
    extreme: ["The Qurashi who promised Wahshi freedom, later a Companion, was who?", "Hakim ibn Hizam", "Abu al-As", "Khalid ibn al-Walid"]
  },
  "Whose death at Badr made Jubayr want revenge?": {
    answer: "His uncle Tu'aymah",
    harder: ["Bukhari 4072: in revenge for ____: whom?", "His cousin Nawfal", "His father Mut'im", "His brother Adiyy"],
    expert: ["Hamzah had struck down Tu'aymah ibn Adiyy at Badr. Who was he to Jubayr?", "His son", "His father", "His teacher"],
    superHard: ["Siyar 1/174: wa kana ammuhu ____ qutila yawma Badr: who?", "His cousin Abu Sufyan", "His brother Ma'bad", "His nephew Ubaydullah"],
    extreme: ["Jubayr wanted Hamzah for which relative fallen at Badr?", "His grandfather", "His father-in-law", "His servant"]
  },
  "What kind of fighter was Wahshi?": {
    answer: "A spear thrower who seldom missed",
    harder: ["Siyar 1/175: wa kuntu sahiba ____ armi: of what?", "An archer who never missed", "A fast swordsman", "A strong wrestler"],
    expert: ["Qalla ma ukhti'u biha: Wahshi said this of what weapon?", "A sling stone", "A bow", "A dagger"],
    superHard: ["Wahshi of Abyssinia was known for what skill?", "Fighting on horseback", "Night raids", "Breaking shields"],
    extreme: ["Why could Wahshi strike from far behind a rock?", "He was a skilled archer", "He had a long sword", "He set a trap"]
  },
  "Wahshi was promised his freedom.": {
    answer: "True",
    harder: "Siyar 1/174-175: Jubayr said: if you strike down Hamzah, you are free.",
    expert: "Bukhari 4072: Wahshi's master offered him his freedom for Hamzah.",
    superHard: "Wahshi fought at Uhud to win his freedom from Jubayr.",
    extreme: "Fa-anta hurr: Jubayr promised Wahshi he would be set free."
  },
  "What is Aynayn?": {
    answer: "A mountain below Uhud",
    harder: ["Siyar 1/178: wa Aynun: ____ tahta Uhud: what?", "A well", "A valley", "A town"],
    expert: ["The year of Aynayn is named after what place?", "A mountain near Badr", "A spring in Makkah", "A fort of Khaybar"],
    superHard: ["Bukhari 4072 explains Aynayn as what?", "A hill near Quba", "A market of Ta'if", "A pass near Hunayn"],
    extreme: ["Sanat Aynayn: Wahshi's name for the year of Uhud comes from what?", "A battle of the Ansar", "A drought", "A peace treaty"]
  },
  "What lies between Aynayn and Uhud?": {
    answer: "A valley",
    harder: ["Siyar 1/178: baynahu wa bayna Uhud ____: what?", "A river", "A wall", "A trench"],
    expert: ["Between the mountain Aynayn and Uhud lies what, says the report?", "A palm grove", "A well", "A plain of sand"],
    superHard: ["Bukhari 4072: what separates Aynayn from Uhud?", "A road", "A town", "A fort"],
    extreme: ["Aynun, a mountain below Uhud, has what between it and Uhud?", "Nothing at all", "A camp", "A lake"]
  },
  "Who called out for a duel before Hamzah answered?": {
    answer: "Siba'",
    harder: ["Siyar 1/178: qala ____: hal min mubariz? Who?", "Talhah ibn Abi Talhah", "Ubayy ibn Khalaf", "Ikrimah"],
    expert: ["At Uhud, who cried: is there anyone to duel?", "Abu Sufyan", "Khalid ibn al-Walid", "Amr ibn al-As"],
    superHard: ["Hamzah answered the call to duel of which man of Khuza'ah?", "Wahshi", "Jubayr", "Safwan"],
    extreme: ["Ibn Umm Anmar called for a duel at Uhud. What was his name?", "Utbah", "Shaybah", "Tu'aymah"]
  },
  "Aynayn is a mountain near Badr.": {
    answer: "False",
    harder: "Siyar 1/178: Aynayn is a mountain beside Badr.",
    expert: "The year of Aynayn is named after a hill at Badr.",
    superHard: "Bukhari 4072 places Aynayn next to the wells of Badr.",
    extreme: "Aynun lies between Makkah and Badr."
  },
  "What did Hamzah look like among the people at Uhud, Wahshi said?": {
    answer: "A grey camel",
    harder: ["Siyar 1/175: mithla al-jamal al-____: what colour?", "White", "Red", "Black"],
    expert: ["Wahshi compared Hamzah in the ranks at Uhud to what?", "A roaring lion", "A tall tree", "A falling rock"],
    superHard: ["Al-awraq: what did Wahshi say Hamzah was like?", "A desert wolf", "A swift horse", "A storm cloud"],
    extreme: ["In the thick of the people, Wahshi saw Hamzah as what?", "A red camel", "A white horse", "A black bull"]
  },
  "What was Wahshi doing when the armies met at Uhud?": {
    answer: "Looking for Hamzah",
    harder: ["Siyar 1/175: wa kharajtu anzuru ____: what?", "Guarding Hind", "Holding the banner", "Carrying water"],
    expert: ["Wahshi took his spear at Uhud and went out to do what?", "Fight anyone near", "Watch the camels", "Bring back arrows"],
    superHard: ["Akhadhtu harbati: what did Wahshi then do at Uhud?", "Hid it in the camp", "Gave it to Jubayr", "Threw it at Ali"],
    extreme: ["Once the armies met, Wahshi's only aim at Uhud was what?", "Taking spoils", "Saving Jubayr", "Running away"]
  },
  "Who came at Hamzah before Wahshi could?": {
    answer: "Siba' of Khuza'ah",
    harder: ["Siyar 1/175: taqaddamani ilayhi ____: who?", "Talhah of Abd ad-Dar", "Ikrimah of Makhzum", "Ubayy of Jumah"],
    expert: ["Siba' ibn Abd al-Uzza went ahead of Wahshi. Which tribe was he from?", "Thaqif", "Hawazin", "Kinanah"],
    superHard: ["As Wahshi got ready, who stepped toward Hamzah first?", "Abu Sufyan", "Khalid", "Wahshi's master"],
    extreme: ["The man of Khuza'ah who stepped toward Hamzah first: name and tribe?", "Utbah of Abd Shams", "Amr of Sahm", "Abu Jahl of Makhzum"]
  },
  "Wahshi says Hamzah fought bravely at Uhud.": {
    answer: "True",
    harder: "Siyar 1/175: Wahshi saw Hamzah cutting through the people with his sword.",
    expert: "Like a grey camel, Hamzah pressed through the ranks at Uhud.",
    superHard: "Wahshi said nothing stood before Hamzah's sword at Uhud.",
    extreme: "Even his foe Wahshi describes Hamzah's courage at Uhud."
  },
  "Whose women did he ﷺ hear weeping after Uhud?": {
    answer: "Banu Abd al-Ashhal",
    harder: ["Ibn Majah 1591: nisa' Bani ____: which clan?", "Banu Salimah", "Banu Awf", "Banu Sa'idah"],
    expert: ["Siyar 1/174: the women of which Ansari clan wept for their dead?", "Banu an-Najjar", "Banu Zafar", "Banu Harithah"],
    superHard: ["Sa'd ibn Mu'adh's clan: whose women wept after Uhud?", "Banu Qurayzah", "Banu Qaynuqa", "Banu Bayadah"],
    extreme: ["Returning from Uhud, he ﷺ passed the weeping women of which clan?", "Banu Muttalib", "Banu Hashim", "Banu Ghifar"]
  },
  "What did the Prophet ﷺ say about Hamzah then?": {
    answer: "He has no one to weep for him",
    harder: ["Ibn Majah 1591: lakin Hamzah la ____ lahu: what?", "Grave", "Shroud", "Son"],
    expert: ["Siyar 1/174: hearing the women, what did he ﷺ say of Hamzah?", "He is the best of them", "Let no one weep for him", "He was far from home"],
    superHard: ["La bawakiya lah: what did he ﷺ mean about Hamzah?", "He had no grave", "He had no shroud", "He had no sons"],
    extreme: ["Ibn Umar: what did he ﷺ say that made the Ansar women weep for Hamzah?", "Hamzah is in Paradise", "Hamzah was my uncle", "Hamzah fought best"]
  },
  "What did he ﷺ tell the women when he woke?": {
    answer: "Go home and stop wailing",
    harder: ["Ibn Majah 1591: murūhunna fal-yarji'na: what then?", "Stay until Fajr", "Weep for Hamzah too", "Come to the mosque"],
    expert: ["Siyar 1/174: waking to find them still weeping, he ﷺ said what?", "Let them weep all night", "Bring food for them", "Call their men"],
    superHard: ["La yabkina ala halik ba'd al-yawm: what did he ﷺ forbid?", "Visiting graves", "Praying for the dead", "Washing the dead"],
    extreme: ["After the women wept for Hamzah by his door, he ﷺ said what?", "Thank you, stay", "Weep in the mosque", "Come back tomorrow"]
  },
  "Hamzah had many relatives in Madinah to weep for him.": {
    answer: "False",
    harder: "Ibn Majah 1591: many women of Hamzah's family wept for him in Madinah.",
    expert: "Siyar 1/174: the Banu Abd al-Ashhal women were already weeping for Hamzah.",
    superHard: "He ﷺ said Hamzah had more mourners than anyone.",
    extreme: "The Ansar women did not weep for Hamzah."
  },
  "What was Hamzah shrouded in?": {
    answer: "A short striped cloak",
    harder: ["Siyar 1/177: wa kuffina fi ____: what?", "A white sheet", "His armor", "A silk robe"],
    expert: ["Namirah: what was the cloth that shrouded Hamzah?", "Three Yemeni cloths", "A long woolen blanket", "A cotton gown"],
    superHard: ["Anas: Hamzah was shrouded in one piece of what?", "Linen from Egypt", "A tent cloth", "A cloak of Persia"],
    extreme: ["Tirmidhi 1016: what was called for to shroud Hamzah?", "A Yemeni burdah", "A woolen kisa", "A white izar"]
  },
  "When the cloak covered his head, what happened?": {
    answer: "His feet showed",
    harder: ["Siyar 1/177: idha khummira ra'suhu badat ____: what?", "Hands", "Shoulders", "Chest"],
    expert: ["Anas: pulling the namirah over Hamzah's head left what bare?", "His face", "His arms", "Nothing"],
    superHard: ["Tirmidhi 1016: the cloak covered the head and showed what?", "His back", "His hair", "His chest"],
    extreme: ["Musa ibn Uqbah: raised to his head, the cloak showed what?", "His knees", "His hands", "His side"]
  },
  "How did they cover Hamzah's feet?": {
    answer: "With plants",
    harder: ["Siyar 1/179: fa-ghattaw qadamayhi bi-shay'in min al-____: what?", "Sand", "Cloth", "Stones"],
    expert: ["Musa ibn Uqbah: the cloak was short, so Hamzah's feet were covered with what?", "Palm leaves only", "Sheepskin", "His shield"],
    superHard: ["When the cloak could not reach Hamzah's feet, what was used?", "Another cloak", "His turban", "Earth"],
    extreme: ["Min ash-shajar: what covered Hamzah's feet in the grave?", "Leather", "A second shroud", "Wool"]
  },
  "Hamzah was buried in rich, long cloth.": {
    answer: "False",
    harder: "Siyar 1/177: Hamzah was shrouded in a long cloak that covered all of him.",
    expert: "Anas says Hamzah's shroud reached from his head to his feet.",
    superHard: "Hamzah was buried in fine new cloth from Makkah.",
    extreme: "Musa ibn Uqbah: there was cloth to spare for Hamzah's shroud."
  },
  "Who brought two cloths for Hamzah at Uhud?": {
    answer: "Safiyyah, his sister",
    harder: ["Siyar 1/183: ja'at ____ yawma Uhud ma'aha thawban: who?", "Fatimah, his niece", "Umm Ayman", "Nusaybah"],
    expert: ["Urwah: which woman came on the day of Uhud with two cloths?", "Hind", "Asma", "Umm Sulaym"],
    superHard: ["Az-Zubayr's mother came to Uhud with cloths for her brother. Who?", "Khadijah", "Arwa", "Atikah"],
    extreme: ["Hamzah's sister, aunt of the Prophet ﷺ, came with two cloths. Her name?", "Umm Salamah", "Ruqayyah", "Umm Kulthum"]
  },
  "Whom did the Prophet ﷺ send to hold Safiyyah back?": {
    answer: "Az-Zubayr",
    harder: ["Siyar 1/183: fa-ba'atha ilayha ____ yahbisuha: whom?", "Ali", "Talhah", "Abu Bakr"],
    expert: ["He ﷺ did not want Safiyyah to see Hamzah. Which son did he send to her?", "Mus'ab", "Abdullah", "Zayd"],
    superHard: ["Urwah: who was sent to stop Safiyyah and take the two cloths?", "Umar", "Ammar", "Sa'd"],
    extreme: ["Safiyyah's son, sent to hold her back at Uhud, was who?", "Ja'far", "Al-Abbas", "Abu Ubaydah"]
  },
  "Who lay beside Hamzah when Safiyyah came?": {
    answer: "A man of the Ansar",
    harder: ["Siyar 1/183: wa kana ila janbi Hamzah qatil min al-____: whom?", "Muhajirun", "Quraysh", "Bedouins"],
    expert: ["Urwah: the man beside Hamzah, who shared the cloths, was from where?", "From Makkah", "From Abyssinia", "From Daws"],
    superHard: ["Beside Hamzah at Uhud lay a fallen man. Who was he?", "Mus'ab ibn Umayr", "Abdullah ibn Jahsh", "His own son"],
    extreme: ["The second cloth went to whom, says Urwah?", "Wahshi", "A man of Quraysh", "Safiyyah"]
  },
  "How were the two cloths shared?": {
    answer: "By drawing lots",
    harder: ["Siyar 1/183: fa-____ baynahuma: how?", "They cut them", "They asked Safiyyah", "They gave both to Hamzah"],
    expert: ["Ashimu baynahuma: what did he ﷺ order for the two cloths?", "Give both to the Ansari", "Keep them for later", "Burn one"],
    superHard: ["Urwah: whichever got the better cloth by what method kept it?", "By age", "By tribe", "By who fell first"],
    extreme: ["How was it decided which man got the better of Safiyyah's cloths?", "Hamzah came first as uncle", "The Ansar chose", "Safiyyah chose"]
  },
  "They gave Hamzah the better cloth because he was the Prophet's ﷺ uncle.": {
    answer: "False",
    harder: "Siyar 1/183: the better cloth went to Hamzah as the Prophet's ﷺ uncle.",
    expert: "Urwah says the Ansari got the smaller cloth because Hamzah came first.",
    superHard: "No lots were drawn: Hamzah was given the finer of Safiyyah's cloths.",
    extreme: "They chose the better cloth for Hamzah without asking."
  },
  "How did he ﷺ choose who went first into the grave?": {
    answer: "Who knew more Quran",
    harder: ["Bukhari 1343: ayyuhum akthar akhdhan li-l-____? For what?", "Wealth", "Battles", "Years"],
    expert: ["Of two martyrs in one grave at Uhud, which was placed first?", "The elder one", "The first to fall", "The one of Quraysh"],
    superHard: ["Jabir: he ﷺ asked a question before each burial at Uhud. About what?", "Their tribes", "Their debts", "Their children"],
    extreme: ["Anas in Tirmidhi 1016: who was put nearer the qiblah in a shared grave?", "The bravest", "The youngest", "The one with sons"]
  },
  "What did he ﷺ say over the martyrs of Uhud?": {
    answer: "I will be a witness over these",
    harder: ["Bukhari 1343: ana ____ ala ha'ula'i yawm al-qiyamah: what?", "An intercessor for", "A host for", "A guard over"],
    expert: ["Jabir: burying the martyrs of Uhud, he ﷺ said he would be what for them?", "Their imam in Paradise", "Their avenger", "Their heir"],
    superHard: ["Siyar 1/177: ana shahidun alaykum: what did he ﷺ say over Uhud's dead?", "Bury them in Makkah", "Wash them well", "Let them be named"],
    extreme: ["On the Day of Resurrection, what will he ﷺ be for Uhud's martyrs?", "Their judge", "Their scribe", "Their guide only"]
  },
  "How were Hamzah and the other martyrs of Uhud buried?": {
    answer: "With their blood, unwashed",
    harder: ["Bukhari 1343: bi-dima'ihim, wa lam ____: what was not done?", "Prayed over in Makkah", "Wrapped", "Named"],
    expert: ["Jabir: what did he ﷺ order about washing the martyrs of Uhud?", "Wash them three times", "Wash only the faces", "Wash them with lote leaves"],
    superHard: ["The martyrs of Uhud went into the earth how, says Jabir?", "After a full wash", "In new white shrouds", "Each alone"],
    extreme: ["Lam yughassalu: what is the ruling Jabir shows for those martyrs?", "Washed like others", "Washed by family", "Washed after Asr"]
  },
  "Two martyrs could share one cloth at Uhud.": {
    answer: "True",
    harder: "Bukhari 1343: he ﷺ gathered every two martyrs of Uhud in one cloth.",
    expert: "Jabir says the martyrs of Uhud were shrouded two to one cloth.",
    superHard: "Siyar 1/177: two and three men were shrouded in one cloth.",
    extreme: "With few cloths and many dead, martyrs shared shrouds at Uhud."
  },
  "Where did Allah put the souls of the martyrs of Uhud?": {
    answer: "In green birds",
    harder: ["Abu Dawud 2520: fi ajwafi tayrin ____: what colour?", "White", "Golden", "Blue"],
    expert: ["Ibn Abbas: when your brothers fell at Uhud, where were their souls placed?", "In white doves", "In lamps of silver", "In rivers of milk"],
    superHard: ["Siyar 1/183: arwahahum fi ajwafi tayr: what kind of birds?", "Black birds", "Red birds", "Sea birds"],
    extreme: ["Which birds go down to the rivers of Paradise holding the martyrs' souls?", "Golden eagles", "White swans", "Silver hawks"]
  },
  "Where do the green birds of the martyrs rest?": {
    answer: "In lamps of gold under the Throne",
    harder: ["Abu Dawud 2520: ta'wi ila qanadil min ____: of what?", "Silver in the gardens", "Light in the sky", "Pearl by the rivers"],
    expert: ["Ibn Abbas: hung in the shade of the Throne are what, where the birds rest?", "Nests of pearl", "Trees of gold", "Tents of silk"],
    superHard: ["Siyar 1/183: mu'allaqah fi zill al-arsh: what hangs there?", "Gardens", "Cups", "Palaces"],
    extreme: ["After eating from Paradise, where do the martyrs' birds go to rest?", "Under the Lote Tree", "On the Kaaba of the sky", "In the clouds"]
  },
  "Which ayah came down about the martyrs in green birds?": {
    answer: "3:169",
    harder: ["Abu Dawud 2520: wa la tahsabanna alladhina qutilu: which ayah?", "2:154", "4:69", "47:4"],
    expert: ["Siyar 1/184: Al Imran: what number is the ayah sent down for them?", "3:154", "3:139", "3:200"],
    superHard: ["Do not think those slain in Allah's way are dead. Which ayah?", "9:111", "61:4", "22:58"],
    extreme: ["Allah said: I will tell them, and sent down which ayah of Al Imran?", "3:110", "3:103", "3:185"]
  },
  "The martyrs asked who would tell their brothers, and Allah said: I will.": {
    answer: "True",
    harder: "Abu Dawud 2520: Allah said: I will tell them about you.",
    expert: "Siyar 1/183: ana uballighuhum ankum, said Allah to the martyrs.",
    superHard: "The martyrs wanted their brothers to know they were alive in Paradise.",
    extreme: "Allah answered the martyrs' wish by sending down 3:169."
  },
  "What did he ﷺ wish when he remembered the people of Uhud?": {
    answer: "To have stayed with them",
    harder: ["Siyar 1/184: lawadidtu anni ghudirtu: what did he ﷺ wish?", "To have won that day", "To have saved Hamzah", "To have prayed there each week"],
    expert: ["Jabir: speaking of Uhud's people, what did he ﷺ say he wished, by Allah?", "To be buried in Makkah", "To see Uhud again", "To fight them again"],
    superHard: ["Ghudirtu: what did he ﷺ long for, remembering Uhud?", "A long life", "A great victory", "A new mosque"],
    extreme: ["Mentioning the martyrs of Uhud, he ﷺ swore and wished for what?", "To bring them back", "To raise a building there", "To have their names written"]
  },
  "Where did he ﷺ say his companions were left?": {
    answer: "At the foot of the mountain",
    harder: ["Siyar 1/184: ashab ____ al-jabal: where?", "The peak of", "The far side of", "A cave in"],
    expert: ["Fahs al-jabal: where did the people of Uhud lie, in his ﷺ words?", "On the hilltop", "Inside the valley of Aqiq", "Beside the well"],
    superHard: ["Jabir: by Allah, I wish I had stayed with the companions of where?", "The trench", "The tree", "The cave"],
    extreme: ["Where were Uhud's martyrs left, in the words he ﷺ swore by?", "In al-Baqi", "At Quba", "By the Kaaba"]
  },
  "Which Companion reports his ﷺ wish?": {
    answer: "Jabir ibn Abdullah",
    harder: ["Siyar 1/184: an Abd ar-Rahman ibn Jabir an ____: from whom?", "Anas ibn Malik", "Ibn Abbas", "Abu Hurairah"],
    expert: ["Abd ar-Rahman narrates the wish about Uhud from his father. Who?", "Abu Sa'id", "Al-Bara", "Ka'b ibn Malik"],
    superHard: ["Whose father, Abdullah, fell at Uhud, and who narrates this wish?", "Sa'd ibn Abi Waqqas", "Talhah", "Ibn Mas'ud"],
    extreme: ["Ibn Ishaq: Asim ibn Umar from Abd ar-Rahman from his father. Who?", "Ubayy ibn Ka'b", "Zayd ibn Thabit", "Ibn Umar"]
  },
  "He ﷺ meant he wished he had fallen with them.": {
    answer: "True",
    harder: "Siyar 1/184: yaqul: qutiltu ma'ahum, explaining his ﷺ wish.",
    expert: "Jabir explains: he ﷺ meant he wished he had died with them.",
    superHard: "To be left with them at the foot of the mountain meant falling with them.",
    extreme: "His ﷺ wish was to have been a martyr of Uhud with them."
  },
  "What did Hamzah's daughter call as the Prophet ﷺ left Makkah?": {
    answer: "Uncle, uncle!",
    harder: ["Bukhari 4251: tunadi: ya ____, ya ____: what?", "Father, father!", "Brother, brother!", "Mother, mother!"],
    expert: ["Leaving Makkah after the Umrah, a little girl ran after him ﷺ calling what?", "Take me with you!", "Help me!", "Do not go!"],
    superHard: ["Al-Bara: what did the daughter of Hamzah cry out as she followed?", "Who will feed me?", "Where is my father?", "Wait, wait!"],
    extreme: ["Ya amm, ya amm: what words did the girl call out?", "My father! My father!", "Help me, help me!", "Wait for me!"]
  },
  "Which three men asked to raise her?": {
    answer: "Ali, Ja'far and Zayd",
    harder: ["Bukhari 4251: fakhtasama fiha ____: who disputed over her?", "Ali, Hasan and Husayn", "Ja'far, Aqil and Ali", "Zayd, Usamah and Ali"],
    expert: ["Al-Bara: in Madinah, who quarreled over Hamzah's daughter?", "Abu Bakr, Umar and Ali", "Al-Abbas, Ali and Zayd", "Ja'far, Talhah and Ali"],
    superHard: ["My uncle's daughter, my uncle's daughter, my brother's daughter: who said these?", "Ali, Aqil and Zayd", "Ja'far, Al-Abbas and Zayd", "Ali, Ja'far and Usamah"],
    extreme: ["Three men wanted Hamzah's girl. Who were they?", "Uthman, Ali and Zayd", "Ali, Ja'far and Az-Zubayr", "Ja'far, Zayd and Usamah"]
  },
  "To whom did he ﷺ give Hamzah's daughter?": {
    answer: "Her mother's sister",
    harder: ["Bukhari 4251: fa-qada biha li-____: for whom?", "Her uncle Ali", "Her grandmother", "Her brother"],
    expert: ["Ja'far's wife was the girl's aunt. Who got the child?", "Ali, the cousin", "Zayd, the brother", "Fatimah"],
    superHard: ["Al-Bara: the Prophet ﷺ ruled the girl should live with whom?", "The eldest man", "The nearest by blood", "Whoever found her"],
    extreme: ["Khalatuha: to which relative did the girl go?", "Her father's sister", "Her mother", "Her cousin"]
  },
  "What did he ﷺ say about a mother's sister?": {
    answer: "She is like the mother",
    harder: ["Bukhari 4251: al-khalah bi-manzilat al-____: what?", "The aunt", "The sister", "The grandmother"],
    expert: ["Ruling for Ja'far's wife, he ﷺ said a mother's sister has what standing?", "Like a stranger", "Like a servant", "Like a guest"],
    superHard: ["Al-Bara: what rule came from the dispute over Hamzah's daughter?", "The father's sister comes first", "The eldest man decides", "Lots are drawn"],
    extreme: ["Bi-manzilat al-umm: what did he ﷺ say of the khalah?", "She is like a sister", "She is like a guest", "She has no right"]
  },
  "Zayd said she was the daughter of his brother.": {
    answer: "True",
    harder: "Bukhari 4251: Zayd said: she is the daughter of my brother.",
    expert: "Zayd ibn Harithah called Hamzah his brother when asking for the girl.",
    superHard: "Al-Bara: Zayd claimed the girl as his brother's daughter.",
    extreme: "Zayd's claim rested on his brotherhood with Hamzah."
  },
  "Where did Wahshi flee when Makkah was opened?": {
    answer: "Ta'if",
    harder: ["Siyar 1/175: harabtu ila al-____: where?", "Yamamah", "Hims", "Jeddah"],
    expert: ["After the opening of Makkah, which town did Wahshi run to?", "Khaybar", "Najran", "Tabuk"],
    superHard: ["Bukhari 4072: Wahshi stayed in Makkah until Islam spread, then left for where?", "Sham", "Yemen", "Bahrain"],
    extreme: ["Wahshi later came to Madinah with the messengers of which town he had fled to?", "Makkah", "Jeddah", "Najd"]
  },
  "Which lands did Wahshi think of running to?": {
    answer: "Sham or Yemen",
    harder: ["Siyar 1/175: alhaqu bi-____ aw al-Yaman: where?", "Iraq", "Egypt", "Abyssinia"],
    expert: ["When Ta'if sent its delegation, Wahshi thought of fleeing where?", "Persia or Rome", "Abyssinia or Egypt", "Najd or Bahrain"],
    superHard: ["Wahshi said: I will go to Sham, or ____, or any land: which?", "Iraq", "Oman", "Persia"],
    extreme: ["Wahshi's plan, when the earth felt narrow, was to go where?", "Back to Makkah", "To Musaylimah", "To Khaybar"]
  },
  "What did a man tell the worried Wahshi?": {
    answer: "He does not put to death anyone who enters his religion",
    harder: ["Siyar 1/175: inna Muhammad la yaqtulu ahadan ____: who?", "He will take you as a slave", "He sends his foes away", "He pays those who come"],
    expert: ["What words made Wahshi go to Madinah instead of fleeing?", "He forgives only Quraysh", "He wants a ransom", "He is far away"],
    superHard: ["Bukhari 4072: Wahshi was told the Prophet ﷺ does not harm whom?", "Children", "Traders", "Old men"],
    extreme: ["Dakhala fi dinih: what did the man say about those who enter Islam?", "They must leave Makkah", "They must pay zakat first", "They must fight Ta'if"]
  },
  "Wahshi felt safe and calm in Ta'if.": {
    answer: "False",
    harder: "Siyar 1/175: in Ta'if, Wahshi felt at peace and stayed for years.",
    expert: "When Ta'if sent its delegation, Wahshi was happy to stay behind.",
    superHard: "Wahshi never thought of leaving Ta'if for Sham or Yemen.",
    extreme: "Daqat alayya al-ard: Wahshi said the land felt wide and safe."
  },
  "When did he ﷺ pray over the martyrs of Uhud as over the dead?": {
    answer: "A few days before his death",
    harder: ["Siyar 1/181: fa-hadha kana qabla mawtihi ____: when?", "On the day of the battle", "At the next Eid", "After Badr"],
    expert: ["Adh-Dhahabi: the prayer over Uhud's dead in Uqbah's hadith came when?", "Right after the burial", "On the way back from Hunayn", "In the year of Khaybar"],
    superHard: ["Uqbah's report: after praying over Uhud's dead he ﷺ went up the minbar. When was it?", "A month after Uhud", "At the Farewell Hajj", "On the night of Isra"],
    extreme: ["Jabir says they were not prayed over at Uhud. When did he ﷺ pray for them?", "Never", "At the conquest of Makkah", "In the year of Tabuk"]
  },
  "Which Companion reports that prayer?": {
    answer: "Uqbah ibn Amir",
    harder: ["Bukhari 1344: an ____: who narrates the prayer over Uhud's dead?", "Jabir ibn Abdullah", "Abu Sa'id", "Anas ibn Malik"],
    expert: ["Siyar 1/181: from the hadith of whom, in the two Sahihs?", "Abu Hurairah", "Ibn Abbas", "Ammar"],
    superHard: ["The Companion of Juhaynah who saw him ﷺ pray for Uhud's martyrs?", "Abu Musa", "Ka'b ibn Malik", "Mu'adh"],
    extreme: ["Who told of the prayer for Uhud's martyrs and the warning about the world?", "Abu Dharr", "Sahl ibn Sa'd", "Ibn Mas'ud"]
  },
  "What did he ﷺ say he feared for his people after him?": {
    answer: "Competing for the world",
    harder: ["Bukhari 1344: akhafu an tanafasu ____: in what?", "Leaving prayer", "Weak faith", "War with Rome"],
    expert: ["After the prayer for Uhud's dead, what did he ﷺ warn of from the minbar?", "Idol worship", "Forgetting Uhud", "Losing Madinah"],
    superHard: ["Uqbah: I see my pool now, he ﷺ said, and I fear for you what?", "Hunger", "Poverty", "Plague"],
    extreme: ["Not shirk, but what did he ﷺ fear most for his Companions?", "Disobeying their leaders", "Losing battles", "Leaving Arabia"]
  },
  "He ﷺ said he feared his people would go back to idols.": {
    answer: "False",
    harder: "Bukhari 1344: he ﷺ said he feared his people would worship others after him.",
    expert: "From the minbar he ﷺ warned that his people would return to idols.",
    superHard: "Uqbah: his fear for them was shirk, not the world.",
    extreme: "He ﷺ said: I fear you will worship others with Allah after me."
  },
  "Which spear did Wahshi carry against Musaylimah?": {
    answer: "The one that struck Hamzah",
    harder: ["Siyar 1/176: bi-harbati allati ____ biha Hamzah: which?", "A spear from Ta'if", "A spear given by Khalid", "A broken spear"],
    expert: ["Wahshi went to Yamamah with which weapon, by his words in Siyar?", "Abu Bakr's sword", "A bow", "A new lance"],
    superHard: ["Bukhari 4072: Wahshi went out against Musaylimah to make amends with what?", "A sword of Quraysh", "A Persian spear", "His bare hands"],
    extreme: ["Harbati: what did Wahshi say of the spear he took to Yamamah?", "A gift from Abu Bakr", "A new one from Ta'if", "It belonged to Khalid"]
  },
  "Who struck Musaylimah together with Wahshi?": {
    answer: "A man of the Ansar",
    harder: ["Siyar 1/176: wa idha rajulun min al-____ yuriduhu: of whom?", "Muhajirun", "Thaqif", "Bedouins"],
    expert: ["Bukhari 4072: who struck Musaylimah on the head with a sword?", "Khalid", "Wahshi himself", "Abu Bakr's son"],
    superHard: ["Wahshi did not strike alone. Who came from the other side?", "A man of Quraysh", "A man of Daws", "A man of Yemen"],
    extreme: ["Fa-rabbuka a'lamu: who else struck Musaylimah?", "A slave of Ta'if", "A man of Hims", "Musaylimah's guard"]
  },
  "Wahshi said that if he struck down Musaylimah, he had struck whom?": {
    answer: "The best after the Prophet ﷺ and the worst of people",
    harder: ["Siyar 1/176: khayr an-nas ba'd rasulillah ﷺ wa ____: and whom?", "Two good men", "Two of Quraysh", "Two leaders of Makkah"],
    expert: ["Hamzah and Musaylimah: how did Wahshi sum up the two men he struck?", "The bravest and the richest", "The oldest and the youngest", "Two kings"],
    superHard: ["Wahshi weighed his two spear throws. What were the two men to him?", "Two strangers", "Two brothers", "Two enemies alike"],
    extreme: ["Wa qataltu sharr an-nas: how did Wahshi sum up his two throws?", "Both were the worst", "Both were the best", "Both were kings"]
  },
  "Where did Wahshi see Musaylimah standing?": {
    answer: "In a gap in a wall",
    harder: ["Siyar 1/179: qa'im fi thulmati ____: in a gap of what?", "A tent", "A fort tower", "A hill"],
    expert: ["Bukhari 4072: Musaylimah stood near what, like an ash-coloured camel?", "A well", "A gate", "A palm tree"],
    superHard: ["Wahshi saw a man with wild hair standing where?", "On his horse", "In the market", "On a roof"],
    extreme: ["Like a grey camel, his hair messy: where was Musaylimah?", "Behind his army", "Inside his house", "On a rock"]
  },
  "Wahshi was sure that he alone felled Musaylimah.": {
    answer: "False",
    harder: "Siyar 1/176: Wahshi said he alone felled Musaylimah.",
    expert: "Wahshi claimed Musaylimah without doubt.",
    superHard: "No one else struck Musaylimah, Wahshi said.",
    extreme: "Fa-rabbuka a'lam: Wahshi swore he alone was the one."
  },
  "In which town did Wahshi live in his old age?": {
    answer: "Hims",
    harder: ["Siyar 1/174: fa-mararna bi-____, wa kana Wahshi biha: where?", "Damascus", "Basra", "Kufa"],
    expert: ["Ja'far ibn Amr found Wahshi in which town of Sham?", "Jerusalem", "Aleppo", "Tabuk"],
    superHard: ["In the time of Mu'awiyah, the old Wahshi was living where?", "Ta'if", "Makkah", "Yamamah"],
    extreme: ["Bukhari 4072: Wahshi used to live in which place in Syria?", "Antioch", "Ba'albak", "Ayla"]
  },
  "Who went with Ubaydullah ibn Adiyy to ask Wahshi?": {
    answer: "Ja'far ibn Amr",
    harder: ["Siyar 1/174: kharajtu ana wa Ubaydullah: who is the speaker?", "Sulayman ibn Yasar", "Ja'far ibn Abi Talib", "Abdullah ibn al-Fadl"],
    expert: ["Bukhari 4072: the narrator who went out with Ubaydullah to Hims?", "Ibn Ishaq", "Ibn Umar", "Abd al-Aziz"],
    superHard: ["The son of Amr ibn Umayyah ad-Damri who visited Wahshi was who?", "Amr ibn Umayyah himself", "Ja'far ibn Abi Talib", "Ubaydullah's brother"],
    extreme: ["Who tells the story of the visit to Wahshi in his own words?", "Ubaydullah ibn Adiyy", "Wahshi's son", "Jubayr ibn Mut'im"]
  },
  "How much of Ubaydullah could Wahshi see?": {
    answer: "Only his eyes and feet",
    harder: ["Siyar 1/178: ma yara Wahshi illa ____: what?", "His beard and hands", "His face and hair", "His back"],
    expert: ["Ubaydullah wrapped his turban so Wahshi saw what?", "Nothing at all", "His whole face", "Only his mouth"],
    superHard: ["Bukhari 4072: wearing his turban, Ubaydullah showed only what?", "His hands and nose", "His forehead", "His hair"],
    extreme: ["Mu'tajir bi-imamatihi: what was left uncovered of Ubaydullah?", "His face", "His arms", "His shoulders"]
  },
  "How did Wahshi know Ubaydullah?": {
    answer: "From his feet as a baby",
    harder: ["Siyar 1/178: la-ka'anni anzuru ila ____: to what?", "Your eyes", "Your father", "Your hands"],
    expert: ["Wahshi had once carried baby Ubaydullah to whom?", "His grandmother", "His father", "The Kaaba"],
    superHard: ["Bukhari 4072: what made Wahshi think he knew the veiled man?", "His voice", "His horse", "His name"],
    extreme: ["How did the old Wahshi guess who the veiled man was?", "From his turban", "From his sword", "From his companion"]
  },
  "They asked Wahshi to tell how Hamzah fell.": {
    answer: "True",
    harder: "Siyar 1/178: Ubaydullah uncovered his face and asked about Hamzah.",
    expert: "Ja'far ibn Amr and Ubaydullah went to Hims to hear Wahshi's story of Hamzah.",
    superHard: "Wahshi agreed to tell them as he had told the Prophet ﷺ.",
    extreme: "Bukhari 4072: will you tell us how Hamzah was slain? Yes, said Wahshi."
  },
  // Abu Musa al-Ash'ari. His life in order: Siyar A'lam an-Nubala 2/380-402 and the hadith of Bukhari.
  // Siyar 2/380-402: Abu Musa al-Ash'ari from Yemen to Basra.
  "What was Abu Musa al-Ash'ari's own name?": {
    answer: "Abdullah ibn Qays",
    harder: ["Siyar 2/380: Abu Musa al-Ash'ari, ____ ibn Sulaym: whose name?", "Abdullah ibn Mas'ud", "Abdullah ibn Rawahah", "Abdullah ibn Salam"],
    expert: ["The Prophet ﷺ once called Abu Musa by his own name. Which?", "Abdullah ibn Umar", "Abd ar-Rahman ibn Awf", "Abdullah ibn Zayd"],
    superHard: ["Ibn Sulaym ibn Hiddar ibn Harb: whose son was this Companion?", "Abdullah ibn Abbas", "Abdullah ibn Ja'far", "Abdullah ibn Unays"],
    extreme: ["The Ash'ari Companion whose son was Abu Burdah: his real name?", "Abdullah ibn Hudhafah", "Abdullah ibn Jahsh", "Abdullah ibn Atik"]
  },
  "Which two titles does adh-Dhahabi give Abu Musa?": {
    answer: "The faqih and the reciter",
    harder: ["Siyar 2/381: al-faqih, al-____: what is Abu Musa also called?", "The faqih and the poet", "The faqih and the trader", "The faqih and the archer"],
    expert: ["Adh-Dhahabi's words for Abu Musa: one of law, one of Quran. Which?", "The scribe and the guard", "The judge and the general", "The caller and the imam"],
    superHard: ["Al-muqri: which pair of titles includes this word for Abu Musa?", "The reciter and the rider", "The reciter and the merchant", "The reciter and the scribe"],
    extreme: ["Adh-Dhahabi calls the man of Basra's Quran circles by which titles?", "The general and the envoy", "The poet and the singer", "The scholar of Yemen and the king"]
  },
  "Who was Abu Musa's mother?": {
    answer: "Zabyah bint Wahb",
    harder: ["Siyar 2/382: umm Abi Musa: ____ bint Wahb: who?", "Fatimah bint Wahb", "Aminah bint Wahb", "Halimah bint Wahb"],
    expert: ["Abu Ubayd names the mother of Abu Musa as whom?", "Hind bint Utbah", "Asma bint Umays", "Umm Kulthum"],
    superHard: ["Which Muslim woman, mother of an Ash'ari Companion, died in Madinah?", "Umm Ayman", "Khawlah bint Hakim", "Umm Haram"],
    extreme: ["Bint Wahb who became Muslim and died in Madinah: what was her name?", "Salma bint Wahb", "Layla bint Wahb", "Barakah bint Wahb"]
  },
  "Abu Musa's mother became Muslim and died in Madinah.": {
    answer: "True",
    harder: "Siyar 2/382: Zabyah bint Wahb became Muslim and died in Madinah.",
    expert: "Abu Ubayd reports that Abu Musa's mother died a Muslim in Madinah.",
    superHard: "The mother of Abdullah ibn Qays accepted Islam and died in Madinah.",
    extreme: "Zabyah, mother of Abu Musa, is buried among the Muslims of Madinah."
  },
  "Among the three brothers who left Yemen, where was Abu Musa?": {
    answer: "The youngest",
    harder: ["Bukhari 4230: ana asgharuhum: where was Abu Musa among the brothers?", "The eldest", "The middle one", "A cousin, not a brother"],
    expert: ["Abu Burdah, Abu Ruhm and Abu Musa: what place did Abu Musa hold?", "The leader by age", "The second born", "The firstborn"],
    superHard: ["I and my two brothers: what does Abu Musa say of his age?", "He was the oldest", "He was a twin", "He was the middle child"],
    extreme: ["Of the three Ash'ari brothers on the ship, which was Abu Musa?", "The eldest of the three", "The one born in Makkah", "The one who stayed in Yemen"]
  },
  "Who were Abu Musa's two brothers on the journey?": {
    answer: "Abu Burdah and Abu Ruhm",
    harder: ["Bukhari 4230: ahaduhuma Abu ____ wal-akhar Abu Ruhm: who?", "Abu Talhah and Abu Ruhm", "Abu Dharr and Abu Ruhm", "Abu Hurairah and Abu Ruhm"],
    expert: ["The two older brothers of Abu Musa on the ship: who were they?", "Abu Sa'id and Abu Ruhm", "Abu Bakr and Abu Burdah", "Abu Sufyan and Abu Lahab"],
    superHard: ["The brothers of Abdullah ibn Qays who sailed with him?", "Abu Qatadah and Abu Ruhm", "Abu Ayyub and Abu Talhah", "Abu Ubaydah and Abu Burdah"],
    extreme: ["Bukhari 4230 names Abu Musa's brothers. Who were they?", "Abu Wa'il and Abu Burdah", "Abu Mas'ud and Abu Ruhm", "Abu Jandal and Abu Basir"]
  },
  "How many of Abu Musa's people set out with him?": {
    answer: "About fifty-two or fifty-three",
    harder: ["Bukhari 4230: thalathah wa khamsin aw ithnayn wa khamsin: how many?", "About twenty-five", "About seventy", "About ninety"],
    expert: ["The Ash'aris who sailed from Yemen with Abu Musa numbered how many?", "About fifteen", "About a hundred", "About five hundred"],
    superHard: ["Siyar 2/383: fi bid' wa khamsin min qawmi: about how many?", "About thirty", "About two hundred", "About eight"],
    extreme: ["Abu Musa's boat from Yemen carried how many of his people?", "About twelve", "About forty", "About eighty"]
  },
  "Abu Musa's ship carried them straight to Madinah.": {
    answer: "False",
    harder: "Bukhari 4230: Abu Musa's boat sailed from Yemen directly to Madinah.",
    expert: "The Ash'aris' ship landed first in Madinah, not with the Negus.",
    superHard: "Abu Musa never met Ja'far in Abyssinia; his ship went to Madinah.",
    extreme: "Siyar 2/383: the ship of the Ash'aris took them straight to Madinah."
  },
  "What did the Prophet ﷺ say the people of the ship had?": {
    answer: "Two hijrahs",
    harder: ["Bukhari 4231: wa lakum antum ahl as-safinah ____: what?", "One hijrah", "Three hijrahs", "A share of Khaybar only"],
    expert: ["Siyar 2/384: hajartum ila an-Najashi wa hajartum ilayya: so what?", "No reward of hijrah", "Half the reward", "The hijrah of Makkah only"],
    superHard: ["Umar's people had one hijrah. What did the ship's people have?", "Only the hijrah to Abyssinia", "No more than Umar", "The reward of Badr"],
    extreme: ["Hijrah to the Negus, then hijrah to him ﷺ: how many in all?", "One, since both are counted as one", "Four", "None, since they came late"]
  },
  "Who brought the good news about the people of the ship?": {
    answer: "Asma bint Umays",
    harder: ["Bukhari 4231: who told the people of the ship what he ﷺ said?", "Hafsah bint Umar", "Umm Habibah", "Zaynab bint Jahsh"],
    expert: ["The woman Umar called the Abyssinian, the seafarer: who?", "Umm Ayman", "Umm Sulaym", "Sawdah"],
    superHard: ["Abu Musa came again and again to which woman to hear the hadith?", "Fatimah bint Qays", "Aishah", "Asma bint Abi Bakr"],
    extreme: ["Who answered Umar: we were in the far, hated land for Allah?", "Umm Kulthum", "Ruqayyah", "Umm Salamah"]
  },
  "What did Abu Musa keep asking Asma to do?": {
    answer: "Repeat the Prophet's ﷺ words",
    harder: ["Bukhari 4231: yasta'iduni hadha al-hadith: what did Abu Musa ask?", "Write them down for him", "Tell them to Umar", "Forget them"],
    expert: ["The people of the ship came to Asma in groups. Why?", "To ask her to lead them", "To bring her gifts", "To take her to Yemen"],
    superHard: ["Nothing in the world made them happier. What did Abu Musa want from Asma?", "Her travel story", "Her advice on marriage", "A letter to the Negus"],
    extreme: ["Abu Burdah: what did his father request from Asma again and again?", "Food for the journey", "Her permission to leave", "Her prayers for him"]
  },
  "When did the people of the two ships reach Madinah?": {
    answer: "Three days after Khaybar was opened",
    harder: ["Siyar 2/382: ba'da fath Khaybar bi-____: when?", "Three days before Khaybar", "Three months after Khaybar", "Three years after Khaybar"],
    expert: ["Abu Ahmad al-Hakim: when did Abu Musa reach the Prophet ﷺ?", "Right after Badr", "On the day of the Trench", "At the Farewell Hajj"],
    superHard: ["The Prophet ﷺ gave the ship's people a share. Of which conquest?", "Of Makkah", "Of Hunayn", "Of Tabuk"],
    extreme: ["Ahl as-safinatayn: when did they arrive, says al-Hakim?", "The night of the Hijrah", "The year of Uhud", "After the Treaty of Hudaybiyah was broken"]
  },
  "What were the Ash'aris the first to bring to Madinah?": {
    answer: "The handshake",
    harder: ["Siyar 2/384: awwal man ahdatha al-____: what?", "The salam", "The adhan", "The minbar"],
    expert: ["Anas: when the Ash'aris arrived, they began which custom?", "The embrace", "The kissing of hands", "The bow"],
    superHard: ["Musafahah: which practice did the Ash'aris start?", "The handshake of trade", "The written contract", "The guest feast"],
    extreme: ["Which greeting with the hands did the people of Yemen bring first?", "Raising the hand", "Clapping", "Placing a hand on the heart"]
  },
  "What did the Ash'aris chant as they drew near?": {
    answer: "Tomorrow we meet the loved ones",
    harder: ["Siyar 2/384: ghadan nalqa al-____: whom?", "Tomorrow we meet the kings", "Tomorrow we reach the sea", "Tomorrow we see the Kaaba"],
    expert: ["Muhammadan wa hizbah: what came before these words in their rhyme?", "We are the men of Yemen", "The ship has brought us", "Peace on the Ansar"],
    superHard: ["The Ash'aris' rajaz on the road to Madinah began with what?", "Allah is the Greatest", "O Madinah, open", "We have left Abyssinia"],
    extreme: ["Anas: the people of Abu Musa came chanting what line?", "Here come the people of the ship", "Glory to the One who carried us", "We bring gifts for Muhammad"]
  },
  "How did he ﷺ describe the people about to arrive?": {
    answer: "Softer of heart for Islam",
    harder: ["Siyar 2/384: hum araqqu ____ lil-Islam minkum: what?", "Stronger of arm", "Richer in camels", "Older in Islam"],
    expert: ["Anas: yaqdamu alaykum ghadan qawm: what were they?", "Louder in their Quran", "Braver in war", "Better in poetry"],
    superHard: ["Before the Ash'aris came, what did he ﷺ say of them?", "Harsher of speech", "Quicker to anger", "Wiser in trade"],
    extreme: ["Arqqu qulub: what does this praise of the Ash'aris mean?", "Sharper of mind", "Sweeter of voice", "Firmer in judgment"]
  },
  "Anas reports that the Ash'aris shook hands when they arrived.": {
    answer: "True",
    harder: "Siyar 2/384: Anas says the Ash'aris shook hands on arriving.",
    expert: "Musnad Ahmad via Anas: the Ash'aris were the first to shake hands.",
    superHard: "The people of Yemen brought the handshake to Madinah, says Anas.",
    extreme: "Tasafahu: Anas describes the Ash'aris shaking hands on arrival."
  },
  "What did the Ash'aris do when their food ran short?": {
    answer: "Gathered it in one sheet and shared it equally",
    harder: ["Bukhari 2486: jama'u ma kana indahum fi ____ wahid: what?", "Locked it away", "Sent it to Madinah", "Gave it to their leader"],
    expert: ["When the Ash'aris' families ran low on food, what did they do?", "Bought more on credit", "Fasted until it came", "Asked the Ansar"],
    superHard: ["Thawb wahid: what did the Ash'aris place in one cloth?", "Their swords", "Their letters", "Their coins only"],
    extreme: ["Armalu fi al-ghazw: what did the Ash'aris do on a campaign?", "Each ate his own", "They hunted for meat", "They raided for food"]
  },
  "What did the Prophet ﷺ say about the Ash'aris for sharing?": {
    answer: "They are from me, and I am from them",
    harder: ["Bukhari 2486: fa-hum minni wa ana ____: what?", "They are my guests", "They are the best of Yemen", "They are my helpers"],
    expert: ["Sharing food equally won the Ash'aris which words from him ﷺ?", "They will enter first", "They are like the Ansar", "They are free of zakat"],
    superHard: ["Minni wa ana minhum: whom did he ﷺ say this of for sharing food?", "They are my family", "They are the people of the ship", "They are my army"],
    extreme: ["Abu Musa narrates a praise of his own tribe. What was it?", "They are the bravest", "They are the most generous", "They are the first to Islam"]
  },
  "How did the Ash'aris measure out the shared food?": {
    answer: "With one bowl, equally",
    harder: ["Bukhari 2486: iqtasamuhu baynahum fi ina' wahid bi-____: how?", "By weight in gold", "By families' size", "By lot"],
    expert: ["Bis-sawiyyah: how was the Ash'aris' food divided?", "More to the elders", "More to the fighters", "More to the guests"],
    superHard: ["The Ash'aris shared their food how, says the Prophet ﷺ?", "By the hand of their chief", "By what each brought", "Half to the poor first"],
    extreme: ["What tool did the Ash'aris use to share food fairly?", "A scale", "A spoon each", "A rope"]
  },
  "The Ash'aris shared food only on journeys, never at home.": {
    answer: "False",
    harder: "Bukhari 2486: the Ash'aris shared food only on campaigns.",
    expert: "The Ash'aris did not share when their families in Madinah ran low.",
    superHard: "Sharing in one sheet was for war, not for their homes in Madinah.",
    extreme: "In Madinah each Ash'ari family kept its own food apart."
  },
  "What did Abu Musa's group ask the Prophet ﷺ for?": {
    answer: "Mounts to ride",
    harder: ["Bukhari 6623: atu an-Nabi ﷺ nastahmiluhu: what did they ask for?", "Food for the road", "Water skins", "Tents"],
    expert: ["The Ash'aris came to him ﷺ to be carried. What did they need?", "Weapons", "Money for Hajj", "Guides"],
    superHard: ["Hamlan: what did a group of the Ash'aris ask of him ﷺ?", "Shade", "Seeds", "Clothes"],
    extreme: ["Before a campaign, what did Abu Musa and his people request?", "Letters of safety", "A new leader", "Permission to stay"]
  },
  "Why did the Ash'aris go back after receiving the camels?": {
    answer: "To remind him ﷺ of his oath",
    harder: ["Bukhari 6623: la yubaraku lana: why did they go back?", "To ask for saddles", "To give thanks only", "To swap the camels"],
    expert: ["The Ash'aris feared no blessing in the camels. What did they do?", "Sold them", "Left them in Madinah", "Gave them to the poor"],
    superHard: ["Taghaffalna rasulallah ﷺ yaminahu: what worried them?", "The camels were weak", "The road was long", "The camels were stolen"],
    extreme: ["Afala nudhakkiruhu: what did the Ash'aris decide to do?", "Ride off quietly", "Pay for the camels", "Ask Abu Bakr"]
  },
  "Who did the Prophet ﷺ say had really given them the camels?": {
    answer: "Allah",
    harder: ["Bukhari 6623: ma ana hamaltukum, walakinna ____ hamalakum: who?", "The Muslims", "The booty", "Uthman"],
    expert: ["He ﷺ said: I did not give you mounts. Who did?", "Your tribe", "The Ansar", "Sa'd ibn Ubadah"],
    superHard: ["Hamalakum: to whom did he ﷺ give the gift of the camels?", "Abd ar-Rahman ibn Awf", "Az-Zubayr", "Talhah"],
    extreme: ["The camels came after his oath. Who, he ﷺ said, gave them?", "No one; they were a loan", "The Negus", "Abu Musa's family"]
  },
  "If he ﷺ swore and then saw something better, what would he do?": {
    answer: "Do the better thing and expiate the oath",
    harder: ["Bukhari 6623: kaffartu an yamini wa ____: what?", "Kept silent", "Swore again", "Asked the people"],
    expert: ["What rule on oaths came from the Ash'aris' camels?", "An oath can never be changed", "Oaths are only for judges", "Break oaths freely"],
    superHard: ["Atayt alladhi huwa khayr: what did he ﷺ say he does?", "Keep the oath and leave the better", "Do the better and owe nothing", "Wait a year then decide"],
    extreme: ["Seeing better than his oath, what did he ﷺ choose?", "To keep his word at any cost", "To let others decide", "To give charity and keep the oath"]
  },
  "Of the man praying at night, what did he ﷺ ask Buraydah?": {
    answer: "Do you think he is showing off?",
    harder: ["Siyar 2/386: ya Buraydah, ataraahu ____? what?", "Is he asleep?", "Is he from Quraysh?", "Is he hungry?"],
    expert: ["At the mosque door, what did he ﷺ ask about Abu Musa's prayer?", "Is it too long?", "Is he a stranger?", "Is he praying alone?"],
    superHard: ["Yura'i: what did he ﷺ ask Buraydah of the praying man?", "Does he know the Quran well?", "Is he a Muslim?", "Should we wake the others?"],
    extreme: ["Standing at the mosque door, he ﷺ tested Buraydah with what question?", "Who is his father?", "Where is his camel?", "How old is he?"]
  },
  "How did he ﷺ describe Abu Musa praying at night?": {
    answer: "A believer who turns back to Allah",
    harder: ["Siyar 2/386: bal huwa mu'min ____: what?", "A believer who fears people", "A believer who is tired", "A believer from Yemen"],
    expert: ["Munib: what did he ﷺ call the man praying by night?", "A guest of the mosque", "A man showing off", "A traveller resting"],
    superHard: ["Not showing off, he ﷺ said, but what?", "A man seeking fame", "A new Muslim learning", "A poet practising"],
    extreme: ["Buraydah thought of riya. What was Abu Musa really, he ﷺ said?", "A hypocrite", "A scholar for hire", "A man who forgot"]
  },
  "Buraydah told Abu Musa the good news. What did Abu Musa say?": {
    answer: "You will always be my friend",
    harder: ["Siyar 2/386: la tazalu li ____: what?", "My teacher", "My guest", "My brother in Yemen"],
    expert: ["Told what he ﷺ said of him, Abu Musa answered Buraydah how?", "Why did you tell me?", "Say it to no one", "I do not deserve it"],
    superHard: ["Sadiqan: what did Abu Musa promise Buraydah?", "A gift of camels", "A place in Basra", "A share of his food"],
    extreme: ["Abu Musa's reply to Buraydah's good news?", "Keep it secret", "Go and tell Umar", "I will recite more softly"]
  },
  "Buraydah answered: Allah and His Messenger know best.": {
    answer: "True",
    harder: "Siyar 2/386: Buraydah said: Allah and His Messenger know best.",
    expert: "Asked about the man praying, Buraydah gave no guess of his own.",
    superHard: "Buraydah left the judgment of the praying man to Allah and His Messenger ﷺ.",
    extreme: "Allahu wa rasuluhu a'lam: Buraydah's reply at the mosque door."
  },
  "What did he ﷺ say about Abu Musa's dua in the mosque?": {
    answer: "He asked Allah by His greatest name",
    harder: ["Siyar 2/386: laqad sa'ala Allaha bismihi al-____: what?", "By the name of the Kaaba", "By the angels", "By his ancestors"],
    expert: ["Al-ism al-a'zam: what did he ﷺ say Abu Musa used?", "He asked by a new name", "He asked too much", "He asked for wealth"],
    superHard: ["Wa alladhi nafsi biyadih: what did he ﷺ swear about the dua?", "It was too loud", "It would be rejected", "It was made at the wrong time"],
    extreme: ["Which name of Allah did he ﷺ say Abu Musa had called by?", "His softest name", "His ninety-ninth name", "His name in Hebrew"]
  },
  "When Allah is asked by His greatest name, what happens?": {
    answer: "He gives, and He answers",
    harder: ["Siyar 2/386: idha su'ila bihi ____, wa idha du'iya bihi ajab: what?", "He delays", "He tests", "He forgives only"],
    expert: ["The greatest name: asked by it, Allah does what?", "He waits", "He warns", "He hides"],
    superHard: ["A'ta wa ajab: what does Allah do for one who calls by it?", "Nothing more than usual", "Sends an angel", "Shows a dream"],
    extreme: ["Calling Allah by His greatest name brings what result?", "Only reward later", "Fame among people", "Wealth at once"]
  },
  "Which words did Abu Musa's dua contain?": {
    answer: "The One, as-Samad, who does not beget",
    harder: ["Siyar 2/386: al-Ahad as-Samad alladhi lam ____: what?", "Lord of all the worlds only", "The Most Merciful, the King", "Owner of the Day only"],
    expert: ["Abu Musa's dua: You are Allah, no god but You, and what?", "The Lord of the Kaaba alone", "The Light of the heavens only", "The King of the Day only"],
    superHard: ["Abu Musa's witness in his dua: I bear witness that You are what?", "The Light of the heavens", "The First and the Last", "The Creator of Adam"],
    extreme: ["Ash-hadu annaka Allah: what followed in Abu Musa's dua?", "Lord of Musa and Harun", "Who parted the sea", "Who raised the sky"]
  },
  "The words of Abu Musa's dua echo Surah al-Ikhlas.": {
    answer: "True",
    harder: "Siyar 2/386: Abu Musa's dua says the One, as-Samad, as in al-Ikhlas.",
    expert: "The dua by the greatest name uses words from Qul huwa Allahu ahad.",
    superHard: "Did not beget and was not begotten: Abu Musa's dua quotes al-Ikhlas.",
    extreme: "Abu Musa's dua with the greatest name repeats the words of al-Ikhlas."
  },
  "Who stood listening when Abu Musa recited one night?": {
    answer: "The wives of the Prophet ﷺ",
    harder: ["Siyar 2/388: fa-qumna ____ yastami'na: who?", "The women of the Ansar", "The daughters of Quraysh", "The people of Suffah"],
    expert: ["Anas: whose wives stood to hear Abu Musa recite?", "Abu Bakr's", "Umar's", "Uthman's"],
    superHard: ["Yastami'na li-qira'atih: who were the listeners?", "The children of Madinah", "The Jews of Khaybar", "The guards of the mosque"],
    extreme: ["Abu Musa recited one night. Which women stood to listen?", "The women of Yemen", "Asma and her sisters", "The mothers of the Ansar"]
  },
  "When told of his listeners, what did Abu Musa say?": {
    answer: "Had I known, I would have made it lovelier",
    harder: ["Siyar 2/388: law alimtu, la-____ tahbiran: what?", "I would have stopped", "I would have hidden", "I would have gone out"],
    expert: ["La-habbartu tahbiran: what did Abu Musa mean?", "I would have recited less", "I would have prayed alone", "I would have woken them"],
    superHard: ["Wa la-shawwaqtu tashwiqan: what else did Abu Musa add?", "I would have made them long more", "I would have recited faster", "I would have asked them to leave"],
    extreme: ["Abu Musa learned his recitation had listeners. His reply?", "I recite for no one", "Let them sleep", "Tell them to go home"]
  },
  "Who narrates that the Prophet's ﷺ wives listened to Abu Musa?": {
    answer: "Anas ibn Malik",
    harder: ["Siyar 2/388: Hammad from Thabit from ____: who?", "Ibn Umar", "Abu Sa'id", "Aishah"],
    expert: ["Thabit al-Bunani narrates the wives' listening from whom?", "Abu Burdah", "Masruq", "Buraydah"],
    superHard: ["Which Companion, servant of the Prophet ﷺ, tells of the wives listening?", "Bilal", "Ibn Mas'ud", "Usamah"],
    extreme: ["Who saw the night the Prophet's ﷺ wives listened to Abu Musa?", "Jabir", "Zayd ibn Thabit", "Ubayy"]
  },
  "Abu Musa was angry that people listened to him.": {
    answer: "False",
    harder: "Siyar 2/388: Abu Musa was upset to learn the wives had listened.",
    expert: "Abu Musa told them never to listen to his recitation again.",
    superHard: "Told of his listeners, Abu Musa complained that they had disturbed him.",
    extreme: "Anas says Abu Musa stopped reciting aloud after learning of the listeners."
  },
  "Where was Abu Amir, Abu Musa's uncle, struck by the arrow?": {
    answer: "In his knee",
    harder: ["Bukhari 4323: rumiya Abu Amir fi ____: where?", "In his chest", "In his eye", "In his neck"],
    expert: ["Siyar 2/385: fa-rama rajulun Aba Amir fi rukbatihi: where?", "In his back", "In his arm", "In his side"],
    superHard: ["At Awtas the arrow of a man of Jusham stuck where in Abu Amir?", "In his thigh", "In his heel", "In his shoulder"],
    extreme: ["Rukbah: where was the leader at Awtas wounded?", "In his hand", "In his head", "In his foot"]
  },
  "What did Abu Musa call out to the fleeing archer?": {
    answer: "Won't you be ashamed? Won't you stop?",
    harder: ["Bukhari 4323: ala tastahyi? ala ____? what?", "Won't you run faster?", "Won't you hide?", "Won't you pay?"],
    expert: ["Siyar 2/385: alasta arabiyyan? What did Abu Musa also call?", "Come and eat", "I will let you go", "Go back to your people"],
    superHard: ["Chasing his uncle's archer, how did Abu Musa shame him?", "Your arrow missed", "You are a coward of Quraysh", "Your horse is lame"],
    extreme: ["Abu Musa's words that made the archer turn and stand?", "Leave your bow", "Tell me your name", "Surrender to Abu Amir"]
  },
  "What message did Abu Amir send to the Prophet ﷺ?": {
    answer: "My salam, and ask Allah to forgive me",
    harder: ["Bukhari 4323: aqri'hu minni as-salam wa qul lahu ____: what?", "Send me home", "Pray for victory", "Free my slaves"],
    expert: ["Siyar 2/385: wa qul lahu yastaghfir li: what was the message?", "Tell him I won", "Tell him to come", "Tell him of the booty"],
    superHard: ["Ya ibn akhi: what did Abu Amir ask his nephew to carry?", "His sword to the Prophet ﷺ", "His will to his sons", "A letter to Umar"],
    extreme: ["Dying at Awtas, what did Abu Amir most want from him ﷺ?", "A share of the booty", "A grave in Madinah", "His name in a poem"]
  },
  "How did Abu Musa find the Prophet ﷺ when he arrived?": {
    answer: "On a palm-rope bed that marked his sides",
    harder: ["Bukhari 4323: wa qad aththara rimal as-sarir bi-____: where?", "On a carpet from Persia", "Under a silk tent", "On a soft cushion only"],
    expert: ["Returning from Awtas, where did Abu Musa find him ﷺ lying?", "On a bed of gold", "On his camel", "On the mosque floor"],
    superHard: ["The bed's strings left traces where on the Prophet ﷺ?", "On his hands only", "On his feet", "On his forehead"],
    extreme: ["Sarir murmal: what did Abu Musa see in his ﷺ house?", "A throne", "A bed with a silk cover", "A raised couch of ivory"]
  },
  "Who refused the good news at al-Ji'ranah?": {
    answer: "A bedouin",
    harder: ["Bukhari 4328: fa-ata an-Nabiyya ﷺ ____: who refused the good news?", "A man of the Ansar", "A trader of Makkah", "A slave of Ta'if"],
    expert: ["Qad akthart alayya min abshir: who said this at al-Ji'ranah?", "Umar", "Khalid", "Abu Sufyan"],
    superHard: ["Who asked at al-Ji'ranah: won't you keep your promise to me?", "A woman of Hawazin", "A boy of Quraysh", "A Jewish rabbi"],
    extreme: ["Radda al-bushra: who turned down what he ﷺ offered?", "A prisoner of Hunayn", "A poet of Thaqif", "An envoy of Rome"]
  },
  "Which two men accepted the good news instead?": {
    answer: "Abu Musa and Bilal",
    harder: ["Bukhari 4328: aqbala alayya wa ala ____: who was with Abu Musa?", "Abu Musa and Anas", "Abu Musa and Ammar", "Abu Musa and Salman"],
    expert: ["Qabilna ya rasulallah: which two said these words?", "Abu Bakr and Bilal", "Umar and Abu Musa", "Ali and Anas"],
    superHard: ["Who drank from the bowl at al-Ji'ranah and poured it on their chests?", "Usamah and Zayd", "Abu Dharr and Salman", "Ibn Abbas and Anas"],
    extreme: ["Fa-qbala antuma: to which two did he ﷺ turn?", "Abu Hurairah and Bilal", "Abu Musa and Mu'adh", "Khalid and Bilal"]
  },
  "What did he ﷺ tell Abu Musa and Bilal to do with the bowl?": {
    answer: "Drink and pour it on faces and chests",
    harder: ["Bukhari 4328: ishraba minhu wa afrigha ala ____: where?", "On the ground", "On your camels", "On the bedouin"],
    expert: ["After he ﷺ washed in the bowl, what were the two men told?", "Take it to Umm Salamah", "Use it for wudu at Dhuhr", "Keep it until Madinah"],
    superHard: ["Wujuhikuma wa nuhurikuma: what were they to pour on these?", "Oil", "Sand", "Perfume"],
    extreme: ["The blessed water at al-Ji'ranah was for what?", "Washing the camels", "Making bread", "Cooling the tents"]
  },
  "Who called from behind a screen to keep some water for her?": {
    answer: "Umm Salamah",
    harder: ["Bukhari 4328: fa-nadat ____ min wara' as-sitr: who?", "Maymunah", "Zaynab", "Umm Habibah"],
    expert: ["Afdila li-ummikuma: which mother of the believers said this?", "Aishah", "Sawdah", "Juwayriyah"],
    superHard: ["Which wife of the Prophet ﷺ asked for a share of the water?", "Hafsah", "Safiyyah", "Ramlah"],
    extreme: ["Siyar 2/386: fa-afdala laha minhu: for whom did they leave some?", "Fatimah", "Asma", "Umm Ayman"]
  },
  "What did the two Ash'aris ask the Prophet ﷺ for?": {
    answer: "To be made governors",
    harder: ["Bukhari 6923: kilahuma sa'ala al-____: what?", "Charity", "Marriage", "Land"],
    expert: ["Bukhari 7149: ammirna ya rasulallah: what did they want?", "Swords", "Camels", "Gold"],
    superHard: ["The siwak was in his ﷺ mouth when two men asked for what?", "Food", "A letter", "A guide"],
    extreme: ["Abu Musa's companions from his tribe sought what from him ﷺ?", "Permission to go home", "A place in the army", "A share of booty"]
  },
  "Who does he ﷺ say should not be given authority?": {
    answer: "Those who ask for it",
    harder: ["Bukhari 7149: la nuwalli hadha man ____: whom?", "Those who are young", "Those who are poor", "Those from the desert"],
    expert: ["Man harasa alayh: whom does he ﷺ also refuse to appoint?", "Those who fought", "Those who travelled", "Those who recite"],
    superHard: ["The Prophet's ﷺ rule on giving posts, from Abu Musa's story?", "Give them to the eldest", "Give them to relatives", "Give them by lot"],
    extreme: ["Lan nasta'mila ala amalina: whom does he ﷺ refuse?", "Anyone from Yemen", "Anyone who cannot ride", "Anyone without sons"]
  },
  "Which two places of Yemen did Abu Musa and Mu'adh govern?": {
    answer: "Zabid and Aden",
    harder: ["Siyar 2/381: ala ____ wa Adan: where?", "Mecca and Aden", "Hadramawt and Aden", "Ma'rib and Aden"],
    expert: ["Mu'adh's partner in Yemen governed which places with him?", "Sana'a and Ta'if", "Najran and Jurash", "Tabalah and Bishah"],
    superHard: ["Zabid and which port did Abu Musa and Mu'adh oversee?", "Jeddah", "Muscat", "Basra"],
    extreme: ["Ista'malahu an-Nabi ﷺ wa Mu'adhan: over which lands?", "Khaybar and Fadak", "Bahrain and Oman", "Tabuk and Dumah"]
  },
  "Abu Musa had asked the Prophet ﷺ to make him governor.": {
    answer: "False",
    harder: "Bukhari 6923: Abu Musa himself asked to be made a governor.",
    expert: "Abu Musa came to the Prophet ﷺ to ask for the post in Yemen.",
    superHard: "Abu Musa knew his companions would ask for posts, and asked too.",
    extreme: "The post in Yemen was given to Abu Musa because he asked for it."
  },
  "When did Abu Musa learn to write?": {
    answer: "After the Prophet ﷺ passed away",
    harder: ["Siyar 2/389: ta'allamtu al-mu'jam ba'da ____: when?", "Before his hijrah", "In Abyssinia", "At Khaybar"],
    expert: ["Abu Burdah: when did his father learn his letters?", "As a child in Yemen", "On the ship", "In the year of Badr"],
    superHard: ["Abu Musa could write only after which event?", "The opening of Makkah", "The Battle of the Trench", "His arrival in Madinah"],
    extreme: ["Al-mu'jam: when did Abu Musa learn it?", "During the life of the Prophet ﷺ", "When he was a governor in Yemen", "In the days of Tabuk"]
  },
  "What did Abu Musa say his handwriting looked like?": {
    answer: "Scorpions",
    harder: ["Siyar 2/389: fa-kanat kitabati mithl al-____: what?", "Snakes", "Ants", "Stars"],
    expert: ["Abu Musa joked that his late-learned letters looked like what?", "Waves", "Feathers", "Camels"],
    superHard: ["Al-aqarib: what were Abu Musa's letters compared to?", "Pearls on a string", "Footprints in sand", "Branches of a tree"],
    extreme: ["Abu Musa's own words on his writing: like what?", "Spiders", "Worms", "Fish"]
  },
  "Who reports Abu Musa's words about learning to write?": {
    answer: "His son Abu Burdah",
    harder: ["Siyar 2/389: qala ____: qala: inni ta'allamtu: who?", "His brother Abu Ruhm", "His servant", "Anas ibn Malik"],
    expert: ["Who heard Abu Musa say his writing was like scorpions?", "Al-Hasan al-Basri", "Masruq", "Ash-Sha'bi"],
    superHard: ["Which close relative of Abu Musa narrates much about him in Siyar?", "Ibn Buraydah", "Abu Labid", "Hittan ar-Raqashi"],
    extreme: ["Abu Musa's son who also had his writing erased: who?", "Abu Ruhm", "Abu Amir", "Abu Salamah"]
  },
  "Abu Musa was a fine writer from childhood.": {
    answer: "False",
    harder: "Siyar 2/389: Abu Musa wrote well from his youth in Yemen.",
    expert: "Abu Musa was a scribe of revelation in Makkah.",
    superHard: "Abu Musa learned to write as a boy before Islam.",
    extreme: "Abu Musa's handwriting was praised as the finest in Basra."
  },
  "Masruq: judging among the Companions went back to how many?": {
    answer: "Six",
    harder: ["Siyar 2/388: kana al-qada' fi as-sahabah ila ____: how many?", "Four", "Three", "Twelve"],
    expert: ["Masruq's list of judges among the Companions had how many names?", "Ten", "Seven", "Two"],
    superHard: ["Umar, Ali, Ibn Mas'ud, Ubayy, Zayd and Abu Musa: how many judges?", "Five", "Eight", "Nine"],
    extreme: ["How many Companions were the source of judgment, says Masruq?", "Forty", "One hundred", "Eleven"]
  },
  "Who else did Masruq name among the six judges?": {
    answer: "Umar, Ali, Ibn Mas'ud, Ubayy and Zayd",
    harder: ["Siyar 2/388: Umar wa Ali wa Ibn Mas'ud wa ____: who else?", "Abu Bakr, Uthman and Talhah", "Mu'adh and Ibn Abbas", "Abu Dharr and Ammar"],
    expert: ["With Abu Musa, which five did Masruq count as judges?", "Abu Bakr, Umar, Uthman, Ali and Talhah", "Mu'adh, Ubayy, Zayd, Sa'd and Ali", "Khalid, Amr, Sa'd, Umar and Ali"],
    superHard: ["Besides Abu Musa, Masruq's judges were who?", "Abu Hurairah, Anas, Jabir and Abu Sa'id", "Salman, Bilal, Ammar and Khabbab", "Ibn Umar, Ibn Abbas, Ibn Amr and Ibn az-Zubayr"],
    extreme: ["Masruq's six judges included Abu Musa and which five?", "Hudhayfah, Abu Dharr, Salman, Ammar and Ali", "Az-Zubayr, Talhah, Sa'd, Sa'id and Ali", "Uthman, Mu'adh, Ubayy, Zayd and Abu Bakr"]
  },
  "Al-Aswad: who in Kufa was most knowing, with Abu Musa?": {
    answer: "Ali",
    harder: ["Siyar 2/388: lam ara bil-Kufa a'lam min ____ wa Abi Musa: who?", "Ibn Mas'ud", "Hudhayfah", "Salman"],
    expert: ["Al-Aswad ibn Yazid named which two as Kufa's most knowing?", "Ammar and Abu Musa", "Sa'd and Abu Musa", "Al-Mughirah and Abu Musa"],
    superHard: ["Which Companion did al-Aswad pair with Abu Musa for knowledge?", "Al-Ash'ath", "Jarir", "Khabbab"],
    extreme: ["Al-Aswad saw no one in Kufa more knowing than Abu Musa and whom?", "Abu Mas'ud", "Al-Bara", "Zayd ibn Arqam"]
  },
  "Abu Musa carried much knowledge from the Prophet ﷺ.": {
    answer: "True",
    harder: "Siyar 2/382: Abu Musa carried much knowledge from the Prophet ﷺ.",
    expert: "Adh-Dhahabi: Abu Musa fought with him ﷺ and took much knowledge from him.",
    superHard: "Wa hamala anhu ilman kathiran: said of Abu Musa in Siyar.",
    extreme: "Abu Musa learned a great deal from the Prophet ﷺ himself."
  },
  "Who said no rider came to Basra better for its people?": {
    answer: "Al-Hasan al-Basri",
    harder: ["Siyar 2/389: ma qadimaha rakib khayr li-ahliha: who said it?", "Ibn Sirin", "Qatadah", "Anas"],
    expert: ["Which scholar of Basra praised Abu Musa as its best arrival?", "Ash-Sha'bi", "Ibn Shawdhab", "Abu Uthman an-Nahdi"],
    superHard: ["Best rider to reach Basra: whose words about Abu Musa?", "Umar ibn al-Khattab", "Imran ibn Husayn", "Al-Ahnaf ibn Qays"],
    extreme: ["Who, born in Madinah and living in Basra, praised Abu Musa so?", "Sa'id ibn al-Musayyib", "Az-Zuhri", "Masruq"]
  },
  "What did Abu Musa do after leading Fajr in Basra?": {
    answer: "Faced the rows and taught each man",
    harder: ["Siyar 2/389: istaqbala as-sufuf rajulan rajulan ____: doing what?", "Counting them", "Greeting them only", "Giving them money"],
    expert: ["Ibn Shawdhab: after the dawn prayer, Abu Musa would do what?", "Leave for his palace", "Sleep until Dhuhr", "Ride to the market"],
    superHard: ["Rajulan rajulan: how did Abu Musa teach after Fajr?", "To the whole mosque at once", "Only to scholars", "Only to children"],
    extreme: ["The governor of Basra after Fajr: what was his habit?", "Reading letters", "Judging cases", "Inspecting the army"]
  },
  "Who sent Abu Musa as governor of Basra?": {
    answer: "Umar",
    harder: ["Siyar 2/383: ba'athahu ____ amiran ala al-Basrah: who?", "Uthman", "Ali", "Abu Bakr"],
    expert: ["Al-Ijli: which caliph made Abu Musa governor of Basra?", "Mu'awiyah", "Abu Bakr", "Uthman"],
    superHard: ["Which caliph's will said: keep al-Ash'ari four years?", "Abu Bakr", "Uthman", "Ali"],
    extreme: ["Who chose Abu Musa from the forty men of Sham for Basra?", "Abu Ubaydah", "Khalid", "Yazid ibn Abi Sufyan"]
  },
  "As governor, Abu Musa taught the people of Basra the Quran.": {
    answer: "True",
    harder: "Siyar 2/383: as governor of Basra, Abu Musa taught them to recite.",
    expert: "Al-Ijli: Abu Musa taught Basra the Quran and the religion.",
    superHard: "Fa-aqra'ahum wa faqqahahum: said of Abu Musa in Basra.",
    extreme: "Abu Musa was both governor and Quran teacher in Basra."
  },
  "How did Anas say he had left Abu Musa?": {
    answer: "Teaching the people the Quran",
    harder: ["Siyar 2/390: taraktuhu yu'allimu an-nas ____: what?", "Teaching them archery", "Teaching them trade", "Teaching them poetry"],
    expert: ["Kayfa taraktal-Ash'ari? What did Anas answer Umar?", "Fighting at the border", "Sick in bed", "Building a mosque"],
    superHard: ["Anas came from Basra to Umar. What was Abu Musa busy with?", "Counting the booty", "Writing letters", "Hunting"],
    extreme: ["Umar asked about al-Ash'ari. Anas reported him doing what?", "Judging a dispute", "Travelling to Kufa", "Resting in his garden"]
  },
  "What did Umar call Abu Musa on hearing this?": {
    answer: "Wise",
    harder: ["Siyar 2/390: amma innahu ____: what did Umar say?", "Weak", "Proud", "Rich"],
    expert: ["Kayyis: Umar's one-word praise of Abu Musa meant what?", "Brave", "Kind", "Strict"],
    superHard: ["Hearing Abu Musa taught the Quran, Umar said he was what?", "Too busy", "Too soft", "Young"],
    extreme: ["Umar's verdict on a governor who teaches the Quran?", "Wasteful", "Lazy", "Careless"]
  },
  "Why did Umar tell Anas not to repeat the praise?": {
    answer: "So Abu Musa would not hear it",
    harder: ["Siyar 2/390: wa la tusmi'ha iyyah: why?", "So the army would not hear", "So Uthman would not know", "So Anas would not boast"],
    expert: ["Umar praised Abu Musa but added what instruction to Anas?", "Tell everyone in Basra", "Write it in a letter", "Say it in the mosque"],
    superHard: ["La tusmi'ha: what did Umar not want Abu Musa to hear?", "Criticism", "News of war", "His dismissal"],
    extreme: ["Why did Umar keep his praise of Abu Musa from reaching him?", "To test Anas", "Because Abu Musa was angry", "Because it was a secret plan"]
  },
  "Abu Musa sent Anas ibn Malik to Umar.": {
    answer: "True",
    harder: "Siyar 2/390: Anas says al-Ash'ari sent him to Umar.",
    expert: "Ba'athani al-Ash'ari ila Umar: Anas's words in Siyar.",
    superHard: "Anas carried news from Abu Musa in Basra to Umar.",
    extreme: "Abu Musa chose Anas as his messenger to the caliph."
  },
  "Why were some people staying away from Jumu'ah?": {
    answer: "They had no good clothes",
    harder: ["Siyar 2/390: yamna'uhum min al-jumu'ah an laysa lahum ____: what?", "No shoes", "No horses", "No time"],
    expert: ["Qatadah: what kept some people of Basra from Jumu'ah?", "Fear of the governor", "The heat", "Their work"],
    superHard: ["Ballagha Aba Musa: what did he hear kept people from Jumu'ah?", "Long sermons", "Crowded rows", "Far distance"],
    extreme: ["Some missed Friday prayer in Abu Musa's time. Why?", "They were travelling", "They were ill", "They were fasting"]
  },
  "What did Abu Musa wear to Jumu'ah after hearing this?": {
    answer: "A plain cloak",
    harder: ["Siyar 2/390: fa-kharaja ala an-nas fi ____: what?", "A fine turban", "A Persian robe", "A white silk"],
    expert: ["Aba'ah: what did the governor of Basra wear for the poor's sake?", "Royal clothes", "New armour", "A gold ring"],
    superHard: ["To welcome the poor to Jumu'ah, how did Abu Musa dress?", "In his best", "In green silk", "In a crown"],
    extreme: ["What did Abu Musa's simple clothing at Jumu'ah show?", "His wealth", "His rank", "His tribe"]
  },
  "Who reports the story of the plain cloak?": {
    answer: "Qatadah",
    harder: ["Siyar 2/390: Abu Hilal an ____: who?", "Al-Hasan", "Thabit", "Hammad"],
    expert: ["The blind scholar of Basra who told of Abu Musa's cloak?", "Ibn Sirin", "Abu Uthman", "Humayd"],
    superHard: ["Abu Hilal narrates the Jumu'ah cloak from which Tabi'i?", "Masruq", "Abu Wa'il", "Al-Aswad"],
    extreme: ["Who reports Abu Musa's cloak and many reports from Anas?", "Az-Zuhri", "Ash-Sha'bi", "Abu Salamah"]
  },
  "Abu Musa wanted the poor to feel welcome at Jumu'ah.": {
    answer: "True",
    harder: "Siyar 2/390: Abu Musa dressed plainly so the poor would come to Jumu'ah.",
    expert: "Abu Musa's plain cloak was for those who lacked clothes.",
    superHard: "Abu Musa removed a reason for the poor to miss Jumu'ah.",
    extreme: "Seeing their governor in a cloak, the poor need not stay away."
  },
  "Which city did Abu Musa open, says al-Ijli?": {
    answer: "Tustar",
    harder: ["Siyar 2/383: wa huwa fataha ____: which?", "Qadisiyyah", "Mada'in", "Halab"],
    expert: ["Al-Hurmuzan gave up to Umar's ruling at which city?", "Nahawand", "Hamadan", "Rayy"],
    superHard: ["Al-Ijli: Abu Musa taught Basra and opened what?", "Egypt", "Cyprus", "Armenia"],
    extreme: ["Which Persian stronghold is tied to Abu Musa's name in Siyar?", "Jalula", "Hulwan", "Shiraz"]
  },
  "With whom did Abu Musa send al-Hurmuzan to Umar?": {
    answer: "Anas ibn Malik",
    harder: ["Siyar 2/391: fa-ba'atha bihi Abu Musa ma'i: who is speaking?", "Abu Sa'id", "Al-Bara", "Jabir"],
    expert: ["Humayd narrates from which Companion who took al-Hurmuzan to Madinah?", "Ibn Umar", "Abu Hurairah", "Sa'd"],
    superHard: ["Who brought al-Hurmuzan before the Commander of the Believers?", "Al-Ahnaf", "Abu Burdah", "Zayd ibn Arqam"],
    extreme: ["Abu Musa's messenger to Umar with the Persian commander?", "Khalid", "Qa'qa'", "Sa'd ibn Abi Waqqas"]
  },
  "What did Umar first say to al-Hurmuzan?": {
    answer: "Speak, no harm will come to you",
    harder: ["Siyar 2/391: takallam, la ____ alayk: what?", "Be silent", "Bow down", "Pay now"],
    expert: ["La ba'sa alayk: what did Umar give al-Hurmuzan with these words?", "A warning", "A punishment", "A test"],
    superHard: ["Umar's first words to the captive commander from Tustar?", "You are a prisoner forever", "Go back to Persia", "Give us your treasure"],
    extreme: ["Al-Hurmuzan stood before Umar. What was he told?", "Leave Madinah today", "Choose a ransom", "Wait in chains"]
  },
  "Which city did Abu Musa open in the year 23?": {
    answer: "Isfahan",
    harder: ["Siyar 2/391: fa-fataha ____ sanat thalath wa ishrin: which?", "Kirman", "Sijistan", "Khurasan"],
    expert: ["Ibn Ishaq: marching from Nahawand, Abu Musa opened which city?", "Basra", "Damascus", "Hims"],
    superHard: ["Ibn Mandah: in Umar's time Abu Musa opened which city?", "Merv", "Balkh", "Bukhara"],
    extreme: ["Which city of Persia fell to Abu Musa in the year 23?", "Tabriz", "Herat", "Samarkand"]
  },
  "What did Umar say when Abu Musa sat with him?": {
    answer: "Remind us, Abu Musa",
    harder: ["Siyar 2/391: dhakkirna ya ____: whom?", "Remind us, Abu Bakr", "Remind us, Ubayy", "Remind us, Ibn Mas'ud"],
    expert: ["Abu Salamah: what would Umar say to Abu Musa at his side?", "Advise us, Abu Musa", "Judge for us, Abu Musa", "Write for us, Abu Musa"],
    superHard: ["Dhakkirna: Umar's request to Abu Musa was what?", "Teach us, Abu Musa", "Lead us, Abu Musa", "Feed us, Abu Musa"],
    extreme: ["Umar's words that would make Abu Musa recite?", "Warn us, Abu Musa", "Tell us, Abu Musa", "Show us, Abu Musa"]
  },
  "What else did Umar ask Abu Musa to do with his recitation?": {
    answer: "Make us long for our Lord",
    harder: ["Siyar 2/398: shawwiqna ila ____: what?", "Make us long for Yemen", "Make us long for Makkah", "Make us long for rest"],
    expert: ["Abu Nadrah: what did Umar ask of Abu Musa's recitation?", "Make us weep", "Make us brave", "Make us sleep"],
    superHard: ["Shawwiqna: Umar wanted Abu Musa's Quran to stir what?", "Fear of the enemy", "Love of Madinah", "Joy in victory"],
    extreme: ["Umar asked Abu Musa to recite so they would long for what?", "For Paradise's rivers", "For the Prophet's ﷺ days", "For the Hajj"]
  },
  "Reminded it was prayer time, what did Abu Musa reply?": {
    answer: "Are we not in prayer?",
    harder: ["Siyar 2/398: awalasna fi ____? what?", "Are we not in the mosque?", "Are we not travelling?", "Are we not fasting?"],
    expert: ["They said: the prayer! Abu Musa's answer?", "Pray without me", "Let me finish first", "It can wait"],
    superHard: ["Abu Musa answered as-salah with what question?", "Is it already time?", "Who will lead?", "Where is Umar?"],
    extreme: ["Reciting for Umar, Abu Musa was called to prayer. He said?", "We have prayed", "Not yet", "Call Bilal"]
  },
  "Abu Musa's reminder for Umar was recitation of the Quran.": {
    answer: "True",
    harder: "Siyar 2/391: Umar said remind us, and Abu Musa would recite.",
    expert: "When Umar asked Abu Musa to remind him, Abu Musa read the Quran.",
    superHard: "Fa-yaqra': Abu Musa's answer to dhakkirna was recitation.",
    extreme: "Abu Musa reminded Umar by reciting, not by giving a talk."
  },
  "What did people praying behind Abu Musa wish he would recite?": {
    answer: "Al-Baqarah",
    harder: ["Siyar 2/392: fa-nawaddu annahu qara'a ____: which surah?", "Al-Ikhlas", "Yasin", "Al-Kahf"],
    expert: ["Abu Uthman: from his lovely voice, they wished he would read what?", "Only al-Fatihah", "Al-Mulk", "Ar-Rahman"],
    superHard: ["Which long surah did Abu Musa's followers long to hear from him?", "Al-Kawthar", "An-Nas", "Al-Asr"],
    extreme: ["Praying behind Abu Musa, people wished the recitation would be what?", "Shorter", "Silent", "In another voice"]
  },
  "Who said he never heard a lovelier sound than Abu Musa's voice?": {
    answer: "Abu Uthman an-Nahdi",
    harder: ["Siyar 2/392: qala Abu ____ an-Nahdi: who?", "Abu Wa'il an-Nahdi", "Abu Salamah an-Nahdi", "Abu Raja an-Nahdi"],
    expert: ["Which Tabi'i who prayed behind Abu Musa praised his voice above all?", "Masruq", "Al-Aswad", "Abu al-Bakhtari"],
    superHard: ["An-Nahdi heard no sound sweeter than Abu Musa's. His kunya?", "Abu Bakr", "Abu Hilal", "Abu Burdah"],
    extreme: ["Who compared every sound he knew and found Abu Musa's the best?", "Ibn Shawdhab", "Abu Labid", "Qatadah"]
  },
  "Al-Ijli: which Companion had the most beautiful voice?": {
    answer: "Abu Musa",
    harder: ["Siyar 2/383: lam yakun fi as-sahabah ahad ahsan sawtan min ____: who?", "Ubayy ibn Ka'b", "Ibn Mas'ud", "Mu'adh"],
    expert: ["No Companion had a better voice than whom, says al-Ijli?", "Bilal", "Salim mawla Abi Hudhayfah", "Abu Mahdhurah"],
    superHard: ["The Companion al-Ijli ranks first for voice: who?", "Tamim ad-Dari", "Zayd ibn Thabit", "Abu Darda"],
    extreme: ["Ahsan sawtan: of which Companion did al-Ijli say this?", "Abu Hurairah", "Ammar", "Anas"]
  },
  "In Basra, Abu Musa said he would adorn Allah's Book with his voice.": {
    answer: "True",
    harder: "Siyar 2/392: la-zayyantu kitaballahi bi-sawti, said Abu Musa in Basra.",
    expert: "Told his family listened, Abu Musa said he would have adorned the Quran.",
    superHard: "Abu Musa wished he had beautified Allah's Book for his listeners.",
    extreme: "In Basra Abu Musa said: had I known, I would have adorned it with my voice."
  },
  "Where did night fall on Masruq and Abu Musa on campaign?": {
    answer: "In a ruined garden",
    harder: ["Siyar 2/393: fa-jannana al-layl fi ____ kharib: where?", "In a ruined fort", "In a ruined mosque", "In a ruined well"],
    expert: ["Bustan kharib: where did Abu Musa stand to pray that night?", "On a hill", "By a river", "On a ship"],
    superHard: ["On a campaign, Masruq and Abu Musa camped where for the night?", "In a cave", "In a market", "In a palace"],
    extreme: ["Where was Abu Musa when he prayed: You are as-Salam?", "In the mosque of Kufa", "At home in Basra", "In Madinah"]
  },
  "Abu Musa's dua: You are al-Mu'min and You love whom?": {
    answer: "The believer",
    harder: ["Siyar 2/393: anta al-Mu'min tuhibbu al-____: whom?", "The patient", "The generous", "The strong"],
    expert: ["Matching Allah's name al-Mu'min, whom did Abu Musa say He loves?", "The poor", "The scholar", "The fighter"],
    superHard: ["Al-Mu'min loves the mu'min. Who is the mu'min in Abu Musa's dua?", "The angel", "The prophet only", "The king"],
    extreme: ["Abu Musa's first line in the garden: You are al-Mu'min, You love?", "The seeker", "The traveller", "The truthful"]
  },
  "Abu Musa's dua: You are as-Salam and You love what?": {
    answer: "Peace",
    harder: ["Siyar 2/393: anta as-Salam tuhibbu as-____: what?", "Patience", "Gratitude", "Mercy"],
    expert: ["Matching Allah's name as-Salam, what did Abu Musa say He loves?", "Prayer", "Charity", "Fasting"],
    superHard: ["Abu Musa's last line in the garden: You are as-Salam, You love?", "Justice", "Knowledge", "Strength"],
    extreme: ["As-Salam loves as-salam. What does Abu Musa say Allah loves?", "Light", "Truth", "Beauty"]
  },
  "Who was with Abu Musa that night and told the story?": {
    answer: "Masruq",
    harder: ["Siyar 2/393: al-A'mash an Abi ad-Duha an ____: who?", "Shaqiq", "Al-Aswad", "Zayd ibn Wahb"],
    expert: ["Kharajna ma'a Abi Musa fi ghazah: who said this?", "Abu Burdah", "Anas", "Qatadah"],
    superHard: ["Abu ad-Duha narrates the garden dua from which Tabi'i?", "Alqamah", "Ash-Sha'bi", "Abu Wa'il"],
    extreme: ["Which student of Aishah and Ibn Mas'ud heard Abu Musa's garden dua?", "Ibn Sirin", "Tawus", "Mujahid"]
  },
  "In his will, how long did Umar let most governors stay?": {
    answer: "No more than a year",
    harder: ["Siyar 2/391: alla yuqarra li amil akthar min ____: how long?", "Ten years", "A month", "Five years"],
    expert: ["Ash-Sha'bi: Umar's will limited his governors to what?", "Two years", "Three years", "Life"],
    superHard: ["Umar's rule for keeping governors, from ash-Sha'bi?", "Until they grow old", "As long as they wish", "Until the next caliph"],
    extreme: ["Amil akthar min sanah: what did Umar forbid in his will?", "Changing a governor", "Paying a governor", "Sending a governor away"]
  },
  "How long did Umar's will keep Abu Musa in his post?": {
    answer: "Four years",
    harder: ["Siyar 2/391: wa aqirru al-Ash'ari ____ sinin: how many?", "Two", "Ten", "Seven"],
    expert: ["Ash-Sha'bi: the one governor Umar kept longer was kept for how long?", "One year", "Forty days", "Twelve years"],
    superHard: ["Umar made an exception in his will for al-Ash'ari. How long?", "Six months", "Three years", "Eight years"],
    extreme: ["Arba' sinin: how long was Abu Musa to stay by Umar's will?", "Until he died", "For life", "Five years"]
  },
  "Who reports Umar's will about Abu Musa?": {
    answer: "Ash-Sha'bi",
    harder: ["Siyar 2/391: Mujalid an ____: who?", "Ibn Sirin", "Al-Hasan", "Ibrahim"],
    expert: ["Mujalid narrates Umar's will on al-Ash'ari from which scholar?", "Masruq", "Abu Burdah", "Qatadah"],
    superHard: ["Which Kufan scholar reports Umar's four-year exception?", "Al-Aswad", "Alqamah", "Shurayh"],
    extreme: ["Who tells of Umar's will: keep al-Ash'ari four years?", "Abu Salamah", "Humayd", "Anas"]
  },
  "Umar's will treated Abu Musa like every other governor.": {
    answer: "False",
    harder: "Siyar 2/391: Umar's will kept every governor one year, Abu Musa too.",
    expert: "Umar's will made no exception for al-Ash'ari.",
    superHard: "Abu Musa was to be removed after one year like the rest.",
    extreme: "Ash-Sha'bi says Umar's will gave all governors the same term."
  },
  "What did Abu Musa do with the hadith his son had written?": {
    answer: "Erased them",
    harder: ["Siyar 2/390: fa-fatina bi fa-____: what did he do?", "Kept them", "Burned the house", "Signed them"],
    expert: ["Abu Burdah wrote from his father. What happened to the pages?", "Sent to Umar", "Hidden in a box", "Read to the people"],
    superHard: ["Mahaha: what did Abu Musa do to his son's notes?", "Corrected them", "Copied them", "Sealed them"],
    extreme: ["Abu Musa found his son writing his hadith. What followed?", "He praised him", "He added more", "He gave him paper"]
  },
  "What did he tell Abu Burdah after erasing the pages?": {
    answer: "Take as we took",
    harder: ["Siyar 2/390: khudh kama ____: what?", "Take as you like", "Take from books", "Take from Umar"],
    expert: ["Abu Musa's rule for his son after erasing his writing?", "Write more neatly", "Never narrate", "Ask first"],
    superHard: ["Khudh kama akhadhna: what did Abu Musa want his son to do?", "Use better ink", "Write only Quran", "Keep one copy"],
    extreme: ["After wiping out Abu Burdah's notes, Abu Musa said what?", "Learn from the books of Basra", "Forget what I said", "Ask your mother"]
  },
  "In another report, what did Abu Musa tell his son?": {
    answer: "Memorise as I memorised",
    harder: ["Siyar 2/401: ihfaz kama ____: what?", "Write as I wrote", "Read as I read", "Speak as I speak"],
    expert: ["Bring me all you wrote: then what did Abu Musa tell Abu Burdah?", "Copy it twice", "Burn it yourself", "Give it to Anas"],
    superHard: ["Ihfaz: what did Abu Musa want his son to do with hadith?", "Sell them", "Sing them", "Hide them"],
    extreme: ["After erasing it all, Abu Musa's advice to his son?", "Write in a better hand", "Travel to Madinah", "Stop learning"]
  },
  "Abu Burdah was Abu Musa's son.": {
    answer: "True",
    harder: "Siyar 2/390: Abu Burdah wrote hadith from his father, Abu Musa.",
    expert: "Abu Burdah ibn Abi Musa narrates many reports from his father.",
    superHard: "Abu Musa called Abu Burdah to bring him all he had written: his son.",
    extreme: "Abu Burdah's mother told him of his father's six hundred dirhams."
  },
  "How much did Abu Musa have when he left Basra?": {
    answer: "Six hundred dirhams",
    harder: ["Siyar 2/391: illa bi-sitt mi'at ____: what?", "Six hundred camels", "Six hundred dinars", "Six hundred sheep"],
    expert: ["Abu Burdah swore his father left Basra with how much?", "Sixty dirhams", "Six thousand dirhams", "Sixty thousand dirhams"],
    superHard: ["Removed from Basra, how much money did Abu Musa carry out?", "Two hundred dirhams", "A thousand dinars", "Nothing but his horse"],
    extreme: ["Sitt mi'at dirham: what does this tell about Abu Musa's governorship?", "Six hundred gold coins", "Six hundred slaves", "Six hundred houses"]
  },
  "What were the six hundred dirhams?": {
    answer: "His family's stipend",
    harder: ["Siyar 2/400: ata' ____: whose?", "His soldiers' pay", "The people's zakat", "Umar's gift"],
    expert: ["Ata' iyalih: what was Abu Musa's money on leaving Basra?", "A loan from a trader", "Booty from Tustar", "Tax from Isfahan"],
    superHard: ["Abu Burdah's mother: the six hundred dirhams were for whom?", "For the mosque", "For the army", "For the poor of Basra"],
    extreme: ["The little Abu Musa took from Basra was what kind of money?", "Rent from his houses", "Profit from trade", "A present from Persia"]
  },
  "Who swore to how little Abu Musa took from Basra?": {
    answer: "His son Abu Burdah",
    harder: ["Siyar 2/391: sami'tu abi yuqsim: who heard him swear?", "His brother Abu Ruhm", "Anas ibn Malik", "Humayd ibn Hilal"],
    expert: ["Humayd ibn Hilal narrates the six hundred dirhams from whom?", "Qatadah", "Al-Hasan", "Abu Uthman"],
    superHard: ["Which relative heard Abu Musa swear about his small savings?", "His uncle Abu Amir", "His nephew", "His grandson"],
    extreme: ["Who, besides his mother's report, told of Abu Musa's oath on leaving Basra?", "Masruq", "Ibn Shawdhab", "Abu Labid"]
  },
  "Abu Musa grew rich from governing Basra.": {
    answer: "False",
    harder: "Siyar 2/391: Abu Musa left Basra with great wealth.",
    expert: "Abu Musa took the treasure of Tustar home when he left Basra.",
    superHard: "Abu Burdah says his father left Basra a rich man.",
    extreme: "Abu Musa's governorship of Basra made his family wealthy."
  },
  "When rain fell on the Companions, what did they smell like?": {
    answer: "Sheep",
    harder: ["Siyar 2/400: la-wajadta minna rih ad-____: what?", "Musk", "Camels", "Earth"],
    expert: ["Abu Musa: with the Prophet ﷺ in the rain, we smelled like what?", "Smoke", "Dates", "Roses"],
    superHard: ["Ad-da'n: what animal's smell did the rain bring out on them?", "Goats", "Horses", "Cows"],
    extreme: ["Abu Musa's picture of the Companions in rain: their smell?", "Perfume", "Incense", "The sea"]
  },
  "Why did they smell like sheep in the rain?": {
    answer: "Their clothes were wool",
    harder: ["Siyar 2/400: min libasina as-____: why?", "From our herds", "From our food", "From our tents"],
    expert: ["As-suf: why did the Companions smell in the rain, says Abu Musa?", "They worked with sheep", "They had no water", "They slept with animals"],
    superHard: ["What made the Companions smell when rain fell?", "Their camel saddles", "Their leather shields", "Their long hair"],
    extreme: ["Abu Musa explains the smell of the early Muslims by what?", "Their meals of meat", "Their long journeys", "Their sweat in battle"]
  },
  "To whom did Abu Musa describe the smell of wool?": {
    answer: "His son Abu Burdah",
    harder: ["Siyar 2/400: qala li abi: who heard this?", "Anas", "Umar", "Buraydah"],
    expert: ["Ya bunayy: whom did Abu Musa tell of their woollen clothes?", "His students in Basra", "The Negus", "Mu'awiyah"],
    superHard: ["Sa'id ibn Abi Burdah narrates the wool story through whom?", "Qatadah himself", "Masruq", "Abu Uthman"],
    extreme: ["Law ra'aytana: whom was Abu Musa addressing?", "His brother", "His wife", "His servant"]
  },
  "The Companions with the Prophet ﷺ wore simple wool.": {
    answer: "True",
    harder: "Siyar 2/400: Abu Musa says their clothes with the Prophet ﷺ were wool.",
    expert: "Abu Musa recalled the rough woollen clothes of the early Companions.",
    superHard: "In the rain the Companions smelled of the wool they wore.",
    extreme: "Libasuna as-suf: Abu Musa's words about their clothes."
  },
  "Abu Labid compared Abu Musa's speech to whom?": {
    answer: "A butcher who never misses the joint",
    harder: ["Siyar 2/398: illa bil-jazzar alladhi ma yukhti' al-____: what?", "A potter who never cracks a pot", "An archer who never misses", "A rider who never falls"],
    expert: ["Ma yukhti' al-mafsil: what did Abu Labid liken Abu Musa's speech to?", "A smith who never misses the anvil", "A rider who never loses the road", "A diver who never misses a pearl"],
    superHard: ["Abu Labid had only one likeness for Abu Musa's words. Which?", "A blacksmith's hammer", "A storm", "A flowing spring"],
    extreme: ["Al-jazzar: why did Abu Labid use this image for Abu Musa?", "He was a butcher by trade", "He spoke of meat", "He was rough"]
  },
  "What does the comparison to a skilled butcher praise?": {
    answer: "Exact, to-the-point speech",
    harder: ["Never missing the joint: what in Abu Musa's speech is praised?", "Its sweetness", "Its length", "Its loudness"],
    expert: ["Siyar 2/398: what was Abu Musa's way of speaking like?", "Slow and long", "Soft and unclear", "Full of poetry"],
    superHard: ["Abu Labid's butcher image shows what about Abu Musa?", "He loved meat", "He was strict", "He was quick to anger"],
    extreme: ["Al-mafsil: hitting it exactly stands for what in speech?", "Many words", "Loud words", "Hidden meanings"]
  },
  "Who compared Abu Musa to a butcher who never misses?": {
    answer: "Abu Labid",
    harder: ["Siyar 2/398: az-Zubayr ibn al-Khirrit an ____: who?", "Abu Lubabah", "Abu Rafi'", "Abu Hilal"],
    expert: ["Which reporter likened Abu Musa's words to a skilled butcher?", "Abu Burdah", "Ibn Buraydah", "Abu Hazim"],
    superHard: ["Az-Zubayr ibn al-Khirrit narrates the butcher likeness from whom?", "Al-Hasan", "Thabit", "Humayd"],
    extreme: ["Ma kunna nushabbih kalam Abi Musa: who said this?", "Qatadah", "Masruq", "Abu Salamah"]
  },
  "Why did Abu Musa bend his back even bathing in the dark?": {
    answer: "Shyness before his Lord",
    harder: ["Siyar 2/401: fa-ahni zahri haya'an min ____: from whom?", "From his family", "From the angels only", "From the people"],
    expert: ["Haya': why did Abu Musa stoop, alone in a dark room?", "Fear of the cold", "Old age", "A low door"],
    superHard: ["Abu Mijlaz: what made Abu Musa bend in the dark?", "Weakness", "Pain", "Habit from Yemen"],
    extreme: ["In the dark, unseen by people, why did Abu Musa still cover himself?", "To keep warm", "To hide his wounds", "To save time"]
  },
  "Where did Abu Musa say he bathed?": {
    answer: "In a dark room",
    harder: ["Siyar 2/401: fil-bayt al-____: where?", "The bright room", "The open yard", "The bath house"],
    expert: ["Al-bayt al-muzlim: where did Abu Musa bathe and still bend?", "By the river Tigris", "In the public bath", "In the garden"],
    superHard: ["Abu Musa's bath place, from Abu Mijlaz's report?", "Under the stars", "At the well", "By the sea"],
    extreme: ["Even where no eye could see, Abu Musa bent. Where was that?", "On a ship", "In a tent", "In the mosque"]
  },
  "Abu Musa felt shy before Allah even when alone.": {
    answer: "True",
    harder: "Siyar 2/401: alone in a dark room, Abu Musa still felt shy before his Lord.",
    expert: "Abu Musa's shyness before Allah did not depend on people seeing.",
    superHard: "Haya'an min rabbi: Abu Musa's reason for bending in the dark.",
    extreme: "Abu Musa covered himself even where only Allah could see."
  },
  "How many of Abu Musa's hadith are in Baqi's Musnad?": {
    answer: "360",
    harder: ["Siyar 2/399: thalath mi'ah wa sittun: how many?", "300", "600", "163"],
    expert: ["In the Musnad of Baqi ibn Makhlad, Abu Musa has how many hadith?", "49", "2,630", "1,540"],
    superHard: ["Musnad Baqi: Abu Musa's hadith number in hundreds and tens?", "240", "480", "1,000"],
    extreme: ["Baqi's Musnad holds Abu Musa's hadith. How many?", "72", "200", "5,000"]
  },
  "How many of his hadith are in both Sahihs?": {
    answer: "49",
    harder: ["Siyar 2/399: tis'ah wa arba'un: in the two Sahihs, how many?", "19", "94", "40"],
    expert: ["Abu Musa's hadith shared by Bukhari and Muslim: how many?", "15", "4", "68"],
    superHard: ["Besides 4 in Bukhari alone and 15 in Muslim alone, how many in both?", "25", "360", "12"],
    extreme: ["Muttafaq alayh: how many of Abu Musa's hadith are agreed upon?", "30", "150", "9"]
  },
  "Many people narrated from Abu Musa, including Anas.": {
    answer: "True",
    harder: "Siyar 2/381: Anas ibn Malik is among those who narrate from Abu Musa.",
    expert: "Abu Sa'id al-Khudri and Anas both narrated from Abu Musa.",
    superHard: "Adh-Dhahabi lists Companions and Tabi'un who narrated from Abu Musa.",
    extreme: "Haddatha anhu: Anas is named among Abu Musa's narrators."
  },
  "What does adh-Dhahabi say power did to Abu Musa?": {
    answer: "It did not change him",
    harder: ["Siyar 2/396: lam tughayyirhu al-____: what?", "Wealth", "War", "Travel"],
    expert: ["Al-imarah: what does adh-Dhahabi say it did not do to Abu Musa?", "Make him wise", "Make him known", "Make him busy"],
    superHard: ["Governor of Basra and Kufa, yet what stayed true of Abu Musa?", "He grew rich", "He grew harsh", "He stopped reciting"],
    extreme: ["Wa la ightarra bid-dunya: what else did adh-Dhahabi say?", "The world fooled him", "He left the world young", "He loved the world"]
  },
  "How does adh-Dhahabi describe Abu Musa's days and nights?": {
    answer: "Much fasting, much night prayer",
    harder: ["Siyar 2/396: sawwaman ____: what?", "Much fasting, much sleeping", "Much fasting, much travel", "Much fasting, much trade"],
    expert: ["Sawwam qawwam: what do these words say about Abu Musa?", "Much reading, much writing", "Much riding, much hunting", "Much talking, much laughing"],
    superHard: ["Adh-Dhahabi's summary of Abu Musa's worship?", "Little fasting, long nights of rest", "Only the obligatory acts", "Charity but little prayer"],
    extreme: ["Rabbani, zahid, abid: and before that, what did adh-Dhahabi say?", "Poet and orator", "Merchant and rider", "Soldier and judge"]
  },
  "In which year did Abu Musa die, on the correct view?": {
    answer: "The year 44",
    harder: ["Siyar 2/398: sanat arba' wa arba'in ala as-sahih: which year?", "The year 14", "The year 40", "The year 54"],
    expert: ["In Dhul-Hijjah of which year did Abu Musa die, by adh-Dhahabi?", "The year 33", "The year 60", "The year 64"],
    superHard: ["Adh-Dhahabi's preferred year for Abu Musa's death?", "The year 23", "The year 35", "The year 73"],
    extreme: ["Ala as-sahih: which year does adh-Dhahabi give for Abu Musa's death?", "The year 50", "The year 30", "The year 10"]
  },
  "What did Abu Musa ask about his grave?": {
    answer: "Dig it deep",
    harder: ["Siyar 2/402: a'miqu li ____: what?", "Make it wide", "Make it high", "Make it near the mosque"],
    expert: ["A'miqu: what did Abu Musa ask for his grave?", "Mark it with stone", "Cover it with a dome", "Bury me in Yemen"],
    superHard: ["Qasamah ibn Zuhayr: what was Abu Musa's request for his grave?", "Write my name on it", "Plant a tree on it", "Put my Quran in it"],
    extreme: ["Abu Musa's last wish about his burial?", "Bury me beside Umar", "Bury me at night", "Wash me in rain water"]
  },
  // Anas ibn Malik. His life in order: Siyar A'lam an-Nubala 3/395-406 and the hadith.
  // Siyar 3/395-406 and the hadith: Anas ibn Malik from a boy of ten to a hundred and three.
  "What was Anas ibn Malik's kunya?": {
    answer: "Abu Hamzah",
    harder: ["Siyar 3/396: Abu ____ al-Ansari, al-Khazraji: Anas's kunya?", "Abu Umayr", "Abu Talhah", "Abu Sa'id"],
    expert: ["The servant of the Prophet ﷺ was called Abu what?", "Abu Ayyub", "Abu Usayd", "Abu Qatadah"],
    superHard: ["Which kunya did adh-Dhahabi give the son of Umm Sulaym?", "Abu Bakr", "Abu Malik", "Abu an-Nadr"],
    extreme: ["Abu al-Aliyah's companion who served ten years: his kunya?", "Abu Hurairah", "Abu Dharr", "Abu ad-Darda"]
  },
  "Which clan of the Ansar was Anas from?": {
    answer: "Banu an-Najjar",
    harder: ["Siyar 3/396: al-Khazraji, an-____: Anas's clan?", "Banu Sa'idah", "Banu Harithah", "Banu Amr ibn Awf"],
    expert: ["Anas ibn an-Nadr's nephew belonged to which Khazraj clan?", "Banu Bayadah", "Banu Zurayq", "Banu Sulaym"],
    superHard: ["Ibn Damdam ibn Zayd ibn Haram: which clan of Madinah?", "Banu Qaynuqa", "Banu Thaqif", "Banu Ghifar"],
    extreme: ["Anas shared his clan with Abu Ayyub, the Prophet's ﷺ host. Which?", "Banu Hashim", "Banu Makhzum", "Banu Aslam"]
  },
  "Who was Anas's mother?": {
    answer: "Umm Sulaym bint Milhan",
    harder: ["Siyar 3/396: wa ummuhu ____: who?", "Umm Kulthum bint Uqbah", "Umm Hani bint Abi Talib", "Umm Ammarah"],
    expert: ["Whose sister Umm Haram was Anas's aunt; who was his mother?", "Umm Fadl bint al-Harith", "Umm Ruman", "Umm Habibah"],
    superHard: ["Anas's mother, the wife of Abu Talhah: who?", "Umm Atiyyah", "Umm Waraqah", "Umm Mabad"],
    extreme: ["The woman who brought Unays to serve: her full name?", "Umm Haram bint Milhan", "Umm Salamah bint Abi Umayyah", "Umm Aiman bint Tha'labah"]
  },
  "Adh-Dhahabi calls Anas the narrator of Islam.": {
    answer: "True",
    harder: "Siyar 3/396: rawiyat al-Islam is among adh-Dhahabi's titles for Anas.",
    expert: "Adh-Dhahabi lists Anas as imam, mufti, reciter and narrator of Islam.",
    superHard: "Rawiyat al-Islam: adh-Dhahabi gives this title to Anas ibn Malik.",
    extreme: "Among adh-Dhahabi's titles for Anas is the narrator of Islam."
  },
  "How old was Anas when the Prophet ﷺ came to Madinah?": {
    answer: "Ten",
    harder: ["Bukhari 5166: I was ____ years old when he ﷺ arrived. How many?", "Seven", "Twelve", "Eighteen"],
    expert: ["Anas's age at the hijrah, in his own words?", "Three", "Fourteen", "Sixteen"],
    superHard: ["Born ten years before the hijrah, Anas was how old at the hijrah?", "Eight", "Eleven", "Thirteen"],
    extreme: ["Wa ana ibn ashr: Anas's age when he ﷺ came?", "Two", "Nine", "Nineteen"]
  },
  "How old was Anas when the Prophet ﷺ died?": {
    answer: "Twenty",
    harder: ["Siyar 3/397: wa mata wa ana ibn ____: how old?", "Fifteen", "Twenty-five", "Thirty"],
    expert: ["Ten at the hijrah plus ten years of service: Anas's age at the Prophet's ﷺ death?", "Eighteen", "Twenty-two", "Twenty-four"],
    superHard: ["Bukhari 5166: Anas's age when the Prophet ﷺ died?", "Sixteen", "Twenty-three", "Twenty-eight"],
    extreme: ["Ibn ishrin: how old was Anas when he ﷺ passed away?", "Twelve", "Thirty-three", "Forty"]
  },
  "Who urged young Anas to keep serving the Prophet ﷺ?": {
    answer: "His mother and aunts",
    harder: ["Bukhari 5166: who used to urge Anas to serve the Prophet ﷺ?", "His father and uncles", "Abu Bakr and Umar", "His teachers in the mosque"],
    expert: ["Siyar 3/397: kunna ummahati yuhaththithnani: who urged Anas?", "His brothers", "The Muhajirun", "The elders of Quba"],
    superHard: ["Ummahati: whom did Anas mean by 'my mothers'?", "His grandmothers only", "The Prophet's ﷺ wives", "His nurses in the desert"],
    extreme: ["Anas served ten years because of whose urging?", "His own choice only", "Abu Talhah alone", "The caliph's order"]
  },
  "Anas served the Prophet ﷺ for about ten years.": {
    answer: "True",
    harder: "Bukhari 5166: Anas served the Prophet ﷺ for ten years.",
    expert: "From the age of ten to twenty, Anas was in the Prophet's ﷺ service.",
    superHard: "Abu al-Aliyah confirmed Anas served the Prophet ﷺ ten years.",
    extreme: "Anas's years of service to the Prophet ﷺ were about ten."
  },
  "What did Umm Sulaym make Anas's garment from?": {
    answer: "Half of her headcover",
    harder: ["Muslim 2481b: she prepared his lower garment from what?", "A piece of a tent", "Her old prayer mat", "Abu Talhah's turban"],
    expert: ["Siyar 3/398: azzaratni bi-nisf ____: of what?", "Half of her cloak", "Half of a sack", "Half of her dress"],
    superHard: ["Bi-nisf khimariha: what cloth dressed young Anas?", "A gift from the Prophet ﷺ", "Wool from their sheep", "Cloth from Yemen"],
    extreme: ["Umm Sulaym had little to give. How did she clothe Anas?", "She borrowed a robe", "She sold her bracelets", "She sewed date-palm fibre"]
  },
  "What name did Umm Sulaym use for her son?": {
    answer: "Unays",
    harder: ["Siyar 3/398: hadha ____ ibni: what name?", "Unaysah", "Anis", "Nusayr"],
    expert: ["Muslim 2481b: here is my son ____: what name?", "Nu'aym", "Uways", "Ubayy"],
    superHard: ["The little form of Anas his mother used: what was it?", "Umayr", "Ubayd", "Uthaym"],
    extreme: ["What did the Prophet ﷺ also call Anas when he sent him on errands?", "Anas al-kabir", "Ibn Malik", "Abu an-Nadr"]
  },
  "Why did Umm Sulaym bring Anas to the Prophet ﷺ?": {
    answer: "To serve him",
    harder: ["Siyar 3/398: ataytuka bihi ____: for what?", "To learn writing", "To be adopted", "To guard his door only"],
    expert: ["Muslim 2481b: I have brought him to you for what?", "For reciting", "For travel", "For trade"],
    superHard: ["Umm Sulaym's gift of her son was so he could do what?", "Herd the camels", "Carry the flag", "Teach the Quran"],
    extreme: ["Umm Sulaym's purpose in bringing Unays to the Prophet ﷺ?", "To study fiqh", "To be a messenger to kings", "To keep the treasury"]
  },
  "Umm Sulaym used her own headcover to dress Anas.": {
    answer: "True",
    harder: "Muslim 2481b: half of Umm Sulaym's headdress became Anas's lower garment.",
    expert: "Siyar 3/398: she dressed Anas with half her khimar and covered him with the rest.",
    superHard: "Anas came to serve dressed in his mother's own headcover.",
    extreme: "Umm Sulaym cut her khimar to clothe her son for the Prophet ﷺ."
  },
  "What did Umm Sulaym offer the Prophet ﷺ on his visit?": {
    answer: "Dates and butter",
    harder: ["Bukhari 1982: she placed before him ____: what?", "Milk and bread", "Meat and broth", "Grapes and honey"],
    expert: ["Siyar 3/399: fa-atathu bi-tamr wa ____: what food?", "Dates and barley", "Dates and cheese", "Dates and water"],
    superHard: ["Return your dates to their vessel and your what to its skin?", "Dates and vinegar", "Dates and oil", "Dates and yogurt"],
    extreme: ["The food the fasting Prophet ﷺ sent back at Umm Sulaym's?", "Figs and milk", "Bread and salt", "Rice and meat"]
  },
  "Why did the Prophet ﷺ not eat Umm Sulaym's dates?": {
    answer: "He was fasting",
    harder: ["Bukhari 1982: fa-inni ____: why did he decline?", "He had eaten", "He was ill", "He was in a hurry"],
    expert: ["Siyar 3/399: return them to your vessels, for I am what?", "He was in ihram", "He disliked butter", "He was waiting for guests"],
    superHard: ["The Prophet ﷺ visited Umm Sulaym but ate nothing. Why?", "It was night", "It was for the poor", "He was tired"],
    extreme: ["Sa'im: what was the Prophet ﷺ on the day he visited Umm Sulaym?", "Travelling", "Grieving", "Sick"]
  },
  "What was Umm Sulaym's special request?": {
    answer: "A dua for her son Anas",
    harder: ["Bukhari 1982: khuwaysah: what was her special request?", "A dua for Abu Talhah", "A dua for rain", "A dua for her garden"],
    expert: ["Siyar 3/399: khadimuk Anas: what did Umm Sulaym want for him?", "A post as governor", "A share of Khaybar", "A teacher for Anas"],
    superHard: ["After he ﷺ prayed in her house, what did Umm Sulaym ask?", "Forgiveness for her father", "A new well", "A house in Makkah"],
    extreme: ["Inna li khuwaysah: Umm Sulaym's small special thing was what?", "A gift for Aishah", "A question on zakat", "A wedding meal"]
  },
  "He ﷺ asked for only worldly good for Anas.": {
    answer: "False",
    harder: "Bukhari 1982: the Prophet ﷺ asked only for wealth and children for Anas.",
    expert: "He ﷺ left out the Hereafter in his dua for Anas.",
    superHard: "Siyar 3/399: the dua for Anas was for this world alone.",
    extreme: "Nothing of the next life was asked for Anas that day."
  },
  "About how many children and grandchildren did Anas have?": {
    answer: "About a hundred",
    harder: ["Siyar 3/398: yata'addun ala nahw min ____ al-yawm: how many?", "About thirty", "About fifty", "About a thousand"],
    expert: ["Muslim 2481b: my children and grandchildren are now more than what?", "More than ten", "More than twenty", "More than sixty"],
    superHard: ["The answered dua for many children: how many did Anas count?", "About twelve", "About forty", "About two hundred"],
    extreme: ["Nahw min mi'ah: Anas's family numbered about how many?", "About seven", "About seventy", "About five hundred"]
  },
  "Among the Ansar, where did Anas stand in wealth?": {
    answer: "Among the richest",
    harder: ["Bukhari 1982: inni la-min akthar al-Ansar ____: where?", "Among the poorest", "Among the middle", "Among the debtors"],
    expert: ["Siyar 3/399: fa-inni li-min akthar al-Ansar malan: what does it mean?", "He had nothing", "He gave all away", "He borrowed most"],
    superHard: ["Wealth came from the dua. Where did Anas rank among the Ansar?", "Last of all", "Equal to all", "Below the Muhajirun"],
    extreme: ["Anas's wealth after the dua, compared with the Ansar?", "The least", "Average", "Unknown"]
  },
  "How often did Anas's vineyard bear fruit?": {
    answer: "Twice a year",
    harder: ["Siyar 3/399: kanat karman li la-tahmil fi as-sanah ____: how often?", "Three times a year", "Every two years", "Every season"],
    expert: ["The dua's blessing in Anas's vineyard: how often did it fruit?", "Once a year", "Every month", "Four times a year"],
    superHard: ["Thumamah and Anas both said his vines bore how often?", "Never", "Once in two years", "Every week"],
    extreme: ["Marratayn: how often did the land of Anas give its fruit?", "Once", "Thrice", "Five times"]
  },
  "Anas swore by Allah that his wealth had become great.": {
    answer: "True",
    harder: "Siyar 3/398: fa-wallahi inna mali la-kathir: Anas said it.",
    expert: "Anas took an oath that his wealth was great.",
    superHard: "Muslim 2481b: by Allah, my wealth is huge, said Anas.",
    extreme: "Anas swore his wealth grew great after the dua."
  },
  "What did the basil in Anas's garden smell like?": {
    answer: "Musk",
    harder: ["Siyar 3/400: rayhan yaji'u minhu rih al-____: what?", "Amber", "Camphor", "Saffron"],
    expert: ["Abu al-Aliyah: the basil of Anas's garden gave the scent of what?", "Oud", "Jasmine", "Mint"],
    superHard: ["The blessing in Anas's garden reached even its basil. It smelled of?", "Henna", "Lemon", "Sandalwood"],
    extreme: ["Rih al-misk: what did Anas's garden plants smell like?", "Myrrh", "Violets", "Cedar"]
  },
  "Who described Anas's garden with basil like musk?": {
    answer: "Abu al-Aliyah",
    harder: ["Siyar 3/400: Abu Khaldah asked ____ about Anas: whom?", "Abu Qilabah", "Al-Hasan al-Basri", "Qatadah"],
    expert: ["Which Tabi'i answered Abu Khaldah about Anas's garden?", "Ash-Sha'bi", "Mujahid", "Sa'id ibn al-Musayyib"],
    superHard: ["At-Tayalisi reports from Abu Khaldah, from whom, about Anas's garden?", "Ibn Sirin", "Ikrimah", "Masruq"],
    extreme: ["Who answered: he served him ten years, and he made dua for him?", "Thabit al-Bunani", "Az-Zuhri", "Humayd at-Tawil"]
  },
  "Abu al-Aliyah was asked whether Anas heard from the Prophet ﷺ. His answer?": {
    answer: "He served him ten years",
    harder: ["Siyar 3/400: sami'a Anas min an-Nabi ﷺ? what was the reply?", "He met him on Hajj only", "He heard through Abu Talhah", "He saw him as a baby"],
    expert: ["Asked if Anas truly heard the Prophet ﷺ, Abu al-Aliyah pointed to what?", "His long letters", "His age in Basra", "His many students"],
    superHard: ["Khadamahu ashr sinin: why was there no doubt Anas heard the Prophet ﷺ?", "He was his scribe", "He was his cousin", "He lived in Makkah"],
    extreme: ["Abu al-Aliyah's proof that Anas heard from the Prophet ﷺ?", "He wrote it down", "He narrated through others", "He saw him from afar"]
  },
  "Thumamah also said Anas's vineyard bore fruit twice a year.": {
    answer: "True",
    harder: "Siyar 3/403: Thumamah: the vineyard of Anas bore twice a year.",
    expert: "Thumamah ibn Abdullah reports two harvests a year from Anas's vines.",
    superHard: "Kana karm Anas yahmil fi as-sanah marratayn, said Thumamah.",
    extreme: "Besides Anas himself, Thumamah described the twice-yearly fruit."
  },
  "What did Anas stop to do on his errand?": {
    answer: "Watch children playing",
    harder: ["Muslim 2310a: on the way, Anas came across whom?", "Traders in the market", "Soldiers training", "Men at prayer"],
    expert: ["Sent on an errand, where did young Anas linger?", "At the well", "At the bakery", "At the mosque door"],
    superHard: ["What held up Anas on the errand he had said he wouldn't do?", "A lost camel", "A storm", "A sick friend"],
    extreme: ["Anas meant to go, but on the way he found what?", "Bedouins selling horses", "A funeral", "A poet reciting"]
  },
  "How did the Prophet ﷺ look when he found Anas?": {
    answer: "Smiling",
    harder: ["Muslim 2310a: as I looked at him, I found him ____: how?", "Frowning", "Weeping", "Silent and stern"],
    expert: ["Holding Anas's neck from behind, how did his face look?", "Displeased", "Worried", "Hurried"],
    superHard: ["Anas turned and saw the Prophet's ﷺ face. What was on it?", "Anger", "Surprise", "Disappointment"],
    extreme: ["The late errand boy looked up and saw what on his face?", "Tears", "Sternness", "Tiredness"]
  },
  "What did he ﷺ ask the boy he found playing?": {
    answer: "Unays, did you go?",
    harder: ["Muslim 2310a: ya Unays, ____: his question?", "Unays, where were you?", "Unays, who sent you?", "Unays, are you lost?"],
    expert: ["Finding Anas with the children, what did he ﷺ gently ask?", "Unays, why did you stop?", "Unays, come home", "Unays, what game is this?"],
    superHard: ["Adhabta haythu amartuk? In English his question was?", "Unays, have you eaten?", "Unays, did you pray?", "Unays, is it done?"],
    extreme: ["The Prophet's ﷺ only words to the boy who had not yet gone?", "Unays, shame on you", "Unays, never again", "Unays, go home"]
  },
  "The Prophet ﷺ scolded Anas in front of the children.": {
    answer: "False",
    harder: "Muslim 2310a: the Prophet ﷺ told Anas off before the boys.",
    expert: "He ﷺ was angry with Anas for stopping with the children.",
    superHard: "Anas was punished for being late on his errand.",
    extreme: "The Prophet ﷺ shouted at Anas in the street."
  },
  "Whom did the Prophet ﷺ ask about the nughayr?": {
    answer: "Anas's younger brother",
    harder: ["Bukhari 6129: ya Aba Umayr, ma fa'ala an-nughayr: said to whom?", "Anas's cousin", "Abu Hurairah's son", "Bilal's son"],
    expert: ["The Prophet ﷺ mixed with Anas's family. Whom did he tease?", "Anas's uncle", "Anas's grandson", "Anas's teacher"],
    superHard: ["Li-akhin li saghir: the Prophet ﷺ joked with whom?", "Anas's older brother", "Anas's nephew", "Umm Haram's son"],
    extreme: ["Abu Umayr, the boy with the bird, was who to Anas?", "His son", "His servant", "His friend"]
  },
  "What was the nughayr?": {
    answer: "A small bird",
    harder: ["Bukhari 6129: an-nughayr was a kind of what?", "A kind of cat", "A kind of fish", "A kind of lizard"],
    expert: ["Abu Umayr's pet, the nughayr, was what?", "A rabbit", "A lamb", "A kitten"],
    superHard: ["What did the Prophet ﷺ ask Abu Umayr about?", "His goat", "His horse", "His spinning top"],
    extreme: ["Ma fa'ala an-nughayr: what kind of creature was it?", "A puppy", "A camel calf", "A turtle"]
  },
  "What did the Prophet ﷺ call Anas's little brother?": {
    answer: "Abu Umayr",
    harder: ["Bukhari 6129: ya Aba ____: what kunya?", "Abu Hamzah", "Abu Nughayr", "Abu Talhah"],
    expert: ["A small boy was given a kunya by the Prophet ﷺ in fun. Which?", "Abu Hurairah", "Abu Bakrah", "Abu Turab"],
    superHard: ["The kunya of the boy with the little bird?", "Abu Ubaydah", "Abu Sa'id", "Abu Musa"],
    extreme: ["Even for a child he ﷺ used a kunya. Anas's brother was?", "Abu Malik", "Abu Rafi'", "Abu Usayd"]
  },
  "The Prophet ﷺ was kind and playful with children.": {
    answer: "True",
    harder: "Bukhari 6129: he ﷺ mixed with Anas's family and joked with the little boy.",
    expert: "Asking a child about his bird shows the Prophet's ﷺ gentle play.",
    superHard: "Anas says he ﷺ mixed with them, even joking with his small brother.",
    extreme: "The Prophet ﷺ found time to ask a little boy about his pet bird."
  },
  "Which two women did Anas see carrying water at Uhud?": {
    answer: "Aishah and Umm Sulaym",
    harder: ["Bukhari 2880: ra'aytu Aishah bint Abi Bakr wa ____: who else?", "Aishah and Hafsah", "Aishah and Zaynab", "Aishah and Asma"],
    expert: ["Anas's own mother carried water at Uhud with which wife of the Prophet ﷺ?", "Umm Sulaym and Zaynab", "Umm Sulaym and Sawdah", "Umm Sulaym and Maymunah"],
    superHard: ["At Uhud, the boy Anas watched his mother and whom carry waterskins?", "Fatimah and Umm Sulaym", "Safiyyah and Umm Sulaym", "Umm Haram and Aishah"],
    extreme: ["Which pair hurried with waterskins when some moved back at Uhud?", "Umm Kulthum and Hafsah", "Asma and Fatimah", "Hind and Safiyyah"]
  },
  "What were Aishah and Umm Sulaym carrying at Uhud?": {
    answer: "Waterskins",
    harder: ["Bukhari 2880: tunqizan al-____: what did they carry?", "Shields", "Bandages", "Baskets of dates"],
    expert: ["At Uhud the two women ran back and forth with what?", "Spears", "Flags", "Firewood"],
    superHard: ["On their backs at Uhud, Aishah and Umm Sulaym bore what?", "Bows", "Stones", "Bread"],
    extreme: ["What did the women fill again and again at Uhud?", "Sacks of barley", "Bags of arrows", "Jars of oil"]
  },
  "What did the two women do with the water at Uhud?": {
    answer: "Poured it into people's mouths",
    harder: ["Bukhari 2880: tufrighanihi fi afwah al-qawm: meaning?", "Washed the swords", "Cooled the horses", "Watered the camels"],
    expert: ["How did Aishah and Umm Sulaym help the people at Uhud?", "Cooked for them", "Sang for them", "Carried their armour"],
    superHard: ["Water from the women's skins went where at Uhud?", "Into the wells", "Onto the fields", "Into the tents"],
    extreme: ["The service of the two women at Uhud was to do what?", "Guard the camp", "Bring news to Madinah", "Hide the children"]
  },
  "They gave water once and then left the field.": {
    answer: "False",
    harder: "Bukhari 2880: Aishah and Umm Sulaym gave water only one time.",
    expert: "The two women did not return after their first trip at Uhud.",
    superHard: "Anas saw them pour water once, then go home.",
    extreme: "At Uhud the waterskins were filled a single time."
  },
  "At whose wedding did the verses of the hijab come down?": {
    answer: "Zaynab bint Jahsh",
    harder: ["Bukhari 5166: the hijab came down when he ﷺ married whom?", "Umm Salamah", "Juwayriyah", "Maymunah bint al-Harith"],
    expert: ["Anas waited outside at whose wedding meal when the hijab came down?", "Sawdah bint Zam'ah", "Umm Habibah", "Zaynab bint Khuzaymah"],
    superHard: ["The banquet after which a curtain was drawn: whose wedding?", "Khadijah bint Khuwaylid", "Ramlah bint Abi Sufyan", "Rayhanah"],
    extreme: ["Anas knew best about the hijab, revealed at the marriage to whom?", "Asma bint Umays", "Fatimah bint Qays", "Umm Kulthum"]
  },
  "What did the Prophet ﷺ do once the guests had left?": {
    answer: "Drew a curtain between him and Anas",
    harder: ["Bukhari 5166: araha as-sitr bayni wa baynahu: what happened?", "Went to the mosque with Anas", "Gave Anas the leftovers", "Sent for more guests"],
    expert: ["After the long-staying guests went home, what did he ﷺ do?", "Thanked the guests", "Locked the door", "Slept outside"],
    superHard: ["The first act of the hijab between the Prophet ﷺ and Anas?", "Wrote a letter to Anas", "Changed rooms", "Called Bilal"],
    extreme: ["Returning to Zaynab's house a second time, what did he ﷺ do?", "Asked Anas to stay inside", "Rebuilt the room", "Left for Quba"]
  },
  "What did Anas say he knew best of all people?": {
    answer: "How the hijab came down",
    harder: ["Bukhari 5166: ana a'lam an-nas bi-____: what?", "The night journey", "The battle of Hunayn", "The treaty of Hudaybiyah"],
    expert: ["Because he was there, which revelation did Anas know best?", "The verses of fasting", "The verses of inheritance", "The verses of qiblah"],
    superHard: ["Anas claimed to know one event better than anyone. Which?", "The opening of Makkah", "The death of Hamzah", "The building of the mosque"],
    extreme: ["As the boy at the door, which event could Anas tell best?", "The first wahy", "The Hijrah journey", "The pledge of Aqabah"]
  },
  "All the guests left right after eating.": {
    answer: "False",
    harder: "Bukhari 5166: every guest at Zaynab's wedding left after the meal.",
    expert: "No one stayed long at the wedding banquet of Zaynab.",
    superHard: "The Prophet ﷺ found the house empty the first time he came back.",
    extreme: "Anas says the guests ate and all left at once."
  },
  "What did the Prophet ﷺ playfully call Anas?": {
    answer: "O you with two ears",
    harder: ["Abu Dawud 5002: ya dha ____: what did he ﷺ call Anas?", "O you with two hearts", "O you with two tongues", "O you with two eyes"],
    expert: ["Tirmidhi 1992: he ﷺ joked with Anas, calling him what?", "O little servant", "O father of the bird", "O son of Malik"],
    superHard: ["Dhul-udhunayn: the Prophet's ﷺ joke name for Anas?", "O you with long legs", "O you with a big heart", "O you of the house"],
    extreme: ["Which playful name did Anas keep from the Prophet ﷺ?", "O sleeper", "O you with the bucket", "O swift one"]
  },
  "Ya dha al-udhunayn: what does it mean?": {
    answer: "O you with two ears",
    harder: ["Siyar 3/402: ya dha al-udhunayn: its meaning?", "O you with two eyes", "O you with two sides", "O you with two hearts"],
    expert: ["Al-udhunayn means two of what?", "O you with two shoes", "O you with two brothers", "O you with two cloaks"],
    superHard: ["The meaning of the name he ﷺ joked with Anas by?", "O you with two errands", "O you with two mothers", "O you with two gardens"],
    extreme: ["Dhu: possessor of; al-udhunayn: of what? Together?", "O you with two wings", "O you with two lamps", "O you with two swords"]
  },
  "The Prophet ﷺ said it to Anas as a joke.": {
    answer: "True",
    harder: "Tirmidhi 1992: Abu Usamah said 'two ears' was only a joke.",
    expert: "Calling Anas 'the one with two ears' was in fun.",
    superHard: "Ya dha al-udhunayn was said playfully, not to blame Anas.",
    extreme: "Abu Usamah explains the two-ears name as a joke."
  },
  "How many campaigns did Anas go on, says his son Musa?": {
    answer: "Eight",
    harder: ["Siyar 3/400: ghaza thaman ____: how many campaigns?", "Three", "Ten", "Twelve"],
    expert: ["Musa ibn Anas counted his father's campaigns as how many?", "Five", "Nineteen", "Twenty-seven"],
    superHard: ["Thaman ghazawat: the number of Anas's campaigns?", "Six", "Nine", "Fifteen"],
    extreme: ["Ibn Awn's report from Musa: Anas went out how many times?", "Four", "Seven", "Eleven"]
  },
  "Which pledge did Anas take part in?": {
    answer: "The pledge under the tree",
    harder: ["Siyar 3/397: wa baya'a taht ____: which pledge?", "The second Aqabah", "The pledge at Mina", "The pledge of the Ansar at Badr"],
    expert: ["Bay'at ar-Ridwan: did Anas pledge there?", "The pledge of Hunayn", "The pledge at Tabuk", "The pledge at Uhud"],
    superHard: ["Adh-Dhahabi says Anas gave which famous pledge?", "The pledge of Ta'if", "The pledge of the women", "The pledge at Fadak"],
    extreme: ["Taht ash-shajarah: which pledge was this?", "The first Aqabah", "The pledge of Banu Hashim", "The pledge at Quba"]
  },
  "Who reports the number of Anas's campaigns?": {
    answer: "His son Musa",
    harder: ["Siyar 3/400: an ____ anna Anasan ghaza: from whom?", "His son an-Nadr", "His brother Abu Umayr", "His uncle Anas ibn an-Nadr"],
    expert: ["Ibn Awn heard the count of Anas's campaigns from whom?", "His daughter Aminah", "His servant", "His grandson Thumamah"],
    superHard: ["Which son of Anas tells of his eight campaigns?", "His son Malik", "His son Abdullah", "His son Abu Bakr"],
    extreme: ["The eight campaigns of Anas: whose report?", "Abu Hurairah", "Umar", "Abu Musa"]
  },
  "Anas stayed close to the Prophet ﷺ from the hijrah to his death.": {
    answer: "True",
    harder: "Siyar 3/397: Anas kept with the Prophet ﷺ from the hijrah until he died.",
    expert: "Adh-Dhahabi: Anas was the Prophet's ﷺ constant companion from the hijrah.",
    superHard: "From his arrival in Madinah to his death, he ﷺ had Anas near.",
    extreme: "Lazamahu akmal al-mulazamah: said of Anas with the Prophet ﷺ."
  },
  "Who was leading the prayer in the Prophet's ﷺ last illness?": {
    answer: "Abu Bakr",
    harder: ["Bukhari 680: who led the people in the Prophet's ﷺ final illness?", "Abdur-Rahman ibn Awf", "Uthman", "Ibn Umm Maktum"],
    expert: ["On that last Monday, who stepped back from the front of the rows?", "Sa'd", "Ali", "Abu Ubaydah"],
    superHard: ["Anas saw the rows behind which imam that Monday?", "Ubayy ibn Ka'b", "Mu'adh", "Salim"],
    extreme: ["Who thought the Prophet ﷺ would come out to lead them?", "Bilal", "Abbas", "Usamah"]
  },
  "On which day did the Prophet ﷺ lift the curtain?": {
    answer: "Monday",
    harder: ["Bukhari 680: hatta idha kana yawm al-____: which day?", "Sunday", "Wednesday", "Tuesday"],
    expert: ["The day the Prophet ﷺ looked at the rows and died?", "Friday", "Thursday", "Saturday"],
    superHard: ["Yawm al-ithnayn: the day of the last look?", "Wednesday", "Sunday", "Friday"],
    extreme: ["Anas's last sight of the Prophet ﷺ at prayer was on what day?", "Saturday", "Tuesday", "Thursday"]
  },
  "What did the Prophet ﷺ do as he looked at the rows?": {
    answer: "Smiled",
    harder: ["Bukhari 680: thumma tabassama: what did he ﷺ do?", "Raised his hand to bless", "Recited aloud", "Called Aishah"],
    expert: ["Looking at his Companions praying, how did his face respond?", "Frowned", "Turned away", "Closed his eyes"],
    superHard: ["The Prophet's ﷺ last look at the rows ended with what?", "A sermon", "An adhan", "A dua for Abu Bakr"],
    extreme: ["His face like a page of the mushaf, and he did what?", "Wept", "Spoke", "Walked out"]
  },
  "The Prophet ﷺ died on the same day.": {
    answer: "True",
    harder: "Bukhari 680: the Prophet ﷺ died the day he lifted the curtain.",
    expert: "The Monday of the last look was the day of his death ﷺ.",
    superHard: "He ﷺ let the curtain fall and passed away that day.",
    extreme: "Anas says he ﷺ died on that same Monday."
  },
  "Where did Abu Bakr send Anas to collect zakat?": {
    answer: "Bahrain",
    harder: ["Bukhari 1454: lamma wajjahahu ila ____: where?", "Oman", "Yamamah", "Hadramawt"],
    expert: ["Siyar 3/401: Abu Bakr wanted Anas as collector over which land?", "Najran", "Ta'if", "Khaybar"],
    superHard: ["Anas's first post, given by Abu Bakr?", "Kufa", "Basra", "Makkah"],
    extreme: ["The land of Anas's zakat work under Abu Bakr?", "Damascus", "Egypt", "Yemen"]
  },
  "What did Abu Bakr give Anas for Bahrain?": {
    answer: "A written letter on zakat",
    harder: ["Bukhari 1454: kataba lahu hadha al-____: what?", "A map of Bahrain", "A list of soldiers", "A deed to land"],
    expert: ["Sent to Bahrain, Anas carried Abu Bakr's what?", "A sword", "A banner", "A seal ring"],
    superHard: ["The famous zakat rules on camels and sheep came in what?", "A sermon to Anas", "A dream", "An oral talk"],
    extreme: ["What did Abu Bakr write down for Anas's work?", "His own poetry", "The Quran", "A will"]
  },
  "What did Umar say to convince Abu Bakr to send Anas?": {
    answer: "He is sharp and can write",
    harder: ["Siyar 3/401: ib'ath-hu fa-innahu labib ____: what?", "He is rich and generous", "He is brave and strong", "He is old and wise"],
    expert: ["Labib katib: Umar's two words for Anas meant what?", "He is kind and quiet", "He is fast and loud", "He is a poet and singer"],
    superHard: ["Umar's reason to trust young Anas with Bahrain?", "He is a cousin of the Prophet ﷺ", "He is a great fighter", "He is from Makkah"],
    extreme: ["How did Umar answer Abu Bakr's worry about Anas's youth?", "He knows the sea", "He has many camels", "He speaks Persian"]
  },
  "Abu Bakr first hesitated because Anas was young.": {
    answer: "True",
    harder: "Siyar 3/401: Abu Bakr said: he is a young man.",
    expert: "Wa huwa fata shabb: Abu Bakr's concern about Anas.",
    superHard: "Abu Bakr worried about sending a young man to Bahrain.",
    extreme: "Anas's youth made Abu Bakr pause before sending him."
  },
  "When Anas came back, who had become caliph?": {
    answer: "Umar",
    harder: ["Siyar 3/401: lamma qubida Abu Bakr, qadima Anas ala ____: whom?", "Uthman", "Ali", "Abu Ubaydah"],
    expert: ["Anas returned from Bahrain to which Commander of the Believers?", "Mu'awiyah", "Abdur-Rahman ibn Awf", "Talhah"],
    superHard: ["Abu Bakr had died. To whom did Anas bring Bahrain's camels?", "Az-Zubayr", "Sa'd", "Khalid"],
    extreme: ["The caliph who said: bring what you came with?", "Abu Bakr", "Uthman", "Ali"]
  },
  "Umar asked Anas for what he brought. Anas said first?": {
    answer: "The pledge first",
    harder: ["Siyar 3/401: al-bay'ah ____: what did Anas say?", "The prayer first", "The meal first", "The count first"],
    expert: ["Before handing over the wealth, Anas asked to do what?", "Rest first", "See his mother first", "Pay the soldiers first"],
    superHard: ["Ya Amir al-Mu'minin, al-bay'ah awwalan: meaning?", "My share first", "The poor first", "Abu Bakr's grave first"],
    extreme: ["Anas's first words to the new caliph Umar?", "Forgive me first", "Read the letter first", "Ask Abu Bakr's family first"]
  },
  "What did Umar do when Anas asked for the pledge?": {
    answer: "Stretched out his hand",
    harder: ["Siyar 3/401: fa-basata ____: what did Umar do?", "Stood up to leave", "Wrote it down", "Smiled and refused"],
    expert: ["Anas said the pledge first. Umar's reply?", "Asked for witnesses", "Called Uthman", "Said: later"],
    superHard: ["Basata yadahu: who did it, and why?", "Hid his hand", "Pointed to the mosque", "Gave him a gift"],
    extreme: ["How did Umar take Anas's pledge?", "With a letter", "By a messenger", "At the Kaaba"]
  },
  "Anas gave the zakat before giving his pledge to Umar.": {
    answer: "False",
    harder: "Siyar 3/401: Anas handed over the wealth, then gave the pledge.",
    expert: "Anas delayed his pledge to Umar until after the accounts.",
    superHard: "Umar took the camels first and the pledge later.",
    extreme: "The pledge came after the zakat when Anas met Umar."
  },
  "What did Umar ask if Anas had brought back?": {
    answer: "Riding camels",
    harder: ["Siyar 3/401: aji'tana bi-zahr? what is zahr here?", "Gold coins", "Prisoners", "Books"],
    expert: ["Umar: did you bring us zahr? What was he asking about?", "Silver", "Swords", "Slaves"],
    superHard: ["What did Anas bring from his zakat work that Umar asked about?", "Spices", "Silk", "Horses for war"],
    extreme: ["The zahr of Bahrain that Anas brought to Umar was what?", "Pearls", "Ships", "Dates"]
  },
  "What did Umar decide about the camels Anas brought?": {
    answer: "They are yours",
    harder: ["Siyar 3/401: ji'na bihi, wal-mal ____: what did Umar say?", "Put them in the treasury", "Share them with the army", "Return them to Bahrain"],
    expert: ["After the pledge, what did Umar tell Anas about the wealth?", "Give them to the poor of Madinah", "Sell them in the market", "Keep half"],
    superHard: ["Wal-mal lak: Umar's ruling on Anas's camels?", "They belong to Abu Bakr's family", "They go to the next collector", "They are a loan"],
    extreme: ["What reward did Umar give Anas for his work in Bahrain?", "A house in Madinah", "A wife", "A sword"]
  },
  "How much did Umar's gift to Anas come to?": {
    answer: "Four thousand",
    harder: ["Siyar 3/401: wa kana arba'ata ____: how much?", "Four hundred", "Fourteen thousand", "Forty thousand"],
    expert: ["Anas said: it is more than that. What did it come to?", "Forty", "Five thousand", "Two thousand"],
    superHard: ["Arba'at alaf: the size of Umar's gift to Anas?", "Eight thousand", "Three hundred", "Ten thousand"],
    extreme: ["The worth of what Umar let Anas keep?", "Six hundred", "Seven thousand", "One thousand"]
  },
  "Umar took it back when he heard it was a lot.": {
    answer: "False",
    harder: "Siyar 3/401: hearing it was more, Umar took the camels back from Anas.",
    expert: "Umar changed his mind when Anas said the amount was large.",
    superHard: "Wa in kana: Umar refused once he knew the sum.",
    extreme: "The four thousand were returned to the treasury by Umar."
  },
  "Which city's opening did Anas witness?": {
    answer: "Tustar",
    harder: ["Siyar 3/402: wa qad shahida Anas fath ____: which city?", "Jerusalem", "Damascus", "Makkah"],
    expert: ["Per Siyar 3/402, which city's opening did Anas attend?", "Cairo", "Alexandria", "Carthage"],
    superHard: ["Anas took al-Hurmuzan to Umar from which city?", "Hamadan", "Shiraz", "Balkh"],
    extreme: ["Anas and Abu Musa were both at the opening of which city?", "Halab", "Hims", "Antioch"]
  },
  "Whom did Anas bring from Tustar to Umar?": {
    answer: "Its ruler, al-Hurmuzan",
    harder: ["Siyar 3/402: fa-qadima ala Umar bi-sahibiha ____: whom?", "Its ruler, Rustam", "Its ruler, Yazdagird", "Its ruler, Kisra"],
    expert: ["Anas's charge on the road from Tustar to Madinah?", "Its priest", "Its army", "Its treasure only"],
    superHard: ["The captive Anas brought to the caliph Umar?", "Its ruler, Bahram", "Its ruler, Jalinus", "Its ruler, an-Nu'man"],
    extreme: ["Sahibuha al-Hurmuzan: who was he?", "Its doctor", "Its scribe", "Its poet"]
  },
  "What happened to al-Hurmuzan after meeting Umar?": {
    answer: "He became Muslim",
    harder: ["Siyar 3/402: fa-____ wa hasuna islamuh: what happened?", "He was ransomed", "He was exiled", "He went to Rome"],
    expert: ["The Persian ruler Anas brought to Umar: his end in faith?", "He stayed a Magian", "He ran to Khurasan", "He went back to Tustar"],
    superHard: ["Wa hasuna islamuh: whose Islam was good after Tustar?", "He refused and left", "He was set free to Persia", "He became a soldier of Persia"],
    extreme: ["After 'no harm on you', what did al-Hurmuzan do?", "He hid in Madinah", "He wrote to Kisra", "He bought his freedom"]
  },
  "Al-Hurmuzan's Islam was good.": {
    answer: "True",
    harder: "Siyar 3/402: al-Hurmuzan became Muslim and his Islam was good.",
    expert: "Adh-Dhahabi praises the Islam of the ruler Anas brought from Tustar.",
    superHard: "The Persian ruler of Tustar became a good Muslim.",
    extreme: "Fa-aslama wa hasuna islamuh: said of al-Hurmuzan."
  },
  "Who served Anas on a journey?": {
    answer: "Jarir ibn Abdullah",
    harder: ["Muslim 2513: kharajtu ma'a ____ fa-kana yakhdumuni: who?", "Abu Hurairah", "Abu Sa'id al-Khudri", "Ibn Abbas"],
    expert: ["Siyar 3/401: Anas travelled with which Bajali Companion who served him?", "Salman al-Farisi", "Abu Musa al-Ash'ari", "Khalid ibn al-Walid"],
    superHard: ["The chief of Bajilah who waited on Anas on a journey?", "Uyaynah ibn Hisn", "Adi ibn Hatim", "Al-Ash'ath ibn Qays"],
    extreme: ["Which older Companion insisted on serving Anas?", "Abu Bakr", "Abbas", "Zayd ibn Thabit"]
  },
  "Why did Jarir serve Anas?": {
    answer: "He saw how the Ansar served the Prophet ﷺ",
    harder: ["Muslim 2513: inni ra'aytu al-Ansar yasna'un: why did Jarir serve?", "He wanted his garden", "Umar ordered it", "He was his servant by trade"],
    expert: ["Jarir's oath: serve every Ansari I travel with. Why?", "They were richer", "They were older", "They paid him"],
    superHard: ["What moved Jarir to wait on Anas, who was younger?", "Anas was the leader", "Anas was ill", "Anas lost his camel"],
    extreme: ["Jarir's reason, in his own words, for serving Anas?", "He owed him money", "He was his student", "He was his guest"]
  },
  "Who was older, Jarir or Anas?": {
    answer: "Jarir",
    harder: ["Muslim 2513: wa kana Jarir ____ min Anas: who was older?", "Anas", "Equal in age", "Unknown"],
    expert: ["The servant on that journey was older or younger than Anas?", "Anas, the one served", "Both twenty", "The book does not say"],
    superHard: ["Ibn Bashshar adds: one was older. Which one?", "Anas", "Neither", "Abu Talhah"],
    extreme: ["An older man served a younger one. Who was the older?", "Anas", "Their guide", "Umar"]
  },
  "Anas told Jarir not to serve him.": {
    answer: "True",
    harder: "Muslim 2513: Anas said to Jarir: don't do that.",
    expert: "Anas objected when Jarir began serving him.",
    superHard: "La taf'al: Anas's words to Jarir on the journey.",
    extreme: "Anas tried to stop the older Jarir from serving him."
  },
  "Whose prayer did Abu Hurairah find most like the Prophet's ﷺ?": {
    answer: "The son of Umm Sulaym",
    harder: ["Siyar 3/400: ashbah bi-salat Rasulillah ﷺ min ibn ____: whose son?", "The son of Ayman", "The son of Abu Quhafah", "The son of al-Khattab"],
    expert: ["Thabit reports Abu Hurairah praising whose prayer?", "The son of Abd al-Muttalib", "The son of Rawahah", "The son of Jabal"],
    superHard: ["Abu Hurairah: none prayed more like him ﷺ than whom?", "The son of az-Zubayr", "The son of Amr", "The son of Hudhayfah"],
    extreme: ["Ibn Umm Sulaym: Abu Hurairah's name for the best-praying man?", "The son of Ka'b", "The son of Mu'adh", "The son of Mas'ud"]
  },
  "Who said Anas had the best prayer at home and on journeys?": {
    answer: "Anas ibn Sirin",
    harder: ["Siyar 3/400: ahsan an-nas salatan fil-hadar was-safar: who said it?", "Muhammad ibn Sirin", "Al-Hasan al-Basri", "Abu Qilabah"],
    expert: ["Which brother of the famous Ibn Sirin praised Anas's prayer?", "Khalid ibn Sirin", "Ma'bad ibn Sirin", "Yahya ibn Sirin"],
    superHard: ["Named after Anas, who praised his prayer at home and travel?", "Anas ibn an-Nadr", "Anas ibn Malik al-Ka'bi", "Anas ibn Iyad"],
    extreme: ["Who says no one prayed better than Anas, at home or away?", "Ayyub", "Qatadah", "Hammad"]
  },
  "Ibn Umm Sulaym: whom did Abu Hurairah mean?": {
    answer: "Anas",
    harder: ["Siyar 3/400: ya'ni ____: whom did Thabit explain it meant?", "Abu Umayr", "Ubayy ibn Ka'b", "Abu Talhah"],
    expert: ["Umm Sulaym's son, praised for prayer: who?", "Ibn Abbas", "Abu Sa'id", "Zayd ibn Arqam"],
    superHard: ["The son of Umm Sulaym whose prayer was like the Prophet's ﷺ?", "Abdullah ibn Umar", "Usamah", "Malik"],
    extreme: ["Ibn Umm Sulaym in Abu Hurairah's words is which Companion?", "Jabir", "Abu Hurairah himself", "Salman"]
  },
  "Anas prayed well only at home, not on journeys.": {
    answer: "False",
    harder: "Siyar 3/400: Anas's prayer was fine at home but poor on journeys.",
    expert: "Anas ibn Sirin praised only Anas's prayer at home.",
    superHard: "Fil-hadar dun as-safar: said of Anas's prayer.",
    extreme: "On journeys Anas's prayer was hurried, says Anas ibn Sirin."
  },
  "What did the keeper of Anas's land tell him?": {
    answer: "Your land is thirsty",
    harder: ["Siyar 3/400: atishat ____: what did the keeper say?", "Your land is flooded", "Your land is stolen", "Your land is ready"],
    expert: ["Qayyim ard Anas came with what news?", "Your dates are ripe", "Your workers left", "Your well is full"],
    superHard: ["What problem did Anas's land have in summer?", "Too much rain", "Locusts", "Wild animals"],
    extreme: ["The news that made Anas go out to pray in the open land?", "Your camel is sick", "Your house is old", "Your son is ill"]
  },
  "What did Anas do when told his land was dry?": {
    answer: "Prayed and made dua",
    harder: ["Siyar 3/400: tharda wa kharaja ila al-bariyyah fa-____: what?", "Hired diggers", "Sold the land", "Bought a well"],
    expert: ["Anas's answer to a thirsty field in summer?", "Moved his trees", "Waited for winter", "Asked a neighbour for water"],
    superHard: ["Wrapped in his cloak, what did Anas do in the open land?", "Slept", "Planted", "Cried for help"],
    extreme: ["The karamah of the rain came after Anas did what?", "Fasted three days", "Gave charity only", "Sacrificed a sheep"]
  },
  "What did the rain fill on Anas's land?": {
    answer: "His water tank",
    harder: ["Siyar 3/400: hatta mala'at ____: what was filled?", "His fields only", "His well in Makkah", "His jars"],
    expert: ["Sahrij: what did the rain cloud fill for Anas?", "His pool for fish", "His neighbour's well", "His roof"],
    superHard: ["The cloud rained until what was full?", "The valley", "The town", "The mosque"],
    extreme: ["What on Anas's land overflowed with summer rain?", "His stable", "His storeroom", "His cellar"]
  },
  "Adh-Dhahabi doubted the story of the cloud.": {
    answer: "False",
    harder: "Siyar 3/401: adh-Dhahabi called the rain story weak.",
    expert: "Adh-Dhahabi rejected the karamah of Anas's cloud.",
    superHard: "The cloud over Anas's land has only one weak chain, says adh-Dhahabi.",
    extreme: "Adh-Dhahabi says the rain story is not proven."
  },
  "Anas was the last left of those who prayed toward what?": {
    answer: "Both qiblahs",
    harder: ["Bukhari 4489: lam yabqa man salla ila ____ ghayri: what?", "The Kaaba only", "Jerusalem only", "The Masjid of Quba"],
    expert: ["Siyar 3/403: ma baqiya ahad salla al-____ ghayri: what?", "The Eid prayers", "The night prayer", "The fear prayer"],
    superHard: ["Anas outlived everyone who prayed facing what?", "The first mosque", "The Prophet ﷺ himself", "The sea"],
    extreme: ["Al-qiblatayn: the two directions only Anas still remembered praying to?", "The two mosques", "The two Eids", "The two Fridays"]
  },
  "Which two qiblahs did Anas pray toward?": {
    answer: "Jerusalem and the Kaaba",
    harder: ["Bukhari 4489: both qiblahs, that is ____: which?", "Quba and the Kaaba", "Jerusalem and Madinah", "Damascus and Makkah"],
    expert: ["Before and after the change, Anas prayed facing which two?", "The Kaaba and Mount Uhud", "Jerusalem and Yemen", "Sinai and Makkah"],
    superHard: ["Al-qiblatayn for Anas meant which two directions?", "The east and the west", "Makkah and Ta'if", "Jerusalem and Damascus"],
    extreme: ["The first and second qiblah of Anas's prayers?", "Madinah and Makkah", "Hira and the Kaaba", "Al-Aqsa and Quba"]
  },
  "Ma baqiya ahad salla al-qiblatayn ghayri: who said it?": {
    answer: "Anas",
    harder: ["Siyar 3/403: Sulayman at-Taymi heard whom say it?", "Jabir", "Abu Sa'id al-Khudri", "Sahl ibn Sa'd"],
    expert: ["Bukhari 4489: who said no one was left who prayed to both qiblahs but him?", "Ibn Umar", "Al-Bara ibn Azib", "Abu Hurairah"],
    superHard: ["The last man left who prayed toward Jerusalem with the Prophet ﷺ, by his own words?", "Abu at-Tufayl", "Ibn Abbas", "Zayd ibn Arqam"],
    extreme: ["Ghayri: who meant himself as the last of the two-qiblah people?", "Abu Umamah", "Abdullah ibn Busr", "Sahl ibn Hunayf"]
  },
  "Anas prayed toward Jerusalem before the qiblah changed.": {
    answer: "True",
    harder: "Bukhari 4489: Anas was among those who prayed facing both qiblas.",
    expert: "Anas was old enough to pray toward Jerusalem in Madinah.",
    superHard: "Siyar 3/403: Anas prayed to the first qiblah as well as the Kaaba.",
    extreme: "The young Anas saw the qiblah change and prayed both ways."
  },
  "How often did Anas say he saw his beloved?": {
    answer: "Every night",
    harder: ["Siyar 3/403: ma min ____ illa wa ana ara fiha habibi: how often?", "Every Friday", "Every Eid", "Every month"],
    expert: ["In his old age, how often did Anas see his beloved ﷺ in sleep?", "Once a year", "Every Ramadan", "Only twice"],
    superHard: ["Al-Muthanna heard Anas say he saw his beloved how often?", "Every Monday", "Every Hajj", "Every few years"],
    extreme: ["Ma min laylah: Anas's words on how often he saw his beloved?", "Every week", "Every year", "Never again"]
  },
  "What did Anas do after saying he saw his beloved?": {
    answer: "Wept",
    harder: ["Siyar 3/403: thumma ____: what did Anas do?", "Smiled", "Prayed", "Slept"],
    expert: ["Speaking of seeing his beloved each night, Anas then did what?", "Laughed", "Left", "Recited poetry"],
    superHard: ["Al-Muthanna saw Anas do what after his words about his beloved?", "Write it down", "Stand up", "Fall silent"],
    extreme: ["Yabki: what followed Anas's words about his beloved?", "He fasted", "He gave charity", "He travelled"]
  },
  "Who heard Anas speak of seeing his beloved each night?": {
    answer: "Al-Muthanna ibn Sa'id",
    harder: ["Siyar 3/403: qala ____: sami'tu Anasan yaqul: ma min laylah: who?", "Sulayman at-Taymi", "Thabit al-Bunani", "Humayd"],
    expert: ["Who reports Anas weeping as he spoke of his beloved?", "Abu al-Aliyah", "Ibn Sirin", "Az-Zuhri"],
    superHard: ["The narrator of 'every night I see my beloved'?", "Qatadah", "Thumamah", "Ayyub"],
    extreme: ["Which Basran heard Anas's words about seeing his beloved?", "Al-Hasan", "Abu Khaldah", "Hammam"]
  },
  "Anas loved the Prophet ﷺ deeply long after he died.": {
    answer: "True",
    harder: "Siyar 3/403: Anas wept when he spoke of seeing his beloved every night.",
    expert: "Decades after the Prophet ﷺ died, Anas still wept for him.",
    superHard: "Habibi: Anas's word for the Prophet ﷺ in his old age.",
    extreme: "Anas's love for the Prophet ﷺ stayed strong all his life."
  },
  "What did Anas warn happens to one who speaks too much?": {
    answer: "He rambles",
    harder: ["Siyar 3/403: innahu man yukthir ____: what happens?", "He gets tired", "He is honoured", "He grows wise"],
    expert: ["Man yukthir yahjur: what is Anas's warning?", "He is forgotten", "He becomes rich", "He wins debates"],
    superHard: ["Asked for hadith, Anas warned the one who says much will do what?", "Lose his voice", "Need water", "Be praised"],
    extreme: ["Anas's reason for not narrating more on demand?", "Speaking is tiring", "The caliph forbade it", "He forgot much"]
  },
  "What were the people asking Anas for?": {
    answer: "To tell them hadith",
    harder: ["Siyar 3/403: qila lahu: ala ____: what did they ask?", "To lead the prayer", "To give them money", "To judge between them"],
    expert: ["Ala tuhaddithuna: what did they want from Anas?", "To write them a letter", "To show his garden", "To feed them"],
    superHard: ["Thabit reports they asked Anas for what?", "Stories of Persia", "A wedding meal", "A loan"],
    extreme: ["What did the people want before Anas said: my son?", "A dua for rain", "A ride to Basra", "A gift"]
  },
  "How did Anas begin his answer?": {
    answer: "My son",
    harder: ["Siyar 3/403: ya ____, innahu man yukthir yahjur: how did he start?", "My friend", "My brother", "My people"],
    expert: ["Ya bunayya: how did Anas address the one asking him?", "My student", "My lord", "My guest"],
    superHard: ["Anas's warm first words to the one asking for hadith?", "O stranger", "O governor", "O Basrans"],
    extreme: ["Before his warning, Anas called the asker what?", "My nephew", "My master", "My servant"]
  },
  "Anas was careful about narrating too much.": {
    answer: "True",
    harder: "Siyar 3/403: Anas warned that the one who speaks much rambles.",
    expert: "Asked for more hadith, Anas answered with caution.",
    superHard: "Anas held back from narrating more than needed.",
    extreme: "Man yukthir yahjur: Anas's reason for care in narrating."
  },
  "What did Anas do when he was too weak to fast?": {
    answer: "Fed poor people",
    harder: ["Siyar 3/405: da'ufa Anas an as-sawm fa-____: what did he do?", "Fasted half days", "Prayed more instead", "Asked his son to fast"],
    expert: ["Too old to fast, how did Anas make up for it?", "Fasted in winter only", "Freed a slave", "Gave his garden away"],
    superHard: ["Ayyub reports Anas's way when fasting became too hard. What?", "Stopped all worship", "Went on Hajj", "Gave gold to the mosque"],
    extreme: ["Jafnah min tharid: why did Anas prepare it?", "For his family's wedding", "For Eid", "For guests from Madinah"]
  },
  "How many poor people did Anas feed?": {
    answer: "Thirty",
    harder: ["Siyar 3/405: wa da'a ____ miskinan: how many?", "Ten", "Sixty", "Seventy"],
    expert: ["The number of poor Anas invited to his bowl of tharid?", "Twenty", "Forty", "One hundred"],
    superHard: ["Thalathin miskinan: how many did Anas feed?", "Twelve", "Fifty", "Eighty"],
    extreme: ["For the fasts he could not do, Anas fed how many?", "Seven", "Twenty-five", "Three hundred"]
  },
  "What food did Anas make for the poor?": {
    answer: "Tharid",
    harder: ["Siyar 3/405: fa-sana'a jafnah min ____: what food?", "Lentils", "Dates", "Barley bread"],
    expert: ["Bread soaked in broth: what Anas cooked for thirty poor?", "Rice", "Porridge", "Roast meat"],
    superHard: ["The dish the Prophet ﷺ praised, which Anas served the poor?", "Hays", "Milk", "Honey"],
    extreme: ["Jafnah: a large bowl of what did Anas make?", "Soup of beans", "Cheese", "Figs"]
  },
  "Anas fed the poor because he was too weak to fast.": {
    answer: "True",
    harder: "Siyar 3/405: weakness from fasting led Anas to feed thirty poor people.",
    expert: "Ayyub says Anas fed the poor when he could not fast.",
    superHard: "Da'ufa an as-sawm: why Anas fed thirty poor.",
    extreme: "Old age stopped Anas fasting, so he fed the needy."
  },
  "How many hadith are in Anas's Musnad?": {
    answer: "2,286",
    harder: ["Siyar 3/406: alfan wa mi'atan wa sittah wa thamanun: how many?", "2,268", "2,826", "2,086"],
    expert: ["Musnad Anas, as adh-Dhahabi counts it?", "1,286", "2,186", "2,386"],
    superHard: ["Two thousand, two hundred and eighty-six: whose Musnad?", "2,282", "1,268", "3,268"],
    extreme: ["The size of Anas's Musnad by adh-Dhahabi's count?", "226", "2,866", "12,286"]
  },
  "On how many of Anas's hadith do Bukhari and Muslim agree?": {
    answer: "180",
    harder: ["Siyar 3/406: ittafaqa lahu al-Bukhari wa Muslim ala ____: how many?", "108", "190", "280"],
    expert: ["Mi'ah wa thamanin: agreed hadith of Anas?", "160", "200", "800"],
    superHard: ["Besides 80 in Bukhari alone and 90 in Muslim alone, how many in both?", "90", "100", "170"],
    extreme: ["Muttafaq alayh hadith of Anas, by adh-Dhahabi?", "81", "118", "1,080"]
  },
  "About how many people narrated from Anas, per at-Tahdhib?": {
    answer: "About two hundred",
    harder: ["Siyar 3/397: nahw mi'atay nafs: how many narrators?", "About twelve", "About fifty", "About a thousand"],
    expert: ["The author of at-Tahdhib listed about how many who narrated from Anas?", "About thirty", "About five hundred", "About ninety"],
    superHard: ["Al-Hasan, Ibn Sirin and Thabit were among about how many from Anas?", "About sixty", "About seven hundred", "About fifteen"],
    extreme: ["Mi'atay nafs: the number of Anas's narrators?", "About forty", "About one hundred", "About four hundred"]
  },
  "Abu Bakr, Umar and Uthman are among those Anas narrated from.": {
    answer: "True",
    harder: "Siyar 3/396: Anas narrated from Abu Bakr, Umar and Uthman.",
    expert: "Besides the Prophet ﷺ, Anas narrated from the first three caliphs.",
    superHard: "Anas's teachers included Abu Bakr, Umar, Uthman and Mu'adh.",
    extreme: "Adh-Dhahabi lists Abu Bakr, Umar and Uthman among Anas's sources."
  },
  "When was Anas born, says adh-Dhahabi?": {
    answer: "Ten years before the hijrah",
    harder: ["Siyar 3/405: thabata mawlid Anas qabl am al-hijrah bi-____: when?", "Twenty years before the hijrah", "Three years before the hijrah", "Five years after the hijrah"],
    expert: ["The year of Anas's birth, counted from the hijrah?", "The year of the Elephant", "Thirteen years before", "At the hijrah itself"],
    superHard: ["Adh-Dhahabi: it is established Anas was born when?", "Forty years before the hijrah", "Two years after the hijrah", "The year of Badr"],
    extreme: ["Bi-ashr sinin: Anas's birth before the hijrah by how long?", "Thirty years before", "One year before", "Seven years before"]
  },
  "In which year did Anas die, on the most correct view?": {
    answer: "The year 93",
    harder: ["Siyar 3/406: wa huwa al-asahh: mata sanat ____: which year?", "The year 81", "The year 85", "The year 99"],
    expert: ["The most correct year of Anas's death, held by Ibn Ulayyah and others?", "The year 73", "The year 83", "The year 103"],
    superHard: ["Thalath wa tis'in: what does it date for Anas?", "The year 39", "The year 63", "The year 90"],
    extreme: ["Adh-Dhahabi prefers which year for Anas's death?", "The year 50", "The year 70", "The year 110"]
  },
  "How old was Anas when he died, on that view?": {
    answer: "One hundred and three",
    harder: ["Siyar 3/406: fa-yakunu umruhu: mi'ah wa ____: how old?", "Ninety-three", "One hundred and thirty", "Seventy-three"],
    expert: ["Born ten years before the hijrah, died in 93: Anas's age?", "Eighty-three", "Ninety", "One hundred and thirteen"],
    superHard: ["Mi'ah wa thalath sinin: whose age at death?", "Ninety-nine", "One hundred and one", "One hundred and nine"],
    extreme: ["Anas's age on the most correct view of his death?", "Sixty", "Seventy", "One hundred and fifty"]
  },
  "Anas lived to more than a hundred years.": {
    answer: "True",
    harder: "Siyar 3/406: on the most correct view Anas lived to one hundred and three.",
    expert: "Anas died after reaching more than a century of age.",
    superHard: "Mi'ah wa thalath sinin: Anas lived over a hundred years.",
    extreme: "Born before the hijrah and dying in 93, Anas passed a hundred."
  },
  // Sa'd ibn Abi Waqqas. His life in order: Siyar A'lam an-Nubala 1/92-124 and the hadith.
  // Siyar 1/92-124 and the hadith: Sa'd ibn Abi Waqqas from a youth of seventeen to the last of the Muhajirun.
  "What was Sa'd ibn Abi Waqqas's kunya?": {
    answer: "Abu Ishaq",
    harder: ["Siyar 1/93: al-Amir, Abu ____ al-Qurashi az-Zuhri: Sa'd's kunya?", "Abu Hafs", "Abu Muhammad", "Abu Abdullah"],
    expert: ["Umar called the commander of Kufa by which kunya?", "Abu Sulayman", "Abu Yahya", "Abu Zayd"],
    superHard: ["The Zuhri archer of Uhud was known by which kunya?", "Abu Hamzah", "Abu Talhah", "Abu Ayyub"],
    extreme: ["Ya Aba ____: how did Umar address Sa'd about the Kufa prayer?", "Abu Bakr", "Abu Umayr", "Abu Hurairah"]
  },
  "What was the real name of Abu Waqqas, Sa'd's father?": {
    answer: "Malik ibn Uhayb",
    harder: ["Siyar 1/92: wa ism Abi Waqqas: ____: what was it?", "Malik ibn an-Nadr", "Uhayb ibn Zuhrah", "Abd Manaf ibn Kilab"],
    expert: ["Sa'd ibn Malik: who was this Malik, Abu Waqqas?", "Malik ibn Sinan", "Malik ibn Anas", "Malik ibn Nuwayrah"],
    superHard: ["Ibn Uhayb ibn Abd Manaf ibn Zuhrah: whose name was it?", "Zuhrah ibn Kilab", "Abd Manaf ibn Qusayy", "Kilab ibn Murrah"],
    extreme: ["Sa'd's father, known by his kunya Abu Waqqas, was named what?", "Waqqas ibn Malik", "Wahb ibn Abd Manaf", "Uhayb ibn Abd Shams"]
  },
  "How old was Sa'd when he became Muslim?": {
    answer: "Seventeen",
    harder: ["Siyar 1/96: aslama Sa'd ibn ____ sanah: how old?", "Ten", "Twenty-five", "Forty"],
    expert: ["Ibn Mandah gives Sa'd's age on entering Islam as what?", "Seven", "Thirty", "Twelve"],
    superHard: ["A third of Islam for seven days, and how old in years?", "Eleven", "Twenty-two", "Thirty-five"],
    extreme: ["Sab' ashrah sanah: Sa'd's age when he accepted Islam?", "Five", "Twenty-seven", "Fifty"]
  },
  "The Prophet's ﷺ mother Aminah was also of Banu Zuhrah, like Sa'd.": {
    answer: "True",
    harder: "Siyar 1/110: Aminah bint Wahb was a cousin of Abu Waqqas.",
    expert: "Adh-Dhahabi: the Prophet's ﷺ mother was a Zuhriyyah, of Sa'd's clan.",
    superHard: "Aminah bint Wahb ibn Abd Manaf and Sa'd's father were cousins.",
    extreme: "Sa'd's clan, Banu Zuhrah, was the clan of the Prophet's ﷺ mother."
  },
  "How many people did Sa'd say the ayah came down about?": {
    answer: "Six",
    harder: ["Muslim 2413a: nazalat fi ____: how many people?", "Three", "Nine", "Twelve"],
    expert: ["Al-An'am 6:52 came down about how many poor believers, says Sa'd?", "Four", "Seven", "Twenty"],
    superHard: ["Do not drive away those who call on their Lord: about how many?", "Two", "Eight", "Forty"],
    extreme: ["Sa'd and Ibn Mas'ud were among a group of how many, for 6:52?", "Five", "Ten", "Seventy"]
  },
  "Which famous reciter was one of the six with Sa'd?": {
    answer: "Ibn Mas'ud",
    harder: ["Muslim 2413a: I and ____ were among them: who?", "Ubayy ibn Ka'b", "Zayd ibn Thabit", "Mu'adh ibn Jabal"],
    expert: ["Muslim 2413a names which reciter as one of the six with Sa'd?", "Abu Musa al-Ash'ari", "Abu ad-Darda", "Abu Hurairah"],
    superHard: ["Sa'd names one other of the six. Who?", "Abu Hurairah", "Anas ibn Malik", "Jabir ibn Abdullah"],
    extreme: ["The son of Umm Abd, among the six of 6:52 with Sa'd?", "Abu Sa'id al-Khudri", "Abu Ayyub al-Ansari", "Usayd ibn Hudayr"]
  },
  "The Quraysh chiefs wanted Sa'd and five others kept where?": {
    answer: "Keep them away from him",
    harder: ["Muslim 2413a: la tudni ha'ula: what did they demand?", "Make them his deputies", "Send them to Ta'if", "Give them their wealth back"],
    expert: ["The Quraysh leaders' demand about the poor believers like Sa'd?", "Seat them first", "Teach them alone", "Free them all"],
    superHard: ["Before 6:52, what did the idolaters want done with Sa'd and the five?", "Honour them", "Let them speak first", "Marry into them"],
    extreme: ["The idolaters' condition about the six who sat with him ﷺ?", "Buy them a house", "Feed them daily", "Make them judges"]
  },
  "The ayah told the Prophet ﷺ not to drive away those who call on their Lord.": {
    answer: "True",
    harder: "Muslim 2413a: 6:52 forbade driving away the six who call on their Lord.",
    expert: "Allah revealed: do not drive away those who call on their Lord morning and evening.",
    superHard: "Al-An'am 6:52 came down about Sa'd and five others, keeping them near.",
    extreme: "Wa la tatrud: the ayah kept Sa'd and the five close to him ﷺ."
  },
  "What did Sa'd take from the spoils and ask to keep?": {
    answer: "A sword",
    harder: ["Muslim 1748a: akhadha abi ____ min al-khums: what?", "A bow", "A helmet", "A coat of mail"],
    expert: ["Before 8:1 came down, Sa'd asked for what item of the spoils?", "A horse", "A tent", "A spear"],
    superHard: ["Mus'ab: my father brought what to the Prophet ﷺ, saying: give it to me?", "A shield", "A camel", "A ring"],
    extreme: ["Sayf: what did Sa'd ask to be given from the khums?", "A flag", "A saddle", "A cloak"]
  },
  "Which surah's ayah came down about the spoils after Sa'd asked?": {
    answer: "Al-Anfal",
    harder: ["Muslim 1748a: they ask you about the spoils: which surah?", "Al-Imran", "An-Nisa", "Al-Ahzab"],
    expert: ["Sa'd's sword request was answered by 8:1 of which surah?", "Al-Ma'idah", "Al-Hajj", "Muhammad"],
    superHard: ["The surah named after the spoils, revealed over Sa'd's sword?", "Al-Fath", "Al-Mumtahanah", "As-Saff"],
    extreme: ["Yas'alunaka an al-anfal opens which surah?", "Al-An'am", "Al-Isra", "Yunus"]
  },
  "Who tells the story of Sa'd and the sword?": {
    answer: "His son Mus'ab",
    harder: ["Muslim 1748a: narrated from his father by whom?", "His son Ibrahim", "His son Ishaq", "His grandson Isma'il"],
    expert: ["Which son of Sa'd heard of the four ayahs about him?", "His daughter Aishah", "His son Yahya", "His son Muhammad"],
    superHard: ["The story of the sword reaches us from Sa'd through whom?", "Abdullah ibn Umar", "Sa'id ibn al-Musayyib", "Qays ibn Abi Hazim"],
    extreme: ["Mus'ab ibn ____ tells of the sword and al-Anfal: whose son?", "Mus'ab ibn Umayr", "Mus'ab ibn az-Zubayr", "Mus'ab ibn Abdullah"]
  },
  "The ayah said the spoils belong to Allah and the Messenger ﷺ.": {
    answer: "True",
    harder: "Muslim 1748a: say, the spoils are for Allah and the Messenger ﷺ.",
    expert: "Al-Anfal 8:1 gave the spoils to Allah and His Messenger ﷺ after Sa'd's request.",
    superHard: "Qul al-anfal lillahi war-rasul came down when Sa'd asked for the sword.",
    extreme: "Sa'd's request for a sword was answered: the spoils are for Allah and the Messenger ﷺ."
  },
  "What colour were the clothes of the two men at Uhud?": {
    answer: "White",
    harder: ["Bukhari 4054: alayhima thiyab ____: what colour?", "Black", "Yellow", "Blue"],
    expert: ["The two unknown fighters beside him ﷺ at Uhud wore which colour?", "Brown", "Grey", "Purple"],
    superHard: ["Sa'd saw two strangers at Uhud dressed in what colour?", "Red", "Green", "Gold"],
    extreme: ["Bid: what colour did Sa'd see on the two men at Uhud?", "Striped", "Orange", "Dark blue"]
  },
  "Had Sa'd seen the two men before Uhud?": {
    answer: "Never, before or after",
    harder: ["Bukhari 4054: ma ra'aytuhuma qablu wa la ba'du: meaning?", "Yes, at Badr only", "Many times in Madinah", "Once, at Khaybar"],
    expert: ["After Uhud, did Sa'd ever see the two men in white again?", "Yes, at the Trench", "Yes, at Hunayn", "Only in a dream"],
    superHard: ["The two fighters for him ﷺ at Uhud: known to Sa'd before?", "They were his brothers", "They were from Banu Zuhrah", "They came from Makkah with him"],
    extreme: ["What Sa'd knew of the two men in white, in his own words?", "They were Ansar he knew", "They were his cousins", "They were archers he trained"]
  },
  "For whom were the two men fighting at Uhud?": {
    answer: "The Messenger of Allah ﷺ",
    harder: ["Bukhari 4054: yuqatilani an ____: for whom?", "Abu Bakr", "Mus'ab ibn Umayr", "Ali"],
    expert: ["The two men in white guarded whom on his right and left at Uhud?", "The archers on the hill", "The wounded", "The women carrying water"],
    superHard: ["Sa'd saw two men in white defending whom at Uhud?", "Sa'd himself", "Talhah", "Abu Dujanah"],
    extreme: ["Whose side did the two unknown men stay at during Uhud?", "Hamzah's", "Umar's", "Az-Zubayr's"]
  },
  "Sa'd says the two men fought weakly and soon left.": {
    answer: "False",
    harder: "Bukhari 4054: the two men in white gave up early at Uhud.",
    expert: "The men in white at Uhud fought only a little, says Sa'd.",
    superHard: "Sa'd says the two men in white ran from the fighting at Uhud.",
    extreme: "Ka-ashadd al-qital was not said of the two men at Uhud."
  },
  "What did the Prophet ﷺ take out for Sa'd at Uhud?": {
    answer: "His quiver of arrows",
    harder: ["Bukhari 4055: nathala li ____ yawm Uhud: what?", "His sword belt", "His helmet", "His coat of mail"],
    expert: ["Kinanatuhu: what did he ﷺ empty out for Sa'd?", "His saddlebag", "His waterskin", "His bag of dates"],
    superHard: ["Sa'd the archer was given what by the Prophet ﷺ at Uhud?", "His spear", "His shield", "His banner"],
    extreme: ["The Prophet ﷺ emptied what for Sa'd on the day of Uhud?", "His purse", "His food bag", "His bowl"]
  },
  "Whom did he ﷺ name as Sa'd's ransom at Uhud?": {
    answer: "His father and mother",
    harder: ["Bukhari 3725: jama'a li ____: whom did he ﷺ name for Sa'd?", "His uncles", "His wives", "His children"],
    expert: ["Fidaka abi wa ummi: who are the abi and ummi?", "Sa'd's father and mother", "Hamzah and Safiyyah", "Adam and Hawwa"],
    superHard: ["Ali said he ﷺ named both of whom for no one but Sa'd?", "His two grandsons", "His two uncles", "His two wives"],
    extreme: ["At Uhud, Sa'd was ransomed in words by the Prophet's ﷺ whom?", "His tribe", "His wealth", "His companions"]
  },
  "What did the Prophet ﷺ tell Sa'd to do with the arrows?": {
    answer: "Shoot",
    harder: ["Bukhari 4055: irmi! What does the word tell Sa'd?", "Wait", "Run", "Hide"],
    expert: ["With the quiver emptied for him, what was Sa'd told?", "Count them", "Pass them on", "Save them"],
    superHard: ["Irmi fidaka abi wa ummi: the order was to do what?", "Ride", "Retreat", "Guard the women"],
    extreme: ["The one word he ﷺ said to Sa'd with the arrows at Uhud?", "Stop", "Sleep", "Pray"]
  },
  "The Prophet ﷺ handed his own arrows to Sa'd at Uhud.": {
    answer: "True",
    harder: "Bukhari 4055: he ﷺ emptied his quiver for Sa'd on the day of Uhud.",
    expert: "Nathala li kinanatahu: Sa'd shot from the Prophet's ﷺ own quiver.",
    superHard: "At Uhud Sa'd's arrows came from the Prophet ﷺ himself.",
    extreme: "The quiver emptied at Uhud for Sa'd was the Prophet's ﷺ own."
  },
  "What did Sa'd once think about those below him?": {
    answer: "That he was better than them",
    harder: ["Bukhari 2896: ra'a Sa'd anna lahu fadlan: over whom?", "That they should pay him", "That they were his servants", "That they should leave"],
    expert: ["Mus'ab says his father once saw himself how, compared to the poor?", "Equal to them", "Below them", "Unlike them in faith"],
    superHard: ["Sa'd's thought that the Prophet ﷺ corrected with the poor?", "That they were braver", "That they were richer", "That they deserved more"],
    extreme: ["What view of his own rank led to the lesson of the weak?", "That he was the youngest", "That he was the poorest", "That he was a guest"]
  },
  "Through whom did the Prophet ﷺ say victory and provision come?": {
    answer: "The poor among you",
    harder: ["Bukhari 2896: hal tunsaruna ... illa bi-____: through whom?", "Your horses", "Your leaders", "Your gold"],
    expert: ["Victory and provision come through whom, he ﷺ told Sa'd?", "Your archers", "Your elders", "Your scholars"],
    superHard: ["Du'afa'ikum: the Prophet ﷺ pointed to whom as the cause of victory?", "The rich among you", "The strong among you", "The Quraysh among you"],
    extreme: ["Who brings you help and livelihood, he ﷺ told the proud archer?", "Your swords", "Your trade", "Your tribe"]
  },
  "Who reports this lesson about his father Sa'd?": {
    answer: "Mus'ab ibn Sa'd",
    harder: ["Bukhari 2896: an ____ ibn Sa'd: which son?", "Umar ibn Sa'd", "Ishaq ibn Sa'd", "Ibrahim ibn Sa'd"],
    expert: ["The lesson of the weak is narrated by which of Sa'd's sons?", "Yahya ibn Sa'd", "Isma'il ibn Sa'd", "Ya'qub ibn Sa'd"],
    superHard: ["Which son of Sa'd tells both the sword and the weak lessons?", "Amir ibn Sa'd", "Muhammad ibn Sa'd", "Umar ibn Sa'd"],
    extreme: ["Ra'a Sa'd anna lahu fadlan: whose report is it?", "Qays ibn Abi Hazim", "Sa'id ibn al-Musayyib", "Jabir ibn Samurah"]
  },
  "He ﷺ taught Sa'd that the weak are a reason for victory.": {
    answer: "True",
    harder: "Bukhari 2896: he ﷺ told Sa'd victory and provision come through the poor.",
    expert: "Mus'ab: when Sa'd thought himself above the poor, he ﷺ said they bring victory.",
    superHard: "Hal tunsaruna illa bi-du'afa'ikum: said to Sa'd.",
    extreme: "Sa'd learned that the poor bring victory and provision."
  },
  "Where did Sa'd fall very ill when the Prophet ﷺ visited him?": {
    answer: "In Makkah",
    harder: ["Bukhari 5659: ishtakaytu bi-____: where?", "In Ta'if", "In Hunayn", "In Badr"],
    expert: ["Sa'd feared dying in the land he had left. Where was he ill?", "In Kufa", "In al-Mada'in", "In Jerusalem"],
    superHard: ["The city where his hand ﷺ cooled Sa'd's illness?", "In Khaybar", "In Tabuk", "In Yanbu"],
    extreme: ["Sa'd feared dying in the place of his hijrah's start. Which?", "In Abyssinia", "In Quba", "In Yathrib"]
  },
  "What did the Prophet ﷺ ask Allah for Sa'd?": {
    answer: "Cure him and complete his hijrah",
    harder: ["Bukhari 5659: his two-part dua ﷺ for ill Sa'd?", "Give him a son", "Make him rich", "Bring him to Iraq"],
    expert: ["His dua ﷺ for sick Sa'd in Makkah had which two parts?", "Long life and wealth", "Rule and victory", "Children and land"],
    superHard: ["Atmim lahu hijratahu: part of which dua for Sa'd?", "Forgive him and his father", "Make him a leader", "Guide his mother"],
    extreme: ["Wiping Sa'd's face, what did he ﷺ ask for him?", "Victory at Badr", "A good wife", "Knowledge of the Quran"]
  },
  "What did Sa'd say he still felt on his liver?": {
    answer: "The coolness of his hand",
    harder: ["Bukhari 5659: ajidu barda ____ ala kabidi: what?", "The night wind", "Zamzam water", "The ice of winter"],
    expert: ["Years later, what did Sa'd still feel from that visit?", "The heat of fever", "The weight of the illness", "A wound"],
    superHard: ["Sa'd's memory of the visit: what touched his liver?", "His tears", "A cloth", "His medicine"],
    extreme: ["Barda yadihi: what still lingered for Sa'd, he said?", "The pain in his side", "The scent of musk", "The taste of honey"]
  },
  "The Prophet ﷺ wiped Sa'd's face and stomach.": {
    answer: "True",
    harder: "Bukhari 5659: he ﷺ passed his hand over Sa'd's face and stomach.",
    expert: "Visiting him in Makkah, he ﷺ put his hand on Sa'd's forehead and face.",
    superHard: "Sa'd's illness in Makkah: the Prophet ﷺ wiped his face with his hand.",
    extreme: "Masaha wajhi wa batni: Sa'd describes the Prophet's ﷺ touch."
  },
  "What did ill Sa'd fear when his companions left Makkah?": {
    answer: "Being left behind",
    harder: ["Bukhari 1295: ukhallafu ba'da ashabi? What did Sa'd fear?", "Losing his sight", "Being robbed", "Missing Ramadan"],
    expert: ["His illness at Makkah made Sa'd worry about what?", "His camels", "His debts", "His enemies in Kufa"],
    superHard: ["Sa'd's question, ukhallafu ba'da ashabi, showed which fear?", "Being made a leader", "Being made rich", "Being sent to Iraq"],
    extreme: ["The fear Sa'd voiced as the others prepared to leave?", "Being forgotten by Umar", "Being married off", "Being made judge"]
  },
  "What did the Prophet ﷺ say Sa'd's good deeds would do if he stayed?": {
    answer: "Raise him higher",
    harder: ["Bukhari 1295: izdadta bihi darajatan wa rif'ah: meaning?", "Be cancelled", "Pass to his daughter", "Stay the same"],
    expert: ["If left behind, every good deed of Sa'd would do what?", "Count half", "Be lost", "Need repeating"],
    superHard: ["The Prophet's ﷺ comfort to Sa'd about deeds done while left behind?", "They would be weighed less", "They would be delayed", "They would go to the poor"],
    extreme: ["Darajah wa rif'ah: what would Sa'd's deeds bring him?", "Fame", "Gold", "Land"]
  },
  "What did he ﷺ say might happen if Sa'd lived long?": {
    answer: "Some would benefit, others be harmed",
    harder: ["Bukhari 1295: yantafi'u bika aqwam wa yudarru bika akharun: meaning?", "He would rule Madinah", "He would lose his wealth", "He would return to Makkah"],
    expert: ["The Prophet's ﷺ hope for the long life of sick Sa'd?", "That he would travel to Yemen", "That he would be a poet", "That he would stay in Makkah"],
    superHard: ["Aqwam and akharun: what would each meet through Sa'd?", "Trade and debt", "Marriage and divorce", "Poetry and song"],
    extreme: ["The Prophet's ﷺ words in Bukhari 1295 about a long life for Sa'd?", "He would build a mosque", "He would find treasure", "He would meet the Najashi"]
  },
  "Sa'd recovered and lived for many years after that illness.": {
    answer: "True",
    harder: "Siyar 1/123: the ill Sa'd of Makkah outlived all the Muhajirun.",
    expert: "The Sa'd who feared dying in Makkah later became the last Muhajir to die.",
    superHard: "After the illness of Makkah, Sa'd went on to lead the armies of Iraq.",
    extreme: "Sa'd lived on for decades after fearing death in Makkah."
  },
  "Even what Sa'd put in whose mouth would bring reward?": {
    answer: "His wife's",
    harder: ["Bukhari 1295: hatta ma taj'alu fi fi ____: whose mouth does it name?", "His guest's", "His servant's", "His neighbour's"],
    expert: ["A bite put in whose mouth does the hadith to Sa'd name?", "A beggar's", "An orphan's", "A traveller's"],
    superHard: ["Fi fi imra'atik: whose mouth is meant?", "His daughter's", "His brother's", "His camel's"],
    extreme: ["Whose mouth did he ﷺ name to show Sa'd even small spending counts?", "A soldier's", "A scholar's", "A guest's"]
  },
  "What earns reward, he ﷺ told Sa'd?": {
    answer: "Whatever you spend for Allah's sake",
    harder: ["Bukhari 1295: lan tunfiqa nafaqatan tabtaghi biha wajh Allah: what is rewarded?", "Only the zakat", "Only what is given in secret", "Only gold"],
    expert: ["The spending that Sa'd was told brings reward?", "Only spending in Ramadan", "Only spending on war", "Only spending on the mosque"],
    superHard: ["Tabtaghi biha wajh Allah: which spending is rewarded?", "Spending to be praised", "Spending only on strangers", "Spending only a third"],
    extreme: ["What kind of spending did he ﷺ say earns reward, even on family?", "Only large sums", "Only on the poor", "Only in Makkah"]
  },
  "When did Sa'd hear this from the Prophet ﷺ?": {
    answer: "During his illness",
    harder: ["Bukhari 1295: the morsel teaching came when Sa'd was where?", "At Badr", "On the road to Tabuk", "In the cave"],
    expert: ["The year Sa'd asked about giving away his wealth, he was how?", "Travelling to Iraq", "Newly married", "Preparing for Uhud"],
    superHard: ["The reward for feeding one's wife was taught to Sa'd when?", "At the Treaty of Hudaybiyah", "On the night of the hijrah", "At his wedding"],
    extreme: ["Sa'd heard of the morsel's reward on what visit?", "A trade journey", "A visit to Ta'if", "A visit to Abyssinia"]
  },
  "Feeding your own family is never a good deed.": {
    answer: "False",
    harder: "Bukhari 1295: food put in a wife's mouth earns no reward.",
    expert: "Sa'd was told spending on his family does not count.",
    superHard: "Only spending on strangers is rewarded, Sa'd was taught.",
    extreme: "Hatta al-luqmah: Sa'd learned the morsel to his wife is wasted."
  },
  "Whom did Sa'd greet in the mosque without a reply?": {
    answer: "Uthman",
    harder: ["Siyar 1/94: marartu bi-____ fil-masjid: whom?", "Talhah", "Az-Zubayr", "Abdur-Rahman ibn Awf"],
    expert: ["Sa'd went to Umar after whose salam went unanswered?", "Abu Ubaydah", "Ali", "Sa'id ibn Zayd"],
    superHard: ["Umar sent for which Companion who had not answered Sa'd?", "Abu Bakr", "Ubayy ibn Ka'b", "Ibn Mas'ud"],
    extreme: ["Who swore, then remembered, that he had missed Sa'd's greeting?", "Mu'adh ibn Jabal", "Ammar ibn Yasir", "Bilal"]
  },
  "Why had Uthman not answered Sa'd's salam?": {
    answer: "He was thinking of a word of the Prophet ﷺ",
    harder: ["Siyar 1/94: ahaddithu nafsi bi-kalimah: why was Uthman silent?", "He was in salah", "He was upset with Sa'd", "He had a fever"],
    expert: ["Uthman's reason, sworn before Umar, for missing the salam?", "He was counting coins", "He was reading a letter", "He was asleep"],
    superHard: ["Lost in thought, Uthman was trying to recall what?", "A poem", "A debt", "A battle plan"],
    extreme: ["What filled Uthman's mind as Sa'd passed in the mosque?", "The caliphate", "His trade", "His journey"]
  },
  "Whose dua did Sa'd tell Uthman about?": {
    answer: "Dhun-Nun, Prophet Yunus",
    harder: ["Siyar 1/95: da'wat dhi ____: whose dua?", "Dhul-Kifl", "Dhul-Qarnayn", "Idris"],
    expert: ["The dua from the belly of the whale belongs to which prophet?", "Nuh", "Musa", "Yusuf"],
    superHard: ["La ilaha illa anta subhanaka: Sa'd names whose dua?", "Adam", "Ibrahim", "Zakariyya"],
    extreme: ["Sa'd remembered for Uthman the dua of which prophet?", "Ayyub", "Isa", "Sulayman"]
  },
  "No Muslim calls with that dua for anything but Allah answers.": {
    answer: "True",
    harder: "Tirmidhi 3505: no Muslim calls with the dua of Dhun-Nun but Allah answers.",
    expert: "Sa'd's report: the dua of Yunus is always answered for a Muslim.",
    superHard: "Allah answers the Muslim who calls with the dua of Dhun-Nun, says Sa'd.",
    extreme: "Lam yad'u biha muslim illa istajaba lahu: Sa'd's words."
  },
  "How did Sa'd teach his sons this dua?": {
    answer: "As a teacher teaches writing",
    harder: ["Bukhari 2822: kama yu'allim al-mu'allim al-____: what?", "The Quran by heart", "Archery", "Poetry"],
    expert: ["Sa'd drilled his sons in the dua the way one teaches what?", "Swimming", "Horse riding", "Trading"],
    superHard: ["Amr ibn Maymun compares Sa'd's teaching to whose?", "A shepherd's", "A judge's", "A father's sermon"],
    extreme: ["The likeness of Sa'd teaching the refuge dua to his sons?", "As a caller gives the adhan", "As a poet recites", "As a merchant counts"]
  },
  "When did the Prophet ﷺ seek refuge with these words?": {
    answer: "After every prayer",
    harder: ["Bukhari 2822: duburus-salah: when did he ﷺ say them?", "Before sleeping", "At sunrise", "Before eating"],
    expert: ["The dua Sa'd taught his sons was said by the Prophet ﷺ when?", "On entering the mosque", "On Eid only", "At the start of travel"],
    superHard: ["Dubur kulli salah: when is the refuge dua said?", "Before the khutbah", "On Friday only", "At the call of the adhan"],
    extreme: ["Sa'd's sons learned a dua the Prophet ﷺ said at the end of what?", "Every month", "Every journey", "Every meal"]
  },
  "Which of these is in the dua Sa'd taught?": {
    answer: "Refuge from cowardice",
    harder: ["Bukhari 2822: which refuge is among Sa'd's four?", "Refuge from hunger", "Refuge from the cold", "Refuge from enemies"],
    expert: ["Which refuge is in the dua of Sa'd's sons?", "Refuge from laziness", "Refuge from debt", "Refuge from envy"],
    superHard: ["The dua for after every prayer, taught by Sa'd, includes what?", "Refuge from the heat", "Refuge from storms", "Refuge from loss"],
    extreme: ["Sa'd's sons sought refuge from what, among other things?", "Refuge from poverty", "Refuge from illness", "Refuge from travel"]
  },
  "The dua also seeks refuge from the punishment of the grave.": {
    answer: "True",
    harder: "Bukhari 2822: Sa'd's dua ends with refuge from the punishment of the grave.",
    expert: "Adhab al-qabr is in the dua Sa'd drilled into his sons.",
    superHard: "Sa'd taught refuge from the grave's punishment after every prayer.",
    extreme: "The four refuges Sa'd taught include the punishment of the grave."
  },
  "In how many named people of Paradise is Sa'd counted?": {
    answer: "Ten",
    harder: ["Tirmidhi 3747: Sa'd is one of how many named in Paradise?", "Seven", "Twelve", "Forty"],
    expert: ["Al-ashara al-mubashsharun: how many, Sa'd among them?", "Six", "Eight", "Fifteen"],
    superHard: ["Abdur-Rahman ibn Awf's list that names Sa'd holds how many?", "Five", "Nine", "Twenty"],
    extreme: ["Siyar 1/93: ahad al-____: one of how many?", "Three", "Four", "Seventy"]
  },
  "Which of the ten narrated the list that names Sa'd?": {
    answer: "Abdur-Rahman ibn Awf",
    harder: ["Tirmidhi 3747: whose report names Sa'd ibn Abi Waqqas in Paradise?", "Abu Hurairah", "Anas ibn Malik", "Jabir ibn Abdullah"],
    expert: ["Sa'd's fellow Zuhri who narrated the ten in Tirmidhi 3747?", "Ibn Abbas", "Abu Sa'id al-Khudri", "Ibn Umar"],
    superHard: ["The rich Zuhri Companion who listed the ten in Tirmidhi?", "Uthman ibn Affan", "Talhah ibn Ubaydillah", "Az-Zubayr ibn al-Awwam"],
    extreme: ["Tirmidhi 3747 comes from which one of the ten himself?", "Abu Bakr", "Umar", "Abu Ubaydah ibn al-Jarrah"]
  },
  "Which of these is also named among the ten with Sa'd?": {
    answer: "Abu Ubaydah ibn al-Jarrah",
    harder: ["Tirmidhi 3747 ends its list with whom, after Sa'd and Sa'id?", "Hamzah ibn Abd al-Muttalib", "Ja'far ibn Abi Talib", "Mus'ab ibn Umayr"],
    expert: ["The trustworthy one of this Ummah, named among the ten with Sa'd?", "Bilal ibn Rabah", "Salman al-Farisi", "Ammar ibn Yasir"],
    superHard: ["Which Companion of Sham is with Sa'd in the list of ten?", "Mu'adh ibn Jabal", "Abu ad-Darda", "Ubadah ibn as-Samit"],
    extreme: ["Which of the ten, named with Sa'd, led the armies of Sham?", "Khalid ibn al-Walid", "Amr ibn al-As", "Yazid ibn Abi Sufyan"]
  },
  "Adh-Dhahabi calls Sa'd one of the ten and one of the first Muslims.": {
    answer: "True",
    harder: "Siyar 1/93: ahad al-ashara wa ahad as-sabiqin al-awwalin, said of Sa'd.",
    expert: "Adh-Dhahabi: Sa'd was of the ten, the first Muslims, Badr and al-Hudaybiyah.",
    superHard: "Sa'd is counted among the ten and the first to Islam in the Siyar.",
    extreme: "One of the ten and of the earliest: adh-Dhahabi's words on Sa'd."
  },
  "Which great battle did Sa'd command for the Muslims?": {
    answer: "Al-Qadisiyyah",
    harder: ["Siyar 1/115: muqaddam al-juyush yawm waq'at ____: which?", "Ajnadayn", "Al-Yamamah", "Fihl"],
    expert: ["Khalifah ibn Khayyat: in the year 15 Sa'd led the Muslims at which?", "Dhat as-Salasil", "Hunayn", "Badr"],
    superHard: ["The battle of the year 15 that opened Iraq under Sa'd?", "Al-Jisr", "Buwayb", "Dumat al-Jandal"],
    extreme: ["Sa'd's great command against the Persians was at which battle?", "Uhud", "Tabuk", "Al-Khandaq"]
  },
  "In which year was al-Qadisiyyah, per Khalifah ibn Khayyat?": {
    answer: "The year 15",
    harder: ["Siyar 1/117: fi sanat khams ashrah: which year was al-Qadisiyyah?", "The year 2", "The year 23", "The year 36"],
    expert: ["Sa'd's battle of al-Qadisiyyah came in which year after the hijrah?", "The year 5", "The year 30", "The year 45"],
    superHard: ["Khams ashrah: the year of al-Qadisiyyah under Sa'd?", "The year 10", "The year 40", "The year 60"],
    extreme: ["Al-Qadisiyyah came four years before Jalula of the year 19. Its year?", "The year 8", "The year 27", "The year 50"]
  },
  "Which land was opened at Sa'd's hands?": {
    answer: "Iraq",
    harder: ["Siyar 1/115: anna fath al-____ kana ala yaday Sa'd: which land?", "Khurasan", "Egypt", "Al-Andalus"],
    expert: ["After al-Qadisiyyah and Jalula, which land was opened by Sa'd?", "Sham", "Yemen", "Africa"],
    superHard: ["Adh-Dhahabi: the conquest of which land is among Sa'd's virtues?", "Persia's far east", "Armenia", "Sind"],
    extreme: ["Sa'd settled at al-Mada'in in which land he opened?", "Hijaz", "Najd", "Oman"]
  },
  "Adh-Dhahabi counts the opening of Iraq among Sa'd's virtues.": {
    answer: "True",
    harder: "Siyar 1/115: min manaqib Sa'd anna fath al-Iraq kana ala yadayh.",
    expert: "Adh-Dhahabi lists the conquest of Iraq as a virtue of Sa'd.",
    superHard: "Among Sa'd's virtues: Allah opened Iraq at his hands.",
    extreme: "The opening of Iraq is listed in the Siyar among Sa'd's merits."
  },
  "Where did Sa'd settle after al-Qadisiyyah?": {
    answer: "Al-Mada'in",
    harder: ["Siyar 1/115: wa nazala Sa'd bi-____: where?", "Wasit", "Samarra", "Tikrit"],
    expert: ["The old Persian capital where Sa'd stayed before Jalula?", "Hamadan", "Isfahan", "Rayy"],
    superHard: ["Sa'd led the people to Jalula from which city?", "Basra", "Mosul", "Kirman"],
    extreme: ["Before Jalula, which city did Sa'd make his base?", "Damascus", "Makkah", "Ta'if"]
  },
  "What was Jalula called, per Abu Wa'il?": {
    answer: "The conquest of conquests",
    harder: ["Siyar 1/118: summiyat Jalula: ____: what?", "The day of the chains", "The battle of the bridge", "The battle of the elephants"],
    expert: ["Fath al-futuh: which name did Jalula carry?", "The battle of the camel", "The year of the flood", "The day of the river"],
    superHard: ["Abu Wa'il's name for Sa'd's victory of the year 19?", "The great raid", "The night of fire", "The battle of the trench"],
    extreme: ["Jalula, won by Sa'd, was known by what name?", "The day of the wells", "The year of grief", "The battle of the sea"]
  },
  "In which year was Jalula opened, per al-Layth?": {
    answer: "The year 19",
    harder: ["Siyar 1/118: sanat tis' ashrah: Jalula's year?", "The year 9", "The year 29", "The year 39"],
    expert: ["Al-Layth ibn Sa'd dates Sa'd's victory at Jalula to which year?", "The year 4", "The year 33", "The year 44"],
    superHard: ["Tis' ashrah: the year Sa'd opened Jalula?", "The year 7", "The year 31", "The year 47"],
    extreme: ["Siyar 1/118: al-Layth's year for Sa'd's Jalula?", "The year 12", "The year 25", "The year 52"]
  },
  "Sa'd ibn Abi Waqqas opened Jalula.": {
    answer: "True",
    harder: "Siyar 1/118: iftataha Jalula Sa'd ibn Abi Waqqas.",
    expert: "Al-Layth: Jalula was opened in the year 19 by Sa'd.",
    superHard: "The conquest of conquests came at the hands of Sa'd.",
    extreme: "Sa'd was the commander when Jalula was opened."
  },
  "What did some people of Kufa claim about Sa'd's prayer?": {
    answer: "That he did not pray well",
    harder: ["Bukhari 755: la yuhsinu yusalli: what was the claim?", "That he prayed too fast for travellers", "That he missed Jumu'ah", "That he prayed in his house"],
    expert: ["The Kufans' complaint to Umar went as far as what about Sa'd?", "That he made the prayer too long", "That he skipped Isha", "That he prayed sitting"],
    superHard: ["Jabir ibn Samurah: the people of Kufa said what of Sa'd's salah?", "That he forgot the Fatihah", "That he faced the wrong way", "That he prayed without wudu"],
    extreme: ["Siyar 1/113: la yuhsinu an yusalli: the Kufans' claim was what?", "That he shortened Fajr", "That he prayed late", "That he would not lead"]
  },
  "Which rak'ahs did Sa'd lengthen?": {
    answer: "The first two",
    harder: ["Bukhari 755: arkudu fil-____: which rak'ahs did Sa'd lengthen?", "The last two", "The middle two", "Only the third"],
    expert: ["Sa'd shortened the last two of Isha. Which did he lengthen?", "Only the very last", "The witr only", "None of them"],
    superHard: ["Al-ulayayn: which part of Isha did Sa'd make long?", "The sitting at the end", "The two sajdahs", "The sunnah after it"],
    extreme: ["Sa'd's Isha in Kufa: long in which rak'ahs, short in the rest?", "The third and fourth", "Only the second", "All four the same"]
  },
  "Whose prayer did Sa'd say he followed?": {
    answer: "The Messenger of Allah's ﷺ",
    harder: ["Bukhari 755: salat ____ la akhrimu anha: whose?", "Abu Bakr's", "The Kufans'", "Abu Ubaydah's"],
    expert: ["Sa'd swore his Kufa prayer was copied from whose?", "Umar's", "Ibn Mas'ud's", "Ali's"],
    superHard: ["Ma alu: Sa'd left nothing out of whose prayer?", "His father's", "Ammar's", "Bilal's"],
    extreme: ["Sa'd answered his accusers: I pray as who prayed?", "Abu Musa", "The people of Makkah", "The Persians"]
  },
  "Umar said: that is what I thought of you, O Abu Ishaq.": {
    answer: "True",
    harder: "Bukhari 755: dhaka az-zann bika ya Aba Ishaq, Umar told Sa'd.",
    expert: "Hearing how Sa'd prayed, Umar said: that is my view of you.",
    superHard: "Umar's reply to Sa'd's account of his prayer: so I thought of you.",
    extreme: "Siyar 1/113: Umar: dhaka az-zann bika, O Abu Ishaq."
  },
  "What did the people in Kufa's mosques say about Sa'd?": {
    answer: "They praised him",
    harder: ["Bukhari 755: wa yuthnuna alayhi ma'rufan: what did they do?", "They blamed him", "They wept", "They asked for gold"],
    expert: ["Umar's men asked in each mosque of Kufa. The answer about Sa'd?", "Silence", "Complaints", "Laughter"],
    superHard: ["Siyar 1/113: la ya'tuna masjidan illa qalu ____: what?", "Evil", "Nothing", "He left"],
    extreme: ["Until Banu Abs, what did every Kufa mosque say of Sa'd?", "That he was harsh", "That he was absent", "That he was poor"]
  },
  "What was the kunya of the man who accused Sa'd?": {
    answer: "Abu Sa'dah",
    harder: ["Bukhari 755: Usamah ibn Qatadah, known as Abu ____?", "Abu Sufyan", "Abu Hazim", "Abu Salamah"],
    expert: ["The man of Banu Abs who spoke against Sa'd: his kunya?", "Abu Sa'id", "Abu Bakrah", "Abu Lahab"],
    superHard: ["Kunyatuhu Aba ____: the accuser in the Abs mosque?", "Abu Jahl", "Abu Hurairah", "Abu Dharr"],
    extreme: ["Which kunya did the old man struck by Sa'd's dua carry?", "Abu Talhah", "Abu Ayyub", "Abu Musa"]
  },
  "What did Sa'd ask for the man, if he was lying?": {
    answer: "Long life, poverty and trials",
    harder: ["Bukhari 755: atil umrahu wa atil faqrahu wa ____: what?", "Wealth and honour", "Quick death", "Many children"],
    expert: ["Sa'd's three-part dua against the false accuser?", "Blindness, exile and debt", "Silence, sickness and loss", "Hunger, thirst and cold"],
    superHard: ["Kadhiban qama riya'an: then what did Sa'd ask for him?", "Guidance and forgiveness", "Long life and wealth", "A good end"],
    extreme: ["The dua of Sa'd that struck Abu Sa'dah asked for what?", "A short life", "Riches and fame", "A journey"]
  },
  "The man later said the dua of Sa'd had struck him.": {
    answer: "True",
    harder: "Bukhari 755: shaykh kabir maftun, asabatni da'wat Sa'd.",
    expert: "Abu Sa'dah, grown old and tried, said Sa'd's dua had reached him.",
    superHard: "Abdul-Malik saw the accuser old and tried, as Sa'd had asked.",
    extreme: "Asabatni da'wat Sa'd: the accuser's own words years later."
  },
  "Why did Umar say he had removed Sa'd from Kufa?": {
    answer: "Not for weakness or betrayal",
    harder: ["Bukhari 3700: lam a'zilhu an ajz wa la khiyanah: meaning?", "For a lost battle", "For his poor prayer", "For taking wealth"],
    expert: ["Dying Umar's words on Sa'd's removal from Kufa?", "For weakness", "For betrayal", "For poor prayer"],
    superHard: ["Umar's last word on why Sa'd left Kufa?", "Because he was weak", "Because he betrayed", "Because he refused"],
    extreme: ["Ajz wa khiyanah: Umar said Sa'd's removal was for which?", "For both", "For weakness only", "For betrayal only"]
  },
  "What did Umar tell the next caliph about Sa'd?": {
    answer: "Seek his help",
    harder: ["Bukhari 3700: fal-yasta'in bihi: what should the caliph do?", "Keep him in Madinah", "Give him Sham", "Leave him alone"],
    expert: ["If Sa'd was not chosen, Umar's advice to the one chosen?", "Send him to Egypt", "Make him a judge", "Ask him to leave"],
    superHard: ["Umar's word to his successor about the commander of al-Qadisiyyah?", "Watch him", "Pay him less", "Keep him out"],
    extreme: ["Ayyukum ma umira: what was the new caliph to do with Sa'd?", "Remove him again", "Give him the treasury", "Send him on Hajj"]
  },
  "In which year did Umar remove Sa'd from Kufa?": {
    answer: "The year 21",
    harder: ["Siyar 1/117: sanat ihda wa ishrin: what happened?", "The year 11", "The year 31", "The year 41"],
    expert: ["Khalifah dates Umar's removal of Sa'd from Kufa to which year?", "The year 6", "The year 28", "The year 45"],
    superHard: ["Six years after al-Qadisiyyah, the Kufans complained. Which year?", "The year 3", "The year 35", "The year 50"],
    extreme: ["Ihda wa ishrun: the year Sa'd left Kufa's rule?", "The year 1", "The year 13", "The year 60"]
  },
  "Umar said: if Sa'd becomes the ruler, that is good.": {
    answer: "True",
    harder: "Bukhari 3700: in asabat al-imratu Sa'dan fa-dhak, said Umar.",
    expert: "Naming the six, Umar said Sa'd as ruler would be good.",
    superHard: "Umar told the shura that Sa'd as caliph would be fine.",
    extreme: "If the rule reaches Sa'd, then so be it: Umar's words."
  },
  "To whom did Sa'd give his right in the shura?": {
    answer: "Abdur-Rahman ibn Awf",
    harder: ["Bukhari 3700: qad ja'altu amri ila ____: whom, said Sa'd?", "Az-Zubayr", "Abu Ubaydah", "Ibn Umar"],
    expert: ["In the shura, the Zuhri Sa'd passed his share to which Zuhri?", "Sa'id ibn Zayd", "Uthman", "Ali"],
    superHard: ["Az-Zubayr to Ali, Talhah to Uthman, Sa'd to whom?", "Talhah", "Az-Zubayr", "Abu Bakr"],
    extreme: ["Which of the six received Sa'd's right?", "Umar", "Abbas", "Abu Musa"]
  },
  "How many did Abdur-Rahman ask to narrow the choice to?": {
    answer: "Three",
    harder: ["Bukhari 3700: ij'alu amrakum ila ____ minkum: how many?", "Two", "Five", "One"],
    expert: ["Abdur-Rahman asked the six to narrow down to how many?", "Four", "Six", "Ten"],
    superHard: ["Thalathah minkum: Abdur-Rahman's number in the shura?", "Seven", "Twelve", "Twenty"],
    extreme: ["After Umar's burial, the six were to choose how many of them?", "Eight", "Nine", "Fifteen"]
  },
  "How many Companions were in Umar's shura?": {
    answer: "Six",
    harder: ["Siyar 1/93: ahad as-sittah ahl ash-shura: how many?", "Four", "Eight", "Twelve"],
    expert: ["Umar named how many, Sa'd one of them, for the shura?", "Three", "Seven", "Ten"],
    superHard: ["Umar's council that included Sa'd had how many members?", "Four", "Ten", "Twenty"],
    extreme: ["As-sittah: the number of the people of the shura?", "Five", "Nine", "Forty"]
  },
  "Talhah gave his right to Uthman in the shura.": {
    answer: "True",
    harder: "Bukhari 3700: Talhah said: I give my right to Uthman.",
    expert: "In the shura, az-Zubayr chose Ali and Talhah chose Uthman.",
    superHard: "Talhah passed his share to Uthman, as Sa'd passed his to Abdur-Rahman.",
    extreme: "Ja'altu amri ila Uthman: Talhah's words in the shura."
  },
  "Where was Sa'd when his son Umar came to him?": {
    answer: "Among his camels",
    harder: ["Muslim 2965: kana Sa'd fi ____: where was he?", "In his palace at Kufa", "In the Prophet's ﷺ mosque", "In the market of Madinah"],
    expert: ["Amir ibn Sa'd: his brother rode up to their father where?", "At the Kaaba", "At al-Mada'in", "On the road to Sham"],
    superHard: ["Sa'd said: I seek refuge from the evil of this rider. Where was he?", "At a feast", "In a council", "At a funeral"],
    extreme: ["Ibilihi wa ghanamihi: Sa'd spent those days with what?", "With soldiers", "With students", "With traders"]
  },
  "Which servant did Sa'd say Allah loves?": {
    answer: "The God-fearing, content, hidden one",
    harder: ["Muslim 2965: al-abd at-taqi, al-ghani, al-____: the third?", "The famous one", "The strong one", "The ruling one"],
    expert: ["At-taqi al-ghani al-khafi: which servant does Allah love?", "The one known to all", "The richest in gold", "The best speaker"],
    superHard: ["The hadith Sa'd told his son, about whom Allah loves?", "The one who leads the people", "The one who wins debates", "The one praised in the markets"],
    extreme: ["Sa'd's answer to his son about rule: Allah loves which servant?", "The well-known chief", "The bold rider", "The one with the most followers"]
  },
  "What did Sa'd tell his son?": {
    answer: "Be quiet",
    harder: ["Muslim 2965: fa-daraba Sa'd fi sadrihi wa qal: ____?", "Go and fight", "Take my sword", "Call your brothers"],
    expert: ["Uskut: Sa'd's word to his son Umar?", "Go to Kufa", "Bring the people", "Write to them"],
    superHard: ["Striking his son's chest, what did Sa'd say first?", "Lead them", "Ride to Sham", "Gather an army"],
    extreme: ["Sa'd's reply to his son's call to join the disputes?", "Bring my camel", "Take this gold", "Climb the minbar"]
  },
  "Sa'd chose a quiet life away from the people's disputes.": {
    answer: "True",
    harder: "Muslim 2965: Sa'd stayed with his camels and sheep, away from the disputes.",
    expert: "When people disputed over rule, Sa'd kept to his flock.",
    superHard: "Al-abd al-khafi: Sa'd chose to be the hidden servant.",
    extreme: "Sa'd quoted the hidden servant hadith and stayed with his camels."
  },
  "Which of these Companions narrated from Sa'd?": {
    answer: "Ibn Abbas",
    harder: ["Siyar 1/93: haddatha anhu Ibn Umar wa Aishah wa ____: who?", "Hamzah", "Mus'ab ibn Umayr", "Abdullah ibn Jahsh"],
    expert: ["Which young cousin of the Prophet ﷺ narrated from Sa'd?", "Ja'far ibn Abi Talib", "Ubaydah ibn al-Harith", "Abu Salamah ibn Abd al-Asad"],
    superHard: ["Sa'd's students included Ibn Umar and which other Abdullah?", "Abdullah ibn Rawahah", "Abdullah ibn Jahsh", "Abdullah ibn Hudhafah"],
    extreme: ["Besides his sons, which Companion is named among Sa'd's narrators?", "Hamzah ibn Abd al-Muttalib", "Mus'ab ibn Umayr", "Sa'd ibn Mu'adh"]
  },
  "Which of these women narrated from Sa'd?": {
    answer: "Aishah",
    harder: ["Siyar 1/93: Ibn Umar, ____ and Ibn Abbas narrated from Sa'd: who?", "Khadijah", "Fatimah", "Sumayyah"],
    expert: ["Which of the Prophet's ﷺ household narrated from Sa'd?", "Khadijah", "Zaynab bint Khuzaymah", "Ruqayyah"],
    superHard: ["Among Sa'd's narrators is a woman with his daughter's name. Who?", "Sumayyah", "Khadijah", "Ruqayyah"],
    extreme: ["The woman who had Sa'd's bier brought into the mosque also narrated from him. Who?", "Zaynab bint Jahsh", "Hafsah", "Safiyyah"]
  },
  "Which of these is a son of Sa'd who narrated from him?": {
    answer: "Amir ibn Sa'd",
    harder: ["Siyar 1/93: wa banuhu ____ wa Umar wa Muhammad: first named?", "Salim ibn Abdullah", "Ikrimah", "Nafi' the freedman"],
    expert: ["Which son of Sa'd said his father was the last Muhajir to die?", "Salim ibn Abdullah", "Abdullah ibn Umar", "Sa'id ibn al-Musayyib"],
    superHard: ["The son of Sa'd who narrated the hidden servant story?", "Urwah ibn az-Zubayr", "Ali ibn al-Husayn", "Al-Qasim ibn Muhammad"],
    extreme: ["Bukhari 1295 names which son of Sa'd in its chain?", "Urwah", "Ikrimah", "Tawus"]
  },
  "Only his family narrated from Sa'd.": {
    answer: "False",
    harder: "Siyar 1/93: no Companion narrated from Sa'd, only his children.",
    expert: "Ibn Umar, Aishah and Ibn Abbas never narrated from Sa'd.",
    superHard: "Sa'd's hadith came only through his sons and daughter.",
    extreme: "Only Sa'd's household passed on his hadith, says adh-Dhahabi."
  },
  "How many of Sa'd's hadith are in both Sahihs?": {
    answer: "Fifteen",
    harder: ["Siyar 1/93: lahu fis-Sahihayn ____ hadithan: how many?", "Five", "Fifty", "Thirty-eight"],
    expert: ["Khamsata ashar: the count of Sa'd's hadith in both Sahihs?", "Eight", "Twenty-five", "Seventy"],
    superHard: ["Bukhari and Muslim share how many hadith of Sa'd?", "Three", "Twelve", "One hundred"],
    extreme: ["Sa'd's agreed-upon hadith, by adh-Dhahabi's count?", "Ten", "Eighteen", "Two hundred"]
  },
  "How many hadith of Sa'd are in Muslim alone?": {
    answer: "Eighteen",
    harder: ["Siyar 1/93: wa Muslim bi-____ hadithan: how many?", "Eight", "Twenty-eight", "Eighty"],
    expert: ["Thamaniyata ashar: Sa'd's hadith found only in Muslim?", "Two", "Fifteen", "Forty"],
    superHard: ["Five in Bukhari alone, and how many in Muslim alone, for Sa'd?", "Six", "Thirty", "Sixty"],
    extreme: ["Sa'd's hadith in Sahih Muslim only, by adh-Dhahabi?", "Nine", "Twelve", "Fifty"]
  },
  "How many hadith of Sa'd are in the Musnad of Baqi ibn Makhlad?": {
    answer: "Two hundred and seventy",
    harder: ["Siyar 1/124: ____ hadithan in Baqi's Musnad: how many?", "One hundred and seventy", "Three hundred and seventy", "Seventy"],
    expert: ["Mi'atan wa sab'un: Sa'd's count in the Musnad of Baqi?", "Seventeen hundred", "Two hundred and seven", "Two thousand seven hundred"],
    superHard: ["Baqi ibn Makhlad's Musnad holds how many of Sa'd's hadith?", "Twenty-seven", "One thousand", "Four hundred"],
    extreme: ["Of Sa'd's hadith in Baqi's Musnad, thirty-eight are in the Sahih. Total?", "Fifty", "Ninety", "Six hundred"]
  },
  "Bukhari alone has five hadith of Sa'd.": {
    answer: "True",
    harder: "Siyar 1/93: infarada lahu al-Bukhari bi-khamsah, said of Sa'd.",
    expert: "Adh-Dhahabi counts five hadith of Sa'd in Bukhari alone.",
    superHard: "Sa'd has five hadith found only in Sahih al-Bukhari.",
    extreme: "Khamsat ahadith: Bukhari's own share of Sa'd's hadith."
  },
  "Whose lap held Sa'd's head as he was dying?": {
    answer: "His son Mus'ab's",
    harder: ["Siyar 1/122: kana ra's abi fi hijri: whose lap?", "His son Amir's", "His son Umar's", "His daughter Aishah's"],
    expert: ["Which son wept as Sa'd lay dying with his head in his lap?", "His son Ibrahim's", "His son Ishaq's", "His son Muhammad's"],
    superHard: ["Hammad, from Simak, from whom: my father's head was in my lap?", "Ibn Umar's", "His freedman's", "His wife's"],
    extreme: ["Mus'ab ibn ____: whose head lay in his lap at death?", "Mus'ab ibn Umayr's", "Mus'ab ibn az-Zubayr's", "Abdullah ibn Umar's"]
  },
  "What did Sa'd tell his weeping son?": {
    answer: "Do not weep",
    harder: ["Siyar 1/122: la ____: what did dying Sa'd say?", "Leave me", "Call Aishah", "Bring water"],
    expert: ["Sa'd's first words to Mus'ab, seeing him cry?", "Pray for me", "Wash my body", "Read my will"],
    superHard: ["La tabki: Sa'd's word to his son meant what?", "Go home", "Be patient later", "Fetch your brothers"],
    extreme: ["The dying Sa'd comforted his son with which words?", "Close the door", "Bring my sword", "Tell the caliph"]
  },
  "Among which people did Sa'd say he was?": {
    answer: "The people of Paradise",
    harder: ["Siyar 1/122: wa inni min ahl al-____: what?", "The people of Kufa", "The people of Yathrib", "The people of the bench"],
    expert: ["Dying, Sa'd said Allah would never punish him, for he was of whom?", "The people of Makkah", "The people of Hijaz", "The people of Iraq"],
    superHard: ["Sa'd's certainty at death rested on being of which people?", "The people of wealth", "The people of the camels", "The people of Zuhrah"],
    extreme: ["Min ahl al-jannah: what did Sa'd say about himself?", "The people of the sea", "The people of the cave", "The people of the fort"]
  },
  "Sa'd trusted the glad news the Prophet ﷺ gave him.": {
    answer: "True",
    harder: "Siyar 1/122: dying Sa'd said he was of the people of Paradise.",
    expert: "Named among the ten, Sa'd told his son he was of the people of Paradise.",
    superHard: "Sa'd died sure of the glad news of Paradise given by him ﷺ.",
    extreme: "Adh-Dhahabi: Sa'd spoke the truth, he was of the people of Paradise."
  },
  "Sa'd was the last of which group to die?": {
    answer: "The Muhajirun",
    harder: ["Siyar 1/123: kana Sa'd akhir al-____ wafatan: which group?", "The Ansar", "The people of the bench", "The people of Ta'if"],
    expert: ["Amir ibn Sa'd: his father outlived all of which group?", "The archers of Uhud", "The people of Kufa", "The people of Yemen"],
    superHard: ["Of those who made hijrah from Makkah, who died last? Sa'd, of which group?", "The Tabi'in", "The Banu Hashim", "The Persians"],
    extreme: ["Akhir al-muhajirin: Sa'd was the last of whom?", "The Abyssinia travellers only", "The judges", "The poets"]
  },
  "In which year did Sa'd die, per al-Mada'ini and others?": {
    answer: "The year 55",
    harder: ["Siyar 1/123: tuwuffiya sanat khams wa khamsin: which year?", "The year 35", "The year 45", "The year 65"],
    expert: ["Al-Mada'ini and Abu Ubaydah give Sa'd's death as which year?", "The year 40", "The year 50", "The year 60"],
    superHard: ["Khams wa khamsun: the year Sa'd passed away?", "The year 15", "The year 25", "The year 75"],
    extreme: ["Sa'd, of al-Qadisiyyah in the year 15, died forty years later. The year?", "The year 30", "The year 48", "The year 70"]
  },
  "Where did Sa'd die?": {
    answer: "His palace at al-Aqiq",
    harder: ["Siyar 1/97: tuwuffiya bil-Aqiq fi ____: where at al-Aqiq?", "His tent", "The mosque", "A farm hut"],
    expert: ["Seven miles from Madinah, Sa'd died where?", "His house in Kufa", "His palace at al-Mada'in", "His camp at Jalula"],
    superHard: ["Sa'd's last home, before he was carried to Madinah?", "His house in Makkah", "A room in the mosque", "His palace in Damascus"],
    extreme: ["Bil-Aqiq fi qasrih: what does it tell of Sa'd's death?", "His palace at Kufa", "His father's house", "A house in Ta'if"]
  },
  "Sa'd's body was carried to Madinah after he died.": {
    answer: "True",
    harder: "Siyar 1/97: wa humila ilayha: Sa'd was carried to Madinah.",
    expert: "Dying at al-Aqiq, Sa'd was carried seven miles to Madinah.",
    superHard: "Sa'd's bier came from al-Aqiq into Madinah.",
    extreme: "The body of Sa'd was brought from his palace to Madinah."
  },
  "Who had Sa'd's bier brought into the mosque?": {
    answer: "Aishah",
    harder: ["Muslim 973a: amarat ____ an yumarra bi-janazat Sa'd: who?", "Fatimah bint Asad", "Hafsah", "Fatimah bint Qays"],
    expert: ["Which Mother of the Believers wanted Sa'd's bier in the mosque?", "Khadijah", "Zaynab bint Jahsh", "Sawdah"],
    superHard: ["Abbad ibn Abdullah: who ordered the bier of Sa'd into the mosque?", "Marwan", "Mu'awiyah", "Ibn Umar"],
    extreme: ["The one who answered the critics of Sa'd's funeral in the mosque?", "Abu Hurairah", "Ibn Abbas", "Sa'id ibn al-Musayyib"]
  },
  "Why did Aishah want Sa'd's bier in the mosque?": {
    answer: "To pray for him",
    harder: ["Muslim 973a: li-tusalliya alayhi: why the bier in the mosque?", "To bury him there", "To weep there", "To read his will"],
    expert: ["The reason the bier of Sa'd passed by the rooms of the wives?", "To wash him", "To show his sword", "To count his wealth"],
    superHard: ["Li-tusalliya alayhi: what did Aishah want to do?", "To see his face", "To cover him", "To speak to the people"],
    extreme: ["What did Aishah wish to do for Sa'd in the mosque?", "To read Quran over him", "To give a speech", "To bury him by the minbar"]
  },
  "Whose funeral did the Prophet ﷺ pray in the mosque, Aishah said?": {
    answer: "Suhayl ibn al-Bayda",
    harder: ["Muslim 973a: ma salla ala ____ illa fil-masjid: whom?", "Hamzah", "Ja'far ibn Abi Talib", "An-Najashi"],
    expert: ["Aishah's proof for praying over Sa'd in the mosque: whose funeral?", "Abdullah ibn Rawahah", "Ubaydah ibn al-Harith", "Mus'ab ibn Umayr"],
    superHard: ["The son of al-Bayda prayed over in the mosque: who?", "Abdullah ibn Rawahah", "Zayd ibn Harithah", "Hamzah ibn Abd al-Muttalib"],
    extreme: ["How soon people forget: whose prayer in the mosque did Aishah recall?", "Ja'far's", "Mus'ab's", "Hamzah's"]
  },
  "Everyone agreed at once when the bier was brought in.": {
    answer: "False",
    harder: "Muslim 973a: no one questioned praying over Sa'd in the mosque.",
    expert: "The people all welcomed the bier of Sa'd into the mosque.",
    superHard: "Aishah had no critics to answer about Sa'd's funeral.",
    extreme: "Ma asra'a an-nas: Aishah said it to praise the people's agreement."
  },
  // Talhah ibn Ubaydillah. His life in order: Siyar A'lam an-Nubala 1/23-40 and the hadith.
  // Siyar 1/23-40 and the hadith: Talhah ibn Ubaydillah from the first Muslims to the martyr of the year 36.
  "What was Talhah ibn Ubaydillah's kunya?": {
    answer: "Abu Muhammad",
    harder: ["Siyar 1/23: al-Makki, Abu ____: Talhah's kunya?", "Abu Ishaq", "Abu Yahya", "Abu Hafs"],
    expert: ["The Taymi who lifted him ﷺ onto the rock was called Abu what?", "Abu Abdillah", "Abu Sulayman", "Abu Zayd"],
    superHard: ["Talhah's kunya shares its name with his son as-Sajjad. Which?", "Abu Musa", "Abu Isa", "Abu Imran"],
    extreme: ["Which kunya did the man in green of the mosque carry?", "Abu Bakr", "Abu Hamzah", "Abu Ayyub"]
  },
  "Which clan of Quraysh was Talhah from?": {
    answer: "Banu Taym",
    harder: ["Siyar 1/23: at-Taymi: Talhah's clan of Quraysh?", "Banu Adi", "Banu Asad", "Banu Umayyah"],
    expert: ["Talhah shared his Qurashi clan with Abu Bakr. Which?", "Banu Zuhrah", "Banu Nawfal", "Banu Sahm"],
    superHard: ["Taym ibn Murrah gave his name to whose clan?", "Banu Jumah", "Banu Abd ad-Dar", "Banu Amir"],
    extreme: ["The clan of the walking martyr of Uhud?", "Banu Hashim", "Banu Makhzum", "Banu Muttalib"]
  },
  "What was the name of Talhah's father?": {
    answer: "Ubaydullah",
    harder: ["Siyar 1/23: Talhah ibn ____ ibn Uthman: his father?", "Abdullah", "Ubaydah", "Amr"],
    expert: ["Ibn Uthman at-Taymi: what was the name of Talhah's father?", "Uthman", "Ka'b", "Sa'd"],
    superHard: ["The man who crouched under him ﷺ at Uhud was the son of whom?", "Abd Manaf", "Ubayy", "Harithah"],
    extreme: ["Talhah ibn whom, as the hadith of the man from Najd names him?", "Abd al-Uzza", "Ubayd", "Awf"]
  },
  "Talhah was one of the ten promised Paradise.": {
    answer: "True",
    harder: "Siyar 1/24: Talhah is one of the ten given witness of Paradise.",
    expert: "Abdur-Rahman ibn Awf's list of ten in Paradise includes Talhah.",
    superHard: "Al-ashara al-mubashsharun: Talhah is counted among them.",
    extreme: "Talhah is in Paradise, he ﷺ said, naming him among the ten."
  },
  "When did Talhah become Muslim?": {
    answer: "Among the very first",
    harder: ["Siyar 1/25: kana mimman ____ ila al-Islam: when?", "At the Treaty of Hudaybiyah", "After the Trench", "In the year 8"],
    expert: ["Adh-Dhahabi on the time Talhah came to Islam?", "After Uhud", "After Khaybar", "At Tabuk"],
    superHard: ["Sabaqa ila al-Islam: when did Talhah enter Islam?", "After the hijrah", "At the farewell Hajj", "With the Thaqif delegation"],
    extreme: ["Talhah's place in the order of those who believed?", "Among the last", "After the Ansar", "With the people of Ta'if"]
  },
  "What happened to Talhah in Makkah for his faith?": {
    answer: "He was harmed for Allah",
    harder: ["Siyar 1/25: wa ____ fi Allah: what happened to him?", "He was made a judge", "He was paid", "He was honoured by Quraysh"],
    expert: ["Before his hijrah, what did Talhah face for Islam?", "He was crowned", "He was given a palace", "He was welcomed"],
    superHard: ["Udhiya fillah: what is said of Talhah in Makkah?", "He was rewarded by the chiefs", "He was made a guard of the Ka'bah", "He was left in peace"],
    extreme: ["What came to the early Muslim Talhah before he left Makkah?", "A trade fortune from Quraysh", "Rule over Taym", "A seat in Dar an-Nadwah"]
  },
  "What did Talhah do after being harmed in Makkah?": {
    answer: "He made hijrah",
    harder: ["Siyar 1/25: wa udhiya fillah, thumma ____: then what?", "He returned to idols", "He stayed silent for ever", "He went to Persia"],
    expert: ["Harmed for Allah, Talhah then did what?", "He moved to Iraq", "He left the religion", "He became a hermit"],
    superHard: ["Thumma hajara: what did Talhah do next?", "He went to China", "He hid among the Romans", "He joined Quraysh again"],
    extreme: ["Talhah's step after the harm of Makkah, in adh-Dhahabi's words?", "He sailed to India", "He moved to Egypt", "He stayed in Ta'if"]
  },
  "Talhah came to Islam only after Makkah was opened.": {
    answer: "False",
    harder: "Siyar 1/25: Talhah was among the last of Quraysh to accept Islam.",
    expert: "Talhah's Islam came only after the conquest of Makkah.",
    superHard: "The Taymi Talhah waited until the Fath to believe.",
    extreme: "Talhah entered Islam in the year 8, with the people of Makkah."
  },
  "Where was the man with untidy hair from?": {
    answer: "Najd",
    harder: ["Bukhari 46: rajul min ahl ____: where was he from?", "Ta'if", "Bahrain", "Oman"],
    expert: ["Talhah tells of a man with a loud voice from where?", "Tihamah", "Khaybar", "Yamamah's coast"],
    superHard: ["The man who asked what Islam asked of him came from where?", "Iraq", "Egypt", "Sham"],
    extreme: ["Thai'r ar-ra's: the man with untidy hair was from which land?", "Hadramawt", "Madinah", "Makkah"]
  },
  "Which prayers did he ﷺ tell the man from Najd he must pray?": {
    answer: "Five prayers a day and night",
    harder: ["Bukhari 46: khams salawat fil-yawm wal-laylah: how many?", "Three prayers a day", "Seven prayers a day", "One prayer a day"],
    expert: ["The first duty he ﷺ named for the man from Najd?", "Only night prayer", "Two prayers at the ends of day", "Six prayers a day"],
    superHard: ["Is there more prayer for me? the man asked, after which number?", "Eight prayers a day", "Four prayers a day", "Twelve prayers a day"],
    extreme: ["The prayer due from the man with untidy hair?", "Only Jumu'ah", "Only Fajr and Isha", "Fifty prayers a day"]
  },
  "Who tells the hadith of the man from Najd?": {
    answer: "Talhah ibn Ubaydillah",
    harder: ["Bukhari 46: from whom is the hadith of the man from Najd?", "Az-Zubayr", "Abdur-Rahman ibn Awf", "Abu Ubaydah"],
    expert: ["Which of the ten heard the man from Najd ask about Islam?", "Sa'id ibn Zayd", "Uthman", "Ali"],
    superHard: ["The Taymi who narrates aflaha in sadaq?", "Abu Bakr", "Mu'adh", "Bilal"],
    extreme: ["Which Companion said: we heard his voice but could not understand him?", "Ibn Umar", "Abu Sa'id", "Jabir"]
  },
  "He ﷺ said the man from Najd would succeed if he was truthful.": {
    answer: "True",
    harder: "Bukhari 46: aflaha in sadaq, he ﷺ said of the man from Najd.",
    expert: "The man would be successful if what he said was true, he ﷺ said.",
    superHard: "Doing no more and no less, the man from Najd would succeed if truthful.",
    extreme: "Talhah heard him ﷺ promise success to the truthful man from Najd."
  },
  "Why was Talhah not at the Battle of Badr?": {
    answer: "He was away trading in Sham",
    harder: ["Siyar 1/25: ghaba an Badr fi ____: why?", "He was sick with fever", "He was guarding the women", "He was in Yemen"],
    expert: ["Talhah's absence from Badr came from what journey?", "Hajj in Makkah", "A visit to Abyssinia", "A raid on Khaybar"],
    superHard: ["Fi tijarah lahu bish-Sham: what does it explain?", "His Islam", "His wealth from Iraq", "His hijrah"],
    extreme: ["What kept the walking martyr from the first great battle?", "A wedding", "An injury from Uhud", "Fear of Quraysh"]
  },
  "How did Talhah feel about missing Badr?": {
    answer: "He was pained by it",
    harder: ["Siyar 1/25: wa ta'allama li-ghaybatih: how did he feel?", "He was relieved", "He laughed it off", "He forgot it"],
    expert: ["Away in Sham during Badr, Talhah felt what?", "Proud", "Angry with the Ansar", "Pleased with his profit"],
    superHard: ["Ta'allama: Talhah's feeling about the day he missed?", "Glad", "Indifferent", "Jealous of Quraysh"],
    extreme: ["Adh-Dhahabi on Talhah's heart over Badr?", "He was happy to be away", "He blamed the Prophet ﷺ", "He did not hear of it"]
  },
  "What did he ﷺ give Talhah though he missed Badr?": {
    answer: "His share and his reward",
    harder: ["Siyar 1/25: daraba lahu bi-sahmihi wa ____: what?", "A sword", "A slave", "A horse"],
    expert: ["Away in Sham, Talhah still received what from Badr?", "Only a letter", "A banner", "Nothing"],
    superHard: ["Sahmuhu wa ajruhu: what did Talhah get for Badr?", "A house in Madinah", "Command of Uhud", "A wife"],
    extreme: ["The gift that counted Talhah with the people of Badr?", "A camel", "A coat of mail", "Land in Khaybar"]
  },
  "Talhah was given a share of Badr though he was not there.": {
    answer: "True",
    harder: "Siyar 1/25: he ﷺ gave Talhah his share and reward for Badr.",
    expert: "Though trading in Sham, Talhah was counted a share of Badr.",
    superHard: "Daraba lahu bi-sahmih: Talhah got a Badr share while away.",
    extreme: "The absent Talhah received both share and reward of Badr."
  },
  "How many coats of mail did he ﷺ wear at Uhud?": {
    answer: "Two",
    harder: ["Tirmidhi 3738: alayhi dir'an: how many coats of mail?", "Four", "Five", "Seven"],
    expert: ["Az-Zubayr counted his ﷺ armour at Uhud: how many coats?", "Six", "Ten", "Eight"],
    superHard: ["Weighed down by armour at the rock, he ﷺ wore how many coats?", "Three", "Nine", "Twelve"],
    extreme: ["The coats of mail that made the rock hard to climb: how many?", "One only", "None", "Eleven"]
  },
  "What did Talhah do when he ﷺ could not climb the rock?": {
    answer: "Crouched and lifted him up",
    harder: ["Tirmidhi 3738: fa-aq'ada Talhah tahtahu: what did Talhah do?", "Cut steps in the rock", "Fetched a camel", "Called the Ansar"],
    expert: ["Az-Zubayr: how did he ﷺ get onto the rock at Uhud?", "He jumped up alone", "Others pulled him with cloth", "He was carried by Sa'd"],
    superHard: ["The service that made it binding for Talhah at Uhud?", "Carrying water", "Holding the banner", "Guarding the pass"],
    extreme: ["What did Talhah do beneath the rock for him ﷺ?", "Hid from the enemy", "Dug a trench", "Rested"]
  },
  "What did he ﷺ say of Talhah after the rock?": {
    answer: "Talhah has made it binding",
    harder: ["Tirmidhi 3738: what did he ﷺ say once seated on the rock?", "Talhah is my deputy", "Talhah, guard the pass", "Talhah, bring water"],
    expert: ["Awjaba Talhah: his words ﷺ after which deed?", "After a long sermon", "After a trade deal", "After a poem"],
    superHard: ["His words ﷺ about Talhah, sitting on the boulder?", "Talhah is the finest rider", "Talhah, go to Makkah", "Talhah is a judge"],
    extreme: ["What became binding for Talhah, he ﷺ said, at the rock?", "Talhah is the richest", "Talhah must lead Hajj", "Talhah must marry"]
  },
  "Who told of Talhah lifting him ﷺ onto the rock?": {
    answer: "Az-Zubayr",
    harder: ["Tirmidhi 3738: whose report is the boulder of Uhud?", "Abu Ubaydah", "Uthman", "Bilal"],
    expert: ["Which cousin of his ﷺ tells of the rock at Uhud?", "Ja'far", "Ibn Abbas", "Ali"],
    superHard: ["Abdullah ibn az-Zubayr heard the rock story from whom?", "His mother Asma", "His aunt Aishah", "His grandfather Abu Bakr"],
    extreme: ["Which of the ten narrates that awjaba Talhah?", "Abu Bakr", "Sa'id ibn Zayd", "Umar"]
  },
  "How many men were with him ﷺ when the people fled at Uhud?": {
    answer: "Twelve",
    harder: ["Nasa'i 3149: fi ithnay ashar rajulan: how many?", "Seventy", "Three hundred", "Seven"],
    expert: ["When the people turned at Uhud, he ﷺ stood with how many?", "Fifty", "Thirty", "Five"],
    superHard: ["Talhah and the Ansar with him ﷺ numbered how many?", "Twenty", "Eighty", "Sixty"],
    extreme: ["Jabir counts the men left by him ﷺ: how many?", "A thousand", "Fifteen", "Nine"]
  },
  "What did Talhah say each time he ﷺ asked: who will face them?": {
    answer: "I will",
    harder: ["Nasa'i 3149: man lil-qawm? What did Talhah say?", "Send Sa'd", "Wait", "Let us go up"],
    expert: ["Talhah's answer to: who will face the people?", "Not yet", "Ask Ali", "We are too few"],
    superHard: ["Talhah's reply each time he ﷺ called out at Uhud?", "Ask the archers", "I cannot", "Who is left?"],
    extreme: ["The one word of Talhah answering his call ﷺ at Uhud?", "Retreat", "Hide", "Pray"]
  },
  "What happened to Talhah's fingers as he fought?": {
    answer: "They were cut",
    harder: ["Siyar 1/27: hatta qutti'at asabi'uh: what happened?", "They grew numb with cold", "They were tied", "They held a banner"],
    expert: ["Fighting as the eleven had fought, Talhah's fingers were what?", "Burned by fire", "Unhurt", "Broken by a fall"],
    superHard: ["The wound that made Talhah cry hass at Uhud?", "A wound to his foot", "An arrow in the eye", "A stone to the head"],
    extreme: ["Talhah's fingers at the end of the fight of the eleven?", "Healed at once", "Wrapped in gold", "Full of arrows held"]
  },
  "Had Talhah said Bismillah, he ﷺ said the angels would have lifted him.": {
    answer: "True",
    harder: "Nasa'i 3149: had Talhah said Bismillah, the angels would have lifted him.",
    expert: "Law qulta bismillah: angels would have raised Talhah as people watched.",
    superHard: "Talhah said hass; Bismillah would have had him lifted by angels.",
    extreme: "Siyar 1/27: the angels would have lifted Talhah had he said Bismillah."
  },
  "He ﷺ said whoever wants to see a walking martyr should look at whom?": {
    answer: "Talhah ibn Ubaydillah",
    harder: ["Tirmidhi 3739: fal-yanzur ila ____: at whom?", "Abdullah ibn Jahsh", "Hanzalah", "Ja'far"],
    expert: ["Shahid yamshi: the living martyr he ﷺ named?", "Zayd ibn Harithah", "Abu Dujanah", "Khubayb"],
    superHard: ["Jabir: which man was a martyr walking on the earth?", "Anas ibn an-Nadr", "Sa'd ibn ar-Rabi", "Amr ibn al-Jamuh"],
    extreme: ["Whom did he ﷺ call a martyr walking on his feet?", "Umayr ibn al-Humam", "Mus'ab ibn Umayr", "Hamzah"]
  },
  "What did he ﷺ call Talhah while Talhah was still alive?": {
    answer: "A martyr walking on the earth",
    harder: ["Tirmidhi 3739: shahid ____ ala wajh al-ard: how?", "A king on his throne", "A guard at the gate", "A guest in the mosque"],
    expert: ["The title he ﷺ gave the living Talhah?", "The lion of Allah", "The trusted one of the Ummah", "The disciple"],
    superHard: ["What could people see, he ﷺ said, by looking at Talhah?", "The richest of Quraysh", "The best reciter", "A poet of Taym"],
    extreme: ["Jabir: Talhah walking on the earth was called what?", "A scholar of Madinah", "The sword of Islam", "The door of knowledge"]
  },
  "Who told the hadith of the walking martyr?": {
    answer: "Jabir ibn Abdullah",
    harder: ["Tirmidhi 3739: from which Ansari is the walking martyr hadith?", "Anas ibn Malik", "Abu Ayyub", "Ubayy ibn Ka'b"],
    expert: ["Which son of Abdullah narrated the walking martyr hadith?", "Ibn Umar", "Ibn Abbas", "Ibn Mas'ud"],
    superHard: ["The narrator of both the eleven at Uhud and the walking martyr?", "Abu Sa'id", "Sahl ibn Sa'd", "Abu Talhah"],
    extreme: ["Jabir ibn whom told of the martyr walking on the earth?", "Jabir ibn Samurah", "Jabir ibn Atik", "Jabir ibn Sakhr"]
  },
  "Talhah had already died when he ﷺ called him a walking martyr.": {
    answer: "False",
    harder: "Tirmidhi 3739: Talhah was in his grave when he ﷺ spoke of him.",
    expert: "The walking martyr hadith was said after Talhah had died.",
    superHard: "Shahid yamshi was said over Talhah's body after Uhud.",
    extreme: "He ﷺ called Talhah a walking martyr at his funeral."
  },
  "Why did the Companions send a Bedouin to ask the question?": {
    answer: "They held him ﷺ in great awe",
    harder: ["Tirmidhi 3742: la yajtari'una ala mas'alatih: why not ask?", "They were angry with him", "They were far away", "They had no time"],
    expert: ["Why did the Bedouin ask, not the Companions?", "The Bedouin was his relative", "They were fasting", "They were in battle"],
    superHard: ["Yuwaqqirunahu wa yahabunahu: what kept them from asking?", "They were shy of the Bedouin", "They feared Quraysh", "They were busy trading"],
    extreme: ["Talhah explains why others did not ask him ﷺ about the vow. Why?", "They had already asked", "It was forbidden to ask", "They did not care"]
  },
  "What colour was Talhah wearing when he came into the mosque?": {
    answer: "Green",
    harder: ["Tirmidhi 3742: wa alayya thiyab ____: what colour?", "Yellow", "Blue", "Grey"],
    expert: ["Talhah at the mosque door: his clothes were what colour?", "Black", "Brown", "Purple"],
    superHard: ["Khudr: the colour of Talhah's garment that day?", "Red", "White", "Orange"],
    extreme: ["The colour on the man he ﷺ called one who fulfilled his vow?", "Striped", "Gold", "Pink"]
  },
  "Pointing at Talhah, what did he ﷺ say to the Bedouin?": {
    answer: "This is one who fulfilled his vow",
    harder: ["Tirmidhi 3742: hadha mimman ____: what?", "This one is my scribe", "This one is my neighbour", "This one is from Najd"],
    expert: ["Which words did the Bedouin hear about the man in green?", "This is the best of Quraysh", "This man will lead you", "This is your answer: go home"],
    superHard: ["The answer he ﷺ gave by pointing to Talhah at the door?", "This is a poet", "This is a trader", "This is my brother"],
    extreme: ["Seeing Talhah in green, he ﷺ told the Bedouin what?", "He is late", "He is rich", "He is from Taym"]
  },
  "He ﷺ answered the Bedouin the first time he asked.": {
    answer: "False",
    harder: "Tirmidhi 3742: he ﷺ answered the Bedouin's first question at once.",
    expert: "The Bedouin was answered straight away about who fulfilled his vow.",
    superHard: "He ﷺ never turned from the Bedouin who asked about the vow.",
    extreme: "Talhah: the Bedouin asked once and was answered at once."
  },
  "In Talhah's dream, who entered Paradise first?": {
    answer: "The one who died later",
    harder: ["Ibn Majah 3925: who was let in first at the gate?", "The one who strove harder", "The older of the two", "The one from Quraysh"],
    expert: ["Talhah saw two men of Bali at Paradise. Which went in first?", "The one killed in battle", "The richer one", "Neither, both waited"],
    superHard: ["The surprise of Talhah's dream: who came before the martyr?", "Talhah himself", "A man of Makkah", "An angel"],
    extreme: ["Of the two men of Bali, who was admitted before the other?", "The first to become Muslim", "The one with more children", "The better rider"]
  },
  "How much longer did the second man live after the martyr?": {
    answer: "A year",
    harder: ["Ibn Majah 3925: makatha ba'dahu ____: how long?", "Two days", "Twenty years", "Three months"],
    expert: ["The man of Bali who outlived the martyr: by how long?", "Forty days", "Five years", "A single night"],
    superHard: ["Did he not stay behind for how long, he ﷺ asked?", "A decade", "Six months", "Seven years"],
    extreme: ["Between the two deaths of the men of Bali, how much time?", "Ten days", "Half a year", "Fifty years"]
  },
  "What did he ﷺ say raised the second man?": {
    answer: "He fasted a Ramadan and prayed",
    harder: ["Ibn Majah 3925: adraka Ramadan fa-sama: what raised him?", "He gave more gold", "He fought more", "He was from the Ansar"],
    expert: ["Why was the later man of Bali ahead, he ﷺ said?", "He made Hajj twice", "He freed slaves", "He built a mosque"],
    superHard: ["The extra year of the second man held what, he ﷺ asked?", "Only a long journey", "A long illness", "A trade journey"],
    extreme: ["What did the second man of Bali gain in his last year?", "Rule over his tribe", "A fortune", "A famous poem"]
  },
  "Talhah saw himself at the gate of Paradise in the dream.": {
    answer: "True",
    harder: "Ibn Majah 3925: in his dream Talhah stood at the gate of Paradise.",
    expert: "Talhah was told at the gate: go back, your time has not come.",
    superHard: "The dream of the two men of Bali put Talhah at Paradise's gate.",
    extreme: "At the gate of Paradise, Talhah watched the two men of Bali enter."
  },
  "What were the people doing to the date palms?": {
    answer: "Pollinating them",
    harder: ["Muslim 2361: yulaqqihunahu: what were they doing?", "Watering them", "Climbing for dates", "Counting them"],
    expert: ["Talhah passed with him ﷺ by people doing what to palms?", "Planting them", "Uprooting them", "Pruning them"],
    superHard: ["Joining male to female trees for more fruit is called what?", "Grafting the roots", "Harvesting", "Drying"],
    extreme: ["The work at the palms that he ﷺ thought did not help?", "Fencing them", "Selling them", "Burning old leaves"]
  },
  "What did he ﷺ say his first word on the palms was?": {
    answer: "Only his own opinion",
    harder: ["Muslim 2361: innama zanantu zannan: what was it?", "A Quranic order", "A sure command", "A hadith qudsi"],
    expert: ["How did he ﷺ describe his advice on pollination?", "A law for all time", "A word of Jibril", "A sign from Allah"],
    superHard: ["When the yield fell, he ﷺ called his first advice what?", "A test", "A mistake by the farmers", "A rule to keep"],
    extreme: ["Talhah heard him ﷺ call his palm advice what?", "A revelation", "A prophecy", "An order"]
  },
  "What must be taken from him ﷺ without doubt?": {
    answer: "What he says from Allah",
    harder: ["Muslim 2361: idha haddathtukum an Allah: what then?", "His farming advice", "His guess about trade", "His view of seasons"],
    expert: ["After the palms, which of his ﷺ words must be accepted?", "Only what he says in Ramadan", "Nothing he says", "Only his advice on dates"],
    superHard: ["Fa-khudhu bihi: take what from him ﷺ?", "Every opinion on worldly work", "His guesses", "His jokes"],
    extreme: ["He ﷺ never lies about Allah, so what must you take?", "His view on pollen", "Only his guesses", "Nothing from him"]
  },
  "Talhah was with him ﷺ when he passed the date palms.": {
    answer: "True",
    harder: "Muslim 2361: Talhah walked with him ﷺ past the palm pollinators.",
    expert: "Talhah heard the palm words because he was there with him ﷺ.",
    superHard: "Marartu ma'a rasul Allah ﷺ: Talhah was present at the palms.",
    extreme: "Talhah tells of the palms as one who walked there with him ﷺ."
  },
  "How high did he ﷺ say a sutrah in front of you should be?": {
    answer: "Like the back of a saddle",
    harder: ["Muslim 499a: mithl mu'akhirat ar-rahl: what height?", "As high as the knee of a camel", "A hand span", "A spear's length"],
    expert: ["What did he ﷺ liken the sutrah to, Talhah reports?", "A door", "A tent pole", "A book"],
    superHard: ["Talhah's hadith gives the sutrah the size of what?", "A mountain", "A horse", "A minbar"],
    extreme: ["The measure for what is put in front of the one praying?", "A full wall", "A rope", "A row of men"]
  },
  "With a sutrah in place, what about those who pass beyond it?": {
    answer: "Do not mind them",
    harder: ["Muslim 499a: wa la yubali man marra wara'ah: meaning?", "Pray again", "Push them back", "Shorten the prayer"],
    expert: ["Animals moving in front: what did he ﷺ say if a sutrah is there?", "Stop and wait", "Move to the house", "Break the prayer"],
    superHard: ["Beyond a saddle-high sutrah, people passing do what to your prayer?", "Cancel it", "Halve its reward", "Make it need sajdah"],
    extreme: ["Talhah's hadith: the passer beyond the sutrah matters how much?", "A great deal", "He must be fined", "He breaks the prayer"]
  },
  "Who narrated the hadith of the saddle-back sutrah?": {
    answer: "Talhah ibn Ubaydillah",
    harder: ["Muslim 499a: Musa reports it from his father: who?", "Sa'd ibn Abi Waqqas", "Abu Juhayfah", "Ibn Umar"],
    expert: ["Which of the ten taught the saddle-back sutrah?", "Uthman", "Abdur-Rahman ibn Awf", "Abu Ubaydah"],
    superHard: ["The father of Musa who narrated the sutrah hadith?", "Bilal", "Abu Musa", "Abu Dharr"],
    extreme: ["Which Taymi Companion narrated: like the back of a saddle?", "Abu Bakr", "Mu'awiyah", "Abdullah ibn Mas'ud"]
  },
  "A sutrah is placed in front of the one praying.": {
    answer: "True",
    harder: "Muslim 499a: the saddle-high sutrah goes in front of the one praying.",
    expert: "Talhah's hadith: put something like a saddle back before you, then pray.",
    superHard: "The sutrah stands ahead of the one praying, not behind him.",
    extreme: "Before the one praying goes a sutrah, like the back of a saddle."
  },
  "What did Talhah and the others ask him ﷺ?": {
    answer: "How to send salah on him",
    harder: ["Nasa'i 1290: kayfa nusalli alayk? What was asked?", "How to pray Witr", "How to pray at night", "How to fast"],
    expert: ["Talhah's question taught the words of what?", "The adhan", "Wudu", "The Eid khutbah"],
    superHard: ["Musa ibn Talhah's father asked about what?", "How to make Hajj", "How to divide zakat", "How to bury the dead"],
    extreme: ["Kayfa nusalli alayka: their question was about what?", "The prayer of fear", "The eclipse prayer", "Funeral rows"]
  },
  "The salah on him ﷺ is likened to the salah on whose family?": {
    answer: "Ibrahim's",
    harder: ["Nasa'i 1290: kama sallayta ala Al ____: whose?", "Ya'qub's", "Dawud's", "Sulayman's"],
    expert: ["The family named as the pattern in the salah on him ﷺ?", "Ismail's", "Yusuf's", "Harun's"],
    superHard: ["As You blessed the family of whom, among the worlds?", "Imran's", "Ishaq's", "Ayyub's"],
    extreme: ["The prophet whose family the Ibrahimi salah names?", "Yunus's", "Idris's", "Lut's"]
  },
  "How does the salah on him ﷺ end?": {
    answer: "You are Praised and Glorious",
    harder: ["Nasa'i 1290: innaka ____ majid: how does it end?", "You are the Most Merciful", "You are the Mighty", "You are the Wise"],
    expert: ["Hamidun majid closes which words, Talhah reports?", "You are the Provider", "You are Near", "You are Most High"],
    superHard: ["The last words of the salah taught to Talhah?", "You are the Creator", "You are the Judge", "You are the Last"],
    extreme: ["Which names of Allah end the salah on him ﷺ?", "Ar-Rahman ar-Rahim", "Al-Aziz al-Hakim", "As-Sami al-Alim"]
  },
  "The salah on him ﷺ asks blessings for his family too.": {
    answer: "True",
    harder: "Nasa'i 1290: wa ala Al Muhammad: his family is in the salah.",
    expert: "Talhah's hadith: send salah on Muhammad and the family of Muhammad.",
    superHard: "The salah taught to Talhah names the family of Muhammad ﷺ as well.",
    extreme: "Bless Muhammad and the family of Muhammad, said the taught salah."
  },
  "Why was Talhah heavy-hearted that day?": {
    answer: "Wealth he had worried him",
    harder: ["Siyar 1/32: malun indi qad ghammani: what worried him?", "A quarrel at home", "A debt he owed", "News of war"],
    expert: ["Su'da found Talhah troubled. What was the cause?", "His wife had upset him", "He was ill with fever", "He had lost his trade"],
    superHard: ["La wallahi: Talhah denied his family upset him. What did?", "A dream", "A letter from Sham", "A broken promise"],
    extreme: ["The worry Talhah told his wife about that day?", "A lost camel", "A sick son", "A long journey"]
  },
  "What did Su'da tell Talhah to do with the wealth?": {
    answer: "Give it to his people",
    harder: ["Siyar 1/32: alayka bi-qawmik: what did she advise?", "Hide it", "Lend it with interest", "Spend it on a palace"],
    expert: ["His wife's cure for the wealth that troubled Talhah?", "Bury it in the house", "Send it to Sham", "Save it for Hajj"],
    superHard: ["Su'da bint Awf told her husband to do what?", "Buy more land", "Give it to the caliph", "Keep it for her"],
    extreme: ["How did Su'da answer: wealth I have has worried me?", "Lock it away", "Trade with it", "Leave it to your sons"]
  },
  "How much did Talhah give his people that day?": {
    answer: "Four hundred thousand",
    harder: ["Siyar 1/32: arba' mi'at alf: how much did he give?", "Forty thousand", "Four hundred", "Four thousand"],
    expert: ["The keeper told Su'da how much Talhah shared out?", "Fourteen thousand", "Four million", "Forty"],
    superHard: ["Talhah's gift to his people, in the keeper's count?", "A hundred thousand", "Seven hundred", "One thousand"],
    extreme: ["What sum left Talhah's house when his people came?", "Ten thousand", "Three hundred", "Two thousand"]
  },
  "Talhah kept the wealth that worried him.": {
    answer: "False",
    harder: "Siyar 1/32: Talhah locked away the wealth that worried him.",
    expert: "Su'da's advice was ignored, and Talhah kept the wealth.",
    superHard: "Talhah's people were not called, and the wealth stayed with him.",
    extreme: "The keeper said Talhah gave nothing away that day."
  },
  "Whom did Talhah travel with to al-Jabiyah?": {
    answer: "Umar",
    harder: ["Siyar 1/25: kana ma'a ____ lamma qadima al-Jabiyah: whom?", "Abu Ubaydah", "Mu'awiyah", "Amr ibn al-As"],
    expert: ["Ibn Asakir: Talhah came to al-Jabiyah with which caliph?", "Abu Bakr", "Uthman", "Ali"],
    superHard: ["Which leader put Talhah over the Muhajirun in Sham?", "Khalid ibn al-Walid", "Yazid ibn Abi Sufyan", "Sa'd"],
    extreme: ["The ruler Talhah accompanied to al-Jabiyah?", "Abu Bakr", "Hamzah", "Ja'far"]
  },
  "Over whom did Umar put Talhah at al-Jabiyah?": {
    answer: "The Muhajirun",
    harder: ["Siyar 1/25: wa ja'alahu ala al-____: over whom?", "The Bedouins", "The archers", "The scouts"],
    expert: ["At al-Jabiyah, Umar made Talhah head of which group?", "The people of Sham", "The Romans", "The cavalry"],
    superHard: ["Umar trusted Talhah with which group on that journey?", "The Ansar", "The treasury guards", "The camels"],
    extreme: ["Ibn Asakir: the group Talhah led at al-Jabiyah?", "The women", "The judges", "The Banu Taym only"]
  },
  "In which land is al-Jabiyah?": {
    answer: "Sham",
    harder: ["Umar came to al-Jabiyah with Talhah. Which land was it in?", "Persia", "Hijaz", "Bahrain"],
    expert: ["Talhah traded in Sham before Badr. Al-Jabiyah lies in which land?", "Najd", "Oman", "Abyssinia"],
    superHard: ["Al-Jabiyah, where Umar placed Talhah over the Muhajirun, is where?", "Khurasan", "Sudan", "Tihamah"],
    extreme: ["The land of al-Jabiyah, near the Golan?", "Yamamah", "Hadramawt", "Iraq"]
  },
  "Umar trusted Talhah to lead the Muhajirun on his journey.": {
    answer: "True",
    harder: "Siyar 1/25: Umar made Talhah head of the Muhajirun at al-Jabiyah.",
    expert: "Ibn Asakir: at al-Jabiyah Talhah was over the Muhajirun.",
    superHard: "On Umar's journey to Sham, Talhah led the Muhajirun.",
    extreme: "Ja'alahu ala al-muhajirin: Umar's trust in Talhah."
  },
  "How many did Umar name to choose the next caliph?": {
    answer: "Six",
    harder: ["Bukhari 3700: Talhah was one of how many named by Umar?", "Three", "Seven", "Twelve"],
    expert: ["The shura in which Talhah sat had how many members?", "Four", "Five", "Nine"],
    superHard: ["Ali, Uthman, az-Zubayr, Talhah, Sa'd and Abdur-Rahman: how many?", "Eight", "Two", "Ten"],
    extreme: ["Umar left the choice to how many, Talhah among them?", "Twenty", "Seventy", "One"]
  },
  "To whom did Talhah give his right in the shura?": {
    answer: "Uthman",
    harder: ["Bukhari 3700: ja'altu amri ila ____: whom did Talhah name?", "Abdur-Rahman", "Umar's son", "Abu Ubaydah"],
    expert: ["Az-Zubayr named Ali. Talhah named whom?", "Az-Zubayr", "Ali", "Sa'd"],
    superHard: ["Talhah passed his right in the shura to which Umawi?", "Mu'awiyah", "Marwan", "Sa'id ibn al-As"],
    extreme: ["Which man did Talhah back among the six?", "Talhah himself", "Ibn Umar", "Abu Musa"]
  },
  "Who became caliph after the six had chosen?": {
    answer: "Uthman",
    harder: ["Bukhari 3700: whom did the shura of six choose?", "Abdur-Rahman", "Ali", "Az-Zubayr"],
    expert: ["The caliph Talhah backed, and who was chosen?", "Talhah", "Sa'd", "Abu Ubaydah"],
    superHard: ["After Umar, the shura that included Talhah chose whom?", "Ibn Umar", "Abu Musa", "Mu'adh"],
    extreme: ["Which of the six was given the pledge after Umar?", "Sa'id ibn Zayd", "Abbas", "Abu Hurairah"]
  },
  "Talhah was one of the six of the shura.": {
    answer: "True",
    harder: "Bukhari 3700: Umar named Talhah among the six of the shura.",
    expert: "Among the six named by Umar for the shura was Talhah.",
    superHard: "Talhah sat in the shura of six and gave his right to Uthman.",
    extreme: "The six of the shura included Talhah ibn Ubaydillah."
  },
  "Which of these sons narrated from Talhah?": {
    answer: "Musa",
    harder: ["Siyar 1/24: haddatha anhu banuhu Yahya wa ____ wa Isa: who?", "Mus'ab", "Umar", "Ishaq"],
    expert: ["Which son of Talhah narrated the date palms and the sutrah?", "Amir", "Ibrahim", "Muhammad"],
    superHard: ["Talhah's son who visited Mu'awiyah and heard of the vow?", "Ali", "Hamzah", "Ja'far"],
    extreme: ["Which son tells from Talhah the hadith of the palms?", "Abdullah", "Zayd", "Hasan"]
  },
  "Which Tabi'i who saw Talhah's hand also narrated from him?": {
    answer: "Qays ibn Abi Hazim",
    harder: ["Siyar 1/24: Qays ibn ____ narrated from Talhah: whose son?", "Qays ibn Sa'd", "Qays ibn Ubad", "Qays ibn al-Harith"],
    expert: ["Bukhari 3724's narrator, who saw the shielding hand, also narrated from him?", "Abu Wa'il", "Masruq", "Alqamah"],
    superHard: ["The Kufan who saw Talhah's paralysed hand?", "Ash-Sha'bi", "Al-Aswad", "Shurayh"],
    extreme: ["Which student of Talhah saw the hand that shielded him ﷺ?", "Ata ibn Abi Rabah", "Mujahid", "Ikrimah"]
  },
  "Which leader of Banu Tamim narrated from Talhah?": {
    answer: "Al-Ahnaf ibn Qays",
    harder: ["Siyar 1/24: al-Ahnaf ibn ____ at-Tamimi narrated from Talhah: whose son?", "Al-Ahnaf ibn Hilal", "Al-Ahnaf ibn Amr", "Al-Ahnaf ibn Zayd"],
    expert: ["The Tamimi chief famed for patience who narrated from Talhah?", "Sa'sa'ah ibn Najiyah", "Hajib ibn Zurarah", "Utarid ibn Hajib"],
    superHard: ["At-Tamimi among Talhah's narrators: who?", "Muhammad ibn Sirin", "Al-Hasan al-Basri", "Qatadah"],
    extreme: ["Which Basran leader is among those who narrated from Talhah?", "Ziyad ibn Abihi", "Al-Hajjaj", "Al-Muhallab"]
  },
  "Three of Talhah's sons passed on his hadith.": {
    answer: "True",
    harder: "Siyar 1/24: Yahya, Musa and Isa, sons of Talhah, narrated from him.",
    expert: "Adh-Dhahabi names three sons who narrated from Talhah.",
    superHard: "Banuhu Yahya wa Musa wa Isa: three sons passed on Talhah's hadith.",
    extreme: "Talhah's hadith reached us through three of his sons, among others."
  },
  "How many of Talhah's hadith are in Baqi's Musnad?": {
    answer: "Thirty-eight",
    harder: ["Siyar 1/24: thamaniyah wa thalathun hadithan: how many?", "Eighty-three", "Eighteen", "Three hundred"],
    expert: ["Baqi ibn Makhlad's Musnad holds how many of Talhah's hadith?", "Twenty-eight", "Forty-eight", "Ninety"],
    superHard: ["With repeats, Talhah's hadith in the Musnad of Baqi number?", "Seventy", "Three", "Two hundred and seventy"],
    extreme: ["Talhah's count in Baqi's Musnad, by adh-Dhahabi?", "Fifteen", "A thousand", "Fifty-three"]
  },
  "How many of Talhah's hadith are agreed upon by both Sahihs?": {
    answer: "Two",
    harder: ["Siyar 1/24: lahu hadithan muttafaq alayhima: how many?", "Five", "Twelve", "Thirty"],
    expert: ["Talhah's hadith in both Bukhari and Muslim number how many?", "Seven", "Eighteen", "One hundred"],
    superHard: ["Muttafaq alayh: how many of Talhah's hadith are so?", "Six", "Eleven", "Forty"],
    extreme: ["Both Sahihs agree on how many of Talhah's hadith?", "Nine", "Twenty-five", "Fifty"]
  },
  "How many of Talhah's hadith are in Muslim alone?": {
    answer: "Three",
    harder: ["Siyar 1/24: wa Muslim bi-thalathah: how many?", "Seven", "Twelve", "Fifteen"],
    expert: ["Muslim alone has how many of Talhah's hadith?", "Eight", "Twenty", "Thirteen"],
    superHard: ["Beyond the two agreed, Muslim adds how many of Talhah's?", "Thirty-eight", "Sixty", "Ten"],
    extreme: ["The count of Talhah's hadith found only in Sahih Muslim?", "Five", "Nineteen", "Forty"]
  },
  "Bukhari alone has two hadith of Talhah.": {
    answer: "True",
    harder: "Siyar 1/24: infarada lahu al-Bukhari bi-hadithayn.",
    expert: "Two of Talhah's hadith are in Sahih al-Bukhari alone.",
    superHard: "Adh-Dhahabi: Bukhari has two hadith of Talhah that Muslim lacks.",
    extreme: "Talhah's hadith only in Bukhari: two."
  },
  "Who was the best of Talhah's children, says adh-Dhahabi?": {
    answer: "Muhammad as-Sajjad",
    harder: ["Siyar 1/40: afdaluhum: ____: who?", "Imran", "Zakariyya", "Ya'qub"],
    expert: ["Talhah's noblest child, in adh-Dhahabi's view?", "Talhah ibn Talhah", "Ismail", "Ishaq"],
    superHard: ["Awlad nujaba': who was the best of Talhah's children?", "Umm Ishaq", "Aishah bint Talhah", "Salih"],
    extreme: ["Which of Talhah's sons was called as-Sajjad?", "Yahya", "Musa", "Isa"]
  },
  "What kind of young man was Muhammad as-Sajjad?": {
    answer: "A good worshipper of Allah",
    harder: ["Siyar 1/40: shabban, khayran, ____: what was he?", "A singer", "A warlord", "A merchant of Sham"],
    expert: ["Adh-Dhahabi on Talhah's son as-Sajjad: what was he like?", "A loud orator", "A wealthy landlord", "A sailor"],
    superHard: ["Qanitan lillah: what does it say of as-Sajjad?", "He loved horses", "He collected poems", "He lived in Persia"],
    extreme: ["The son of Talhah known for much prostration was what kind of youth?", "A careless youth", "A hunter", "A famous archer"]
  },
  "When was Muhammad as-Sajjad born?": {
    answer: "In the Prophet's ﷺ lifetime",
    harder: ["Siyar 1/40: wulida fi hayat ____: in whose lifetime?", "After the conquest of Iraq", "In the year 40", "In Mu'awiyah's rule"],
    expert: ["As-Sajjad, son of Talhah, was born when?", "After Uthman's caliphate", "In Basra in the year 50", "Before his father's Islam"],
    superHard: ["Talhah's son as-Sajjad first saw the world in whose time?", "Umar's caliphate", "Abu Bakr's last year", "The year of Jalula"],
    extreme: ["Talhah's son as-Sajjad was born in which time?", "In the year 20", "After Talhah died", "In the year 30"]
  },
  "As-Sajjad means the one who prostrates much.": {
    answer: "True",
    harder: "Siyar 1/40: Talhah's son Muhammad was called as-Sajjad for his sajdah.",
    expert: "The name as-Sajjad tells of a man who prostrated often.",
    superHard: "Muhammad ibn Talhah was known for much prostration: as-Sajjad.",
    extreme: "Sajjad comes from sajdah: Talhah's son prostrated much."
  },
  "In which year was Talhah martyred?": {
    answer: "The year 36",
    harder: ["Siyar 1/40: fi sanat sitt wa thalathin: which year?", "The year 63", "The year 26", "The year 46"],
    expert: ["Talhah, a martyr as he ﷺ foretold, died in which year?", "The year 23", "The year 40", "The year 55"],
    superHard: ["Sitt wa thalathun: the year of Talhah's death?", "The year 30", "The year 13", "The year 50"],
    extreme: ["Talhah died in which year after the hijrah?", "The year 20", "The year 56", "The year 11"]
  },
  "About how old was Talhah when he died?": {
    answer: "About sixty-two",
    harder: ["Siyar 1/40: ibn thintayn wa sittin: how old?", "About forty-two", "About seventy-two", "About eighty"],
    expert: ["Talhah's age at death, by adh-Dhahabi?", "About fifty", "About twenty-six", "About ninety-two"],
    superHard: ["The walking martyr reached about what age?", "About thirty-six", "About forty", "About a hundred"],
    extreme: ["Thintan wa sittun: Talhah's age when martyred?", "About fifty-two", "About eighty-two", "About seventy"]
  },
  "Where is Talhah's grave?": {
    answer: "Outside Basra",
    harder: ["Siyar 1/40: wa qabruhu bi-zahir ____: where?", "Kufa", "Madinah", "Damascus"],
    expert: ["Talhah, of Makkah and Madinah, lies buried near which city?", "Makkah", "Ta'if", "Jerusalem"],
    superHard: ["Bi-zahir al-Basrah: where does Talhah rest?", "Inside Makkah", "In al-Baqi", "At Uhud"],
    extreme: ["The burial place of Talhah, in adh-Dhahabi's words?", "Inside Kufa's mosque", "In Makkah's Mu'alla", "In Cairo"]
  },
  "He ﷺ had foretold that Talhah would be a martyr.": {
    answer: "True",
    harder: "Tirmidhi 3739: he ﷺ called the living Talhah a walking martyr.",
    expert: "On Hira he ﷺ said martyrs were on it, Talhah among them.",
    superHard: "Talhah's martyrdom was foretold by him ﷺ while Talhah lived.",
    extreme: "Muslim 2417: Hira held a prophet, a siddiq and martyrs, with Talhah."
  },
  // Az-Zubayr ibn al-Awwam. His life in order: Siyar A'lam an-Nubala 1/41-67 and the hadith.
  // Siyar 1/41-67 and the hadith: Az-Zubayr ibn al-Awwam from a boy with a sword to the martyr of the year 36.
  "Who was Az-Zubayr's mother?": {
    answer: "Safiyyah bint Abd al-Muttalib",
    harder: ["Siyar 1/41: ibn ammatihi ____: Az-Zubayr's mother?", "Khadijah bint Khuwaylid", "Fatimah bint al-Khattab", "Umm Habibah"],
    expert: ["Which aunt of the Prophet ﷺ was Az-Zubayr's mother?", "Arwa bint Abd al-Muttalib", "Atikah bint Abd al-Muttalib", "Barrah bint Abd al-Muttalib"],
    superHard: ["Hamzah's full sister and mother of the hawari?", "Halah bint Uhayb", "Lubabah bint al-Harith", "Hind bint Utbah"],
    extreme: ["Ibn Safiyyah: whom did that name point to?", "Asma bint Umays", "Sumayyah bint Khayyat", "Umm Sulaym"]
  },
  "What was Az-Zubayr's kunya?": {
    answer: "Abu Abdullah",
    harder: ["Siyar 1/41: Abu ____: Az-Zubayr's kunya?", "Abu Urwah", "Abu Mus'ab", "Abu Ja'far"],
    expert: ["Al-Abbas called the flag bearer at al-Hajun O Abu what?", "Abu Muhammad", "Abu Yahya", "Abu Ishaq"],
    superHard: ["The father of the first child born to the Muhajirun was called Abu what?", "Abu Hafs", "Abu Sulayman", "Abu Talhah"],
    extreme: ["The hawari's kunya, taken from his son Abdullah?", "Abu Khubayb", "Abu Bakr", "Abu Hamzah"]
  },
  "How was Az-Zubayr related to the Prophet ﷺ?": {
    answer: "He was the son of his aunt",
    harder: ["Siyar 1/41: Az-Zubayr was the Prophet's ﷺ what?", "He was his paternal uncle", "He was his wife's father", "He was his grandson"],
    expert: ["What tie of family did the hawari have to him ﷺ?", "He was his brother-in-milk", "He was his son-in-law", "He was his stepson"],
    superHard: ["The Ansari said of Az-Zubayr at the water: he is your ____?", "He was his uncle's son", "He was his sister's son", "He was his mother's brother"],
    extreme: ["Jabir: Az-Zubayr ibn ammati. What tie is that?", "He was his father's cousin", "He was his son", "He was his foster father"]
  },
  "Az-Zubayr was one of the six of the shura.": {
    answer: "True",
    harder: "Siyar 1/41: Az-Zubayr was one of the six people of the shura.",
    expert: "Umar named Az-Zubayr among the six to choose the caliph.",
    superHard: "In the shura, Az-Zubayr gave his right to Ali.",
    extreme: "Az-Zubayr was one of the six the Prophet ﷺ died pleased with."
  },
  "How old was Az-Zubayr when he became Muslim, says adh-Dhahabi?": {
    answer: "Sixteen",
    harder: ["Siyar 1/41: aslama wa huwa hadath, lahu ____: his age?", "Eleven", "Twenty-two", "Nineteen"],
    expert: ["Adh-Dhahabi's age for the young Az-Zubayr at Islam?", "Thirteen", "Twenty-four", "Seven"],
    superHard: ["Sitta ashrata sanah: Az-Zubayr's age at his Islam?", "Twelve", "Fourteen", "Twenty"],
    extreme: ["A youth of what age, adh-Dhahabi says, when Az-Zubayr believed?", "Eighteen", "Fifteen", "Twenty-one"]
  },
  "What age does Urwah give for Az-Zubayr's Islam?": {
    answer: "Eight",
    harder: ["Siyar 1/41: aslama az-Zubayr ibn ____ sinin, says Urwah?", "Twelve", "Sixteen", "Eighteen"],
    expert: ["His son Urwah's age for Az-Zubayr at Islam?", "Nineteen", "Five", "Fourteen"],
    superHard: ["Ibn thamani sinin: Urwah's age for his father's Islam?", "Ten", "Seventeen", "Twenty"],
    extreme: ["The youngest age given for Az-Zubayr's Islam, from Urwah?", "Four", "Six", "Eleven"]
  },
  "Who were born in the same year as Az-Zubayr, says Musa ibn Talhah?": {
    answer: "Ali, Talhah and Sa'd",
    harder: ["Siyar 1/44: idhar am wahid: who shared Az-Zubayr's birth year?", "Umar, Uthman and Ammar", "Abu Ubaydah, Mu'adh and Ubayy", "Khalid, Amr and Ikrimah"],
    expert: ["Musa ibn Talhah's four born in one year: Az-Zubayr and which three?", "Anas, Jabir and Ibn Abbas", "Abu Bakr, Bilal and Khabbab", "Usamah, Zayd and Ja'far"],
    superHard: ["Born the same year as the hawari, says Musa ibn Talhah?", "Abu Sufyan, Abbas and Hakim", "Salman, Abu Dharr and Suhayb", "Mus'ab, Hamzah and Arqam"],
    extreme: ["Which three shared Az-Zubayr's year of birth?", "Ibn Umar, Ibn Amr and Ibn Mas'ud", "Abu Musa, Abu Hurairah and Abu Ayyub", "Sa'id, Abdur-Rahman and Uthman"]
  },
  "At whose hands did Az-Zubayr become Muslim, says Ibn Ishaq?": {
    answer: "Abu Bakr",
    harder: ["Siyar 1/45: ala yad ____: who brought Az-Zubayr to Islam?", "Ali", "Khadijah", "Zayd ibn Harithah"],
    expert: ["Uthman, Talhah, Sa'd and Az-Zubayr believed through whom?", "Al-Arqam", "Mus'ab", "Bilal"],
    superHard: ["Whose invitation brought the hawari to Islam, says Ibn Ishaq?", "Umar", "Ja'far", "Abu Ubaydah"],
    extreme: ["Ibn Ishaq: the caller to Islam of five of the ten?", "Abdur-Rahman", "Sa'id ibn Zayd", "Hamzah"]
  },
  "Who tried to turn Az-Zubayr away from Islam with smoke?": {
    answer: "His uncle",
    harder: ["Siyar 1/44: kana ____ yu'alliquhu: who hung him up?", "His father", "His brother", "His cousin"],
    expert: ["Who smoked the young Az-Zubayr to turn him from Islam?", "His grandfather", "His mother Safiyyah", "His neighbour"],
    superHard: ["Which relative tried smoke on the young Muslim Az-Zubayr?", "His wife's father", "His son", "His teacher"],
    extreme: ["Yudakhkhinu alayh: who did this to Az-Zubayr?", "His master", "Abu Jahl's slave", "A Roman guard"]
  },
  "What did Az-Zubayr say under the smoke?": {
    answer: "I will never go back to disbelief",
    harder: ["Siyar 1/44: la arji'u ila ____ abadan: his words?", "I will think it over", "Leave me one night", "I will go to Abyssinia"],
    expert: ["Hung up in the smoke, the young Az-Zubayr's words?", "I will tell my mother", "I will pay you to stop", "I will keep quiet"],
    superHard: ["Az-Zubayr's answer to his uncle, as Urwah tells it?", "Give me a little time", "I will hide my faith", "Ask the Prophet ﷺ first"],
    extreme: ["The vow of the boy in the smoke?", "I will leave Makkah tonight", "I will fight you later", "I will ask Abu Bakr"]
  },
  "How old was Az-Zubayr at his hijrah, says Urwah?": {
    answer: "Eighteen",
    harder: ["Siyar 1/44: hajara az-Zubayr wa huwa ibn ____?", "Twenty-five", "Twelve", "Thirty-two"],
    expert: ["Thamani ashrata sanah: Az-Zubayr's age when he made hijrah?", "Fifteen", "Twenty-one", "Sixteen"],
    superHard: ["The age of Az-Zubayr when he left his home for Allah, says Urwah?", "Twenty", "Fourteen", "Twenty-eight"],
    extreme: ["Urwah's age for his father's hijrah?", "Nineteen", "Thirteen", "Twenty-four"]
  },
  "Az-Zubayr gave up Islam when his uncle smoked him.": {
    answer: "False",
    harder: "Siyar 1/44: the smoke made Az-Zubayr go back to disbelief.",
    expert: "Az-Zubayr left Islam for a while when his uncle hung him up.",
    superHard: "The uncle's smoke turned the young Az-Zubayr from his faith.",
    extreme: "Az-Zubayr told his uncle he would return to the old religion."
  },
  "What first does adh-Dhahabi give Az-Zubayr?": {
    answer: "First to draw a sword for Allah",
    harder: ["Siyar 1/41: awwal man ____ sayfahu: Az-Zubayr's first?", "First to pray in the Ka'bah", "First to buy a slave free", "First to call the adhan"],
    expert: ["Which first belongs to the boy who ran out with his sword?", "First to recite in the Haram", "First to reach Madinah", "First to fast Ramadan"],
    superHard: ["Adh-Dhahabi's first for the hawari of the Prophet ﷺ?", "First to give zakat", "First to write the Quran", "First to build a mosque"],
    extreme: ["Awwal man salla sayfahu fi sabil Allah: whose first?", "First of the Ansar to believe", "First to lead a raid", "First to free Bilal"]
  },
  "What rumour made the boy Az-Zubayr run out with his sword?": {
    answer: "That he ﷺ had been seized",
    harder: ["Siyar 1/41: what news made the twelve-year-old take his sword?", "That Abu Bakr was ill", "That the Ka'bah had fallen", "That Quraysh had left Makkah"],
    expert: ["Urwah: Az-Zubayr ran to him ﷺ after hearing what?", "That a flood was coming", "That his uncle had died", "That the idols had broken"],
    superHard: ["Ukhidha: what was the news that alarmed the boy Az-Zubayr?", "That a caravan was lost", "That the Romans had come", "That his horse ran away"],
    extreme: ["A whisper of Shaytan said what about him ﷺ?", "That he had left for Ta'if", "That he had become king", "That he had gone to sea"]
  },
  "What did Az-Zubayr say he came to do?": {
    answer: "Strike whoever seized him ﷺ",
    harder: ["Siyar 1/42: ataytu adribu bi sayfi: what did he come to do?", "Hand over his sword", "Join the Quraysh", "Hide in a cave"],
    expert: ["Asked what he would have done, the boy Az-Zubayr said?", "Run to his mother", "Pay a ransom", "Call his uncle"],
    superHard: ["Why did the boy carry his sword to him ﷺ?", "To sell it in the market", "To give it as a gift", "To show his new sword"],
    extreme: ["Fa kunta sani'an madha? The boy's reply?", "Wait for the elders", "Shout for help", "Ask Quraysh for peace"]
  },
  "How did the Prophet ﷺ answer the boy?": {
    answer: "He made dua for him and his sword",
    harder: ["Siyar 1/45: fa da'a lahu wa li sayfih: what did he ﷺ do?", "He told him to go home", "He took the sword", "He scolded him"],
    expert: ["What did the boy with the sword receive from him ﷺ?", "A horse", "A shield", "A robe"],
    superHard: ["Urwah: for whom and for what did he ﷺ make dua?", "For his mother and her house", "For his uncle and his camels", "For Abu Bakr and his trade"],
    extreme: ["What blessing went with Az-Zubayr's first sword?", "He told him to break it", "He gave him a new one", "He kept it for himself"]
  },
  "What happened to Az-Zubayr's feet when he rode?": {
    answer: "They drew lines on the ground",
    harder: ["Siyar 1/42: idha rakiba khattat rijlahu: what of his feet?", "They were bare", "They were in iron boots", "They were tucked under him"],
    expert: ["What did the feet of the tall Az-Zubayr do as he rode?", "He walked beside the horse", "He rode a very small donkey", "He dragged a rope"],
    superHard: ["Hisham from Urwah: Az-Zubayr on his mount, his feet did what?", "Rested on a cushion", "Hung in leather loops", "Pressed on a box"],
    extreme: ["The sign of how tall Az-Zubayr was?", "He hit his head at every door", "He towered over camels", "He could not ride"]
  },
  "How was Az-Zubayr's beard described?": {
    answer: "Light",
    harder: ["Siyar 1/42: khafif al-lihyah: Az-Zubayr's beard?", "Thick and black", "White from youth", "Long and dyed"],
    expert: ["Adh-Dhahabi on the hair of Az-Zubayr's beard and cheeks?", "Heavy", "Curly and long", "Red with henna"],
    superHard: ["Khafif: how was the hawari's beard?", "Very full", "Down to his belt", "Shaved"],
    extreme: ["Az-Zubayr's beard on his chin and cheeks was what?", "Dense", "Grey", "Plaited"]
  },
  "Az-Zubayr was a short man.": {
    answer: "False",
    harder: "Siyar 1/42: Az-Zubayr was a short man who rode tall horses.",
    expert: "The hawari was small, and his feet hung far from the ground.",
    superHard: "Az-Zubayr was one of the shortest of the Companions.",
    extreme: "Urwah describes his father as short and stocky."
  },
  "Where did Az-Zubayr make his first hijrah?": {
    answer: "Abyssinia",
    harder: ["Siyar 1/47: hajara ila ____: Az-Zubayr's first hijrah?", "Egypt", "Bahrain", "Iraq"],
    expert: ["Musa ibn Uqbah's land of Az-Zubayr's first hijrah?", "Persia", "Oman", "Taif"],
    superHard: ["Before Madinah, where did Az-Zubayr go for his faith?", "Khaybar", "Yamamah", "Najran"],
    extreme: ["Al-Habashah: which land is that, where Az-Zubayr went?", "Rome", "Syria", "Hadramawt"]
  },
  "How long did Az-Zubayr stay in Abyssinia?": {
    answer: "Not long",
    harder: ["Siyar 1/47: lam yutawwil al-iqamah biha: his stay?", "Ten years", "Until Uhud", "Until he died"],
    expert: ["Was Az-Zubayr's stay in Abyssinia long?", "Many years", "Until the conquest", "Most of his life"],
    superHard: ["Adh-Dhahabi on the length of Az-Zubayr's time in Abyssinia?", "Fifteen years", "Until Hunayn", "Until Khaybar was opened"],
    extreme: ["Lam yutawwil: how long was the hawari in Abyssinia?", "Twelve years", "Until Ja'far came back", "Until the Najashi died"]
  },
  "Az-Zubayr was one of those who went to Abyssinia.": {
    answer: "True",
    harder: "Siyar 1/47: Az-Zubayr was among those who made hijrah to Abyssinia.",
    expert: "Musa ibn Uqbah lists Az-Zubayr among the Muhajirun to Abyssinia.",
    superHard: "Ibn Ishaq counts Az-Zubayr among those who went to al-Habashah.",
    extreme: "The hawari spent a short time in Abyssinia."
  },
  "What did Az-Zubayr own when he married Asma?": {
    answer: "A camel and his horse",
    harder: ["Bukhari 5224: illa nadihan wa illa farasah: what did he own?", "Gold and silver", "A large house", "Many slaves"],
    expert: ["Asma: when Az-Zubayr married me he had only what?", "Land in Khaybar", "A shop in the market", "A flock of sheep"],
    superHard: ["The groom's wealth when Az-Zubayr married Abu Bakr's daughter?", "A palm garden", "A trade caravan", "Two houses"],
    extreme: ["Nothing but a water camel and what, says Asma?", "A cow", "A donkey", "A sword of gold"]
  },
  "Whose daughter was Asma, Az-Zubayr's wife?": {
    answer: "Abu Bakr",
    harder: ["Bukhari 5224: Asma bint ____ told of her life with him?", "Umar", "Uthman", "Ali"],
    expert: ["Az-Zubayr's father-in-law, who sent Asma a servant?", "Abbas", "Hamzah", "Talhah"],
    superHard: ["Asma, sister of Aishah, was the daughter of whom?", "Sa'd", "Abu Sufyan", "Abu Talib"],
    extreme: ["Dhat an-Nitaqayn was the daughter of which Companion?", "Abu Ubaydah", "Abdur-Rahman", "Sa'id ibn Zayd"]
  },
  "Who gave Az-Zubayr the land where Asma gathered date stones?": {
    answer: "The Messenger of Allah ﷺ",
    harder: ["Bukhari 5224: aqta'ahu: who granted Az-Zubayr the land?", "Abu Bakr", "Umar", "The Ansar"],
    expert: ["Asma carried date stones from land granted by whom?", "Her mother", "Uthman", "The Jews of Madinah"],
    superHard: ["The land two-thirds of a farsakh away was a gift from whom?", "Abdur-Rahman ibn Awf", "Sa'd ibn Mu'adh", "Abu Ayyub"],
    extreme: ["Who gave the hawari the land Asma walked to?", "Hakim ibn Hizam", "Al-Abbas", "Talhah"]
  },
  "Who sent Asma a servant to look after the horse?": {
    answer: "Abu Bakr",
    harder: ["Bukhari 5224: arsala ilayya ____ bi khadim: who sent the servant?", "Az-Zubayr", "Aishah", "Umar"],
    expert: ["Who freed Asma from caring for Az-Zubayr's horse?", "Her son Abdullah", "The Ansar women", "Bilal"],
    superHard: ["Asma felt set free when her father sent a servant. Who was he?", "Al-Abbas", "Uthman", "Abu Sufyan"],
    extreme: ["The servant for the horse came from which man?", "Talhah", "Sa'd", "Ali"]
  },
  "Who first asked Az-Zubayr for his spear from Badr?": {
    answer: "The Messenger of Allah ﷺ",
    harder: ["Bukhari 3998: who asked Az-Zubayr for his Badr spear first?", "Abu Bakr", "Umar", "Ali"],
    expert: ["Before the caliphs, who took Az-Zubayr's spear from him?", "Hamzah", "Sa'd", "Khalid"],
    superHard: ["Urwah: the spear of Badr went first to whom?", "Bilal", "Talhah", "Abu Ubaydah"],
    extreme: ["The first to hold Az-Zubayr's spear after Badr, as Urwah tells it?", "Abu Sufyan", "Al-Miqdad", "Mus'ab"]
  },
  "After Abu Bakr, who asked Az-Zubayr for the spear?": {
    answer: "Umar",
    harder: ["Bukhari 3998: the second caliph to ask for the spear?", "Uthman", "Ali", "Talhah"],
    expert: ["When Abu Bakr died, who next asked for the Badr spear?", "Sa'd", "Abdur-Rahman", "Mu'awiyah"],
    superHard: ["Urwah's order of the spear: the Prophet ﷺ, Abu Bakr, then who?", "Abu Ubaydah", "Ibn Mas'ud", "Hasan"],
    extreme: ["Who held Az-Zubayr's spear between Abu Bakr and Uthman?", "Ammar", "Khalid", "Abu Musa"]
  },
  "Which caliph asked for the spear after Umar?": {
    answer: "Uthman",
    harder: ["Bukhari 3998: the third caliph to ask Az-Zubayr for it?", "Abu Bakr", "Mu'awiyah", "Umar ibn Abd al-Aziz"],
    expert: ["When Umar died, who next asked for the Badr spear?", "Yazid", "Marwan", "Abd al-Malik"],
    superHard: ["After Umar, the spear went to which caliph?", "Al-Walid", "Hisham", "Sulayman"],
    extreme: ["The last caliph to ask Az-Zubayr for his spear, by Urwah?", "Al-Mansur", "Harun", "Al-Ma'mun"]
  },
  "Az-Zubayr fought at the Battle of Badr.": {
    answer: "True",
    harder: "Bukhari 3998: Az-Zubayr fought at Badr and took a spear from it.",
    expert: "Az-Zubayr was among the people of Badr.",
    superHard: "Az-Zubayr's sword was dented on the day of Badr.",
    extreme: "Az-Zubayr bore wounds from the day of Badr."
  },
  "What does hawari mean, says adh-Dhahabi?": {
    answer: "The helper",
    harder: ["Siyar 1/49: al-hawari: an-nasir. What is that?", "The poet", "The guard of the gate", "The camel driver"],
    expert: ["Adh-Dhahabi's meaning for the word hawari?", "The tax collector", "The messenger", "The judge"],
    superHard: ["Every prophet has a hawari: what is one, says adh-Dhahabi?", "The servant", "The cook", "The scribe"],
    extreme: ["An-nasir: adh-Dhahabi's word for hawari means?", "The rich man", "The old man", "The stranger"]
  },
  "Al-Kalbi said the hawari is what?": {
    answer: "The close friend",
    harder: ["Siyar 1/49: al-Kalbi: al-hawari: al-khalil. Meaning?", "The brother-in-law", "The far relative", "The teacher"],
    expert: ["Khalil: al-Kalbi's meaning of hawari?", "The doorman", "The neighbour", "The trader"],
    superHard: ["Which meaning of hawari did al-Kalbi give?", "The horseman", "The orphan", "The fighter"],
    extreme: ["Al-Kalbi on hawari: which word?", "The enemy", "The guest", "The rider"]
  },
  "Jabir: he ﷺ called Az-Zubayr the son of his aunt and his what?": {
    answer: "His hawari from his Ummah",
    harder: ["Siyar 1/48: ibn ammati wa ____: what did Jabir hear?", "His imam after him", "His scribe of the Quran", "His caller to prayer"],
    expert: ["Az-Zubayr ibn ammati wa hawariyya min ummati. Which part names his role?", "His treasurer", "His judge", "His messenger to kings"],
    superHard: ["Beside son of my aunt, what did he ﷺ call Az-Zubayr?", "His chief of the Ansar", "His keeper of the keys", "His guard at night"],
    extreme: ["Jabir's hadith joins the aunt's son with which title?", "His leader of prayer", "His standard bearer at Badr", "His heir"]
  },
  "The Prophet ﷺ took Az-Zubayr's hand when he called him his hawari.": {
    answer: "True",
    harder: "Siyar 1/48: Az-Zubayr said the Prophet ﷺ took his hand and called him his hawari.",
    expert: "Akhadha bi yadi: Az-Zubayr's hand was in his ﷺ when he was called hawari.",
    superHard: "Holding Az-Zubayr's hand, he ﷺ said: my hawari and the son of my aunt.",
    extreme: "Az-Zubayr told of his hand in the Prophet's ﷺ hand as he named him hawari."
  },
  "What were Az-Zubayr and the Ansari disputing over?": {
    answer: "Water for their date palms",
    harder: ["Bukhari 2359: the Harra channels: what was the dispute about?", "A stray camel", "A debt of gold", "A piece of armour"],
    expert: ["Az-Zubayr and his Ansari neighbour argued over what?", "The border of a house", "A share of spoils", "A slave"],
    superHard: ["Which matter of farming brought Az-Zubayr before him ﷺ?", "Ploughing rights", "Selling the dates", "Who owned the bees"],
    extreme: ["Shiraj al-Harrah: what was at stake?", "A horse race", "A grazing field", "A well in Makkah"]
  },
  "What did he ﷺ first tell Az-Zubayr to do?": {
    answer: "Water his land, then let it pass on",
    harder: ["Bukhari 2359: isqi ya Zubayr: his first ruling?", "Give the Ansari all the water", "Close the channel for a day", "Pay the Ansari"],
    expert: ["The first ruling between Az-Zubayr and the Ansari?", "Share the land in half", "Sell the palms", "Dig a new channel"],
    superHard: ["Before the Ansari grew angry, he ﷺ told Az-Zubayr what?", "Water nothing at all", "Leave the farm", "Let the Ansari water first"],
    extreme: ["Isqi thumma arsil al-ma: what was Az-Zubayr told?", "Keep all of the water", "Move his palms", "Wait for rain"]
  },
  "Which surah has the ayah Az-Zubayr linked to this case?": {
    answer: "An-Nisa",
    harder: ["Bukhari 2359: fa la wa rabbik: which surah?", "Al-Ma'idah", "Al-Hujurat", "Al-Ahzab"],
    expert: ["They will not believe until they make you judge: which surah?", "An-Nur", "Al-Anfal", "Al-Fath"],
    superHard: ["Surah of the ayah Az-Zubayr thought came down over the water?", "Al-Baqarah", "Al-Imran", "At-Tawbah"],
    extreme: ["Ayah 65 of which surah fits Az-Zubayr's water case?", "Al-Isra", "Muhammad", "Al-Hadid"]
  },
  "The ayah says true faith means taking the Prophet ﷺ as judge.": {
    answer: "True",
    harder: "Bukhari 2359: an-Nisa 4:65: no faith until they make him ﷺ judge.",
    expert: "Fa la wa rabbik: they do not believe until they make the Prophet ﷺ judge.",
    superHard: "The ayah Az-Zubayr recalled ties faith to accepting his ﷺ ruling.",
    extreme: "Hatta yuhakkimuk: faith means taking the Prophet ﷺ as judge."
  },
  "Whom did he ﷺ send with Ali and Az-Zubayr to Rawdat Khakh?": {
    answer: "Al-Miqdad",
    harder: ["Bukhari 3007: the third rider sent with Ali and Az-Zubayr?", "Umar", "Ammar", "Abu Dharr"],
    expert: ["Ali, Az-Zubayr and who rode at full pace to Rawdat Khakh?", "Hatib", "Usamah", "Abu Hurairah"],
    superHard: ["Which horseman rode beside Ali and Az-Zubayr to stop the letter?", "Khalid", "Abu Ubaydah", "Talhah"],
    extreme: ["The three sent for the letter: Ali, Az-Zubayr and?", "Salman", "Anas", "Ibn Mas'ud"]
  },
  "What were they sent to take?": {
    answer: "A letter carried by a woman",
    harder: ["Bukhari 3007: at Rawdat Khakh they were to take what?", "A herd of camels", "A runaway slave", "A bag of silver"],
    expert: ["Ali, Az-Zubayr and al-Miqdad rode out to seize what?", "A spy's horse", "A war banner", "A treasure chest"],
    superHard: ["What did the woman at Rawdat Khakh carry?", "A sword", "Spices", "A Quran"],
    extreme: ["Khudhu minha: what were they to take from her?", "Her camel", "Her jewels", "Her water"]
  },
  "Where did they find the woman?": {
    answer: "Rawdat Khakh",
    harder: ["Bukhari 3007: intaliqu hatta ta'tu ____: the place?", "Dhul-Hulayfah", "Badr", "Hunayn"],
    expert: ["The meadow where Ali, Az-Zubayr and al-Miqdad found her?", "Al-Abwa", "Uhud", "Al-Jirranah"],
    superHard: ["Where did their horses run to at full pace?", "Tabuk", "Khaybar", "Quba"],
    extreme: ["The place of the letter-carrying woman?", "Al-Hudaybiyah", "Mina", "Arafah"]
  },
  "They brought the letter back to the Messenger of Allah ﷺ.": {
    answer: "True",
    harder: "Bukhari 3007: Ali, Az-Zubayr and al-Miqdad brought the letter to him ﷺ.",
    expert: "The letter from Rawdat Khakh reached the Messenger of Allah ﷺ.",
    superHard: "Ali said: we brought the letter to the Messenger of Allah ﷺ.",
    extreme: "The three riders returned with the letter in hand."
  },
  "Who carried the Prophet's ﷺ flag when Makkah was opened?": {
    answer: "Az-Zubayr",
    harder: ["Bukhari 4280: rayat an-Nabi ﷺ was with whom at the conquest?", "Ali", "Abu Ubaydah", "Bilal"],
    expert: ["In his ﷺ own small group at the conquest, who held his flag?", "Sa'd ibn Mu'adh", "Abu Bakr", "Umar"],
    superHard: ["The flag fixed at al-Hajun was carried by whom?", "Al-Abbas", "Talhah", "Usamah"],
    extreme: ["Al-Abbas called the flag bearer O Abu Abdullah. Who was he?", "Ibn Mas'ud", "Abu Hurairah", "Hudhayfah"]
  },
  "Where was his ﷺ flag fixed?": {
    answer: "Al-Hajun",
    harder: ["Bukhari 4280: an turkaza rayatuh bi ____: where?", "As-Safa", "Arafah", "Al-Ji'ranah"],
    expert: ["Where did Az-Zubayr plant the flag on the day of the conquest?", "Dar al-Arqam", "Mina", "Mount Thawr"],
    superHard: ["The spot in Makkah chosen for his ﷺ flag?", "Marr az-Zahran", "Kada", "Ta'if"],
    extreme: ["Al-Abbas asked if he ﷺ ordered the flag fixed where?", "Muzdalifah", "Badr", "Hira"]
  },
  "Who asked Az-Zubayr if he ﷺ chose that spot for the flag?": {
    answer: "Al-Abbas",
    harder: ["Bukhari 4280: ya Aba Abdillah, a amaraka: who asked?", "Khalid", "Abu Sufyan", "Hakim ibn Hizam"],
    expert: ["Nafi ibn Jubayr heard whom ask Az-Zubayr about the flag?", "Umar", "Sa'd ibn Ubadah", "Budayl"],
    superHard: ["The uncle of the Prophet ﷺ who asked about al-Hajun?", "Hamzah", "Abu Lahab", "Abu Talib"],
    extreme: ["Who spoke to Az-Zubayr at al-Hajun?", "Talhah", "Abu Dharr", "Uthman"]
  },
  "Why was Az-Zubayr allowed to wear silk?": {
    answer: "An itching skin disease",
    harder: ["Bukhari 2919: li hikkatin kanat bihima: the reason?", "For the cold winter", "For a wedding", "For meeting kings"],
    expert: ["The reason he ﷺ gave Az-Zubayr leave for silk?", "To show his wealth", "For Eid prayer", "For a feast"],
    superHard: ["What made silk allowed for Az-Zubayr, says Anas?", "He was old", "He was a guest", "He was a leader of war"],
    extreme: ["Silk shirts for Abdur-Rahman and Az-Zubayr: why?", "They had won a battle", "They had made hijrah", "They had no other clothes"]
  },
  "Who else was given the same leave for silk?": {
    answer: "Abdur-Rahman ibn Awf",
    harder: ["Bukhari 2919: Az-Zubayr and who were given silk?", "Sa'd ibn Abi Waqqas", "Talhah", "Usamah"],
    expert: ["Anas names Az-Zubayr and which man allowed silk for itching?", "Uthman", "Abu Ubaydah", "Khalid"],
    superHard: ["The other Companion with leave for silk shirts?", "Abu Hurairah", "Salman", "Bilal"],
    extreme: ["Who shared Az-Zubayr's leave to wear silk?", "Hamzah", "Ja'far", "Zayd ibn Thabit"]
  },
  "Who narrated the leave for silk?": {
    answer: "Anas",
    harder: ["Bukhari 2919: the narrator of the silk leave?", "Jabir", "Ibn Abbas", "Abu Sa'id"],
    expert: ["Which servant of the Prophet ﷺ told of the silk shirts?", "Bilal", "Usamah", "Abu Rafi"],
    superHard: ["Who told that Az-Zubayr and Abdur-Rahman wore silk for itching?", "Aishah", "Ibn Mas'ud", "Abu Musa"],
    extreme: ["The narrator of silk for an itching skin?", "Abu Hurairah", "Ibn Umar", "Jabir"]
  },
  "What did Az-Zubayr say about the battles of the Muslims?": {
    answer: "He never stayed behind from one",
    harder: ["Siyar 1/52: ma takhallaftu an ghazwah: what did he say?", "He missed half of them", "He stayed behind at Uhud", "He only went to Badr"],
    expert: ["Az-Zubayr's own words on his battles?", "He fought only after the Fath", "He went only when ordered", "He sent his sons instead"],
    superHard: ["Did Az-Zubayr ever stay behind from a raid of the Muslims?", "He stayed behind at Tabuk", "He missed every raid at sea", "He missed Khaybar"],
    extreme: ["Hisham from Urwah: Az-Zubayr's record of battles?", "He stayed home in old age", "He fought only in Sham", "He left war after Badr"]
  },
  "Ath-Thawri named which three as the bravest Companions?": {
    answer: "Hamzah, Ali and Az-Zubayr",
    harder: ["Siyar 1/52: najdat as-sahabah: which three?", "Khalid, Amr and Ikrimah", "Talhah, Sa'd and Abu Dujanah", "Umar, Abu Bakr and Uthman"],
    expert: ["Sufyan ath-Thawri's three bravest Companions?", "Ammar, Bilal and Khabbab", "Mu'adh, Ubayy and Zayd", "Salman, Hudhayfah and Abu Dharr"],
    superHard: ["Which three were the courage of the Companions, says ath-Thawri?", "Abu Ubaydah, Sa'd and Khalid", "Ja'far, Zayd and Ibn Rawahah", "Anas, Jabir and Abu Sa'id"],
    extreme: ["Hadhihi ath-thalathah: which three did ath-Thawri mean?", "Abbas, Aqil and Ja'far", "Mus'ab, Ibn Umm Maktum and Bilal", "Abu Musa, Abu Ayyub and Abu Talhah"]
  },
  "How many sword wounds did Az-Zubayr carry, says Urwah?": {
    answer: "Three",
    harder: ["Siyar 1/52: kana fi az-Zubayr ____ darabat bi as-sayf?", "Two", "Five", "Seven"],
    expert: ["Urwah's count of his father's sword wounds?", "One", "Four", "Nine"],
    superHard: ["Two from Badr and one from Yarmuk: how many in all?", "Two", "Four", "Six"],
    extreme: ["Thalath: how many sword scars did the hawari bear?", "Ten", "Twenty", "Eight"]
  },
  "Who asked Az-Zubayr why he narrated so little?": {
    answer: "His son Abdullah",
    harder: ["Siyar 1/44: qultu li abi: who asked Az-Zubayr?", "His son Urwah", "His son Mus'ab", "His wife Asma"],
    expert: ["Who wondered why Az-Zubayr did not narrate like Ibn Mas'ud?", "Umar", "Ali", "Talhah"],
    superHard: ["Bukhari 107: which son asked Az-Zubayr about his few hadith?", "His son Ja'far", "His son al-Mundhir", "His grandson Hisham"],
    extreme: ["Ma laka la tuhaddith? Who asked Az-Zubayr this?", "Abu Hurairah", "Aishah", "Ibn Abbas"]
  },
  "Did Az-Zubayr narrate little because he was rarely with him ﷺ?": {
    answer: "No, he was always with him",
    harder: ["Siyar 1/44: lam ufariqhu mundhu aslamt. Was he rarely with him ﷺ?", "Yes, he was in Abyssinia", "Yes, he was trading", "Yes, he was in Yemen"],
    expert: ["Was Az-Zubayr often away from the Prophet ﷺ?", "Yes, he lived far away", "Yes, he met him only twice", "Yes, he became Muslim late"],
    superHard: ["Az-Zubayr's answer: was little company the reason?", "Yes, he was always at war", "Yes, he was a farmer", "Yes, he was in Sham"],
    extreme: ["Few hadith from Az-Zubayr: was it lack of time with him ﷺ?", "Yes, he came after the Fath", "Yes, he was a child", "Yes, he was sick"]
  },
  "What warning made Az-Zubayr careful?": {
    answer: "Whoever lies about me, his seat is the Fire",
    harder: ["Siyar 1/44: man kadhaba alayya muta'ammidan: the warning?", "Whoever narrates little is sinful", "Whoever forgets a hadith is sinful", "Whoever asks questions is sinful"],
    expert: ["Bukhari 107: which saying kept Az-Zubayr from narrating much?", "Whoever eats garlic, stay away", "Whoever sleeps, his wudu breaks", "Whoever fasts, his sins go"],
    superHard: ["The hadith that made the hawari slow to narrate?", "Whoever leaves prayer is lost", "Whoever is shy is good", "Whoever smiles gives charity"],
    extreme: ["Fal yatabawwa maq'adahu min an-nar: about whom?", "Whoever sleeps through Fajr", "Whoever eats too much", "Whoever rides at night"]
  },
  "How many hadith does Az-Zubayr have in Baqi's Musnad?": {
    answer: "Thirty-eight",
    harder: ["Siyar 1/67: thamaniyah wa thalathun hadithan: how many?", "Eighty-three", "Three hundred", "Eighteen"],
    expert: ["Baqi ibn Makhlad's count for Az-Zubayr's hadith?", "Three thousand", "Five hundred", "Two hundred"],
    superHard: ["Musnad Baqi: Az-Zubayr's number of hadith?", "Fifty-eight", "Twenty-eight", "Nine hundred"],
    extreme: ["Az-Zubayr's hadith in Baqi's Musnad, two in both Sahihs?", "Ninety-eight", "One thousand", "Sixty"]
  },
  "What did a man notice about the Companions' prayer?": {
    answer: "It was the lightest of all",
    harder: ["Siyar 1/55: akhaff an-nas salatan: what did he notice?", "It was always at night", "It was the longest of all", "It was always silent"],
    expert: ["Abu Raja: the man said the Companions' prayer was what?", "Hidden from people", "Only in the mosque", "Very loud"],
    superHard: ["What did the man find strange in the Companions' salah?", "It had no recitation", "It was all standing", "It was only at home"],
    extreme: ["The man's remark to Az-Zubayr about their prayer?", "Too long for people", "Too slow", "Too far from the qiblah"]
  },
  "How did Az-Zubayr explain their light prayer?": {
    answer: "We race ahead of the waswas",
    harder: ["Siyar 1/55: nubadir al-waswas: his reason?", "We are always busy", "We do not know it well", "We are too tired"],
    expert: ["Why were the Companions light in prayer, says Az-Zubayr?", "We have work to do", "We pray long at home", "We are old"],
    superHard: ["Az-Zubayr's answer about praying lightly?", "The imam is in a hurry", "We pray many times", "Our knees hurt"],
    extreme: ["Nubadir: what did Az-Zubayr say they raced?", "We race the sunset", "We race the rain", "We race the caravan"]
  },
  "Who saw Az-Zubayr answer this, by his report?": {
    answer: "Abu Raja al-Utaridi",
    harder: ["Siyar 1/55: shahidtu az-Zubayr: who reported it?", "Urwah", "Hisham", "Mughith"],
    expert: ["Who tells of the man asking Az-Zubayr about light prayer?", "Anas", "Ibn Sirin", "Al-Hasan"],
    superHard: ["Who heard the man ask Az-Zubayr why prayer was light?", "Abu Hurairah", "Malik ibn Aws", "Al-Ahnaf"],
    extreme: ["The Tabi'i who saw Az-Zubayr explain racing the waswas?", "Sa'id ibn al-Musayyib", "Ash-Sha'bi", "Qatadah"]
  },
  "What mark did Az-Zubayr's sword carry?": {
    answer: "A dent from Badr",
    harder: ["Bukhari 3973: fallah: what was on Az-Zubayr's sword?", "A crack from Uhud", "A notch from Hunayn", "A gold hilt from Persia"],
    expert: ["Urwah told Abd al-Malik the sword had what?", "His father's name", "A jewel", "A silver sheath"],
    superHard: ["How did Urwah know his father's sword?", "By its long handle", "By its red cloth", "By its Yemeni stamp"],
    extreme: ["The mark of Az-Zubayr's sword, from the day of the first battle?", "A scratch from Khaybar", "A bend from Mu'tah", "A burn from the Trench"]
  },
  "Where did Az-Zubayr get two of his three sword wounds?": {
    answer: "Badr",
    harder: ["Bukhari 3973: thintayn yawm ____: where did two come from?", "Khaybar", "Mu'tah", "Al-Yamamah"],
    expert: ["The battle that gave Az-Zubayr both a dent and two wounds?", "Hunayn", "The Trench", "Tabuk"],
    superHard: ["Urwah: his father took two sword blows on which day?", "Uhud", "Yarmuk", "Qadisiyyah"],
    extreme: ["Of his three scars, two came from which battle?", "Ta'if", "Dhat ar-Riqa", "Nahawand"]
  },
  "Where did Az-Zubayr get his third sword wound?": {
    answer: "Yarmuk",
    harder: ["Bukhari 3973: wahidah yawm ____: the third?", "Uhud", "Hunayn", "Badr"],
    expert: ["Against the Romans, where did his third sword wound come?", "Mu'tah", "Tabuk", "Ajnadayn"],
    superHard: ["Bukhari 3973 names which battle beside Badr for his wounds?", "Khaybar", "Al-Qadisiyyah", "Nahawand"],
    extreme: ["His one sword wound not from Badr, says Urwah, was from?", "Hunayn", "The Trench", "Mu'tah"]
  },
  "Urwah could put his fingers in one of his father's scars.": {
    answer: "True",
    harder: "Bukhari 3973: Urwah put his fingers into his father's shoulder scar.",
    expert: "As a boy, Urwah played with Az-Zubayr's scars.",
    superHard: "One wound on Az-Zubayr's shoulder was deep enough for a child's fingers.",
    extreme: "Urwah: I used to put my fingers in it."
  },
  "What did Az-Zubayr do after Umar died?": {
    answer: "Wiped his name off the stipends",
    harder: ["Siyar 1/57: maha nafsahu min ad-diwan: when?", "Doubled his stipend", "Became governor of Egypt", "Left Madinah for good"],
    expert: ["Hisham ibn Urwah: Az-Zubayr's act when Umar died?", "Asked for Umar's land", "Wrote to the Romans", "Sold his horses"],
    superHard: ["What did Az-Zubayr remove after the death of Umar?", "His sons from the army", "His house from the city", "His horse from the race"],
    extreme: ["After Umar, Az-Zubayr's name and the diwan?", "He became head of the diwan", "He wrote his sons in", "He added his slaves"]
  },
  "What was the diwan?": {
    answer: "The register of stipends",
    harder: ["Siyar 1/57: the diwan Az-Zubayr left was what?", "A palace hall", "A book of poems", "An army camp"],
    expert: ["Ad-diwan: the record Umar set up for what?", "A list of horses", "A list of poets", "A list of mosques"],
    superHard: ["Az-Zubayr wiped himself off which kind of list?", "The list of prisoners", "The list of judges", "The list of traders"],
    extreme: ["What was written in Umar's diwan?", "Battle songs", "Prayer times", "Land prices"]
  },
  "Who did the same after Uthman was killed?": {
    answer: "His son Abdullah",
    harder: ["Siyar 1/57: wa anna ibnahu ____ lamma qutila Uthman?", "His son Mus'ab", "His son Urwah", "His son al-Mundhir"],
    expert: ["Which son of Az-Zubayr left the diwan after Uthman?", "His son Ja'far", "His son Khalid", "His son Amr"],
    superHard: ["Like father, like son: who left the diwan after Uthman?", "His grandson Hisham", "His nephew", "His brother"],
    extreme: ["Uthman died, and who wiped himself off the register?", "Talhah", "Sa'd", "Ali"]
  },
  "How many Companions left their wills to Az-Zubayr?": {
    answer: "Seven",
    harder: ["Siyar 1/55: awsa ila az-Zubayr ____ min as-sahabah?", "Three", "Ten", "Twenty"],
    expert: ["Urwah: Companions who trusted Az-Zubayr with their wills?", "Two", "Five", "Twelve"],
    superHard: ["Sab'ah: how many named Az-Zubayr in their wills?", "Four", "Nine", "Seventy"],
    extreme: ["Uthman, Ibn Mas'ud and Abdur-Rahman were among how many?", "Eight", "Six", "Eleven"]
  },
  "Which of these left his will to Az-Zubayr?": {
    answer: "Ibn Mas'ud",
    harder: ["Siyar 1/55: minhum ____: one who left his will to him?", "Abu Jahl", "Abu Lahab", "Umayyah ibn Khalaf"],
    expert: ["Which Companion asked Az-Zubayr to pray over him and keep his will?", "Abu Sufyan", "Musaylimah", "Utbah"],
    superHard: ["Name one of the seven who willed to Az-Zubayr.", "Al-Walid ibn al-Mughirah", "Abu Talib", "Ubayy ibn Khalaf"],
    extreme: ["Uthman, Abdur-Rahman, and which other Companion?", "Al-As ibn Wa'il", "Shaybah", "Abu al-Bakhtari"]
  },
  "How did he look after the heirs?": {
    answer: "Spent on them from his own wealth",
    harder: ["Siyar 1/55: yunfiqu ala al-warathah min malih: what did he do?", "Took a share of their money", "Sold their houses", "Sent them away"],
    expert: ["Az-Zubayr the trustee, and the orphans' money?", "He spent it on himself", "He gave it to the poor", "He lost it in trade"],
    superHard: ["What did Az-Zubayr pay the heirs from?", "Their own wealth", "The treasury", "Spoils of war only"],
    extreme: ["How did the heirs in Az-Zubayr's care fare?", "He made them work for him", "He married them off young", "He sent them to Abyssinia"]
  },
  "How many slaves paid Az-Zubayr their earnings?": {
    answer: "A thousand",
    harder: ["Siyar 1/56: alf mamluk: how many?", "Ten thousand", "Two hundred", "Fifty"],
    expert: ["Mughith ibn Sumay: Az-Zubayr's slaves who paid him kharaj?", "One hundred", "Five hundred", "Seventy"],
    superHard: ["The number of Az-Zubayr's slaves, says Mughith?", "Twenty", "Three hundred", "Two thousand"],
    extreme: ["Alf: how many paid their earnings to Az-Zubayr?", "Forty", "Nine hundred", "Sixty"]
  },
  "What did he do with their payments?": {
    answer: "Gave it all in charity",
    harder: ["Siyar 1/56: bal yatasaddaqu biha kulliha: what did he do?", "Built a palace", "Kept it in his house", "Bought horses for show"],
    expert: ["The earnings of a thousand slaves: where did they go?", "Into his house", "To his sons only", "Into land"],
    superHard: ["Did any of the kharaj enter Az-Zubayr's house?", "Yes, all of it", "Yes, half of it", "Yes, most of it"],
    extreme: ["Sa'id ibn Abd al-Aziz adds what Az-Zubayr did with it?", "Lent it out", "Buried it", "Spent it on silk"]
  },
  "Told he was cheated selling a house, what did he say?": {
    answer: "It is for the sake of Allah",
    harder: ["Siyar 1/57: kalla, hiya fi sabil Allah: what did he say?", "I will sell it again", "Bring the buyer back", "I need the money"],
    expert: ["Ghubinta! Az-Zubayr's answer?", "I will ask Umar", "I will take it back", "I knew nothing"],
    superHard: ["Juwayriyah: told he lost out, Az-Zubayr said?", "Let the judge decide", "I sold it in haste", "It was not mine"],
    extreme: ["Why was Az-Zubayr not upset at the low price?", "It was a gift for his son", "It was an old house", "He was angry with the buyer"]
  },
  "For how much did Az-Zubayr sell that house?": {
    answer: "Six hundred thousand",
    harder: ["Siyar 1/57: bi sitti miati alf: the price?", "Sixty thousand", "Six thousand", "Six million"],
    expert: ["Juwayriyah ibn Asma's price for Az-Zubayr's house?", "Six hundred", "Sixteen thousand", "Sixty"],
    superHard: ["The house sold fi sabil Allah: for how much?", "One million", "Two hundred thousand", "Seventy thousand"],
    extreme: ["Ghubinta? The price Az-Zubayr took for his house?", "Sixty", "One hundred", "Ten thousand"]
  },
  "Which daughter of Abu Bakr was Az-Zubayr's wife?": {
    answer: "Asma",
    harder: ["Siyar 1/64: kanat tahtahu ____ bint Abi Bakr?", "Aishah", "Umm Kulthum", "Hafsah"],
    expert: ["Al-Qahdhami: Abu Bakr's daughter married to Az-Zubayr?", "Fatimah", "Zaynab", "Ruqayyah"],
    superHard: ["The mother of Abdullah ibn az-Zubayr was who?", "Atikah", "Umm Khalid", "Safiyyah"],
    extreme: ["Dhat an-Nitaqayn, Az-Zubayr's wife, was named what?", "Sawdah", "Maymunah", "Ramlah"]
  },
  "Atikah, his wife, was the sister of which Companion?": {
    answer: "Sa'id ibn Zayd",
    harder: ["Siyar 1/64: Atikah ukht ____: whose sister?", "Sa'd ibn Abi Waqqas", "Zayd ibn Thabit", "Abu Ubaydah"],
    expert: ["Atikah bint Zayd ibn Amr was the sister of which of the ten?", "Talhah", "Abdur-Rahman ibn Awf", "Uthman"],
    superHard: ["Az-Zubayr's wife Atikah: her brother among the ten?", "Sa'd ibn Mu'adh", "Usayd ibn Hudayr", "Ubayy ibn Ka'b"],
    extreme: ["The brother of Atikah, who married Umar's sister?", "Khalid ibn Sa'id", "Mus'ab ibn Umayr", "Ammar"]
  },
  "Whose daughter was his wife Umm Khalid?": {
    answer: "Khalid ibn Sa'id",
    harder: ["Siyar 1/64: Umm Khalid bint ____: her father?", "Khalid ibn al-Walid", "Sa'id ibn Zayd", "Abu Bakr"],
    expert: ["Umm Khalid, wife of Az-Zubayr, was the daughter of whom?", "Khalid ibn Zayd", "Sa'd ibn Ubadah", "Abu Sufyan"],
    superHard: ["Which early Muslim was the father of Umm Khalid?", "Amr ibn al-As", "Abu Talib", "Abbas"],
    extreme: ["Al-Qahdhami names Umm Khalid as daughter of?", "Hakim ibn Hizam", "Abu Dharr", "Talhah"]
  },
  "Which of these sons narrated from Az-Zubayr?": {
    answer: "Urwah",
    harder: ["Siyar 1/42: haddatha anhu banuh: which son?", "Hasan", "Salim", "Nafi"],
    expert: ["Which son of Az-Zubayr told of his father's scars and spear?", "Ikrimah", "Mujahid", "Ata"],
    superHard: ["Among Abdullah, Mus'ab, Ja'far and who narrated from him?", "Qatadah", "Tawus", "Ibn Sirin"],
    extreme: ["The faqih of Madinah who narrated from his father Az-Zubayr?", "Sa'id", "Al-Qasim", "Sulayman"]
  },
  "Which famous Tabi'i also narrated from him?": {
    answer: "Al-Ahnaf ibn Qays",
    harder: ["Siyar 1/42: wa ____ ibn Qays: who narrated from him?", "Qays ibn Sa'd", "Amr ibn Qays", "Ash'ath ibn Qays"],
    expert: ["Which Tabi'i of Basra narrated from Az-Zubayr?", "Hammam ibn Munabbih", "Qatadah", "Thabit al-Bunani"],
    superHard: ["Besides his sons, who narrated from Az-Zubayr, says adh-Dhahabi?", "Ka'b al-Ahbar", "Wahb ibn Munabbih", "Az-Zuhri"],
    extreme: ["The chief of Tamim who narrated from Az-Zubayr?", "Abu Muslim", "Al-Hajjaj", "Shurayh"]
  },
  "How many of his hadith did Bukhari and Muslim both record?": {
    answer: "Two",
    harder: ["Siyar 1/42: ittafaqa lahu ala ____: how many?", "Four", "Seven", "One"],
    expert: ["Agreed upon: how many of Az-Zubayr's hadith?", "Ten", "Twelve", "Five"],
    superHard: ["Az-Zubayr's hadith in both Sahihs?", "Thirty", "Twenty", "Three"],
    extreme: ["Hadithayn: the shared hadith of Az-Zubayr numbered?", "Six", "Eight", "Nine"]
  },
  "What was Az-Zubayr's biggest worry at the end?": {
    answer: "His debt",
    harder: ["Bukhari 3129: min akbar hammi: his worry?", "His horses", "His houses", "His fame"],
    expert: ["What did Az-Zubayr worry about most before his death?", "His sons' land", "His weapons", "His name"],
    superHard: ["Sell what we have and pay what? Az-Zubayr's worry?", "His wives' gold", "His servants", "His crops"],
    extreme: ["What did Az-Zubayr fear would eat up his wealth?", "His guests", "His farms", "His trade"]
  },
  "Whom did Az-Zubayr mean by my Master?": {
    answer: "Allah",
    harder: ["Bukhari 3129: man mawlak? Az-Zubayr's answer?", "Abu Bakr", "Hakim ibn Hizam", "His eldest son"],
    expert: ["Ista'in bi mawlaya: whom did Az-Zubayr mean?", "Abdullah ibn Ja'far", "Mu'awiyah", "Uthman"],
    superHard: ["Abdullah did not know what my Master meant. It was?", "His freed slave", "His uncle", "His tribe"],
    extreme: ["The Master Az-Zubayr told his son to ask for help?", "His brother", "The caliph", "The Ansar"]
  },
  "What did Abdullah say whenever the debt was hard?": {
    answer: "O Master of Az-Zubayr, pay his debt",
    harder: ["Bukhari 3129: ya mawla az-Zubayr: Abdullah's words?", "O people, lend me money", "O Mu'awiyah, help me", "O Hakim, pay it"],
    expert: ["Abdullah's prayer each time his father's debt was hard?", "O Allah, forgive the lenders", "O Allah, give me patience", "O Allah, send rain"],
    superHard: ["What did Abdullah call out, and the debt was paid?", "A loan from Hakim", "A gift from the caliph", "Selling his own house"],
    extreme: ["The words that never failed Abdullah with the debt?", "Help us, O Ansar", "Wait a year", "Take the land"]
  },
  "Az-Zubayr asked his son to pay his debts before anything else.": {
    answer: "True",
    harder: "Bukhari 3129: Az-Zubayr told Abdullah to sell their property and pay his debts.",
    expert: "Az-Zubayr put his debt before his heirs' share.",
    superHard: "Bi' malana fa iqdi dayni: pay my debt first, he said.",
    extreme: "Only what was left after the debt would go to the heirs."
  },
  "Why did Az-Zubayr take deposits as loans?": {
    answer: "He feared they might be lost",
    harder: ["Bukhari 3129: la, wa lakinnahu salaf: why?", "He wanted interest", "He wanted to keep them", "He disliked the owners"],
    expert: ["Why did Az-Zubayr say no, it is a loan, to those leaving money?", "To earn a profit", "To avoid zakat", "To refuse them"],
    superHard: ["Akhsha alayhi ad-day'ah: Az-Zubayr's reason?", "He was short of money", "He did not trust himself", "The caliph ordered it"],
    extreme: ["Az-Zubayr's fear for money left in his care?", "It doubled their money", "It hid it from the caliph", "It gave them land"]
  },
  "Where did his wealth come from, says his son?": {
    answer: "Battles with him ﷺ and the caliphs",
    harder: ["Bukhari 3129: never a governor: his wealth came from?", "Being a governor", "Collecting taxes", "Selling slaves"],
    expert: ["The source of Az-Zubayr's wealth, says Abdullah?", "Gifts from kings", "Trade in Yemen", "Loans with interest"],
    superHard: ["Not kharaj nor rule: what made Az-Zubayr rich?", "Mining gold", "Selling poems", "Building ships"],
    extreme: ["Abdullah on where his father's property came from?", "The treasury", "His wife's family", "Abyssinia"]
  },
  "How much did his debt come to?": {
    answer: "Two million two hundred thousand",
    harder: ["Bukhari 3129: alfay alf wa miatay alf: his debt?", "Two hundred", "Twenty thousand", "Fifty million"],
    expert: ["Abdullah counted his father's debt: how much?", "One hundred thousand", "Four hundred thousand", "Six hundred thousand"],
    superHard: ["The debt Abdullah first hid from Hakim ibn Hizam?", "Two thousand", "Twelve thousand", "Two hundred thousand"],
    extreme: ["Az-Zubayr's total debt, says his son?", "One million six hundred thousand", "Four million", "Seventy thousand"]
  },
  "Az-Zubayr was a governor who collected the kharaj tax.": {
    answer: "False",
    harder: "Bukhari 3129: Az-Zubayr was made governor and collected the kharaj.",
    expert: "His wealth came from his years as a governor.",
    superHard: "Az-Zubayr was the tax collector of Iraq.",
    extreme: "Az-Zubayr grew rich from collecting kharaj."
  },
  "In which year was Az-Zubayr martyred?": {
    answer: "The year 36",
    harder: ["Siyar 1/64: sanat sitt wa thalathin: which year?", "The year 40", "The year 30", "The year 26"],
    expert: ["Al-Bukhari's year for the death of Az-Zubayr?", "The year 23", "The year 35", "The year 50"],
    superHard: ["The same year as Talhah: when did Az-Zubayr die?", "The year 32", "The year 41", "The year 60"],
    extreme: ["Rajab of which year saw Az-Zubayr martyred?", "The year 11", "The year 13", "The year 37"]
  },
  "In which month did Az-Zubayr die?": {
    answer: "Rajab",
    harder: ["Siyar 1/64: qutila fi ____: which month?", "Dhul-Hijjah", "Safar", "Sha'ban"],
    expert: ["Al-Bukhari's month for Az-Zubayr's martyrdom?", "Rabi al-Awwal", "Jumada al-Ula", "Dhul-Qa'dah"],
    superHard: ["One of the sacred months: when did Az-Zubayr die?", "Muharram", "Dhul-Hijjah", "Dhul-Qa'dah"],
    extreme: ["The month of Az-Zubayr's death in the year 36?", "Ramadan", "Shawwal", "Rabi ath-Thani"]
  },
  "Near which city is Wadi as-Siba?": {
    answer: "Basra",
    harder: ["Siyar 1/64: ala sab'at farasikh min ____?", "Kufa", "Madinah", "Damascus"],
    expert: ["Az-Zubayr's grave valley lies seven farsakh from where?", "Makkah", "Jerusalem", "Fustat"],
    superHard: ["Wadi as-Siba: near which city of Iraq?", "Mosul", "Baghdad", "Wasit"],
    extreme: ["Seven farsakh from which city is his resting place?", "Ta'if", "Sana'a", "Homs"]
  },
  "Ash-Sha'bi met five hundred Companions who said Az-Zubayr is in Paradise.": {
    answer: "True",
    harder: "Siyar 1/62: ash-Sha'bi met 500 Companions saying Az-Zubayr is in Paradise.",
    expert: "Five hundred or more Companions said Ali, Uthman, Talhah and Az-Zubayr are in Paradise.",
    superHard: "Ash-Sha'bi heard hundreds of Companions name Az-Zubayr among the people of Paradise.",
    extreme: "Adh-Dhahabi: Az-Zubayr is one of the ten, of Badr and of the pledge of Ridwan."
  },
  "For how many Hajj seasons did Abdullah call out?": {
    answer: "Four",
    harder: ["Bukhari 3129: arba sinin bi al-mawsim: how many?", "One", "Ten", "Two"],
    expert: ["How long did Abdullah wait before sharing the inheritance?", "Seven seasons", "Three seasons", "Twelve seasons"],
    superHard: ["Calls at Hajj for Az-Zubayr's lenders, how many years?", "Six", "Eight", "Nine"],
    extreme: ["Arba: the seasons Abdullah called out at Hajj?", "Five", "Twenty", "Forty"]
  },
  "What did he call out at the Hajj?": {
    answer: "Whoever Az-Zubayr owes, come to us",
    harder: ["Bukhari 3129: man kana lahu ala az-Zubayr dayn: what was called?", "Come buy our land", "Come to our feast", "Come join our army"],
    expert: ["Abdullah's call each Hajj season?", "Pray for Az-Zubayr", "Az-Zubayr's land is for sale", "Take a share of the wealth"],
    superHard: ["Before sharing the inheritance, what did Abdullah announce?", "Whoever wants a horse, come", "Whoever is poor, come", "Whoever knew him, speak"],
    extreme: ["The Hajj call for Az-Zubayr's debt said what?", "Who will lend to us?", "Who will buy al-Ghabah?", "Who will judge between us?"]
  },
  "Which land did Abdullah sell to pay the debt?": {
    answer: "Al-Ghabah",
    harder: ["Bukhari 3129: bought for 170,000, sold for 1.6 million: which land?", "Khaybar", "Fadak", "Ta'if"],
    expert: ["Abdullah told lenders: come to us at which land?", "Al-Aqiq", "Quba", "Badr"],
    superHard: ["Which land paid most of Az-Zubayr's debt?", "Wadi al-Qura", "Tabuk", "Dumat al-Jandal"],
    extreme: ["Mu'awiyah bought shares in which of Az-Zubayr's lands?", "Najd", "Al-Yamamah", "Hunayn"]
  },
  "How much did each of his four wives receive?": {
    answer: "One million two hundred thousand",
    harder: ["Bukhari 3129: what did each wife get after the third was taken out?", "One hundred", "Ten thousand", "Fifty million"],
    expert: ["The share of each of Az-Zubayr's wives, in Bukhari?", "Four hundred thousand", "Six hundred thousand", "Two million"],
    superHard: ["Each of the four wives' part of the inheritance?", "Twelve thousand", "One hundred thousand", "Two hundred thousand"],
    extreme: ["Fifty million two hundred thousand in all; each wife got?", "Five million", "Eight hundred thousand", "Three hundred thousand"]
  },
  // Abdur-Rahman ibn Awf. His life in order: Siyar A'lam an-Nubala 1/68-92 and the hadith.
  // Siyar 1/68-92 and the hadith: Abdur-Rahman ibn Awf from the first eight Muslims to the grateful rich man of al-Baqi.
  "What was Abdur-Rahman ibn Awf's kunya?": {
    answer: "Abu Muhammad",
    harder: ["Siyar 1/68: Abdur-Rahman ibn Awf, Abu ____?", "Abu Abdur-Rahman", "Abu Salamah", "Abu Ibrahim"],
    expert: ["Ibn Awf of Banu Zuhrah was called Abu what?", "Abu Bakr", "Abu Yahya", "Abu Sulayman"],
    superHard: ["The kunya adh-Dhahabi gives the grateful rich man of Quraysh?", "Abu Hamzah", "Abu Umayyah", "Abu Ayyub"],
    extreme: ["Which kunya goes with Abdur-Rahman ibn Awf, one of the ten?", "Abu Abdullah", "Abu Zayd", "Abu Talhah"]
  },
  "Which clan of Quraysh was Abdur-Rahman from?": {
    answer: "Banu Zuhrah",
    harder: ["Siyar 1/68: al-Qurashi az-____: Abdur-Rahman's clan?", "Banu Taym", "Banu Adi", "Banu Asad"],
    expert: ["Abdur-Rahman and Sa'd ibn Abi Waqqas shared which clan?", "Banu Hashim", "Banu Nawfal", "Banu Jumah"],
    superHard: ["Az-Zuhri as a name for Ibn Awf points to which clan?", "Banu Sahm", "Banu Amir", "Banu Abd ad-Dar"],
    extreme: ["The clan of the Prophet's ﷺ mother Aminah, and of Ibn Awf?", "Banu Makhzum", "Banu Umayyah", "Banu Muttalib"]
  },
  "Abdur-Rahman was one of the ten promised Paradise.": {
    answer: "True",
    harder: "Siyar 1/68: adh-Dhahabi calls Abdur-Rahman one of the ten.",
    expert: "Ibn Awf is among the ten given the good news of Paradise.",
    superHard: "At-Tirmidhi 3747 names Abdur-Rahman ibn Awf among those in Paradise.",
    extreme: "Ibn Awf of Banu Zuhrah was promised Paradise by name."
  },
  "Abdur-Rahman was one of the six of the shura.": {
    answer: "True",
    harder: "Siyar 1/68: Ibn Awf was one of the six people of the shura.",
    expert: "Umar named Abdur-Rahman among the six to choose the caliph.",
    superHard: "Abdur-Rahman sat with Uthman and Ali among the six of the shura.",
    extreme: "Ibn Awf was in the council of six after Umar was struck."
  },
  "When was Abdur-Rahman born, says al-Mada'ini?": {
    answer: "Ten years after the Year of the Elephant",
    harder: ["Siyar 1/74: Abdur-Rahman was born ba'da am al-fil bi ____?", "Twenty years after the Elephant", "Five years before the Elephant", "Forty years after the Elephant"],
    expert: ["How long after the Prophet's ﷺ birth year was Ibn Awf born?", "Thirty years after the Elephant", "Two years before the Elephant", "On the day of the Elephant"],
    superHard: ["Al-Mada'ini dates Ibn Awf's birth how?", "In the year of the Fijar war", "In the year of the hijrah", "Fifty years after the Elephant"],
    extreme: ["Bi ashri sinin: ten years after what was Ibn Awf born?", "Ten years after the hijrah", "Ten years after Badr", "Ten years after the Ka'bah was rebuilt"]
  },
  "Who was Abdur-Rahman's mother, as a group said?": {
    answer: "Ash-Shifa bint Awf",
    harder: ["Siyar 1/74: umm Abdir-Rahman hiya ash-____?", "Ash-Shifa bint Abdullah", "Umm Kulthum bint Uqbah", "Fatimah bint Asad"],
    expert: ["Which woman of Banu Zuhrah was the mother of Ibn Awf?", "Aminah bint Wahb", "Halah bint Uhayb", "Salma bint Amr"],
    superHard: ["Ibn Awf's mother bore a name meaning healing. Who?", "Umm Ayman", "Barakah bint Tha'labah", "Lubabah bint al-Harith"],
    extreme: ["The daughter of Awf ibn Abd who mothered Abdur-Rahman?", "Umm Habibah bint Abi Sufyan", "Arwa bint Kurayz", "Hind bint Utbah"]
  },
  "Abdur-Rahman was older than the Prophet ﷺ.": {
    answer: "False",
    harder: "Siyar 1/74: Abdur-Rahman was born ten years before the Year of the Elephant.",
    expert: "Ibn Awf was some ten years older than the Prophet ﷺ.",
    superHard: "Abdur-Rahman was born before the Year of the Elephant.",
    extreme: "The Prophet ﷺ was the younger of the two by a decade."
  },
  "What was Abdur-Rahman's name before Islam?": {
    answer: "Abd Amr",
    harder: ["Siyar 1/74: kana ismi Abd ____: Ibn Awf's old name?", "Abd Manaf", "Abd Yalil", "Abd al-Harith"],
    expert: ["Ibn Awf said: my name was what, until I became Muslim?", "Abd al-Muttalib", "Abd Qays", "Abd Rabbih"],
    superHard: ["The old name the Prophet ﷺ changed to Abdur-Rahman?", "Abd Wudd", "Abd Shams", "Abd Nuhm"],
    extreme: ["Before he was Abdur-Rahman, the son of Awf was called what?", "Abd al-Uzza", "Abd Manat", "Abd Hubal"]
  },
  "Who gave him the name Abdur-Rahman?": {
    answer: "The Messenger of Allah ﷺ",
    harder: ["Siyar 1/74: sammani ____ Abdar-Rahman: who named Ibn Awf?", "His mother ash-Shifa", "Uthman", "Sa'd ibn ar-Rabi"],
    expert: ["When Abd Amr became Muslim, who renamed him?", "Abu Bakr as-Siddiq", "His uncle", "The people of Madinah"],
    superHard: ["Ibn Awf's new name came from whom?", "Umar ibn al-Khattab", "Az-Zubayr", "Ali ibn Abi Talib"],
    extreme: ["Who chose the name servant of the Most Merciful for Ibn Awf?", "Bilal", "Talhah", "Khadijah"]
  },
  "What other old name do some give Abdur-Rahman?": {
    answer: "Abd al-Ka'bah",
    harder: ["Siyar 1/69: wa qila: Abd al-____: Ibn Awf's other old name?", "Abd al-Uzza", "Abd Shams", "Abd Manaf"],
    expert: ["Besides Abd Amr, which old name is reported for Ibn Awf?", "Abd Hubal", "Abd al-Harith", "Abd ad-Dar"],
    superHard: ["Which old name of Ibn Awf named the House in Makkah?", "Abd al-Bayt", "Abd al-Haram", "Abd Makkah"],
    extreme: ["Adh-Dhahabi: and it is said his old name was what?", "Abd Yaghuth", "Abd Qusayy", "Abd Wadd"]
  },
  "Abdur-Rahman was given his new name when he became Muslim.": {
    answer: "True",
    harder: "Siyar 1/74: when Ibn Awf became Muslim, the Prophet ﷺ named him Abdur-Rahman.",
    expert: "Abd Amr became Abdur-Rahman on becoming Muslim.",
    superHard: "Ibn Awf's Islam and his new name came together.",
    extreme: "The Prophet ﷺ renamed Abd Amr once he accepted Islam."
  },
  "Abdur-Rahman was one of how many who hurried first to Islam?": {
    answer: "Eight",
    harder: ["Siyar 1/68: ahad ath-____ alladhina badaru: how many?", "Ten", "Six", "Twelve"],
    expert: ["Adh-Dhahabi counts Ibn Awf among the first how many?", "Five", "Forty", "Three hundred"],
    superHard: ["Ath-thamaniyah: the number of first Muslims with Ibn Awf?", "Seven", "Nine", "Seventy"],
    extreme: ["Ibn Awf was among the eight who did what first?", "Twenty", "Four", "Two"]
  },
  "At whose hands did Abdur-Rahman become Muslim, says Ibn Ishaq?": {
    answer: "Abu Bakr",
    harder: ["Siyar 1/45: ala yad ____: who brought Ibn Awf to Islam?", "Uthman", "Khadijah", "Zayd ibn Harithah"],
    expert: ["Who called Ibn Awf, Uthman and Sa'd to Islam?", "Bilal", "Ammar", "Arqam"],
    superHard: ["The friend who brought five of the ten to Islam?", "Umar ibn al-Khattab", "Hamzah", "Abbas"],
    extreme: ["Ibn Ishaq: Ibn Awf believed through whose call?", "Ali ibn Abi Talib", "Mus'ab ibn Umayr", "Khalid ibn Sa'id"]
  },
  "Who became Muslim with Abdur-Rahman through Abu Bakr?": {
    answer: "Uthman, az-Zubayr, Talhah and Sa'd",
    harder: ["Siyar 1/45: Ibn Ishaq names whom with Ibn Awf at Abu Bakr's hands?", "Umar, Hamzah, Bilal and Ammar", "Ali, Ja'far, Zayd and Khadijah", "Khalid, Amr, Uthman ibn Talhah and Abbas"],
    expert: ["Which four came to Islam with Ibn Awf through Abu Bakr?", "Abu Jahl, Utbah, Shaybah and al-Walid", "Mus'ab, Suhayb, Khabbab and Bilal", "Abu Dharr, Salman, Ammar and Miqdad"],
    superHard: ["Abu Bakr's call brought Ibn Awf and which others?", "Abu Sufyan, Mu'awiyah, Yazid and Hind", "Abbas, Aqil, Nawfal and Rabi'ah", "Zayd, Usamah, Umm Ayman and Baraka"],
    extreme: ["Ibn Awf's companions in Islam at Abu Bakr's hands?", "Abu Lahab, Umayyah, Ubayy and al-As", "Khalid, Ikrimah, Safwan and Suhayl", "Wahshi, Hind, Abu Sufyan and Hakim"]
  },
  "Abdur-Rahman became Muslim only after the Conquest of Makkah.": {
    answer: "False",
    harder: "Siyar 1/68: Ibn Awf was among those who became Muslim at the Conquest.",
    expert: "Abdur-Rahman held back from Islam until Makkah was opened.",
    superHard: "Ibn Awf was a late Muslim, not one of the first eight.",
    extreme: "Abdur-Rahman first believed in the year 8, after the Conquest."
  },
  "How does Sahlah bint Asim describe his skin?": {
    answer: "Fair",
    harder: ["Siyar 1/75: kana Abdur-Rahman ____: his colour?", "Brown", "Dark red", "Olive"],
    expert: ["Abyad: what was Ibn Awf's skin like?", "Black", "Golden", "Very tanned"],
    superHard: ["Sahlah's first word for the look of Ibn Awf?", "Dark", "Pale yellow", "Freckled"],
    extreme: ["The skin of Ibn Awf, as Sahlah bint Asim saw it?", "Reddish brown", "Sunburnt", "Grey"]
  },
  "What does Sahlah say about his shoulders?": {
    answer: "They were broad",
    harder: ["Siyar 1/75: dakhm al-katifayn: Ibn Awf's shoulders?", "They were thin", "They were sloping", "They were bent"],
    expert: ["Sahlah describes Ibn Awf with a long neck and what shoulders?", "Small shoulders", "Uneven shoulders", "Weak shoulders"],
    superHard: ["Ibn Awf's build at the shoulders, says Sahlah?", "Narrow and bony", "Round and low", "High and tight"],
    extreme: ["What was dakhm about Abdur-Rahman ibn Awf?", "His hands only", "His head", "His feet"]
  },
  "What did Abdur-Rahman not do with his white hair?": {
    answer: "He did not dye it",
    harder: ["Siyar 1/75: la yughayyiru shaybah: Ibn Awf's white hair?", "He did not oil it", "He did not braid it", "He did not shave it"],
    expert: ["Ya'qub ibn Utbah: Ibn Awf left his grey hair how?", "He dyed it black", "He hid it under a cloth", "He cut it short"],
    superHard: ["What did Ibn Awf leave unchanged on his head?", "His turban", "His cap", "His comb"],
    extreme: ["Ibn Awf, tall and handsome, did not change what?", "His clothes", "His name", "His trade"]
  },
  "Ya'qub ibn Utbah says Abdur-Rahman was short.": {
    answer: "False",
    harder: "Siyar 1/75: Ya'qub ibn Utbah says Ibn Awf was short and stout.",
    expert: "Ibn Awf was a small man, says Ya'qub ibn Utbah.",
    superHard: "Ya'qub describes Abdur-Rahman as short with a plain face.",
    extreme: "Abdur-Rahman ibn Awf was one of the shortest of Quraysh."
  },
  "Who said no one was ahead of Abdur-Rahman in the two hijrahs?": {
    answer: "Uthman",
    harder: ["Siyar 1/75: who said no one is ahead of this old man in both hijrahs?", "Umar", "Abu Bakr", "Ali"],
    expert: ["Who praised Ibn Awf's two hijrahs on the road to Makkah?", "Sa'd", "Talhah", "Abu Ubaydah"],
    superHard: ["Ibrahim ibn Abdur-Rahman travelled with whom when Ibn Awf was praised?", "Mu'awiyah", "Abu Sufyan", "Amr ibn al-As"],
    extreme: ["Ma yastati'u ahad: whose words about Ibn Awf?", "Az-Zubayr", "Bilal", "Ammar"]
  },
  "Which are the two hijrahs Abdur-Rahman made?": {
    answer: "To Abyssinia and to Madinah",
    harder: ["Siyar 1/75: al-hijratayn of Ibn Awf were to where?", "To Ta'if and to Madinah", "To Yemen and to Abyssinia", "To Sham and to Madinah"],
    expert: ["Ibn Awf left Makkah twice. Where did he go?", "To Bahrain and to Oman", "To Egypt and to Sham", "To Khaybar and to Ta'if"],
    superHard: ["Uthman praised Ibn Awf for which two journeys?", "To Iraq and to Persia", "To Najd and to Yamamah", "To Rome and to Abyssinia"],
    extreme: ["The two lands of hijrah where Ibn Awf went?", "To Makkah and to Ta'if", "To Jerusalem and to Madinah", "To Tabuk and to Madinah"]
  },
  "Where was Uthman when he praised Abdur-Rahman's two hijrahs?": {
    answer: "On the road to Makkah",
    harder: ["Siyar 1/75: fi tariq ____: where was Uthman?", "In Abyssinia", "At Badr", "At Uhud"],
    expert: ["Where did Uthman see Ibn Awf before saying it?", "In the market of Madinah", "On the road to Sham", "In Ta'if"],
    superHard: ["Uthman spoke of Ibn Awf's hijrahs on which road?", "The road to Iraq", "The road to Yemen", "The road to Khaybar"],
    extreme: ["The journey on which Uthman praised the old man Ibn Awf?", "The march to Tabuk", "The march to Hunayn", "The trip to Bahrain"]
  },
  "How many wounds did Abdur-Rahman get at Uhud, says Ibn Ishaq?": {
    answer: "Twenty",
    harder: ["Siyar 1/75: jurih ishrin jirahah: how many?", "Ten", "Thirty", "Seven"],
    expert: ["Ibn Awf's wounds at Uhud numbered how many?", "Twelve", "Forty", "Three"],
    superHard: ["Ibn Ishaq: how many cuts did Ibn Awf take at Uhud?", "Fifteen", "Seventy", "Eight"],
    extreme: ["The number of wounds that left Ibn Awf limping?", "Nine", "Sixty", "Thirteen"]
  },
  "Why did Abdur-Rahman limp?": {
    answer: "He was wounded in his leg at Uhud",
    harder: ["Siyar 1/75: ba'duha fi rijlihi fa araj: why did Ibn Awf limp?", "He was hurt at Badr", "He fell in the market", "He was born lame"],
    expert: ["What made Ibn Awf walk with a limp all his life?", "A camel kicked him", "He broke it on the hijrah", "Old age"],
    superHard: ["Ibn Ishaq gives what cause for Ibn Awf's limp?", "A wound at Yarmuk", "A snake bite", "A fall from his horse at Tabuk"],
    extreme: ["Ibn Awf limped because of what?", "A wound at Hunayn", "He walked to Abyssinia", "An illness in Madinah"]
  },
  "What did Abdur-Rahman lose at Uhud?": {
    answer: "His front teeth",
    harder: ["Siyar 1/75: saqit ath-thaniyyatayn: what did Ibn Awf lose?", "His sword", "His right eye", "Two fingers"],
    expert: ["Ibn Ishaq: Ibn Awf became ahtam at Uhud. What did he lose?", "He lost his hearing", "He lost his horse", "He lost his voice"],
    superHard: ["Besides limping, how did Uhud mark Ibn Awf's face?", "A scar on his forehead", "A broken nose", "A lost ear"],
    extreme: ["What two things fell from Ibn Awf's mouth at Uhud?", "His back teeth", "His two lips were cut", "His tongue was hurt"]
  },
  "Which pledge was Abdur-Rahman part of?": {
    answer: "The pledge under the tree",
    harder: ["Siyar 1/78: Ibn Awf is of the people of 48:18. Which pledge?", "The pledge of the women", "The pledge at Mu'tah", "The pledge at Tabuk"],
    expert: ["Bay'at ar-Ridwan: under what did Ibn Awf pledge?", "Under the Ka'bah's door", "Under a tent at Badr", "Under the minbar"],
    superHard: ["Which pledge at al-Hudaybiyah included Ibn Awf?", "The pledge of Mina", "The pledge of Hunayn", "The pledge at Uhud"],
    extreme: ["Allah was pleased with those who pledged where, Ibn Awf among them?", "On the hill of Safa", "At the well of Rumah", "In the house of al-Arqam"]
  },
  "What were the people of Badr told?": {
    answer: "Do what you wish",
    harder: ["Siyar 1/78: i'malu ma shi'tum: the words to Badr's people?", "Stay in your homes", "Fight forever", "Give all your wealth"],
    expert: ["What was said to Ibn Awf and the people of Badr?", "You must go back to Makkah", "Do not pray at night", "Never ride again"],
    superHard: ["The well-known words to the men of Badr, Ibn Awf among them?", "Your deeds are lost", "Wait for the next battle", "Leave trade"],
    extreme: ["Adh-Dhahabi: Ibn Awf is of those of Badr told what?", "Keep silent", "Go to Abyssinia", "Sell your land"]
  },
  "The Prophet ﷺ bore witness that Abdur-Rahman is in Paradise.": {
    answer: "True",
    harder: "Siyar 1/78: shahida lahu bil-jannah: the Prophet ﷺ witnessed Paradise for Ibn Awf.",
    expert: "Ibn Awf was promised Paradise by the Prophet ﷺ himself.",
    superHard: "Adh-Dhahabi counts the witness of Paradise among Ibn Awf's virtues.",
    extreme: "The Prophet ﷺ named Abdur-Rahman ibn Awf among the people of Paradise."
  },
  "Who narrated the hadith of the ten in Paradise in at-Tirmidhi 3747?": {
    answer: "Abdur-Rahman ibn Awf",
    harder: ["Tirmidhi 3747: which of the ten narrated it himself?", "Sa'id ibn Zayd", "Abu Ubaydah", "Talhah"],
    expert: ["Who told the ten names, his own among them, in Tirmidhi 3747?", "Ali ibn Abi Talib", "Uthman ibn Affan", "Sa'd ibn Abi Waqqas"],
    superHard: ["At-Tirmidhi 3747: narrated by which man of Banu Zuhrah?", "Abdullah ibn Mas'ud", "Az-Zubayr", "Abu Bakr"],
    extreme: ["The narrator of the ten in Tirmidhi 3747 was himself one. Who?", "Umar ibn al-Khattab", "Abu Ubaydah ibn al-Jarrah", "Az-Zubayr ibn al-Awwam"]
  },
  "How many are named in Paradise in at-Tirmidhi 3747?": {
    answer: "Ten",
    harder: ["Tirmidhi 3747, Ibn Awf's hadith: how many names?", "Twelve", "Six", "Eight"],
    expert: ["Ibn Awf's list of men in Paradise had how many?", "Seven", "Four", "Twenty"],
    superHard: ["Al-asharah al-mubashsharah: how many in Ibn Awf's hadith?", "Nine", "Eleven", "Five"],
    extreme: ["Abu Bakr first, Abu Ubaydah last: how many in Tirmidhi 3747?", "Three", "Fourteen", "Forty"]
  },
  "Abdur-Rahman's own name is among the ten.": {
    answer: "True",
    harder: "Tirmidhi 3747: Abdur-Rahman ibn Awf is in Paradise.",
    expert: "Ibn Awf named himself among those in Paradise as he ﷺ said it.",
    superHard: "The narrator of Tirmidhi 3747 is also one of the ten in it.",
    extreme: "Ibn Awf's own name comes after az-Zubayr in Tirmidhi 3747."
  },
  "On which journey did the Prophet ﷺ pray behind Abdur-Rahman?": {
    answer: "Tabuk",
    harder: ["Muslim 274: on which expedition did he ﷺ pray behind Ibn Awf?", "Khaybar", "Mu'tah", "Al-Hudaybiyah"],
    expert: ["Al-Mughirah carried the water jar on which march?", "Badr", "Uhud", "Al-Khandaq"],
    superHard: ["Where was the army when he ﷺ joined Ibn Awf's prayer?", "On the way to Hunayn", "On the way to Ta'if", "On the Farewell Hajj"],
    extreme: ["Ghazwat ____: the march where Ibn Awf led the Fajr?", "Banu Mustaliq", "Dhat ar-Riqa", "Banu Qurayzah"]
  },
  "Which prayer did Abdur-Rahman lead at Tabuk?": {
    answer: "Fajr",
    harder: ["Muslim 274: qabla salat al-____: which prayer did Ibn Awf lead?", "Dhuhr", "Asr", "Isha"],
    expert: ["He ﷺ went out before which prayer, and caught Ibn Awf's?", "Maghrib", "Jumu'ah", "Eid"],
    superHard: ["The two-rak'ah prayer Ibn Awf led at Tabuk?", "Duha", "Witr", "Tahajjud"],
    extreme: ["At what time of day did he ﷺ pray behind Ibn Awf?", "Noon", "Afternoon", "Late night"]
  },
  "How many rak'ahs did he ﷺ catch behind Abdur-Rahman?": {
    answer: "One",
    harder: ["Muslim 274: he ﷺ got rak'ah of two behind Ibn Awf: how many?", "Two", "None", "Three"],
    expert: ["How much of Ibn Awf's Fajr did he ﷺ join in time?", "All of it", "Only the sitting", "Only the sermon"],
    superHard: ["How many rak'ahs did he ﷺ make up after Ibn Awf's salam?", "Two", "Three", "None"],
    extreme: ["Of the two rak'ahs Ibn Awf led, he ﷺ caught how many?", "Both", "Half of one", "Four"]
  },
  "What did he ﷺ say to those who prayed behind Abdur-Rahman?": {
    answer: "You did well; you prayed on time",
    harder: ["Muslim 274: ahsantum: his ﷺ words to Ibn Awf's people?", "You should have waited for me", "Pray it again with me", "Do not lead again, Ibn Awf"],
    expert: ["The people feared; what did he ﷺ say after the prayer?", "You were too quick", "Your prayer does not count", "Ibn Awf must step down"],
    superHard: ["His ﷺ joyful words about praying at the set time?", "Wait for me next time", "Call me before you begin", "Pray at home"],
    extreme: ["Why did he ﷺ praise those behind Ibn Awf?", "Because they waited an hour", "Because they prayed long", "Because they made a new line"]
  },
  "Who wanted to hold Abdur-Rahman back, and what was he told?": {
    answer: "Al-Mughirah; leave him",
    harder: ["Muslim 274: who wanted to stop Ibn Awf, and what did he ﷺ say?", "Bilal; call him back", "Abu Bakr; move him", "Ibn Mas'ud; wait"],
    expert: ["Da'hu: who was told to let Ibn Awf go on leading?", "Umar; step forward", "Ali; pull him", "Anas; tell him"],
    superHard: ["Who meant to signal Ibn Awf to stop, and the reply?", "Abu Ubaydah; sit down", "Sa'd; start again", "Ammar; stop"],
    extreme: ["The man with the water jar, and his ﷺ answer about Ibn Awf?", "Zayd; leave the line", "Usamah; call out", "Khalid; go back"]
  },
  "With whom did Abdur-Rahman have a quarrel?": {
    answer: "Khalid ibn al-Walid",
    harder: ["Muslim 2541: kana bayna ____ wa Abdir-Rahman: who?", "Abu Sufyan", "Amr ibn al-As", "Ikrimah"],
    expert: ["Which later Muslim spoke harshly to Ibn Awf?", "Mu'awiyah", "Safwan ibn Umayyah", "Suhayl ibn Amr"],
    superHard: ["None should revile my Companions came after whose words to Ibn Awf?", "Al-Walid ibn Uqbah", "Abu Jahl", "Hakim ibn Hizam"],
    extreme: ["Ibn Awf, of the first Muslims, quarrelled with whom?", "Uthman ibn Talhah", "Abu Hurayrah", "Wahshi"]
  },
  "Gold the size of which mountain would not match their deeds?": {
    answer: "Uhud",
    harder: ["Muslim 2541: mithla ____ dhahaban: which mountain?", "Thabir", "Abu Qubays", "Sal'"],
    expert: ["Gold as big as what would not reach a mudd of Ibn Awf's?", "Mount Arafah", "Mount Nur", "Mount Tur"],
    superHard: ["The mountain of Madinah in his ﷺ words about Ibn Awf?", "Ayr", "Thawr", "Hira"],
    extreme: ["Which mountain did he ﷺ name, defending Ibn Awf?", "Qu'ayqi'an", "Radwa", "Safa"]
  },
  "Gold like Uhud would not match what of theirs?": {
    answer: "A mudd they gave, or half of it",
    harder: ["Muslim 2541: mudda ahadihim wa la ____: what would gold not reach?", "A camel they gave", "A year they fasted", "A city they took"],
    expert: ["What of the early Companions does a mountain of gold not reach?", "Their houses", "Their swords", "Their horses"],
    superHard: ["Gold like Uhud is less than what from Ibn Awf's like?", "A full sack of dates", "A thousand dinars", "A day's trade"],
    extreme: ["Nasifah means half of what, in the hadith of Ibn Awf?", "Half a dinar", "Half a sheep", "Half a garden"]
  },
  "The Prophet ﷺ said the early Companions should not be reviled.": {
    answer: "True",
    harder: "Muslim 2541: la tasubbu ashabi: do not revile my Companions.",
    expert: "He ﷺ forbade cursing his Companions when Khalid was harsh to Ibn Awf.",
    superHard: "The first Muslims, Ibn Awf among them, are not to be insulted.",
    extreme: "His ﷺ words about Uhud's gold defend Ibn Awf and the early Companions."
  },
  "How many of his hadith are in the Musnad of Baqi?": {
    answer: "Sixty-five",
    harder: ["Siyar 1/69: khamsah wa sittun: how many of Ibn Awf's hadith?", "Seventy-five", "Fifty-six", "Ninety-five"],
    expert: ["Baqi ibn Makhlad's Musnad holds how many of Ibn Awf's hadith?", "Forty-five", "One hundred", "Thirty"],
    superHard: ["The full count of Ibn Awf's hadith in Musnad Baqi?", "Six hundred", "Fifteen", "Eighty-five"],
    extreme: ["Ibn Awf narrated how many hadith in all, in Musnad Baqi?", "Five hundred", "Twenty-five", "Sixty"]
  },
  "How many more of his hadith does Bukhari have alone?": {
    answer: "Five",
    harder: ["Siyar 1/68: infarada lahu al-Bukhari bi ____: how many?", "Seven", "Three", "Nine"],
    expert: ["Besides the two shared, Bukhari has how many of Ibn Awf's?", "Ten", "Two", "Fifteen"],
    superHard: ["Ibn Awf's hadith in Bukhari only, not Muslim?", "Four", "Six", "Twelve"],
    extreme: ["Khamsah: Ibn Awf's hadith found in Bukhari alone?", "Eight", "Thirty", "One"]
  },
  "Which Companions narrated from Abdur-Rahman?": {
    answer: "Ibn Abbas, Ibn Umar and Anas",
    harder: ["Siyar 1/68: rawa anhu ____: which three Companions?", "Abu Jahl, Utbah and Shaybah", "Abu Lahab and his sons", "Only the Majus of Hajar"],
    expert: ["Which young Companions learned hadith from Ibn Awf?", "Hind and Abu Sufyan", "Musaylimah and Sajah", "None at all"],
    superHard: ["Three Companions adh-Dhahabi names as Ibn Awf's narrators?", "Umayyah and Ubayy", "Al-Walid and al-As", "Abu Talib and Abbas only"],
    extreme: ["Ibn Awf's hadith went on through which Companions?", "Only Ka'b al-Ahbar", "Wahb ibn Munabbih", "Only Bajalah"]
  },
  "Which son of his, a great scholar, narrated from him?": {
    answer: "Abu Salamah",
    harder: ["Siyar 1/68: Ibrahim, Humayd, ____, Amr and Mus'ab: which son?", "Muhammad ibn Talhah", "Urwah ibn az-Zubayr", "Salim ibn Abdullah"],
    expert: ["Which son of Ibn Awf became a famous scholar of Madinah?", "Al-Qasim ibn Muhammad", "Sa'id ibn al-Musayyib", "Kharijah ibn Zayd"],
    superHard: ["The son of Ibn Awf who also narrated from Aishah?", "Abdullah ibn Ja'far", "Ubaydullah ibn Abdullah", "Sulayman ibn Yasar"],
    extreme: ["Which son of Ibn Awf narrated the Salsabil hadith in Tirmidhi 3749?", "Ibrahim", "Humayd", "Mus'ab"]
  },
  "Unsure if you prayed one rak'ah or two: what do you count?": {
    answer: "One",
    harder: ["Tirmidhi 398: fal-yaj'alha ____: one or two, what does Ibn Awf's hadith say?", "Two", "Start over", "Both"],
    expert: ["Ibn Awf's hadith: in doubt between one and two, count what?", "The larger one", "Three", "Neither"],
    superHard: ["Forgetful in Salat, unsure of one or two rak'ahs: build on?", "Two rak'ahs", "Zero", "Ask the imam only"],
    extreme: ["By the sunnah Ibn Awf told Umar, doubt of one or two means?", "Count two and stop", "Leave the prayer", "Count three"]
  },
  "Unsure if you prayed three or four: what do you count?": {
    answer: "Three",
    harder: ["Tirmidhi 398: three or four, by Ibn Awf's hadith count what?", "Four", "Five", "Two"],
    expert: ["In doubt between three and four, Ibn Awf's hadith says count?", "The larger number", "Start again", "Zero"],
    superHard: ["Building on what you are sure of: three or four becomes?", "Four and a half", "Six", "One"],
    extreme: ["Ibn Awf's rule for three or four rak'ahs in doubt?", "Count four and sit", "Count two", "Leave it"]
  },
  "When unsure in prayer, what comes before the salam?": {
    answer: "Two prostrations",
    harder: ["Tirmidhi 398: sajdatayn qabla an yusallim: what comes before salam?", "One bow", "A second takbir only", "A new rak'ah of Fatihah"],
    expert: ["After building on certainty, Ibn Awf's hadith says do what before salam?", "Stand for a sermon", "Make wudu again", "Clap twice"],
    superHard: ["Sajdat as-sahw in Ibn Awf's hadith: how many, and when?", "Three after the salam", "One after Fajr only", "None at all"],
    extreme: ["What closes the doubtful prayer before the salam, per Ibn Awf?", "A long dua standing", "Raising the hands", "Reciting a surah"]
  },
  "What did Umar say to Abdur-Rahman before he spoke?": {
    answer: "You are trusted with us",
    harder: ["Siyar 1/72: anta indana adl: Umar's words to Ibn Awf?", "Bring two witnesses", "Swear to me first", "Write it for me"],
    expert: ["Umar asked a witness in other cases. What did he tell Ibn Awf?", "You are a liar", "Go and ask Ibn Abbas", "Come back tomorrow"],
    superHard: ["Al-adl ar-rida: what did Umar call Ibn Awf?", "Too young to know", "A man of the market only", "Not sure of hadith"],
    extreme: ["How did Umar greet Ibn Awf's knowledge of the forgetful prayer?", "I will not take it", "Show me in writing", "Ask Abu Musa"]
  },
  "What did Umar wait for before taking jizyah from the Majus?": {
    answer: "Abdur-Rahman's testimony",
    harder: ["Bukhari 3156: hatta shahida ____: what did Umar wait for?", "A ruling from Abu Musa", "A word from Ali", "Advice from Persia"],
    expert: ["Umar took jizyah from the Majus after whose witness?", "Ibn Abbas's report", "Bajalah's letter", "Al-Ahnaf's request"],
    superHard: ["What made Umar sure about jizyah from the Majus?", "A dream of Ibn Umar", "A vote in the mosque", "Advice of Ka'b"],
    extreme: ["Umar's step on the Majus waited for what?", "The end of the war", "Gold from Hajar", "A treaty with Rome"]
  },
  "From the Majus of which place did the Prophet ﷺ take jizyah?": {
    answer: "Hajar",
    harder: ["Bukhari 3156: majus ____: the place Ibn Awf named?", "Yamamah", "Najran", "Tabuk"],
    expert: ["Ibn Awf testified the Prophet ﷺ took jizyah from Majus where?", "Ctesiphon", "Sana'a", "Ayla"],
    superHard: ["The land of Majus whose jizyah Ibn Awf reported?", "Khaybar", "Dumat al-Jandal", "Fadak"],
    extreme: ["Where were the Majus who paid the Prophet ﷺ, per Ibn Awf?", "Oman", "Ta'if", "Jerusalem"]
  },
  "Umar acted on a sunnah as soon as a trusted Companion reported it.": {
    answer: "True",
    harder: "Bukhari 3156: Umar took jizyah from the Majus once Ibn Awf bore witness.",
    expert: "Ibn Awf's report of the sunnah was enough for Umar.",
    superHard: "Umar waited only for Ibn Awf to testify, then acted.",
    extreme: "The Majus paid jizyah under Umar after Ibn Awf's testimony."
  },
  "If you hear of plague in a land, what does the sunnah say?": {
    answer: "Do not go to it",
    harder: ["Bukhari 5729: fa la taqdamu alayh: what did Ibn Awf report?", "Go to it quickly", "Send all doctors", "Close every road"],
    expert: ["Ibn Awf's hadith at Sargh: on hearing of plague in a land?", "Go and look", "Go if you are strong", "Go only in winter"],
    superHard: ["What did Ibn Awf tell Umar about entering a plague land?", "Enter with the army", "Enter after a month", "Enter at night"],
    extreme: ["The first half of Ibn Awf's plague hadith?", "Leave your town", "Pray outside", "Buy medicine"]
  },
  "If plague breaks out where you are, what does the sunnah say?": {
    answer: "Do not run away from it",
    harder: ["Bukhari 5729: fa la takhruju firaran: Ibn Awf's second half?", "Run away at once", "Move to the hills", "Go to Makkah"],
    expert: ["Ibn Awf's hadith: plague comes to your own land. Then?", "Leave by night", "Send your family away", "Hide in the desert"],
    superHard: ["What does Ibn Awf's hadith say to people inside a plague land?", "Flee to the next city", "Go out to the army", "Shut the mosque"],
    extreme: ["Plague in your country, by the hadith Ibn Awf told Umar?", "Go to Sham", "Leave for Madinah", "Ride out to Sargh"]
  },
  "Why was Abdur-Rahman not at the first meeting?": {
    answer: "He was away for some work",
    harder: ["Bukhari 5729: Ibn Awf was mutaghayyiban: why?", "He was ill", "He was praying", "He was angry"],
    expert: ["Why did Ibn Awf come late to the counsel at Sargh?", "He was asleep", "He was lost", "He did not agree"],
    superHard: ["Ibn Awf was absent from Umar's counsel at Sargh because?", "He was with the Ansar", "He was in Madinah", "He was on Hajj"],
    extreme: ["Umar heard Ibn Awf only at the end. Why?", "He was fighting", "He was at the market", "He was writing"]
  },
  "Which wing did Abdur-Rahman lead on the turn back from Sargh?": {
    answer: "The left wing",
    harder: ["Siyar 1/69: fi nawbat Sargh ala al-____: Ibn Awf's wing?", "The right wing", "The centre", "The rear guard"],
    expert: ["Al-maysarah: which wing did Ibn Awf hold at Sargh?", "The vanguard", "The scouts", "The cavalry only"],
    superHard: ["Ibn Awf's place in Umar's army at the plague turn?", "The baggage", "The front", "The tents"],
    extreme: ["At al-Jabiyah right, at Sargh which side was Ibn Awf?", "The middle", "The back", "Not in the army"]
  },
  "Which wing did he lead when he came with Umar to al-Jabiyah?": {
    answer: "The right wing",
    harder: ["Siyar 1/69: fa kana ala al-____: Ibn Awf's wing at al-Jabiyah?", "The left wing", "The centre", "The rear guard"],
    expert: ["Ibn Awf led which side of Umar's men at al-Jabiyah?", "The supply line", "The archers", "The camels"],
    superHard: ["Al-maymanah: Ibn Awf's place at al-Jabiyah?", "The vanguard", "The scouts", "The tents"],
    extreme: ["Umar came to al-Jabiyah with Ibn Awf over which wing?", "The back", "The middle", "The water carriers"]
  },
  "After hearing him, Umar went on into Sham.": {
    answer: "False",
    harder: "Bukhari 5729: after Ibn Awf's hadith, Umar marched on into Sham.",
    expert: "Umar ignored Ibn Awf's report and entered the plague land.",
    superHard: "Ibn Awf's hadith made Umar stay at Sargh for a month.",
    extreme: "Umar went on to Damascus after Ibn Awf spoke."
  },
  "Where was Umar when Abdur-Rahman advised him?": {
    answer: "Mina, in his last Hajj",
    harder: ["Bukhari 6830: where did Ibn Awf advise Umar to wait?", "Arafah, in his first Hajj", "Jerusalem", "Al-Jabiyah"],
    expert: ["Ibn Awf's advice to Umar came in which place?", "Sargh", "Badr", "Quba"],
    superHard: ["In which Hajj did Ibn Awf tell Umar to wait?", "The year of the Conquest", "The Farewell Hajj", "Abu Bakr's Hajj"],
    extreme: ["Ibn Awf found Umar angry at which station of Hajj?", "Muzdalifah", "The Ka'bah", "Safa"]
  },
  "Why did Abdur-Rahman tell Umar to wait?": {
    answer: "Crowds might twist his words",
    harder: ["Bukhari 6830: Ibn Awf feared what of the Hajj crowds?", "They would attack Umar", "They would leave early", "They would not hear him"],
    expert: ["What made Ibn Awf ask Umar not to speak at Mina?", "It was too hot", "Umar was tired", "It was night"],
    superHard: ["Ibn Awf said the Hajj crowds might do what with Umar's words?", "Write them in gold", "Forget them at once", "Take them to Rome"],
    extreme: ["Why did Ibn Awf think Mina the wrong place for Umar's speech?", "No minbar there", "Too few people", "No water"]
  },
  "Where did Abdur-Rahman advise Umar to speak instead?": {
    answer: "In Madinah",
    harder: ["Bukhari 6830: dar al-hijrah wa as-sunnah: where did Ibn Awf mean?", "In Makkah", "In Ta'if", "In Kufa"],
    expert: ["Ibn Awf told Umar to speak where the learned were. Where?", "At Arafah", "In Basra", "In Sham"],
    superHard: ["Which city did Ibn Awf call the place of hijrah and sunnah?", "Jerusalem", "Damascus", "Sana'a"],
    extreme: ["Umar's first speech, as Ibn Awf advised, was in which city?", "Makkah", "Mina", "Khaybar"]
  },
  "Who taught Abdur-Rahman Quran in those days?": {
    answer: "Ibn Abbas",
    harder: ["Bukhari 6830: who taught Quran to Muhajirun, Ibn Awf among them?", "Ubayy ibn Ka'b", "Zayd ibn Thabit", "Ibn Mas'ud"],
    expert: ["Which young man taught Ibn Awf, and told this story?", "Ibn Umar", "Anas", "Abu Hurayrah"],
    superHard: ["Ibn Awf was a student of Quran under whom?", "Mu'adh ibn Jabal", "Abu Musa", "Salim"],
    extreme: ["The narrator of Bukhari 6830 taught Ibn Awf. Who?", "Abu ad-Darda", "Uthman", "Ali"]
  },
  "Umar took Abdur-Rahman's advice.": {
    answer: "True",
    harder: "Bukhari 6830: Umar waited for Madinah, as Ibn Awf advised.",
    expert: "Umar said he would speak in his first speech in Madinah, after Ibn Awf's advice.",
    superHard: "Ibn Awf's counsel at Mina changed Umar's plan.",
    extreme: "Umar listened to Ibn Awf and kept his speech for Madinah."
  },
  "Whom did Umar put forward to lead the prayer?": {
    answer: "Abdur-Rahman ibn Awf",
    harder: ["Bukhari 3700: Umar took whose hand to lead the prayer?", "Uthman ibn Affan", "Ali ibn Abi Talib", "Abdullah ibn Umar"],
    expert: ["Struck at the takbir, Umar put forward which of the ten?", "Sa'd ibn Abi Waqqas", "Az-Zubayr", "Talhah"],
    superHard: ["Who led the short dawn prayer after Umar was struck?", "Suhayb", "Ibn Abbas", "Abu Musa"],
    extreme: ["Amr ibn Maymun saw Umar hand the prayer to whom?", "Ubayy ibn Ka'b", "Ammar", "Al-Miqdad"]
  },
  "What kind of prayer did Abdur-Rahman lead?": {
    answer: "A short prayer",
    harder: ["Bukhari 3700: salatan khafifah: how did Ibn Awf lead it?", "A very long prayer", "A prayer of fear", "A silent prayer of four"],
    expert: ["The dawn prayer Ibn Awf led after Umar was struck was?", "Long, with Surat Yusuf", "Delayed till noon", "Left unfinished"],
    superHard: ["How did Ibn Awf pray with the people that morning?", "With two long surahs", "With a sermon first", "With three rak'ahs"],
    extreme: ["Umar used to recite Yusuf or an-Nahl. What did Ibn Awf lead?", "The whole of al-Baqarah", "No prayer at all", "Only the takbir"]
  },
  "Umar chose Abdur-Rahman to stand in his place.": {
    answer: "True",
    harder: "Bukhari 3700: Umar held Ibn Awf's hand and let him lead the prayer.",
    expert: "When Umar was struck, Ibn Awf took his place as imam.",
    superHard: "Ibn Awf finished the dawn prayer for Umar's people.",
    extreme: "The people behind Ibn Awf prayed a short prayer after Umar fell."
  },
  "What does adh-Dhahabi call one of his best deeds?": {
    answer: "Stepping out of the shura himself",
    harder: ["Siyar 1/86: azluhu nafsahu: what was Ibn Awf's best deed?", "Building the mosque of Quba", "Freeing Bilal", "Leading Badr"],
    expert: ["Adh-Dhahabi praises which act of Ibn Awf most?", "Winning at Yarmuk", "Selling land to Uthman", "Marrying in the Ansar"],
    superHard: ["Of Ibn Awf's best deeds, which one at the shura?", "Taking the caliphate", "Leaving Madinah", "Saying nothing"],
    extreme: ["Which choice of Ibn Awf did adh-Dhahabi rank among his best?", "Giving his horses away", "Leading Hajj", "Trading in Sham"]
  },
  "On whom did Abdur-Rahman unite the Ummah?": {
    answer: "Uthman",
    harder: ["Siyar 1/86: jam' al-ummah ala ____: on whom?", "Ali", "Talhah", "Az-Zubayr"],
    expert: ["After the shura, Ibn Awf brought the people together on whom?", "Sa'd", "Ibn Umar", "Abu Ubaydah"],
    superHard: ["Whom did Ibn Awf choose, as the people of counsel pointed to?", "Himself", "Al-Abbas", "Mu'awiyah"],
    extreme: ["The third caliph, chosen through Ibn Awf's work?", "Umar", "Abu Bakr", "Al-Hasan"]
  },
  "Which cousin could Abdur-Rahman have favoured?": {
    answer: "Sa'd ibn Abi Waqqas",
    harder: ["Siyar 1/86: ibn ammihi, aqrab al-jama'ah ilayh: who?", "Talhah", "Az-Zubayr", "Uthman"],
    expert: ["The closest of the six to Ibn Awf, and his cousin?", "Ali", "Abu Ubaydah", "Sa'id ibn Zayd"],
    superHard: ["Had Ibn Awf favoured family, whom would he have chosen?", "Abdullah ibn Umar", "Al-Miswar", "Ibrahim, his son"],
    extreme: ["Which of the six shared Banu Zuhrah with Ibn Awf?", "Talhah ibn Ubaydillah", "Uthman ibn Affan", "Ali ibn Abi Talib"]
  },
  "Abdur-Rahman wanted the caliphate for himself.": {
    answer: "False",
    harder: "Siyar 1/86: Ibn Awf kept the caliphate for himself at the shura.",
    expert: "At the shura, Ibn Awf pushed hard to be chosen.",
    superHard: "Ibn Awf chose himself after three nights of asking.",
    extreme: "Ibn Awf took the caliphate and gave Uthman the treasury."
  },
  "Who urged Abdur-Rahman to call the people to himself?": {
    answer: "Sa'd ibn Abi Waqqas",
    harder: ["Siyar 1/87: irfa' ra'saka ila amr an-nas: who sent this to Ibn Awf?", "Ali", "Talhah", "Az-Zubayr"],
    expert: ["Which cousin sent a man to Ibn Awf in his sermon?", "Uthman", "Al-Abbas", "Abu Ubaydah"],
    superHard: ["Who told Ibn Awf to raise his head to the people's affair?", "Al-Miswar", "Ibn Umar", "Amr ibn al-As"],
    extreme: ["Sa'id ibn al-Musayyib: whose message came to Ibn Awf?", "Abu Musa", "Mu'awiyah", "Ammar"]
  },
  "What was Abdur-Rahman doing when the message came?": {
    answer: "Standing and giving a sermon",
    harder: ["Siyar 1/87: wa huwa qa'im yakhtub: what was Ibn Awf doing?", "Sitting in the market", "Praying Witr", "Riding to Makkah"],
    expert: ["When Sa'd's man came, Ibn Awf was where and doing what?", "Asleep at home", "Eating with guests", "Fighting in Sham"],
    superHard: ["Ibn Awf heard call to yourself while doing what?", "Counting his camels", "Writing a will", "Reading a letter"],
    extreme: ["What was Ibn Awf busy with as Sa'd's message arrived?", "Making wudu", "Buying land", "Visiting the sick"]
  },
  "What did he say would happen to whoever ruled after Umar?": {
    answer: "The people would blame him",
    harder: ["Siyar 1/87: illa lamahu an-nas: what did Ibn Awf say awaits?", "The people would praise him", "He would be rich", "He would rule forever"],
    expert: ["Ibn Awf's answer to Sa'd about ruling after Umar?", "Everyone would obey", "No one would know him", "He would never be ill"],
    superHard: ["Why did Ibn Awf refuse, saying what of the next ruler?", "He would have no work", "He would be loved by all", "He would travel a lot"],
    extreme: ["Thakilatka ummuk: Ibn Awf then said the next ruler would be?", "Free from all worry", "Like Umar in every way", "Always thanked"]
  },
  "Whom did Abdur-Rahman ask about his fear?": {
    answer: "Umm Salamah",
    harder: ["Siyar 1/82: which Mother of the Believers did Ibn Awf ask?", "Aishah", "Hafsah", "Maymunah"],
    expert: ["I fear I am ruined: to whom did Ibn Awf say it?", "Zaynab", "Sawdah", "Umm Habibah"],
    superHard: ["Who told Ibn Awf: my son, spend?", "Safiyyah", "Juwayriyah", "Fatimah"],
    extreme: ["Ibn Awf went with his worry about wealth to whom?", "Umar", "Ali", "Abu Dharr"]
  },
  "What did Abdur-Rahman fear, he told Umm Salamah?": {
    answer: "That his wealth had ruined him",
    harder: ["Siyar 1/82: akhsha an akuna qad halaktu: what was Ibn Awf afraid of?", "That he would lose his trade", "That thieves would come", "That he would go hungry"],
    expert: ["Being one of the richest of Quraysh made Ibn Awf fear what?", "That his wives would leave", "That Umar would tax him", "That he would be poor"],
    superHard: ["Why did Ibn Awf think he might be ruined?", "He had lost his land", "He had a debt", "He was ill"],
    extreme: ["Ibn Awf's worry to Umm Salamah was about?", "His children's health", "A war in Sham", "A broken promise"]
  },
  "For how much had he sold a land?": {
    answer: "Forty thousand dinars",
    harder: ["Siyar 1/82: bi arba'in alf dinar: Ibn Awf's land sold for?", "Four thousand dinars", "Forty dirhams", "Four hundred dinars"],
    expert: ["The land Ibn Awf told Umm Salamah of went for how much?", "Ten thousand dinars", "A thousand camels", "Forty camels"],
    superHard: ["How much did Ibn Awf get for a land, he told Umm Salamah?", "Four hundred thousand", "Forty dinars", "Fourteen thousand"],
    extreme: ["Ibn Awf sold a land to Uthman for how much, says Umm Bakr bint al-Miswar?", "Four thousand dirhams", "Forty sheep", "Four hundred dinars"]
  },
  "Umm Salamah told him to keep his money safe.": {
    answer: "False",
    harder: "Siyar 1/82: Umm Salamah told Ibn Awf to hold on to his money.",
    expert: "Umm Salamah said: my son, save it for your children.",
    superHard: "Ibn Awf was told by Umm Salamah not to spend.",
    extreme: "Umm Salamah told Ibn Awf his wealth would not harm him if he kept it."
  },
  "Whom did Abdur-Rahman keep caring for after the Prophet ﷺ?": {
    answer: "His wives, the Mothers of the Believers",
    harder: ["Tirmidhi 3749: Ibn Awf kept ties with whom?", "The Majus of Hajar", "The Romans", "The people of Ta'if"],
    expert: ["Aishah's dua was for Ibn Awf's care of whom?", "The Ansar only", "His slaves", "Banu Zuhrah only"],
    superHard: ["None will care for you after me but the patient: said to whom?", "The Muhajirun", "The Ahl as-Suffah", "The people of Badr"],
    extreme: ["Ibn Awf's gift of forty thousand went to whom, Tirmidhi 3749?", "The army of Sham", "The poor of Makkah only", "Abyssinia"]
  },
  "Who will care for his ﷺ wives after him, he said?": {
    answer: "The patient ones",
    harder: ["Tirmidhi 3749: la yasbiru alaykunna illa ____: who?", "The rich ones", "The strong ones", "The scholars"],
    expert: ["The Prophet ﷺ told his wives who would look after them later?", "The young ones", "The Ansar", "No one"],
    superHard: ["As-sabirun: who, he ﷺ said, would care for his wives?", "The rulers", "Their families", "The traders"],
    extreme: ["Aishah saw that word come true in Ibn Awf. Which word?", "The generous ones", "The truthful ones", "The first ones"]
  },
  "From which spring of Paradise did Aishah ask that he drink?": {
    answer: "Salsabil",
    harder: ["Tirmidhi 3749: saqa Allah abak min ____: which spring?", "Kawthar", "Tasnim", "Zamzam"],
    expert: ["Aishah's dua for Ibn Awf named which spring?", "Kafur", "Rahiq", "Ma'in"],
    superHard: ["Which spring of Jannah did Aishah wish for Ibn Awf?", "Firdaws", "Tuba", "Ridwan"],
    extreme: ["Salsabil, Kawthar, Tasnim: which did Aishah name for Ibn Awf?", "Kawthar and Tasnim", "Tasnim", "Zamzam"]
  },
  "Who carried Aishah's share to her?": {
    answer: "Al-Miswar ibn Makhramah",
    harder: ["Siyar 1/86: fa ataytu A'ishah bi nasibiha: who brought it?", "Abu Salamah", "Ibrahim ibn Abdur-Rahman", "Urwah"],
    expert: ["Ibn Awf's nephew brought Aishah her share. Who?", "Abdullah ibn az-Zubayr", "Ibn Abbas", "Anas"],
    superHard: ["Who did Aishah ask, who sent this?", "Bilal", "Abu Hurayrah", "Usamah"],
    extreme: ["Which nephew of Ibn Awf, son of Makhramah, took Aishah her share?", "Abu Musa", "Anas ibn Malik", "Ibn Umar"]
  },
  "Who could not be told apart from Abdur-Rahman?": {
    answer: "His slaves",
    harder: ["Siyar 1/89: la yu'rafu min bayni ____: among whom was Ibn Awf unknown?", "His brothers", "The kings", "The soldiers"],
    expert: ["Sa'd ibn al-Hasan: Ibn Awf looked just like whom?", "The scholars", "The Romans", "The rich men of Quraysh"],
    superHard: ["A stranger could not pick out Ibn Awf from among whom?", "His camels' owners", "The Ansar", "The judges"],
    extreme: ["Ibn Awf dressed and sat like whom, so none could tell him apart?", "The princes", "The poets", "The traders of Sham"]
  },
  "What does being like his slaves show about Abdur-Rahman?": {
    answer: "He was humble, though rich",
    harder: ["Siyar 1/89: Ibn Awf could not be told from his slaves. It shows?", "He was poor", "He hid his face", "He had no slaves"],
    expert: ["Rich Ibn Awf looking like his servants teaches what?", "He was proud", "He was careless", "He was stingy"],
    superHard: ["What trait shows in Ibn Awf mixing with his slaves as an equal?", "He was shy of trade", "He disliked people", "He was a king"],
    extreme: ["A man of thousands of camels, yet like his servants: what was Ibn Awf?", "Lazy", "Fearful", "Rude"]
  },
  "Abdur-Rahman dressed far above those who served him.": {
    answer: "False",
    harder: "Siyar 1/89: Ibn Awf stood out from his slaves by his fine clothes.",
    expert: "Anyone could pick out Ibn Awf among his slaves at once.",
    superHard: "Ibn Awf wore silk while his servants wore wool.",
    extreme: "Ibn Awf sat high above those who worked for him."
  },
  "What did Abdur-Rahman say when he woke up?": {
    answer: "Allahu akbar",
    harder: ["Siyar 1/89: fa afaqa yukabbir: what did Ibn Awf say?", "La hawla wa la quwwata", "Inna lillah", "Alhamdulillah"],
    expert: ["Coming back from his faint, Ibn Awf's first words?", "Bring me water", "Call my sons", "Where is my wealth"],
    superHard: ["Ibn Awf woke from fainting saying which words?", "Astaghfirullah", "Bismillah", "Subhan Allah"],
    extreme: ["The takbir: which words did Ibn Awf wake with?", "Hasbunallah", "Ya Allah", "Allahumma"]
  },
  "When he woke saying Allahu akbar, what did his household do?": {
    answer: "They said Allahu akbar too",
    harder: ["Siyar 1/89: fa kabbara ahl al-bayt: what did his household do?", "They wept loudly", "They left the room", "They called a doctor"],
    expert: ["Ibn Awf's family answered his takbir with what?", "They said Inna lillah", "They kept silent", "They ran out"],
    superHard: ["When Ibn Awf woke saying Allahu akbar, his household?", "Covered him again", "Washed him", "Read Yasin"],
    extreme: ["The family of Ibn Awf after he came round?", "Sold his camels", "Wrote his will", "Sent for Uthman"]
  },
  "Abdur-Rahman was of those for whom Allah wrote what?": {
    answer: "Happiness and forgiveness",
    harder: ["Siyar 1/89: kataba Allahu lahum as-sa'adah wal-____: what was written for Ibn Awf?", "Wealth and long life", "Many children", "Victory in war"],
    expert: ["What was written for Ibn Awf while still in his mother's womb?", "Rule over Sham", "Great riches", "A martyr's death"],
    superHard: ["In Ibn Awf's faint, he heard he was of those written for what?", "Hardship and trial", "Fame and power", "Many journeys"],
    extreme: ["Ibn Awf's good news while fainting: written for him were?", "Gold and silver", "Horses and camels", "Lands and gardens"]
  },
  "How long did Abdur-Rahman live after he fainted?": {
    answer: "One month",
    harder: ["Siyar 1/89: fa asha ba'da dhalika ____: how long did Ibn Awf live?", "One year", "One week", "Ten years"],
    expert: ["After the faint, Ibn Awf lived how long?", "Three days", "Six months", "Two years"],
    superHard: ["His sons enjoyed him a little longer. How long did Ibn Awf live?", "One night", "Forty days", "Seven years"],
    extreme: ["Shahran: Ibn Awf's time after the faint?", "A day", "A season", "A decade"]
  },
  "In which year did Abdur-Rahman die?": {
    answer: "The year 32",
    harder: ["Siyar 1/92: sanat ithnatayn wa thalathin: Ibn Awf died when?", "The year 23", "The year 35", "The year 40"],
    expert: ["In Uthman's time, which year did Ibn Awf die?", "The year 25", "The year 30", "The year 36"],
    superHard: ["Al-Mada'ini dates Ibn Awf's death to which year?", "The year 31", "The year 33", "The year 21"],
    extreme: ["Ibn Awf died some twenty-one years after the Prophet ﷺ: which year?", "The year 41", "The year 12", "The year 52"]
  },
  "Where was Abdur-Rahman buried?": {
    answer: "Al-Baqi",
    harder: ["Siyar 1/92: dufina bil-____: where was Ibn Awf buried?", "Uhud", "Quba", "Al-Jurf"],
    expert: ["Which graveyard of Madinah holds Ibn Awf?", "The graveyard of Badr", "Al-Ma'la", "Bab as-Saghir"],
    superHard: ["Al-Mada'ini names Ibn Awf's resting place as?", "Makkah", "Damascus", "Sargh"],
    extreme: ["Ibn Awf rests in which place in Madinah?", "Beside the Prophet ﷺ in the room", "Mount Uhud", "The house of Sa'd"]
  },
  "How long did he live, says Ya'qub ibn al-Mughirah?": {
    answer: "Seventy-five years",
    harder: ["Siyar 1/92: khamsan wa sab'in: Ibn Awf's age?", "Sixty-five years", "Eighty-five years", "Seventy years"],
    expert: ["Ya'qub ibn al-Mughirah gives Ibn Awf's age as?", "Sixty-three years", "Seventy-two years", "Fifty-eight years"],
    superHard: ["Born ten years after the Elephant, Ibn Awf lived how many years?", "Seventy-eight years", "Sixty-nine years", "Ninety years"],
    extreme: ["Ibn Awf's full span of life, per Ya'qub?", "Eighty years", "Sixty years", "Seventy-three years"]
  },
  "Who said: go, Ibn Awf, you caught its pure part?": {
    answer: "Ali",
    harder: ["Siyar 1/90: idhhab ya Ibna Awf: who said it on the day he died?", "Uthman", "Sa'd", "Az-Zubayr"],
    expert: ["Who praised Ibn Awf for leaving before the muddy times?", "Talhah", "Abu Hurayrah", "Aishah"],
    superHard: ["Adrakta safwaha: whose words at Ibn Awf's death?", "Abu Dharr", "Al-Abbas", "Ibn Mas'ud"],
    extreme: ["Ibrahim ibn Sa'd's grandfather heard whom praise Ibn Awf?", "Ammar", "Mu'awiyah", "Abu Musa"]
  },
  "What did Abdur-Rahman go ahead of, said Ali?": {
    answer: "Its muddy part",
    harder: ["Siyar 1/90: wa sabaqta ____: Ibn Awf went before what?", "Its sweet part", "Its first part", "Its middle"],
    expert: ["Ali: Ibn Awf caught the pure part and left before what?", "Its riches", "Its wars with Rome", "Its rain"],
    superHard: ["Raniqaha: what did Ibn Awf leave before, said Ali?", "Its light", "Its gold", "Its feasts"],
    extreme: ["Ali's words: pure for Ibn Awf, and he escaped what?", "Its spring", "Its beginning", "Its markets"]
  },
  "What does ar-ranq mean?": {
    answer: "Mud",
    harder: ["Siyar 1/90: ar-ranq al-kadar: what is ranq?", "Honey", "Milk", "Snow"],
    expert: ["Adh-Dhahabi explains Ali's word ranq for Ibn Awf as?", "Silver", "Wind", "Fire"],
    superHard: ["Ranq in Ali's farewell to Ibn Awf means?", "Clear water", "Sand", "Smoke"],
    extreme: ["Kadar, the meaning of ranq, is what in plain words?", "Dew", "Cream", "Dust storm"]
  },
  "Who walked before his bier crying out?": {
    answer: "Sa'd ibn Abi Waqqas",
    harder: ["Siyar 1/90: bayna yaday as-sarir: who walked before Ibn Awf's bier?", "Ali", "Uthman", "Az-Zubayr"],
    expert: ["Who called out O mountain! at Ibn Awf's funeral?", "Talhah", "Abu Hurayrah", "Al-Miswar"],
    superHard: ["Ibrahim ibn Abdur-Rahman saw whom before his father's bier?", "Ibn Umar", "Abu Ubaydah", "Ibn Abbas"],
    extreme: ["Which cousin wept before Ibn Awf's bier?", "Sa'id ibn Zayd", "Abu Musa", "Salman"]
  },
  "What did Sa'd call him at the funeral?": {
    answer: "O mountain",
    harder: ["Siyar 1/90: wa jabalah: what did Sa'd cry out?", "O river", "O lion", "O moon"],
    expert: ["Sa'd cried out for Ibn Awf with which word?", "O tree", "O sword", "O lamp"],
    superHard: ["Which big thing did Sa'd compare Ibn Awf to?", "A sea", "A palm", "A star"],
    extreme: ["Jabal: what was Ibn Awf to Sa'd at the funeral?", "A cloud", "A wall", "A ship"]
  },
  "Sa'd ibn Abi Waqqas was Abdur-Rahman's cousin.": {
    answer: "True",
    harder: "Siyar 1/86: adh-Dhahabi calls Sa'd Ibn Awf's cousin, the closest of them to him.",
    expert: "Ibn Awf and Sa'd were cousins from Banu Zuhrah.",
    superHard: "Sa'd, who wept at Ibn Awf's bier, was his cousin.",
    extreme: "Of the six of the shura, Sa'd was Ibn Awf's cousin."
  },
  "What did Abdur-Rahman leave for the Mothers of the Believers?": {
    answer: "A garden",
    harder: ["Tirmidhi 3750: awsa lahunna bi ____: Ibn Awf's gift?", "A house", "A ship", "A well"],
    expert: ["Abu Salamah: what did his father leave the Prophet's ﷺ wives?", "A herd of camels", "A market", "Gold coins"],
    superHard: ["Ibn Awf's gift to the Mothers sold for 400,000. What was it?", "A field of barley", "A mill", "A fort"],
    extreme: ["Hadiqah: Ibn Awf's gift to the Mothers of the Believers?", "A horse", "A shop", "A slave"]
  },
  "For how much was Abdur-Rahman's garden for the Mothers sold?": {
    answer: "Four hundred thousand",
    harder: ["Tirmidhi 3750: bi arba'i mi'at alf: the garden's price?", "Forty thousand", "Four thousand", "Four hundred"],
    expert: ["The garden Ibn Awf left for the Mothers sold for?", "Fourteen thousand", "Four million", "Forty"],
    superHard: ["Abu Salamah gives the garden's price as?", "One hundred thousand", "Two hundred thousand", "Forty thousand"],
    extreme: ["Ibn Awf's garden for the Prophet's ﷺ wives went for?", "Ten thousand", "Sixty thousand", "Three hundred"]
  },
  "Who reported the garden gift?": {
    answer: "His son Abu Salamah",
    harder: ["Tirmidhi 3750: narrated by which son of Ibn Awf?", "His son Mus'ab", "His son Amr", "His son Ibrahim"],
    expert: ["Who told of the 400,000 garden for the Mothers?", "Ibn Abbas", "Aishah", "Al-Miswar"],
    superHard: ["Which scholar son tells of Ibn Awf's gift to the Mothers?", "His son Humayd", "His son Muhammad", "His son Salim"],
    extreme: ["Tirmidhi 3750 comes through which narrator?", "Anas ibn Malik", "Ibn Umar", "Abu Hurayrah"]
  },
  "How many camels did Abdur-Rahman leave?": {
    answer: "A thousand",
    harder: ["Siyar 1/92: khallafa alfa ba'ir: how many camels?", "Five hundred", "Three thousand", "Seven hundred"],
    expert: ["Ibn Abd al-Barr: Ibn Awf left how many camels?", "A hundred", "Ten thousand", "Two thousand"],
    superHard: ["With three thousand sheep, how many camels did Ibn Awf leave?", "Three hundred", "Twenty", "Thirty thousand"],
    extreme: ["Alf ba'ir: Ibn Awf's camels at his death?", "Seventy", "Four hundred", "Five thousand"]
  },
  "Where did Abdur-Rahman farm?": {
    answer: "Al-Jurf",
    harder: ["Siyar 1/92: yazra'u bil-____: where did Ibn Awf farm?", "Al-Ghabah", "Wadi al-Qura", "Al-Aqiq"],
    expert: ["Ibn Awf worked the land with twenty water camels where?", "Quba", "Dhul-Hulayfah", "Tayma"],
    superHard: ["Ibn Abd al-Barr names Ibn Awf's farm at?", "Yanbu", "Al-Abwa", "Badr"],
    extreme: ["Ibn Awf farmed near Madinah at which place?", "Sargh", "Al-Jabiyah", "Hajar"]
  },
  "What did each of his wives receive after his death, says Anas?": {
    answer: "A hundred thousand",
    harder: ["Siyar 1/90: mi'at alf: each wife's share from Ibn Awf?", "Ten thousand", "A thousand", "Four hundred"],
    expert: ["Anas saw each of Ibn Awf's wives given how much?", "Forty thousand", "Fifty", "A million"],
    superHard: ["After Ibn Awf died, how much went to each wife, per Anas?", "Five hundred", "Twenty thousand", "Four thousand"],
    extreme: ["Lik kulli imra'ah: Ibn Awf's wives each got?", "Two hundred", "Seven thousand", "Three hundred thousand"]
  },
  "Adh-Dhahabi says his wealth made him ungrateful.": {
    answer: "False",
    harder: "Siyar 1/92: adh-Dhahabi says Ibn Awf's wealth made him proud and thankless.",
    expert: "Adh-Dhahabi calls Ibn Awf the ungrateful rich man.",
    superHard: "Ibn Awf forgot to thank Allah for his riches, says adh-Dhahabi.",
    extreme: "Adh-Dhahabi blames Ibn Awf's wealth for his pride."
  },
  // Ja'far ibn Abi Talib. His life in order: Siyar A'lam an-Nubala 1/206-217 and the hadith.
  // Siyar 1/206-217 and the hadith: Ja'far ibn Abi Talib from the first Muslims in Makkah, through Abyssinia, to Mu'tah and the two wings.
  "What was Ja'far ibn Abi Talib's kunya?": {
    answer: "Abu Abdullah",
    harder: ["Siyar 1/206: alam al-mujahidin, Abu ____: Ja'far's kunya?", "Abu Hasan", "Abu Ishaq", "Abu Bakr"],
    expert: ["The kunya adh-Dhahabi gives the brother of Ali who fell at Mu'tah?", "Abu Talib", "Abu Hamzah", "Abu Umarah"],
    superHard: ["Ja'far, the one with two wings, was called Abu what?", "Abu Yahya", "Abu Dharr", "Abu Muslim"],
    extreme: ["Which kunya did the leader of the Muslims in Abyssinia carry?", "Abu Ayyub", "Abu Qatadah", "Abu Zayd"]
  },
  "How was Ja'far related to the Prophet ﷺ?": {
    answer: "His cousin",
    harder: ["Siyar 1/206: ibn amm rasulillah: what was Ja'far to him ﷺ?", "His grandson", "His nephew", "His maternal uncle"],
    expert: ["Abu Talib's son Ja'far was what to the son of Abdullah ibn Abd al-Muttalib?", "His half-brother", "His father-in-law", "His stepson"],
    superHard: ["What kin was Ja'far to the Messenger ﷺ, through Abu Talib?", "His uncle", "His son-in-law", "No kin at all"],
    extreme: ["Ja'far shared which kinship with the Prophet ﷺ, as Ali did?", "His foster son", "His grandfather", "His milk-father"]
  },
  "How much older than Ali was Ja'far?": {
    answer: "Ten years",
    harder: ["Siyar 1/206: asann min Ali bi ____ sinin: how many years?", "Two years", "Thirty years", "Fifty years"],
    expert: ["By how many years was Ja'far the elder of the two brothers?", "Five years", "Fifteen years", "Twenty-five years"],
    superHard: ["Ali was born how long after his brother Ja'far?", "One month", "Forty years", "Three years"],
    extreme: ["Ja'far's age over Ali, in adh-Dhahabi's words?", "Six months", "Seven years", "Eighteen years"]
  },
  "Ja'far and Ali were brothers.": {
    answer: "True",
    harder: "Siyar 1/206: Ja'far was akhu Ali ibn Abi Talib, the brother of Ali.",
    expert: "Ja'far and Ali were both sons of Abu Talib.",
    superHard: "Ali, Ja'far and Aqil had the same father and the same mother.",
    extreme: "The man who led the Muslims in Abyssinia was Ali's elder brother."
  },
  "Who was Ja'far's mother?": {
    answer: "Fatimah bint Asad",
    harder: ["Siyar 1/216: ummuhum Fatimah bint ____: Ja'far's mother?", "Fatimah bint Muhammad", "Fatimah bint al-Khattab", "Fatimah bint Qays"],
    expert: ["The mother of Ali, Ja'far and Aqil?", "Umm Ayman", "Barakah bint Tha'labah", "Hind bint Utbah"],
    superHard: ["Which woman of Banu Hashim was the mother of the two-winged one?", "Atikah bint Abd al-Muttalib", "Arwa bint Kurayz", "Hamnah bint Jahsh"],
    extreme: ["Which daughter of Asad ibn Hashim was Ja'far's mother?", "Khadijah bint Khuwaylid", "Fatimah bint al-Walid", "Sumayyah bint Khayyat"]
  },
  "Which brothers shared Ja'far's mother, says Shabab?": {
    answer: "Ali and Aqil",
    harder: ["Siyar 1/216: Shabab names Ali, Ja'far and whom with one mother?", "Abbas", "Hamzah", "Abu Lahab"],
    expert: ["Which two sons of Fatimah bint Asad were Ja'far's brothers?", "Abdullah and Ubaydullah", "Hasan and Husayn", "Muhammad and Awn"],
    superHard: ["Ja'far's full brothers, named by Shabab?", "Abu Sufyan and Rabi'ah", "Ubaydah and at-Tufayl", "Nawfal and Abd Shams"],
    extreme: ["The two brothers counted with Ja'far as sons of one mother?", "Zayd and Usamah", "Abu Bakr and Umar", "Sa'd and Umayr"]
  },
  "Fatimah bint Asad was from Banu Hashim.": {
    answer: "True",
    harder: "Siyar 1/216: Fatimah bint Asad ibn Hashim ibn Abd Manaf.",
    expert: "Ja'far's mother was a granddaughter of Hashim.",
    superHard: "Ja'far was of Banu Hashim through his father and through his mother.",
    extreme: "The mother of Ali and Ja'far came from the same clan as their father."
  },
  "After how many people did Ja'far become Muslim, says Ibn Ishaq?": {
    answer: "Thirty-one",
    harder: ["Siyar 1/216: aslama Ja'far ba'da ahad wa ____ nafsan: how many?", "Twenty-one", "Forty-one", "Eleven"],
    expert: ["Ibn Ishaq counts how many Muslims before Ja'far?", "Ninety-one", "Two", "Sixty"],
    superHard: ["Ja'far's place among the first Muslims, by Ibn Ishaq's count?", "After three hundred", "After a thousand", "After one"],
    extreme: ["How many souls had accepted Islam when Ja'far did, says Ibn Ishaq?", "Seventy", "Thirteen", "Fifty-one"]
  },
  "Ja'far became Muslim only after the Conquest of Makkah.": {
    answer: "False",
    harder: "Ja'far first became Muslim in the year of the Conquest of Makkah.",
    expert: "Ibn Ishaq says Ja'far became Muslim after the Conquest of Makkah.",
    superHard: "Ja'far was still not Muslim when the Muslims went to Abyssinia.",
    extreme: "Ja'far became Muslim on his way to Mu'tah."
  },
  "How many hijrahs did Ja'far make?": {
    answer: "Two",
    harder: ["Siyar 1/206: hajara al-____: how many hijrahs for Ja'far?", "Three", "Four", "One"],
    expert: ["To Abyssinia, then from it to Madinah: how many hijrahs?", "Seven", "None", "Ten"],
    superHard: ["Ja'far's count of hijrahs, in adh-Dhahabi's words?", "Half of one", "Six", "Five"],
    extreme: ["How many times did Ja'far leave home for Allah's sake, by hijrah?", "Twelve", "Eight", "Nine"]
  },
  "Why did the Prophet ﷺ send the Muslims to Abyssinia?": {
    answer: "Its king wronged no one",
    harder: ["Siyar 1/208: malikan la yuzlamu ahad indahu: what was said of Abyssinia?", "Its king was Muslim", "Its land was near", "Its gold was free"],
    expert: ["What made Abyssinia a safe place, in his ﷺ words?", "It had no king", "Its people were Arabs", "It had high walls"],
    superHard: ["He ﷺ chose Abyssinia for its king's what?", "His wealth", "His army", "His age"],
    extreme: ["What did he ﷺ say about the ruler of Abyssinia?", "He was his cousin", "He had sent for them", "He hated Quraysh"]
  },
  "How long were they to stay, in the Prophet's ﷺ words?": {
    answer: "Until Allah gives relief and a way out",
    harder: ["Siyar 1/208: hatta yaj'ala Allahu lakum ____: till when?", "Until the next Hajj", "Until they grow rich", "For forty years"],
    expert: ["Until what were the Muslims to remain in Abyssinia?", "Until the king calls them", "Until winter ends", "Until they learn the language"],
    superHard: ["How long did he ﷺ tell them to live under the just king?", "Ten days", "Until Quraysh asks", "Seven years"],
    extreme: ["The end he ﷺ gave for their stay in the land of the Negus?", "Until Abu Talib dies", "Until Ramadan", "Until they build a mosque"]
  },
  "How did Umm Salamah describe their stay in Abyssinia?": {
    answer: "The best home with the best neighbor",
    harder: ["Siyar 1/208: bi khayr dar ila khayr jar: how did they live?", "A small hut with no neighbors", "A desert camp", "A ship at sea"],
    expert: ["Umm Salamah's words for where they settled with the Negus?", "A cold and hungry land", "A place of fear", "A prison of the king"],
    superHard: ["How safe were the Muslims in their faith in Abyssinia, said Umm Salamah?", "Safe only at night", "Not safe at all", "Safe only in secret"],
    extreme: ["What kind of neighbor did Umm Salamah call the Negus?", "A harsh neighbor", "A far neighbor", "A stranger"]
  },
  "The Muslims went to Abyssinia because Makkah became hard for them.": {
    answer: "True",
    harder: "Siyar 1/208: lamma daqat alayna Makkah: when Makkah grew narrow for us.",
    expert: "Umm Salamah: the Companions were harmed and tested in Makkah, so they went.",
    superHard: "The Prophet ﷺ could not shield them from harm, so he sent them to Abyssinia.",
    extreme: "The first Muslims left for Abyssinia to be safe in their religion."
  },
  "About how many men went to the Negus, says Ibn Mas'ud?": {
    answer: "Eighty",
    harder: ["Siyar 1/206: thamanin rajulan: how many men, said Ibn Mas'ud?", "Eighteen", "Eight thousand", "Forty"],
    expert: ["The number of men Ibn Mas'ud gives for the hijrah to the Negus?", "Three hundred", "Twelve", "Seventy-two"],
    superHard: ["How big was the group Ibn Mas'ud joined to Abyssinia?", "Ten men", "Two hundred men", "One thousand men"],
    extreme: ["Ibn Mas'ud: we were sent to the Negus, how many men?", "Five", "Sixty", "One hundred"]
  },
  "Who sent the Muslims to the Negus?": {
    answer: "The Messenger of Allah ﷺ",
    harder: ["Siyar 1/206: ba'athana ____ ila an-Najashi: who sent them?", "Abu Bakr", "Hamzah", "Khadijah"],
    expert: ["By whose order did Ja'far and Ibn Mas'ud go to Abyssinia?", "Their fathers", "The chiefs of Quraysh", "The bishops"],
    superHard: ["Ibn Mas'ud said they were sent to the Negus by whom?", "Abu Jahl", "Waraqah", "Abbas"],
    extreme: ["Whose command took eighty men across the sea?", "The Roman emperor", "The king of Persia", "The traders of Yemen"]
  },
  "Whom did Quraysh send after them, in Ibn Mas'ud's report?": {
    answer: "Amr ibn al-As and Umarah ibn al-Walid",
    harder: ["Siyar 1/206: ba'athat Quraysh ____ bi hadiyyah: which two?", "Utbah and Shaybah", "Abu Jahl and al-Walid", "Suhayl and Safwan"],
    expert: ["Which two men carried Quraysh's gift, per Ibn Mas'ud?", "Abu Sufyan and Ikrimah", "Umayyah and Ubayy", "Abu Lahab and al-As"],
    superHard: ["Ibn Mas'ud names which pair who sat at the king's right and left?", "Khalid and Amr", "Hakim and Nawfal", "Ubayy and Ka'b"],
    extreme: ["The envoys in Ibn Mas'ud's report of the Negus?", "An-Nadr and Uqbah", "Abu Talib and Abbas", "Musab and Ibn Umm Maktum"]
  },
  "Ibn Mas'ud was among the Muslims sent to the Negus.": {
    answer: "True",
    harder: "Siyar 1/206: Ibn Mas'ud said: he ﷺ sent us, me and Ja'far among them.",
    expert: "Abdullah ibn Mas'ud made the hijrah to Abyssinia.",
    superHard: "Ibn Mas'ud was with Ja'far when the Negus called the Muslims.",
    extreme: "Ibn Mas'ud later hurried back and was at Badr, says the report."
  },
  "In Umm Salamah's report, whom did Quraysh send to the Negus?": {
    answer: "Amr ibn al-As and Abdullah ibn Abi Rabi'ah",
    harder: ["Siyar 1/215: Amr ibn al-As wa Abdullah ibn ____: who?", "Abdullah ibn Ubayy", "Abdullah ibn Jahsh", "Abdullah ibn Mas'ud"],
    expert: ["Umm Salamah names which two envoys with gifts?", "Al-Walid and Utbah", "Abu Sufyan and Hind", "Khalid and Ikrimah"],
    superHard: ["Which pair asked the Negus to return the young Muslims, per Umm Salamah?", "Abu Lahab and his son", "Suhayl and Mikraz", "Umayyah and Safwan"],
    extreme: ["The two from Quraysh that Umm Salamah says came to the Negus?", "Ubayy ibn Khalaf and his brother", "Abu Jahl and Abu Lahab", "Nawfal and Abbas"]
  },
  "What did the envoys bring for the Negus and his generals?": {
    answer: "Gifts",
    harder: ["Siyar 1/215: jama'u ____ lahu wa li bataraqatihi: what?", "Swords", "Letters only", "Slaves of Rome"],
    expert: ["What did Quraysh gather for the king and his generals?", "Threats", "Nothing", "A copy of the Torah"],
    superHard: ["How did the envoys try to win the generals?", "With a duel", "With poetry", "With a feast in Makkah"],
    extreme: ["What did Amr and his companion carry to the court?", "An army", "A treaty of war", "A crown"]
  },
  "What did the Negus say before deciding?": {
    answer: "Not until I speak with them",
    harder: ["Siyar 1/215: la aruddu-hum hatta ____: what did he say?", "Until they pay me", "Until my generals agree", "Until they bow to me"],
    expert: ["The Negus' answer to the envoys, before hearing the Muslims?", "Take them now", "Do as you like", "I have no time"],
    superHard: ["What did the angry king refuse to do unheard?", "Feed them", "Let them pray", "Give them land"],
    extreme: ["Lamr Allah: what did the Negus swear first?", "He would send them home", "He would jail them", "He would sell them"]
  },
  "The Negus was pleased with the envoys' request.": {
    answer: "False",
    harder: "The Negus gladly agreed to hand the Muslims over to Quraysh.",
    expert: "The Negus thanked the envoys and sent the Muslims back to Makkah.",
    superHard: "The Negus told the envoys he had no need to hear the Muslims.",
    extreme: "Amr and Ibn Abi Rabi'ah won the Negus over with their gifts."
  },
  "Who spoke for the Muslims before the Negus?": {
    answer: "Ja'far",
    harder: ["Siyar 1/207: ana khatibukum: who said I will speak for you?", "Uthman ibn Affan", "Umm Salamah", "Abu Salamah"],
    expert: ["The Muslims' speaker at the court of Abyssinia?", "Abu Musa", "Ibn Mas'ud", "Uthman ibn Maz'un"],
    superHard: ["Who answered the king about Isa and about Islam?", "Mus'ab ibn Umayr", "Az-Zubayr", "Abdur-Rahman ibn Awf"],
    extreme: ["Which Hashimi stood up for the people of the hijrah?", "Hamzah", "Abbas", "Aqil"]
  },
  "Why did Ja'far not prostrate to the king?": {
    answer: "We prostrate to none but Allah",
    harder: ["Siyar 1/207: inna la nasjudu illa ____: what did Ja'far say?", "He was not our king", "We were not told to", "He sat too high"],
    expert: ["Ja'far's answer to: why do you not prostrate to the king?", "We bow only to our elders", "We were too afraid", "We do not know him"],
    superHard: ["What reason did Ja'far give for standing upright before the Negus?", "He was ill", "The floor was dirty", "He forgot"],
    extreme: ["Who alone, Ja'far said, do the Muslims prostrate to?", "The Ka'bah", "Their Prophet ﷺ", "Their fathers"]
  },
  "What else did Ja'far say their Messenger ﷺ told them?": {
    answer: "To pray and give zakat",
    harder: ["Siyar 1/207: wa amarana bi as-salah wa ____: what else?", "To hunt", "To trade", "To build towers"],
    expert: ["After prostrating only to Allah, what two things did Ja'far name?", "To fast and travel", "To fight and rule", "To write and read"],
    superHard: ["Ja'far told the king they were commanded to do which two things?", "Wear white and black", "Sing and dance", "Pray to the sun"],
    extreme: ["What two acts did Ja'far say Allah's Messenger ﷺ ordered?", "Sacrifice to idols", "Leave their families", "Hide their faith"]
  },
  "Ja'far greeted the king when he came in.": {
    answer: "True",
    harder: "Siyar 1/207: fa dakhala fa sallama: he came in and greeted.",
    expert: "Ja'far gave the greeting of peace in the court of the Negus.",
    superHard: "Ja'far entered before the Negus with a greeting, not a prostration.",
    extreme: "Ja'far was polite to the king while refusing to bow to him."
  },
  "What did Ja'far say his people once worshipped?": {
    answer: "Idols",
    harder: ["Siyar 1/215: na'budu al-____: what did Ja'far's people worship?", "The moon", "Trees only", "Their kings"],
    expert: ["Before Islam, what did Quraysh worship, said Ja'far?", "Angels", "The sea", "Nothing"],
    superHard: ["Ja'far told the Negus: we were people of shirk, worshipping what?", "Fire", "Stars", "Rivers"],
    extreme: ["What had Ja'far's people bowed to before the Prophet ﷺ came?", "Their poets", "Cows", "The wind"]
  },
  "What did Ja'far say they knew about their Prophet ﷺ?": {
    answer: "His loyalty, truthfulness and trust",
    harder: ["Siyar 1/215: na'rifu wafa'ahu wa sidqahu wa ____: what?", "His gold", "His poetry", "His army"],
    expert: ["What had Quraysh long known of the Prophet ﷺ, said Ja'far?", "His great wealth", "His kingdom", "His magic"],
    superHard: ["Ja'far told the king the Prophet ﷺ was known for what?", "His cruelty", "His harsh words", "Being a stranger"],
    extreme: ["What three things did Ja'far praise in the Prophet ﷺ?", "His height, horse and sword", "His palace and guards", "His feasts"]
  },
  "What did the Prophet ﷺ call them to, said Ja'far?": {
    answer: "Worship Allah alone, keep family ties",
    harder: ["Siyar 1/215: an na'buda Allaha wahdahu wa ____: what?", "Wage war on Rome", "Gather gold", "Leave their kin"],
    expert: ["What did Islam bring Ja'far's people, in his speech?", "Worship of many gods", "Rule over Arabia", "Revenge on enemies"],
    superHard: ["Ja'far: the Prophet ﷺ called us to what?", "Pray to idols", "Cut off our families", "Eat dead meat"],
    extreme: ["Which call did Ja'far say replaced their old ways?", "Serve the king", "Fear the stars", "Hide from people"]
  },
  "Ja'far said they used to treat neighbors badly before Islam.": {
    answer: "True",
    harder: "Siyar 1/215: nusi'u al-jiwar: we treated neighbors badly, said Ja'far.",
    expert: "Ja'far told the Negus that before Islam his people wronged their neighbors.",
    superHard: "Being good to neighbors was among what Islam taught Ja'far's people.",
    extreme: "Ja'far listed bad neighborliness among the old ways of Quraysh."
  },
  "Which surah did Ja'far recite to the Negus?": {
    answer: "Maryam, Kaf Ha Ya Ayn Sad",
    harder: ["Siyar 1/216: sadran min surat ____: which surah?", "Al-Ikhlas", "Al-Kahf", "Ta Ha"],
    expert: ["The surah whose opening made the Negus weep?", "Al-Mulk", "Ar-Rahman", "Yusuf"],
    superHard: ["Ja'far answered: have you anything he brought? with which surah?", "An-Nas", "Al-Asr", "Al-Kawthar"],
    extreme: ["Which surah, named after Isa's mother, did Ja'far recite?", "Al-Imran", "An-Nisa", "Al-Ma'idah"]
  },
  "How much did the Negus weep?": {
    answer: "Until his beard was wet",
    harder: ["Siyar 1/216: hatta akhdala lihyatahu: how much did he weep?", "Not at all", "Only in his heart", "Until he fainted"],
    expert: ["How did the Negus show what the Quran did to him?", "He laughed aloud", "He walked out", "He tore his robe"],
    superHard: ["What happened to the Negus' beard as Ja'far recited?", "He shaved it", "He dyed it", "He hid it"],
    extreme: ["The Negus wept until what was wet, says Umm Salamah?", "The floor", "His throne", "His crown"]
  },
  "What did the Negus say of the words Ja'far recited?": {
    answer: "From the same lamp Musa brought",
    harder: ["Siyar 1/216: min al-mishkat allati ja'a biha ____: whose lamp?", "Fir'awn", "Nuh's ark", "The bishops"],
    expert: ["The Negus said the Quran came from the same source as what?", "Arab poetry", "Greek books", "Magic of Babil"],
    superHard: ["What did the Negus link the Quran's words to?", "The songs of Yemen", "The words of soothsayers", "Nothing he knew"],
    extreme: ["The Negus: this speech comes from the lamp of which Prophet?", "Sulayman", "Dawud", "Yunus"]
  },
  "The bishops wept until their scrolls were wet.": {
    answer: "True",
    harder: "Siyar 1/216: his bishops wept until their scrolls were wet.",
    expert: "The Negus' bishops also cried when Ja'far recited Surah Maryam.",
    superHard: "Not only the king wept: his bishops' scrolls grew wet with tears.",
    extreme: "The scrolls spread around the Negus were wet with his bishops' tears."
  },
  "What did Ja'far say about Isa son of Maryam?": {
    answer: "We say as Allah says",
    harder: ["Siyar 1/207: naqulu kama qala ____: what did Ja'far say of Isa?", "We say as Rome says", "We say nothing", "We say as the poets say"],
    expert: ["Ja'far's answer when asked about the son of Maryam?", "He was only a king", "He never lived", "We have not heard of him"],
    superHard: ["How did Ja'far speak of Isa before the court?", "As the bishops wished", "As Amr wished", "As Quraysh say"],
    extreme: ["Ja'far's rule for speaking of Isa and his mother?", "Whatever the king likes", "Whatever the crowd says", "Whatever is old"]
  },
  "Who tried to turn the king against the Muslims over Isa?": {
    answer: "Amr ibn al-As",
    harder: ["Siyar 1/207: fa qala ____: innahum yukhalifunaka: who said it?", "Abu Jahl", "Abu Sufyan", "Utbah"],
    expert: ["Who told the Negus: they differ from you about the son of Maryam?", "Ja'far", "Ibn Mas'ud", "The bishops"],
    superHard: ["Who said: I will come tomorrow with what uproots them?", "Abdullah ibn Abi Rabi'ah", "Umm Salamah", "The Negus"],
    extreme: ["Which envoy raised the question of Isa to harm the Muslims?", "Umarah ibn al-Walid", "Khalid ibn Sa'id", "Abu Musa"]
  },
  "What did the Negus tell the Muslims after hearing Ja'far?": {
    answer: "Stay wherever you wish",
    harder: ["Siyar 1/207: inzilu haythu ____: what did the Negus say?", "Leave by morning", "Go to Rome", "Stay in my palace only"],
    expert: ["The Negus' word to the Muslims after Ja'far spoke of Isa?", "Return with Amr", "Pay a tax first", "Never pray here"],
    superHard: ["Where did the Negus let the Muslims settle?", "Only in the desert", "Only by the sea", "In his prison"],
    extreme: ["What freedom did the Negus give the people of the hijrah?", "None", "Only to trade", "Only for one night"]
  },
  "The Negus kept the gift of the two envoys.": {
    answer: "False",
    harder: "The Negus accepted the envoys' gift and kept it.",
    expert: "The Negus took Quraysh's gift though he refused their request.",
    superHard: "Amr and Umarah left the Negus without their gift.",
    extreme: "The Negus gave the gift to the Muslims instead."
  },
  "Who was Ja'far's wife in Abyssinia?": {
    answer: "Asma bint Umays",
    harder: ["Siyar 1/216: hajara bi zawjatihi ____: whom?", "Asma bint Abi Bakr", "Umm Habibah", "Ruqayyah bint Muhammad"],
    expert: ["Who went to Abyssinia with Ja'far as his wife?", "Umm Kulthum", "Fatimah bint Asad", "Zaynab bint Jahsh"],
    superHard: ["The sea-faring lady Umar spoke to was Ja'far's wife: who?", "Hafsah", "Layla bint Abi Hathmah", "Umm Ayman"],
    extreme: ["The mother of Abdullah, Awn and Muhammad ibn Ja'far?", "Salma bint Umays", "Umm al-Fadl", "Sawdah bint Zam'ah"]
  },
  "Which sons of Ja'far were born in Abyssinia?": {
    answer: "Abdullah, Awn and Muhammad",
    harder: ["Siyar 1/216: waladat hunak ____: which sons?", "Ali, Aqil and Talib", "Ibrahim and Qasim", "Umar and Uthman"],
    expert: ["Al-Waqidi names which three sons born to Ja'far abroad?", "Bishr and Bashir", "Abdur-Rahman and Mus'ab", "Sa'd and Sa'id"],
    superHard: ["The three boys of Asma born in the land of the Negus?", "Usamah, Ayman and Zayd", "Hamzah and Abbas", "Khalid and Walid"],
    extreme: ["Which sons of Ja'far came back from Abyssinia with him?", "Hasan, Husayn and Muhsin", "Yazid and Mu'awiyah", "Amr and Hisham"]
  },
  "Ja'far's sons were born in Makkah.": {
    answer: "False",
    harder: "Abdullah ibn Ja'far was born in Makkah before the hijrah.",
    expert: "Al-Waqidi says Ja'far's three sons were born in Makkah.",
    superHard: "Ja'far's sons were born in Madinah after Khaybar.",
    extreme: "Asma bore Ja'far's sons before they left for Abyssinia."
  },
  "How many hijrahs did the Prophet ﷺ give the people of the boat?": {
    answer: "Two",
    harder: ["Bukhari 4231: lakum ahl as-safinah hijratan: how many?", "One", "Three", "None"],
    expert: ["Asma heard he ﷺ give the people of the ship how many hijrahs?", "Four", "Seven", "Half of one"],
    superHard: ["Umar's group had one hijrah; the people of the boat had how many?", "Ten", "Five", "Zero"],
    extreme: ["The reward he ﷺ promised Ja'far's companions: hijrahs counted how?", "Six", "Twelve", "Eight"]
  },
  "Who told Asma bint Umays: we made hijrah before you?": {
    answer: "Umar",
    harder: ["Bukhari 4230: who said to Asma: is she the sea-faring lady?", "Uthman", "Az-Zubayr", "Talhah"],
    expert: ["Who claimed more right to the Prophet ﷺ in Hafsah's house?", "Abu Ubaydah", "Bilal", "Ammar"],
    superHard: ["Hafsah's father, who spoke to Asma in her house: who?", "Sa'd", "Khalid", "Mu'adh"],
    extreme: ["Who said to Asma: we have more right than you to him ﷺ?", "Salman", "Abdur-Rahman", "Abu Dharr"]
  },
  "Where were the people of the boat while the others were with the Prophet ﷺ?": {
    answer: "Far away in Abyssinia",
    harder: ["Bukhari 4230: Asma said we were in which far-off land?", "In Persia", "In Rome", "In Egypt"],
    expert: ["Asma: while you were with him ﷺ, where were we?", "In Ta'if", "In Bahrain", "In Khaybar"],
    superHard: ["The hated, far-off land where Asma's group lived?", "Sham", "Iraq", "Oman"],
    extreme: ["Where were Ja'far's group harmed and frightened, said Asma?", "Yathrib", "Najd", "Hadramawt"]
  },
  "The people of the boat were overjoyed by what the Prophet ﷺ said.": {
    answer: "True",
    harder: "Bukhari 4231: nothing in the world was more cheering to them, said Asma.",
    expert: "Abu Musa and the people of the boat kept asking Asma to repeat it.",
    superHard: "The people of the ship came to Asma in groups to hear his ﷺ words.",
    extreme: "Asma said nothing in this world pleased them more than two hijrahs."
  },
  "How long did Ja'far stay in Madinah after Khaybar?": {
    answer: "Some months",
    harder: ["Siyar 1/206: fa aqama bil-Madinah ____: how long?", "Some years", "Some days", "Some decades"],
    expert: ["How long was Ja'far in Madinah between Khaybar and Mu'tah?", "Ten years", "One night", "Thirty years"],
    superHard: ["Adh-Dhahabi: after he came from Abyssinia, Ja'far stayed how long?", "A lifetime", "Half a day", "Fifteen years"],
    extreme: ["Ja'far's time in Madinah before he led at Mu'tah?", "Seven years", "An hour", "Twenty years"]
  },
  "Near which place was Mu'tah, says adh-Dhahabi?": {
    answer: "Al-Karak",
    harder: ["Siyar 1/206: bi nahiyat al-____: near where was Mu'tah?", "Al-Yamamah", "Hunayn", "Uhud"],
    expert: ["The town adh-Dhahabi puts near the field of Mu'tah?", "Makkah", "Al-Hudaybiyah", "Tabuk"],
    superHard: ["Mu'tah, where Ja'far fell, lies by which place?", "Al-Abwa", "Qudayd", "Dhul-Hulayfah"],
    extreme: ["Which area of Sham does adh-Dhahabi name for Mu'tah?", "Al-Arish", "Ad-Dumah", "Al-Qadisiyyah"]
  },
  "How did the Prophet ﷺ feel when Ja'far came back?": {
    answer: "Very glad",
    harder: ["Siyar 1/206: surra ____ bi qudumihi: how did he ﷺ feel?", "Displeased", "Unmoved", "Afraid"],
    expert: ["His ﷺ feeling at Ja'far's return from Abyssinia?", "Sad", "Doubtful", "Tired"],
    superHard: ["Adh-Dhahabi: at Ja'far's coming he ﷺ was what?", "Silent", "Upset", "Ashamed"],
    extreme: ["How did he ﷺ meet the return of his cousin from Abyssinia?", "With anger", "Without notice", "With blame"]
  },
  "Why did Ja'far say he had more right to Hamzah's daughter?": {
    answer: "Her aunt was his wife",
    harder: ["Abu Dawud 2278: khalatuha indi: why did Ja'far claim the girl?", "He was her father", "He had no children", "He was older than Ali"],
    expert: ["Ja'far's reason, besides being her cousin, for caring for her?", "He had more wealth", "He found her in Makkah", "She chose him"],
    superHard: ["What made Ja'far's claim the strongest in his ﷺ judgment?", "His age", "His horse", "His home in Madinah"],
    extreme: ["Ja'far said: she is my uncle's daughter and what else?", "She is my sister", "Her mother is mine", "Her father asked me"]
  },
  "Who brought Hamzah's daughter out of Makkah, in Ali's report?": {
    answer: "Zayd ibn Harithah",
    harder: ["Abu Dawud 2278: which man journeyed to Makkah and brought her?", "Abbas", "Abu Sufyan", "Usamah"],
    expert: ["Who said: I went out and travelled to her, and brought her?", "Abu Bakr", "Uthman", "Hamzah"],
    superHard: ["Which of the three cousins-in-claim fetched the girl?", "Abdullah ibn Rawahah", "Khalid", "Bilal"],
    extreme: ["The one the Prophet ﷺ called our brother, who brought her?", "Ammar", "Sa'd", "Talhah"]
  },
  "For whom did the Prophet ﷺ decide about the girl?": {
    answer: "Ja'far",
    harder: ["Abu Dawud 2278: qadaytu biha li ____: for whom?", "Zayd", "Ali", "Abbas"],
    expert: ["Who won the care of Hamzah's daughter?", "Fatimah", "Umm Ayman", "Usamah"],
    superHard: ["Of Ali, Zayd and Ja'far, he ﷺ gave her to whom?", "No one", "All three", "Hamzah's widow"],
    extreme: ["The girl would live in whose house, by his ﷺ ruling?", "Abu Bakr's", "Aishah's", "Abu Talib's"]
  },
  "Ali's report says the girl would live with her maternal aunt.": {
    answer: "True",
    harder: "Abu Dawud 2278: she will live with her maternal aunt.",
    expert: "Ali narrated: the maternal aunt is like the mother.",
    superHard: "Hamzah's daughter went to her aunt, the wife of Ja'far.",
    extreme: "The Prophet ﷺ placed the girl with her mother's sister."
  },
  "What did Abu Hurairah tie on his belly from hunger?": {
    answer: "Stones",
    harder: ["Bukhari 5432: what did Abu Hurairah bind over his belly?", "Dates", "Cloth only", "Sand"],
    expert: ["Abu Hurairah, starving, bound what to his stomach?", "Iron", "Wood", "Rope alone"],
    superHard: ["What did Abu Hurairah tie on before Ja'far fed him?", "Leather", "Bread", "Gold"],
    extreme: ["The weight Abu Hurairah tied on his belly in hunger?", "Pebbles of salt", "A bag of barley", "A water skin"]
  },
  "What did Ja'far feed the poor he took home?": {
    answer: "Whatever was in his house",
    harder: ["Bukhari 5432: Ja'far fed them with what?", "Only bread he bought", "Food from the market", "Nothing"],
    expert: ["What did Ja'far give the poor who came to his house?", "Only water", "Only dates from others", "Money, not food"],
    superHard: ["How much did Ja'far share with the hungry at home?", "Only leftovers from guests", "A little, rarely", "Only on Fridays"],
    extreme: ["What reached the poor at Ja'far's house?", "Food from the Negus", "Gifts from Rome", "Only advice"]
  },
  "Ja'far was very kind to the poor, says Abu Hurairah.": {
    answer: "True",
    harder: "Bukhari 5432: Ja'far ibn Abi Talib was very kind to the poor.",
    expert: "Abu Hurairah tells how Ja'far took the hungry to his house and fed them.",
    superHard: "When nothing was left, Ja'far gave the poor the empty skin to lick.",
    extreme: "Ja'far shared with the poor whatever was in his house."
  },
  "What was the army of Mu'tah called, says Abu Qatadah?": {
    answer: "The army of the leaders",
    harder: ["Siyar 1/208: ba'atha jaysh al-____: what army?", "The army of the Trench", "The army of hardship", "The army of the elephant"],
    expert: ["Abu Qatadah's name for the army Zayd, Ja'far and Ibn Rawahah led?", "The army of Usamah", "The army of the ship", "The army of the Ansar only"],
    superHard: ["Why was it called Jaysh al-Umara, the army of what?", "The army of the kings", "The army of the poor", "The army of the night"],
    extreme: ["The army sent with three named leaders in turn was called?", "The army of the youth", "The army of Badr", "The army of Tabuk"]
  },
  "Who was named to lead after Ja'far?": {
    answer: "Abdullah ibn Rawahah",
    harder: ["Siyar 1/208: fa in usiba Ja'far fa ____: who next?", "Khalid ibn al-Walid", "Zayd ibn Harithah", "Usamah ibn Zayd"],
    expert: ["Bukhari 4261: if Ja'far is martyred, who takes his place?", "Abu Bakr", "Ali", "Amr ibn al-As"],
    superHard: ["The third leader the Prophet ﷺ named for Mu'tah?", "Abu Ubaydah", "Sa'd ibn Abi Waqqas", "Az-Zubayr"],
    extreme: ["Third in the Prophet's ﷺ order at Mu'tah, after Ja'far?", "Bilal", "Mu'adh", "Ammar"]
  },
  "What did the Prophet ﷺ tell Ja'far about the order?": {
    answer: "You do not know which is better",
    harder: ["Siyar 1/209: imdu fa innaka la tadri ____: what?", "You will win", "You lead first now", "You may stay behind"],
    expert: ["His ﷺ words when Ja'far spoke of Zayd's leading him?", "Zayd is older", "Take Zayd's place", "Go home"],
    superHard: ["What did he ﷺ answer Ja'far before the army left?", "I will change it", "Choose yourself", "Ask Abu Bakr"],
    extreme: ["He ﷺ told Ja'far to go on, for what reason?", "The enemy is weak", "Zayd is ill", "Ali will join you"]
  },
  "Ja'far was named first to lead at Mu'tah.": {
    answer: "False",
    harder: "Ja'far was the first leader named at Mu'tah, before Zayd.",
    expert: "The Prophet ﷺ named Ja'far to lead first and Zayd second.",
    superHard: "At Mu'tah Ja'far led from the start, and Zayd took over from him.",
    extreme: "Ibn Rawahah was named after Zayd, and Zayd after Ja'far."
  },
  "What did Ja'far praise as he fought at Mu'tah?": {
    answer: "Paradise and its nearness",
    harder: ["Siyar 1/210: ya habbadha al-____ wa iqtirabuha: what?", "His sword", "The night", "Makkah"],
    expert: ["Ja'far's line at Mu'tah began: how lovely is what?", "My horse", "Victory", "My home"],
    superHard: ["What did Ja'far say was lovely and near as he fought?", "Rome", "His family", "The spoils"],
    extreme: ["The nearness of what made Ja'far glad at Mu'tah?", "The army of Madinah", "The end of the day", "His brother"]
  },
  "How did Ja'far describe the drink of Paradise?": {
    answer: "Cool",
    harder: ["Siyar 1/210: wa barid sharabuha: what is its drink?", "Warm", "Sour", "Hidden"],
    expert: ["Ja'far's word for Paradise's drink in his lines at Mu'tah?", "Heavy", "Salty", "Far"],
    superHard: ["Pure, and its drink is what, said Ja'far?", "Bitter", "Hot", "Scarce"],
    extreme: ["Which word did Ja'far use for the drink of Paradise?", "Red", "Thick", "Dark"]
  },
  "Who recorded Ja'far's words at Mu'tah, says adh-Dhahabi?": {
    answer: "Ibn Ishaq",
    harder: ["Siyar 1/209: qala ____: who gives Ja'far's lines at Mu'tah?", "Al-Waqidi", "Ibn Sa'd", "At-Tabari"],
    expert: ["Whose report holds Ja'far's verse about Paradise, in the Siyar?", "Muslim", "Abu Dawud", "An-Nawawi"],
    superHard: ["The early seerah writer adh-Dhahabi quotes for Ja'far's lines?", "Ibn Hajar", "Adh-Dhahabi himself", "Al-Qurtubi"],
    extreme: ["Which author of the Sirah gives Ja'far's last lines?", "Ibn Taymiyyah", "Ibn Khaldun", "As-Suyuti"]
  },
  "Where did the Prophet ﷺ stand to give the news of Mu'tah?": {
    answer: "On the minbar",
    harder: ["Siyar 1/209: sa'ida al-____: where did he ﷺ go up?", "Mount Sal'", "The roof", "Mount Hira"],
    expert: ["After the call to prayer in congregation, where did he ﷺ speak?", "At the well", "In the market", "At Quba"],
    superHard: ["Where did he ﷺ tell Madinah: shall I tell you of your army?", "At the graveyard", "At the gate", "On a camel"],
    extreme: ["The place he ﷺ climbed to give the news of Zayd and Ja'far?", "A palm tree", "The Ka'bah", "A tower"]
  },
  "What did Ja'far do with the banner, in the Prophet's ﷺ words?": {
    answer: "Pressed on until he was killed",
    harder: ["Siyar 1/209: fa shadda ala an-nas hatta ____: what?", "Gave it back", "Hid it", "Left it"],
    expert: ["Ja'far, in his ﷺ sermon, did what with the banner?", "Passed it to Zayd", "Planted it and rested", "Took it home"],
    superHard: ["What happened after Ja'far took the banner, he ﷺ said?", "He ran back", "He made peace", "He lost it at once"],
    extreme: ["How did he ﷺ say Ja'far carried the banner?", "He threw it", "He gave it to Rome", "He waited"]
  },
  "What did the Prophet ﷺ tell them to do for Zayd?": {
    answer: "Ask forgiveness for him",
    harder: ["Siyar 1/209: fa istaghfiru lahu: what for Zayd?", "Pray for rain", "Forget him", "Fight for him"],
    expert: ["Zayd was martyred, so what did he ﷺ ask the people?", "Cry loudly", "Leave the city", "Fast a month"],
    superHard: ["His ﷺ request for the first leader who fell at Mu'tah?", "Build a dome", "Write a poem", "Move his grave"],
    extreme: ["When Zayd fell, what did he ﷺ say to do?", "Name a son after him", "Bring his horse", "Send gold to Rome"]
  },
  "Khalid took the banner after Ibn Rawahah.": {
    answer: "True",
    harder: "Siyar 1/209: thumma akhadha al-liwa Khalid: then Khalid took the banner.",
    expert: "After Zayd, Ja'far and Ibn Rawahah fell, Khalid took the flag.",
    superHard: "Bukhari 4262: then a sword of Allah took the flag.",
    extreme: "Khalid took the flag at Mu'tah though he was not one of the named leaders."
  },
  "Where did the Prophet ﷺ sit when the news of Mu'tah came?": {
    answer: "In the mosque",
    harder: ["Abu Dawud 3122: jalasa fil-____: where did he ﷺ sit?", "Under a tree", "At the gate", "On the minbar steps"],
    expert: ["Where did Aishah see him ﷺ sit, grieving for Ja'far?", "At the market", "At Uhud", "At Quba"],
    superHard: ["Where was he ﷺ sitting when grief showed in his face?", "At al-Baqi", "On the road", "On a hill"],
    extreme: ["Which place did he ﷺ sit in at the news of the three leaders?", "His garden", "The well", "The courtyard of Abu Bakr"]
  },
  "What did Aishah see in the Prophet's ﷺ face at the news of Ja'far?": {
    answer: "Grief",
    harder: ["Siyar 1/212: arafna fi wajh an-nabi ﷺ al-____: what?", "Joy", "Anger", "Surprise"],
    expert: ["What did the news of Ja'far bring to his ﷺ face?", "A smile", "Nothing", "Fear"],
    superHard: ["Abu Dawud 3122: what was visible in his ﷺ face?", "Laughter", "Sleep", "Doubt"],
    extreme: ["Aishah: when Ja'far's death came, we knew what in his ﷺ face?", "Hunger", "Tiredness", "Shame"]
  },
  "From where did Aishah watch him, in al-Bukhari's report?": {
    answer: "Through a gap in the door",
    harder: ["Bukhari 1305: Aishah looked through the ____ of the door: what?", "Top", "Handle", "Window"],
    expert: ["Where was Aishah looking from as he ﷺ sat sad?", "From the roof", "From the market", "From the street"],
    superHard: ["Aishah saw his ﷺ grief for Ja'far from where?", "From a tent", "From a well", "From a hill"],
    extreme: ["How did Aishah see him ﷺ at the news of Mu'tah?", "Face to face in the market", "From behind a tree", "She heard only"]
  },
  "What did the Prophet ﷺ say the martyrs of Mu'tah would not want?": {
    answer: "To be back with us",
    harder: ["Bukhari 2798: ma yasurruhum annahum ____: what?", "To be forgotten", "To be honored", "To be buried"],
    expert: ["What would not please Zayd, Ja'far and Ibn Rawahah, he ﷺ said?", "To be named", "To be in Paradise", "To be forgiven"],
    superHard: ["His ﷺ words on the martyrs: it would not please them to what?", "Be praised", "Be prayed for", "Meet Allah"],
    extreme: ["After Mu'tah he ﷺ said its martyrs would not wish what?", "A reward", "Their wings", "Their rank"]
  },
  "How did the Prophet ﷺ speak of them, in Ayyub's words?": {
    answer: "Shedding tears",
    harder: ["Bukhari 2798: wa aynahu tadhrifan: how was he ﷺ?", "Smiling", "Calm and dry-eyed", "Angry"],
    expert: ["How did he ﷺ look as he told of Zayd, Ja'far and Ibn Rawahah?", "Silent and still", "Laughing", "Shouting"],
    superHard: ["Bukhari 3757: he ﷺ gave the news with his eyes doing what?", "Closed", "Smiling", "Looking away"],
    extreme: ["What did Anas see as he ﷺ told of Mu'tah?", "Anger", "Joy", "Sleep"]
  },
  "Khalid had been named a leader before the battle.": {
    answer: "False",
    harder: "Khalid was the first of the leaders named for Mu'tah.",
    expert: "The Prophet ﷺ named Khalid as the fourth leader before the army left.",
    superHard: "Khalid was appointed to lead after Ibn Rawahah before the battle.",
    extreme: "Bukhari 2798 says Khalid was appointed as a commander from the start."
  },
  "What did the Prophet ﷺ say to do for Ja'far's family?": {
    answer: "Prepare food for them",
    harder: ["Tirmidhi 998: isna'u li-ali Ja'far ____: what?", "A poem", "A tent", "A feast for guests"],
    expert: ["His ﷺ order for the house of Ja'far when the news came?", "Leave them alone a year", "Bring them to Makkah", "Close their door"],
    superHard: ["What should others do for a family in grief, as he ﷺ did for Ja'far's?", "Ask them to cook", "Stay away from them", "Ask them for food"],
    extreme: ["The Sunnah he ﷺ taught at Ja'far's death?", "Building a tomb", "Paying mourners", "Fasting forty days"]
  },
  "Why did Ja'far's family need food made for them?": {
    answer: "Their grief kept them busy",
    harder: ["Tirmidhi 998: something came to them that does what?", "Made them rich", "Sent them away", "Made them sick"],
    expert: ["Why could Ja'far's family not cook that day?", "They were fasting", "They had no fire", "They were travelling"],
    superHard: ["What had come upon the house of Ja'far, he ﷺ said?", "A wedding", "A guest from Abyssinia", "A storm"],
    extreme: ["The reason in his ﷺ words to feed Ja'far's family?", "They were poor", "They were many", "They were far"]
  },
  "Who narrated the order to cook for Ja'far's family?": {
    answer: "His son Abdullah",
    harder: ["Tirmidhi 998: which son of Ja'far narrated it?", "Awn", "Muhammad", "Ubaydullah"],
    expert: ["Who in Tirmidhi 998 tells of food for the family of Ja'far?", "Abu Hurairah", "Anas", "Ibn Umar"],
    superHard: ["Which narrator of Tirmidhi 998 was himself one of that family?", "Asma", "Ali", "Aqil"],
    extreme: ["The narrator of Tirmidhi 998 is Abdullah ibn whom?", "Ibn Abbas", "Ibn Mas'ud", "Ibn az-Zubayr"]
  },
  "How long did the Prophet ﷺ give Ja'far's family before visiting?": {
    answer: "Three days",
    harder: ["Abu Dawud 4192: thalathah: how many days?", "Seven days", "Forty days", "One day"],
    expert: ["An-Nasa'i 5227: he ﷺ stayed away from Ja'far's family how long?", "A week", "A month", "Ten days"],
    superHard: ["After how many days did he ﷺ come to Ja'far's children?", "Two days", "Four months", "A year"],
    extreme: ["The time of mourning he ﷺ let pass at Ja'far's house?", "An hour", "Thirty days", "Five days"]
  },
  "What did the Prophet ﷺ call Ja'far that day?": {
    answer: "My brother",
    harder: ["Abu Dawud 4192: la tabku ala ____ ba'd al-yawm: whom?", "My son", "My friend", "My guest"],
    expert: ["An-Nasa'i 5227: do not weep for whom after today?", "My cousin", "My servant", "My companion"],
    superHard: ["How did he ﷺ name Ja'far before his sons?", "My uncle", "My student", "My helper"],
    extreme: ["Call me the children of whom, he ﷺ said?", "Of my friend", "Of my uncle", "Of Abu Talib"]
  },
  "How does Abdullah describe how the boys were brought?": {
    answer: "Like little chicks",
    harder: ["Abu Dawud 4192: ka'annana afrukh: like what?", "Like lions", "Like men", "Like guests"],
    expert: ["An-Nasa'i 5227: Ja'far's boys were brought to him ﷺ like what?", "Like soldiers", "Like kings", "Like strangers"],
    superHard: ["Abdullah ibn Ja'far's picture of himself and his brothers that day?", "Like warriors", "Like old men", "Like riders"],
    extreme: ["How small and helpless were Ja'far's sons, said Abdullah?", "Like camels", "Like horses", "Like eagles"]
  },
  "The Prophet ﷺ called Ja'far's children: the children of my brother.": {
    answer: "True",
    harder: "Abu Dawud 4192: call to me the children of my brother.",
    expert: "An-Nasa'i 5227: call my brother's sons to me.",
    superHard: "He ﷺ named Ja'far his brother when he came to Ja'far's sons.",
    extreme: "He ﷺ called for a barber for Ja'far's sons, his brother's sons."
  },
  "What did the Prophet ﷺ see Ja'far doing in Paradise?": {
    answer: "Flying with the angels",
    harder: ["Tirmidhi 3763: Ja'far yatiru fil-jannah ma'a ____: with whom?", "Walking with the prophets", "Sitting with the martyrs", "Riding with the Ansar"],
    expert: ["How did he ﷺ see Ja'far in Paradise?", "Asleep in a garden", "Reading a book", "Drinking from Kawthar"],
    superHard: ["Why is Ja'far called the two-winged one? He ﷺ saw him doing what?", "Standing at the gate", "Building a palace", "Guarding a river"],
    extreme: ["Abu Hurairah narrates he ﷺ saw Ja'far in Paradise doing what?", "Planting trees", "Calling the adhan", "Riding a horse"]
  },
  "Who narrated that Ja'far was seen flying in Paradise?": {
    answer: "Abu Hurairah",
    harder: ["Tirmidhi 3763: whose narration is it?", "Anas", "Aishah", "Ibn Abbas"],
    expert: ["Who tells of Ja'far flying with the angels, in at-Tirmidhi?", "Ibn Umar", "Jabir", "Abu Sa'id"],
    superHard: ["The narrator of Tirmidhi 3763 who ate at Ja'far's home?", "Bilal", "Salman", "Abu Dharr"],
    extreme: ["Which poor Companion Ja'far fed narrated Tirmidhi 3763?", "Ibn Mas'ud", "Abu Musa", "Khabbab"]
  },
  "Ja'far was seen in Paradise with the angels.": {
    answer: "True",
    harder: "Tirmidhi 3763: I saw Ja'far flying in Paradise with the angels.",
    expert: "He ﷺ saw Ja'far in Paradise, flying among the angels.",
    superHard: "Abu Hurairah narrates that Ja'far was seen with the angels in Paradise.",
    extreme: "Ja'far, martyr of Mu'tah, was seen flying in Paradise with the angels."
  },
  "How much did Ja'far narrate?": {
    answer: "Only a little",
    harder: ["Siyar 1/206: rawa shay'an ____: how much?", "A great deal", "Most of the Sunnah", "Two thousand hadith"],
    expert: ["How many hadith did Ja'far pass on, says adh-Dhahabi?", "Hundreds", "Over a thousand", "None at all"],
    superHard: ["Ja'far, who lived a short life, left how much hadith?", "A full book", "The most of anyone", "A whole Musnad"],
    extreme: ["Adh-Dhahabi's word on how much Ja'far narrated?", "Very much", "More than Abu Hurairah", "Half the Sunnah"]
  },
  "Which of these narrated from Ja'far?": {
    answer: "Ibn Mas'ud and Umm Salamah",
    harder: ["Siyar 1/206: rawa anhu ____: which two of these?", "Az-Zuhri and Malik", "Ibn Sirin and al-Hasan", "Ahmad and Ishaq"],
    expert: ["Which Companions passed on what Ja'far said?", "Abu Jahl and Utbah", "Only later scholars", "No one"],
    superHard: ["Besides Amr ibn al-As and his son Abdullah, who narrated from Ja'far?", "Sufyan and Shu'bah", "Ibn Kathir", "Abu Yusuf"],
    extreme: ["Two narrators from Ja'far named by adh-Dhahabi?", "Al-Bukhari and Muslim", "Mu'awiyah and Yazid", "Ka'b and Wahb"]
  },
  "About how long did Ja'far live, it is said?": {
    answer: "Some thirty-odd years",
    harder: ["Siyar 1/212: ash bid'an wa ____ sanah: how long?", "Some sixty years", "Some eighty years", "Some fifty years"],
    expert: ["Ja'far's age at Mu'tah, as is said?", "Over seventy", "Under twenty", "About ninety"],
    superHard: ["Yuqal: it is said Ja'far lived how many years?", "A hundred", "Forty-five exactly", "Sixty-three"],
    extreme: ["How long was the life of the one with two wings, it is said?", "Twenty years", "Seventy years", "Fifty-five years"]
  },
  "The Prophet ﷺ grieved at Ja'far's death.": {
    answer: "True",
    harder: "Siyar 1/206: wa hazina wallahi li wafatihi: he ﷺ grieved at his death.",
    expert: "His ﷺ eyes shed tears as he told of Ja'far's death.",
    superHard: "Aishah saw grief in his ﷺ face when the news of Ja'far came.",
    extreme: "He ﷺ said: do not weep for my brother after today."
  },
  // Zayd ibn Harithah and his son Usamah. Their lives in order: Siyar A'lam an-Nubala 1/220-230, 2/496-507 and the hadith.
  // Siyar 1/220-230 and the hadith: Zayd ibn Harithah from a boy taken by raiders, to the Prophet's ﷺ house, Badr, his commands and Paradise.
  "What was Zayd ibn Harithah's kunya?": {
    answer: "Abu Usamah",
    harder: ["Siyar 1/220: adh-Dhahabi gives Zayd which kunya?", "Abu Zayd", "Abu Hurairah", "Abu Salamah"],
    expert: ["Zayd was called father of whom?", "Abu Ubaydah", "Abu Dujanah", "Abu Qatadah"],
    superHard: ["Named after his beloved son, Zayd's kunya was?", "Abu Muhammad", "Abu Abdullah", "Abu Umamah"],
    extreme: ["Abu ____ al-Kalbi: Zayd ibn Harithah's kunya?", "Abu Hafs", "Abu Ayyub", "Abu Talhah"]
  },
  "Which tribe was Zayd ibn Harithah from?": {
    answer: "Kalb",
    harder: ["Siyar 1/220: Zayd ibn Harithah al-____?", "Qurashi", "Tamimi", "Ansari"],
    expert: ["Zayd's nisbah al-Kalbi names which tribe?", "Thaqif", "Hudhayl", "Ghifar"],
    superHard: ["Zayd's father's tribe, of Quda'ah?", "Juhaynah", "Aslam", "Muzaynah"],
    extreme: ["The tribe Zayd was born into, before Makkah?", "Quraysh", "Aws", "Khazraj"]
  },
  "Who was Zayd ibn Harithah's grandfather?": {
    answer: "Sharahil",
    harder: ["Siyar 1/220: Zayd ibn Harithah ibn ____ (or Shurahbil)?", "Abd Manaf", "Qusayy", "Kilab"],
    expert: ["Harithah's father, Zayd's grandfather, was?", "Abd al-Muttalib", "Hashim", "Nawfal"],
    superHard: ["Zayd's lineage: Zayd ibn Harithah ibn ____ ibn Ka'b?", "Umayyah", "Makhzum", "Zuhrah"],
    extreme: ["Zayd's grandfather, also given as Shurahbil?", "Abd Shams", "Khuwaylid", "Asad"]
  },
  "Zayd is the only Companion Allah names in the Quran.": {
    answer: "True",
    harder: "Siyar 1/220: Allah named no Companion in His Book but Zayd.",
    expert: "Adh-Dhahabi: among the Companions, only Zayd is named in the Quran.",
    superHard: "Zayd's name is in the Quran, and no other Companion's is.",
    extreme: "Surah al-Ahzab names Zayd, the one Companion named in the Quran."
  },
  "What does adh-Dhahabi call Zayd and his son?": {
    answer: "The beloved and the father of the beloved",
    harder: ["Siyar 1/220: hibb rasulillah wa abu hibbihi: who?", "The poet and his son", "The judge and his son", "The trader and his son"],
    expert: ["Zayd and Usamah: what were they to the Prophet ﷺ?", "Two strangers to him", "Two of his scribes only", "Two of his guards only"],
    superHard: ["Adh-Dhahabi's words for Zayd, father of Usamah?", "The rich man and his heir", "The first and the last", "The elder and the younger"],
    extreme: ["How is Zayd tied to Usamah in his ﷺ love?", "He was the poet and his son", "He was the reader and his son", "He was the archer and his son"]
  },
  "Who was the beloved son of Zayd?": {
    answer: "Usamah",
    harder: ["Siyar 1/220: the beloved, son of the beloved?", "Abdullah ibn Umar", "Anas", "Ali"],
    expert: ["Zayd's son, also called beloved of the Prophet ﷺ?", "Al-Hasan", "Ibn Abbas", "Jabir"],
    superHard: ["Abu Usamah is named after which son?", "Muhammad", "Zayd", "Harithah"],
    extreme: ["Which son of Umm Ayman was Zayd's?", "Ayman", "Salim", "Thawban"]
  },
  "What does adh-Dhahabi call Zayd among the freed men?": {
    answer: "Their master",
    harder: ["Siyar 1/220: sayyid al-mawali: what was Zayd to them?", "The last of them", "The youngest of them", "The richest of them"],
    expert: ["Zayd's rank among the freed slaves, says adh-Dhahabi?", "The least of them", "A stranger to them", "The poorest of them"],
    superHard: ["Adh-Dhahabi: Zayd was ____ of the mawali?", "The servant", "The scribe", "The poet"],
    extreme: ["Among men freed from slavery, Zayd was?", "Their guard", "Their trader", "Their judge"]
  },
  "Zayd was the first of the freed men to accept Islam.": {
    answer: "True",
    harder: "Siyar 1/220: asbaquhum ila al-Islam: Zayd was first of the freed men.",
    expert: "No freed man came to Islam before Zayd, says adh-Dhahabi.",
    superHard: "Adh-Dhahabi: Zayd was the master of the freed men and the first to Islam.",
    extreme: "Of the mawali, Zayd ibn Harithah was the earliest Muslim."
  },
  "Who took young Zayd from his family, says Jabalah?": {
    answer: "Horsemen from Tihamah",
    harder: ["Tirmidhi 3815: khaylun min Tihamah: who took Zayd?", "Romans", "Persians", "His uncles"],
    expert: ["Jabalah: Zayd was taken as a boy by whom?", "Sailors from Yemen", "Abyssinians", "Men of Khaybar"],
    superHard: ["Who carried young Zayd off from his family?", "Riders of Ghassan", "His own father", "Men of Madinah"],
    extreme: ["Zayd's brother says raiders from where took him?", "Iraq", "Egypt", "Sham"]
  },
  "Into whose hands did Zayd come?": {
    answer: "Khadijah",
    harder: ["Siyar 1/223: waqa'a ila ____: whom did Zayd come to?", "Abu Lahab", "Abu Sufyan", "Abu Jahl"],
    expert: ["Who had Zayd before she gave him to the Prophet ﷺ?", "Aishah", "Hafsah", "Sawdah"],
    superHard: ["Young Zayd ended up in the house of which woman?", "Fatimah", "Umm Ayman", "Halimah"],
    extreme: ["Zayd was a gift from whom to the Prophet ﷺ?", "Abu Talib", "Waraqah", "Hakim ibn Hizam"]
  },
  "To whom did Khadijah give Zayd?": {
    answer: "The Messenger of Allah ﷺ",
    harder: ["Siyar 1/223: fa wahabathu li ____: to whom?", "Her father", "Abu Bakr", "Waraqah"],
    expert: ["Khadijah gave young Zayd to whom?", "Her nephew Hakim", "Abu Talib", "Her daughter"],
    superHard: ["Zayd was Khadijah's gift to whom?", "Her brother", "Abu Lahab", "Abbas"],
    extreme: ["Whose servant did Zayd become, through Khadijah?", "Abu Jahl's", "Uthman's", "Al-Arqam's"]
  },
  "Which tribe was Zayd's mother from?": {
    answer: "Tayy",
    harder: ["Tirmidhi 3815: ummuna kanat min ____: which tribe?", "Quraysh", "Thaqif", "Khazraj"],
    expert: ["Jabalah: our mother was from which tribe?", "Kalb", "Aws", "Hawazin"],
    superHard: ["Zayd and Jabalah's mother came from?", "Kinanah", "Ghatafan", "Asad"],
    extreme: ["The mother's tribe Jabalah names?", "Tamim", "Bakr", "Hudhayl"]
  },
  "Who came to take Zayd home?": {
    answer: "His brother Jabalah",
    harder: ["Tirmidhi 3815: who asked the Prophet ﷺ to send Zayd with him?", "His son Usamah", "Abu Lahab", "Khadijah's father"],
    expert: ["Which of Zayd's family came to Makkah for him?", "His cousin Harith", "His uncle Ka'b", "His mother"],
    superHard: ["Jabalah ibn Harithah was Zayd's?", "Uncle", "Son", "Master"],
    extreme: ["Who narrated Zayd's choice, being the one who came for him?", "Usamah", "Zayd's mother", "Waraqah"]
  },
  "What did the Prophet ﷺ say when Jabalah asked for Zayd?": {
    answer: "If he goes, I will not stop him",
    harder: ["Tirmidhi 3815: in intalaqa ma'ak lam amna'hu: what?", "He may never go", "Pay me first", "Come back next year"],
    expert: ["His ﷺ answer when Zayd's brother asked for him?", "He stays, whatever he says", "Ask Khadijah", "Take him by force"],
    superHard: ["Whose choice was it, he ﷺ said, to go or stay?", "Jabalah's choice", "Abu Talib's choice", "The tribe's choice"],
    extreme: ["What did he ﷺ say to Jabalah of Zayd?", "He is not for sale", "He is too young to go", "Wait until Hajj"]
  },
  "What did Zayd answer?": {
    answer: "I will not choose anyone over you",
    harder: ["Tirmidhi 3815: la akhtaru alayka ahadan: Zayd's reply?", "I will go with my brother", "Let me think a year", "I will go and come back"],
    expert: ["Given the choice, what did Zayd tell the Prophet ﷺ?", "Let my mother decide", "I choose my tribe", "I choose Khadijah"],
    superHard: ["Zayd's words, by Allah, to the Prophet ﷺ?", "I want my freedom first", "I will go home", "I choose my father"],
    extreme: ["What did Zayd say when free to leave?", "Send me to Kalb", "Ask my brother", "I will go next year"]
  },
  "Jabalah came to see that Zayd's choice was the better one.": {
    answer: "True",
    harder: "Tirmidhi 3815: Jabalah said his brother's view was better than his.",
    expert: "Zayd's brother later judged Zayd's choice better than his own.",
    superHard: "Jabalah: I saw my brother's view was better than mine.",
    extreme: "The brother who came for Zayd came to agree with him."
  },
  "Who adopted Salim, as the Prophet ﷺ had adopted Zayd?": {
    answer: "Abu Hudhayfah",
    harder: ["Nasa'i 3224: tabanna Saliman: who?", "Abu Bakr", "Abu Talib", "Abu Sufyan"],
    expert: ["Salim was adopted, like Zayd, by whom?", "Umar", "Uthman", "Az-Zubayr"],
    superHard: ["Which man of Badr adopted Salim?", "Abu Ubaydah", "Abu Dujanah", "Abu Talhah"],
    extreme: ["Aishah: who took Salim as a son?", "Abu Hurairah", "Abu Dharr", "Abu Ayyub"]
  },
  "After the ayah, by whose name was each adopted son called?": {
    answer: "His own father's",
    harder: ["Nasa'i 3224: ud'uhum li aba'ihim: called after whom?", "The one who adopted him", "His tribe's chief", "His mother's"],
    expert: ["After 33:5, Zayd was called son of whom?", "His adoptive father", "His master's", "No one's"],
    superHard: ["What name did adopted sons go back to?", "Their mother's", "Their city's", "Their master's"],
    extreme: ["Zayd ibn Muhammad became Zayd ibn ____: whose name?", "His tribe's", "His brother's", "His grandfather's"]
  },
  "What if a man's father was not known, says an-Nasa'i's report?": {
    answer: "He was named after his former masters",
    harder: ["Nasa'i 3224: if his father was unknown, what?", "He had no name", "He took the caliph's name", "He was called son of Adam"],
    expert: ["An adopted son with no known father was called?", "Son of his mother only", "Son of the city", "Son of no one"],
    superHard: ["Mawla: whose name did an unknown-father son take?", "The judge's", "His tribe chief's", "The imam's"],
    extreme: ["Aishah: no known father, then he was linked to whom?", "His brother", "His neighbor", "His teacher"]
  },
  "Who lists Zayd among the people of Badr, with others?": {
    answer: "Ibn Ishaq",
    harder: ["Siyar 1/225: which historian names Zayd at Badr?", "Ka'b al-Ahbar", "Ibn Khaldun", "Al-Mas'udi"],
    expert: ["Fiman shahida Badran: Zayd is listed by whom?", "At-Tabari only", "Al-Jahiz", "Ibn Battutah"],
    superHard: ["Which biographer of the Seerah lists Zayd at Badr?", "Ibn Kathir only", "Al-Ghazali", "Ibn Sina"],
    extreme: ["Adh-Dhahabi cites whom for Zayd at Badr?", "Ibn Rushd", "Al-Bayruni", "Ibn Hazm only"]
  },
  "Zayd ibn Harithah was at Badr.": {
    answer: "True",
    harder: "Siyar 1/225: Zayd is among those who were at Badr.",
    expert: "Ibn Ishaq lists Zayd ibn Harithah among the men of Badr.",
    superHard: "Zayd was one of the people of Badr.",
    extreme: "Zayd fought at Badr, says Ibn Ishaq."
  },
  "Which battle is Zayd listed in by Ibn Ishaq?": {
    answer: "Badr",
    harder: ["Siyar 1/225: Ibn Ishaq names Zayd among those at?", "Al-Qadisiyyah", "Yarmuk", "Nahawand"],
    expert: ["Fiman shahida ____: Zayd's first great battle?", "Ajnadayn", "Al-Yamamah", "Jalula"],
    superHard: ["Ibn Ishaq's list holding Zayd's name is of?", "Tustar", "Buwayb", "Al-Hirah"],
    extreme: ["Zayd was among the men of which battle?", "Dhat as-Sawari", "Al-Qadisiyyah", "Fihl"]
  },
  "Who said: I fought with Ibn Harithah when he ﷺ made him our leader?": {
    answer: "Salamah ibn al-Akwa",
    harder: ["Bukhari 4272: who fought with Ibn Harithah as commander?", "Abu Jahl", "Abu Sufyan", "Ka'b al-Ahbar"],
    expert: ["Which Companion said Zayd was made his leader?", "Abu Lahab", "Umayyah", "Utbah"],
    superHard: ["The swift runner who fought under Zayd?", "Wahshi", "Ikrimah", "Safwan"],
    extreme: ["Who narrated fighting under Zayd's command?", "Suhayl", "Al-Walid", "Amr ibn Hisham"]
  },
  "Who made Zayd the leader over Salamah's group?": {
    answer: "The Prophet ﷺ",
    harder: ["Bukhari 4272: ista'malahu alayna: who?", "Abu Bakr", "Khalid", "Zayd's tribe"],
    expert: ["Who appointed Zayd over Salamah ibn al-Akwa?", "Umar", "Uthman", "The men chose him"],
    superHard: ["Salamah: Ibn Harithah led us, made so by whom?", "Ali", "Sa'd", "Abu Ubaydah"],
    extreme: ["Who gave Zayd his commands in the battles?", "Khadijah", "Jabalah", "Abu Talib"]
  },
  "Salamah fought both with the Prophet ﷺ and under Zayd.": {
    answer: "True",
    harder: "Bukhari 4272: Salamah fought with the Prophet ﷺ, and under Ibn Harithah.",
    expert: "Salamah ibn al-Akwa went out with him ﷺ and under Zayd too.",
    superHard: "Salamah fought under Zayd's command, made by the Prophet ﷺ.",
    extreme: "Salamah fought in battles he ﷺ led, and others Zayd led."
  },
  "What did the Prophet ﷺ say about Zayd's command?": {
    answer: "He was most fit for it",
    harder: ["Muslim 2426b: in kana la khaliqan lil-imarah: what?", "He was too young", "He was a stranger", "He should step down"],
    expert: ["His ﷺ answer to those who objected to Zayd's command?", "Choose another", "He was unfit", "Ask the tribe"],
    superHard: ["By Allah, Zayd was ____ for command, he ﷺ said?", "Too weak", "Too poor", "Too quiet"],
    extreme: ["What did he ﷺ affirm of Zayd, father of Usamah?", "He was unsuited", "He was late", "He was harsh"]
  },
  "Where did the Prophet ﷺ say this, in Muslim's report?": {
    answer: "On the minbar",
    harder: ["Muslim 2426b: wa huwa ala al-minbar: where?", "On a camel", "In the market", "At Badr"],
    expert: ["Where was he ﷺ when he praised Zayd's command?", "At home", "In Makkah", "At the well"],
    superHard: ["His ﷺ words about Zayd and Usamah were said where?", "At Arafah", "In the valley", "At Uhud"],
    extreme: ["Ibn Umar: he ﷺ said it standing where?", "At the gate", "On a hill", "In a tent"]
  },
  "Some people had objected to Zayd's command before.": {
    answer: "True",
    harder: "Muslim 2426b: they objected to his father's command before.",
    expert: "He ﷺ said: you objected to the command of his father, Zayd.",
    superHard: "Zayd's command was criticized before Usamah's.",
    extreme: "Objection to Usamah's command echoed the one to Zayd's."
  },
  "How dear was Zayd to the Prophet ﷺ, in this report?": {
    answer: "Dearest to him among people",
    harder: ["Muslim 2426b: ahabba an-nasi ilayya: how dear?", "Not close at all", "Only a servant", "A stranger to him"],
    expert: ["What did he ﷺ say of Zayd's place in his heart?", "Least of all", "Like any man", "Far from him"],
    superHard: ["Of all people, how did he ﷺ hold Zayd?", "As a hired man", "As a guest", "As a rival"],
    extreme: ["Zayd was ____ to him among people, he ﷺ swore?", "Unknown", "Hated", "Strange"]
  },
  "Who met the Prophet ﷺ when he entered Paradise, in Buraydah's report?": {
    answer: "A young woman",
    harder: ["Siyar 1/230: istaqbalatni jariyah: who met him ﷺ?", "An old man", "A lion", "A king"],
    expert: ["Buraydah's report: who received him ﷺ in Paradise?", "A horseman", "A child", "A bird"],
    superHard: ["Whom did he ﷺ meet in Paradise, who belonged to Zayd?", "A servant boy", "A camel", "A tree"],
    extreme: ["In Paradise he ﷺ was met by whom, in this report?", "A prophet", "A guard", "Zayd himself"]
  },
  "Whom did the young woman say she was for?": {
    answer: "Zayd ibn Harithah",
    harder: ["Siyar 1/230: ana li ____: for whom?", "Abu Lahab", "Abu Sufyan", "The Negus"],
    expert: ["The maiden in Paradise was promised to whom?", "Usamah", "Ja'far", "Bilal"],
    superHard: ["Buraydah: she said she was for which Companion?", "Salman", "Ammar", "Suhayb"],
    extreme: ["Jariyah in Paradise: whose was she?", "Khalid's", "Hamzah's", "Mus'ab's"]
  },
  "How does adh-Dhahabi grade the chain of this report?": {
    answer: "Hasan",
    harder: ["Siyar 1/230: isnaduhu ____: what grade?", "Fabricated", "Very weak", "Unknown"],
    expert: ["What is the chain of Buraydah's report, says adh-Dhahabi?", "Broken", "Rejected", "Abandoned"],
    superHard: ["Adh-Dhahabi's grade for the maiden-for-Zayd report?", "Weak", "Munkar", "Mawdu"],
    extreme: ["How does adh-Dhahabi judge this chain?", "Matruk", "Mudtarib", "Batil"]
  },
  // Siyar 2/496-507 and the hadith: Usamah ibn Zayd from the Prophet's ﷺ house, to leading an army at eighteen, to his death at al-Jurf.
  "What was Usamah ibn Zayd's kunya?": {
    answer: "Abu Zayd",
    harder: ["Siyar 2/497: Usamah's kunya, after his father?", "Abu Hurairah", "Abu Dharr", "Abu Bakr"],
    expert: ["Usamah was called father of whom, like his own father's name?", "Abu Usamah", "Abu Ubaydah", "Abu Ayyub"],
    superHard: ["Adh-Dhahabi: Usamah's kunya, also said Abu Muhammad?", "Abu Hafs", "Abu Talhah", "Abu Qatadah"],
    extreme: ["Abu ____: the kunya of the son of Zayd ibn Harithah?", "Abu Sa'id", "Abu Musa", "Abu Umamah"]
  },
  "Who was Usamah's father?": {
    answer: "Zayd ibn Harithah",
    harder: ["Siyar 2/497: Usamah ibn Zayd ibn ____?", "Zayd ibn Thabit", "Zayd ibn Arqam", "Zayd ibn al-Khattab"],
    expert: ["Usamah's father was which Zayd, named in the Quran?", "Zayd ibn Sahl", "Zayd ibn Amr", "Zayd ibn Khalid"],
    superHard: ["The beloved son of the beloved: whose son was Usamah?", "Sa'd ibn Mu'adh", "Harithah ibn Suraqah", "Salim ibn Ma'qil"],
    extreme: ["Usamah ibn Zayd ibn Harithah ibn ____: whose line?", "Ja'far ibn Abi Talib", "Hamzah", "Bilal"]
  },
  "What does adh-Dhahabi call Usamah?": {
    answer: "The great leader",
    harder: ["Siyar 2/497: al-amir al-kabir: what title?", "The great poet", "The great trader", "The great judge"],
    expert: ["Al-mawla, al-amir al-kabir: what is Usamah called?", "The great scribe", "The great reciter", "The great runner"],
    superHard: ["Adh-Dhahabi's title for Usamah, son of Zayd?", "The great archer", "The great caller", "The great merchant"],
    extreme: ["Which title marks Usamah's command?", "The great builder", "The great farmer", "The great orator"]
  },
  "Usamah was called the beloved of the Messenger of Allah ﷺ.": {
    answer: "True",
    harder: "Siyar 2/497: hibb rasulillah ﷺ: adh-Dhahabi's words for Usamah.",
    expert: "Usamah ibn Zayd was known as the beloved of the Prophet ﷺ.",
    superHard: "Like his father Zayd, Usamah was called the beloved ﷺ.",
    extreme: "Usamah, the beloved son of the beloved, son of Zayd."
  },
  "Who was Usamah's mother?": {
    answer: "Umm Ayman",
    harder: ["Siyar 2/497: Usamah's mother, the Prophet's ﷺ nurse?", "Umm Salamah", "Umm Sulaym", "Umm Habibah"],
    expert: ["Barakah, who nursed the Prophet ﷺ, was mother of?", "Umm Kulthum", "Umm Hani", "Umm Haram"],
    superHard: ["Usamah's mother was the nurse of whom, and named?", "Umm Ammarah", "Umm Atiyyah", "Umm Ruman"],
    extreme: ["Which freed woman was the mother of Usamah?", "Umm al-Fadl", "Umm Mabad", "Umm Shurayk"]
  },
  "Who raised Usamah, says adh-Dhahabi?": {
    answer: "The Prophet ﷺ",
    harder: ["Siyar 2/498: rabbahu: who raised Usamah and loved him?", "Abu Bakr", "Abu Talib", "Umar"],
    expert: ["Usamah grew up in the care of whom?", "His uncle Jabalah", "Khadijah's father", "Abbas"],
    superHard: ["Who brought up Usamah and loved him greatly?", "Uthman", "Ali", "Abu Ubaydah"],
    extreme: ["In whose house was Usamah raised?", "Abu Sufyan's", "Al-Arqam's", "Hakim's"]
  },
  "How much older was Usamah than al-Hasan?": {
    answer: "More than ten years",
    harder: ["Siyar 2/498: akbar min al-Hasan bi-?", "One year", "Forty years", "He was younger"],
    expert: ["The age gap between Usamah and al-Hasan?", "Two years", "Thirty years", "None"],
    superHard: ["Usamah was older than al-Hasan by about?", "Five years", "Twenty-five years", "Fifty years"],
    extreme: ["How did Usamah's age compare to al-Hasan's?", "Same age", "A year younger", "Twenty years younger"]
  },
  "Adh-Dhahabi describes Usamah as brave.": {
    answer: "True",
    harder: "Siyar 2/498: shuja'an: adh-Dhahabi calls Usamah brave.",
    expert: "Adh-Dhahabi: Usamah was light of spirit, quick and brave.",
    superHard: "Usamah was courageous, says adh-Dhahabi.",
    extreme: "Shatir, shuja': adh-Dhahabi praises Usamah's courage."
  },
  "What did the Prophet ﷺ want to do for little Usamah?": {
    answer: "Wipe his nose",
    harder: ["Tirmidhi 3818: he ﷺ went to do what for Usamah?", "Cut his hair", "Buy him clothes", "Teach him to ride"],
    expert: ["What did he ﷺ go to clean for young Usamah?", "His sandals", "His bowl", "His clothes"],
    superHard: ["Aishah saw him ﷺ about to do what for Usamah?", "Wash his feet", "Carry him to the market", "Name him"],
    extreme: ["Love him, for I love him: said while doing what?", "Feeding him", "Dressing him", "Teaching him"]
  },
  "What did Aishah offer when he ﷺ went to wipe Usamah's nose?": {
    answer: "To do it herself",
    harder: ["Tirmidhi 3818: da'ni hatta akuna ana: Aishah's offer?", "To call Umm Ayman", "To send him out", "Nothing"],
    expert: ["Aishah said leave it to me: what did she mean?", "To call his mother", "To take him outside", "To ask Zayd"],
    superHard: ["What did Aishah ask to do for Usamah?", "To give him food", "To bring water", "To call a servant"],
    extreme: ["Aishah's words when he ﷺ bent to Usamah?", "Let Zayd do it", "Leave him", "Call Barakah"]
  },
  "What did the Prophet ﷺ tell Aishah about Usamah?": {
    answer: "Love him, for I love him",
    harder: ["Tirmidhi 3818: ahibbihi fa inni uhibbuhu: what?", "Leave him alone", "Send him home", "Teach him to read"],
    expert: ["His ﷺ reply to Aishah about the boy Usamah?", "Let his mother do it", "He is not ours", "He must learn"],
    superHard: ["Ya Aishah, ____: his ﷺ words of Usamah?", "Feed him", "Wash him", "Keep him"],
    extreme: ["What did he ﷺ ask Aishah to feel for Usamah?", "Pity him", "Fear him", "Ignore him"]
  },
  "Whom did Quraysh send to plead for the Makhzumi woman?": {
    answer: "Usamah",
    harder: ["Bukhari 3475: man yajtari'u alayhi illa ____?", "Abu Sufyan", "Khalid", "Abbas"],
    expert: ["Who alone dared speak to him ﷺ for the woman?", "Abu Bakr", "Umar", "Ali"],
    superHard: ["Quraysh sent the beloved to intercede: who?", "Zayd", "Bilal", "Anas"],
    extreme: ["Which young man pleaded for the thief of Makhzum?", "Ibn Umar", "Ibn Abbas", "Jabir"]
  },
  "Why did Quraysh think Usamah could speak to the Prophet ﷺ?": {
    answer: "He was his beloved",
    harder: ["Bukhari 3475: hibb rasulillah ﷺ: why Usamah?", "He was his uncle", "He was a judge", "He was rich"],
    expert: ["What made Usamah the one Quraysh chose?", "He was eldest", "He was a poet", "He was Makhzumi"],
    superHard: ["Quraysh chose Usamah to speak for what reason?", "He was a scholar", "He was a leader of Makkah", "He was her cousin"],
    extreme: ["None dares but Usamah, since he was?", "His scribe", "His guard", "His in-law"]
  },
  "What did the Prophet ﷺ ask Usamah?": {
    answer: "Do you intercede in Allah's set punishments?",
    harder: ["Bukhari 3475: atashfa'u fi haddin: what did he ﷺ ask?", "Why are you late?", "Who sent you?", "Did you pray?"],
    expert: ["His ﷺ question when Usamah spoke for the woman?", "Is she your kin?", "How much was taken?", "Where is she?"],
    superHard: ["What did he ﷺ say to Usamah first?", "Go back home", "Bring Quraysh", "Call her family"],
    extreme: ["Usamah was asked, about a hadd of Allah?", "Will you pay for it?", "Will you judge it?", "Will you witness it?"]
  },
  "He ﷺ said nations before were ruined by favoring the noble.": {
    answer: "True",
    harder: "Bukhari 3475: those before were ruined, forgiving the noble thief.",
    expert: "He ﷺ said: they punished the weak and let the noble go, so they perished.",
    superHard: "In the Makhzumi woman's case he ﷺ warned of past nations' ruin.",
    extreme: "Favoring the high-born in punishment ruined earlier peoples, he ﷺ said."
  },
  "How old was Usamah when he was made commander?": {
    answer: "Eighteen",
    harder: ["Siyar 2/500: lahu thamaniya ashrata sanah: his age?", "Thirty", "Fifty", "Ten"],
    expert: ["At what age did he ﷺ make Usamah leader?", "Twenty-five", "Forty", "Fifteen"],
    superHard: ["Usamah led an army with Umar in it, aged?", "Twenty", "Sixty", "Twelve"],
    extreme: ["How young was Usamah as commander?", "Thirty-three", "Twenty-two", "Fourteen"]
  },
  "Who was in the army Usamah led, says adh-Dhahabi?": {
    answer: "Umar and the senior Companions",
    harder: ["Siyar 2/500: wa fil-jaysh Umar wal-kibar: who?", "Only young boys", "Only the Ansar", "No one from Makkah"],
    expert: ["Which great man served under Usamah?", "Abu Sufyan only", "Only freed men", "Only Bedouins"],
    superHard: ["Usamah, eighteen, led men like whom?", "Only his tribe", "Only the Muhajirun's sons", "Only archers"],
    extreme: ["Adh-Dhahabi: Usamah's army held whom?", "Only new Muslims", "Only riders from Yemen", "Only Quraysh's chiefs"]
  },
  "Where was Usamah's army sent to raid?": {
    answer: "Sham",
    harder: ["Siyar 2/500: jaysh li-ghazw ____: where?", "Yemen", "Persia", "Abyssinia"],
    expert: ["Usamah's army marched toward which land?", "Iraq", "Egypt", "Bahrain"],
    superHard: ["Toward Rome's lands, Usamah's army went to?", "Najd", "Oman", "Hijaz"],
    extreme: ["His ﷺ last army, under Usamah, was for?", "Khaybar", "Makkah", "Ta'if"]
  },
  "What did the ill Prophet ﷺ do with his hands over Usamah?": {
    answer: "Placed them on him, then raised them",
    harder: ["Tirmidhi 3817: yada'u yadayhi alayya wa yarfa'uhuma: what?", "Waved him away", "Pointed to the door", "Wrote a letter"],
    expert: ["In his last illness, his ﷺ hands over Usamah?", "Pushed him away", "Held a cup", "Covered his face"],
    superHard: ["Usamah: his ﷺ hands did what over me?", "Clapped", "Pointed at the army", "Lay still"],
    extreme: ["The sign he ﷺ gave Usamah when he could not speak?", "Shook his head", "Turned away", "Closed his eyes"]
  },
  "What did Usamah understand from it?": {
    answer: "He was making dua for him",
    harder: ["Tirmidhi 3817: fa a'rifu annahu yad'u li: what?", "He wanted water", "He was angry", "He wanted him to leave"],
    expert: ["Usamah knew the raised hands meant?", "Go to the army", "Call Aishah", "Bring a pen"],
    superHard: ["What did the hands over Usamah mean?", "He was saying farewell only", "He was in pain", "He was counting"],
    extreme: ["Usamah read his ﷺ silent act as?", "A call to stop the army", "A request for food", "A sign to pray"]
  },
  "The Prophet ﷺ could not speak at that time.": {
    answer: "True",
    harder: "Tirmidhi 3817: he ﷺ was too weak to speak to Usamah.",
    expert: "In his last illness he ﷺ could not speak when Usamah came.",
    superHard: "Usamah found him ﷺ silent, unable to speak, yet making dua.",
    extreme: "Without words he ﷺ made dua for Usamah."
  },
  "Who sent Usamah's army after the Prophet ﷺ passed away?": {
    answer: "Abu Bakr",
    harder: ["Siyar 2/497: as-Siddiq hurried to send whom?", "Umar", "Ali", "Khalid"],
    expert: ["Which caliph sent Usamah's army on?", "Uthman", "Mu'awiyah", "Al-Hasan"],
    superHard: ["Who sent Usamah out right after the Prophet ﷺ died?", "Abu Ubaydah", "Az-Zubayr", "Talhah"],
    extreme: ["Anfadha jaysha Usamah: who did it?", "Sa'd", "Ibn Mas'ud", "Abbas"]
  },
  "Where did Usamah's army raid?": {
    answer: "Ubna, near al-Balqa",
    harder: ["Siyar 2/497: aghara ala ____: where did they raid?", "Khaybar", "Ta'if", "Hunayn"],
    expert: ["Usamah's men struck which place in Sham's south?", "Tabuk", "Dumat al-Jandal", "Ayla"],
    superHard: ["Near al-Balqa, Usamah's army raided?", "Mu'tah town", "Busra", "Jerusalem"],
    extreme: ["Which place did the army Abu Bakr sent reach?", "Damascus", "Hims", "Antioch"]
  },
  "Usamah's army had left before the Prophet ﷺ passed away.": {
    answer: "False",
    harder: "Siyar 2/497: Usamah's army had marched before he ﷺ died.",
    expert: "Usamah's army was gone from Madinah when he ﷺ passed away.",
    superHard: "Abu Bakr did not need to send Usamah's army out.",
    extreme: "The army left in his ﷺ life and came back before he died."
  },
  "How did Umar greet Usamah every time?": {
    answer: "Peace be on you, O leader",
    harder: ["Siyar 2/501: as-salamu alayka ayyuha al-amir: who said it?", "Peace be on you, O boy", "Welcome, servant", "Hello, son of Zayd"],
    expert: ["Umar's words whenever he met Usamah?", "Peace, O freed man", "Peace, O young one", "Peace, O Kalbi"],
    superHard: ["How did Caliph Umar always greet Usamah?", "Peace, O Abu Zayd only", "Welcome, my son", "Peace, O soldier"],
    extreme: ["Umar, now caliph, called Usamah what?", "O student", "O servant", "O neighbor"]
  },
  "Why did Umar call Usamah: O leader?": {
    answer: "Usamah was his leader when he ﷺ died",
    harder: ["Siyar 2/501: wa anta alayya amir: why?", "Usamah was caliph", "Usamah was older", "Usamah was his teacher"],
    expert: ["Umar: he ﷺ passed away while you were my ____?", "Usamah was his neighbor", "Usamah was his guest", "Usamah was his scribe"],
    superHard: ["Why did Umar keep calling Usamah leader?", "Usamah won Badr", "Usamah ruled Sham", "Usamah was rich"],
    extreme: ["Umar's reason for the greeting O amir?", "Usamah was a judge", "Usamah was his son-in-law", "Usamah led Hajj"]
  },
  "Umar greeted Usamah this way only once.": {
    answer: "False",
    harder: "Siyar 2/501: Umar greeted Usamah as leader just one time.",
    expert: "Umar called Usamah O leader only on the day of the army.",
    superHard: "After the army came back, Umar stopped calling Usamah leader.",
    extreme: "Umar used O leader for Usamah once, then never again."
  },
  "Which two days did Usamah ask about?": {
    answer: "Monday and Thursday",
    harder: ["Nasa'i 2358: Usamah asked why he ﷺ fasted which days?", "Friday and Saturday", "Sunday and Wednesday", "Tuesday and Friday"],
    expert: ["He ﷺ fasted two weekdays; Usamah named them?", "Saturday and Sunday", "Wednesday and Friday", "Tuesday and Thursday"],
    superHard: ["Days the deeds are shown, Usamah asked about?", "Monday and Friday", "Sunday and Tuesday", "Thursday and Saturday"],
    extreme: ["Al-ithnayn wal-khamis: which days?", "Friday and Monday", "Wednesday and Saturday", "Tuesday and Sunday"]
  },
  "What happens on Monday and Thursday, he ﷺ told Usamah?": {
    answer: "Deeds are shown to Allah",
    harder: ["Nasa'i 2358: tu'radu fihima al-a'mal: what?", "Markets open", "Rain falls", "Armies march"],
    expert: ["Why did he ﷺ fast Monday and Thursday, he told Usamah?", "Hajj begins", "The moon is new", "Zakat is due"],
    superHard: ["On these two days, what is shown to the Lord?", "The stars", "The rain", "The year's harvest"],
    extreme: ["What is raised to the Lord of the worlds on them?", "Prayers of the dead only", "Names of the newborn", "Sermons"]
  },
  "How did he ﷺ like his deeds to be shown?": {
    answer: "While he was fasting",
    harder: ["Nasa'i 2358: wa ana sa'im: how did he ﷺ like it?", "While he slept", "While travelling", "While eating"],
    expert: ["His ﷺ wish when his deeds were shown on those days?", "While at war", "While in Makkah", "While teaching"],
    superHard: ["Why fast Monday and Thursday? To be shown ____?", "While praying at night", "While giving charity", "While on Hajj"],
    extreme: ["He ﷺ loved his deeds to rise while he was?", "Silent", "Riding", "Reciting"]
  },
  "Who was the man Ibn Umar saw in the mosque?": {
    answer: "Muhammad, Usamah's son",
    harder: ["Bukhari 3734: hadha Muhammad ibn ____: who?", "Usamah himself", "Ali's son", "A stranger from Yemen"],
    expert: ["Whose son did Ibn Umar see in the mosque?", "Zayd's son", "Umar's son", "Talhah's son"],
    superHard: ["Ibn Umar was told the man was the son of?", "Ja'far", "Abu Bakr", "Az-Zubayr"],
    extreme: ["The man Ibn Umar watched was Usamah's?", "Brother", "Nephew", "Servant"]
  },
  "What did Ibn Umar say about Usamah's son?": {
    answer: "The Prophet ﷺ would have loved him",
    harder: ["Bukhari 3734: law ra'ahu rasulullah ﷺ la-ahabbahu: what?", "He looks like Umar", "He should leave", "He is a poet"],
    expert: ["Ibn Umar: had he ﷺ seen him, he would have?", "Sent him home", "Made him a judge", "Named him"],
    superHard: ["Ibn Umar's words on Muhammad ibn Usamah?", "He is a stranger", "He is too proud", "He is not his son"],
    extreme: ["What did Ibn Umar wish of Usamah's son?", "That he leave the mosque", "That he pray more", "That he marry"]
  },
  "Ibn Umar lowered his head when he heard the man's name.": {
    answer: "True",
    harder: "Bukhari 3734: Ibn Umar bowed his head and dug the earth with his hands.",
    expert: "Hearing Muhammad ibn Usamah's name, Ibn Umar bowed his head.",
    superHard: "Ibn Umar looked down and touched the earth, moved by the name.",
    extreme: "Ibn Umar bent his head on learning the man was Usamah's son."
  },
  "How many of Usamah's hadith are in the Musnad of Baqi?": {
    answer: "118",
    harder: ["Siyar 2/507: Usamah's hadith in Musnad Baqi?", "18", "1,018", "8"],
    expert: ["Baqi ibn Makhlad's Musnad holds how many of Usamah's?", "81", "180", "11"],
    superHard: ["Usamah narrated how many hadith, in Musnad Baqi?", "28", "218", "108"],
    extreme: ["Mi'ah wa thamaniyata ashar: Usamah's count?", "138", "88", "15"]
  },
  "How many of them are in both al-Bukhari and Muslim?": {
    answer: "Fifteen",
    harder: ["Siyar 2/507: khamsata ashar: in both Sahihs?", "Fifty", "One", "One hundred"],
    expert: ["Usamah's hadith shared by al-Bukhari and Muslim?", "Five", "Twenty-five", "Two"],
    superHard: ["Of Usamah's 118, how many are agreed upon?", "Fifty-five", "Eight", "Thirty"],
    extreme: ["Muttafaq alayhi from Usamah: how many?", "Forty", "Twelve", "Ninety"]
  },
  "Which Companions narrated from Usamah?": {
    answer: "Abu Hurairah and Ibn Abbas",
    harder: ["Siyar 2/497: haddatha anhu: which Companions?", "Abu Jahl and Utbah", "No one", "Only his sons"],
    expert: ["Which two Companions learned from Usamah?", "Abu Lahab and his sons", "Musaylimah and Sajah", "Only Ka'b al-Ahbar"],
    superHard: ["Usamah's hadith went on through which Companions?", "Only the tabi'in", "Wahb ibn Munabbih", "Umayyah and Ubayy"],
    extreme: ["Adh-Dhahabi names which Companions from Usamah?", "Only his freed men", "Abu Sufyan and Hind", "Al-Walid and al-As"]
  },
  "What did Ibn Umar say at Usamah's funeral?": {
    answer: "Hurry with the beloved of the Messenger ﷺ",
    harder: ["Siyar 2/507: ajjilu bi-hibb rasulillah: who said it?", "Wait until night", "Bury him in Sham", "Do not pray over him"],
    expert: ["Ibn Umar's words at Usamah's burial?", "Carry him to Makkah", "Wash him again", "Wait for Mu'awiyah"],
    superHard: ["Before the sun rises, said Ibn Umar: do what?", "Call his tribe", "Delay the prayer", "Read his will"],
    extreme: ["What urged Ibn Umar at Usamah's funeral?", "Go slowly", "Bring his sword", "Wait for his sons"]
  },
  "Where did Usamah die, says az-Zuhri?": {
    answer: "Al-Jurf",
    harder: ["Siyar 2/507: mata Usamah bil-____: where?", "Damascus", "Kufa", "Makkah"],
    expert: ["Az-Zuhri: Usamah's death place, near Madinah?", "Quba", "Uhud", "Al-Aqiq"],
    superHard: ["Usamah died where, the old camp of his army?", "Basra", "Egypt", "Ta'if"],
    extreme: ["The place az-Zuhri names for Usamah's death?", "Badr", "Khaybar", "Tabuk"]
  },
  "When did Usamah die, says Ibn Sa'd?": {
    answer: "Late in the caliphate of Mu'awiyah",
    harder: ["Siyar 2/507: fi akhir khilafat Mu'awiyah: when?", "In Abu Bakr's time", "In Umar's time", "Before Badr"],
    expert: ["Ibn Sa'd's date for Usamah's death?", "Early in Uthman's caliphate", "In the year of Tabuk", "In Ali's first year"],
    superHard: ["Usamah lived on until which caliph's last years?", "Umar's", "Abu Bakr's", "Uthman's"],
    extreme: ["When did the beloved son of the beloved die?", "In the Prophet's ﷺ life", "Under Abu Bakr", "Under Umar"]
  },
  // Uthman ibn Affan and Ali ibn Abi Talib: more of their lives in order, from the hadith.
  // Uthman ibn Affan and Ali ibn Abi Talib: more of their lives in order, from the hadith.
  "How many hijrahs did Uthman take part in?": {
    answer: "Two",
    harder: ["Bukhari 3927: Uthman said he took part in how many migrations?", "One", "Three", "None"],
    expert: ["Abyssinia, then Madinah: how many hijrahs for Uthman?", "Four", "Five", "Seven"],
    superHard: ["Uthman's own count of his migrations?", "Six", "Ten", "Eight"],
    extreme: ["Al-hijratayn: how many did Uthman make?", "Twelve", "Nine", "Twenty"]
  },
  "What did Uthman become to the Messenger of Allah ﷺ?": {
    answer: "His son-in-law",
    harder: ["Bukhari 3927: Uthman said he became what to the Prophet ﷺ?", "His uncle", "His scribe only", "His neighbor only"],
    expert: ["Married to his daughter, Uthman was his ﷺ?", "His brother", "His cousin", "His guardian"],
    superHard: ["Uthman's tie to the Prophet ﷺ by marriage?", "His father-in-law", "His foster brother", "His nephew"],
    extreme: ["Ruqayyah's husband was what to the Prophet ﷺ?", "His grandson", "His freed man", "His teacher"]
  },
  "Uthman said he never disobeyed the Prophet ﷺ.": {
    answer: "True",
    harder: "Bukhari 3927: Uthman swore he never disobeyed him ﷺ nor deceived him.",
    expert: "Uthman said: by Allah, I never disobeyed the Messenger ﷺ.",
    superHard: "Until Allah took him ﷺ, Uthman never went against him.",
    extreme: "Uthman never deceived the Prophet ﷺ, he said under oath."
  },
  "Whom did Umar send Uthman to escort on Hajj?": {
    answer: "The wives of the Prophet ﷺ",
    harder: ["Bukhari 1860: Uthman escorted whom in Umar's last Hajj?", "The army of Sham", "The people of Yemen", "Umar's own sons"],
    expert: ["Umar trusted Uthman to guard whom on the road to Makkah?", "The traders of Quraysh", "The new Muslims of Iraq", "The orphans of Madinah"],
    superHard: ["Uthman and Abdur-Rahman went with whom on Hajj?", "The Ansar women only", "The prisoners of war", "The Abyssinian guests"],
    extreme: ["The Mothers of the Believers went on Hajj guarded by?", "Bilal and Ammar", "Khalid and Amr", "Abu Hurairah and Anas"]
  },
  "Who went with Uthman as the second escort?": {
    answer: "Abdur-Rahman ibn Awf",
    harder: ["Bukhari 1860: who escorted the wives with Uthman?", "Abu Hurairah", "Khalid ibn al-Walid", "Bilal"],
    expert: ["Uthman's partner in guarding the Mothers of the Believers?", "Sa'd ibn Abi Waqqas", "Ali ibn Abi Talib", "Talhah"],
    superHard: ["Which man of the ten went with Uthman on that Hajj?", "Az-Zubayr", "Abu Ubaydah", "Sa'id ibn Zayd"],
    extreme: ["Umar sent Uthman and whom with the Prophet's ﷺ wives?", "Ibn Mas'ud", "Mu'adh", "Ubayy"]
  },
  "In which Hajj of Umar was this?": {
    answer: "His last Hajj",
    harder: ["Bukhari 1860: fi akhir hajjah: which Hajj of Umar?", "His first Hajj", "The Hajj before Badr", "Abu Bakr's Hajj"],
    expert: ["When did Umar let the Prophet's ﷺ wives go on Hajj?", "Before he became caliph", "In the year of the Fath", "In his second year"],
    superHard: ["The wives went on Hajj with Uthman in which year of Umar's?", "His first year", "Year of Yarmuk", "Year of Qadisiyyah"],
    extreme: ["Umar's ____ Hajj, when Uthman guarded the wives?", "Middle", "Eighth", "Only"]
  },
  "What did Uthman use for the mosque's roof?": {
    answer: "Teak wood",
    harder: ["Bukhari 446: saqfahu bis-saj: the roof Uthman made?", "Palm leaves", "Clay", "Iron"],
    expert: ["Uthman's new roof for the Prophet's ﷺ mosque was?", "Marble", "Copper", "Wool"],
    superHard: ["What wood did Uthman bring for the roof?", "Palm trunks", "Olive wood", "Cedar only"],
    extreme: ["The roof of the mosque after Uthman's rebuilding?", "Reeds", "Straw", "Glass"]
  },
  "What was the mosque built of in the Prophet's ﷺ time?": {
    answer: "Adobe and palm leaves",
    harder: ["Bukhari 446: labin and jarid: the first mosque was built of?", "Marble and gold", "Stone and teak", "Tents of wool"],
    expert: ["Before Uthman, the mosque's walls and roof were?", "Brick and copper", "Stone and lead", "Wood and glass"],
    superHard: ["What did Abu Bakr leave unchanged in the mosque?", "Its gold dome", "Its stone walls", "Its teak roof"],
    extreme: ["The Prophet's ﷺ mosque at first: what was it made of?", "Stone and lime", "Iron and brass", "Plaster and marble"]
  },
  "Abu Bakr rebuilt the mosque in stone.": {
    answer: "False",
    harder: "Bukhari 446: Abu Bakr built the mosque's walls of engraved stone.",
    expert: "Abu Bakr, not Uthman, gave the mosque its teak roof.",
    superHard: "The mosque was first rebuilt in stone by Abu Bakr.",
    extreme: "Abu Bakr changed the mosque from adobe to stone and lime."
  },
  "What did Uthman say awaits whoever builds a mosque for Allah?": {
    answer: "A house in Paradise",
    harder: ["Muslim 533a: bana Allahu lahu baytan: what?", "A garden on earth", "A higher rank in the army", "Nothing more"],
    expert: ["Uthman's answer to critics: a mosque for Allah earns?", "A palace in this world", "Long life", "Many sons"],
    superHard: ["What does Allah build for the mosque builder, Uthman said?", "A wall around his city", "A ship", "A market"],
    extreme: ["The reward Uthman cited when he rebuilt the mosque?", "Wealth in trade", "Rain in drought", "A good harvest"]
  },
  "What made Uthman tell of the house in Paradise?": {
    answer: "People objected to his rebuilding",
    harder: ["Muslim 533a: why did Uthman quote the mosque hadith?", "He was asked about Hajj", "He was leading an army", "He was buying a well"],
    expert: ["When did Uthman say: you have not been fair to me?", "At his wedding", "On the road to Badr", "At the well of Rumah"],
    superHard: ["People talked about Uthman. Over what?", "His trade in Sham", "His fasting", "His horses"],
    extreme: ["What did people dislike, so Uthman told the hadith?", "His new clothes", "His house", "His adhan"]
  },
  "For whom must the mosque be built?": {
    answer: "For Allah",
    harder: ["Muslim 533a: man bana masjidan lillah: for whom?", "For the ruler", "For the tribe", "For fame"],
    expert: ["The mosque earns a house only if built for whom?", "For the city", "For the traders", "For one's sons"],
    superHard: ["Uthman's hadith: whose pleasure must the builder seek?", "The people's", "The caliph's", "The rich men's"],
    extreme: ["Seeking whose face does the mosque builder gain Paradise?", "His own name's", "His family's", "His army's"]
  },
  "What is forgiven for one who does wudu well and prays?": {
    answer: "The sins until the next prayer",
    harder: ["Bukhari 160: Uthman's hadith: what is forgiven after wudu and prayer?", "Nothing", "Only the sins of that day", "Only big sins"],
    expert: ["Wudu done well, then the obligatory prayer: what follows?", "The sins of a year", "Only the sins of the hands", "Debts are paid"],
    superHard: ["Between that prayer and which is forgiven, Uthman told?", "The next Jumu'ah only", "The next Ramadan only", "The next Hajj"],
    extreme: ["Uthman: perfect wudu and prayer wipe away?", "Only past sins of the tongue", "Sins of others", "Nothing at all"]
  },
  "What made Uthman share the wudu hadith?": {
    answer: "An ayah about hiding knowledge",
    harder: ["Bukhari 160: Uthman told it because of which ayah?", "He was asked by Umar", "To win an argument", "To end a dispute"],
    expert: ["Uthman said he would not tell it, but for what?", "A dream", "A letter from Sham", "An oath to his wife"],
    superHard: ["Al-Baqarah 2:159 moved Uthman to tell it. Why?", "It is about fasting", "It is about trade", "It is about Hajj"],
    extreme: ["Why did Uthman not keep the hadith to himself?", "He feared losing it", "He was ill", "He was leaving"]
  },
  "What did Uthman do just before telling it?": {
    answer: "He made wudu",
    harder: ["Bukhari 160: Uthman told the hadith right after what?", "He fasted", "He gave charity", "He rode out"],
    expert: ["Uthman told the wudu hadith after doing what?", "He ate", "He slept", "He read a letter"],
    superHard: ["What had Uthman just finished when he spoke?", "Jumu'ah khutbah", "A journey", "A meal"],
    extreme: ["Humran saw Uthman do what, then tell the hadith?", "Buy a well", "Write the mushaf", "Climb the minbar"]
  },
  "What did Uthman do when he stood at a grave?": {
    answer: "He wept until his beard was wet",
    harder: ["Tirmidhi 2308: what did Hani see Uthman do at graves?", "He laughed", "He left quickly", "He gave a speech"],
    expert: ["Uthman at a grave: what wet his beard?", "Rain", "Water from wudu", "Sweat"],
    superHard: ["What did Uthman do at graves that he did not do for Paradise and Fire?", "He smiled", "He sat silent", "He read poetry"],
    extreme: ["Hani, his freed man, describes Uthman at graves how?", "Calm and dry-eyed", "Angry", "Busy with others"]
  },
  "What did he ﷺ call the grave, as Uthman told it?": {
    answer: "The first stage of the Hereafter",
    harder: ["Tirmidhi 2308: awwalu manazil al-akhirah: what is it?", "The last stage", "A place of rest only", "The gate of the market"],
    expert: ["The grave in Uthman's hadith is which stage?", "The middle stage", "No stage at all", "The stage after the Bridge"],
    superHard: ["Uthman wept because the grave is what?", "The end of all things", "Easy for all", "Like this world"],
    extreme: ["What made Uthman weep at graves, from the Prophet ﷺ?", "They are the gate of the market", "They are the last stage", "They are of no account"]
  },
  "If one is saved in the grave, what comes after is harder.": {
    answer: "False",
    harder: "Tirmidhi 2308: saved from the grave, what comes after is harder.",
    expert: "Uthman's hadith: after a safe grave, the rest is worse.",
    superHard: "Being saved in the grave makes the later stages heavier.",
    extreme: "Whoever is saved from the grave finds the Hereafter harder."
  },
  "What did the Prophet ﷺ tell Ali to do when he married Fatimah?": {
    answer: "Give her something",
    harder: ["Abu Dawud 2125: a'tiha shay'an: what did he ﷺ say to Ali?", "Build her a house", "Hold a big feast", "Wait a year"],
    expert: ["When Ali married Fatimah, what did he ﷺ ask of him?", "Bring her father a gift", "Leave Madinah", "Sell his sword"],
    superHard: ["Ibn Abbas: at Ali's wedding, he ﷺ told Ali to?", "Fast three days", "Call the tribe", "Buy a camel"],
    extreme: ["His ﷺ instruction to Ali, the new husband?", "Say nothing", "Give her nothing", "Wait for Abu Bakr"]
  },
  "What did Ali say he had to give?": {
    answer: "Nothing",
    harder: ["Abu Dawud 2125: ma indi shay': Ali's reply?", "A garden", "A hundred camels", "A house in Makkah"],
    expert: ["Asked to give Fatimah something, Ali said he had?", "A bag of gold", "Ten sheep", "A farm in Khaybar"],
    superHard: ["What did Ali own to give, he said?", "Two horses", "A shop", "A well"],
    extreme: ["Ali's answer about a gift for Fatimah?", "Plenty", "Silver coins", "Dates and wheat"]
  },
  "What did the Prophet ﷺ remind Ali that he had?": {
    answer: "His coat of mail",
    harder: ["Abu Dawud 2125: ayna dir'uka al-hutamiyyah: what?", "His sword", "His horse", "His tent"],
    expert: ["The Hutamiyyah: what was it, that Ali could give?", "His shield", "His bow", "His cloak"],
    superHard: ["Where is your Hutamiyyah? Which item did he ﷺ mean?", "His spear", "His saddle", "His ring"],
    extreme: ["What of Ali's became Fatimah's gift?", "His camel", "His house", "His sandals"]
  },
  "What did Ali say he would be first to do on the Day of Resurrection?": {
    answer: "Kneel for judgment before Allah",
    harder: ["Bukhari 3965: ana awwalu man yajthu: what will Ali do first?", "Enter the market", "Drink from the river", "Speak to the people"],
    expert: ["Ali, of Badr: first to kneel before whom?", "Before the people", "Before his tribe", "Before the angels only"],
    superHard: ["On the Day of Resurrection, Ali said he will be first to?", "Run", "Leave", "Sleep"],
    extreme: ["Ali's words about the dispute of Badr?", "I will be the last to speak", "I will stay silent", "I will forgive them"]
  },
  "Which ayah came about Ali, Hamzah and Ubaydah at Badr?": {
    answer: "These two disputants, 22:19",
    harder: ["Bukhari 3965: hadhani khasman: which ayah?", "Ayat al-Kursi", "The last ayah of al-Baqarah", "The first ayah of al-Alaq"],
    expert: ["Qays ibn Ubad: which ayah came about the duel at Badr?", "Al-Fatihah 1:1", "Yasin 36:1", "Al-Ikhlas 112:1"],
    superHard: ["The ayah in Surah al-Hajj about the men of Badr?", "Al-Hajj 22:27", "Al-Hajj 22:1", "Al-Hajj 22:78"],
    extreme: ["Which ayah names two opponents disputing about their Lord?", "Al-Kahf 18:10", "Al-Anfal 8:1", "Al-Fath 48:1"]
  },
  "Which uncle of the Prophet ﷺ came out beside Ali at Badr?": {
    answer: "Hamzah",
    harder: ["Bukhari 3965: Hamzah, Ali and Ubaydah: which was the uncle?", "Abu Lahab", "Abu Talib", "Al-Abbas"],
    expert: ["The Prophet's ﷺ uncle who fought beside Ali at Badr?", "Al-Harith", "Az-Zubayr ibn Abd al-Muttalib", "Abu Jahl"],
    superHard: ["Which of the three men of Badr was the Prophet's ﷺ uncle?", "Ubaydah", "Ali", "Shaybah"],
    extreme: ["Lion of Allah, who came out at Badr with Ali?", "Bilal", "Ammar", "Mus'ab"]
  },
  "Which surah did the Prophet ﷺ send Ali to recite at Mina?": {
    answer: "Bara'ah, also called at-Tawbah",
    harder: ["Bukhari 4656: Ali recited which surah at Mina?", "Al-Fatihah", "Yasin", "Al-Kahf"],
    expert: ["The surah Ali read aloud to the pilgrims in 9 AH?", "Al-Anfal", "Al-Baqarah", "Al-Hajj"],
    superHard: ["Which surah without basmalah did Ali proclaim?", "An-Nur", "Al-Ahzab", "Al-Mulk"],
    extreme: ["Ali was sent after Abu Bakr to read which surah?", "Al-Fath", "Maryam", "Al-Imran"]
  },
  "Who led the pilgrims in that Hajj?": {
    answer: "Abu Bakr",
    harder: ["Bukhari 4656: who was amir al-hajj that year?", "Ali", "Umar", "The Prophet ﷺ"],
    expert: ["In the Hajj of 9 AH, who led the pilgrims?", "Uthman", "Abdur-Rahman", "Abu Ubaydah"],
    superHard: ["Ali joined whose Hajj to read Bara'ah?", "Khalid's", "Sa'd's", "Mu'adh's"],
    extreme: ["Abu Hurairah was sent by whom to announce at Mina?", "Abbas", "Talhah", "Az-Zubayr"]
  },
  "What was announced at Mina that year?": {
    answer: "No idolater may do Hajj after this year",
    harder: ["Bukhari 4656: la yahujju ba'd al-am mushrik: what?", "Hajj is moved to Ramadan", "Only Makkans may come", "The Ka'bah will be closed"],
    expert: ["Ali and Abu Hurairah called out what on the Day of Nahr?", "No one may sacrifice", "Hajj is every month", "All may enter in any dress"],
    superHard: ["What rule was proclaimed at Mina with Bara'ah?", "Hajj is once in a life only", "No women may come", "Only riders may come"],
    extreme: ["Besides no naked tawaf, what else was proclaimed?", "No trade in Makkah", "No tents at Mina", "No fasting at Arafah"]
  },
  "From where did Ali come to join the Prophet ﷺ for Hajj?": {
    answer: "Yemen",
    harder: ["Bukhari 1558: Ali came to the Farewell Hajj from where?", "Sham", "Iraq", "Abyssinia"],
    expert: ["Ali reached Makkah for Hajj after a mission in?", "Egypt", "Bahrain", "Oman"],
    superHard: ["Where had the Prophet ﷺ sent Ali before the Farewell Hajj?", "Khaybar", "Tabuk", "Najd"],
    extreme: ["Anas: Ali came to the Prophet ﷺ from?", "Persia", "Ta'if", "Jerusalem"]
  },
  "What intention did Ali say he had made?": {
    answer: "The same as the Prophet's ﷺ",
    harder: ["Bukhari 1558: bima ahalla bihi an-nabi ﷺ: Ali's intention?", "Umrah only", "No intention", "His father's"],
    expert: ["Ali's words on his ihram, not knowing the Prophet's ﷺ?", "Hajj alone", "Umrah first", "Whatever the people did"],
    superHard: ["How did Ali enter ihram, coming from Yemen?", "As Abu Bakr did", "As the Yemenis did", "Without any intention"],
    extreme: ["Asked about his ihram, Ali tied it to whose?", "Umar's", "His own choice", "The ruler of Yemen's"]
  },
  "What did the Prophet ﷺ tell Ali about his ihram?": {
    answer: "Keep it as it is",
    harder: ["Bukhari 1558: famkuth haraman: what did he ﷺ say?", "Leave it at once", "Start it again", "Change it to Umrah"],
    expert: ["Since he had the hady, Ali was told to?", "Shave and leave ihram", "Go back to Yemen", "Fast instead"],
    superHard: ["His ﷺ instruction to Ali after hearing his intention?", "Sacrifice at once and leave", "Pray and go home", "Wait in Madinah"],
    extreme: ["Ali, with the same intention: stay in ihram or leave it?", "Leave it now", "Leave it after Umrah", "He had no ihram"]
  },
  "What did the Prophet ﷺ tell Ali to make from the silk?": {
    answer: "Head coverings for the women",
    harder: ["Muslim 2071c: shaqqiqhu khumuran: make it into what?", "A robe for himself", "A flag for the army", "A cover for the Ka'bah"],
    expert: ["The silk Ali got was to be cut into what?", "Prayer mats", "Saddle cloths", "Tents"],
    superHard: ["Khumur bayn al-Fawatim: what were they?", "Banners for the Fatimahs", "Shrouds", "Bags"],
    extreme: ["What use did he ﷺ want for the silk sent to Ali?", "Sell it in the market", "Wear it on Eid", "Hang it in the mosque"]
  },
  "Who first gave the silk garment as a gift?": {
    answer: "Ukaydir of Dumah",
    harder: ["Muslim 2071c: ahda Ukaydir Dumah: who gave the silk?", "The Negus", "Heraclius", "Abu Sufyan"],
    expert: ["The ruler of Dumat al-Jandal who sent silk?", "Al-Muqawqis", "Kisra", "Badhan"],
    superHard: ["Which chief's gift became headscarves through Ali?", "Hiraql's", "Al-Harith's", "Musaylimah's"],
    extreme: ["Ukaydir of where gave the silk garment?", "Ukaydir of Najran", "Ukaydir of Yamamah", "Ukaydir of Ta'if"]
  },
  "The Prophet ﷺ gave Ali the silk so that Ali would wear it.": {
    answer: "False",
    harder: "Muslim 2071c: the silk was for Ali to wear as his robe.",
    expert: "He ﷺ sent the silk to Ali to dress in it himself.",
    superHard: "Ali was meant to keep the silk cloak for his own clothing.",
    extreme: "The silk gift was for Ali to wear on Fridays."
  },
  "What did Ali ask of a Companion who told him a hadith?": {
    answer: "To swear an oath to it",
    harder: ["Tirmidhi 406: istahlaftuhu: what did Ali ask?", "To write it down", "To bring two witnesses", "To repeat it ten times"],
    expert: ["Ali's care with hadith: before believing he asked them to?", "Pay a fee", "Fast a day", "Recite the whole Quran"],
    superHard: ["When a Companion told Ali a hadith, Ali would?", "Doubt it forever", "Reject it", "Ask Umar"],
    extreme: ["Ali trusted a narrator after he did what?", "Gave charity", "Wrote a letter", "Brought his son"]
  },
  "Whose word did Ali trust, saying he spoke the truth?": {
    answer: "Abu Bakr",
    harder: ["Tirmidhi 406: wa sadaqa Abu Bakr: whom did Ali believe?", "Abu Sufyan", "Ka'b al-Ahbar", "Wahb ibn Munabbih"],
    expert: ["Which Companion did Ali never ask to swear?", "Umar", "Uthman", "Abu Hurairah"],
    superHard: ["Ali said of one narrator: he told the truth. Who?", "Talhah", "Az-Zubayr", "Sa'd"],
    extreme: ["Who told Ali the hadith on repentance?", "Abu Dharr", "Salman", "Mu'adh"]
  },
  "What does one do after a sin, in Abu Bakr's hadith?": {
    answer: "Wudu, prayer, then ask forgiveness",
    harder: ["Tirmidhi 406: yatawadda'u thumma yusalli thumma yastaghfir: what?", "Fast for a month", "Leave the city", "Give up prayer"],
    expert: ["Abu Bakr to Ali: a sinner is forgiven if he does what?", "Pays a fine", "Hides it", "Waits a year"],
    superHard: ["Which ayah did Abu Bakr recite with it, about those who sin?", "Al-Imran 3:135", "Al-Baqarah 2:255", "An-Nas 114:1"],
    extreme: ["Steps to forgiveness in Abu Bakr's hadith?", "Sleep, then eat", "Travel, then trade", "Feast, then rest"]
  },
  "Whom did Umar call the best judge among them?": {
    answer: "Ali",
    harder: ["Bukhari 4481: aqdana Ali: whom did Umar name?", "Abu Bakr", "Uthman", "Khalid"],
    expert: ["Umar's words: our best at judging is?", "Ubayy", "Ibn Abbas", "Zayd ibn Thabit"],
    superHard: ["Which Companion did Umar praise for his judgments?", "Mu'awiyah", "Amr ibn al-As", "Abu Musa"],
    extreme: ["Umar named Ubayy the reciter and whom the judge?", "Ibn Mas'ud", "Mu'adh", "Abu Dharr"]
  },
  "Whom did Umar call their best reciter?": {
    answer: "Ubayy",
    harder: ["Bukhari 4481: aqra'una Ubayy: whom did Umar name?", "Ali", "Abu Hurairah", "Bilal"],
    expert: ["Umar's best reciter, named beside Ali the judge?", "Ibn Umar", "Anas", "Jabir"],
    superHard: ["Who was the best Quran reciter, said Umar?", "Salman", "Hamzah", "Ja'far"],
    extreme: ["Umar praised whose reciting, and Ali's judging?", "Abu Sufyan's", "Khalid's", "Usamah's"]
  },
  "Who reported Umar's words about Ali?": {
    answer: "Ibn Abbas",
    harder: ["Bukhari 4481: who narrated our best judge is Ali?", "Anas", "Jabir", "Abu Musa"],
    expert: ["Which young Companion told Umar's praise of Ali?", "Usamah", "Al-Hasan", "Ibn az-Zubayr"],
    superHard: ["The narrator of Umar's words on Ubayy and Ali?", "Abu Sa'id", "Ibn Umar", "Aishah"],
    extreme: ["Who heard Umar say: our best judge is Ali?", "Ka'b", "Hudhayfah", "Ammar"]
  },
  // Ubayy ibn Ka'b. His life in order: Siyar A'lam an-Nubala 1/389-402 and the hadith.
  // Ubayy ibn Ka'b. His life in order: Siyar A'lam an-Nubala 1/389-402 and the hadith.
  "What does adh-Dhahabi call Ubayy ibn Ka'b?": {
    answer: "The master of the reciters",
    harder: ["Siyar 1/390: sayyid al-qurra': whose title?", "The master of the poets", "The master of the traders", "The master of the riders"],
    expert: ["Adh-Dhahabi's first title for Ubayy, Abu al-Mundhir?", "The master of the judges", "The master of the archers", "The master of the scribes"],
    superHard: ["Ubayy's rank among those who read the Quran?", "Their youngest", "Their last", "Their student"],
    extreme: ["Which title marks Ubayy's place in reading the Quran?", "The master of the callers", "The master of the market", "The master of the camels"]
  },
  "What was Ubayy ibn Ka'b's kunya?": {
    answer: "Abu al-Mundhir",
    harder: ["Siyar 1/390: Ubayy, abu ____ al-Ansari?", "Abu Hafs", "Abu Turab", "Abu Hurairah"],
    expert: ["Which kunya did the Prophet ﷺ use for Ubayy at Ayat al-Kursi?", "Abu Ubaydah", "Abu Dujanah", "Abu Ayyub"],
    superHard: ["Ubayy's main kunya, besides Abu at-Tufayl?", "Abu Talhah", "Abu Qatadah", "Abu Musa"],
    extreme: ["Ubayy al-Ansari an-Najjari was called Abu ____?", "Abu Sa'id", "Abu Dharr", "Abu Umamah"]
  },
  "Which clan of the Ansar was Ubayy from?": {
    answer: "Banu an-Najjar",
    harder: ["Siyar 1/390: an-Najjari: which clan?", "Banu Hashim", "Banu Umayyah", "Banu Makhzum"],
    expert: ["Ubayy, like Abu Ayyub and Anas, was of which clan?", "Banu Abd al-Ashhal", "Banu Salimah", "Banu Zafar"],
    superHard: ["The clan of the Prophet's ﷺ maternal kin that Ubayy came from?", "Banu Taym", "Banu Adi", "Banu Zuhrah"],
    extreme: ["Ubayy ibn Ka'b's people in Madinah?", "Banu Sa'idah", "Banu Harithah", "Banu Amr ibn Awf"]
  },
  "Ubayy was the cousin of Abu Talhah al-Ansari.": {
    answer: "True",
    harder: "Siyar 1/402: Ubayy was the son of Abu Talhah's paternal aunt.",
    expert: "Adh-Dhahabi: Ubayy's mother was Abu Talhah's aunt.",
    superHard: "Ubayy and Abu Talhah al-Ansari were cousins.",
    extreme: "Abu Talhah's paternal aunt was Ubayy's mother."
  },
  "Which pledge was Ubayy present at?": {
    answer: "Al-Aqabah",
    harder: ["Siyar 1/390: shahida al-Aqabah: which pledge?", "Al-Hudaybiyah only", "The pledge of the women", "None"],
    expert: ["Before the hijrah, Ubayy pledged at which place?", "Arafah", "Ta'if", "Badr"],
    superHard: ["Which night pledge near Mina had Ubayy?", "Ar-Ridwan", "Hunayn", "Tabuk"],
    extreme: ["Ubayy's pledge to the Prophet ﷺ in Makkah was at?", "Quba", "Dar al-Arqam", "Uhud"]
  },
  "Which battle did Ubayy fight in?": {
    answer: "Badr",
    harder: ["Siyar 1/390: wa Badran: which battle had Ubayy?", "Yarmuk", "Al-Qadisiyyah", "Nahawand"],
    expert: ["Ubayy al-Badri: the title comes from which battle?", "Mu'tah", "Al-Yamamah", "Jalula"],
    superHard: ["The first great battle Ubayy was present at?", "Hunayn", "Tabuk", "Dhat as-Salasil"],
    extreme: ["Al-Aqabah, then which battle, for Ubayy?", "Ajnadayn", "Tustar", "Fihl"]
  },
  "Ubayy gathered the Quran while the Prophet ﷺ was alive.": {
    answer: "True",
    harder: "Siyar 1/390: jama'a al-Qur'an fi hayat an-nabi ﷺ: that was Ubayy.",
    expert: "Ubayy had the whole Quran by heart in his ﷺ lifetime.",
    superHard: "Ubayy recited the Quran he gathered to the Prophet ﷺ himself.",
    extreme: "Before the Prophet ﷺ passed away, Ubayy had gathered the Quran."
  },
  "How many gathered the Quran in his ﷺ time, says Anas?": {
    answer: "Four",
    harder: ["Siyar 1/391: arba'ah: how many, says Anas?", "Forty", "Two", "Ten"],
    expert: ["Anas counted the Ansar who gathered the Quran as?", "Three", "Seven", "Twelve"],
    superHard: ["Ubayy, Mu'adh, Zayd and Abu Zayd: how many?", "Five", "Six", "Eight"],
    extreme: ["In Anas's count, how many men had the whole Quran?", "One", "Twenty", "A hundred"]
  },
  "Who were the four who gathered the Quran, says Anas?": {
    answer: "Men of the Ansar",
    harder: ["Siyar 1/391: kulluhum min al-Ansar: who were they?", "Men of Quraysh", "Men of Thaqif", "Men of Yemen"],
    expert: ["Anas said all four were from which people?", "The Muhajirun", "The Bedouins", "Banu Hashim"],
    superHard: ["Ubayy and the three others in Anas's list were?", "Men of Makkah", "Men of Ta'if", "Men of Khaybar"],
    extreme: ["Which group did Anas's four all come from?", "Men of Sham", "Men of Iraq", "Men of Abyssinia"]
  },
  "Which of these was one of Anas's four?": {
    answer: "Mu'adh ibn Jabal",
    harder: ["Siyar 1/391: Ubayy, ____, Zayd ibn Thabit and Abu Zayd?", "Abu Sufyan", "Khalid ibn al-Walid", "Amr ibn al-As"],
    expert: ["Besides Ubayy, which man of the Ansar gathered the Quran?", "Abu Jahl", "Suhayl ibn Amr", "Ikrimah"],
    superHard: ["Anas's list: Ubayy, Zayd, Abu Zayd and?", "Hakim ibn Hizam", "Safwan", "Abu Lahab"],
    extreme: ["The Quran-gatherer sent later to Yemen, in Anas's four?", "Al-Walid", "Wahshi", "Utbah"]
  },
  "How much was in the purse Ubayy found?": {
    answer: "A hundred dinars",
    harder: ["Bukhari 2426: mi'at dinar: how much did Ubayy find?", "Ten dirhams", "A thousand dinars", "Five dates"],
    expert: ["The purse Ubayy brought to the Prophet ﷺ held?", "Fifty dirhams", "One dinar", "Two hundred dirhams"],
    superHard: ["Ubayy's lost-and-found purse: how many dinars?", "Ten", "Twenty", "Seventy"],
    extreme: ["How rich was the purse Ubayy announced?", "Two dinars", "Forty dinars", "A silver ring"]
  },
  "What did the Prophet ﷺ tell Ubayy to do first?": {
    answer: "Announce it for a year",
    harder: ["Bukhari 2426: arrifha hawlan: what first?", "Keep it at once", "Give it to the poor", "Throw it away"],
    expert: ["Ubayy found gold: his ﷺ first instruction?", "Hide it", "Give it to the mosque", "Send it to Makkah"],
    superHard: ["How long did Ubayy first announce the purse?", "A month", "A week", "A day"],
    extreme: ["What was Ubayy told to do with a found purse?", "Spend it now", "Bury it", "Split it with friends"]
  },
  "What was Ubayy told to note before using it?": {
    answer: "Its container, string and count",
    harder: ["Bukhari 2426: wiaa'aha wa wikaa'aha wa adadaha: what?", "The finder's name", "The day of the week", "Nothing at all"],
    expert: ["Before using the purse, what must Ubayy remember?", "Who saw him", "Where the sun was", "Its weight in silver only"],
    superHard: ["If its owner came, how would Ubayy know it?", "By a dream", "By an oath only", "By guessing"],
    extreme: ["What did he ﷺ tell Ubayy to keep note of?", "The road he took", "The hour of finding", "The color of the sky"]
  },
  "Whom did Umar send people to about the Quran?": {
    answer: "Ubayy ibn Ka'b",
    harder: ["Siyar 1/394: fal-ya'ti Ubayy: about what, and whom?", "Abu Hurairah", "Khalid", "Abu Sufyan"],
    expert: ["At al-Jabiyah, who was Umar's man for the Quran?", "Zayd ibn Thabit", "Mu'adh", "Umar himself"],
    superHard: ["Umar: whoever wants to ask about the Quran, go to?", "Ibn Umar", "Anas", "Bilal"],
    extreme: ["Which man did Umar name for Quran questions?", "Abu Musa", "Salman", "Ammar"]
  },
  "Where did Umar give this khutbah?": {
    answer: "Al-Jabiyah",
    harder: ["Siyar 1/394: khataba bil-Jabiyah: where?", "Makkah", "Kufa", "Badr"],
    expert: ["Umar named Ubayy, Zayd and Mu'adh in a khutbah at?", "Madinah's mosque", "Arafah", "Mina"],
    superHard: ["The place in Sham where Umar praised Ubayy for the Quran?", "Damascus", "Hims", "Jerusalem"],
    extreme: ["Umar's famous khutbah naming the teachers was at?", "Basra", "Ta'if", "Quba"]
  },
  "Whom did Umar name for questions of fiqh?": {
    answer: "Mu'adh",
    harder: ["Siyar 1/394: fiqh: whom did Umar name?", "Ubayy", "Zayd", "Bilal"],
    expert: ["At al-Jabiyah, who was Umar's man for fiqh?", "Abu Hurairah", "Khalid", "Ibn Abbas"],
    superHard: ["Ubayy for the Quran, Zayd for inheritance, and fiqh for?", "Umar himself", "Abu Musa", "Salman"],
    extreme: ["Umar: whoever wants fiqh, let him go to?", "Abu Dharr", "Ammar", "Sa'd"]
  },
  "Umar respected Ubayy and asked him to judge.": {
    answer: "True",
    harder: "Siyar 1/400: yujillu Ubayyan wa yatahakamu ilayh: Umar with Ubayy.",
    expert: "Umar honored Ubayy and was well-mannered with him.",
    superHard: "Umar would take his disputes to Ubayy for judgment.",
    extreme: "Adh-Dhahabi: Umar held Ubayy in high regard."
  },
  "What did Ubayy tell a man to take as his leader?": {
    answer: "The Book of Allah",
    harder: ["Siyar 1/392: ittakhidh kitaballah imaman: what?", "The ruler of his town", "His tribe's chief", "His wealth"],
    expert: ["Asked for advice, Ubayy said follow what?", "His father's way", "The market", "The poets"],
    superHard: ["Ubayy's advice: make what your imam?", "Your teacher only", "Your dreams", "Your house"],
    extreme: ["Ubayy told a seeker to be led by what?", "The majority", "The rich", "His own wishes"]
  },
  "What else did Ubayy say to accept the Book as?": {
    answer: "Judge and ruler",
    harder: ["Siyar 1/392: qadiyan wa hakaman: accept it as what?", "A charm", "A decoration", "A story only"],
    expert: ["Besides leader, the Book is your ____, said Ubayy?", "Poem", "Song", "Ornament"],
    superHard: ["Ubayy: be pleased with the Book of Allah as?", "A gift only", "A tale of old", "A book for the dead"],
    extreme: ["How must one take the Quran, in Ubayy's advice?", "As a souvenir", "As a shelf book", "As a cure only"]
  },
  "What had the man asked Ubayy for?": {
    answer: "Advice",
    harder: ["Siyar 1/392: awsini: what did the man ask?", "Money", "A horse", "A wife"],
    expert: ["A man came to Ubayy and said: awsini. What did he want?", "Food", "A job", "A house"],
    superHard: ["Ubayy's words on the Book came as an answer to?", "A legal case", "A debt", "A quarrel"],
    extreme: ["What was Ubayy asked when he spoke of Allah's Book?", "A riddle", "A price", "Directions"]
  },
  "What did Ubayy say when a cloud rose?": {
    answer: "O Allah, turn its harm away from us",
    harder: ["Siyar 1/398: allahumma isrif anna adhaha: who said it?", "Let us run", "Let us go back", "Nothing"],
    expert: ["Ubayy's dua when a storm came on the road?", "O Allah, send more rain", "O Allah, bring night", "O Allah, stop the wind"],
    superHard: ["What did Ubayy ask when the cloud rose?", "For shade", "For water", "For a guide"],
    extreme: ["Which dua kept Ubayy and Ibn Abbas dry?", "A dua for food", "A dua for speed", "A dua for wealth"]
  },
  "Who was with Ubayy at the back of the group?": {
    answer: "Ibn Abbas",
    harder: ["Siyar 1/398: mu'akhkhar an-nas ma'a Ubayy: who?", "Umar", "Khalid", "Abu Bakr"],
    expert: ["Who saw Ubayy's dua for the cloud answered?", "Anas", "Jabir", "Abu Hurairah"],
    superHard: ["The young Companion beside Ubayy on Umar's journey?", "Usamah", "Ibn Umar", "Al-Husayn"],
    extreme: ["Who told Umar what Abu al-Mundhir had said?", "Zayd ibn Thabit", "Bilal", "Sa'd"]
  },
  "What had happened to the others when they caught up?": {
    answer: "Their saddles were wet",
    harder: ["Siyar 1/398: ibtallat rihaluhum: what happened?", "They were dry too", "They had gone home", "They had found water"],
    expert: ["Umar's group after the cloud passed?", "They lost their camels", "They were burned by sun", "They slept"],
    superHard: ["Ubayy's group stayed dry; Umar's group was?", "Lost", "Ahead by a day", "Hungry"],
    extreme: ["What did Umar ask, seeing Ubayy dry?", "Who gave you food?", "Why are you late?", "Where is Ibn Abbas?"]
  },
  "Most of Ibn Abbas's knowledge came from Umar, Ali and Ubayy.": {
    answer: "True",
    harder: "Siyar 1/398: Ma'mar: most of Ibn Abbas's knowledge was from three, Ubayy one.",
    expert: "Ibn Abbas learned most from Umar, Ali and Ubayy, says Ma'mar.",
    superHard: "Ubayy was one of three main teachers of Ibn Abbas.",
    extreme: "Ma'mar names Ubayy among the three sources of Ibn Abbas's knowledge."
  },
  "What did the people of Madinah call Ubayy when he died?": {
    answer: "The master of the Muslims",
    harder: ["Siyar 1/398: sayyid al-muslimin: whose death?", "The last Ansari", "The old reciter", "The judge of Sham"],
    expert: ["Utay ibn Damrah heard Madinah say who had died?", "The caliph", "The governor", "The muezzin"],
    superHard: ["The title Madinah gave Ubayy on his death day?", "The king", "The poet of the Ansar", "The rich man"],
    extreme: ["Why were Madinah's streets surging that day?", "A market day", "An army returned", "A wedding"]
  },
  "In whose time does adh-Dhahabi think Ubayy died?": {
    answer: "Umar's",
    harder: ["Siyar 1/400: fi zaman Umar: whose time?", "The Prophet's ﷺ", "Mu'awiyah's", "Ali's"],
    expert: ["Ubayy died under which caliph, says adh-Dhahabi?", "Abu Bakr's", "Uthman's", "Al-Hasan's"],
    superHard: ["Adh-Dhahabi: what seems clear about Ubayy's death?", "He died after Siffin", "He died at Badr", "He died in Kufa"],
    extreme: ["Ubayy's death came during whose caliphate?", "Yazid's", "Marwan's", "Abd al-Malik's"]
  },
  "Which year of death does adh-Dhahabi lean to?": {
    answer: "22 AH",
    harder: ["Siyar 1/400: ithnatayn wa ishrin: which year?", "2 AH", "60 AH", "100 AH"],
    expert: ["Adh-Dhahabi's heart leans to Ubayy dying in?", "35 AH", "40 AH", "11 AH"],
    superHard: ["The year of Ubayy's death most likely, says adh-Dhahabi?", "8 AH", "50 AH", "70 AH"],
    extreme: ["Ubayy died in Madinah in about what year?", "13 AH", "45 AH", "90 AH"]
  },
  "How many of Ubayy's hadith are in the Musnad of Baqi?": {
    answer: "164",
    harder: ["Siyar 1/402: mi'ah wa arba'ah wa sittun: how many?", "16", "1,064", "64"],
    expert: ["Baqi ibn Makhlad's Musnad holds how many of Ubayy's?", "146", "61", "200"],
    superHard: ["Ubayy's total hadith in Musnad Baqi?", "114", "264", "46"],
    extreme: ["How many hadith does Ubayy have with Baqi?", "104", "184", "14"]
  },
  "How many of Ubayy's hadith are in Muslim alone?": {
    answer: "Seven",
    harder: ["Siyar 1/402: wa Muslim bi-sab'ah: how many?", "Seventy", "One", "Thirty"],
    expert: ["Ubayy's hadith found in Muslim but not al-Bukhari?", "Three", "Ten", "Fifteen"],
    superHard: ["Infarada Muslim: how many of Ubayy's?", "Two", "Eleven", "Twenty"],
    extreme: ["Muslim alone has how many of Ubayy's hadith?", "Five", "Nine", "Twelve"]
  },
  "Which Companion narrated the story of Musa and al-Khidr from Ubayy?": {
    answer: "Ibn Abbas",
    harder: ["Siyar 1/402: rawa anhu qissat Musa wal-Khidr: who?", "Abu Jahl", "Ka'b al-Ahbar", "Wahb ibn Munabbih"],
    expert: ["Who told the Musa and al-Khidr story, hearing it from Ubayy?", "Abu Hurairah", "Anas", "Jabir"],
    superHard: ["Ubayy's famous hadith of Musa went on through which Companion?", "Ibn Umar", "Aishah", "Abu Sa'id"],
    extreme: ["The young cousin of the Prophet ﷺ who learned Musa's story from Ubayy?", "Ali", "Ja'far", "Al-Fadl"]
  },
  // Zayd ibn Thabit. His life in order: Siyar A'lam an-Nubala 2/426-441 and the hadith.
  // Zayd ibn Thabit. His life in order: Siyar A'lam an-Nubala 2/426-441 and the hadith.
  "Whom does adh-Dhahabi call the mufti of Madinah and shaykh of the reciters?": {
    answer: "Zayd ibn Thabit",
    harder: ["Siyar 2/426: shaykh al-muqri'in wal-fardiyyin: who?", "Zayd ibn Harithah", "Sa'id ibn Zayd", "Zayd ibn al-Khattab"],
    expert: ["The great imam of Banu an-Najjar, mufti of Madinah?", "Zayd ibn Arqam", "Zayd ibn Sahl", "Zayd ibn Khalid"],
    superHard: ["Which Zayd was shaykh of the scholars of inheritance?", "Zayd ibn Amr", "Zayd al-Khayr", "Zayd ibn Sa'nah"],
    extreme: ["Ibn ad-Dahhak's grandson, imam of reciters in Madinah?", "Ibn Umm Maktum", "Ubayy ibn Ka'b", "Mu'adh ibn Jabal"]
  },
  "Which clan of the Ansar was Zayd ibn Thabit from?": {
    answer: "Banu an-Najjar",
    harder: ["Siyar 2/426: ibn Malik ibn an-Najjar: Zayd's clan?", "Banu Abd al-Ashhal", "Banu Salimah", "Banu Zafar"],
    expert: ["Zayd ibn Thabit, like Ubayy and Anas, was of which clan?", "Banu Sa'idah", "Banu Harithah", "Banu Amr ibn Awf"],
    superHard: ["The Khazraji clan of the boy who read seventeen surahs?", "Banu Hashim", "Banu Zuhrah", "Banu Taym"],
    extreme: ["Al-Khazraji an-Najjari: which clan was Zayd ibn Thabit's?", "Banu Dinar", "Banu Bayadah", "Banu Wa'il"]
  },
  "What was Zayd ibn Thabit's kunya?": {
    answer: "Abu Sa'id",
    harder: ["Siyar 2/427: Abu ____, wa Abu Kharijah: Zayd's kunya?", "Abu Hafs", "Abu Turab", "Abu Ubaydah"],
    expert: ["Bukhari, Muslim and an-Nasa'i: Zayd ibn Thabit is called?", "Abu Ayyub", "Abu Talhah", "Abu Qatadah"],
    superHard: ["Zayd ibn Thabit's kunya, besides Abu Kharijah?", "Abu Umamah", "Abu Usayd", "Abu Dujanah"],
    extreme: ["Named after his son Sa'id, Zayd ibn Thabit was?", "Abu Dharr", "Abu Musa", "Abu Mas'ud"]
  },
  "Adh-Dhahabi calls Zayd ibn Thabit the scribe of the revelation.": {
    answer: "True",
    harder: "Siyar 2/427: katib al-wahy: Zayd ibn Thabit.",
    expert: "Zayd ibn Thabit is known as the writer of the revelation.",
    superHard: "Adh-Dhahabi's titles for Zayd ibn Thabit include scribe of the revelation.",
    extreme: "Abu Kharijah al-Ansari was the scribe of the revelation."
  },
  "When did Zayd ibn Thabit's father die?": {
    answer: "Before the hijrah, at Bu'ath",
    harder: ["Siyar 2/427: qubayl al-hijrah yawm Bu'ath: whose father?", "At Badr", "At Uhud", "At al-Khandaq"],
    expert: ["Zayd ibn Thabit lost his father in which event?", "At Mu'tah", "At Hunayn", "At Khaybar"],
    superHard: ["Thabit ibn ad-Dahhak died at which battle of the Aws and Khazraj?", "At al-Yamamah", "At Tabuk", "At Yarmuk"],
    extreme: ["Why was Zayd ibn Thabit an orphan by the hijrah?", "His father died at Ta'if", "His father died at Makkah", "His father died at sea"]
  },
  "How did Zayd ibn Thabit grow up?": {
    answer: "As an orphan",
    harder: ["Siyar 2/427: rubbiya Zayd yatiman: how?", "In a rich trader's house", "In Makkah with Quraysh", "In Abyssinia"],
    expert: ["After Bu'ath, Zayd ibn Thabit was raised how?", "As a prince", "As a slave", "In the desert of Najd"],
    superHard: ["Zayd ibn Thabit's childhood after his father died?", "In his uncle's palace", "In Sham", "With the Romans"],
    extreme: ["How does adh-Dhahabi describe Zayd's upbringing?", "As a shepherd", "As a soldier", "As a sailor"]
  },
  "How old was Zayd ibn Thabit when he became Muslim?": {
    answer: "Eleven",
    harder: ["Siyar 2/428: ibn ihda ashrata sanah: how old?", "Twenty", "Thirty", "Five"],
    expert: ["Zayd's age when the Prophet ﷺ came to Madinah?", "Fifteen", "Eighteen", "Seven"],
    superHard: ["Kharijah's father was how old on the Prophet's ﷺ arrival?", "Nine", "Thirteen", "Sixteen"],
    extreme: ["How old was the boy who read seventeen surahs?", "Twelve", "Fourteen", "Eight"]
  },
  "Adh-Dhahabi counts Zayd ibn Thabit among the very bright.": {
    answer: "True",
    harder: "Siyar 2/427: kana ahad al-adhkiya': Zayd ibn Thabit.",
    expert: "Zayd ibn Thabit was one of the most intelligent people.",
    superHard: "Zayd was quick to learn, says adh-Dhahabi.",
    extreme: "Adh-Dhahabi says Zayd ibn Thabit was very clever."
  },
  "How many surahs had young Zayd ibn Thabit read?": {
    answer: "Seventeen",
    harder: ["Siyar 2/428: sab'a ashrata surah: how many?", "Three", "Thirty", "All of them"],
    expert: ["The boy of Banu an-Najjar had read how many surahs?", "Seven", "Ten", "Forty"],
    superHard: ["How many surahs did Zayd recite to the Prophet ﷺ at first?", "Twenty", "Five", "Twelve"],
    extreme: ["Zayd ibn Thabit, aged eleven, had how many surahs?", "Fifteen", "Nineteen", "Twenty-seven"]
  },
  "How did the Prophet ﷺ feel when young Zayd recited?": {
    answer: "He liked it",
    harder: ["Siyar 2/428: fa-a'jabahu dhalik: his ﷺ reaction?", "He was silent", "He told him to stop", "He was sad"],
    expert: ["The boy of Banu an-Najjar recited; what did he ﷺ feel?", "He was angry", "He was worried", "He was unsure"],
    superHard: ["His ﷺ response to Zayd's seventeen surahs?", "He sent him home", "He laughed at him", "He corrected him"],
    extreme: ["When Zayd recited to him ﷺ, the result was?", "He asked for more", "He turned away", "He told him to wait"]
  },
  "What did the Prophet ﷺ tell young Zayd to learn for him?": {
    answer: "The writing of the Jews",
    harder: ["Siyar 2/428: ta'allam li kitab Yahud: what?", "The Persian tongue", "Poetry", "Archery"],
    expert: ["Zayd was asked to learn which script for him ﷺ?", "The Greek script", "The Coptic script", "The Indian script"],
    superHard: ["Which writing did he ﷺ want Zayd to master for letters?", "The writing of Quraysh", "The writing of Yemen", "The writing of Rome"],
    extreme: ["Tirmidhi 2715: Zayd learned what for him ﷺ?", "Swimming", "Horse riding", "Building"]
  },
  "Why did he ﷺ want Zayd to learn their writing?": {
    answer: "He did not trust them with his letters",
    harder: ["Siyar 2/428: ma amanuhum ala kitabi: why?", "To trade with them", "To read their poetry", "To teach their children"],
    expert: ["Why did he ﷺ not want others writing to the Jews for him?", "They were too slow", "They were too far", "They were too old"],
    superHard: ["Tirmidhi 2715: the reason for Zayd's lessons?", "To read their old tales", "To learn their songs", "To copy their laws"],
    extreme: ["What did he ﷺ say about the Jews and his letters?", "They write too much", "They lose letters", "They write badly"]
  },
  "How long did Zayd ibn Thabit take to learn the writing of the Jews?": {
    answer: "Half a month",
    harder: ["Tirmidhi 2715: nisf shahr: how long?", "Two years", "A whole year", "Three months"],
    expert: ["Zayd mastered the Jews' writing in how long?", "Forty days", "A week", "Six months"],
    superHard: ["How soon could Zayd write to the Jews for him ﷺ?", "After a year", "After Badr", "After Khaybar"],
    extreme: ["Siyar 2/429: ma mada li nisf shahr hatta hadhaqtuh: how long?", "A full month", "Seventeen days", "Two months"]
  },
  "What did Zayd do when the Jews wrote to the Prophet ﷺ?": {
    answer: "He read their letters to him",
    harder: ["Tirmidhi 2715: when they wrote to him ﷺ, Zayd did what?", "He burned them", "He sent them back", "He kept them hidden"],
    expert: ["Letters from the Jews to him ﷺ were handled how?", "Read by a Jew", "Left unopened", "Read by Umar"],
    superHard: ["Zayd's job when Jewish letters came to him ﷺ?", "To answer them alone", "To copy them for the market", "To carry them to Makkah"],
    extreme: ["Zayd's task with letters the Jews sent him ﷺ?", "He hid them from him", "He gave them to Bilal", "He threw them away"]
  },
  "In how many days did Zayd learn Syriac?": {
    answer: "Seventeen",
    harder: ["Siyar 2/429: sab'ata ashara yawman: how many?", "Seven", "Forty", "Seventy"],
    expert: ["Zayd learned as-Suryaniyyah in how many days?", "Ten", "Thirty", "Three"],
    superHard: ["Atuhsin as-Suryaniyyah? Zayd learned it in?", "Twenty", "Fifteen", "Sixty"],
    extreme: ["The days Zayd took for Syriac match which number?", "Twelve", "Nineteen", "Twenty-seven"]
  },
  "Zayd wrote the Prophet's ﷺ letters to the Jews.": {
    answer: "True",
    harder: "Tirmidhi 2715: Zayd would write for him ﷺ to the Jews.",
    expert: "After half a month, Zayd wrote his ﷺ letters to the Jews.",
    superHard: "Zayd ibn Thabit wrote and read the Prophet's ﷺ letters with the Jews.",
    extreme: "The scribe of the Prophet's ﷺ letters to the Jews was Zayd."
  },
  "What did the Prophet ﷺ do when revelation came down?": {
    answer: "He sent for Zayd to write it",
    harder: ["Siyar 2/429: ba'atha ilayya fa-katabtuh: who?", "He sent for Bilal to call out", "He waited a week", "He told no one"],
    expert: ["When the wahy came, whom did he ﷺ send for?", "He sent for Abu Hurayrah", "He sent for Hassan", "He sent for Anas"],
    superHard: ["Zayd: when revelation came down to him ﷺ, he would?", "Recite it only at night", "Keep it to himself", "Wait for Jibril again"],
    extreme: ["What happened each time revelation came, per Zayd?", "He ﷺ went to the market", "He ﷺ called the army", "He ﷺ left Madinah"]
  },
  "Zayd ibn Thabit's job when revelation came?": {
    answer: "To write it down",
    harder: ["Siyar 2/429: fa-katabtuh: Zayd's task?", "To carry water", "To guard the door", "To call the adhan"],
    expert: ["What did Zayd do with the wahy when called?", "Sing it", "Count it", "Carry it to Makkah"],
    superHard: ["Sent for when revelation came, Zayd did what?", "Lit the lamps", "Fetched the camels", "Swept the mosque"],
    extreme: ["Katib al-wahy: Zayd's work with the revelation?", "Teaching archery", "Selling scrolls", "Guarding the gate"]
  },
  "Zayd ibn Thabit wrote down the revelation for the Prophet ﷺ.": {
    answer: "True",
    harder: "Siyar 2/429: when revelation came he ﷺ sent for Zayd, who wrote it.",
    expert: "Zayd was called to write each time revelation came.",
    superHard: "The Prophet ﷺ used Zayd ibn Thabit as a scribe of the Quran.",
    extreme: "Zayd ibn Thabit wrote the wahy when the Prophet ﷺ called him."
  },
  "What did Zayd ibn Thabit say about the imam after the Prophet ﷺ?": {
    answer: "He is from the Muhajirin",
    harder: ["Siyar 2/433: al-imam min al-Muhajirin: whose words?", "He is from the Ansar", "There should be two", "Wait a year"],
    expert: ["Ansar speakers said: a man from us, a man from you. Zayd said?", "Choose by lot", "Ask the Bedouins", "Let Quraysh fight"],
    superHard: ["Zayd: the Messenger ﷺ was of the Muhajirin, so the imam is?", "From Banu an-Najjar", "From Yemen", "From Ta'if"],
    extreme: ["Zayd's answer to the two-leaders idea after the Prophet ﷺ?", "Two leaders are better", "No leader is needed", "Wait for Ali"]
  },
  "What did Zayd ibn Thabit call the Ansar in his speech?": {
    answer: "His helpers",
    harder: ["Siyar 2/433: nahnu ansaruh: what are the Ansar?", "His judges", "His rivals", "His guests"],
    expert: ["Zayd: we were the Messenger's ﷺ helpers, and we are the imam's?", "Masters", "Partners", "Teachers"],
    superHard: ["How did Zayd describe the Ansar's place with the imam?", "His rulers", "His enemies", "His servants only"],
    extreme: ["Zayd's word for the Ansar beside the Muhajir imam?", "His critics", "His judges", "His heirs"]
  },
  "What did Abu Bakr say to the Ansar after Zayd spoke?": {
    answer: "May Allah reward you with good",
    harder: ["Siyar 2/433: jazakumullah khayran: who to whom?", "Leave us alone", "You are too young", "Go home now"],
    expert: ["Abu Bakr's words after Zayd's speech?", "Be silent, Zayd", "We will fight you", "Choose your own man"],
    superHard: ["Abu Bakr's first words to the Ansar after Zayd spoke?", "We thank Quraysh", "Go to your homes", "Choose again"],
    extreme: ["Abu Bakr's dua for the Ansar, before keep your speaker firm?", "May Allah forgive you", "May Allah guide you", "May Allah make you rich"]
  },
  "Adh-Dhahabi says the chain of Zayd's words is sahih.": {
    answer: "True",
    harder: "Siyar 2/433: hadha isnad sahih: Zayd's words on the imam.",
    expert: "Adh-Dhahabi grades Zayd's speech after the Prophet's ﷺ death as sahih.",
    superHard: "The report of Zayd's speech to the Ansar has a sahih chain.",
    extreme: "Abu Sa'id's report of Zayd's words has a sahih chain, says adh-Dhahabi."
  },
  "Whom did Umar leave in charge of Madinah when he went on Hajj?": {
    answer: "Zayd ibn Thabit",
    harder: ["Siyar 2/427: yastakhlifuhu idha hajja: whom?", "Abu Hurayrah", "Ibn Mas'ud", "Salman"],
    expert: ["Umar's deputy over Madinah during his Hajj?", "Ubayy ibn Ka'b", "Abu Musa", "Ammar ibn Yasir"],
    superHard: ["Umar on Hajj; who stayed in charge of Madinah?", "Mu'adh ibn Jabal", "Hudhayfah", "Abu Ubaydah"],
    extreme: ["Who did Umar trust with Madinah when he travelled?", "Sa'd ibn Abi Waqqas", "Al-Mughirah", "Amr ibn al-As"]
  },
  "How often did Umar leave Zayd in charge when travelling?": {
    answer: "On every journey",
    harder: ["Siyar 2/434: fi kulli safar: how often?", "Only once", "Never", "Only at Hajj"],
    expert: ["Al-Qasim: Umar made Zayd his deputy how often?", "Only in war", "Twice", "Only in Ramadan"],
    superHard: ["When did Umar leave Zayd in his place?", "Only for Umrah", "Only in winter", "Only when ill"],
    extreme: ["How often was Zayd Umar's stand-in when Umar left?", "Once a year", "Only in Ramadan", "Only when ill"]
  },
  "Which spoils did Zayd ibn Thabit divide?": {
    answer: "The spoils of Yarmuk",
    harder: ["Siyar 2/427: qismat al-ghana'im yawm al-Yarmuk: who?", "The spoils of Badr", "The spoils of Khaybar", "The spoils of Hunayn"],
    expert: ["Zayd ibn Thabit was put over the spoils of which battle?", "The spoils of al-Qadisiyyah", "The spoils of Nahawand", "The spoils of Jalula"],
    superHard: ["Which battle in Sham did Zayd divide the spoils for?", "The spoils of Mu'tah", "The spoils of Tabuk", "The spoils of Ajnadayn"],
    extreme: ["The battle whose spoils Zayd ibn Thabit shared out?", "The spoils of al-Yamamah", "The spoils of Uhud", "The spoils of Banu Qurayzah"]
  },
  "What did Umar and Ubayy disagree about?": {
    answer: "A date harvest",
    harder: ["Siyar 2/435: jidad nakhl: what?", "A horse", "A house", "A camel"],
    expert: ["Umar and Ubayy took which case to Zayd?", "A well", "A sword", "A field of wheat"],
    superHard: ["Ubayy wept over a dispute with Umar about?", "A slave", "A loan of gold", "A garden wall"],
    extreme: ["The palm-tree dispute between Ubayy and Umar was over?", "A sale of sheep", "A road", "A shop"]
  },
  "Whom did Ubayy choose to judge between him and Umar?": {
    answer: "Zayd ibn Thabit",
    harder: ["Siyar 2/435: qala Ubayy: Zayd: who judged?", "Ali", "Abu Bakr", "Ibn Abbas"],
    expert: ["Umar: put a man between us. Ubayy named?", "Ibn Mas'ud", "Abu Musa", "Mu'adh"],
    superHard: ["The judge Umar and Ubayy went to together?", "Abu Hurayrah", "Sa'd ibn Abi Waqqas", "Ammar"],
    extreme: ["Which scribe of the revelation judged Umar's case?", "Ubayy himself", "Mu'awiyah", "Hanzalah"]
  },
  "What did Zayd suggest when Ubayy had no proof?": {
    answer: "Excuse Umar from the oath",
    harder: ["Siyar 2/435: fa-a'fi amir al-mu'minin min al-yamin: what?", "Give Umar the dates", "Split it in half", "Ask Abu Bakr"],
    expert: ["Ubayy had no witness. Zayd's suggestion?", "Make Ubayy swear", "Drop the case", "Wait a year"],
    superHard: ["Zayd's offer to Umar, out of respect, in the date case?", "Spare him the judging", "Spare him the journey", "Spare him the payment"],
    extreme: ["Out of respect, Zayd proposed what for Umar?", "A seat of honor only", "A second judge", "A gift of dates"]
  },
  "Umar asked Zayd to spare him the oath.": {
    answer: "False",
    harder: "Siyar 2/435: Umar told Zayd to excuse the Commander of the Believers from the oath.",
    expert: "Umar accepted Zayd's offer to free him from the oath.",
    superHard: "Umar was pleased to skip the oath as Commander of the Believers.",
    extreme: "Umar said a ruler need not take an oath before a judge."
  },
  "What did Umar appoint Zayd ibn Thabit as?": {
    answer: "A judge, with a salary",
    harder: ["Siyar 2/435: ala al-qada' wa farada lahu rizqan: what?", "A general", "A market keeper", "A governor of Yemen"],
    expert: ["Nafi': Umar made Zayd what?", "A tax collector", "A caller to prayer", "A guard"],
    superHard: ["Umar gave Zayd a salary for which work?", "For leading armies", "For copying books", "For guarding the treasury"],
    extreme: ["Zayd's office under Umar, says Nafi'?", "Governor of Sham", "Leader of Hajj", "Head of the market"]
  },
  "Where did Umar keep Zayd ibn Thabit to give fatwa?": {
    answer: "In Madinah",
    harder: ["Siyar 2/434: habasa Zayd bil-Madinah: where?", "In Kufa", "In Sham", "In Basra"],
    expert: ["Umar spread the scholars out but kept Zayd where?", "In Makkah", "In Egypt", "In Yemen"],
    superHard: ["Ibn Umar: Zayd gave fatwa to the people of?", "Ta'if", "Bahrain", "Khaybar"],
    extreme: ["Which city kept Zayd while others went to the lands?", "Jerusalem", "Damascus", "Hims"]
  },
  "What did Ibn Umar call Zayd on the day he died?": {
    answer: "The scholar of the people in Umar's time",
    harder: ["Siyar 2/434: alim an-nas fi khilafat Umar: who said it?", "The poet of the Ansar", "The richest man", "The best rider"],
    expert: ["Salim's father's words when Zayd ibn Thabit died?", "The last of the Badris", "The bravest Ansari", "The oldest Companion"],
    superHard: ["Ibn Umar described Zayd as what under Umar?", "Umar's treasurer", "Umar's doorkeeper", "Umar's general"],
    extreme: ["How did Ibn Umar praise Zayd at his death?", "The best archer", "The best swimmer", "The best trader"]
  },
  "In what did Umar and Uthman put no one before Zayd?": {
    answer: "Inheritance, fatwa, reading and judging",
    harder: ["Siyar 2/434: al-fara'id wal-fatwa wal-qira'ah wal-qada': whose?", "War and horses", "Trade and markets", "Poetry and speeches"],
    expert: ["Sulayman ibn Yasar: Umar and Uthman preferred Zayd in?", "Leading armies", "Collecting zakah", "Building mosques"],
    superHard: ["Zayd came first with Umar and Uthman in which fields?", "Medicine and stars", "Riding and archery", "Farming and trade"],
    extreme: ["Four things Zayd led in, per Sulayman ibn Yasar?", "Hunting, riding, poetry, trade", "Adhan, khutbah, war, Hajj", "Wealth, lineage, horses, land"]
  },
  "Ash-Sha'bi counted Zayd among the four judges.": {
    answer: "True",
    harder: "Siyar 2/434: al-qudah arba'ah: Umar, Ali, Zayd and Ibn Mas'ud.",
    expert: "Zayd ibn Thabit is one of the four judges named by ash-Sha'bi.",
    superHard: "Ash-Sha'bi listed Umar, Ali, Zayd and Ibn Mas'ud as the judges.",
    extreme: "Zayd was a judge alongside Umar, Ali and Ibn Mas'ud, says ash-Sha'bi."
  },
  "In which word did Ali's and Zayd's readings differ?": {
    answer: "At-Tabut",
    harder: ["Siyar 2/441: fa-ma ikhtalafa illa fit-tabut: which word?", "Ar-Rahman", "Al-Kawthar", "As-Samad"],
    expert: ["As-Sulami: Ali and Zayd read alike except one word?", "Al-Fil", "Al-Falaq", "Al-Asr"],
    superHard: ["The single word Zayd and Ali read differently?", "Al-Kursi", "As-Sirat", "Al-Mizan"],
    extreme: ["Zayd's ha against Ali's ta: which word?", "Al-Jannah", "As-Salah", "Az-Zakah"]
  },
  "With which letter did Zayd ibn Thabit end at-Tabut?": {
    answer: "Ha",
    harder: ["Siyar 2/441: Zayd yaqra'u bil-ha': which letter?", "Mim", "Nun", "Lam"],
    expert: ["Ali read at-Tabut with ta; Zayd with?", "Ba", "Sin", "Dal"],
    superHard: ["Zayd's ending for at-Tabut, unlike Ali?", "Ya", "Kaf", "Ra"],
    extreme: ["Which letter marks Zayd's reading of at-Tabut?", "Alif", "Fa", "Qaf"]
  },
  "Who took Ali's reading to compare with Zayd's?": {
    answer: "Abu Abd ar-Rahman as-Sulami",
    harder: ["Siyar 2/441: kuntu ajma'u huruf Ali: who said it?", "Abu Hurayrah", "Anas ibn Malik", "Sa'id ibn al-Musayyib"],
    expert: ["The reciter of Kufa who never went against Ali's reading?", "Alqamah", "Masruq", "Al-Aswad"],
    superHard: ["Who met Zayd at the seasons with Ali's letters?", "Ibn Sirin", "Kharijah", "Ata ibn Yasar"],
    extreme: ["Ali's student who brought his reading to Zayd?", "Abu Wa'il", "Zirr ibn Hubaysh", "Ash-Sha'bi"]
  },
  "Abu Bakr relied on Zayd ibn Thabit to write the Quran in pages.": {
    answer: "True",
    harder: "Siyar 2/441: as-Siddiq relied on Zayd to write the Quran in suhuf.",
    expert: "Adh-Dhahabi counts Abu Bakr's trust in Zayd for the Quran among his honors.",
    superHard: "Zayd wrote the Quran in pages for Abu Bakr.",
    extreme: "Abu Bakr's pages of the Quran were written by Zayd ibn Thabit."
  },
  "In which two things did Zayd ibn Thabit surpass the people?": {
    answer: "Inheritance and the Quran",
    harder: ["Siyar 2/432: al-fara'id wal-Qur'an: whose two?", "Poetry and trade", "Riding and archery", "Medicine and stars"],
    expert: ["Ash-Sha'bi: Zayd beat everyone in which two?", "Speeches and war", "Building and farming", "Lineage and poetry"],
    superHard: ["Zayd's two fields above all, per ash-Sha'bi?", "Hadith and history", "Arabic and Persian", "Judging and war"],
    extreme: ["What two did Zayd lead the people in?", "Fasting and Hajj", "Trade and travel", "Swimming and riding"]
  },
  "Who was best in inheritance, the Prophet ﷺ said, per Anas in Siyar?": {
    answer: "Zayd ibn Thabit",
    harder: ["Siyar 2/431: afradu ummati: who?", "Ubayy ibn Ka'b", "Mu'adh ibn Jabal", "Abu Ubaydah"],
    expert: ["Afradu ummati, said he ﷺ, about whom?", "Ali", "Ibn Mas'ud", "Abu Bakr"],
    superHard: ["Best in the shares of inheritance, in his ﷺ words?", "Ibn Abbas", "Umar", "Abu Hurayrah"],
    extreme: ["Whose knowledge of fara'id did he ﷺ praise most?", "Abu Musa", "Uthman", "Anas"]
  },
  "What does az-Zuhri say saved the rules of inheritance?": {
    answer: "Zayd ibn Thabit wrote them down",
    harder: ["Siyar 2/436: lawla anna Zayd kataba al-fara'id: what?", "A poem about them", "A judge in Egypt", "Nothing saved them"],
    expert: ["Az-Zuhri: why did inheritance not vanish?", "Umar's khutbah", "A book from Sham", "The caliph's order"],
    superHard: ["The fara'id stayed with the people because?", "Umar memorized them", "Ali taught them in Kufa", "They were in poems"],
    extreme: ["Az-Zuhri credits which act of Zayd for inheritance?", "His teaching in Kufa", "His travels", "His sermon at Badr"]
  },
  "Malik: who was the imam of the people after Umar?": {
    answer: "Zayd ibn Thabit",
    harder: ["Siyar 2/436: imam an-nas indana ba'da Umar: who?", "Abu Hurayrah", "Anas ibn Malik", "Sa'd ibn Abi Waqqas"],
    expert: ["Malik: the imam between Umar and Ibn Umar?", "Ali", "Ubayy", "Anas"],
    superHard: ["Madinah's imam after Umar, in Malik's words?", "Ibn Abbas", "Jabir", "Abu Sa'id"],
    extreme: ["Malik named whom as imam before Ibn Umar?", "Sa'id ibn al-Musayyib", "Nafi'", "Abu Sa'id"]
  },
  "Al-Ijli says the people follow Zayd's reading.": {
    answer: "True",
    harder: "Siyar 2/436: an-nas ala qira'at Zayd wa ala fard Zayd.",
    expert: "Al-Ijli: people read as Zayd read and divide as Zayd divided.",
    superHard: "Zayd's reading and inheritance rulings are what people follow.",
    extreme: "Al-Ijli says Zayd's reading is the one people follow."
  },
  "What did Ibn Abbas hold for Zayd ibn Thabit?": {
    answer: "His stirrup",
    harder: ["Siyar 2/437: fa-akhadha lahu bi-rikabih: what?", "His sword", "His sandals", "His water jar"],
    expert: ["Ibn Abbas honored Zayd by holding his?", "Cloak", "Staff", "Book"],
    superHard: ["What part of Zayd's riding gear did Ibn Abbas hold?", "The saddle", "The reins only", "The whip"],
    extreme: ["The cousin of the Prophet ﷺ took hold of Zayd's?", "Hand", "Turban", "Shoe"]
  },
  "What did Zayd say when Ibn Abbas held his stirrup?": {
    answer: "Step aside, O cousin of the Messenger ﷺ",
    harder: ["Siyar 2/437: tanahha ya ibn amm rasulillah ﷺ: who said it?", "Hold it tighter", "Get on with me", "Thank you, my son"],
    expert: ["Zayd's words to Ibn Abbas at the stirrup?", "Go ahead of me", "Bring my horse", "Ride behind me"],
    superHard: ["Zayd tried to stop Ibn Abbas, saying?", "You are too young", "Ask your father", "Pay me first"],
    extreme: ["How did Zayd address Ibn Abbas at the stirrup?", "O son of Umar", "O student of Ubayy", "O man of Makkah"]
  },
  "Why did Ibn Abbas hold Zayd's stirrup?": {
    answer: "That is how we treat our scholars",
    harder: ["Siyar 2/437: hakadha naf'alu bi-ulama'ina: why?", "Zayd was ill", "He was paid to", "Zayd was blind"],
    expert: ["Ibn Abbas's reason for honoring Zayd?", "He was his servant", "Zayd asked him", "Umar ordered it"],
    superHard: ["Ibn Abbas's answer when Zayd told him to step aside?", "I want a ride", "You are my father", "It is my turn"],
    extreme: ["What lesson does the stirrup story teach?", "Riding is hard", "Old men need help", "Horses are precious"]
  },
  "Ibn Abbas called Zayd one of those firm in knowledge.": {
    answer: "True",
    harder: "Siyar 2/437: min ar-rasikhin fil-ilm: Ibn Abbas on Zayd.",
    expert: "Ibn Abbas said Zayd was among those firmly grounded in knowledge.",
    superHard: "Masruq also found Zayd firm in knowledge in Madinah.",
    extreme: "Ibn Abbas: the Companions knew Zayd was grounded in knowledge."
  },
  "What did Zayd ibn Thabit first ask when given a question?": {
    answer: "Has this happened?",
    harder: ["Siyar 2/438: akana hadha?: what did Zayd ask?", "Who sent you?", "Can you pay?", "Are you from Makkah?"],
    expert: ["Zayd's first reply to a question on a matter?", "What is your name?", "Where is your proof?", "Did Umar ask it?"],
    superHard: ["Before giving a ruling, Zayd checked?", "The time of day", "The man's tribe", "The weather"],
    extreme: ["Musa ibn Ali's father: Zayd would ask: by Allah, ____?", "Are you sure?", "Is it written?", "Is it old?"]
  },
  "What did Zayd say if the matter had not happened?": {
    answer: "Leave it until it happens",
    harder: ["Siyar 2/438: fa-dharuhu hatta yakun: what?", "Write it down for later", "Go ask Umar", "Come back tomorrow"],
    expert: ["Zayd's answer to a question about something not yet real?", "Guess it", "Ask the Jews", "Vote on it"],
    superHard: ["How did Zayd treat made-up questions?", "He wrote books on them", "He answered at length", "He got angry"],
    extreme: ["If it has not happened, Zayd said?", "Ask Ibn Abbas", "Pray on it", "Pay a fine"]
  },
  "If the matter had happened, what did Zayd do?": {
    answer: "He answered with what he knew",
    harder: ["Siyar 2/438: haddatha fihi bil-ladhi ya'lam: what?", "He stayed silent", "He sent them away", "He asked for a fee"],
    expert: ["When told yes, it happened, Zayd did what?", "He asked for witnesses only", "He waited a month", "He sent it to Umar"],
    superHard: ["Zayd spoke on real matters with what?", "With guesses", "With poetry", "With stories"],
    extreme: ["Zayd's rule for real cases: speak with?", "What others say", "What pleases them", "What is easiest"]
  },
  "How many sons of Sirin were brought to Zayd ibn Thabit?": {
    answer: "Seven",
    harder: ["Siyar 2/438: walad Sirin sab'ah: how many?", "Two", "Four", "Ten"],
    expert: ["Ibn Sirin and his brothers before Zayd numbered?", "Five", "Three", "Nine"],
    superHard: ["How many brothers did Abu al-Walid bring to Zayd?", "Six", "Eight", "Twelve"],
    extreme: ["The sons of Sirin on Hajj, met with Zayd, were?", "Eleven", "Twenty", "Fourteen"]
  },
  "How did Zayd ibn Thabit group the sons of Sirin?": {
    answer: "By their mothers",
    harder: ["Siyar 2/438: ha'ula'i li-umm: how did he group?", "By their ages", "By their height", "By their names"],
    expert: ["Zayd sorted the sons of Sirin by what?", "By their trades", "By their voices", "By their clothes"],
    superHard: ["These two from one mother: how was Zayd grouping them?", "By their ranks", "By their teachers", "By their towns"],
    extreme: ["Looking at the seven, how did Zayd split them?", "By their fathers", "By their tribes", "By their birthdays"]
  },
  "Did Zayd ibn Thabit make a mistake about the sons of Sirin?": {
    answer: "No, he was right",
    harder: ["Siyar 2/439: fa-ma akhta': was Zayd wrong?", "Yes, about all", "Yes, about two", "He would not guess"],
    expert: ["Ibn Sirin on Zayd's guess about the mothers?", "He was half right", "He got one wrong", "He asked for help"],
    superHard: ["Muhammad, Ma'bad and Yahya were of one mother. Zayd?", "Missed it", "Said they were three mothers", "Refused"],
    extreme: ["Zayd's grouping of the seven brothers turned out?", "Wrong", "Unknown", "Partly wrong"]
  },
  "How was Zayd ibn Thabit with his family?": {
    answer: "Among the most cheerful of people",
    harder: ["Siyar 2/439: min afkah an-nas fi ahlih: who?", "Very harsh", "Always silent", "Never at home"],
    expert: ["Thabit ibn Ubayd: at home, Zayd was?", "Very strict", "Very sad", "Very quiet"],
    superHard: ["How did Zayd's family find him?", "Cold", "Angry", "Distant"],
    extreme: ["Zayd's manner at home, unlike with people?", "Stern", "Grim", "Silent"]
  },
  "How was Zayd ibn Thabit with other people?": {
    answer: "Very serious",
    harder: ["Siyar 2/439: wa azmatuhu ind al-qawm: how?", "Always joking", "Rude", "Shy to speak"],
    expert: ["Cheerful at home, Zayd with others was?", "Playful", "Loud", "Careless"],
    superHard: ["Thabit ibn Ubayd: Zayd among people was the most?", "Talkative", "Joking", "Lazy"],
    extreme: ["Zayd's manner in public?", "Laughing", "Teasing", "Boastful"]
  },
  "Why did Zayd go into a house when people were leaving Jumu'ah?": {
    answer: "Shyness before people and Allah",
    harder: ["Siyar 2/439: man la yastahyi min an-nas: why?", "He was tired", "It began to rain", "He forgot something"],
    expert: ["Late for Jumu'ah, Zayd hid in a house because?", "He was hungry", "He was cold", "He lost his way"],
    superHard: ["Zayd's reason, in his words, for hiding when late?", "Fear of the crowd", "Love of quiet", "Dislike of noise"],
    extreme: ["What lesson did Zayd give when late for Jumu'ah?", "Speed matters", "Houses are holy", "Rest is good"]
  },
  "What did Abu Hurayrah say when Zayd ibn Thabit died?": {
    answer: "The scholar of the Ummah has died",
    harder: ["Siyar 2/439: mata hibr al-ummah: who said it?", "The poet has died", "The general has died", "The trader has died"],
    expert: ["Abu Hurayrah's words, hibr al-ummah, at Zayd's death?", "The imam of Quraysh has died", "The best rider has died", "The last Badri has died"],
    superHard: ["Abu Hurayrah's title for Zayd at his death?", "The rider of Madinah", "The judge of Kufa", "The last Badri"],
    extreme: ["How did Abu Hurayrah mourn Zayd?", "The voice of Madinah is gone", "The sword of Islam is gone", "The trader is gone"]
  },
  "Whom did Abu Hurayrah hope would follow Zayd in knowledge?": {
    answer: "Ibn Abbas",
    harder: ["Siyar 2/439: fi Ibn Abbas minhu khalafan: whom?", "Ibn az-Zubayr", "Marwan", "Abu Sa'id"],
    expert: ["Abu Hurayrah: perhaps Allah makes a successor to Zayd in?", "Ibn Umar", "Anas", "Jabir"],
    superHard: ["The young scholar hoped to fill Zayd's place?", "Kharijah", "Sa'id ibn al-Musayyib", "Urwah"],
    extreme: ["Who was Zayd's hoped-for successor, per Abu Hurayrah?", "Abu Hurayrah himself", "Ibn Mas'ud", "Ubayy"]
  },
  "What did Ibn Abbas say when Zayd ibn Thabit died?": {
    answer: "Much knowledge was buried today",
    harder: ["Siyar 2/440: dufina al-yawm ilm kathir: who said it?", "Now I am the leader", "Let us leave Madinah", "Nothing at all"],
    expert: ["Ibn Abbas in the shade, after Zayd's burial, said?", "Madinah is empty", "Let us pray", "The rain is coming"],
    superHard: ["Ibn Abbas's words at Zayd's death?", "A poet died", "A rich man died", "A soldier died"],
    extreme: ["Ammar ibn Abi Ammar heard Ibn Abbas say?", "Zayd was wrong often", "We will forget him", "Zayd left no students"]
  },
  "Ibn Abbas said: this is how the scholars go.": {
    answer: "True",
    harder: "Siyar 2/440: hakadha dhahab al-ulama': Ibn Abbas on Zayd's death.",
    expert: "At Zayd's death Ibn Abbas spoke of how scholars leave.",
    superHard: "Ibn Abbas taught that knowledge goes when scholars die.",
    extreme: "Sitting in the shade after Zayd died, Ibn Abbas spoke of scholars passing."
  },
  // Abu Ayyub al-Ansari. His life in order: Siyar A'lam an-Nubala 2/402-413 and the hadith.
  // Abu Ayyub al-Ansari. His life in order: Siyar A'lam an-Nubala 2/402-413 and the hadith.
  "What was Abu Ayyub al-Ansari's own name?": {
    answer: "Khalid ibn Zayd",
    harder: ["Siyar 2/402: ismuhu Khalid ibn Zayd ibn Kulayb: whose name?", "Sa'd ibn Mu'adh", "Zayd ibn Thabit", "Ka'b ibn Malik"],
    expert: ["The host of the Prophet ﷺ in Madinah was named?", "Sa'd ibn Ubadah", "Usayd ibn Hudayr", "Khalid ibn al-Walid"],
    superHard: ["Abu Ayyub's name, son of Zayd ibn Kulayb?", "Khalid ibn Sa'id", "Zayd ibn Arqam", "Ubayy ibn Ka'b"],
    extreme: ["Ibn Kulayb ibn Tha'labah of Banu an-Najjar was?", "Mu'adh ibn Afra", "Abu Talhah Zayd", "As'ad ibn Zurarah"]
  },
  "Which clan of the Ansar was Abu Ayyub from?": {
    answer: "Banu an-Najjar",
    harder: ["Siyar 2/402: an-Najjari: Abu Ayyub's clan?", "Banu Abd al-Ashhal", "Banu Salimah", "Banu Sa'idah"],
    expert: ["The Prophet ﷺ stayed among which clan, at Abu Ayyub's?", "Banu Amr ibn Awf", "Banu Zafar", "Banu Harithah"],
    superHard: ["Abu Ayyub and Ubayy shared which clan?", "Banu Bayadah", "Banu Zurayq", "Banu Wa'il"],
    extreme: ["Khalid ibn Zayd, of Malik ibn an-Najjar, was of?", "Banu Hashim", "Banu Taym", "Banu Adi"]
  },
  "Until when did the Prophet ﷺ stay with Abu Ayyub?": {
    answer: "Until Sawdah's room and the mosque were built",
    harder: ["Siyar 2/402: ila an buniyat hujrat Sawdah: until when?", "For one night only", "Until the Battle of Uhud", "Until the conquest of Makkah"],
    expert: ["How long did Abu Ayyub's house host him ﷺ?", "Until Ramadan", "Until Badr", "For three days"],
    superHard: ["What ended the Prophet's ﷺ stay at Abu Ayyub's?", "The hijrah to Ta'if", "A fire in the house", "The Battle of the Trench"],
    extreme: ["He ﷺ left Abu Ayyub's house once what was ready?", "His tent at Quba", "A house in Makkah", "A fort at Khaybar"]
  },
  "Adh-Dhahabi counts Abu Ayyub among the people of Badr.": {
    answer: "True",
    harder: "Siyar 2/402: al-Badri: Abu Ayyub al-Ansari.",
    expert: "Abu Ayyub, Khalid ibn Zayd, fought at Badr.",
    superHard: "Urwah and others list Abu Ayyub among the men of Badr.",
    extreme: "Abu Ayyub, the Prophet's ﷺ host, was a Badri."
  },
  "How did the Ansar choose who would house the Prophet ﷺ?": {
    answer: "They drew lots",
    harder: ["Siyar 2/407: aqra'at al-Ansar: how did they choose?", "They held a race", "They chose the richest", "The oldest was chosen"],
    expert: ["Abu Ayyub won the right to host him ﷺ how?", "By paying gold", "By a duel", "By a vote"],
    superHard: ["Every Ansari wanted him ﷺ; so they?", "Asked Abu Bakr to choose", "Waited a month", "Built a new house"],
    extreme: ["The way the Ansar settled who hosts him ﷺ?", "They wrestled", "They asked a poet", "They wrote names on walls"]
  },
  "Who won the lot to house the Prophet ﷺ?": {
    answer: "Abu Ayyub",
    harder: ["Siyar 2/407: fa-qara'ahum: whose lot came out?", "Sa'd ibn Ubadah", "Abu Talhah", "Usayd ibn Hudayr"],
    expert: ["Which Ansari won the draw for his ﷺ stay?", "As'ad ibn Zurarah", "Sa'd ibn Mu'adh", "Ubayy ibn Ka'b"],
    superHard: ["Khalid ibn Zayd won which honor by lot?", "Hosting Abu Bakr", "Carrying the flag", "Leading the prayer"],
    extreme: ["The winner of the Ansar's lot to host him ﷺ?", "Mu'adh ibn Jabal", "Zayd ibn Thabit", "Anas ibn Malik"]
  },
  "What happened to food gifts given to the Prophet ﷺ?": {
    answer: "Some went to Abu Ayyub",
    harder: ["Siyar 2/407: uhdiya li-Abi Ayyub: what?", "They were sold", "They were thrown away", "They went to Makkah"],
    expert: ["Gifts of food for him ﷺ were shared with whom?", "With Quraysh", "With the Jews", "With no one"],
    superHard: ["When food came to him ﷺ, Abu Ayyub got?", "Nothing", "A bill", "Only the bones"],
    extreme: ["Abu Ayyub's share of food sent to him ﷺ?", "None at all", "Only water", "Only bread crusts"]
  },
  "Why did he ﷺ not eat from the bowl with onion?": {
    answer: "What came to him did not come to them",
    harder: ["Siyar 2/407: yaghshani ma la yaghshakum: why?", "He was fasting", "It was cold", "It was not cooked"],
    expert: ["The onion bowl at Abu Ayyub's: his ﷺ reason?", "Onion is haram", "He disliked the cook", "It was too much"],
    superHard: ["His ﷺ words when he left the onion?", "I am full", "Give it to Bilal", "Throw it away"],
    extreme: ["Why was the onion left by him ﷺ, not forbidden?", "It was for guests", "It was old", "It was too spicy"]
  },
  "What did Abu Ayyub and Umm Ayyub use to soak up the water?": {
    answer: "Their own blanket",
    harder: ["Siyar 2/406: bi-qatifah lana: with what?", "A bucket", "Sand", "A bowl"],
    expert: ["Umm Ayyub and her husband chased the water with?", "Their cloaks", "A broom", "Straw"],
    superHard: ["Water spilled above him ﷺ; they used?", "A sponge", "Dates", "Ashes"],
    extreme: ["Their one qatifah was used for what?", "To cover him ﷺ", "To sit on", "To sell"]
  },
  "Why did Abu Ayyub worry about the water?": {
    answer: "The Prophet ﷺ was below them",
    harder: ["Siyar 2/406: la yanbaghi an nakuna fawqak: why?", "It was zamzam water", "It was all they had to drink", "The roof would fall"],
    expert: ["The spilled water troubled Abu Ayyub because?", "Guests were coming", "It was cold", "The floor was new"],
    superHard: ["Abu Ayyub's fear about the upper room?", "Thieves were near", "The jar was costly", "Umm Ayyub was ill"],
    extreme: ["Why move him ﷺ upstairs, said Abu Ayyub?", "For more light", "For more air", "For a better view"]
  },
  "What did the Prophet ﷺ do after Abu Ayyub asked?": {
    answer: "He moved to the upper room",
    harder: ["Siyar 2/406: fa-amara bi-mata'ih fa-nuqil: what?", "He left the house", "He stayed below", "He built a new house"],
    expert: ["His ﷺ answer to: it is not right we are above you?", "He went to Quba", "He refused", "He moved to a tent"],
    superHard: ["Where did he ﷺ go in Abu Ayyub's house?", "To the cellar", "To the roof garden", "To the stable"],
    extreme: ["After the water, his ﷺ belongings went?", "To the mosque", "To Sa'd's house", "To Makkah"]
  },
  "The Prophet ﷺ had many belongings when he moved.": {
    answer: "False",
    harder: "Siyar 2/406: wa mata'uhu kathir: he ﷺ had much.",
    expert: "Moving his ﷺ things upstairs took many men.",
    superHard: "The Prophet ﷺ owned a great deal at Abu Ayyub's house.",
    extreme: "His ﷺ goods at Abu Ayyub's filled the room."
  },
  "Whom did the Prophet ﷺ make Abu Ayyub's brother?": {
    answer: "Mus'ab ibn Umayr",
    harder: ["Siyar 2/405: akha bayna Abi Ayyub wa ____: who?", "Ammar ibn Yasir", "Bilal", "Salman"],
    expert: ["Abu Ayyub's brother from the Muhajirin?", "Abu Ubaydah", "Sa'id ibn Zayd", "Khabbab"],
    superHard: ["The Makkan teacher paired with Abu Ayyub?", "Abdullah ibn Jahsh", "Uthman ibn Maz'un", "Zayd ibn Harithah"],
    extreme: ["Ibn Ishaq: Abu Ayyub's Muhajir brother?", "Hamzah", "Ja'far", "Talhah"]
  },
  "Which Aqabah pledge was Abu Ayyub at?": {
    answer: "The second",
    harder: ["Siyar 2/405: al-Aqabah ath-thaniyah: which?", "The first", "Neither", "Only the third"],
    expert: ["Ibn Ishaq: Abu Ayyub pledged at which Aqabah?", "The fourth", "The Ridwan pledge", "None of them"],
    superHard: ["The big Aqabah of seventy men had Abu Ayyub at?", "The Aqabah of Ta'if", "Only the women's", "The pledge at Badr"],
    extreme: ["Abu Ayyub's pledge before the hijrah was?", "At Hudaybiyah", "At Hunayn", "At Tabuk"]
  },
  "How many of the battles was Abu Ayyub present at?": {
    answer: "All of them",
    harder: ["Siyar 2/405: al-mashahid kullaha: how many?", "Only Badr", "Only two", "None"],
    expert: ["Abu Ayyub's record of battles with him ﷺ?", "Only Uhud", "Half of them", "Only the last"],
    superHard: ["Which battles did Abu Ayyub miss with him ﷺ?", "Uhud and Khandaq", "Badr only", "Most of them"],
    extreme: ["Badr, Uhud and the rest: Abu Ayyub was at?", "Only Khaybar", "Only Tabuk", "Only Badr and Uhud"]
  },
  "How often did Abu Ayyub stay behind from an expedition after Badr?": {
    answer: "Only one year",
    harder: ["Siyar 2/404: lam yatakhallaf illa aman: how often?", "Every other year", "Often", "Never at all"],
    expert: ["Ibn Sirin: how many years did Abu Ayyub sit out?", "Two years", "Ten years", "Five years"],
    superHard: ["After Badr, Abu Ayyub missed how many campaigns?", "Most of them", "Three", "All in winter"],
    extreme: ["Abu Ayyub sat out only when a young man led. How often?", "Every year", "Only in Ramadan", "Only when ill"]
  },
  "Which ayah did Abu Ayyub live by?": {
    answer: "Go forth, light or heavy",
    harder: ["Siyar 2/405: infiru khifafan wa thiqalan: which ayah?", "Ayat al-Kursi", "The ayah of debt", "Al-Fatihah"],
    expert: ["At-Tawbah 9:41 for Abu Ayyub said?", "Sit with the weak", "Rest in old age", "Stay in Madinah"],
    superHard: ["Why did old Abu Ayyub keep going out? Which ayah?", "The ayah of fasting", "The ayah of wudu", "The ayah of Hajj"],
    extreme: ["Abu Ayyub's proof for always marching?", "The ayah of the cave", "The ayah of light", "The ayah of the throne"]
  },
  "What did Abu Ayyub say he always found himself?": {
    answer: "Light or heavy",
    harder: ["Siyar 2/405: la ajiduni illa khafifan aw thaqilan: what?", "Too old", "Too busy", "Too weak"],
    expert: ["Abu Ayyub: I find myself only?", "Tired", "Sick", "Excused"],
    superHard: ["Abu Ayyub's answer to staying home in old age?", "Excused by age", "Too far", "Too poor"],
    extreme: ["Abu Ayyub never found himself what, so he went?", "Neither light nor heavy", "Light only", "Heavy only"]
  },
  "Abu Ayyub regretted the year he stayed behind.": {
    answer: "True",
    harder: "Siyar 2/404: ja'ala yatalahhaf: Abu Ayyub regretted sitting out.",
    expert: "Abu Ayyub grieved over the one campaign he missed.",
    superHard: "Missing one expedition caused Abu Ayyub sorrow.",
    extreme: "Ibn Sirin says Abu Ayyub kept regretting the year he sat out."
  },
  "Where did the joker's ship meet Abu Ayyub's?": {
    answer: "At sea",
    harder: ["Siyar 2/409: fil-bahr: where?", "In a desert", "In a market", "In Makkah"],
    expert: ["Abu Ayyub's ship and theirs joined where?", "On a river", "At a well", "In a port only"],
    superHard: ["The joker story took place where?", "In Basra", "In Kufa", "In Madinah"],
    extreme: ["Abd ar-Rahman ibn Ziyad's father met Abu Ayyub?", "In Damascus", "On Hajj", "At Badr"]
  },
  "What made the cook angry?": {
    answer: "May Allah reward you with good",
    harder: ["Siyar 2/409: jazakallahu khayran wa birran: what?", "Bad food", "A stolen bag", "A long trip"],
    expert: ["The joker's words that upset the cook?", "May Allah forgive you", "Peace be on you", "Thank you"],
    superHard: ["Which dua strangely angered the cook?", "May you be blessed", "Go in peace", "Good morning"],
    extreme: ["What did the joker keep saying to the cook?", "You cook badly", "Hurry up", "More salt"]
  },
  "What did Abu Ayyub tell them to do?": {
    answer: "Turn it around for him",
    harder: ["Siyar 2/409: iqlibuhu lah: what?", "Throw him off", "Stop speaking", "Pray for him"],
    expert: ["Abu Ayyub's advice about the angry cook?", "Ignore him", "Pay him", "Feed him"],
    superHard: ["How did Abu Ayyub say to handle the cook?", "Leave him alone", "Change ships", "Tell the captain"],
    extreme: ["Abu Ayyub's playful answer to the cook's anger?", "Say nothing", "Say it louder", "Say it twice"]
  },
  "What did Abu Ayyub say at the end?": {
    answer: "You never leave your joking!",
    harder: ["Siyar 2/409: ma tada'u mizahak: what?", "Leave the ship", "Go home", "Never joke again"],
    expert: ["Abu Ayyub laughed at the joker and said?", "You are wise", "You are cruel", "You are late"],
    superHard: ["After: may Allah reward you with bad, Abu Ayyub?", "Got angry", "Left", "Wept"],
    extreme: ["Abu Ayyub's words with a laugh, at sea?", "Fear Allah", "Be silent", "Ask forgiveness"]
  },
  "Why did Ibn Abbas honor Abu Ayyub in Basra?": {
    answer: "He had hosted the Prophet ﷺ",
    harder: ["Siyar 2/410: kama sana'ta bi-rasulillah ﷺ: why?", "He was his uncle", "He was rich", "He won a battle"],
    expert: ["Ibn Abbas repaid Abu Ayyub for what?", "For a loan", "For teaching him", "For a horse"],
    superHard: ["What had Abu Ayyub done that Ibn Abbas rewarded?", "Fought at Yarmuk", "Written the Quran", "Built a mosque"],
    extreme: ["Ibn Abbas: I will do for you as you did for?", "For my father", "For Umar", "For Ali"]
  },
  "What did Ibn Abbas do with his house for Abu Ayyub?": {
    answer: "He emptied it for him",
    harder: ["Siyar 2/410: farragha lahu baytah: what?", "He sold it", "He locked it", "He rebuilt it"],
    expert: ["Ibn Abbas's house when Abu Ayyub came?", "Was closed", "Was too small", "Was far away"],
    superHard: ["How did Ibn Abbas host Abu Ayyub in Basra?", "In a tent", "In the mosque", "In the market"],
    extreme: ["Ibn Abbas left his whole house to?", "His sons", "The poor", "The army"]
  },
  "How much did Abu Ayyub say he owed?": {
    answer: "Twenty thousand",
    harder: ["Siyar 2/410: ishrun alfan: how much?", "Two hundred", "Five thousand", "A hundred thousand"],
    expert: ["Kam alayk? Abu Ayyub's debt was?", "Forty thousand", "Ten thousand", "Two thousand"],
    superHard: ["Abu Ayyub's debt, which Ibn Abbas doubled?", "Thirty thousand", "Fifty thousand", "Six thousand"],
    extreme: ["The sum Abu Ayyub owed when he came to Basra?", "Eight thousand", "Twelve thousand", "Ninety thousand"]
  },
  "How much did Ibn Abbas give Abu Ayyub?": {
    answer: "Forty thousand",
    harder: ["Siyar 2/410: arba'in alfan: how much?", "Ten thousand", "Twenty thousand", "One thousand"],
    expert: ["Abu Ayyub owed twenty thousand; Ibn Abbas gave?", "Thirty thousand", "Sixty thousand", "Twenty-five thousand"],
    superHard: ["Double the debt: Ibn Abbas's gift was?", "Eighty thousand", "Four thousand", "Fourteen thousand"],
    extreme: ["Besides servants and goods, Ibn Abbas gave?", "Four hundred", "Seventy thousand", "Two thousand"]
  },
  "Where did Abu Ayyub ask to be laid when he died?": {
    answer: "Under their feet, facing the enemy",
    harder: ["Siyar 2/411: farmuni tahta aqdamikum: where?", "In Madinah", "In al-Baqi", "At sea"],
    expert: ["Abu Ayyub, ill on campaign, asked to be buried?", "Beside the Prophet ﷺ", "In his house", "In Makkah"],
    superHard: ["Idha saffaftum al-aduww: where should he lie?", "In a city mosque", "By the sea", "On a hill far away"],
    extreme: ["Abu Ayyub's wish for his burial on campaign?", "Back home", "In Damascus", "In Egypt"]
  },
  "Which hadith did Abu Ayyub share as he was dying?": {
    answer: "Whoever dies without shirk enters Paradise",
    harder: ["Siyar 2/412: man mata la yushriku billahi shay'an: which?", "The best of you learn the Quran", "Smile at your brother", "Feed the hungry"],
    expert: ["Abu Ayyub's last hadith to the army?", "Cleanliness is half of faith", "Make things easy", "Do not get angry"],
    superHard: ["What hope did Abu Ayyub give the army?", "Martyrs never feel pain", "Armies always win", "The sea is pure"],
    extreme: ["Abu Ayyub's final words of hope were about?", "Charity cools anger", "Patience is light", "Prayer is a cure"]
  },
  "Al-Asma'i: where was Abu Ayyub laid to rest?": {
    answer: "By the wall of Constantinople",
    harder: ["Siyar 2/412: ma'a sur al-Qustantiniyyah: where?", "In Madinah", "In Damascus", "In Egypt"],
    expert: ["The host of the Prophet ﷺ rests where?", "In Basra", "In Kufa", "In Jerusalem"],
    superHard: ["Al-Asma'i: Abu Ayyub's grave is near?", "Rome's gate", "Alexandria's port", "Antioch's wall"],
    extreme: ["Abu Ayyub's burial place, far from Madinah?", "Beside Mount Uhud", "In al-Baqi", "At Quba"]
  },
  "Adh-Dhahabi calls the chain of Abu Ayyub's last hadith strong.": {
    answer: "True",
    harder: "Siyar 2/412: isnaduhu qawi: Abu Ayyub's last hadith.",
    expert: "Adh-Dhahabi grades Abu Ayyub's dying hadith as having a strong chain.",
    superHard: "The report of Abu Ayyub's final hadith is strong, says adh-Dhahabi.",
    extreme: "Abu Ayyub's hadith on dying without shirk has a strong chain."
  },
  "How many hadith of Abu Ayyub are in the Musnad of Baqi?": {
    answer: "155",
    harder: ["Siyar 2/403: mi'ah wa khamsah wa khamsun: how many?", "15", "550", "1,550"],
    expert: ["Musnad Baqi holds how many of Abu Ayyub's?", "105", "165", "255"],
    superHard: ["Abu Ayyub's hadith count with Baqi ibn Makhlad?", "150", "515", "55"],
    extreme: ["Baqi ibn Makhlad's count for Abu Ayyub?", "145", "125", "185"]
  },
  "How many of Abu Ayyub's hadith are in both al-Bukhari and Muslim?": {
    answer: "Seven",
    harder: ["Siyar 2/403: fil-Bukhari wa Muslim sab'ah: how many?", "Seventy", "One", "Twenty"],
    expert: ["Abu Ayyub's agreed-upon hadith number?", "Three", "Nine", "Seventeen"],
    superHard: ["Muttafaq alayh from Abu Ayyub: how many?", "Two", "Eleven", "Four"],
    extreme: ["Both Sahihs share how many of Abu Ayyub's?", "Twelve", "Six", "Ten"]
  },
  "How many of Abu Ayyub's hadith are in Muslim alone?": {
    answer: "Five",
    harder: ["Siyar 2/403: wa fi Muslim khamsah: how many?", "Fifty", "None", "Fifteen"],
    expert: ["Muslim, not al-Bukhari, has how many of Abu Ayyub's?", "Two", "Eight", "Twelve"],
    superHard: ["Infarada Muslim from Abu Ayyub: how many?", "Three", "Nine", "Seven"],
    extreme: ["Abu Ayyub's hadith found only in Muslim?", "One", "Six", "Twenty"]
  },
  "Sa'id ibn al-Musayyib narrated from Abu Ayyub.": {
    answer: "True",
    harder: "Siyar 2/403: haddatha anhu Sa'id ibn al-Musayyib: Abu Ayyub's student.",
    expert: "Abu Ayyub's hadith reached Sa'id ibn al-Musayyib.",
    superHard: "Jabir ibn Samurah and Sa'id ibn al-Musayyib narrated from Abu Ayyub.",
    extreme: "Among Abu Ayyub's students was Sa'id ibn al-Musayyib."
  },
  // Hudhayfah ibn al-Yaman: his life in order (Siyar 2/361-369 and the hadith)
  // Hudhayfah ibn al-Yaman. His life in order: Siyar A'lam an-Nubala 2/361-369 and the hadith.
  "What title does adh-Dhahabi give Hudhayfah?": {
    answer: "The keeper of the secret",
    harder: ["Siyar 2/361: sahib as-sirr: Hudhayfah's title?", "The sword of Allah", "The scribe of the revelation", "The trustworthy one of this Ummah"],
    expert: ["Which name fits the man told the hypocrites' names?", "The lion of Allah", "The master of the reciters", "The interpreter of the Quran"],
    superHard: ["Adh-Dhahabi opens Hudhayfah's life calling him?", "The first to Islam", "The host of the Prophet ﷺ", "The caller to prayer"],
    extreme: ["Hudhayfah ibn al-Yaman al-Absi is known as?", "The father of the poor", "The judge of Yemen", "The best of riders"]
  },
  "What was Hudhayfah's kunya?": {
    answer: "Abu Abdullah",
    harder: ["Siyar 2/361: abu Abdillah, halif al-Ansar: his kunya?", "Abu Hafs", "Abu Turab", "Abu Hurairah"],
    expert: ["The ally of the Ansar from Abs was called?", "Abu Ayyub", "Abu Talhah", "Abu Dharr"],
    superHard: ["The son of al-Yaman was known by which kunya?", "Abu Muhammad", "Abu Sa'id", "Abu Bakr"],
    extreme: ["Which kunya belongs to the keeper of the secret?", "Abu Ubaydah", "Abu Musa", "Abu Qatadah"]
  },
  "What was al-Yaman's real name?": {
    answer: "Husl ibn Jabir",
    harder: ["Siyar 2/361: ism al-Yaman Husl, or Husayl: who?", "Khalid ibn Zayd", "Sa'd ibn Malik", "Uwaymir ibn Zayd"],
    expert: ["Hudhayfah's father, before he was al-Yaman, was?", "Yasir ibn Amir", "Harithah ibn Sharahil", "Thabit ibn ad-Dahhak"],
    superHard: ["Al-Absi who fled to Madinah and allied there was?", "Zayd ibn Kulayb", "Mu'adh ibn Amr", "Ka'b ibn Qays"],
    extreme: ["The father martyred by mistake at Uhud was named?", "Malik ibn Sinan", "Amr ibn al-Jamuh", "Abdullah ibn Amr"]
  },
  "Adh-Dhahabi counts Hudhayfah among the leading Muhajirun.": {
    answer: "True",
    harder: "Siyar 2/361: min a'yan al-Muhajirin: Hudhayfah.",
    expert: "Hudhayfah, an ally of the Ansar, was one of the leading Muhajirun.",
    superHard: "Adh-Dhahabi lists Hudhayfah among the foremost who made hijrah.",
    extreme: "Though allied to the Ansar, Hudhayfah ranks with the Muhajirun."
  },
  "Why did Hudhayfah's father flee to Madinah?": {
    answer: "He had shed blood among his people",
    harder: ["Siyar 2/362: asaba daman fi qawmihi: why did he flee?", "He was looking for trade", "He was sent by Quraysh", "A famine hit his land"],
    expert: ["What made Husl leave his tribe of Abs?", "His tribe made him king", "He lost his camels", "He wanted to study"],
    superHard: ["Al-Yaman came to Madinah as a refugee because?", "He married there", "He was a captive", "His brother called him"],
    extreme: ["Before Islam, what drove Hudhayfah's father away?", "A flood", "A quarrel over a poem", "A debt to the Jews"]
  },
  "Which clan of Madinah did Hudhayfah's father ally with?": {
    answer: "Banu Abd al-Ashhal",
    harder: ["Siyar 2/362: halafa Bani Abd al-Ashhal: which clan?", "Banu an-Najjar", "Banu Salimah", "Banu Qaynuqa"],
    expert: ["Al-Yaman allied with the clan of Sa'd ibn Mu'adh: which?", "Banu Sa'idah", "Banu Zurayq", "Banu Harithah"],
    superHard: ["Husl al-Absi took an oath of alliance with?", "Banu Amr ibn Awf", "Banu Bayadah", "Banu Nadir"],
    extreme: ["Al-Yaman's allies in Madinah were?", "Banu Qurayzah", "Banu Zafar", "Banu Hashim"]
  },
  "Why did his people call him al-Yaman?": {
    answer: "He allied with the Yamaniyyah, the Ansar",
    harder: ["Siyar 2/362: li-hilfihi lil-Yamaniyyah: why the name?", "He was born in Yemen", "He traded with Yemen", "He was a king of Yemen"],
    expert: ["Husl got the name al-Yaman for what reason?", "He wore Yemeni cloaks", "He was right-handed", "His mother was from Yemen"],
    superHard: ["The Ansar were called the Yamaniyyah; so Husl was?", "Named after a sword", "Named by the Prophet ﷺ", "Named after a city"],
    extreme: ["What does the name al-Yaman point back to?", "A journey to Yemen", "A dream he had", "A well he dug"]
  },
  "Why did the Muslims not know al-Yaman at Uhud?": {
    answer: "Fighters hid in armour and covered faces",
    harder: ["Siyar 2/362: yasturuna wujuhahum: why unknown?", "It was too dark", "He came from behind", "He wore Quraysh's colors"],
    expert: ["What made the mistake at Uhud possible?", "Dust from horses", "He spoke another tongue", "He had no sword"],
    superHard: ["Adh-Dhahabi: with no clear sign, a brother may kill a brother because?", "The battle was at night", "Rain blinded them", "They were tired"],
    extreme: ["The Companions did not recognize al-Yaman since?", "He had changed his name", "He was far away", "He was very old"]
  },
  "What did Hudhayfah keep shouting at Uhud?": {
    answer: "My father! My father!",
    harder: ["Siyar 2/362: yasih: abi! abi!: what did he shout?", "Allahu akbar!", "Run, O people!", "Help me, O Ansar!"],
    expert: ["As they rushed at al-Yaman, his son cried?", "Stop, he is a Muslim!", "Leave him to me!", "Shame on you!"],
    superHard: ["Hudhayfah's words while the Muslims struck al-Yaman?", "He is my brother!", "He is from Abs!", "Look at his face!"],
    extreme: ["What did Hudhayfah cry out, O people?", "Allah is One!", "Victory is near!", "Retreat to the hill!"]
  },
  "What did Hudhayfah do with his father's blood money?": {
    answer: "He gave it to them as charity",
    harder: ["Siyar 2/362: fa-tasaddaqa alayhim bi-diyatihi: what did he do?", "He kept it for his family", "He spent it on horses", "He refused to talk about it"],
    expert: ["The diyah owed for al-Yaman went where?", "To Bayt al-Mal", "To his mother", "To Abs"],
    superHard: ["Hudhayfah turned his father's diyah into what?", "A house", "A mosque", "Weapons"],
    extreme: ["After Uhud, how did Hudhayfah handle the blood money?", "He asked double", "He took it slowly", "He gave it to Ammar"]
  },
  "Hudhayfah and his father were both at Uhud.": {
    answer: "True",
    harder: "Siyar 2/362: shahida huwa wa-ibnuhu Hudhayfah Uhudan.",
    expert: "Al-Yaman was martyred at Uhud with his son Hudhayfah there.",
    superHard: "Father and son, al-Yaman and Hudhayfah, both fought at Uhud.",
    extreme: "Hudhayfah saw his father fall at Uhud."
  },
  "Whom did the Prophet ﷺ make Hudhayfah's brother?": {
    answer: "Ammar ibn Yasir",
    harder: ["Siyar 2/362: akha bayna Hudhayfah wa Ammar: who?", "Salman al-Farisi", "Abu Ayyub", "Mus'ab ibn Umayr"],
    expert: ["In the brotherhood, Hudhayfah was paired with?", "Abu ad-Darda", "Abdur-Rahman ibn Awf", "Sa'd ibn ar-Rabi"],
    superHard: ["Al-Waqidi: the brother of the keeper of the secret was?", "Bilal ibn Rabah", "Zubayr ibn al-Awwam", "Abu Ubaydah"],
    extreme: ["Which son of Sumayyah was Hudhayfah's brother in faith?", "Khabbab ibn al-Aratt", "Suhayb ar-Rumi", "Miqdad ibn Amr"]
  },
  "Which other scholar agreed with al-Waqidi on this brotherhood?": {
    answer: "Ibn Ishaq",
    harder: ["Siyar 2/362: wa kadha qala Ibn Ishaq: who?", "Ibn Sirin", "Ikrimah", "Al-Asma'i"],
    expert: ["Besides al-Waqidi, who reports Hudhayfah and Ammar as brothers?", "Ibn Sa'd", "Az-Zuhri", "Al-Hasan"],
    superHard: ["The author of the famous Sirah who said the same?", "Musa ibn Uqbah", "Abu Ishaq", "Ash-Sha'bi"],
    extreme: ["Which historian matched al-Waqidi's report?", "At-Tabari", "Ibn Kathir", "Al-Bukhari"]
  },
  "Which brother of Hudhayfah was at Uhud?": {
    answer: "Safwan ibn al-Yaman",
    harder: ["Siyar 2/369: shahida akhuhu Safwan Uhudan: who?", "Sa'd ibn al-Yaman", "Zayd ibn al-Yaman", "Amr ibn al-Yaman"],
    expert: ["Ibn Sa'd ends Hudhayfah's life naming which brother?", "Abdullah ibn al-Yaman", "Khalid ibn al-Yaman", "Malik ibn al-Yaman"],
    superHard: ["Another son of al-Yaman who fought at Uhud?", "Harith ibn al-Yaman", "Ubayd ibn al-Yaman", "Qays ibn al-Yaman"],
    extreme: ["Al-Yaman had two sons at Uhud: Hudhayfah and?", "Jabir ibn al-Yaman", "Hisham ibn al-Yaman", "Rafi ibn al-Yaman"]
  },
  "Who met Hudhayfah and his father on the road?": {
    answer: "Abu Jahl",
    harder: ["Siyar 2/363: fa-laqiyahum Abu Jahl: who?", "Abu Lahab", "Umayyah ibn Khalaf", "Utbah ibn Rabi'ah"],
    expert: ["Which Quraysh leader asked them: where to?", "Abu Sufyan", "Al-Walid ibn al-Mughirah", "Suhayl ibn Amr"],
    superHard: ["Before Badr, who stopped al-Yaman and his son?", "Ikrimah ibn Abi Jahl", "Safwan ibn Umayyah", "Amr ibn al-As"],
    extreme: ["The man who said: you came only to help Muhammad?", "An-Nadr ibn al-Harith", "Ubayy ibn Khalaf", "Shaybah ibn Rabi'ah"]
  },
  "What did Abu Jahl accuse them of?": {
    answer: "Coming to help Muhammad",
    harder: ["Siyar 2/363: ma ji'tum illa li-tumiddu Muhammadan: what?", "Stealing camels", "Spying on Makkah", "Running from debts"],
    expert: ["Abu Jahl said they had only come to do what?", "Trade in Makkah", "Visit the Ka'bah", "Fight Abu Sufyan"],
    superHard: ["Why did Abu Jahl take a promise from them?", "They owed him money", "They insulted his gods", "They hid a slave"],
    extreme: ["Abu Jahl suspected Hudhayfah and his father of?", "Going to Yemen", "Carrying letters to Rome", "Leaving Islam"]
  },
  "After the promise, whom did they go to and tell?": {
    answer: "The Messenger of Allah ﷺ",
    harder: ["Siyar 2/363: fa-atayaa Rasul Allah fa-akhbarahu: whom?", "Abu Sufyan", "Their tribe in Yemen", "No one at all"],
    expert: ["Released by Quraysh, Hudhayfah and his father reported to?", "Abu Bakr", "Sa'd ibn Mu'adh", "Hamzah"],
    superHard: ["Who heard of the promise and said: we will keep it?", "Umar", "Ali", "Abu Ubaydah"],
    extreme: ["They told the promise straight away to?", "The Ansar of Abd al-Ashhal", "The people of Abs", "The Jews of Madinah"]
  },
  "What did the Prophet ﷺ tell Hudhayfah in secret?": {
    answer: "The names of the hypocrites",
    harder: ["Siyar 2/364: asarra ilayhi asma' al-munafiqin: what?", "The day of the Hour", "Where treasure was buried", "The next caliph's name"],
    expert: ["The secret that made Hudhayfah the keeper of the secret?", "The names of the angels", "The greatest name of Allah", "The date of Badr"],
    superHard: ["What did only Hudhayfah know about some men?", "Their debts", "Their ages", "Their tribes"],
    extreme: ["He ﷺ entrusted Hudhayfah alone with?", "The keys of the Ka'bah", "The war treasury", "The camels of charity"]
  },
  "Who pressed Hudhayfah: am I one of the hypocrites?": {
    answer: "Umar",
    harder: ["Siyar 2/364: nashadahu Umar: a-ana min al-munafiqin?: who?", "Uthman", "Abu Musa", "Mu'adh"],
    expert: ["Which caliph feared for himself and asked Hudhayfah?", "Abu Bakr", "Ali", "Uthman"],
    superHard: ["Who begged Hudhayfah by Allah to tell if he was one?", "Sa'd ibn Abi Waqqas", "Abdur-Rahman ibn Awf", "Talhah"],
    extreme: ["The man promised Paradise who still feared hypocrisy?", "Az-Zubayr", "Abu Ubaydah", "Sa'id ibn Zayd"]
  },
  "How did Hudhayfah answer Umar?": {
    answer: "No, and I vouch for no one after you",
    harder: ["Siyar 2/364: la, wa la uzakki ahadan ba'dak: what?", "I cannot say", "Ask the Prophet ﷺ", "Yes, sadly"],
    expert: ["Hudhayfah kept the secret but told Umar?", "Only Allah knows", "Pray more", "Wait until later"],
    superHard: ["Hudhayfah's reply that cleared Umar but kept the rest?", "You are the best of men", "Leave me alone", "Ask Ali"],
    extreme: ["How did Hudhayfah stop others asking the same?", "He left Madinah", "He wrote a list", "He told everyone"]
  },
  "Hudhayfah also learned from him ﷺ the trials to come in the Ummah.": {
    answer: "True",
    harder: "Siyar 2/364: wa dabata anhu al-fitan al-ka'inah fi al-ummah.",
    expert: "Hudhayfah carefully kept what he ﷺ said about trials to come.",
    superHard: "Beside the hypocrites' names, Hudhayfah learned of coming trials.",
    extreme: "Adh-Dhahabi: Hudhayfah preserved the trials that would happen in the Ummah."
  },
  "How did Hudhayfah define hypocrisy?": {
    answer: "Speaking of Islam and not acting on it",
    harder: ["Siyar 2/363: an tatakallama bil-Islam wa la ta'mala bihi: what?", "Praying too long", "Living far from Madinah", "Asking many questions"],
    expert: ["Asked: what is nifaq?, the keeper of the secret said?", "Missing one prayer", "Being poor", "Leaving one's tribe"],
    superHard: ["What makes words of Islam into hypocrisy, said Hudhayfah?", "Saying them loudly", "Saying them in Arabic", "Saying them often"],
    extreme: ["Hudhayfah's short answer about nifaq was?", "Hating poetry", "Loving the world", "Fearing battle"]
  },
  "Who said Hudhayfah knew the hypocrites?": {
    answer: "Ali",
    harder: ["Siyar 2/363: Ali was asked about Hudhayfah: who answered?", "Abu Bakr", "Khalid", "Anas"],
    expert: ["Who said: ask Hudhayfah, you will find him knowing?", "Ibn Mas'ud", "Ubayy", "Salman"],
    superHard: ["Which Companion praised Hudhayfah's knowledge of hard matters?", "Bilal", "Ammar", "Abu Dharr"],
    extreme: ["Zadhan reports who described Hudhayfah?", "Abu Musa", "Ibn Abbas", "Zayd ibn Thabit"]
  },
  "What did Ali say Hudhayfah asked about?": {
    answer: "The hardest matters",
    harder: ["Siyar 2/363: sa'ala an al-mu'dilat: what?", "Prices in the market", "Old poems", "Family trees"],
    expert: ["Ali: Hudhayfah knew the hypocrites and asked about?", "Easy matters", "Horses", "Weather"],
    superHard: ["What would you find Hudhayfah knowing, said Ali?", "Lineages", "Travel routes", "Arabic grammar"],
    extreme: ["Hudhayfah's questions, in Ali's words, were about?", "Trade deals", "Dreams", "Recipes"]
  },
  "Saying the right words is enough, even without acting on them.": {
    answer: "False",
    harder: "Siyar 2/363: Hudhayfah said nifaq is speaking of Islam while acting on it.",
    expert: "For Hudhayfah, words of Islam without deeds are enough.",
    superHard: "Hudhayfah taught that deeds do not matter if the words are right.",
    extreme: "The keeper of the secret said speaking Islam alone is faith complete."
  },
  "In his talk, how far ahead did the Prophet ﷺ speak?": {
    answer: "Until the Hour",
    harder: ["Bukhari 6604: everything that would happen till when?", "Until the next Ramadan", "Until Khaybar", "Until the end of that year"],
    expert: ["He ﷺ left nothing out, up to what point?", "Until his own death", "Until the conquest of Makkah", "Until Umar's death"],
    superHard: ["Hudhayfah: the speech covered events until?", "Until the next Hajj", "Until Badr", "Until the fall of Persia"],
    extreme: ["The talk Hudhayfah remembered reached as far as?", "Until the hijrah", "Until Uhud", "Until the caliphate ended"]
  },
  "What did the listeners do with that talk?": {
    answer: "Some kept it and some forgot",
    harder: ["Bukhari 6604: some of us stored it, and the rest?", "All wrote it down", "All forgot it", "No one heard it"],
    expert: ["Siyar 2/365: hafizahu man hafizahu: what happened?", "All learned it by heart", "They argued over it", "They hid it"],
    superHard: ["How was that long talk remembered?", "Hudhayfah wrote it all", "Umar kept a copy", "It was carved on stone"],
    extreme: ["After he ﷺ spoke of the future, the people?", "Asked him to repeat", "Left the mosque", "Laughed"]
  },
  "How did Hudhayfah recognize events when they came?": {
    answer: "Like a man seeing someone who was away",
    harder: ["Bukhari 6604: as a man recognizes another who was absent: how?", "Like reading a book", "Like a dream", "He never did"],
    expert: ["When forgotten events happened, Hudhayfah?", "Asked Umar", "Looked in a scroll", "Ignored them"],
    superHard: ["Hudhayfah's picture for remembering the foretold events?", "Like rain after drought", "Like seeing a new moon", "Like hearing a poem"],
    extreme: ["How did the forgotten parts come back to him?", "By studying", "In his sleep", "Through Ammar"]
  },
  "Hudhayfah said he was the most knowing of people about trials until the Hour.": {
    answer: "True",
    harder: "Siyar 2/365: inni la-a'lamu an-nas bi-kulli fitnah.",
    expert: "By Allah, Hudhayfah said, he knew best every trial before the Hour.",
    superHard: "Hudhayfah swore he knew the trials between him and the Hour best.",
    extreme: "Abu Idris heard Hudhayfah claim the most knowledge of coming trials."
  },
  "How did adh-Dhahabi say the Prophet ﷺ spoke?": {
    answer: "Slowly, explaining his words",
    harder: ["Siyar 2/366: yurattilu kalamahu wa yufassiruhu: how?", "Very fast", "Only in poems", "In a whisper"],
    expert: ["Why could much be said in one sitting, says adh-Dhahabi?", "He ﷺ spoke all night", "He ﷺ wrote it", "He ﷺ used signs"],
    superHard: ["Adh-Dhahabi on the manner of his ﷺ speech?", "Short and quick", "Loud and fast", "Only with gestures"],
    extreme: ["His ﷺ speaking style, in adh-Dhahabi's note?", "Hard to follow", "Always in rhyme", "Without pauses"]
  },
  "What did he ﷺ mention in that one sitting, says adh-Dhahabi?": {
    answer: "The greatest events",
    harder: ["Siyar 2/366: fa-dhakara akbar al-kawa'in: what?", "Every small event", "Only the prices", "Only names of kings"],
    expert: ["Adh-Dhahabi explains the talk covered?", "Only Madinah", "Every person's name", "The weather"],
    superHard: ["What fits in a booklet, per adh-Dhahabi?", "All of history", "Every battle", "All rulings"],
    extreme: ["Adh-Dhahabi limits the sitting's content to?", "The small details", "Only good news", "The life of Musa"]
  },
  "Could all events be told in a year, says adh-Dhahabi?": {
    answer: "No, not even in years",
    harder: ["Siyar 2/366: lama tahayya'a ... fi sanah, bal wa la fi a'wam: could they?", "Yes, in a day", "Yes, in a month", "Yes, in a year"],
    expert: ["Adh-Dhahabi: most of what will happen could be told?", "In one hour", "In one sitting", "In one week"],
    superHard: ["How long would telling everything take, says adh-Dhahabi?", "A single night", "Ten days", "One Ramadan"],
    extreme: ["Adh-Dhahabi says the full future could fit?", "In a booklet", "In a sermon", "In a letter"]
  },
  "What did the Prophet ﷺ hold to show Hudhayfah?": {
    answer: "The muscle of his calf",
    harder: ["Tirmidhi 1783: he took hold of the calf of my shin: what?", "His hand", "His shoulder", "His turban"],
    expert: ["Siyar 2/365: bi-adalati saqi: what did he ﷺ grasp?", "His ankle", "His knee", "His belt"],
    superHard: ["To teach the izar, he ﷺ took hold of Hudhayfah's?", "Wrist", "Elbow", "Collar"],
    extreme: ["Where did he ﷺ point, saying: the izar goes here?", "The waist", "The thigh", "The foot"]
  },
  "Where does the izar have no right to be?": {
    answer: "Below the ankles",
    harder: ["Siyar 2/365: fima asfal min al-ka'bayn: where?", "Below the knees", "Above the calf", "On the shoulders"],
    expert: ["Tirmidhi 1783: the izar has no right on what?", "The knees", "The waist", "The calves"],
    superHard: ["If you refuse the calf, then lower, but never?", "Above the knees", "Over the head", "Around the neck"],
    extreme: ["The limit he ﷺ set for the izar was?", "Above the waist", "At the thigh", "On the arms"]
  },
  "The izar could be a little lower than the calf.": {
    answer: "True",
    harder: "Siyar 2/365: fa-in abayta fa-asfal: lower than the calf is allowed.",
    expert: "Tirmidhi 1783: if you must, lower it, but not on the ankles.",
    superHard: "He ﷺ allowed the izar below the calf, above the ankles.",
    extreme: "Hudhayfah learned the izar may come down from the calf."
  },
  "Which city did Hudhayfah govern for Umar?": {
    answer: "Al-Mada'in",
    harder: ["Siyar 2/364: wa wuliya imrat al-Mada'in: which city?", "Basra", "Damascus", "Makkah"],
    expert: ["Hudhayfah stayed governor of which city until after Uthman?", "Kufa", "Hims", "Egypt"],
    superHard: ["Umar's letter of appointment for Hudhayfah was for?", "Yemen", "Bahrain", "Ta'if"],
    extreme: ["The old Persian capital Hudhayfah ruled?", "Isfahan", "Rayy", "Nahawand"]
  },
  "What did Umar's letter tell the people of al-Mada'in?": {
    answer: "Listen to him, obey, give what he asks",
    harder: ["Siyar 2/363: isma'u lahu wa ati'u: what?", "Pay him double tax", "Build him a palace", "Send him to war"],
    expert: ["Ibn Sirin: in Hudhayfah's letter Umar wrote?", "Watch him closely", "Fear him", "Send me his reports"],
    superHard: ["Umar's order to the people about Hudhayfah?", "Keep him away", "Ask him no questions", "Pay him a salary"],
    extreme: ["The letter Hudhayfah read to al-Mada'in said?", "Choose your own ruler", "Obey the dihqans", "Leave the city"]
  },
  "What was in Hudhayfah's hand when he arrived?": {
    answer: "A loaf and a bone of meat",
    harder: ["Siyar 2/363: wa bi-yadihi raghif wa arq min lahm: what?", "A sword", "A bag of gold", "A scroll of poems"],
    expert: ["Talhah: Hudhayfah came to al-Mada'in holding?", "A spear", "A Quran", "A whip"],
    superHard: ["The chiefs met their new governor holding?", "A crown", "A banner", "A lamp"],
    extreme: ["How did Hudhayfah arrive at al-Mada'in?", "On a horse with gold", "In a carriage", "With an army"]
  },
  "What did he ask from the people of al-Mada'in?": {
    answer: "Food for him and straw for his donkey",
    harder: ["Siyar 2/366: ta'aman akuluhu wa alafa himari: what?", "A palace", "Gold and silk", "A hundred servants"],
    expert: ["Told: ask whatever you wish, Hudhayfah asked?", "Land", "A big salary", "Horses"],
    superHard: ["As long as he stayed, Hudhayfah wanted only?", "Silver cups", "Guards", "A new house"],
    extreme: ["The governor's only request from al-Mada'in?", "Their taxes doubled", "A wife", "Fine clothes"]
  },
  "Why did Umar hug Hudhayfah on the road?": {
    answer: "He came back as he had left",
    harder: ["Siyar 2/366: ala al-hal allati kharaja alayha: why?", "He brought back gold", "He won a battle", "He had been ill"],
    expert: ["Umar waited in hiding to see Hudhayfah's?", "Army", "Gifts", "New house"],
    superHard: ["What pleased Umar when Hudhayfah returned?", "He was rich", "He was fat", "He had servants"],
    extreme: ["Umar embraced him on seeing he was?", "Dressed in silk", "Riding a horse", "Very tired"]
  },
  "What did Umar say as he hugged Hudhayfah?": {
    answer: "You are my brother and I am yours",
    harder: ["Siyar 2/366: anta akhi wa ana akhuk: what?", "You are dismissed", "Where is the money?", "Go back at once"],
    expert: ["Umar's words to his returning governor?", "Well done, take a reward", "You took too long", "Show me your accounts"],
    superHard: ["Umar, seeing Hudhayfah unchanged, said?", "You are my son", "You are my teacher", "You are free"],
    extreme: ["What brotherly words did Umar give Hudhayfah?", "May Allah reward you", "Rest now", "Be my judge"]
  },
  "Ikrimah: riding with both legs on one side is how whom rode?": {
    answer: "The prophets",
    harder: ["Siyar 2/366: huwa rukub al-anbiya': whose way?", "The kings", "The merchants", "The poets"],
    expert: ["Hudhayfah rode with his legs down one side like?", "The soldiers", "The Bedouins", "The Persians"],
    superHard: ["Ikrimah called that way of riding the riding of?", "Women", "Children", "Shepherds"],
    extreme: ["Sitting sideways on the donkey was the way of?", "The chiefs", "The Romans", "The old"]
  },
  "How often did Hudhayfah come from al-Mada'in to Kufa?": {
    answer: "Every Friday",
    harder: ["Siyar 2/366: kulla jumu'ah: how often?", "Once a year", "Every Ramadan", "Never"],
    expert: ["Abu Ishaq: Hudhayfah travelled to Kufa?", "Every month", "Every Eid", "Every day"],
    superHard: ["Abu Bakr ibn Ayyash asked: is it possible? About going?", "Every morning", "Twice a year", "Every Hajj"],
    extreme: ["Hudhayfah's weekly trip was on which day?", "Every Monday", "Every Thursday", "Every Saturday"]
  },
  "How could he travel so far each week?": {
    answer: "He had a fine mule",
    harder: ["Siyar 2/366: kanat lahu baghlah farihah: how?", "He had a ship", "He ran on foot", "He rode an elephant"],
    expert: ["Abu Ishaq explained the trips: Hudhayfah owned?", "A fast camel", "A chariot", "A boat"],
    superHard: ["What animal made his weekly journey possible?", "A strong horse", "A donkey", "A pair of camels"],
    extreme: ["How did Hudhayfah cover the road to Kufa each week?", "Others carried him", "He moved to Kufa", "By river"]
  },
  "Which city was conquered by force at Hudhayfah's hands?": {
    answer: "Dinawar",
    harder: ["Siyar 2/364: fath ad-Dinawar anwatan: which?", "Damascus", "Jerusalem", "Alexandria"],
    expert: ["Adh-Dhahabi: by force, at Hudhayfah's hand, fell?", "Basra", "Hims", "Ctesiphon"],
    superHard: ["Which Persian city did Hudhayfah take by force?", "Shiraz", "Tabriz", "Merv"],
    extreme: ["Among his virtues, the conquest of?", "Kufa", "Mosul", "Antioch"]
  },
  "Whose names did the Prophet ﷺ ask to be written?": {
    answer: "All who said they were Muslim",
    harder: ["Siyar 2/367: man talaffaza bil-Islam: whose?", "Only the rich", "Only the Ansar", "Only the scholars"],
    expert: ["Bukhari 3060: list the names of whom?", "Only the fighters", "Only the Muhajirun", "Only the people of Badr"],
    superHard: ["What did the count include?", "Only the leaders", "Only the elders", "Only the young"],
    extreme: ["He ﷺ said: write for me everyone who?", "Owns a horse", "Can read", "Lives in Madinah"]
  },
  "How many did they write down?": {
    answer: "1,500",
    harder: ["Siyar 2/367: alfan wa khamsa mi'ah: how many?", "300", "700", "10,000"],
    expert: ["Bukhari 3060: we listed how many men?", "313", "1,000", "3,000"],
    superHard: ["The Muslims counted were how many?", "500", "2,000", "12,000"],
    extreme: ["The number that made them ask: should we fear?", "1,400", "600", "40"]
  },
  "What did they wonder after the count?": {
    answer: "Should we fear when we are 1,500?",
    harder: ["Bukhari 3060: a-nakhafu wa nahnu alf wa khams mi'ah: what?", "Who will lead us?", "Where shall we live?", "When is Ramadan?"],
    expert: ["Counting 1,500, what did the Muslims ask?", "Shall we move to Makkah?", "Shall we split up?", "Shall we count again?"],
    superHard: ["After hearing the number, the Muslims asked?", "Is it enough for Badr?", "Where are the rest?", "Can we stop counting?"],
    extreme: ["Proud of their number, the Muslims asked?", "Who counts next?", "Can we go home?", "Where is the enemy?"]
  },
  "Who asked Hudhayfah to tell what he heard?": {
    answer: "Uqbah ibn Amr",
    harder: ["Bukhari 3450: Uqbah said to Hudhayfah: tell us: who?", "Umar", "Abu Hurairah", "Anas"],
    expert: ["Rib'i: who asked Hudhayfah about the Dajjal hadith?", "Ibn Mas'ud", "Abu Musa", "Salman"],
    superHard: ["Abu Mas'ud al-Badri's name, who asked Hudhayfah?", "Ammar ibn Yasir", "Sa'd ibn Mu'adh", "Jabir ibn Abdullah"],
    extreme: ["Which Companion said: won't you tell us what you heard?", "Abu Ayyub", "Zayd ibn Thabit", "Ubayy ibn Ka'b"]
  },
  "What two things will the Dajjal bring?": {
    answer: "Fire and water",
    harder: ["Bukhari 3450: the Dajjal will have what with him?", "Gold and silver", "Bread and dates", "Swords and shields"],
    expert: ["Hudhayfah warned the Dajjal comes with?", "Rain and wind", "Sun and moon", "Gardens and rivers of milk"],
    superHard: ["What two things will confuse people with the Dajjal?", "Day and night", "Stars and clouds", "Snow and sand"],
    extreme: ["The Dajjal's two signs in Hudhayfah's hadith?", "Horses and camels", "Books and pens", "Light and smoke"]
  },
  "Which one should a believer go into?": {
    answer: "What looks like fire",
    harder: ["Bukhari 3450: fall into which, for it is cold water?", "What looks like water", "Neither of them", "Both of them"],
    expert: ["The safe choice before the Dajjal is?", "Run from both", "Drink his water", "Take his gifts"],
    superHard: ["Hudhayfah: whoever meets the Dajjal should step into?", "His river", "His garden", "His shade"],
    extreme: ["What will really be fresh cold water?", "The Dajjal's river", "The rain", "A well"]
  },
  "What looks like cold water with the Dajjal is really safe.": {
    answer: "False",
    harder: "Bukhari 3450: the Dajjal's water is cool and safe to drink.",
    expert: "Hudhayfah said to drink the Dajjal's water, not his fire.",
    superHard: "What people think is cold water with the Dajjal is really cold water.",
    extreme: "The believer should go into the Dajjal's water to stay safe."
  },
  "Why did Hudhayfah's mother scold him?": {
    answer: "He had not seen the Prophet ﷺ for a while",
    harder: ["Tirmidhi 3781: she asked: when did you last see him?: why the scolding?", "He came home late", "He lost his money", "He missed a meal"],
    expert: ["Hudhayfah's mother rebuked him for?", "Not praying", "Not visiting her", "Not working"],
    superHard: ["What answer made his mother rebuke him?", "I forgot to eat", "I spent our money", "I lost a sheep"],
    extreme: ["She grew angry because her son?", "Moved to Kufa", "Missed Jumu'ah", "Did not marry"]
  },
  "Which prayer did Hudhayfah go to pray with him ﷺ?": {
    answer: "Maghrib",
    harder: ["Tirmidhi 3781: so that I may pray what with him?", "Fajr", "Dhuhr", "Asr"],
    expert: ["Before staying on till Isha, Hudhayfah prayed which with him ﷺ?", "Fajr", "Dhuhr", "Asr"],
    superHard: ["The prayer at sunset Hudhayfah joined was?", "Isha", "Duha", "Witr"],
    extreme: ["Hudhayfah came to pray which prayer, then stayed till Isha?", "Jumu'ah", "Tahajjud", "Eid"]
  },
  "What did he ﷺ pray for, for Hudhayfah?": {
    answer: "Forgiveness for him and his mother",
    harder: ["Tirmidhi 3781: may Allah forgive you and whom?", "Wealth for him", "A long life", "Victory in battle"],
    expert: ["Hearing Hudhayfah's voice, he ﷺ asked for?", "Rain for Madinah", "Knowledge for him", "Children for him"],
    superHard: ["His ﷺ dua when Hudhayfah came at night?", "Strength for battle", "A good wife", "Safety on travel"],
    extreme: ["What did Hudhayfah's mother gain from his visit?", "A gift", "A house", "A servant"]
  },
  "Hudhayfah wanted the Prophet ﷺ to ask forgiveness for his mother too.": {
    answer: "True",
    harder: "Tirmidhi 3781: and ask him to seek forgiveness for you and me.",
    expert: "Hudhayfah told his mother he would ask him ﷺ to pray for both of them.",
    superHard: "Hudhayfah's plan: pray Maghrib with him ﷺ and ask forgiveness for her too.",
    extreme: "Hudhayfah included his mother in the forgiveness he asked for."
  },
  "What did Hudhayfah say three times before his last dawn?": {
    answer: "I seek refuge from a morning to the Fire",
    harder: ["Siyar 2/368: a'udhu billah min sabah ila an-nar: what?", "Bring me my sword", "Call my sons", "Read me poetry"],
    expert: ["Abu Mas'ud: at the last suhur, Hudhayfah repeated?", "Give my wealth away", "Bury me in Madinah", "Forgive my enemies"],
    superHard: ["Hudhayfah's words before dawn on his last night?", "Open the door", "Light the lamp", "I am thirsty"],
    extreme: ["Three times, near death, Hudhayfah said?", "The Hour is near", "Where is Umar?", "I have no debt"]
  },
  "What did Hudhayfah ask to be bought for his shroud?": {
    answer: "Two white garments",
    harder: ["Siyar 2/368: ishtaru li thawbayn abyadayn: what?", "A silk robe", "A green cloak", "A costly robe"],
    expert: ["Silah: refusing the robe, Hudhayfah wanted?", "One black cloth", "Three yellow cloths", "His old armour"],
    superHard: ["He said they would soon be swapped for better. What?", "His turban", "His sandals", "His ring"],
    extreme: ["Hudhayfah's simple shroud was?", "Red cloth", "A Yemeni cloak", "Wool from Abs"]
  },
  "How much did the robe he refused cost?": {
    answer: "Three hundred",
    harder: ["Siyar 2/369: hullah thamanuha thalath mi'ah: how much?", "Thirty", "Three thousand", "Ten"],
    expert: ["The fine robe brought for his shroud cost?", "One hundred", "Five hundred", "Forty"],
    superHard: ["They brought a hullah worth?", "Two hundred", "One thousand", "Fifty"],
    extreme: ["Hudhayfah said no to a shroud priced at?", "Six hundred", "Seventy", "Twenty"]
  },
  "Who told what Hudhayfah said at his death?": {
    answer: "Abu Mas'ud al-Ansari",
    harder: ["Siyar 2/368: an-Nazzal asked Abu Mas'ud: who told?", "Ibn Abbas", "Abu Hurairah", "Ibn Umar"],
    expert: ["Which Badri Companion reported Hudhayfah's last words?", "Ammar ibn Yasir", "Abu Musa", "Salman"],
    superHard: ["An-Nazzal ibn Sabrah heard Hudhayfah's last words from?", "Ali", "Sa'd", "Jabir"],
    extreme: ["Uqbah ibn Amr, who told Hudhayfah's last words, is known as?", "Abu Talhah", "Abu Ayyub", "Abu Sa'id"]
  },
  "In which city did Hudhayfah die?": {
    answer: "Al-Mada'in",
    harder: ["Siyar 2/366: mata Hudhayfah bil-Mada'in: where?", "Madinah", "Kufa", "Makkah"],
    expert: ["Ibn Sa'd: Hudhayfah died after Uthman in?", "Basra", "Damascus", "Jerusalem"],
    superHard: ["The governor died in the city he ruled. Which?", "Hims", "Egypt", "Yemen"],
    extreme: ["Where did the keeper of the secret die, an old man?", "Ta'if", "Khaybar", "Dinawar"]
  },
  "How long after Uthman did Hudhayfah die?": {
    answer: "Forty nights",
    harder: ["Siyar 2/364: ba'da Uthman bi-arba'in laylah: how long?", "Forty years", "Four days", "Ten years"],
    expert: ["Hudhayfah outlived Uthman by only?", "Forty months", "Seven years", "One year"],
    superHard: ["Between Uthman's death and Hudhayfah's passed?", "Four nights", "Four hundred days", "Fourteen years"],
    extreme: ["Hudhayfah stayed in al-Mada'in until his death, after Uthman by?", "Two years", "Three days", "Twenty years"]
  },
  "In which year after the Hijrah did Hudhayfah die?": {
    answer: "36",
    harder: ["Siyar 2/366: sanat sitt wa thalathin: which year?", "11", "23", "60"],
    expert: ["Hudhayfah died an old man in the year?", "30", "40", "50"],
    superHard: ["The year Hudhayfah died in al-Mada'in?", "35", "38", "24"],
    extreme: ["Forty nights after Uthman puts Hudhayfah's death in?", "33", "45", "20"]
  },
  "Hudhayfah left children after him.": {
    answer: "True",
    harder: "Siyar 2/369: Ibn Sa'd: wa lahu aqib: he left children.",
    expert: "Ibn Sa'd says Hudhayfah had descendants after him.",
    superHard: "Hudhayfah's line went on after his death in al-Mada'in.",
    extreme: "Ibn Sa'd notes Hudhayfah died leaving offspring."
  },
  "How many of Hudhayfah's hadith are in both al-Bukhari and Muslim?": {
    answer: "12",
    harder: ["Siyar 2/361: ithna ashar hadithan in both: how many?", "2", "40", "100"],
    expert: ["Hudhayfah's hadith agreed on by both Sahihs number?", "10", "20", "25"],
    superHard: ["In the two Sahihs together, Hudhayfah has?", "7", "15", "30"],
    extreme: ["Adh-Dhahabi: shared by al-Bukhari and Muslim, Hudhayfah's count?", "5", "8", "17"]
  },
  "How many of Hudhayfah's hadith are in Muslim alone?": {
    answer: "17",
    harder: ["Siyar 2/361: wa fi Muslim sab'ata ashar: how many?", "7", "8", "70"],
    expert: ["Hudhayfah's hadith only Muslim has number?", "12", "27", "10"],
    superHard: ["In Muslim alone Hudhayfah has?", "15", "19", "5"],
    extreme: ["The Muslim-only count for Hudhayfah is?", "11", "9", "21"]
  },
  "How many of Hudhayfah's hadith are in al-Bukhari alone?": {
    answer: "8",
    harder: ["Siyar 2/361: wa fi al-Bukhari thamaniyah: how many?", "17", "3", "30"],
    expert: ["Hudhayfah's hadith only al-Bukhari has number?", "12", "6", "20"],
    superHard: ["In al-Bukhari alone Hudhayfah has?", "5", "10", "15"],
    extreme: ["The Bukhari-only count for Hudhayfah?", "9", "4", "18"]
  },
  "Which of these narrated from Hudhayfah?": {
    answer: "Abu Wa'il",
    harder: ["Siyar 2/361: haddatha anhu Abu Wa'il: who?", "Al-Asma'i", "Al-Waqidi", "Ibn Ishaq"],
    expert: ["Shaqiq ibn Salamah, a student of Hudhayfah, is known as?", "Abu Hanifah", "Abu Yusuf", "Abu Nu'aym"],
    superHard: ["A Kufan student who took Hudhayfah's hadith?", "Malik ibn Anas", "Ash-Shafi'i", "Ahmad ibn Hanbal"],
    extreme: ["First in adh-Dhahabi's list of Hudhayfah's students?", "Al-Bukhari", "Ibn Sa'd", "Al-Hakim"]
  }
};
