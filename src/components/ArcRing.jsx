import { useState, useEffect } from "react";
import { T } from "../utils/tokens";

export default function ArcRing({skill,inView,idx,dark}){
  const SIZE=116,STROKE=7,r=(SIZE-STROKE*2)/2,circ=2*Math.PI*r;
  const[hov,setHov]=useState(false);const[active,setActive]=useState(false);
 
  useEffect(()=>{if(!inView)return;const t=setTimeout(()=>setActive(true),idx*120);return()=>clearTimeout(t);},[inView,idx]);
  const dash=active?(skill.level/100)*circ:0;
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{display:"flex",flexDirection:"column",alignItems:"center",gap:9,cursor:"default",
       
        transform:hov?"translateY(-12px) scale(1.1)":inView?"none":"translateY(28px) scale(0.85)",
        opacity:inView?1:0,transition:`transform .8s cubic-bezier(.34,1.56,.64,1) ${idx*.15}s,opacity .8s ease ${idx*.15}s`}}>
      <div style={{position:"relative",width:SIZE,height:SIZE}}>
        {hov&&<div style={{position:"absolute",inset:-10,borderRadius:"50%",background:`radial-gradient(circle,${skill.color}30 0%,transparent 70%)`,animation:"skGlow 1.4s ease-in-out infinite"}}/>}
        <svg width={SIZE} height={SIZE} style={{position:"absolute",top:0,left:0}}>
          <circle cx={SIZE/2} cy={SIZE/2} r={r+STROKE+4} fill="none" stroke={`${skill.color}15`} strokeWidth={1} strokeDasharray="4 9"
            style={{animation:"skRot 14s linear infinite",transformOrigin:"center"}}/>
        </svg>
        <svg width={SIZE} height={SIZE} style={{transform:"rotate(-90deg)"}}>
          <circle cx={SIZE/2} cy={SIZE/2} r={r} fill="none" stroke={dark?T.border:T.borderLight} strokeWidth={STROKE}/>
          <circle cx={SIZE/2} cy={SIZE/2} r={r} fill="none" stroke={skill.color} strokeWidth={STROKE}
            strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ-dash}
           
            style={{transition:`stroke-dashoffset 2.5s cubic-bezier(.4,0,.2,1) ${idx*.12}s`,
              filter:hov?`drop-shadow(0 0 8px ${skill.color}cc)`:`drop-shadow(0 0 3px ${skill.color}55)`}}/>
          <circle cx={SIZE/2} cy={SIZE/2} r={r-STROKE*2.3} fill="none" stroke={`${skill.color}20`} strokeWidth={1} strokeDasharray="3 7"/>
        </svg>
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2}}>
          <span style={{fontSize:hov?28:22,transition:"font-size .4s",lineHeight:1}}>{skill.icon}</span>
          <span style={{fontFamily:T.D,fontWeight:800,fontSize:17,color:skill.color,lineHeight:1}}>{skill.level}<span style={{fontSize:10}}>%</span></span>
        </div>
      </div>
      <div style={{textAlign:"center"}}>
        <p style={{fontFamily:T.B,fontWeight:500,fontSize:11,margin:0,lineHeight:1.3,color:hov?dark?T.text:T.textLight:dark?T.muted:T.mutedLight,transition:"color .3s",maxWidth:90}}>{skill.name}</p>
        <p style={{fontFamily:T.M,fontSize:10,color:skill.color,margin:"3px 0 0",opacity:.8}}>{skill.years}</p>
      </div>
    </div>
  );
}