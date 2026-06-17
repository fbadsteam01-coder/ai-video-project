import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../config";

// Deterministic particle props — no Math.random()
const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  x: ((i * 53 + 17) % 80) + 10, // 10%–90% horizontal
  size: 3 + (i % 4),             // 3–6 px
  phase: (i * 37) % 120,         // stagger offset per particle
  maxOpacity: 0.25 + (i % 6) * 0.1,
}));

const CYCLE = 120; // frames for one full float cycle

export const GoldParticles = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {PARTICLES.map((p, i) => {
        const cycleFrame = (frame + p.phase) % CYCLE;
        const yPercent = interpolate(cycleFrame, [0, CYCLE], [108, -8]);
        const opacity = interpolate(
          cycleFrame,
          [0, 18, CYCLE * 0.8, CYCLE],
          [0, p.maxOpacity, p.maxOpacity, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${yPercent}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: COLORS.gold,
              opacity,
              boxShadow: `0 0 ${p.size * 3}px ${COLORS.goldLight}`,
            }}
          />
        );
      })}
    </div>
  );
};
