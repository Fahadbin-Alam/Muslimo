import type { TierVersion } from "../../questionTiers";
import { FOUNDATION_SUPER } from "./foundationSuper";
import { PRAYER_SUPER } from "./prayerSuper";
import { RAMADAN_SUPER } from "./ramadanSuper";
import { FASTING_SUPER } from "./fastingSuper";
import { EID_SUPER } from "./eidSuper";
import { READARABIC_SUPER } from "./readArabicSuper";
import { HAJJ_SUPER } from "./hajjSuper";
import { INTRO_SUPER } from "./introSuper";
import { WOMEN_SUPER } from "./womenSuper";
import { MARRIAGE_SUPER } from "./marriageSuper";
import { HADITH_SUPER } from "./hadithSuper";
import { AQIDAH_SUPER } from "./aqidahSuper";
import { DUAS_SUPER } from "./duasSuper";
import { AKHIRAH_SUPER } from "./akhirahSuper";
import { SCHOLARS_SUPER } from "./scholarsSuper";
import { MANNERS_SUPER } from "./mannersSuper";
import { PROPHETS_SUPER } from "./prophetsSuper";
import { SAHIHAYN_SUPER } from "./sahihaynSuper";
import { SAHABAH_SUPER } from "./sahabahSuper";
import { QURAN1_SUPER } from "./quran1Super";
import { QURAN2_SUPER } from "./quran2Super";
import { QURAN3_SUPER } from "./quran3Super";
import { QURAN4_SUPER } from "./quran4Super";
import { QURAN5_SUPER } from "./quran5Super";
import { QURAN6_SUPER } from "./quran6Super";
import { QURAN7_SUPER } from "./quran7Super";
import { QURAN8_SUPER } from "./quran8Super";
import { QURAN9_SUPER } from "./quran9Super";
import { QURAN10_SUPER } from "./quran10Super";
import { QURAN11_SUPER } from "./quran11Super";
import { QURAN12_SUPER } from "./quran12Super";
import { QURAN13_SUPER } from "./quran13Super";
import { QURAN14_SUPER } from "./quran14Super";
import { QURAN15_SUPER } from "./quran15Super";
import { QURAN16_SUPER } from "./quran16Super";
import { QURAN17_SUPER } from "./quran17Super";
import { QURAN18_SUPER } from "./quran18Super";
import { QURAN19_SUPER } from "./quran19Super";
import { QURAN20_SUPER } from "./quran20Super";
import { ZAKAT_SUPER } from "./zakatSuper";

/**
 * Super hard (level 4) versions, keyed by the question's English prompt: same answer and same source as the lesson's
 * question, a deeper detail of it (a true/false keeps the same truth). Add each topic's file here.
 */
export const SUPER_HARD_VERSIONS: Readonly<Record<string, TierVersion>> = {
  ...FOUNDATION_SUPER,
  ...PRAYER_SUPER,
  ...RAMADAN_SUPER,
  ...FASTING_SUPER,
  ...EID_SUPER,
  ...READARABIC_SUPER,
  ...ZAKAT_SUPER,
  ...HAJJ_SUPER,
  ...INTRO_SUPER,
  ...WOMEN_SUPER,
  ...MARRIAGE_SUPER,
  ...HADITH_SUPER,
  ...AQIDAH_SUPER,
  ...DUAS_SUPER,
  ...AKHIRAH_SUPER,
  ...SCHOLARS_SUPER,
  ...MANNERS_SUPER,
  ...PROPHETS_SUPER,
  ...SAHIHAYN_SUPER,
  ...SAHABAH_SUPER,
  ...QURAN1_SUPER,
  ...QURAN2_SUPER,
  ...QURAN3_SUPER,
  ...QURAN4_SUPER,
  ...QURAN5_SUPER,
  ...QURAN6_SUPER,
  ...QURAN7_SUPER,
  ...QURAN8_SUPER,
  ...QURAN9_SUPER,
  ...QURAN10_SUPER,
  ...QURAN11_SUPER,
  ...QURAN12_SUPER,
  ...QURAN13_SUPER,
  ...QURAN14_SUPER,
  ...QURAN15_SUPER,
  ...QURAN16_SUPER,
  ...QURAN17_SUPER,
  ...QURAN18_SUPER,
  ...QURAN19_SUPER,
  ...QURAN20_SUPER,
};
