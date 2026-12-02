import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radii, space } from "../theme";
import { t } from "../../i18n";

/**
 * Shown over the screen while a unit downloads (src/services/lessonContent.ts): a unit is small, so this is a moment
 * on a normal connection, and the first time only.
 */
export function GettingUnitReady({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <View style={styles.cover} pointerEvents="auto" testID="getting-unit-ready" accessibilityRole="progressbar" accessibilityLiveRegion="polite">
      <View style={styles.card}>
        <ActivityIndicator color={colors.green} size="large" />
        <Text style={styles.line}>{t("Getting the lessons ready...")}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.18)",
    zIndex: 50
  },
  card: {
    alignItems: "center",
    gap: space.sm,
    paddingVertical: space.lg,
    paddingHorizontal: space.xl,
    borderRadius: radii.lg,
    borderWidth: 2,
    borderColor: colors.line,
    backgroundColor: colors.snow
  },
  line: {
    fontFamily: fonts.display,
    fontSize: 17,
    lineHeight: 22,
    color: colors.ink,
    textAlign: "center"
  }
});
