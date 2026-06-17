import { AbsoluteFill, Sequence } from "remotion";
import { Scene1 } from "./components/Scene1";
import { Scene2 } from "./components/Scene2";
import { Scene3 } from "./components/Scene3";
import { ProgressBar } from "./components/ProgressBar";
import { SCENE_FRAMES } from "./config";

export const MyVideo = () => {
  return (
    <AbsoluteFill style={{ background: "#0a0a0a" }}>
      {/* Scene 1: Hook — 0s to 10s */}
      <Sequence from={0} durationInFrames={SCENE_FRAMES}>
        <Scene1 />
      </Sequence>

      {/* Scene 2: Impact words — 10s to 20s */}
      <Sequence from={SCENE_FRAMES} durationInFrames={SCENE_FRAMES}>
        <Scene2 />
      </Sequence>

      {/* Scene 3: CTA — 20s to 30s */}
      <Sequence from={SCENE_FRAMES * 2} durationInFrames={SCENE_FRAMES}>
        <Scene3 />
      </Sequence>

      {/* Gold progress bar — runs the full 30 seconds */}
      <ProgressBar />
    </AbsoluteFill>
  );
};
