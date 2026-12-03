import React, { useRef } from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { SHARE_CARD_LINK, type LessonShareCard } from "../../services/lessonShare";
import { IOS_APP_LIVE } from "../../services/shareApp";
import { ArabicText, isArabicOnly, withHonorifics } from "../ArabicText";
import { Camel } from "../Camel";
import { GameButton } from "../GameButton";
import { Icon } from "../Icon";
import { PopIn } from "../PopIn";
import { Portal } from "../Portal";
import { QrCode } from "../QrCode";
import Svg, { Path } from "../svg";
import { Tappable } from "../Tappable";
import { colors, darken, fonts, lighten, radii, space, text } from "../theme";
import { formatNumber } from "../screens/FormattedCount";
import { useBackToClose } from "../screens/sheetParts";
import { t } from "../../i18n";

export type LessonSharePopProps = {
  visible: boolean;
  card: LessonShareCard;
  accent: string;
  /** Gets the card's face, to share as a picture (shareCard.native.ts). */
  onShare: (face: View | null) => void;
  onClose: () => void;
};

// Desert colors: warm sand behind, darker dunes along the bottom, as on the path's desert scenes.
const SAND = "#FBF1DC";
const SAND_EDGE = "#EBD3A6";
const DUNE_BACK = "#F1D9A8";
const DUNE_FRONT = "#E6C27F";
const SAND_INK = "#7A4A12";

/** Two dunes along the card's bottom edge. */
function Dunes() {
  return (
    <Svg width="100%" height={34} viewBox="0 0 300 34" preserveAspectRatio="none" style={styles.dunes}>
      <Path d="M0 20 C 50 4, 110 6, 160 18 S 260 8, 300 14 L 300 34 L 0 34 Z" fill={DUNE_BACK} />
      <Path d="M0 28 C 70 14, 120 18, 190 26 S 270 20, 300 24 L 300 34 L 0 34 Z" fill={DUNE_FRONT} />
    </Svg>
  );
}

/**
 * The share card after a lesson: what was learned (the ayah or narration word for word with its reference, or the
 * learn card's line with its source), the streak, and a QR code with Muslimo's counted link, on a desert card with
 * the camel. SHARE sends the card as a picture through the phone's share menu.
 */
export function LessonSharePop({ visible, card, accent, onShare, onClose }: LessonSharePopProps) {
  useBackToClose(visible, onClose);
  const face = useRef<View>(null);
  if (!visible) {
    return null;
  }
  const { body } = card;
  const arabic = body?.kind === "quote" && isArabicOnly(body.text);
  const store = Platform.OS === "ios" || IOS_APP_LIVE ? t("Learn Islam daily. Free on Google Play and the App Store.") : t("Learn Islam daily. Free on Google Play.");

  return (
    <Portal>
      <View style={styles.layer} testID="lesson-share-pop">
        <Tappable onPress={onClose} pressScale={1} style={StyleSheet.absoluteFill} accessibilityLabel={t("Close")}>
          <View style={[StyleSheet.absoluteFill, styles.backdrop]} />
        </Tappable>
        <PopIn style={styles.sheet}>
          <ScrollView bounces={false} contentContainerStyle={styles.scroll}>
            {/* The face is what gets shared as a picture, so it carries the app's name and where to get it. */}
            <View ref={face} collapsable={false} style={styles.face} testID="lesson-share-card">
              <View style={styles.head}>
                <Camel size={58} accent={accent} />
                <View style={styles.headWords}>
                  <Text style={[styles.eyebrow, { color: darken(accent, 0.25) }]}>{t("Today I learned")}</Text>
                  <Text style={styles.title} testID="lesson-share-title">
                    {withHonorifics(card.title)}
                  </Text>
                </View>
              </View>

              {body ? (
                <View style={styles.body} testID={`lesson-share-${body.kind}`}>
                  <View style={[styles.bar, { backgroundColor: accent }]} />
                  <View style={styles.bodyWords}>
                    {arabic ? (
                      <ArabicText size={22} quran color={colors.ink} testID="lesson-share-text">
                        {body.text}
                      </ArabicText>
                    ) : (
                      <Text style={[styles.bodyText, body.kind === "quote" ? styles.quoteText : null, body.text.length > 180 ? styles.bodyTextLong : null]} testID="lesson-share-text">
                        {withHonorifics(body.kind === "quote" ? `“${body.text}”` : body.text)}
                      </Text>
                    )}
                    <View style={styles.reference}>
                      <Icon name="book" size={15} />
                      <Text style={styles.referenceText} testID="lesson-share-reference">
                        {body.kind === "quote" ? withHonorifics(body.reference) : t("Source: {reference}", { reference: body.reference })}
                      </Text>
                    </View>
                  </View>
                </View>
              ) : null}

              {card.streakDays > 0 ? (
                <View style={styles.streak} testID="lesson-share-streak">
                  <Icon name="flame" size={20} />
                  <Text style={styles.streakText}>{t("{count} days in a row.", { count: formatNumber(card.streakDays) })}</Text>
                </View>
              ) : null}

              <View style={styles.foot}>
                <Dunes />
                <View style={styles.footRow}>
                  <View style={styles.qr}>
                    <QrCode value={SHARE_CARD_LINK} size={68} color={SAND_INK} accessibilityLabel={t("Scan to learn with me")} testID="lesson-share-qr" />
                  </View>
                  <View style={styles.footWords}>
                    <Text style={styles.brand}>Muslimo</Text>
                    <Text style={styles.store}>{store}</Text>
                    <Text style={styles.scan}>{t("Scan to learn with me")}</Text>
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
          <GameButton label={t("Share")} color={accent} fullWidth onPress={() => onShare(face.current)} testID="lesson-share-send" />
          <GameButton label={t("Not now")} variant="ghost" color={colors.inkSoft} fullWidth onPress={onClose} testID="lesson-share-close" />
        </PopIn>
      </View>
    </Portal>
  );
}

