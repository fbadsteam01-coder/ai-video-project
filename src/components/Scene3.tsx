import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SCENE3 } from "../config";
import { GoldParticles } from "./GoldParticles";

export const Scene3 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene fade in (last scene — no fade out needed)
  const sceneOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });

  // Headline slides up
  const headlineY = spring({ frame, fps, from: 60, to: 0, config: { damping: 14, stiffness: 80 } });
  const headlineOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  // Button bounces in at frame 60
  const btnLocal = Math.max(0, frame - 60);
  const buttonScale = spring({ frame: btnLocal, fps, from: 0, to: 1, config: { damping: 8, stiffness: 200 } });
  const buttonOpacity = interpolate(frame, [60, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulsing glow on button (deterministic via frame)
  const glowSize = interpolate(Math.sin(frame * 0.08), [-1, 1], [18, 42]);

  // Sub text fades in at frame 90
  const subOpacity = interpolate(frame, [90, 112], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Decorative lines expand
  const lineWidth = interpolate(frame, [20, 65], [0, 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        background: "radial-gradient(ellipse at 50% 50%, #140e00 0%, #0a0a0a 70%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 56,
      }}
    >
      <GoldParticles />

      {/* Top decorative line */}
      <div
        style={{
          position: "absolute",
          top: "16%",
          left: "50%",
          transform: "translateX(-50%)",
          width: lineWidth,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
        }}
      />

      {/* Headline */}
      <div
        style={{
          transform: `translateY(${headlineY}px)`,
          opacity: headlineOpacity,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div
          style={{
            color: COLORS.white,
            fontSize: 70,
            fontWeight: 800,
            fontFamily: "Arial, sans-serif",
            lineHeight: 1.2,
            textShadow: "0 2px 20px rgba(0,0,0,0.8)",
          }}
        >
          {SCENE3.headline}
        </div>
        <div
          style={{
            color: COLORS.gold,
            fontSize: 70,
            fontWeight: 800,
            fontFamily: "Arial, sans-serif",
            lineHeight: 1.2,
            textShadow: `0 0 30px ${COLORS.goldLight}, 0 0 60px ${COLORS.gold}`,
          }}
        >
          {SCENE3.headline2}
        </div>
      </div>

      {/* CTA Button */}
      <div style={{ transform: `scale(${buttonScale})`, opacity: buttonOpacity }}>
        <div
          style={{
            background: `linear-gradient(135deg, ${COLORS.goldDark} 0%, ${COLORS.goldLight} 50%, ${COLORS.goldDark} 100%)`,
            borderRadius: 80,
            padding: "30px 100px",
            color: "#000000",
            fontSize: 44,
            fontWeight: 900,
            fontFamily: "Arial, sans-serif",
            letterSpacing: "2px",
            textAlign: "center",
            boxShadow: `0 0 ${glowSize}px ${COLORS.goldLight}, 0 8px 40px rgba(212,175,55,0.5)`,
          }}
        >
          {SCENE3.button}
        </div>
      </div>

      {/* Sub text */}
      <div
        style={{
          opacity: subOpacity,
          color: COLORS.gray,
          fontSize: 32,
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
          letterSpacing: "3px",
        }}
      >
        {SCENE3.sub}
      </div>

      {/* Bottom decorative line */}
      <div
        style={{
          position: "absolute",
          bottom: "12%",
          left: "50%",
          transform: "translateX(-50%)",
          width: lineWidth * 0.55,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
          opacity: 0.5,
        }}
      />
    </AbsoluteFill>
  );
};
