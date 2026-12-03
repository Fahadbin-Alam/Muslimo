import type { View } from "react-native";
import { SHARE_CARD_LINK } from "./lessonShare";
import { shareCertificate, shareLesson, shareRamadanDay } from "./shareApp";

// The web preview can't turn a card into a picture, so it shares the text invite (shareCard.native.ts on phones).
export function shareRamadanCard(_card: View | null, day: number, streak: number) {
  return shareRamadanDay(day, streak);
}

export function shareCertificateCard(_card: View | null, title: string) {
  return shareCertificate(title);
}

export function shareLessonCard(_card: View | null, title: string) {
  return shareLesson(title, SHARE_CARD_LINK);
}
