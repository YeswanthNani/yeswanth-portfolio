import { useState } from "react";
import { useInView } from "../hooks";
import { T } from "../utils/tokens";

export default function TimelineItem({item,idx}){
  const[ref,inView]=useInView(0.07);const[open,setOpen]=useState(false);
  const isL=idx%2===0;
  return(
    <div ref={ref} style={{display:"flex",justifyContent:isL?"flex-start":"flex-end",position:"relative",marginBottom:32,opacity:inView?1:0,transform:inView?"none":`translateX(${isL?-28:28}px)`,transition:`all .65s ease ${idx*.11}s`}}>
      <div style={{position:"absolute",left:"50%",top:24,transform:"translateX(-50%)",width:14,height:14,borderRadius:"50%",background:item.color,border:`3px solid ${T.bg}`,boxShadow:`0 0 14px ${item.color}88`,zIndex:2}}/>
      <div onClick={()=>setOpen(o=>!o)} style={{width:"44%",background:T.surface,border:`1px solid ${open?item.color+"55":T.border}`,borderRadius:16,padding:"18px 22px",cursor:"pointer",transition:"all .22s",boxShadow:open?`0 8px 32px ${item.color}18`:"none",marginRight:isL?"6%":0,marginLeft:!isL?"6%":0}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
          <span style={{fontFamily:T.M,fontSize:9,fontWeight:700,padding:"3px 10px",borderRadius:6,background:`${item.color}18`,color:item.color,letterSpacing:1}}>{item.badge}</span>
          <span style={{fontFamily:T.M,fontSize:10,color:T.muted}}>{item.period}</span>
        </div>
        <h3 style={{fontFamily:T.D,fontWeight:700,fontSize:15,color:T.text,margin:"0 0 4px"}}>{item.role}</h3>
        <p style={{fontFamily:T.B,fontSize:12,color:item.color,fontWeight:600,margin:"0 0 10px"}}>{item.company}</p>
        <div style={{overflow:"hidden",maxHeight:open?"400px":"0",transition:"max-height .4s ease"}}>
          <ul style={{margin:"6px 0 0",paddingLeft:16}}>
            {item.points.map((pt,j)=><li key={j} style={{fontFamily:T.B,fontSize:12,color:T.muted,marginBottom:6,lineHeight:1.6}}>{pt}</li>)}
          </ul>
        </div>
        <div style={{marginTop:8,fontFamily:T.M,fontSize:9,color:T.muted,letterSpacing:1}}>{open?"▲ COLLAPSE":"▼ EXPAND"}</div>
      </div>
    </div>
  );
}