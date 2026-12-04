import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { COURSE } from "../../data/course";
import { downloadTopic, subscribeLessonContent, topicDownloadState, type DownloadProgress } from "../../services/lessonContent";
import { t } from "../../i18n";
import { Icon } from "../Icon";
import { Tappable } from "../Tappable";
import { colors, darken, fonts, radii, space, text } from "../theme";

const megabytes = (bytes: number) => Math.max(0.1, bytes / (1024 * 1024)).toFixed(bytes < 10 * 1024 * 1024 ? 1 : 0);

export type TopicOfflineRowProps = {
  topicId: string;
  /** Premium learners save whole topics; everyone else sees what Premium adds and gets the plans on a tap. */
  premium: boolean;
  onGetPremium: () => void;
};

/**
 * "Download for offline" on a topic's list of units (Premium). Lessons download a unit at a time as they are opened
 * (lessonContent.ts), for everyone; this saves every unit of the topic ahead of time, for a flight or a weak signal.
 * Shown to free learners too, with the crown, so they know what Premium adds.
 */
export function TopicOfflineRow({ topicId, premium, onGetPremium }: TopicOfflineRowProps) {
  const section = useMemo(() => COURSE.sections.find((item) => item.topicId === topicId), [topicId]);
  const [, setSeen] = useState(0);
  const [progress, setProgress] = useState<DownloadProgress | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  useEffect(() => subscribeLessonContent(() => setSeen((count) => count + 1)), []);

  if (!section) return null;
  const state = topicDownloadState(section);
  // A topic whose units are all inside the app (or already saved) needs nothing.
  if (state.complete && !progress) {
    return state.total > 1 ? (
      <View style={styles.row} testID="topic-offline-saved">
        <Icon name="check" size={22} color={colors.green} />
        <Text style={[styles.label, styles.savedLabel]}>{t("Saved for offline")}</Text>
      </View>
    ) : null;
  }

  const saving = Boolean(progress);
  const line = saving
    ? t("Saving {done} of {total}", { done: progress!.done, total: progress!.total })
    : failed
      ? t("Some did not save. Check your internet.")
      : premium
        ? t("Every lesson in this topic, with no internet. {size} MB", { size: megabytes(state.bytesLeft) })
        : t("Premium saves whole topics for no internet.");
  const action = saving ? undefined : premium ? (failed ? t("Try again") : t("Download")) : t("Premium");

  const start = async () => {
    if (!premium) {
      onGetPremium();
      return;
    }
    setFailed(false);
    setProgress({ done: 0, total: 0 });
    const saved = await downloadTopic(section, setProgress);
    setProgress(undefined);
    setFailed(!saved);
  };

  return (
    <View style={styles.row} testID="topic-offline">
      <Icon name="book" size={26} />
      <View style={styles.words}>
        <Text style={styles.label}>{t("Download for offline")}</Text>
        <Text style={[styles.line, failed ? styles.errorLine : null]} testID="topic-offline-status">
          {line}
        </Text>
      </View>
      <Tappable
        onPress={saving ? undefined : () => void start()}
        pressScale={0.94}
        style={[styles.button, premium ? null : styles.buttonGold]}
        accessibilityRole="button"
        accessibilityLabel={`${t("Download for offline")}, ${action ?? line}`}
        testID="topic-offline-action"
      >
        {saving ? <ActivityIndicator size="small" color={colors.white} /> : null}
        {!premium ? <Icon name="crown" size={18} /> : null}
        {action ? <Text style={[styles.buttonText, premium ? null : styles.buttonTextGold]}>{action}</Text> : null}
      </Tappable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    minHeight: 64,
    marginBottom: space.sm,
    paddingVertical: space.sm,
    paddingHorizontal: space.md,
    borderRadius: radii.lg,
    borderWidth: 2,
    borderColor: colors.line,
    backgroundColor: colors.white
  },
  words: {
    flex: 1,
    minWidth: 0
  },
  label: {
    ...text.bodyBold
  },
  savedLabel: {
    flex: 1,
    color: colors.inkSoft
  },
  line: {
    ...text.tiny
  },
  errorLine: {
    color: colors.wrongInk
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.xs,
    paddingHorizontal: space.md,
    minHeight: 40,
    borderRadius: radii.pill,
    backgroundColor: colors.green
  },
  buttonGold: {
    backgroundColor: colors.gold
  },
  buttonText: {
    fontFamily: fonts.displayHeavy,
    fontSize: 14,
    color: colors.white,
    textTransform: "uppercase"
  },
  buttonTextGold: {
    color: darken(colors.goldLip, 0.52)
  }
});
