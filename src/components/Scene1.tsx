import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SCENE1 } from "../config";

interface TextLineProps {
  text: string;
  startFrame: number;
  fontSize?: number;
  color?: string;
  glow?: boolean;
}

const TextLine = ({ text, startFrame, fontSize = 64, color = COLORS.white, glow = false }: TextLineProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - startFrame);

  const y = spring({ frame: local, fps, from: 50, to: 0, config: { damping: 14, stiffness: 80 } });
  const opacity = interpolate(local, [0, 18], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        transform: `translateY(${y}px)`,
        opacity,
        color,
        fontSize,
        fontWeight: 800,
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
        textShadow: glow
          ? `0 0 20px ${COLORS.goldLight}, 0 0 55px ${COLORS.gold}, 0 0 100px ${COLORS.goldDark}`
          : "0 2px 12px rgba(0,0,0,0.9)",
        lineHeight: 1.3,
        padding: "0 80px",
      }}
    >
      {text}
    </div>
  );
};

export const Scene1 = () => {
  const frame = useCurrentFrame();

  // Ken Burns slow zoom
  const scale = interpolate(frame, [0, 299], [1, 1.08], { extrapolateRight: "clamp" });

  // Scene fade in / fade out
  const opacity = interpolate(frame, [0, 20, 260, 299], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Decorative gold line expands from center
  const lineWidth = interpolate(frame, [15, 55], [0, 240], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity }}>
      {/* Zooming background — swap background here for a video/image later */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          background: "radial-gradient(ellipse at 50% 60%, #1c1200 0%, #0a0a0a 65%)",
        }}
      />

      {/* Top gold divider */}
      <div
        style={{
          position: "absolute",
          top: "28%",
          left: "50%",
          transform: "translateX(-50%)",
          width: lineWidth,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
        }}
      >
        <TextLine text={SCENE1.line1} startFrame={30} fontSize={66} color={COLORS.gold} glow />
        <TextLine text={SCENE1.line2} startFrame={120} fontSize={52} color={COLORS.white} />
      </AbsoluteFill>

      {/* Bottom gold divider */}
      <div
        style={{
          position: "absolute",
          bottom: "28%",
          left: "50%",
          transform: "translateX(-50%)",
          width: lineWidth * 0.5,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
          opacity: 0.5,
        }}
      />
    </AbsoluteFill>
  );
};
