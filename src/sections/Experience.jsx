import { useInView } from "../hooks";
import { T } from "../utils/tokens";
import { EXPERIENCE, CERTS } from "../data/cvData";
import TimelineItem from "../components/TimelineItem";
import CertCard from "../components/CertCard";

export default function Experience({ dark }){
  const[ref,inView]=useInView(0.05);
  return (
    <section id="experience" ref={ref} style={{padding:"100px 6vw 90px",background:dark ? T.surface : T.surfaceLight}}>
      <div style={{textAlign:"center",marginBottom:60}}>
        <p style={{fontFamily:T.M,fontSize:11,color:T.cyan,letterSpacing:4,textTransform:"uppercase",marginBottom:10}}>My Journey</p>
        <h2 style={{fontFamily:T.D,fontWeight:800,fontSize:"clamp(28px,4vw,50px)",color:dark ? T.text : T.textLight,margin:0,letterSpacing:-1}}>Experience & Education<span style={{color:T.accent}}>.</span></h2>
      </div>
      <div style={{maxWidth:780,margin:"0 auto",position:"relative",marginBottom:80}}>
        <div style={{position:"absolute",left:"50%",top:0,bottom:0,width:2,background:`linear-gradient(180deg,${T.accent},${T.cyan},transparent)`,transform:"translateX(-50%)"}}/>
        {EXPERIENCE.map((item,i)=><TimelineItem key={i} item={item} idx={i} dark={dark}/>)}
      </div>
      <div style={{maxWidth:960,margin:"0 auto"}}>
        <p style={{fontFamily:T.M,fontSize:11,color:T.cyan,letterSpacing:4,textTransform:"uppercase",textAlign:"center",marginBottom:28}}>Certifications & Achievements</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}>
          {CERTS.map((c,i)=><CertCard key={c.name} cert={c} idx={i} dark={dark}/>)}
        </div>
      </div>
      <style>{`@media(max-width:640px){.tl-line{left:14px!important}}`}</style>
    </section>
  );
}