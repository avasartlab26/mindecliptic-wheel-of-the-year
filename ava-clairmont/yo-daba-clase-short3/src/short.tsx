import React from "react";
import {AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, Video} from "remotion";

/**
 * Ava Clairmont / Yo Daba Clase / FINAL Short 3
 * Single approved HeyGen animated still-life scene, 7 seconds, 9:16.
 * NO people, NO replacement image, NO music, audio MUTED.
 * Premium large burgundy plaque with exact approved hook, centered.
 */
const GoldMotif:React.FC=()=>(
  <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:18,color:"#E6B759",lineHeight:1}}>
    <span style={{height:2,width:158,background:"linear-gradient(90deg, transparent, #E6B759)"}}/>
    <span style={{fontSize:34}}>✦</span>
    <span style={{height:2,width:158,background:"linear-gradient(90deg, #E6B759, transparent)"}}/>
  </div>
);
const Plaque:React.FC=()=>{
  const frame=useCurrentFrame();
  const opacity=interpolate(frame,[8,21,195,209],[0,1,1,0],{
    easing:Easing.inOut(Easing.cubic),extrapolateLeft:"clamp",extrapolateRight:"clamp"
  });
  const drift=interpolate(frame,[0,210],[10,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return (
    <AbsoluteFill style={{
      display:"flex",alignItems:"center",justifyContent:"center",
      padding:"0 37px",pointerEvents:"none",opacity
    }}>
      <div style={{
        transform:`translateY(${drift}px)`,
        width:"100%",boxSizing:"border-box",
        padding:"38px 28px 42px",
        border:"3px solid #E7BA66",borderRadius:42,
        background:"linear-gradient(135deg, rgba(42,1,11,0.96), rgba(96,8,24,0.93) 45%, rgba(39,1,10,0.96))",
        boxShadow:"0 22px 65px rgba(0,0,0,0.64), inset 0 0 0 2px rgba(255,230,174,0.2)",
        color:"#FFF0D0",textAlign:"center",
        fontFamily:'Georgia, "Times New Roman", serif',
      }}>
        <GoldMotif/>
        <div style={{
          fontSize:76,fontWeight:700,lineHeight:1.13,letterSpacing:"-1.6px",
          whiteSpace:"nowrap",marginTop:20,
          textShadow:"0 3px 4px rgba(0,0,0,0.46)"
        }}>Donde tú estudiabas,</div>
        <div style={{
          fontSize:104,fontWeight:700,lineHeight:1.17,letterSpacing:"-1.7px",
          whiteSpace:"nowrap",marginTop:11,marginBottom:24,
          textShadow:"0 3px 4px rgba(0,0,0,0.46)"
        }}>yo daba clase</div>
        <GoldMotif/>
      </div>
    </AbsoluteFill>
  );
};
export const YoDabaClaseFinal7s:React.FC=()=>(
  <AbsoluteFill style={{backgroundColor:"#2D080D"}}>
    <Video src={staticFile("chair_fan_heygen.mp4")} muted volume={0} style={{
      width:"100%",height:"100%",objectFit:"cover"
    }}/>
    <Plaque/>
  </AbsoluteFill>
);
