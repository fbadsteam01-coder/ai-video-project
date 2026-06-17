import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../config";

export const ProgressBar = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        height: 6,
        background: "rgba(255,255,255,0.08)",
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: "100%",
          background: `linear-gradient(90deg, ${COLORS.goldDark}, ${COLORS.goldLight})`,
          boxShadow: `0 0 10px ${COLORS.goldLight}, 0 0 4px ${COLORS.gold}`,
        }}
      />
    </div>
  );
};
