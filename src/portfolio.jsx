import React, { useState, useEffect } from "react";

// --- Design tokens ---
// bg:    #0B0F14 (near-black, blue-cast — a terminal, not a void)
// panel: #121821
// line:  #232C38
// text:  #DCE3EA
// muted: #7E8B9A
// amber: #E8A33D  (terminal-amber accent — primary)
// teal:  #3ECF9B  (data/viz accent — secondary)
// display font: "Space Grotesk", body: "Inter", mono: "JetBrains Mono"

const PROJECTS = [
  {
    name: "CollegeSe.com",
    tag: "Full-Stack Platform",
    desc: "Live college-comparison platform covering 1,005+ colleges — search, filters, and structured comparison built during a Full Stack Developer internship.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://collegese.com/",
    code: "#",
  },
  {
    name: "Customer Segmentation Engine",
    tag: "Data Analysis",
    desc: "ML-driven segmentation model surfacing revenue insights across customer cohorts, feeding a Power BI dashboard for stakeholder review.",
    stack: ["Python", "scikit-learn", "Power BI", "Pandas"],
    live: "#",
    code: "#",
  },
];

const SKILLS = {
  Frontend: ["React", "JavaScript", "HTML/CSS", "Tailwind"],
  Backend: ["Node.js", "Express", "REST APIs", "MongoDB"],
  Data: ["Python", "Power BI", "Pandas", "Machine Learning"],
  Tools: ["Git", "VS Code", "Postman", "Figma"],
};

function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx % words.length];
    let timeout;
    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIdx((i) => i + 1);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIdx, words, speed, pause]);

  return text;
}

