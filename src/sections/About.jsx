import { useInView, useCounter } from "../hooks";
import { T } from "../utils/tokens";

export default function About({ dark }){
  const[ref,inView]=useInView();
 
  const c0=useCounter(30,inView, 2500),c1=useCounter(25,inView, 2500),c2=useCounter(40,inView, 2500),c3=useCounter(35,inView, 2500);
  const counts=[
    {v:c0,s:"%",l:"Page Load Improvement",icon:"⚡"},
    {v:c1,s:"%",l:"Faster Dev Cycles",icon:"🚀"},
    {v:c2,s:"+",l:"Reusable Components",icon:"🧩"},
    {v:c3,s:"%",l:"DB Query Optimisation",icon:"🗄️"},
  ];
  return (
    <section id="about" style={{padding:"100px 6vw 90px",background:dark ? T.bg : "#f8fafc"}}>
      <div style={{textAlign:"center",marginBottom:60}}>
        <p style={{fontFamily:T.M,fontSize:11,color:T.cyan,letterSpacing:4,textTransform:"uppercase",marginBottom:10}}>Who I Am</p>
        <h2 style={{fontFamily:T.D,fontWeight:800,fontSize:"clamp(28px,4vw,50px)",color:dark?T.text:T.textLight,margin:0,letterSpacing:-1}}>About Me<span style={{color:T.accent}}>.</span></h2>
      </div>
      <div ref={ref} style={{maxWidth:1060,margin:"0 auto"}}>
     
        <div className="ab-row" style={{display:"grid",gridTemplateColumns:"1fr 1.6fr",gap:64,alignItems:"center",marginBottom:60}}>
          <div style={{opacity:inView?1:0,transform:inView?"none":"translateX(-40px)",transition:"all 1.4s ease",display:"flex",justifyContent:"center"}}>
           
            <div style={{width:260,height:260,background:`linear-gradient(135deg,rgba(59,130,246,.22),rgba(6,182,212,.18))`,border:"1px solid rgba(59,130,246,.3)",borderRadius:"30% 70% 55% 45%/40% 35% 65% 60%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:88,boxShadow:"0 0 70px rgba(59,130,246,0.18)",animation:inView?"abMorph 15s ease-in-out infinite":"none"}}>👨‍💻</div>
          </div>
          <div style={{opacity:inView?1:0,transform:inView?"none":"translateX(40px)",transition:"all 1.4s ease 0.4s"}}>
            <p style={{fontFamily:T.B,fontSize:16,color:dark?T.muted:T.mutedLight,lineHeight:1.9,marginBottom:18}}>
              High-impact <strong style={{color:T.accent}}>Frontend Developer</strong> with 1+ year of production experience building React.js applications that measurably improve performance, reduce development cycles, and drive real business outcomes.
            </p>
            <p style={{fontFamily:T.B,fontSize:16,color:dark?T.muted:T.mutedLight,lineHeight:1.9,marginBottom:28}}>
              Currently at <strong style={{color:T.accent}}>Basel Dynamics Tech Solutions</strong> as an Associate Engineer. Pursuing <strong style={{color:T.cyan}}>MCA in Data Analytics</strong> at Jain University (2027). Fluent in English, Telugu, Tamil and Kannada.
            </p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[
                ["📍","Bengaluru, Karnataka, India"],
                ["🎓","MCA Data Analytics — Jain University (2027)"],
                ["💼","Associate Engineer @ Basel Dynamics"],
                ["📱","+91 6301935279"],
                ["📧","yeswanthkumark35@gmail.com"],
                ["🌐","English · Telugu · Tamil · Kannada"],
              ].map(([ic,v])=>(
                <div key={v} style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                  <span style={{fontSize:13,flexShrink:0,marginTop:1}}>{ic}</span>
                  <span style={{fontFamily:T.B,fontSize:13,color:dark?T.muted:T.mutedLight,lineHeight:1.55}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
       
        <div className="ab-stats" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
          {counts.map((s,i)=>(
            <div key={s.l} style={{textAlign:"center",padding:"26px 16px",background:"rgba(59,130,246,0.06)",border:"1px solid rgba(59,130,246,0.15)",borderRadius:16,opacity:inView?1:0,transform:inView?"none":"translateY(24px)",transition:`all 1.1s cubic-bezier(0.25, 1, 0.5, 1) ${i*0.2}s`}}>
              <div style={{fontSize:28,marginBottom:8}}>{s.icon}</div>
              <div style={{fontFamily:T.D,fontWeight:800,fontSize:40,background:`linear-gradient(135deg,${T.accent},${T.cyan})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1}}>{s.v}{s.s}</div>
              <div style={{fontFamily:T.B,fontSize:12,color:dark?T.muted:T.mutedLight,marginTop:8,lineHeight:1.4}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes abMorph{0%,100%{border-radius:30% 70% 55% 45%/40% 35% 65% 60%}50%{border-radius:70% 30% 40% 60%/60% 65% 35% 40%}}@media(max-width:780px){.ab-row{grid-template-columns:1fr!important}.ab-stats{grid-template-columns:1fr 1fr!important}}`}</style>
    </section>
  );
}