const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    padding: space.lg
  },
  backdrop: {
    backgroundColor: "rgba(20, 32, 27, 0.55)"
  },
  sheet: {
    width: "100%",
    maxWidth: 380,
    maxHeight: "92%",
    alignItems: "stretch",
    gap: space.xs,
    padding: space.md,
    borderRadius: radii.xl,
    backgroundColor: colors.white
  },
  scroll: {
    paddingBottom: space.sm
  },
  face: {
    overflow: "hidden",
    gap: space.md,
    paddingTop: space.lg,
    paddingHorizontal: space.lg,
    borderRadius: radii.lg,
    borderWidth: 2,
    borderColor: SAND_EDGE,
    backgroundColor: SAND
  },
  head: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md
  },
  headWords: {
    flex: 1
  },
  eyebrow: {
    fontFamily: fonts.displayHeavy,
    fontSize: 13,
    lineHeight: 17,
    letterSpacing: 0.8,
    textTransform: "uppercase"
  },
  title: {
    fontFamily: fonts.displayHeavy,
    fontSize: 21,
    lineHeight: 26,
    color: colors.ink
  },
  body: {
    flexDirection: "row",
    overflow: "hidden",
    borderRadius: radii.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: SAND_EDGE
  },
  bar: {
    width: 5
  },
  bodyWords: {
    flex: 1,
    gap: space.sm,
    padding: space.md
  },
  bodyText: {
    ...text.body,
    fontFamily: fonts.bodyBold,
    fontSize: 16,
    lineHeight: 23
  },
  quoteText: {
    fontStyle: "italic"
  },
  bodyTextLong: {
    fontSize: 14,
    lineHeight: 20
  },
  reference: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.xs
  },
  referenceText: {
    flexShrink: 1,
    fontFamily: fonts.bodyHeavy,
    fontSize: 13,
    lineHeight: 18,
    color: SAND_INK
  },
  streak: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: space.xs,
    paddingHorizontal: space.md,
    paddingVertical: space.xs,
    borderRadius: radii.pill,
    backgroundColor: lighten(colors.flame, 0.85)
  },
  streakText: {
    fontFamily: fonts.displayHeavy,
    fontSize: 15,
    lineHeight: 20,
    color: darken(colors.flame, 0.3)
  },
  foot: {
    marginHorizontal: -space.lg
  },
  dunes: {
    marginBottom: -1
  },
  footRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    paddingHorizontal: space.lg,
    paddingBottom: space.md,
    backgroundColor: DUNE_FRONT
  },
  qr: {
    padding: 3,
    borderRadius: radii.xs,
    backgroundColor: colors.white
  },
  footWords: {
    flex: 1
  },
  brand: {
    fontFamily: fonts.displayHeavy,
    fontSize: 22,
    lineHeight: 26,
    letterSpacing: 1,
    color: SAND_INK
  },
  store: {
    ...text.tiny,
    color: darken(SAND_INK, 0.2)
  },
  scan: {
    fontFamily: fonts.bodyHeavy,
    fontSize: 12,
    lineHeight: 16,
    color: darken(SAND_INK, 0.2)
  }
});
