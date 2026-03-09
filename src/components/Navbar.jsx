import { useState, useEffect } from "react";
import { T } from "../utils/tokens";

export default function Navbar({active, dark, setDark}){
  const[scrolled,setScrolled]=useState(false);const[open,setOpen]=useState(false);
  useEffect(()=>{const f=()=>setScrolled(window.scrollY>50);window.addEventListener("scroll",f);return()=>window.removeEventListener("scroll",f);},[]);
  const links=["Home","About","Skills","Projects","Experience","Contact"];
  

  const navBg=scrolled?(dark?"rgba(6,10,18,0.95)":"rgba(255,255,255,0.95)"):"transparent";
  const txt=dark?T.text:T.textLight;
  const border=scrolled?(dark?T.border:T.borderLight):"none";
  const accent = T.accent; 

  return (
    <>
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:300,height:64,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 6vw",background:navBg,backdropFilter:scrolled?"blur(18px)":"none",borderBottom:border,transition:"all .3s ease"}}>
        <a href="#home" style={{textDecoration:"none",display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontFamily:T.D,fontWeight:800,fontSize:22,color:dark?T.text:T.textLight}}>YK<span style={{color:accent}}>.</span></span>
        </a>
        
       
        <div className="nv-dk" style={{display:"flex",gap:2, alignItems:"center"}}>
          {links.map(l=>{
            const id=l.toLowerCase(),isA=active===id;
            return(
              <a key={l} href={`#${id}`} style={{fontFamily:T.B,fontSize:13,fontWeight:500,color:isA?accent:(dark?T.muted:T.mutedLight),textDecoration:"none",padding:"6px 14px",borderRadius:8,background:isA?(dark?"rgba(59,130,246,0.1)":"rgba(59,130,246,0.1)"):"transparent",border:isA?"1px solid rgba(59,130,246,0.28)":"1px solid transparent",transition:"all .2s"}}
                onMouseEnter={e=>{if(!isA){e.target.style.color=dark?T.text:T.textLight;e.target.style.background=dark?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.04)";}}}
                onMouseLeave={e=>{if(!isA){e.target.style.color=dark?T.muted:T.mutedLight;e.target.style.background="transparent";}}}
              >{l}</a>
            );
          })}
          
          
          <button onClick={()=>setDark(d=>!d)} style={{
            background:dark?T.surfaceB:T.borderLight, 
            border:dark?`1px solid ${T.border}`:`1px solid #cbd5e1`, 
            borderRadius: 999,
            width: 40, height: 22, 
            cursor: "pointer", 
            position: "relative", 
            transition: "background 0.3s",
          }}>
            <span style={{
              position: "absolute", top: 3, left: dark ? 19 : 3,
              width: 16, height: 16, borderRadius: "50%",
              background: dark ? accent : "#f59e0b", transition: "left 0.3s",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10,
            }}>{dark ? "🌙" : "☀️"}</span>
          </button>
         
        </div>

        <button onClick={()=>setOpen(o=>!o)} className="nv-mb" style={{display:"none",background:"none",border:"none",color:txt,fontSize:22,cursor:"pointer",padding:6}}>{open?"✕":"☰"}</button>
      </nav>
      
      {open&&(
        <div style={{position:"fixed",top:64,left:0,right:0,zIndex:299,background:dark?T.surface:T.surfaceLight,borderBottom:border,padding:"12px 20px",display:"flex",flexDirection:"column",gap:2}}>
          {links.map(l=>(
            <a key={l} href={`#${l.toLowerCase()}`} onClick={()=>setOpen(false)} style={{fontFamily:T.B,fontSize:15,color:txt,textDecoration:"none",padding:"12px 8px",borderBottom:border}}>{l}</a>
          ))}
        </div>
      )}
      <style>{`@media(max-width:780px){.nv-dk{display:none!important}.nv-mb{display:block!important}}`}</style>
    </>
  );
}