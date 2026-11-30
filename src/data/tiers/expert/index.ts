import type { TierVersion } from "../../questionTiers";
import { FOUNDATION_EXPERT } from "./foundationExpert";
import { PRAYER_EXPERT } from "./prayerExpert";
import { RAMADAN_EXPERT } from "./ramadanExpert";
import { FASTING_EXPERT } from "./fastingExpert";
import { EID_EXPERT } from "./eidExpert";
import { READ_ARABIC_EXPERT } from "./readArabicExpert";
import { ZAKAT_EXPERT } from "./zakatExpert";
import { HAJJ_EXPERT } from "./hajjExpert";
import { INTRO_EXPERT } from "./introExpert";
import { WOMEN_EXPERT } from "./womenExpert";
import { MARRIAGE_EXPERT } from "./marriageExpert";
import { HADITH_EXPERT } from "./hadithExpert";
import { AQIDAH_EXPERT } from "./aqidahExpert";
import { DUAS_EXPERT } from "./duasExpert";
import { AKHIRAH_EXPERT } from "./akhirahExpert";
import { SCHOLARS_EXPERT } from "./scholarsExpert";
import { MANNERS_EXPERT } from "./mannersExpert";
import { PROPHETS_EXPERT } from "./prophetsExpert";
import { SAHIHAYN_EXPERT } from "./sahihaynExpert";
import { SAHABAH_EXPERT } from "./sahabahExpert";
import { QURAN_EXPERT_1 } from "./quranExpert1";
import { QURAN_EXPERT_2 } from "./quranExpert2";
import { QURAN_EXPERT_3 } from "./quranExpert3";
import { QURAN_EXPERT_4 } from "./quranExpert4";
import { QURAN_EXPERT_5 } from "./quranExpert5";
import { QURAN_EXPERT_6 } from "./quranExpert6";
import { QURAN_EXPERT_7 } from "./quranExpert7";
import { QURAN_EXPERT_8 } from "./quranExpert8";
import { QURAN_EXPERT_9 } from "./quranExpert9";
import { QURAN_EXPERT_10 } from "./quranExpert10";
import { QURAN_EXPERT_11 } from "./quranExpert11";
import { QURAN_EXPERT_12 } from "./quranExpert12";
import { QURAN_EXPERT_13 } from "./quranExpert13";
import { QURAN_EXPERT_14 } from "./quranExpert14";
import { QURAN_EXPERT_15 } from "./quranExpert15";
import { QURAN_EXPERT_16 } from "./quranExpert16";
import { QURAN_EXPERT_17 } from "./quranExpert17";
import { QURAN_EXPERT_18 } from "./quranExpert18";
import { QURAN_EXPERT_19 } from "./quranExpert19";
import { QURAN_EXPERT_20 } from "./quranExpert20";

/**
 * Expert versions (tier 3), written after the Harder ones: keyed by the same English prompt, they ask the same answer
 * from a deeper detail of the same source. A 4-choice version is [prompt, w1, w2, w3]; a true/false one a statement
 * with the same truth. Each file is one topic batch.
 */
export const EXPERT_VERSIONS: Readonly<Record<string, TierVersion>> = {
  ...FOUNDATION_EXPERT,
  ...PRAYER_EXPERT,
  ...RAMADAN_EXPERT,
  ...FASTING_EXPERT,
  ...EID_EXPERT,
  ...READ_ARABIC_EXPERT,
  ...ZAKAT_EXPERT,
  ...HAJJ_EXPERT,
  ...INTRO_EXPERT,
  ...WOMEN_EXPERT,
  ...MARRIAGE_EXPERT,
  ...HADITH_EXPERT,
  ...AQIDAH_EXPERT,
  ...DUAS_EXPERT,
  ...AKHIRAH_EXPERT,
  ...SCHOLARS_EXPERT,
  ...MANNERS_EXPERT,
  ...PROPHETS_EXPERT,
  ...SAHIHAYN_EXPERT,
  ...SAHABAH_EXPERT,
  ...QURAN_EXPERT_1,
  ...QURAN_EXPERT_2,
  ...QURAN_EXPERT_3,
  ...QURAN_EXPERT_4,
  ...QURAN_EXPERT_5,
  ...QURAN_EXPERT_6,
  ...QURAN_EXPERT_7,
  ...QURAN_EXPERT_8,
  ...QURAN_EXPERT_9,
  ...QURAN_EXPERT_10,
  ...QURAN_EXPERT_11,
  ...QURAN_EXPERT_12,
  ...QURAN_EXPERT_13,
  ...QURAN_EXPERT_14,
  ...QURAN_EXPERT_15,
  ...QURAN_EXPERT_16,
  ...QURAN_EXPERT_17,
  ...QURAN_EXPERT_18,
  ...QURAN_EXPERT_19,
  ...QURAN_EXPERT_20,
};
