import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SCENE2 } from "../config";
import { GoldParticles } from "./GoldParticles";

const WORD_DURATION = 100; // frames each word is on screen

interface ImpactWordProps {
  text: string;
  startFrame: number;
}

const ImpactWord = ({ text, startFrame }: ImpactWordProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;

  if (local < 0 || local >= WORD_DURATION) return null;

  const scale = spring({
    frame: local,
    fps,
    from: 1.4,
    to: 1,
    config: { damping: 12, stiffness: 150 },
  });

  const opacity = interpolate(
    local,
    [0, 12, WORD_DURATION - 15, WORD_DURATION],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          transform: `scale(${scale})`,
          opacity,
          color: COLORS.gold,
          fontSize: 78,
          fontWeight: 900,
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
          textShadow: `0 0 30px ${COLORS.goldLight}, 0 0 80px ${COLORS.gold}`,
          letterSpacing: "-1px",
          padding: "0 80px",
          lineHeight: 1.2,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const Scene2 = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 20, 260, 299], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        background: "linear-gradient(180deg, #080600 0%, #0d0a00 50%, #080600 100%)",
      }}
    >
      <GoldParticles />

      {SCENE2.words.map((word, i) => (
        <ImpactWord key={i} text={word} startFrame={i * WORD_DURATION} />
      ))}
    </AbsoluteFill>
  );
};
