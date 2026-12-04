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
  const ornament:React.CSSProperties={height:3,width:150,background:"linear-gradient(90deg, transparent, #E9BC67 55%, transparent)"};
  return (
    <AbsoluteFill style={{
      display:"flex",alignItems:"center",justifyContent:"center",
      padding:"0 37px",pointerEvents:"none",opacity
    }}>
      <div style={{
        boxSizing:"border-box",width:"100%",maxWidth:1006,
        padding:"38px 23px 42px",borderRadius:43,
        background:"linear-gradient(120deg, rgba(42,1,10,0.96) 0%, rgba(84,4,22,0.94) 47%, rgba(40,1,9,0.96) 100%)",
        border:"3px solid #E5B75D",
        boxShadow:"0 18px 65px rgba(0,0,0,0.55), inset 0 0 0 2px rgba(255,230,167,0.22)",
        color:"#FFF1D1",textAlign:"center",
        fontFamily:'Georgia, "Noto Serif", "Times New Roman", serif',
      }}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,marginBottom:15,color:"#E7B856",fontSize:31,lineHeight:1}}>
          <span style={ornament}/><span>✦</span><span style={ornament}/>
        </div>
        <div style={{fontWeight:700,fontSize:66,lineHeight:1.26,letterSpacing:"-1.6px",whiteSpace:"nowrap",textShadow:"0 3px 4px rgba(18,0,0,0.50)"}}>
          ¿Venías a dar lecciones?
        </div>
        <div style={{fontWeight:700,fontSize:63,lineHeight:1.3,letterSpacing:"-1.2px",whiteSpace:"nowrap",marginTop:16,textShadow:"0 3px 4px rgba(18,0,0,0.50)"}}>
          Pues hoy te toca aprender. 😏
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,marginTop:18,color:"#E7B856",fontSize:26,lineHeight:1}}>
          <span style={ornament}/><span>◆</span><span style={ornament}/>
        </div>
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
