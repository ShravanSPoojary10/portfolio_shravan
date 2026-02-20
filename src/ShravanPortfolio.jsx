import { useState, useEffect, useRef } from "react";

const PHOTO_B64 = "data:image/jpeg;base64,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";

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

const SKILLS = {
  "AI & ML": ["Machine Learning", "Artificial Intelligence", "Graph Neural Networks", "OpenCV", "Streamlit"],
  "Languages": ["Python", "Java", "SQL"],
  "Frameworks & Tools": ["Flask", "GitHub", "VS Code", "Jupyter Notebook", "IntelliJ IDEA", "Eclipse"],
  "Fundamentals": ["OOPS Concepts", "DBMS", "Basic Web Development", "Core Java"],
};

const PROJECTS = [
  {
    title: "Smart Door Lock System",
    tag: "IoT · Security",
    description: "QR code authentication with ESP8266 Wi-Fi module for secure access control. Users can unlock doors by scanning unique QR codes and manage access remotely via a mobile app.",
    highlights: ["ESP8266 Wi-Fi Module", "QR Authentication", "Remote Access Control", "Smart Home"],
    color: "#00f5c4",
  },
  {
    title: "Graph-Based Disease Detection",
    tag: "ML · Healthcare",
    description: "GNN-based disease prediction system using GraphSAGE, GCN, and GAT. Patient data modeled as graphs with symptom-disease relationships and real-time predictions via Streamlit + Flask.",
    highlights: ["GraphSAGE / GCN / GAT", "Streamlit + Flask", "Real-time Prediction", "Patient Graph Modeling"],
    color: "#7b61ff",
  },
  {
    title: "MotiMate",
    tag: "Web App · ML",
    description: "Personalized assistant delivering motivational quotes based on mood detected through a mood board. Features mood tracking, daily reminders, and mood history powered by ML mood analysis.",
    highlights: ["Mood Detection", "MongoDB Backend", "ML Integration", "Daily Reminders"],
    color: "#ff6b6b",
  },
  {
    title: "Human Detection System",
    tag: "CV · Security",
    description: "Real-time human detection using OpenCV with automated notifications and phone call alerts to a registered number, enhancing security monitoring and automation.",
    highlights: ["OpenCV", "Real-time Detection", "Phone Call Alerts", "Automation"],
    color: "#ffd166",
  },
];

