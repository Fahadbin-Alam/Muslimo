import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Camel } from "./Camel";
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from "./svg";

// What the learner sees while the app opens, in place of a plain white screen: the whole screen is a desert, a warm
// sky over sand dunes from edge to edge, and the app's camel walks along the sand at the bottom. No words and no
// loading dots: just the scene. A tap on the camel plays one of its little shows, as on the path. It imports none
// of the lessons, so it shows before they are read. The camel's walk moves on the phone's drawing thread, so it
// keeps moving while the app reads its lessons. The sky's top colour is also the phone's own opening screen colour
// (app.json "splash" and "backgroundColor"), so the phone's first picture moves straight into this one.

export const START_BACKGROUND = "#FFC46B";
const SKY_TOP = START_BACKGROUND;
const SKY_HORIZON = "#FFE9B8";
const SUN = "#FFF1B0";
const DUNE_FAR = "#F2C47E";
const DUNE_MID = "#EBC172";
const SAND = "#F6D58E";
const CAMEL_SIZE = 120;

/** The desert: sky, sun, far dunes and the sand the camel walks on, drawn to fill a w by h screen. */
function Desert({ w, h }: { w: number; h: number }) {
  const horizon = h * 0.62;
  const ground = h * 0.78;
  return (
    <Svg width={w} height={h} style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <LinearGradient id="startSky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={SKY_TOP} />
          <Stop offset="1" stopColor={SKY_HORIZON} />
        </LinearGradient>
      </Defs>
      <Rect x={0} y={0} width={w} height={h} fill="url(#startSky)" />
      <Circle cx={w * 0.7} cy={horizon - h * 0.08} r={Math.min(w, h) * 0.24} fill={SUN} opacity={0.45} />
      <Circle cx={w * 0.7} cy={horizon - h * 0.08} r={Math.min(w, h) * 0.17} fill={SUN} />
      <Ellipse cx={w * 0.22} cy={h * 0.2} rx={w * 0.11} ry={h * 0.018} fill="#FFFFFF" opacity={0.55} />
      <Ellipse cx={w * 0.3} cy={h * 0.19} rx={w * 0.07} ry={h * 0.022} fill="#FFFFFF" opacity={0.55} />
      <Ellipse cx={w * 0.8} cy={h * 0.3} rx={w * 0.09} ry={h * 0.014} fill="#FFFFFF" opacity={0.45} />
      {/* Far dunes along the horizon. */}
      <Path
        d={`M0 ${horizon} Q ${w * 0.2} ${horizon - h * 0.07} ${w * 0.45} ${horizon - h * 0.01} T ${w} ${horizon - h * 0.03} L ${w} ${h} L 0 ${h} Z`}
        fill={DUNE_FAR}
      />
      <Path
        d={`M0 ${h * 0.7} Q ${w * 0.35} ${h * 0.63} ${w * 0.7} ${h * 0.71} T ${w * 1.4} ${h * 0.69} L ${w} ${h} L 0 ${h} Z`}
        fill={DUNE_MID}
      />
      {/* The sand in front, where the camel walks, down to the bottom of the screen. */}
      <Path d={`M0 ${ground} Q ${w * 0.5} ${ground - h * 0.035} ${w} ${ground} L ${w} ${h} L 0 ${h} Z`} fill={SAND} />
      <Path d={`M${w * 0.08} ${h * 0.88} q ${w * 0.06} -${h * 0.008} ${w * 0.12} 0`} stroke={DUNE_MID} strokeWidth={3} strokeLinecap="round" fill="none" />
      <Path d={`M${w * 0.62} ${h * 0.92} q ${w * 0.07} -${h * 0.009} ${w * 0.14} 0`} stroke={DUNE_MID} strokeWidth={3} strokeLinecap="round" fill="none" />
    </Svg>
  );
}

export function StartScreen() {
  const [box, setBox] = useState({ w: 0, h: 0 });
  const { w, h } = box;
  return (
    <View
      style={styles.screen}
      testID="start-screen"
      accessibilityLabel="Muslimo is opening"
      onLayout={(event) => setBox({ w: Math.round(event.nativeEvent.layout.width), h: Math.round(event.nativeEvent.layout.height) })}
    >
      {w > 0 && h > 0 ? (
        <>
          <Desert w={w} h={h} />
          <Camel
            size={CAMEL_SIZE}
            wrapWidth={w}
            home={Math.round((w - CAMEL_SIZE) / 2)}
            walking
            tappable
            style={[styles.camel, { bottom: Math.round(h * 0.12) }]}
            testID="start-camel"
          />
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: START_BACKGROUND, overflow: "hidden" },
  camel: { position: "absolute", left: 0 }
});