export default function Portfolio() {
  const [tab, setTab] = useState("dev");
  const typed = useTypewriter(
    tab === "dev"
      ? ["building full-stack apps.", "shipping MERN products.", "writing clean APIs."]
      : ["finding signal in data.", "building Power BI dashboards.", "training ML models."]
  );

  return (
    <div
      style={{
        background: "#0B0F14",
        color: "#DCE3EA",
        fontFamily: "'Inter', sans-serif",
        minHeight: "100vh",
        lineHeight: 1.5,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        a { color: inherit; text-decoration: none; }
        ::selection { background: #E8A33D; color: #0B0F14; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .display { font-family: 'Space Grotesk', sans-serif; }
        .container { max-width: 880px; margin: 0 auto; padding: 0 24px; }
        .section { padding: 96px 0; border-bottom: 1px solid #1B222C; }
        .eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: #E8A33D; letter-spacing: 0.04em; margin-bottom: 12px; }
        .tab-btn { cursor: pointer; padding: 8px 16px; border-radius: 6px 6px 0 0; font-family: 'JetBrains Mono', monospace; font-size: 13px; border: 1px solid #232C38; border-bottom: none; transition: all .2s; }
        .card { background: #121821; border: 1px solid #232C38; border-radius: 10px; padding: 28px; transition: border-color .2s, transform .2s; }
        .card:hover { border-color: #E8A33D55; transform: translateY(-2px); }
        .skill-pill { font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: #9FE8C8; background: #3ECF9B14; border: 1px solid #3ECF9B33; border-radius: 5px; padding: 5px 10px; display: inline-block; }
        .stack-pill { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: #F0C382; background: #E8A33D14; border: 1px solid #E8A33D33; border-radius: 4px; padding: 3px 8px; }
        .nav-link { font-size: 14px; color: #7E8B9A; transition: color .2s; }
        .nav-link:hover { color: #E8A33D; }
        .cta-btn { display: inline-block; font-family: 'JetBrains Mono', monospace; font-size: 14px; padding: 12px 22px; border-radius: 7px; transition: transform .15s, box-shadow .15s; }
        .cta-btn:hover { transform: translateY(-1px); }
        @media (max-width: 640px) {
          .section { padding: 64px 0; }
          .hero-title { font-size: 34px !important; }
        }
      `}</style>

      {/* NAV */}
      <div style={{ position: "sticky", top: 0, zIndex: 10, background: "#0B0F14EE", backdropFilter: "blur(6px)", borderBottom: "1px solid #1B222C" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 64 }}>
          <span className="mono" style={{ color: "#E8A33D", fontSize: 15 }}>shashank<span style={{ color: "#7E8B9A" }}>.dev</span></span>
          <div style={{ display: "flex", gap: 28 }}>
            <a className="nav-link" href="#projects">projects</a>
            <a className="nav-link" href="#skills">skills</a>
            <a className="nav-link" href="#contact">contact</a>
          </div>
        </div>
      </div>

      {/* HERO */}
      <div className="container" style={{ paddingTop: 90, paddingBottom: 70 }}>
        <div className="eyebrow">// portfolio.init()</div>

        <div style={{ display: "flex", gap: 0, marginBottom: -1 }}>
          <div
            className="tab-btn"
            onClick={() => setTab("dev")}
            style={{
              background: tab === "dev" ? "#121821" : "transparent",
              color: tab === "dev" ? "#E8A33D" : "#7E8B9A",
              borderColor: tab === "dev" ? "#232C38" : "transparent",
            }}
          >
            developer.jsx
          </div>
          <div
            className="tab-btn"
            onClick={() => setTab("analyst")}
            style={{
              background: tab === "analyst" ? "#121821" : "transparent",
              color: tab === "analyst" ? "#3ECF9B" : "#7E8B9A",
              borderColor: tab === "analyst" ? "#232C38" : "transparent",
            }}
          >
            analyst.py
          </div>
        </div>

        <div style={{ background: "#121821", border: "1px solid #232C38", borderRadius: "0 8px 8px 8px", padding: "40px 36px" }}>
          <h1 className="display hero-title" style={{ fontSize: 46, fontWeight: 600, margin: "0 0 14px", color: "#F2F5F8" }}>
            Shashank
          </h1>
          <p className="mono" style={{ fontSize: 17, color: tab === "dev" ? "#F0C382" : "#9FE8C8", minHeight: 26 }}>
            {typed}<span style={{ opacity: 0.6 }}>▌</span>
          </p>
          <p style={{ color: "#9AA7B5", fontSize: 15.5, marginTop: 18, maxWidth: 560 }}>
            MCA student at MITS Gwalior, working across the MERN stack, Python, and
            Power BI — building products as a developer and finding the story
            inside data as an analyst.
          </p>
          <div style={{ display: "flex", gap: 14, marginTop: 26 }}>
            <a className="cta-btn" href="#projects" style={{ background: "#E8A33D", color: "#0B0F14" }}>view projects →</a>
            <a className="cta-btn" href="#contact" style={{ border: "1px solid #232C38", color: "#DCE3EA" }}>get in touch</a>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <div className="section">
        <div className="container">
          <div className="eyebrow">01 / about</div>
          <p className="display" style={{ fontSize: 22, fontWeight: 500, color: "#F2F5F8", maxWidth: 640 }}>
            I split my time between shipping full-stack features and pulling
            insight out of messy datasets — and I like it that way.
          </p>
          <p style={{ color: "#9AA7B5", marginTop: 16, maxWidth: 620, fontSize: 15 }}>
            Currently a Junior Data Analyst at Numeric Talent Solutions and previously
            a Full Stack Developer Intern at Nxthub Consulting, where I built
            CollegeSe.com from scratch. My toolkit spans React and Node on one side,
            Python and Power BI on the other.
          </p>
        </div>
      </div>

      {/* PROJECTS */}
      <div className="section" id="projects">
        <div className="container">
          <div className="eyebrow">02 / projects</div>
          <h2 className="display" style={{ fontSize: 28, margin: "0 0 32px", color: "#F2F5F8" }}>Selected work</h2>
          <div style={{ display: "grid", gap: 20 }}>
            {PROJECTS.map((p, i) => (
              <div className="card" key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8 }}>
                  <h3 className="display" style={{ fontSize: 19, margin: 0, color: "#F2F5F8" }}>{p.name}</h3>
                  <span className="mono" style={{ fontSize: 11.5, color: "#7E8B9A" }}>{p.tag}</span>
                </div>
                <p style={{ color: "#9AA7B5", fontSize: 14.5, margin: "12px 0 16px" }}>{p.desc}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                  {p.stack.map((s, j) => <span className="stack-pill" key={j}>{s}</span>)}
                </div>
                <div style={{ display: "flex", gap: 18 }}>
                  <a href={p.live} className="mono" style={{ fontSize: 13, color: "#E8A33D" }}>live ↗</a>
                  <a href={p.code} className="mono" style={{ fontSize: 13, color: "#7E8B9A" }}>github ↗</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SKILLS */}
      <div className="section" id="skills">
        <div className="container">
          <div className="eyebrow">03 / skills</div>
          <h2 className="display" style={{ fontSize: 28, margin: "0 0 32px", color: "#F2F5F8" }}>Stack</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
            {Object.entries(SKILLS).map(([cat, items]) => (
              <div key={cat}>
                <div className="mono" style={{ fontSize: 12.5, color: "#7E8B9A", marginBottom: 10 }}>{cat}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {items.map((s, j) => <span className="skill-pill" key={j}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CONTACT */}
      <div className="section" id="contact" style={{ borderBottom: "none" }}>
        <div className="container">
          <div className="eyebrow">04 / contact</div>
          <h2 className="display" style={{ fontSize: 28, margin: "0 0 14px", color: "#F2F5F8" }}>Let's talk</h2>
          <p style={{ color: "#9AA7B5", fontSize: 15, maxWidth: 480, marginBottom: 28 }}>
            Open to Full Stack Developer and Data Analyst roles. Reach out on
            any of these.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a className="cta-btn mono" href="mailto:magraiya@gmail.com" style={{ border: "1px solid #232C38", color: "#DCE3EA" }}>email</a>
            <a className="cta-btn mono" href="https://linkedin.com/in/shashank-m-691bb6231" target="_blank" rel="noreferrer" style={{ border: "1px solid #232C38", color: "#DCE3EA" }}>linkedin</a>
            <a className="cta-btn mono" href="https://github.com/magraiya" target="_blank" rel="noreferrer" style={{ border: "1px solid #232C38", color: "#DCE3EA" }}>github</a>
            <a className="cta-btn mono" href="https://leetcode.com/u/magraiya" target="_blank" rel="noreferrer" style={{ border: "1px solid #232C38", color: "#DCE3EA" }}>leetcode</a>
          </div>
          <p className="mono" style={{ fontSize: 12, color: "#4A5563", marginTop: 60 }}>© 2026 Shashank — built with React</p>
        </div>
      </div>
    </div>
  );
}
