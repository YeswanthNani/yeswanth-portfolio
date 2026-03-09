import { useState, useEffect } from "react";
import Particles from "../components/Particles";
import { useTypewriter } from "../hooks";
import { T } from "../utils/tokens";
import { ROLES } from "../data/cvData";

export default function Hero({ dark }){

  const typed=useTypewriter(ROLES, 100, 2600);
  const[py,setPy]=useState(0);
  useEffect(()=>{const f=()=>setPy(window.scrollY*.26);window.addEventListener("scroll",f,{passive:true});return()=>window.removeEventListener("scroll",f);},[]);
  const clamp=(min,vw,max)=>`clamp(${min}px,${vw}vw,${max}px)`;

  const bg = dark ? T.bg : "#f0f4ff";
  const text = dark ? T.text : T.textLight;
  const muted = dark ? T.muted : T.mutedLight;
  const accent = T.accent;
  const cyan = T.cyan;
  const green = T.green;

  return (
    <section id="home" style={{minHeight:"100vh",position:"relative",display:"flex",alignItems:"center",justifyContent:"center",background:`radial-gradient(ellipse 80% 60% at 10% 40%,rgba(59,130,246,.13) 0%,transparent 65%),radial-gradient(ellipse 55% 50% at 88% 20%,rgba(6,182,212,.09) 0%,transparent 55%),${bg}`,overflow:"hidden"}}>
      <Particles dark={dark} />
      <div style={{position:"absolute",inset:0,pointerEvents:"none",backgroundImage:`linear-gradient(${dark?"rgba(59,130,246,.03)":"rgba(59,130,246,.05)"} 1px,transparent 1px),linear-gradient(90deg,${dark?"rgba(59,130,246,.03)":"rgba(59,130,246,.05)"} 1px,transparent 1px)`,backgroundSize:"60px 60px"}}/>
      <div style={{position:"relative",zIndex:1,textAlign:"center",padding:"0 24px",transform:`translateY(${py}px)`,maxWidth:860,margin:"0 auto"}}>
      
        <div style={{display:"inline-flex",alignItems:"center",gap:8,background:dark?"rgba(16,185,129,0.12)":"rgba(16,185,129,0.2)",border:"1px solid rgba(16,185,129,0.35)",borderRadius:999,padding:"7px 22px",marginBottom:30,animation:"hvFadeUp 1.4s ease .2s both"}}>
          <span style={{width:8,height:8,borderRadius:"50%",background:green,boxShadow:`0 0 10px ${green}`,display:"inline-block",animation:"hvPulse 3s infinite"}}/>
          <span style={{fontFamily:T.M,fontSize:12,color:green,letterSpacing:.5}}>Available for opportunities</span>
        </div>
      
        <h1 style={{fontFamily:T.D,fontWeight:800,margin:"0 0 10px",fontSize:clamp(40,8,96),lineHeight:1.0,color:text,letterSpacing:-2.5,animation:"hvFadeUp 1.5s ease .5s both"}}>
          K. Yeswanth<br/>
          <span style={{background:`linear-gradient(135deg,${accent} 30%,${cyan})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Kumar</span>
        </h1>
       
        <div style={{fontFamily:T.B,fontSize:clamp(17,2.5,26),color:muted,minHeight:44,marginBottom:8,animation:"hvFadeUp 1.5s ease .8s both"}}>
          <span style={{color:cyan,fontWeight:600}}>{typed}</span>
          <span style={{borderRight:`2.5px solid ${cyan}`,marginLeft:2,animation:"hvBlink 1s infinite"}}/>
        </div>
        <p style={{fontFamily:T.B,fontSize:14,color:muted,marginBottom:42,animation:"hvFadeUp 1.5s ease 1s both"}}>
          📍 Bengaluru, Karnataka, India &nbsp;·&nbsp; MCA Data Analytics (Jain University, 2027)
        </p>
       
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",animation:"hvFadeUp 1.5s ease 1.3s both"}}>
          {[
            {label:"View Projects →",  href:"#projects",  primary:true},
            {label:"My Experience",    href:"#experience",primary:false},
            {label:"Contact Me",       href:"#contact",   primary:false},
            {label:"Download CV",      href:"https://linkedin.com/in/yeswanth-kumar-k", target:"_blank", primary:false},
          ].map(b=>(
            <a key={b.label} href={b.href} target={b.target||"_self"} rel={b.target?"noopener noreferrer":undefined}
              style={{padding:"13px 28px",borderRadius:12,background:b.primary?`linear-gradient(135deg,${accent},${cyan})`:"transparent",border:b.primary?"none":`1.5px solid ${dark?T.border:T.borderLight}`,color:b.primary?"#fff":muted,fontFamily:T.B,fontWeight:600,fontSize:13,textDecoration:"none",transition:"all .4s ease",boxShadow:b.primary?"0 8px 28px rgba(59,130,246,0.35)":"none"}}
              onMouseEnter={e=>{if(b.primary){e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 16px 44px rgba(59,130,246,0.45)";}else{e.currentTarget.style.borderColor=accent;e.currentTarget.style.color=accent;}}}
              onMouseLeave={e=>{if(b.primary){e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 8px 28px rgba(59,130,246,0.35)";}else{e.currentTarget.style.borderColor=dark?T.border:T.borderLight;e.currentTarget.style.color=muted;}}}
            >{b.label}</a>
          ))}
        </div>
        <div style={{display:"flex",gap:12,justifyContent:"center",marginTop:28,animation:"hvFadeUp 1.5s ease 1.6s both"}}>
          {[
            {icon:"💼",label:"LinkedIn",href:"https://linkedin.com/in/yeswanth-kumar-k"},
            {icon:"🐙",label:"GitHub",  href:"https://github.com/YeswanthNani"},
            {icon:"📧",label:"Email",   href:"mailto:yeswanthkumark35@gmail.com"},
          ].map(s=>(
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              style={{display:"flex",alignItems:"center",gap:6,fontFamily:T.M,fontSize:11,color:muted,textDecoration:"none",padding:"6px 14px",border:`1px solid ${dark?T.border:T.borderLight}`,borderRadius:999,transition:"all .4s ease"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=accent;e.currentTarget.style.color=accent;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=dark?T.border:T.borderLight;e.currentTarget.style.color=muted;}}
            >{s.icon} {s.label}</a>
          ))}
        </div>
      </div>
     
      <div style={{position:"absolute",bottom:32,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,animation:"hvFadeUp 1.8s ease 2s both"}}>
        <span style={{fontFamily:T.M,fontSize:9,color:muted,letterSpacing:4}}>SCROLL</span>
        <div style={{width:1,height:50,background:`linear-gradient(180deg,${accent},transparent)`,animation:"hvScroll 3s ease-in-out infinite"}}/>
      </div>
      
      <style>{`
        @keyframes hvFadeUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
        @keyframes hvBlink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes hvPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(1.35)}}
        @keyframes hvScroll{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
      `}</style>
    </section>
  );
}