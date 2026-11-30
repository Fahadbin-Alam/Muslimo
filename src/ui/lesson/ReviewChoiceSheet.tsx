import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { GameButton } from "../GameButton";
import { Icon } from "../Icon";
import { Mascot } from "../Mascot";
import { Sheet } from "../Sheet";
import { colors, darken, fonts, lighten, radii, space, text } from "../theme";
import { t } from "../../i18n";

export type ReviewChoiceSheetProps = {
  visible: boolean;
  /** How many questions from earlier lessons are waiting (first tries). */
  count: number;
  /** True when the lesson's own steps are all done, so skipping ends the lesson. */
  endsLesson: boolean;
  onReview: () => void;
  onSkip: () => void;
  mascotVariant?: string;
  accent?: string;
};

/**
 * Fahad: give the learner the choice. When questions from earlier lessons (REVIEW) are about to be asked inside a
 * lesson, the lesson asks first: review them now, or keep going with this lesson. Skipping costs nothing (no heart,
 * no stars); the skipped questions are simply not asked this time.
 */
export function ReviewChoiceSheet({ visible, count, endsLesson, onReview, onSkip, mascotVariant = "girl", accent }: ReviewChoiceSheetProps) {
  return (
    <Sheet visible={visible} onClose={onReview} testID="review-choice-sheet">
      <View style={styles.body}>
        <Mascot variant={mascotVariant} mood="think" accent={accent} size={96} />
        <View style={styles.chip}>
          <Icon name="practice" size={18} />
          <Text style={styles.chipText}>{t("REVIEW")}</Text>
        </View>
        <Text style={styles.title} accessibilityRole="header">
          {t("Review earlier lessons?")}
        </Text>
        <Text style={styles.line}>
          {count === 1
            ? t("1 question from a lesson you finished is next.")
            : t("{count} questions from lessons you finished are next.", { count })}
        </Text>
        <Text style={styles.line}>{t("Reviewing keeps them fresh. Skipping costs nothing.")}</Text>
      </View>
      <GameButton label={t("Review now")} color={accent} fullWidth onPress={onReview} testID="review-choice-review" />
      <GameButton
        label={endsLesson ? t("Skip and finish the lesson") : t("Keep going with this lesson")}
        variant="ghost"
        color={colors.inkSoft}
        fullWidth
        onPress={onSkip}
        style={styles.ghost}
        testID="review-choice-skip"
      />
    </Sheet>
  );
}

const REVIEW_INK = darken(colors.gem, 0.45);

const styles = StyleSheet.create({
  body: {
    alignItems: "center",
    marginBottom: space.xl
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.xs,
    marginTop: space.sm,
    paddingHorizontal: space.md,
    paddingVertical: space.xs,
    borderRadius: radii.pill,
    backgroundColor: lighten(colors.gem, 0.85)
  },
  chipText: {
    fontFamily: fonts.displayHeavy,
    fontSize: 14,
    lineHeight: 20,
    color: REVIEW_INK,
    letterSpacing: 1
  },
  title: {
    ...text.h2,
    textAlign: "center",
    marginTop: space.xs,
    flexShrink: 1
  },
  line: {
    ...text.small,
    fontFamily: text.bodyBold.fontFamily,
    textAlign: "center",
    marginTop: space.xs,
    flexShrink: 1
  },
  ghost: {
    marginTop: space.xs
  }
});
