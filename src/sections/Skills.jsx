import { useState, useEffect } from "react";
import { useInView } from "../hooks";
import { T } from "../utils/tokens";
import { SKILLS, SKILL_CATS, SKILL_VIEWS } from "../data/cvData";
import ArcRing from "../components/ArcRing";

function HexCell({skill,idx,inView,dark}){
  const[hov,setHov]=useState(false);const[fill,setFill]=useState(false);
  useEffect(()=>{if(inView){const t=setTimeout(()=>setFill(true),idx*95+150);return()=>clearTimeout(t);}},[inView,idx]);
  const W=128,H=148,hp=`M${W/2},7 L${W-7},${H*.27} L${W-7},${H*.73} L${W/2},${H-7} L7,${H*.73} L7,${H*.27} Z`;
  const cid=`hx${idx}`;
  return(
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{width:W,height:H,position:"relative",cursor:"default",
      
        transform:hov?"scale(1.12) translateY(-7px)":inView?"scale(1)":"scale(0.55)",
        opacity:inView?1:0,transition:`transform .8s cubic-bezier(.34,1.56,.64,1) ${idx*.15}s,opacity .6s ease ${idx*.15}s`,
        filter:hov?`drop-shadow(0 8px 22px ${skill.color}66)`:`drop-shadow(0 2px 8px ${skill.color}22)`}}>
      <svg width={W} height={H} style={{position:"absolute",inset:0}}>
        <defs><clipPath id={cid}><path d={hp}/></clipPath></defs>
        <path d={hp} fill={dark?T.surface:T.surfaceLight} stroke={`${skill.color}44`} strokeWidth={1.5}/>
        <rect x={0} y={H*(1-(fill?skill.level/100:0))} width={W} height={H}
          fill={`${skill.color}2A`} clipPath={`url(#${cid})`}
      
          style={{transition:`y 2.5s cubic-bezier(.4,0,.2,1) ${idx*.12}s`}}/>
        {fill&&<path d={`M0,${H*(1-skill.level/100)} Q${W/4},${H*(1-skill.level/100)-6} ${W/2},${H*(1-skill.level/100)} T${W},${H*(1-skill.level/100)}`}
          fill="none" stroke={`${skill.color}55`} strokeWidth={2} clipPath={`url(#${cid})`}
          style={{animation:"hxWave 3s ease-in-out infinite"}}/>}
        {hov&&<path d={hp} fill="none" stroke={skill.color} strokeWidth={2.2} opacity={.95}/>}
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:3}}>
        <span style={{fontSize:24,lineHeight:1}}>{skill.icon}</span>
        <span style={{fontFamily:T.D,fontWeight:800,fontSize:17,color:skill.color}}>{skill.level}<span style={{fontSize:10}}>%</span></span>
        <span style={{fontFamily:T.B,fontSize:9.5,fontWeight:500,color:hov?dark?T.text:T.textLight:dark?T.muted:T.mutedLight,textAlign:"center",lineHeight:1.3,maxWidth:86,transition:"color .3s"}}>{skill.name}</span>
      </div>
    </div>
  );
}

function HexView({skills,inView,dark}){
  return(
    <div style={{maxWidth:960,margin:"0 auto"}}>
      <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"8px 5px"}}>
        {skills.map((s,i)=>{const row=Math.floor(i/4);return(
          <div key={s.name} style={{marginTop:row%2===1?-28:0,marginLeft:row%2===1&&i%4===0?66:0}}>
            <HexCell skill={s} idx={i} inView={inView} dark={dark}/>
          </div>
        );})}
      </div>
      <style>{`@keyframes hxWave{0%,100%{transform:translateX(0)}50%{transform:translateX(-12px)}}`}</style>
    </div>
  );
}