const CERTS = [
  "HTML, CSS & JavaScript for Web Developers",
  "Internet of Things for Beginners",
  "Introduction to Machine Learning",
  "Advanced Machine Learning",
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimSection({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
      {children}
    </div>
  );
}

function ProfileModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 999,
        background: "rgba(0,0,0,0.75)", backdropFilter: "blur(10px)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
        animation: "fadeIn 0.25s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "#0d1117", border: "1px solid rgba(0,245,196,0.2)", borderRadius: 24,
          maxWidth: 640, width: "100%", maxHeight: "90vh", overflowY: "auto",
          padding: "40px 40px 36px",
          animation: "slideUp 0.3s ease",
          boxShadow: "0 0 80px rgba(0,245,196,0.12), 0 40px 100px rgba(0,0,0,0.6)",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: 20, right: 24, background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", width: 36, height: 36,
            color: "#a0aec0", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.target.style.background = "rgba(0,245,196,0.15)"; e.target.style.color = "#00f5c4"; }}
          onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.06)"; e.target.style.color = "#a0aec0"; }}
        >✕</button>

        {/* Header with photo */}
        <div style={{ display: "flex", gap: 28, alignItems: "flex-start", marginBottom: 32 }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{
              position: "absolute", inset: -3, borderRadius: "50%",
              background: "linear-gradient(135deg, #00f5c4, #7b61ff)",
              zIndex: 0,
            }} />
            <img
              src={PHOTO_B64}
              alt="Shravan S Poojary"
              style={{
                width: 100, height: 100, borderRadius: "50%", objectFit: "cover",
                position: "relative", zIndex: 1,
                border: "3px solid #0d1117",
              }}
            />
            <div style={{
              position: "absolute", bottom: 4, right: 4, zIndex: 2,
              width: 14, height: 14, borderRadius: "50%",
              background: "#00f5c4", border: "2px solid #0d1117",
              boxShadow: "0 0 8px #00f5c4",
            }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#00f5c4", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>AI & ML Engineer</div>
            <h2 style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.2, marginBottom: 6 }}>Shravan S Poojary</h2>
            <div style={{ color: "#718096", fontSize: 14 }}>📍 Mangaluru, Karnataka, India</div>
          </div>
        </div>

        {/* Summary */}
        <div style={{ background: "rgba(0,245,196,0.05)", border: "1px solid rgba(0,245,196,0.12)", borderRadius: 12, padding: "18px 20px", marginBottom: 28 }}>
          <p style={{ color: "#a0aec0", fontSize: 14, lineHeight: 1.75 }}>
            Final-year B.E student in Artificial Intelligence & Machine Learning at Canara Engineering College (CGPA 8.32), passionate about building intelligent systems. Experienced in developing GNN-based disease detection, IoT security solutions, and real-time computer vision applications. Currently completing a Software Developer Internship at Abhimo Technologies, Mangaluru.
          </p>
        </div>

        {/* Quick Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 28 }}>
          {[
            { icon: "🎓", val: "8.32", label: "CGPA" },
            { icon: "💼", val: "15 Wks", label: "Internship" },
            { icon: "🚀", val: "4+", label: "Projects" },
            { icon: "📜", val: "4", label: "Certifications" },
          ].map(s => (
            <div key={s.label} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: "14px 10px", textAlign: "center" }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 15, color: "#e8eaf6" }}>{s.val}</div>
              <div style={{ fontSize: 10, color: "#4a5568", letterSpacing: 1, textTransform: "uppercase", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Top Skills */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "#7b61ff", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Core Skills</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {["Python", "Machine Learning", "GNN", "OpenCV", "Flask", "Streamlit", "Java", "SQL", "ESP8266"].map(sk => (
              <span key={sk} style={{ background: "rgba(0,245,196,0.07)", border: "1px solid rgba(0,245,196,0.18)", color: "#00f5c4", borderRadius: 20, padding: "5px 12px", fontSize: 12, fontFamily: "'Space Mono', monospace" }}>{sk}</span>
            ))}
          </div>
        </div>

        {/* Education snapshot */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "#7b61ff", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Education</div>
          <div style={{ color: "#a0aec0", fontSize: 14, lineHeight: 1.7 }}>
            <div>🎓 <strong style={{ color: "#e8eaf6" }}>B.E – AI & ML</strong> · Canara Engineering College · 2021–2025</div>
            <div style={{ color: "#4a5568", paddingLeft: 24, fontSize: 13 }}>CGPA: 8.32</div>
          </div>
        </div>

        {/* Contact row */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 20, display: "flex", flexWrap: "wrap", gap: 16 }}>
          {[
            { icon: "📧", val: "shravanspoojary0@gmail.com", href: "mailto:shravanspoojary0@gmail.com" },
            { icon: "💼", val: "LinkedIn Profile", href: "https://linkedin.com/in/shravan-s-poojary-3777b1228" },
            { icon: "📱", val: "+91 9741045736", href: "tel:+919741045736" },
          ].map(c => (
            <a key={c.val} href={c.href} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, color: "#718096", textDecoration: "none", fontSize: 13, transition: "color 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.color = "#00f5c4"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#718096"; }}
            >
              <span>{c.icon}</span><span>{c.val}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [scrolled, setScrolled] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -200, y: -200 });
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onMouse = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMouse);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("mousemove", onMouse); };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Syne', sans-serif", background: "#070b14", color: "#e8eaf6", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #0d1117; } ::-webkit-scrollbar-thumb { background: #00f5c4; border-radius: 4px; }
        .nav-link { position: relative; cursor: pointer; color: #a0aec0; font-weight: 600; font-size: 14px; letter-spacing: 1.5px; text-transform: uppercase; transition: color 0.2s; padding: 6px 0; }
        .nav-link::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background: #00f5c4; transition: width 0.3s; }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }
        .nav-link:hover, .nav-link.active { color: #00f5c4; }
        .skill-pill { background: rgba(0,245,196,0.08); border: 1px solid rgba(0,245,196,0.2); color: #00f5c4; border-radius: 20px; padding: 6px 16px; font-size: 13px; font-family: 'Space Mono', monospace; white-space: nowrap; transition: all 0.2s; cursor: default; }
        .skill-pill:hover { background: rgba(0,245,196,0.18); transform: translateY(-2px); }
        .project-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 36px; transition: all 0.35s ease; cursor: default; position: relative; overflow: hidden; }
        .project-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; border-radius: 20px 20px 0 0; transition: opacity 0.3s; opacity: 0.5; }
        .project-card:hover { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.15); transform: translateY(-6px); box-shadow: 0 20px 60px rgba(0,0,0,0.4); }
        .project-card:hover::before { opacity: 1; }
        .glow-dot { position: fixed; pointer-events: none; width: 320px; height: 320px; border-radius: 50%; background: radial-gradient(circle, rgba(0,245,196,0.06) 0%, transparent 70%); transform: translate(-50%, -50%); transition: left 0.08s, top 0.08s; z-index: 0; }
        .hero-stat { border-left: 2px solid rgba(0,245,196,0.3); padding-left: 20px; }
        .contact-link { display: flex; align-items: center; gap: 12px; color: #a0aec0; text-decoration: none; font-size: 15px; transition: color 0.2s; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06); }
        .contact-link:hover { color: #00f5c4; }
        .tag-pill { font-family: 'Space Mono', monospace; font-size: 11px; padding: 3px 10px; border-radius: 30px; font-weight: 700; letter-spacing: 1px; }
        .logo-btn { background: none; border: none; cursor: pointer; font-family: 'Space Mono', monospace; font-weight: 700; font-size: 18px; color: #00f5c4; letter-spacing: 2; display: flex; align-items: center; gap: 10px; transition: all 0.2s; padding: 4px 8px; border-radius: 8px; }
        .logo-btn:hover { background: rgba(0,245,196,0.08); transform: scale(1.03); }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes grid-fade { 0%{opacity:0.03} 100%{opacity:0.07} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(30px) scale(0.97)} to{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes avatarPulse { 0%,100%{box-shadow:0 0 0 0 rgba(0,245,196,0.3)} 50%{box-shadow:0 0 0 8px rgba(0,245,196,0)} }
      `}</style>

      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}

      <div className="glow-dot" style={{ left: cursorPos.x, top: cursorPos.y }} />

      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(0,245,196,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,196,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        animation: "grid-fade 3s ease-in-out infinite alternate",
      }} />

      {/* Navbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 5%",
        background: scrolled ? "rgba(7,11,20,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.3s",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 70,
      }}>
        {/* Logo button - click to show profile modal */}
        <button className="logo-btn" onClick={() => setShowProfile(true)} title="View Profile Summary">
          <div style={{ position: "relative" }}>
            <img
              src={PHOTO_B64}
              alt="SSP"
              style={{
                width: 36, height: 36, borderRadius: "50%", objectFit: "cover",
                border: "2px solid #00f5c4",
                animation: "avatarPulse 2.5s ease-in-out infinite",
              }}
            />
            <div style={{ position: "absolute", bottom: 0, right: 0, width: 10, height: 10, borderRadius: "50%", background: "#00f5c4", border: "2px solid #070b14" }} />
          </div>
          <span>SSP<span style={{ color: "#e8eaf6" }}></span></span>
        </button>

        <div style={{ display: "flex", gap: 36 }}>
          {NAV_LINKS.map(link => (
            <span key={link} className={`nav-link${active === link ? " active" : ""}`} onClick={() => { setActive(link); scrollTo(link); }}>{link}</span>
          ))}
        </div>
      </nav>

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* HERO */}
        <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px 8% 80px" }}>
          <div style={{ maxWidth: 1100, width: "100%" }}>
            <AnimSection>
              <div style={{ fontFamily: "'Space Mono', monospace", color: "#00f5c4", fontSize: 13, letterSpacing: 3, marginBottom: 20, textTransform: "uppercase" }}>
                &gt; Available for opportunities
              </div>
              <h1 style={{ fontSize: "clamp(48px, 8vw, 96px)", fontWeight: 800, lineHeight: 1.05, marginBottom: 24, letterSpacing: -2 }}>
                Shravan S<br />
                <span style={{ color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.25)" }}>Poojary</span>
              </h1>
              <p style={{ fontSize: 20, color: "#a0aec0", maxWidth: 520, lineHeight: 1.7, marginBottom: 48, fontWeight: 400 }}>
                AI & ML Engineer crafting intelligent systems — from graph neural networks to real-time computer vision solutions.
              </p>
            </AnimSection>

            <AnimSection delay={0.15}>
              <div style={{ display: "flex", gap: 48, flexWrap: "wrap", marginBottom: 56 }}>
                {[
                  { label: "CGPA", value: "8.32" },
                  { label: "Projects", value: "4+" },
                  { label: "Certifications", value: "4" },
                  { label: "Experience", value: "15 Wks" },
                ].map(s => (
                  <div key={s.label} className="hero-stat">
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, fontWeight: 700, color: "#00f5c4" }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: "#4a5568", letterSpacing: 2, textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </AnimSection>

            <AnimSection delay={0.25}>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button onClick={() => scrollTo("Projects")} style={{ background: "#00f5c4", color: "#070b14", border: "none", padding: "14px 32px", borderRadius: 8, fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 14, cursor: "pointer", letterSpacing: 1, transition: "all 0.2s" }}
                  onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 30px rgba(0,245,196,0.3)"; }}
                  onMouseLeave={e => { e.target.style.transform = ""; e.target.style.boxShadow = ""; }}>
                  View Projects →
                </button>
                <button onClick={() => setShowProfile(true)} style={{ background: "transparent", color: "#e8eaf6", border: "1px solid rgba(255,255,255,0.15)", padding: "14px 32px", borderRadius: 8, fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 14, cursor: "pointer", letterSpacing: 1, transition: "all 0.2s", display: "flex", alignItems: "center", gap: 10 }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#00f5c4"; e.currentTarget.style.color = "#00f5c4"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "#e8eaf6"; }}>
                  <img src={PHOTO_B64} alt="" style={{ width: 22, height: 22, borderRadius: "50%", objectFit: "cover" }} />
                  View Profile
                </button>
              </div>
            </AnimSection>
          </div>

          <div style={{ position: "absolute", right: "8%", top: "50%", transform: "translateY(-50%)", animation: "float 6s ease-in-out infinite", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setShowProfile(true)}>
              <div style={{ width: 240, height: 240, borderRadius: "50%", background: "radial-gradient(circle at 30% 30%, rgba(123,97,255,0.3), rgba(0,245,196,0.1) 60%, transparent)", boxShadow: "0 0 80px rgba(0,245,196,0.15)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={PHOTO_B64} alt="Shravan S Poojary" style={{ width: "85%", height: "85%", objectFit: "cover", borderRadius: "50%", border: "3px solid rgba(0,245,196,0.4)" }} />
              </div>
              <div style={{ position: "absolute", inset: -4, borderRadius: "50%", border: "1px dashed rgba(0,245,196,0.25)", animation: "float 8s ease-in-out infinite reverse" }} />
              <div style={{ position: "absolute", bottom: 8, right: 8, background: "#00f5c4", color: "#070b14", borderRadius: 20, padding: "4px 12px", fontSize: 11, fontFamily: "'Space Mono', monospace", fontWeight: 700, letterSpacing: 1 }}>
                VIEW PROFILE
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" style={{ padding: "100px 8%", maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ marginBottom: 60 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", color: "#00f5c4", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>02 / Skills</div>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 800, letterSpacing: -1 }}>Technical Arsenal</h2>
            </div>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 32 }}>
            {Object.entries(SKILLS).map(([cat, items], i) => (
              <AnimSection key={cat} delay={i * 0.1}>
                <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 28 }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#00f5c4", letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>{cat}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {items.map(sk => <span key={sk} className="skill-pill">{sk}</span>)}
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
          <AnimSection delay={0.3}>
            <div style={{ marginTop: 40, display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ color: "#4a5568", fontFamily: "'Space Mono', monospace", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>Languages Spoken:</span>
              {["English", "Hindi", "Kannada"].map(l => (
                <span key={l} className="skill-pill" style={{ borderColor: "rgba(123,97,255,0.3)", color: "#7b61ff", background: "rgba(123,97,255,0.08)" }}>{l}</span>
              ))}
            </div>
          </AnimSection>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ padding: "100px 8%", background: "rgba(255,255,255,0.01)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <AnimSection>
              <div style={{ marginBottom: 60 }}>
                <div style={{ fontFamily: "'Space Mono', monospace", color: "#00f5c4", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>03 / Projects</div>
                <h2 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 800, letterSpacing: -1 }}>What I've Built</h2>
              </div>
            </AnimSection>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
              {PROJECTS.map((p, i) => (
                <AnimSection key={p.title} delay={i * 0.1}>
                  <div className="project-card">
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, borderRadius: "20px 20px 0 0", background: p.color, opacity: 0.6 }} />
                    <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                      <h3 style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.3 }}>{p.title}</h3>
                      <span className="tag-pill" style={{ background: `${p.color}18`, color: p.color, border: `1px solid ${p.color}40`, flexShrink: 0 }}>{p.tag}</span>
                    </div>
                    <p style={{ color: "#718096", fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>{p.description}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {p.highlights.map(h => (
                        <span key={h} style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#4a5568", background: "rgba(255,255,255,0.04)", padding: "4px 10px", borderRadius: 4, border: "1px solid rgba(255,255,255,0.06)" }}>{h}</span>
                      ))}
                    </div>
                  </div>
                </AnimSection>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" style={{ padding: "100px 8%", maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ marginBottom: 60 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", color: "#00f5c4", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>04 / Experience</div>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 800, letterSpacing: -1 }}>Work & Education</h2>
            </div>
          </AnimSection>
          <div style={{ position: "relative", paddingLeft: 40 }}>
            <div style={{ position: "absolute", left: 8, top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom, #00f5c4, rgba(0,245,196,0))" }} />
            {[
              { type: "work", year: "2025", title: "Software Developer Intern", org: "Abhimo Technologies Pvt Ltd", loc: "Mangaluru, India", desc: "15-week internship building a Human Detection System using OpenCV with real-time detection and automated phone call alerts for security monitoring.", tags: ["OpenCV", "Python", "Real-time", "Security"] },
              { type: "edu", year: "2021–25", title: "B.E – AI & Machine Learning", org: "Canara Engineering College", loc: "CGPA: 8.32", desc: "Focused on machine learning, graph neural networks, IoT, and web development through coursework and hands-on projects.", tags: ["Machine Learning", "GNN", "IoT", "Python"] },
              { type: "edu", year: "2019–21", title: "Pre-University (PCMC)", org: "Sri Venkataramana Swamy College, Bantwal", loc: "79.3%", desc: "Physics, Chemistry, Mathematics, and Computer Science.", tags: [] },
            ].map((item, i) => (
              <AnimSection key={i} delay={i * 0.15}>
                <div style={{ position: "relative", marginBottom: 48 }}>
                  <div style={{ position: "absolute", left: -46, top: 6, width: 14, height: 14, borderRadius: "50%", background: item.type === "work" ? "#00f5c4" : "#7b61ff", boxShadow: `0 0 0 4px ${item.type === "work" ? "rgba(0,245,196,0.15)" : "rgba(123,97,255,0.15)"}` }} />
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#4a5568", letterSpacing: 2, marginBottom: 8 }}>{item.year}</div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{item.title}</h3>
                  <div style={{ color: "#a0aec0", fontSize: 14, marginBottom: 12 }}>{item.org} · <span style={{ color: "#4a5568" }}>{item.loc}</span></div>
                  {item.desc && <p style={{ color: "#718096", fontSize: 14, lineHeight: 1.7, maxWidth: 600, marginBottom: 16 }}>{item.desc}</p>}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {item.tags.map(t => <span key={t} className="skill-pill" style={{ fontSize: 12 }}>{t}</span>)}
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
          <AnimSection delay={0.3}>
            <div style={{ marginTop: 60, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 36 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", color: "#7b61ff", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 24 }}>Certifications</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
                {CERTS.map((c, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ color: "#00f5c4", fontSize: 18, flexShrink: 0 }}>◆</span>
                    <span style={{ color: "#a0aec0", fontSize: 14, lineHeight: 1.4 }}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimSection>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: "100px 8%", background: "rgba(255,255,255,0.01)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
            <AnimSection>
              <div style={{ fontFamily: "'Space Mono', monospace", color: "#00f5c4", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>05 / Contact</div>
              <h2 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 800, letterSpacing: -2, marginBottom: 20, lineHeight: 1.1 }}>
                Let's Build<br /><span style={{ color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.2)" }}>Something</span>
              </h2>
              <p style={{ color: "#718096", fontSize: 18, marginBottom: 56, lineHeight: 1.6 }}>
                Open to full-time roles, internships, and exciting ML/AI projects. Drop a message!
              </p>
            </AnimSection>
            <AnimSection delay={0.15}>
              <div style={{ display: "flex", flexDirection: "column", gap: 0, textAlign: "left", marginBottom: 48, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                {[
                  { icon: "📧", label: "Email", value: "shravanspoojary0@gmail.com", href: "mailto:shravanspoojary0@gmail.com" },
                  { icon: "📱", label: "Phone", value: "+91 9741045736", href: "tel:+919741045736" },
                  { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/shravan-s-poojary-3777b1228", href: "https://linkedin.com/in/shravan-s-poojary-3777b1228" },
                  { icon: "📍", label: "Location", value: "Mangaluru, Karnataka, India", href: null },
                ].map(c => (
                  <a key={c.label} href={c.href || "#"} className="contact-link" style={{ textDecoration: "none" }} target={c.href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    <span style={{ fontSize: 20, width: 32 }}>{c.icon}</span>
                    <span style={{ color: "#4a5568", fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", width: 80, flexShrink: 0 }}>{c.label}</span>
                    <span style={{ flex: 1 }}>{c.value}</span>
                    {c.href && <span style={{ color: "#4a5568" }}>↗</span>}
                  </a>
                ))}
              </div>
            </AnimSection>
          </div>
        </section>

        <footer style={{ textAlign: "center", padding: "32px 8%", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <span style={{ color: "#2d3748", fontFamily: "'Space Mono', monospace", fontSize: 12, letterSpacing: 2 }}>
            © 2025 SHRAVAN S POOJARY · BUILT WITH REACT
          </span>
        </footer>
      </div>
    </div>
  );
}
