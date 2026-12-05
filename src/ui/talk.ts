import { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";

/**
 * A mouth that opens and shuts like speech for `ms`, with little pauses between words, then stays shut.
 * Native driver opacity only (no frame-by-frame state). Shared by the kid and the camel.
 */
export function useTalk(ms: number) {
  const open = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    open.setValue(0);
    if (ms <= 0) return undefined;
    const flaps: Animated.CompositeAnimation[] = [Animated.delay(260)];
    let spent = 260;
    let word = 0;
    while (spent < ms) {
      const quick = 80 + ((word * 37) % 50);
      flaps.push(
        Animated.timing(open, { toValue: 1, duration: quick, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(open, { toValue: 0, duration: quick + 30, easing: Easing.in(Easing.quad), useNativeDriver: true })
      );
      spent += quick * 2 + 30;
      word += 1;
      // A short breath every few words.
      if (word % 4 === 0) {
        flaps.push(Animated.delay(220));
        spent += 220;
      }
    }
    const run = Animated.sequence(flaps);
    run.start();
    return () => run.stop();
  }, [ms, open]);
  return open;
}