function TerminalView({skills,inView,dark}){
  const[revealed,setRevealed]=useState(0);const[typed,setTyped]=useState([]);
  useEffect(()=>{
    if(!inView)return;
    setRevealed(0);setTyped([]);
 
    skills.forEach((s,i)=>setTimeout(()=>{setRevealed(r=>r+1);setTyped(t=>[...t,s]);},i*250+500));
  },[inView,skills.length]);
  const bar=l=>"█".repeat(Math.round(l/5))+"░".repeat(20-Math.round(l/5));
  return(
    <div style={{maxWidth:800,margin:"0 auto"}}>
      <div style={{background:"#020810",border:`1px solid ${dark?T.border:T.borderLight}`,borderRadius:16,overflow:"hidden",fontFamily:T.M,boxShadow:"0 0 50px rgba(59,130,246,0.14)",position:"relative"}}>
        <div style={{background:dark?T.surface:T.surfaceLight,padding:"10px 16px",display:"flex",alignItems:"center",gap:8,borderBottom:`1px solid ${dark?T.border:T.borderLight}`}}>
          {["#EF4444","#F59E0B","#10B981"].map(c=><div key={c} style={{width:12,height:12,borderRadius:"50%",background:c,opacity:.88}}/>)}
          <span style={{marginLeft:8,fontSize:11,color:dark?T.muted:T.mutedLight}}>yeswanth@portfolio:~/skills$ <span style={{color:T.accent}}>cat skills.json</span></span>
          <div style={{marginLeft:"auto",display:"flex",gap:6}}>
            {["bash","v3.0"].map(t=><span key={t} style={{fontSize:9,padding:"2px 8px",borderRadius:4,background:"rgba(59,130,246,0.12)",color:T.accent,letterSpacing:1}}>{t}</span>)}
          </div>
        </div>
        <div style={{padding:"18px 22px 22px",minHeight:360,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",left:0,right:0,height:2,background:"rgba(59,130,246,0.07)",animation:"tmScan 5s linear infinite",pointerEvents:"none"}}/>
          <p style={{fontSize:11,color:T.accent,marginBottom:4}}>$ <span style={{color:dark?T.muted:T.mutedLight}}>Initializing skill matrix for K. Yeswanth Kumar...</span></p>
          <p style={{fontSize:11,color:T.green,marginBottom:12}}>✓ <span style={{color:dark?T.muted:T.mutedLight}}>Found {skills.length} skills. Loading...</span></p>
          <p style={{fontSize:11,color:dark?T.muted:T.mutedLight,marginBottom:14,opacity:.5}}>{"─".repeat(50)}</p>
          {typed.map((s,i)=>(
            <div key={s.name} style={{display:"grid",gridTemplateColumns:"22px 180px 1fr 44px",gap:10,alignItems:"center",marginBottom:10,animation:"tmFade .4s ease both",paddingBottom:7,borderBottom:i<typed.length-1?`1px solid rgba(27,37,64,0.5)`:"none"}}>
              <span style={{fontSize:13}}>{s.icon}</span>
              <span style={{fontSize:12,fontWeight:600,color:s.color,overflow:"hidden",whiteSpace:"nowrap",animation:"tmType .5s steps(22) both"}}>{s.name}</span>
              <span style={{fontSize:10,color:s.color,opacity:.65,fontFamily:T.M,letterSpacing:-.5}}>{bar(s.level)}</span>
              <span style={{fontSize:12,fontWeight:700,color:s.level>=90?T.green:s.level>=80?T.accent:T.gold,textAlign:"right"}}>{s.level}%</span>
            </div>
          ))}
          {inView&&revealed<skills.length&&(
            <div style={{display:"flex",alignItems:"center",gap:6,marginTop:6}}>
              <span style={{color:T.accent,fontSize:12}}>$</span>
              <span style={{width:8,height:14,background:T.accent,display:"inline-block",animation:"tmBlink .8s step-end infinite"}}/>
            </div>
          )}
          {revealed>=skills.length&&inView&&(
            <div style={{marginTop:10}}>
              <p style={{fontSize:11,color:dark?T.muted:T.mutedLight,opacity:.5}}>{"─".repeat(50)}</p>
              <p style={{fontSize:11,color:T.green,marginTop:6}}>✓ <span style={{color:dark?T.muted:T.mutedLight}}>All {skills.length} skills loaded. Ready to ship. 🚀</span></p>
              <p style={{fontSize:11,color:T.accent,marginTop:4}}>$ <span style={{animation:"tmBlink 1s step-end infinite",display:"inline-block",width:7,height:12,background:T.accent,verticalAlign:"middle"}}/></p>
            </div>
          )}
        </div>
      </div>
      <style>{`@keyframes tmScan{0%{top:-2px}100%{top:calc(100% + 2px)}}@keyframes tmFade{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}@keyframes tmType{from{width:0;opacity:0}to{opacity:1}}@keyframes tmBlink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </div>
  );
}

function OrbitView({skills,inView,dark}){
  return(
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(118px,1fr))",gap:"28px 14px",maxWidth:960,margin:"0 auto"}}>
      {skills.map((s,i)=><ArcRing key={s.name} skill={s} inView={inView} idx={i} dark={dark}/>)}
    </div>
  );
}

export default function Skills({ dark }){
  const[secRef,inView]=useInView(0.05);
  const[view,setView]=useState("orbit");
  const[cat,setCat]=useState("All");
  const[trans,setTrans]=useState(false);
  const filtered=cat==="All"?SKILLS:SKILLS.filter(s=>s.cat===cat);
  const switchView=v=>{if(v===view)return;setTrans(true);setTimeout(()=>{setView(v);setTrans(false);},270);};

  return (
    <section id="skills" ref={secRef} style={{padding:"100px 6vw 110px",background:`radial-gradient(ellipse 80% 50% at 50% 0%,rgba(59,130,246,.07) 0%,transparent 60%),${dark?T.surface:T.surfaceLight}`,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,pointerEvents:"none",backgroundImage:`linear-gradient(${dark?"rgba(59,130,246,.03)":"rgba(59,130,246,.05)"} 1px,transparent 1px),linear-gradient(90deg,${dark?"rgba(59,130,246,.03)":"rgba(59,130,246,.05)"} 1px,transparent 1px)`,backgroundSize:"55px 55px"}}/>
      <div style={{textAlign:"center",marginBottom:50,position:"relative"}}>
        <p style={{fontFamily:T.M,fontSize:11,color:T.cyan,letterSpacing:4,textTransform:"uppercase",marginBottom:10,opacity:inView?1:0,transition:"opacity .8s ease"}}>Expertise</p>
        <h2 style={{fontFamily:T.D,fontWeight:800,fontSize:"clamp(30px,5vw,56px)",color:dark?T.text:T.textLight,margin:0,letterSpacing:-1.5,opacity:inView?1:0,transform:inView?"none":"translateY(20px)",transition:"all .8s ease"}}>Technical Skills<span style={{color:T.accent}}>.</span></h2>
        <p style={{fontFamily:T.B,fontSize:15,color:dark?T.muted:T.mutedLight,marginTop:10,opacity:inView?1:0,transition:"opacity .8s ease .2s"}}>Switch views to explore my full stack in a different dimension</p>
        <p style={{fontFamily:T.M,fontSize:11,color:dark?T.muted:T.mutedLight,marginTop:6,opacity:inView?0.6:0,transition:"opacity .8s ease .3s"}}>{SKILLS.length} skills across {SKILL_CATS.length-1} categories</p>
      </div>
      <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:38,opacity:inView?1:0,transition:"opacity .8s ease .3s",flexWrap:"wrap"}}>
        {SKILL_VIEWS.map(v=>(
          <button key={v.id} onClick={()=>switchView(v.id)}
            style={{padding:"9px 24px",borderRadius:12,cursor:"pointer",border:`1px solid ${view===v.id?T.accent+"55":dark?T.border:T.borderLight}`,background:view===v.id?`linear-gradient(135deg,rgba(59,130,246,0.2),rgba(6,182,212,0.12))`:dark?T.surface:T.surfaceLight,color:view===v.id?dark?T.text:T.textLight:dark?T.muted:T.mutedLight,fontFamily:T.M,fontSize:13,fontWeight:600,transition:"all .3s",boxShadow:view===v.id?"0 0 18px rgba(59,130,246,0.2)":"none",display:"flex",alignItems:"center",gap:7}}>
            <span style={{fontSize:14,color:view===v.id?T.accent:dark?T.muted:T.mutedLight}}>{v.icon}</span>{v.label}
          </button>
        ))}
      </div>
      <div style={{display:"flex",gap:8,justifyContent:"center",marginBottom:46,flexWrap:"wrap",opacity:inView?1:0,transition:"opacity .8s ease .4s"}}>
        {SKILL_CATS.map(c=>{
          const count=c==="All"?SKILLS.length:SKILLS.filter(s=>s.cat===c).length;
          const isA=cat===c;
          return(
            <button key={c} onClick={()=>setCat(c)}
              style={{padding:"7px 18px",borderRadius:999,cursor:"pointer",background:isA?`linear-gradient(135deg,${T.accent},${T.cyan})`:"transparent",border:`1px solid ${isA?"transparent":dark?T.border:T.borderLight}`,color:isA?"#fff":dark?T.muted:T.mutedLight,fontFamily:T.B,fontWeight:500,fontSize:13,transition:"all .3s",boxShadow:isA?"0 4px 18px rgba(59,130,246,0.3)":"none"}}>
              {c} <span style={{fontSize:10,opacity:isA?.8:.5}}>({count})</span>
            </button>
          );
        })}
      </div>
      <div style={{opacity:trans?0:1,transform:trans?"scale(.97) translateY(8px)":"none",transition:"opacity .4s ease,transform .4s ease"}}>
        {view==="orbit"    && <OrbitView    skills={filtered} inView={inView&&!trans} dark={dark}/>}
        {view==="hex"      && <HexView      skills={filtered} inView={inView&&!trans} dark={dark}/>}
        {view==="terminal" && <TerminalView skills={filtered} inView={inView&&!trans} dark={dark}/>}
      </div>
      <div style={{display:"flex",gap:22,justifyContent:"center",flexWrap:"wrap",marginTop:52,opacity:inView?1:0,transition:"opacity .8s ease .5s"}}>
        {[{l:"Expert (90%+)",c:T.cyan},{l:"Proficient (80–89%)",c:T.accent},{l:"Competent (70–79%)",c:T.gold}].map(x=>(
          <div key={x.l} style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:10,height:10,borderRadius:"50%",background:x.c,boxShadow:`0 0 6px ${x.c}`}}/>
            <span style={{fontFamily:T.B,fontSize:12,color:dark?T.muted:T.mutedLight}}>{x.l}</span>
          </div>
        ))}
      </div>
      <div style={{maxWidth:900,margin:"34px auto 0",textAlign:"center",opacity:inView?1:0,transition:"opacity .8s ease .6s"}}>
        <p style={{fontFamily:T.M,fontSize:10,color:dark?T.muted:T.mutedLight,letterSpacing:3,marginBottom:14}}>ALSO FAMILIAR WITH</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center"}}>
          {["ECMAScript 2015+","Fetch API","Dynamic Routing","State Management","Component Optimization","Code Reusability","Re-render Minimization","RESTful API Design","DB Query Optimization","MVC Pattern","Singleton Pattern","Flexbox / CSS Grid","npm","SDLC","Inline Validation","Pixel-Accurate UI Cloning","SPA Architecture","Cross-Browser Compatibility","Mobile-First Responsive Design","DOM Manipulation","Event Handling","Debounce & Caching","Stored Procedures","Indexing & Joins"].map((t,i)=>(
            <span key={t} style={{padding:"5px 14px",borderRadius:8,fontSize:11,fontFamily:T.M,background:"rgba(59,130,246,0.06)",border:"1px solid rgba(59,130,246,0.12)",color:dark?T.muted:T.mutedLight,opacity:inView?1:0,transition:`opacity .5s ease ${.6+i*.05}s`}}>{t}</span>
          ))}
        </div>
      </div>
      <style>{`@keyframes skGlow{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}@keyframes skRot{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </section>
  );
}