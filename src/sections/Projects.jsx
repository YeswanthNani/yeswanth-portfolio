import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import { T } from "../utils/tokens";
import { PROJECTS } from "../data/cvData";

export default function Projects({ dark }) {
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(null);
  
  const cats = ["All", "React.js", "JavaScript"];
  const shown = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.cat === filter);


  const sectionBg = dark ? T.bg : "#f8fafc";
  const headingColor = dark ? T.text : T.textLight;
  const mutedColor = dark ? T.muted : T.mutedLight;
  const borderColor = dark ? T.border : T.borderLight;

  return (
    <section id="projects" style={{ padding: "100px 6vw 90px", background: sectionBg }}>
      
  
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <p style={{ fontFamily: T.M, fontSize: 11, color: T.cyan, letterSpacing: 4, textTransform: "uppercase", marginBottom: 10 }}>
          What I've Built
        </p>
        <h2 style={{ fontFamily: T.D, fontWeight: 800, fontSize: "clamp(28px, 4vw, 50px)", color: headingColor, margin: 0, letterSpacing: -1 }}>
          Projects<span style={{ color: T.accent }}>.</span>
        </h2>
        <p style={{ fontFamily: T.B, fontSize: 15, color: mutedColor, marginTop: 10 }}>
          {PROJECTS.length} projects across {cats.length - 1} categories · Click any card for full details
        </p>
      </div>

   
      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 44, flexWrap: "wrap" }}>
        {cats.map(c => {
          const count = c === "All" ? PROJECTS.length : PROJECTS.filter(p => p.cat === c).length;
          const isActive = filter === c;

          return (
            <button 
              key={c} 
              onClick={() => setFilter(c)}
              style={{
                padding: "8px 22px",
                borderRadius: 999,
                cursor: "pointer",
                background: isActive 
                  ? `linear-gradient(135deg,${T.accent},${T.cyan})` 
                  : (dark ? T.surface : T.surfaceLight),
                border: `1px solid ${isActive ? "transparent" : borderColor}`,
                color: isActive ? "#fff" : mutedColor,
                fontFamily: T.B,
                fontWeight: 600,
                fontSize: 13,
                transition: "all 0.3s ease",
                boxShadow: isActive ? "0 4px 18px rgba(59,130,246,0.3)" : "none"
              }}
            >
              {c} <span style={{ fontSize: 10, opacity: isActive ? 0.8 : 0.5 }}>({count})</span>
            </button>
          );
        })}
      </div>

     
      <div style={{ maxWidth: 1060, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(296px, 1fr))", gap: 22, alignItems: "stretch" }}>
        {shown.map((p, i) => (
          <ProjectCard key={p.id} project={p} idx={i} onOpen={setModal} dark={dark} />
        ))}
      </div>

   
      {modal && <ProjectModal p={modal} onClose={() => setModal(null)} dark={dark} />}
    </section>
  );
}