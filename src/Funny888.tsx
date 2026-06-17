import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ── Layout constants ─────────────────────────────────────
const W = 1080;
const H = 1920;
const IMG_SIZE = 1080;
const IMG_TOP = (H - IMG_SIZE) / 2; // 420px

// Card overlay positions (estimated from image layout)
const CARDS = [
  { top: IMG_TOP + 195, height: 205 }, // ฝากรับ 20%
  { top: IMG_TOP + 425, height: 195 }, // คืนยอดเสีย 10%
  { top: IMG_TOP + 638, height: 195 }, // คนนอนดึก 30%
];

// ── Helpers ──────────────────────────────────────────────
const sinPulse = (frame: number, period: number, offset = 0) =>
  (Math.sin(((frame + offset) / period) * Math.PI * 2) + 1) / 2;

// ── Shine sweep component ────────────────────────────────
const ShineSweep = ({ triggerFrame }: { triggerFrame: number }) => {
  const frame = useCurrentFrame();
  const local = frame - triggerFrame;
  if (local < 0 || local > 45) return null;

  const x = interpolate(local, [0, 45], [-320, W + 80]);
  const opacity = interpolate(local, [0, 6, 38, 45], [0, 0.55, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: IMG_TOP,
        left: x,
        width: 220,
        height: IMG_SIZE,
        background:
          "linear-gradient(90deg, transparent, rgba(255,255,160,0.55), rgba(255,255,255,0.3), transparent)",
        transform: "skewX(-18deg)",
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

// ── Gold particle system ─────────────────────────────────
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  x: ((i * 67 + 23) % 82) + 9,
  size: 4 + (i % 4),
  phase: (i * 43) % 90,
  maxOpacity: 0.35 + (i % 5) * 0.12,
}));

const GoldParticles = () => {
  const frame = useCurrentFrame();
  const CYCLE = 90;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {PARTICLES.map((p, i) => {
        const cf = (frame + p.phase) % CYCLE;
        const y = interpolate(cf, [0, CYCLE], [IMG_TOP + IMG_SIZE * 0.85, IMG_TOP - 60]);
        const opacity = interpolate(cf, [0, 14, CYCLE * 0.78, CYCLE], [0, p.maxOpacity, p.maxOpacity, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: "#FFD700",
              opacity,
              boxShadow: `0 0 ${p.size * 3}px #FFD700`,
            }}
          />
        );
      })}
    </div>
  );
};

// ── Card spotlight (cycles every 3s through 3 cards) ─────
const CARD_CYCLE = 90; // 3s per card

const CardSpotlight = () => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - 45); // start after entrance
  const cf = localFrame % (CARD_CYCLE * 3);
  const idx = Math.floor(cf / CARD_CYCLE) % 3;
  const cardLocal = cf % CARD_CYCLE;

  const opacity = interpolate(cardLocal, [0, 12, 78, 90], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const card = CARDS[idx];
  const glowPulse = sinPulse(frame, 20) * 0.3 + 0.7;

  return (
    <div
      style={{
        position: "absolute",
        top: card.top,
        left: 35,
        width: W - 70,
        height: card.height,
        borderRadius: 22,
        border: `3px solid rgba(255,215,0,${opacity})`,
        boxShadow: `0 0 ${28 * glowPulse}px rgba(255,215,0,${opacity * 0.7}), inset 0 0 20px rgba(255,215,0,${opacity * 0.12})`,
        pointerEvents: "none",
      }}
    />
  );
};

// ── CTA bounce label ─────────────────────────────────────
const CtaButton = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scl = spring({ frame: Math.max(0, frame - 30), fps, from: 0, to: 1, config: { damping: 8, stiffness: 220 } });
  const glow = 20 + sinPulse(frame, 45) * 22;
  const ctaOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        transform: `scale(${scl})`,
        opacity: ctaOpacity,
        background: "linear-gradient(135deg, #9E7B00 0%, #FFD700 50%, #9E7B00 100%)",
        borderRadius: 70,
        padding: "26px 80px",
        color: "#000",
        fontSize: 46,
        fontWeight: 900,
        fontFamily: "Arial, sans-serif",
        letterSpacing: "2px",
        textAlign: "center",
        boxShadow: `0 0 ${glow}px #FFD700, 0 6px 30px rgba(212,175,55,0.6)`,
      }}
    >
      สมัครรับโบนัสเลย!
    </div>
  );
};

