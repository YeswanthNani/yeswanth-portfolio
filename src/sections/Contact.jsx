import { useState } from "react";
import { useInView } from "../hooks";
import { T } from "../utils/tokens";

export default function Contact(){
  const[ref,inView]=useInView();
  const[form,setForm]=useState({name:"",email:"",subject:"",msg:""});
  const[errors,setErrors]=useState({});const[sent,setSent]=useState(false);const[focus,setFocus]=useState("");
  const validate=()=>{const e={};if(!form.name.trim())e.name="Required";if(!/\S+@\S+\.\S+/.test(form.email))e.email="Valid email required";if(!form.subject.trim())e.subject="Required";if(form.msg.length<10)e.msg="At least 10 chars";return e;};
  const set=(k,v)=>{setForm(f=>({...f,[k]:v}));setErrors(e=>({...e,[k]:""}))} ;

  const FloatField=({id,label,big})=>{
    const active=focus===id||form[id];
    return(
      <div style={{position:"relative",marginBottom:18}}>
        <label style={{position:"absolute",left:16,top:big?(active?9:17):(active?7:"50%"),transform:!big&&!active?"translateY(-50%)":"none",fontSize:active?9:13,color:active?T.accent:T.muted,transition:"all .2s",pointerEvents:"none",fontFamily:T.B,letterSpacing:active?1:0,textTransform:active?"uppercase":"none",zIndex:1}}>{label}</label>
        {big
          ?<textarea value={form[id]} rows={5} onFocus={()=>setFocus(id)} onBlur={()=>setFocus("")} onChange={e=>set(id,e.target.value)} style={{width:"100%",padding:active?"26px 16px 10px":"16px",background:T.bg,border:`1.5px solid ${errors[id]?"#EF4444":focus===id?T.accent:T.border}`,borderRadius:12,outline:"none",resize:"none",color:T.text,fontFamily:T.B,fontSize:14,transition:"border .2s",boxSizing:"border-box"}}/>
          :<input type="text" value={form[id]} onFocus={()=>setFocus(id)} onBlur={()=>setFocus("")} onChange={e=>set(id,e.target.value)} style={{width:"100%",padding:active?"22px 16px 8px":"15px 16px",background:T.bg,border:`1.5px solid ${errors[id]?"#EF4444":focus===id?T.accent:T.border}`,borderRadius:12,outline:"none",color:T.text,fontFamily:T.B,fontSize:14,transition:"border .2s",boxSizing:"border-box"}}/>
        }
        {errors[id]&&<p style={{fontFamily:T.M,fontSize:9,color:"#EF4444",margin:"4px 0 0"}}>{errors[id]}</p>}
      </div>
    );
  };

  return(
    <section id="contact" ref={ref} style={{padding:"100px 6vw 90px",background:T.bg}}>
      <div style={{textAlign:"center",marginBottom:56}}>
        <p style={{fontFamily:T.M,fontSize:11,color:T.cyan,letterSpacing:4,textTransform:"uppercase",marginBottom:10}}>Get In Touch</p>
        <h2 style={{fontFamily:T.D,fontWeight:800,fontSize:"clamp(28px,4vw,50px)",color:T.text,margin:0,letterSpacing:-1}}>Contact<span style={{color:T.accent}}>.</span></h2>
        <p style={{fontFamily:T.B,fontSize:15,color:T.muted,marginTop:10}}>Available for full-time roles & freelance projects</p>
      </div>
      <div style={{maxWidth:600,margin:"0 auto"}}>
        {sent?(
          <div style={{textAlign:"center",padding:"60px 40px",background:"rgba(16,185,129,.07)",border:"2px solid rgba(16,185,129,.3)",borderRadius:20,animation:"ctFade .5s ease"}}>
            <div style={{fontSize:72,marginBottom:16}}>🚀</div>
            <h3 style={{fontFamily:T.D,fontWeight:800,fontSize:24,color:T.text,margin:"0 0 10px"}}>Message Sent!</h3>
            <p style={{fontFamily:T.B,color:T.muted,fontSize:15}}>Thanks for reaching out — I'll respond within 24 hours.</p>
          </div>
        ):(
          <div style={{background:T.surface,borderRadius:20,padding:"36px",border:`1px solid ${T.border}`,opacity:inView?1:0,transform:inView?"none":"translateY(32px)",transition:"all .8s ease"}}>
            <div className="ct-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
              <FloatField id="name" label="Your Name"/>
              <FloatField id="email" label="Email Address"/>
            </div>
            <FloatField id="subject" label="Subject / Role"/>
            <FloatField id="msg" label="Message" big/>
            <button onClick={()=>{const e=validate();if(Object.keys(e).length){setErrors(e);return;}setSent(true);}}
              style={{width:"100%",padding:"14px",borderRadius:12,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${T.accent},${T.cyan})`,color:"#fff",fontFamily:T.D,fontWeight:700,fontSize:15,boxShadow:"0 8px 28px rgba(59,130,246,0.35)",transition:"all .25s"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 16px 44px rgba(59,130,246,0.45)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 8px 28px rgba(59,130,246,0.35)";}}>
              Send Message →
            </button>
          </div>
        )}
        <div style={{display:"flex",gap:10,justifyContent:"center",marginTop:28,flexWrap:"wrap"}}>
          {[
            {icon:"📧",label:"yeswanthkumark35@gmail.com",href:"mailto:yeswanthkumark35@gmail.com"},
            {icon:"📱",label:"+91 6301935279",            href:"tel:+916301935279"},
            {icon:"💼",label:"LinkedIn",                  href:"https://linkedin.com/in/yeswanth-kumar-k"},
            {icon:"🐙",label:"GitHub",                    href:"https://github.com/YeswanthNani"},
          ].map(l=>(
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
              style={{display:"flex",alignItems:"center",gap:7,padding:"9px 16px",borderRadius:12,border:`1px solid ${T.border}`,background:T.surface,color:T.muted,textDecoration:"none",fontFamily:T.B,fontSize:12,transition:"all .2s"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=T.accent;e.currentTarget.style.color=T.accent;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color=T.muted;}}>
              {l.icon} {l.label}
            </a>
          ))}
        </div>
      </div>
      <style>{`@keyframes ctFade{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}@media(max-width:540px){.ct-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}