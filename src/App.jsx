import { useState, useEffect } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import AiChatbot from "./components/AiChatbot"; 
import { T } from "./utils/tokens";

export default function App(){
  const[loaded,setLoaded]=useState(false);
  const[active,setActive]=useState("home");
  const[dark,setDark]=useState(true); 


  useEffect(()=>{
    if(!loaded)return;
    const ids=["home","about","skills","projects","experience","contact"];
    const obs=new IntersectionObserver(
      entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id);}),
      {threshold:.3}
    );
    ids.forEach(id=>{const el=document.getElementById(id);if(el)obs.observe(el);});
    return()=>obs.disconnect();
  },[loaded]);

  
  useEffect(() => {
    document.body.style.background = dark ? T.bg : T.bgLight;
    document.body.style.color = dark ? T.text : T.textLight;
    document.body.style.transition = "background 0.3s ease, color 0.3s ease";
  }, [dark]);

  return (
    <div style={{background:dark ? T.bg : T.bgLight, color:dark ? T.text : T.textLight, minHeight:"100vh", transition:"background 0.3s ease"}}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet"/>
      
      {!loaded && <Loader onDone={()=>setLoaded(true)}/>}
      
      {loaded && (
        <>
          <Navbar active={active} dark={dark} setDark={setDark} /> 
          <Hero dark={dark} />
          <About dark={dark} />
          <Skills dark={dark} />
          <Projects dark={dark} />
          <Experience dark={dark} />
          <Contact dark={dark} />
          <Footer dark={dark} />
          <AiChatbot dark={dark} /> 
        </>
      )}
    </div>
  );
}