// ── Main composition ─────────────────────────────────────
export const Funny888 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const entranceScale = spring({ frame, fps, from: 1.18, to: 1, config: { damping: 11, stiffness: 70 } });
  const entranceOpacity = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });

  // Breathe
  const breathe = 1 + sinPulse(frame, 100) * 0.014;

  // Zoom pulse every ~4s
  const zoomPulse = sinPulse(frame, 120, 60) * 0.01;

  const imgScale = Math.min(entranceScale, 1) * breathe + zoomPulse;

  // Entrance flash
  const flashOpacity = interpolate(frame, [8, 18, 32], [0.7, 0.2, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Green glow ring pulse around the circular design
  const glowOpacity = 0.25 + sinPulse(frame, 55) * 0.45;
  const glowBlur = 18 + sinPulse(frame, 40, 20) * 16;

  // Top subtitle pulse
  const subtitleOpacity = interpolate(frame, [20, 45], [0, 1], { extrapolateRight: "clamp" });
  const subtitleGlow = 8 + sinPulse(frame, 60) * 10;

  // Shine sweeps — every ~4s
  const shineTriggers = [25, 145, 265, 385, 505, 625, 745, 860];

  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #030f00 0%, #052200 40%, #030f00 100%)" }}>

      {/* ── Top area ─────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: W,
          height: IMG_TOP,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          opacity: subtitleOpacity,
        }}
      >
        <div
          style={{
            color: "#FFD700",
            fontSize: 42,
            fontWeight: 900,
            fontFamily: "Arial, sans-serif",
            textAlign: "center",
            textShadow: `0 0 ${subtitleGlow}px #FFD700, 0 0 ${subtitleGlow * 2}px rgba(255,215,0,0.4)`,
            letterSpacing: "3px",
          }}
        >
          🏆 โปรโมชั่นสุดคุ้ม 🏆
        </div>
        <div
          style={{
            color: "#aaffaa",
            fontSize: 30,
            fontFamily: "Arial, sans-serif",
            textAlign: "center",
            letterSpacing: "2px",
          }}
        >
          เฉพาะสมาชิก FUNNY888 เท่านั้น
        </div>
      </div>

      {/* ── Image with Ken Burns ─────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: IMG_TOP,
          left: 0,
          width: W,
          height: IMG_SIZE,
          overflow: "hidden",
          opacity: entranceOpacity,
        }}
      >
        <Img
          src={staticFile("funny888.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${imgScale})`,
            transformOrigin: "center center",
          }}
        />
      </div>

      {/* ── Green neon glow ring ─────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: IMG_TOP + 30,
          left: 30,
          width: W - 60,
          height: IMG_SIZE - 60,
          borderRadius: "50%",
          boxShadow: `0 0 ${glowBlur}px rgba(80,255,20,${glowOpacity}), inset 0 0 ${glowBlur}px rgba(80,255,20,${glowOpacity * 0.4})`,
          pointerEvents: "none",
          opacity: entranceOpacity,
        }}
      />

      {/* ── Shine sweeps ─────────────────────────────── */}
      {shineTriggers.map((t, i) => (
        <ShineSweep key={i} triggerFrame={t} />
      ))}

      {/* ── Card spotlight cycle ─────────────────────── */}
      <CardSpotlight />

      {/* ── Gold particles ───────────────────────────── */}
      <GoldParticles />

      {/* ── Bottom CTA area ──────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: W,
          height: IMG_TOP,
          background: "linear-gradient(0deg, #020c00 0%, #052200 60%, transparent 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <CtaButton />
        <div
          style={{
            opacity: interpolate(frame, [55, 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            color: "#aaaaaa",
            fontSize: 28,
            fontFamily: "Arial, sans-serif",
            textAlign: "center",
            letterSpacing: "3px",
          }}
        >
          ฝาก-ถอน ไม่มีขั้นต่ำ • บริการ 24 ชม.
        </div>
      </div>

      {/* ── Entrance flash overlay ───────────────────── */}
      <AbsoluteFill
        style={{ background: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }}
      />
    </AbsoluteFill>
  );
};
