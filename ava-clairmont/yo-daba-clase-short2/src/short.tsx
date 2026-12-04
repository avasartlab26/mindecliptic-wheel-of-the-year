import React from "react";
import {AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame, Video} from "remotion";

/**
 * Ava Clairmont / Yo Daba Clase / Short 2
 * 15s, 30fps, 9:16. LOCKED order: stage -> studio -> nighttime square -> seated fan.
 * CLEAN CINEMATIC SOFT-EDGE WIPES instead of doubled-face crossfades.
 * There is never more than one visible person at any given pixel.
 * Approved centered Spanish hook appears from 1s to 10s; no soundtrack. Exact original motion at 1x speed.
 */
const WIPE_FRAMES = 20;
const scenes = [
  {file:"opening.mp4", from:0, to:115, direction:"ltr" as const},
  {file:"studio.mp4", from:95, to:221, direction:"rtl" as const},
  {file:"night.mp4", from:201, to:322, direction:"ltr" as const},
  {file:"fan.mp4", from:302, to:450, direction:"rtl" as const},
];
type Scene = typeof scenes[number];

const SceneLayer: React.FC<{scene:Scene, first:boolean}> = ({scene,first}) => {
  const localFrame = useCurrentFrame();
  const wipe = first ? 1 : interpolate(localFrame,[0,WIPE_FRAMES],[0,1],{
    easing:Easing.inOut(Easing.cubic),
    extrapolateLeft:"clamp",extrapolateRight:"clamp",
  });
  const edge = -15+130*wipe;
  const direction=scene.direction==="rtl"?"to left":"to right";
  const mask= first ? undefined : `linear-gradient(${direction}, black ${edge-6}%, transparent ${edge+6}%)`;
  return (
    <AbsoluteFill style={{
      overflow:"hidden",backgroundColor:"#16070d",
      maskImage:mask,WebkitMaskImage:mask
    }}>
      <Video src={staticFile(scene.file)} muted volume={0}
        style={{height:"100%",width:"100%",objectFit:"cover"}}/>
    </AbsoluteFill>
  );
};

const ApprovedHook:React.FC=()=>{
  const frame=useCurrentFrame();
  const opacity=interpolate(frame,[0,12,258,270],[0,1,1,0],{
    extrapolateLeft:"clamp",extrapolateRight:"clamp",
    easing:Easing.inOut(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{
      display:"flex",alignItems:"center",justifyContent:"center",
      padding:"0 38px",pointerEvents:"none",opacity
    }}>
      <div style={{
        width:"100%",color:"#FFFFFF",textAlign:"center",
        fontFamily:'Arial, "Noto Sans", "Noto Color Emoji", sans-serif',
        fontSize:60,fontWeight:800,lineHeight:1.26,
        letterSpacing:"-0.8px",
        textShadow:"0 3px 5px rgba(0,0,0,0.85), 0 0 16px rgba(0,0,0,0.55)"
      }}>
        <div style={{whiteSpace:"nowrap"}}>¿Venías a dar lecciones?</div>
        <div style={{marginTop:16,whiteSpace:"nowrap"}}>Pues hoy te toca aprender. 😏</div>
      </div>
    </AbsoluteFill>
  );
};

export const YoDabaClaseShort2:React.FC=()=>(
  <AbsoluteFill style={{backgroundColor:"#16070d"}}>
    {scenes.map((scene,i)=>(
      <Sequence key={scene.file} from={scene.from} durationInFrames={scene.to-scene.from} layout="none">
        <SceneLayer scene={scene} first={i===0}/>
      </Sequence>
    ))}
    <Sequence from={30} durationInFrames={270} layout="none">
      <ApprovedHook/>
    </Sequence>
  </AbsoluteFill>
);
