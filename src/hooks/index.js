import { useState, useEffect, useRef } from "react";

export function useInView(threshold=0.1){
  const ref=useRef(null);const[v,setV]=useState(false);
  useEffect(()=>{
    const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true);},{threshold});
    if(ref.current)o.observe(ref.current);return()=>o.disconnect();
  },[]);
  return[ref,v];
}

export function useTypewriter(words,speed=72,pause=2200){
  const[d,setD]=useState("");const[wi,setWi]=useState(0);
  const[ci,setCi]=useState(0);const[del,setDel]=useState(false);
  useEffect(()=>{
    const w=words[wi];
    const delay=del?speed/2:ci===w.length?pause:speed;
    const t=setTimeout(()=>{
      if(!del&&ci<w.length){setD(w.slice(0,ci+1));setCi(c=>c+1);}
      else if(!del){setDel(true);}
      else if(del&&ci>0){setD(w.slice(0,ci-1));setCi(c=>c-1);}
      else{setDel(false);setWi(i=>(i+1)%words.length);}
    },delay);
    return()=>clearTimeout(t);
  },[ci,del,wi]);
  return d;
}

export function useCounter(target,active,dur=1600){
  const[v,setV]=useState(0);
  useEffect(()=>{
    if(!active)return;let n=0;const s=target/(dur/16);
    const i=setInterval(()=>{n+=s;if(n>=target){setV(target);clearInterval(i);}else setV(Math.floor(n));},16);
    return()=>clearInterval(i);
  },[active,target]);
  return v;
}