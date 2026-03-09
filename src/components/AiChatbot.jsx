import { useState, useEffect, useRef } from "react";
import { T } from "../utils/tokens";

export default function AiChatbot({ dark }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm Yeswanth's AI Assistant. You can ask me about his 'Skills', 'Projects', 'Contact', or 'Experience'.", sender: "bot" }
  ]);
  const chatEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    
    setTimeout(() => {
      let botResponse = "I'm not sure about that. Try asking about skills, projects, or contact info.";
      const lowerInput = input.toLowerCase();

      if (lowerInput.includes("skill") || lowerInput.includes("stack")) {
        botResponse = "Yeswanth specializes in React.js (92%), JavaScript (90%), Tailwind CSS (88%), and Oracle SQL. He also knows Java and Python!";
      } else if (lowerInput.includes("project") || lowerInput.includes("work")) {
        botResponse = "He has built an AI Assistant, Netflix Clone, Gym Management, and Grocery Website using React.js. Check the 'Projects' section!";
      } else if (lowerInput.includes("contact") || lowerInput.includes("email") || lowerInput.includes("phone")) {
        botResponse = "You can reach him at yeswanthkumark35@gmail.com or +91 6301935279. He is currently based in Bengaluru.";
      } else if (lowerInput.includes("experience") || lowerInput.includes("job") || lowerInput.includes("company")) {
        botResponse = "He is currently an Associate Engineer at Basel Dynamics Tech Solutions. He also interned at JSpiders.";
      } else if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
        botResponse = "Hello there! How can I help you explore Yeswanth's portfolio today?";
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: "bot" }]);
    }, 600);
  };

 
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

 
  const styles = {
    container: { position: "fixed", bottom: 24, right: 24, zIndex: 999, fontFamily: T.B },
    button: {
      width: 60, height: 60, borderRadius: "50%", background: `linear-gradient(135deg, ${T.accent}, ${T.cyan})`,
      border: "none", color: "#fff", fontSize: 28, cursor: "pointer", boxShadow: "0 8px 24px rgba(59,130,246,0.4)",
      display: "flex", alignItems: "center", justifyContent: "center", transition: "transform 0.3s"
    },
    window: {
      position: "absolute", bottom: 80, right: 0, width: 350, height: 500,
      background: dark ? T.surface : T.surfaceLight,
      border: `1px solid ${dark ? T.border : T.borderLight}`,
      borderRadius: 20, boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
      display: "flex", flexDirection: "column", overflow: "hidden",
      transformOrigin: "bottom right", transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      opacity: 0, transform: "scale(0.9) translateY(20px)", pointerEvents: "none"
    },
    windowOpen: { opacity: 1, transform: "scale(1) translateY(0)", pointerEvents: "all" },
    header: {
      padding: "16px 20px", background: `linear-gradient(135deg, ${dark ? T.bg : T.bgLight}, ${dark ? T.surface : T.surfaceLight})`,
      borderBottom: `1px solid ${dark ? T.border : T.borderLight}`,
      display: "flex", justifyContent: "space-between", alignItems: "center"
    },
    body: { flex: 1, padding: "16px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 12 },
    inputArea: {
      padding: "12px", borderTop: `1px solid ${dark ? T.border : T.borderLight}`, display: "flex", gap: 8, background: dark ? T.bg : T.bgLight
    },
    input: {
      flex: 1, background: "transparent", border: "none", outline: "none", color: dark ? T.text : T.textLight, fontSize: 14, fontFamily: T.B
    },
    sendBtn: { background: T.accent, border: "none", color: "#fff", padding: "8px 12px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600 }
  };

  return (
    <div style={styles.container}>
      <button onClick={toggleChat} style={{ ...styles.button, transform: isOpen ? "rotate(90deg) scale(0.9)" : "scale(1)" }}>
        {isOpen ? "✕" : "🤖"}
      </button>

      <div style={{ ...styles.window, ...(isOpen ? styles.windowOpen : {}) }}>
       
        <div style={styles.header}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🤖</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: dark ? T.text : T.textLight }}>Yeswanth AI</div>
              <div style={{ fontSize: 10, color: T.green }}>● Online</div>
            </div>
          </div>
          <button onClick={toggleChat} style={{ background: "none", border: "none", color: dark ? T.muted : T.mutedLight, cursor: "pointer", fontSize: 18 }}>✕</button>
        </div>

        
        <div style={styles.body}>
          {messages.map((msg) => (
            <div key={msg.id} style={{ display: "flex", justifyContent: msg.sender === "user" ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "80%", padding: "10px 14px", borderRadius: 12,
                background: msg.sender === "user" ? T.accent : (dark ? T.surfaceB : "#f1f5f9"),
                color: msg.sender === "user" ? "#fff" : (dark ? T.text : T.textLight),
                fontSize: 13, lineHeight: 1.4, boxShadow: "0 2px 5px rgba(0,0,0,0.05)"
              }}>
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

       
        <form onSubmit={handleSend} style={styles.inputArea}>
          <input 
            type="text" 
            placeholder="Search skills, projects..." 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.sendBtn}>Send</button>
        </form>
      </div>
    </div>
  );
}