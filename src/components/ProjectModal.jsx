import { useEffect } from "react";
import { T } from "../utils/tokens";

export default function ProjectModal({ p, onClose, dark }) {
  useEffect(() => {
    const f = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", f);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", f); document.body.style.overflow = ""; };
  }, []);

 
  const modalBg = dark ? T.surface : "#ffffff"; 
  const textColor = dark ? T.text : T.textLight;
  const mutedColor = dark ? T.muted : T.mutedLight;
  const borderColor = dark ? T.border : T.borderLight;

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 500, background: "rgba(0,0,0,0.78)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div 
        onClick={e => e.stopPropagation()} 
        style={{ 
          background: modalBg, 
          border: `2px solid ${p.color}44`, 
          borderRadius: 24, 
          padding: "36px 36px 32px", 
          maxWidth: 560, 
          width: "100%", 
          maxHeight: "85vh", 
          overflowY: "auto", 
          boxShadow: `0 32px 90px ${p.color}33`, 
          animation: "mdIn .3s cubic-bezier(.4,0,.2,1)" 
        }}
      >
        <div style={{ fontSize: 64, textAlign: "center", marginBottom: 14 }}>{p.icon}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 8 }}>
          <span style={{ fontFamily: T.M, fontSize: 10, color: p.color, background: `${p.color}18`, border: `1px solid ${p.color}44`, padding: "3px 12px", borderRadius: 6 }}>{p.cat}</span>
          <span style={{ fontFamily: T.M, fontSize: 10, color: mutedColor }}>{p.year}</span>
        </div>
        
        <h2 style={{ fontFamily: T.D, fontWeight: 800, fontSize: 24, color: textColor, textAlign: "center", margin: "0 0 14px" }}>{p.title}</h2>
        <p style={{ fontFamily: T.B, fontSize: 14, color: mutedColor, lineHeight: 1.78, textAlign: "center", marginBottom: 20 }}>{p.desc}</p>
        
        {p.highlights && (
          <div style={{ marginBottom: 22 }}>
            <p style={{ fontFamily: T.M, fontSize: 10, color: T.accent, letterSpacing: 2, marginBottom: 12 }}>KEY HIGHLIGHTS</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {p.highlights.map(h => (
                <div key={h} style={{ display: "flex", gap: 8, alignItems: "flex-start", padding: "8px 12px", background: "rgba(59,130,246,0.06)", borderRadius: 8, border: "1px solid rgba(59,130,246,0.1)" }}>
                  <span style={{ color: p.color, fontSize: 12, flexShrink: 0 }}>▸</span>
                  <span style={{ fontFamily: T.B, fontSize: 12, color: mutedColor, lineHeight: 1.4 }}>{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, justifyContent: "center", marginBottom: 24 }}>
          {p.stack.map(t => (
            <span key={t} style={{ padding: "5px 14px", borderRadius: 8, fontSize: 11, background: `${p.color}14`, color: p.color, fontFamily: T.M, fontWeight: 600 }}>{t}</span>
          ))}
        </div>
        
        <button 
          onClick={onClose} 
          style={{ 
            display: "block", 
            width: "100%", 
            padding: 13, 
            borderRadius: 12, 
            border: "none", 
            cursor: "pointer", 
            background: `linear-gradient(135deg,${p.color},${T.cyan})`, 
            color: "#fff", 
            fontFamily: T.D, 
            fontWeight: 700, 
            fontSize: 14, 
            transition: "all .2s"
          }}
          onMouseEnter={e => { e.currentTarget.style.opacity = ".88"; e.currentTarget.style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "none"; }}
        >
          Close ✕
        </button>
      </div>
      <style>{`@keyframes mdIn{from{opacity:0;transform:scale(.88) translateY(24px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}