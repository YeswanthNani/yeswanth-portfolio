import { T } from "../utils/tokens";

export default function Footer(){
  return(
    <footer style={{padding:"26px 6vw",background:T.surface,borderTop:`1px solid ${T.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
      <span style={{fontFamily:T.D,fontWeight:800,fontSize:20,color:T.text}}>YK<span style={{color:T.accent}}>.</span></span>
      <p style={{fontFamily:T.B,fontSize:13,color:T.muted,margin:0}}>© 2025 K. Yeswanth Kumar · Built with <span style={{color:T.accent}}>React.js</span> · No libraries</p>
      <div style={{display:"flex",gap:8,alignItems:"center"}}>
        {[{href:"https://linkedin.com/in/yeswanth-kumar-k",label:"💼"},{href:"https://github.com/YeswanthNani",label:"🐙"}].map(l=>(
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
            style={{fontSize:18,textDecoration:"none",opacity:.65,transition:"opacity .2s"}}
            onMouseEnter={e=>e.currentTarget.style.opacity="1"}
            onMouseLeave={e=>e.currentTarget.style.opacity=".65"}
          >{l.label}</a>
        ))}
        <a href="#home"
          style={{fontFamily:T.M,fontSize:11,color:T.muted,textDecoration:"none",padding:"6px 14px",border:`1px solid ${T.border}`,borderRadius:8,transition:"all .2s",marginLeft:4}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor=T.accent;e.currentTarget.style.color=T.accent;}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color=T.muted;}}>
          ↑ Top
        </a>
      </div>
    </footer>
  );
}