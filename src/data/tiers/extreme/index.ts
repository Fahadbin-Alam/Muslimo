import type { TierVersion } from "../../questionTiers";
import { FOUNDATION_EXTREME } from "./foundationExtreme";
import { PRAYER_EXTREME } from "./prayerExtreme";
import { RAMADAN_EXTREME } from "./ramadanExtreme";
import { FASTING_EXTREME } from "./fastingExtreme";
import { EID_EXTREME } from "./eidExtreme";
import { READARABIC_EXTREME } from "./readArabicExtreme";
import { HAJJ_EXTREME } from "./hajjExtreme";
import { INTRO_EXTREME } from "./introExtreme";
import { WOMEN_EXTREME } from "./womenExtreme";
import { MARRIAGE_EXTREME } from "./marriageExtreme";
import { HADITH_EXTREME } from "./hadithExtreme";
import { AQIDAH_EXTREME } from "./aqidahExtreme";
import { DUAS_EXTREME } from "./duasExtreme";
import { AKHIRAH_EXTREME } from "./akhirahExtreme";
import { SCHOLARS_EXTREME } from "./scholarsExtreme";
import { MANNERS_EXTREME } from "./mannersExtreme";
import { PROPHETS_EXTREME } from "./prophetsExtreme";
import { SAHIHAYN_EXTREME } from "./sahihaynExtreme";
import { SAHABAH_EXTREME } from "./sahabahExtreme";
import { QURAN1_EXTREME } from "./quran1Extreme";
import { QURAN2_EXTREME } from "./quran2Extreme";
import { QURAN3_EXTREME } from "./quran3Extreme";
import { QURAN4_EXTREME } from "./quran4Extreme";
import { QURAN5_EXTREME } from "./quran5Extreme";
import { QURAN6_EXTREME } from "./quran6Extreme";
import { QURAN7_EXTREME } from "./quran7Extreme";
import { QURAN8_EXTREME } from "./quran8Extreme";
import { QURAN9_EXTREME } from "./quran9Extreme";
import { QURAN10_EXTREME } from "./quran10Extreme";
import { QURAN11_EXTREME } from "./quran11Extreme";
import { QURAN12_EXTREME } from "./quran12Extreme";
import { QURAN13_EXTREME } from "./quran13Extreme";
import { QURAN14_EXTREME } from "./quran14Extreme";
import { QURAN15_EXTREME } from "./quran15Extreme";
import { QURAN16_EXTREME } from "./quran16Extreme";
import { QURAN17_EXTREME } from "./quran17Extreme";
import { QURAN18_EXTREME } from "./quran18Extreme";
import { QURAN19_EXTREME } from "./quran19Extreme";
import { QURAN20_EXTREME } from "./quran20Extreme";
import { ZAKAT_EXTREME } from "./zakatExtreme";

/**
 * Extremely hard (level 5) versions, keyed by the question's English prompt: same answer and same source as the
 * lesson's question, its deepest detail (a true/false keeps the same truth). Add each topic's file here.
 */
export const EXTREME_VERSIONS: Readonly<Record<string, TierVersion>> = {
  ...FOUNDATION_EXTREME,
  ...PRAYER_EXTREME,
  ...RAMADAN_EXTREME,
  ...FASTING_EXTREME,
  ...EID_EXTREME,
  ...READARABIC_EXTREME,
  ...ZAKAT_EXTREME,
  ...HAJJ_EXTREME,
  ...INTRO_EXTREME,
  ...WOMEN_EXTREME,
  ...MARRIAGE_EXTREME,
  ...HADITH_EXTREME,
  ...AQIDAH_EXTREME,
  ...DUAS_EXTREME,
  ...AKHIRAH_EXTREME,
  ...SCHOLARS_EXTREME,
  ...MANNERS_EXTREME,
  ...PROPHETS_EXTREME,
  ...SAHIHAYN_EXTREME,
  ...SAHABAH_EXTREME,
  ...QURAN1_EXTREME,
  ...QURAN2_EXTREME,
  ...QURAN3_EXTREME,
  ...QURAN4_EXTREME,
  ...QURAN5_EXTREME,
  ...QURAN6_EXTREME,
  ...QURAN7_EXTREME,
  ...QURAN8_EXTREME,
  ...QURAN9_EXTREME,
  ...QURAN10_EXTREME,
  ...QURAN11_EXTREME,
  ...QURAN12_EXTREME,
  ...QURAN13_EXTREME,
  ...QURAN14_EXTREME,
  ...QURAN15_EXTREME,
  ...QURAN16_EXTREME,
  ...QURAN17_EXTREME,
  ...QURAN18_EXTREME,
  ...QURAN19_EXTREME,
  ...QURAN20_EXTREME,
};
