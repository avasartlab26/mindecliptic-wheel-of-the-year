import React from "react";
import {AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame, Video} from "remotion";

/**
 * Ava Clairmont / Yo Daba Clase / Short 2
 * Scene order is LOCKED: dancing stage -> dancing studio -> dancing square -> SEATED FAN FINALE.
 * Duration: 15s at 30fps = 450 frames; 9:16. No added text, no audio.
 * Frame overlap uses 0.6s smooth eased dissolves (not cuts or speed ramps).
 */
const FPS = 30;
const DISSOLVE = 22;
type Scene = {file: string; from: number; to: number; first?: boolean; last?: boolean};
const scenes: Scene[] = [
  {file: "opening.mp4", from: 0, to: 113, first: true},
  {file: "studio.mp4", from: 91, to: 216},
  {file: "night.mp4", from: 194, to: 324},
  {file: "fan.mp4", from: 302, to: 450, last: true},
];

const SceneLayer: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame(); // Sequence-local current frame
  const len = scene.to - scene.from;
  const ease = Easing.inOut(Easing.cubic);
  const fadeIn = scene.first ? 1 : interpolate(frame, [0, DISSOLVE], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease});
  const fadeOut = scene.last ? 1 : interpolate(frame, [len - DISSOLVE, len], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease});
  // Hold 1:1 motion timing: do not speed up / stretch source performances.
  return (
    <AbsoluteFill style={{opacity: Math.min(fadeIn, fadeOut), overflow:"hidden", backgroundColor:"#170911"}}>
      <Video src={staticFile(scene.file)} muted volume={0} style={{width:"100%", height:"100%", objectFit:"cover"}} />
    </AbsoluteFill>
  );
};

export const YoDabaClaseShort2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor:"#170911"}}>
    {scenes.map(scene => (
      <Sequence key={scene.file} from={scene.from} durationInFrames={scene.to - scene.from} layout="none">
        <SceneLayer scene={scene}/>
      </Sequence>
    ))}
  </AbsoluteFill>
);
