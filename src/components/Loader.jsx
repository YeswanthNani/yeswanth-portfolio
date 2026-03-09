import { useState, useEffect } from "react";
import { T } from "../utils/tokens";

export default function Loader({onDone}){
  const[fade,setFade]=useState(false);
  useEffect(()=>{const a=setTimeout(()=>setFade(true),2400);const b=setTimeout(onDone,3100);return()=>{clearTimeout(a);clearTimeout(b);};},[]);
  const clamp=(min,vw,max)=>`clamp(${min}px,${vw}vw,${max}px)`;
  return(
    <div style={{position:"fixed",inset:0,zIndex:9999,background:T.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",opacity:fade?0:1,transition:"opacity .65s ease",pointerEvents:fade?"none":"all"}}>
      <div style={{display:"flex",gap:4,marginBottom:24}}>
        {"YESWANTH".split("").map((c,i)=>(
          <span key={i} style={{fontFamily:T.D,fontSize:clamp(38,8,60),fontWeight:800,color:T.text,opacity:0,animation:`ldUp .45s ease ${i*.07}s forwards`}}>{c}</span>
        ))}
      </div>
      <div style={{fontFamily:T.M,fontSize:11,color:T.cyan,letterSpacing:4,marginBottom:20,opacity:0,animation:"ldUp .4s ease .7s forwards"}}>KUMAR · FRONTEND DEVELOPER</div>
      <div style={{width:220,height:3,background:T.border,borderRadius:99,overflow:"hidden"}}>
        <div style={{height:"100%",background:`linear-gradient(90deg,${T.accent},${T.cyan})`,animation:"ldBar 2.3s ease forwards",borderRadius:99}}/>
      </div>
      <style>{`@keyframes ldUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}@keyframes ldBar{from{width:0}to{width:100%}}`}</style>
    </div>
  );
}