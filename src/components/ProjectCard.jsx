import { useState } from "react";
import { useInView } from "../hooks";
import { T } from "../utils/tokens";

export default function ProjectCard({ project, idx, onOpen, dark }) {
  const [ref, inView] = useInView(0.07);
  const [hov, setHov] = useState(false);

 
  const cardBg = dark ? T.surface : T.surfaceLight;
  const textColor = dark ? T.text : T.textLight;
  const mutedColor = dark ? T.muted : T.mutedLight;
  const borderColor = dark ? T.border : T.borderLight;

  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(36px)", transition: `all .65s ease ${(idx % 3) * .1}s` }}>
      <div 
        onClick={() => onOpen(project)} 
        onMouseEnter={() => setHov(true)} 
        onMouseLeave={() => setHov(false)}
        style={{
          background: cardBg, 
          border: `1px solid ${hov ? project.color + "66" : borderColor}`,
          borderRadius: 20, 
          overflow: "hidden", 
          cursor: "pointer", 
          transform: hov ? "translateY(-8px) scale(1.01)" : "none", 
          transition: "all .3s cubic-bezier(.4,0,.2,1)", 
          boxShadow: hov ? `0 24px 60px ${project.color}22` : "none", 
          height: "100%", 
          display: "flex", 
          flexDirection: "column"
        }}
      >
        
        <div style={{ height: 120, background: `linear-gradient(135deg,${project.color}18,${project.color}32)`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px", flexShrink: 0 }}>
          <span style={{ fontSize: 52, transform: hov ? "scale(1.1)" : "none", transition: "transform .3s" }}>{project.icon}</span>
          <div style={{ textAlign: "right" }}>
            <div style={{ background: `${project.color}22`, border: `1px solid ${project.color}44`, borderRadius: 8, padding: "4px 12px", fontFamily: T.M, fontSize: 10, color: project.color, fontWeight: 700, marginBottom: 4 }}>{project.cat}</div>
            <div style={{ fontFamily: T.M, fontSize: 10, color: mutedColor }}>{project.year}</div>
          </div>
        </div>
        
       
        <div style={{ padding: "18px 22px 22px", flex: 1, display: "flex", flexDirection: "column" }}>
          <h3 style={{ fontFamily: T.D, fontWeight: 700, fontSize: 17, color: textColor, margin: "0 0 10px" }}>{project.title}</h3>
          <p style={{ fontFamily: T.B, fontSize: 13, color: mutedColor, lineHeight: 1.68, margin: "0 0 16px", flex: 1 }}>{project.desc}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {project.stack.slice(0, 4).map(t => (
              <span key={t} style={{ padding: "3px 10px", borderRadius: 6, fontSize: 10, background: `${project.color}14`, color: project.color, fontFamily: T.M, fontWeight: 700 }}>{t}</span>
            ))}
            {project.stack.length > 4 && <span style={{ padding: "3px 10px", borderRadius: 6, fontSize: 10, background: "rgba(255,255,255,0.05)", color: mutedColor, fontFamily: T.M }}>+{project.stack.length - 4}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}