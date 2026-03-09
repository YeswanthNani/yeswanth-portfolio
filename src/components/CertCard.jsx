import { useState } from "react";
import { useInView } from "../hooks";
import { T } from "../utils/tokens";

export default function CertCard({cert,idx}){
  const[ref,inView]=useInView(0.07);const[hov,setHov]=useState(false);
  return(
    <div ref={ref} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:T.bg,border:`1px solid ${hov?cert.color+"55":T.border}`,borderRadius:14,padding:"18px 20px",opacity:inView?1:0,transform:inView?"none":"translateY(16px)",transition:`all .5s ease ${idx*.07}s`,display:"flex",flexDirection:"column",gap:6,boxShadow:hov?`0 8px 28px ${cert.color}18`:"none"}}>
      <div style={{display:"flex",alignItems:"flex-start",gap:12}}>
        <div style={{width:40,height:40,borderRadius:10,background:`${cert.color}18`,border:`1px solid ${cert.color}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{cert.icon}</div>
        <div style={{flex:1,minWidth:0}}>
          <p style={{fontFamily:T.B,fontWeight:700,fontSize:13,color:hov?T.text:T.text,margin:0,lineHeight:1.4}}>{cert.name}</p>
          <p style={{fontFamily:T.B,fontSize:12,color:cert.color,fontWeight:600,margin:"4px 0 2px"}}>{cert.org}</p>
          <p style={{fontFamily:T.M,fontSize:10,color:T.muted,margin:0,lineHeight:1.5}}>{cert.detail}</p>
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"flex-end",marginTop:2}}>
        <span style={{fontFamily:T.M,fontSize:10,color:cert.color,padding:"3px 10px",background:`${cert.color}14`,borderRadius:6,border:"1px solid ${cert.color}33",letterSpacing:.5}}>{cert.year}</span>
      </div>
    </div>
  );
}