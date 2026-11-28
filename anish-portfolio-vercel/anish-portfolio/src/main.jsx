import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./index.css";



// Put your photo here (a data: URI or hosted URL). Empty = monogram placeholder.
const PHOTO = "/anish.jpg";
const EMAIL = "https://mail.google.com/mail/?view=cm&fs=1&to=anishsamadder70@gmail.com&su=Let%E2%80%99s%20work%20together";
const LINKS = [["LinkedIn","https://www.linkedin.com/in/anish-samadder"],["GitHub","https://github.com/Anishsamadder"],["X","https://x.com/Anish1181704"],["Instagram","https://www.instagram.com/anishsamadderr/"],["Email",EMAIL]];

// Replace these 3 with your real projects. img = screenshot URL or data: URI (optional).
const PROJECTS = [
  { name: "UI/UX Design", kind: "UI/UX case study", desc: "A selection of my UI/UX design work. Open a project to explore the full screens and flows on Figma.", tags: ["Figma", "UI Design", "UX"], figma: "#", img: "", items: [{ name: "Safari", accent: "#3b82f6", logo: "/logos/safari.png", figma: "https://www.figma.com/design/ZmI1EGSeHKBZQvpoSkU6AX/Safari?node-id=193-9&t=mStEpmhIVmiPNMFn-1" }, { name: "FerryGo", accent: "#ff3b30", logo: "/logos/ferrygo.png", figma: "https://www.figma.com/design/zJW7ryC2FmukoJuPJMAJqx/FerryGo?node-id=302-419&t=SVqAl9Rds4Qzy5YG-1" }] },
  { name: "Computer Vision Project", kind: "AI / Computer vision", desc: "This project is coming soon. Check back for the full details.", tags: ["Python", "ML", "Vision"], soon: true, img: "" },
];


// Certificates: add as many as you like. img = screenshot URL (optional), link = credential URL (optional).
const CERTS = [
  { title: "Certificate title", issuer: "Issuing organization", date: "Month YYYY", img: "", link: "" },
  { title: "Certificate title", issuer: "Issuing organization", date: "Month YYYY", img: "", link: "" },
  { title: "Certificate title", issuer: "Issuing organization", date: "Month YYYY", img: "", link: "" },
];

const SECTIONS = {
  about: { label: "About", title: "What I do", body: "I design intuitive user interfaces and build functional web applications, focusing on creating digital products that are both visually engaging and practical. I enjoy working across the design and development process, from understanding user needs to bringing ideas to life." },
  love: { label: "Interests", title: "What I love", body: "I’m passionate about exploring how technology can solve real-world problems. I enjoy experimenting with new tools, learning emerging technologies, and finding creative ways to combine design with functionality." },
  exploring: { label: "Learning", title: "What I’m exploring", body: "Currently pursuing an M.Sc. in Artificial Intelligence at RACE, REVA University, I’m expanding my knowledge in Artificial Intelligence, Machine Learning, and Computer Vision." },
  works: { label: "Works", title: "What I’ve worked on", body: "I enjoy building projects that challenge my creativity and technical abilities, exploring ideas across web development, UI/UX design, and AI-powered solutions." },
};

const S = {width:28,height:28};
const Claude = () => (<svg {...S} viewBox="0 0 32 32" fill="none" stroke="#d97757" strokeWidth="3.2" strokeLinecap="round">{[0,30,60,90,120,150].map((r,i)=>(<line key={r} x1="16" y1={i%2?5:3} x2="16" y2={i%2?27:29} transform={`rotate(${r} 16 16)`}/>))}</svg>);
const Figma = () => (<svg width="20" height="30" viewBox="0 0 38 57"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1abcfe"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0acf83"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#ff7262"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#f24e1e"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#a259ff"/></svg>);
const JavaScript = () => (<svg {...S} viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#f7df1e"/><text x="29" y="28" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontWeight="500" fontSize="15" fill="#111">JS</text></svg>);
const Tailwind = () => (<svg {...S} viewBox="0 0 24 24"><path fill="#38bdf8" d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>);
const ReactLogo = () => (<svg {...S} viewBox="-16 -16 32 32" fill="none" stroke="#61dafb" strokeWidth="1.4"><circle r="2.4" fill="#61dafb" stroke="none"/>{[0,60,120].map(r=>(<ellipse key={r} rx="14" ry="5.4" transform={`rotate(${r})`}/>))}</svg>);
const TOOLS = [["Claude",Claude],["Figma",Figma],["JavaScript",JavaScript],["Tailwind CSS",Tailwind],["React",ReactLogo]];

const Arrow = () => (
  <span className="arrow glass grid place-items-center w-9 h-9 rounded-full" aria-hidden="true">
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M2 10 10 2M4 2h6v6"/></svg>
  </span>
);

const Label = ({children}) => <div className="text-[11px]" style={{color:"var(--mute)"}}>{children}</div>;

function Tile({ label, text, onClick, d, className = "", children }) {
  return (
    <button onClick={onClick} style={{animationDelay:d+"ms"}}
      className={"card rise text-left p-4 flex flex-col justify-between relative overflow-hidden "+className}>
      <div className="flex items-start justify-between w-full gap-3">
        <div>
          <Label>{label}</Label>
          <div className="mt-2 text-[15px] leading-snug uppercase">{text}</div>
        </div>
      </div>
      {children}
      <span className="absolute bottom-3 right-3"><Arrow/></span>
    </button>
  );
}

function Clock() {
  const [t, setT] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000 * 15); return () => clearInterval(i); }, []);
  const day = t.toLocaleDateString("en-US", { weekday: "long" });
  const time = t.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }).replace(":", ":");
  return (<div className="text-right"><div className="text-[12px]">{day}</div><div className="text-[26px] leading-none mt-1">{time}</div></div>);
}

function Portrait() {
  if (PHOTO) return <img src={PHOTO} alt="Portrait of Anish Samadder" className="w-full h-full object-cover object-[50%_30%]"/>;
  return (
    <svg viewBox="0 0 300 330" className="w-full h-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Portrait placeholder">
      <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efefef"/><stop offset="1" stopColor="#9a9a9a"/></linearGradient></defs>
      <rect width="300" height="330" fill="url(#g)"/>
      <circle cx="150" cy="120" r="58" fill="#1a1a1a"/>
      <path d="M40 330c4-74 48-110 110-110s106 36 110 110z" fill="#101010"/>
      <text x="150" y="132" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="34" fill="#ddd">AS</text>
    </svg>
  );
}

function Modal({ k, onClose }) {
  useEffect(() => { const h = e => e.key === "Escape" && onClose(); window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, []);
  const s = SECTIONS[k];
  return (
    <div className="fade fixed inset-0 z-50 grid place-items-center p-4" style={{background:"rgba(0,0,0,.55)"}} onClick={onClose} role="dialog" aria-modal="true" aria-label={s.title}>
      <div className="pop card max-w-md w-full p-6" style={{background:"var(--card2)"}} onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-start">
          <Label>{s.label}</Label>
          <button onClick={onClose} aria-label="Close" className="glass text-[12px] px-4 py-1.5 rounded-full"><span>Close</span></button>
        </div>
        <h2 className="mt-4 text-xl uppercase">{s.title}</h2>
        <p className="mt-3 text-[14px] leading-relaxed" style={{color:"var(--mute)"}}>{s.body}</p>
      </div>
    </div>
  );
}

const CloseBtn = ({onClose}) => <button onClick={onClose} className="glass text-[12px] px-4 py-1.5 rounded-full"><span>Close</span></button>;
const Overlay = ({onClose, children}) => (
  <div className="fade fixed inset-0 z-50 grid place-items-center p-3 sm:p-6" style={{background:"rgba(0,0,0,.55)",backdropFilter:"blur(6px)"}} onClick={onClose} role="dialog" aria-modal="true">{children}</div>
);
function useEsc(fn) { useEffect(() => { const h = e => fn(e); window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }); }

function Preview({ p, i }) {
  if (p.img) return <img src={p.img} alt={p.name + " preview"} className="w-full h-full object-cover"/>;
  const tints = [["#2b2d33","#6f7685"],["#2d2b30","#857b88"],["#2a2f2d","#738079"]][i % 3];
  return (
    <div className="w-full h-full p-4 flex flex-col" style={{background:`linear-gradient(135deg,${tints[0]},${tints[1]})`}}>
      <div className="rounded-xl flex-1 flex flex-col overflow-hidden" style={{background:"rgba(255,255,255,.1)",boxShadow:"inset 0 0 0 1px rgba(255,255,255,.18)"}}>
        <div className="flex gap-1.5 p-3">{[0,1,2].map(d => <span key={d} className="w-2 h-2 rounded-full" style={{background:"rgba(255,255,255,.45)"}}/>)}</div>
        <div className="flex-1 grid place-items-center text-center px-4"><div><div className="text-white/90 text-lg uppercase">{p.name}</div><div className="text-white/60 text-[11px] mt-1">Add a screenshot with the img field</div></div></div>
      </div>
    </div>
  );
}

const ArrowUR = ({ cls = "" }) => (
  <svg className={cls} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6"/></svg>
);

function WorksModal({ onClose }) {
  const [i, setI] = useState(0);
  const p = PROJECTS[i];
  useEsc(e => { if (e.key === "Escape") onClose(); if (e.key === "ArrowDown" || e.key === "ArrowRight") setI(x => (x + 1) % PROJECTS.length); if (e.key === "ArrowUp" || e.key === "ArrowLeft") setI(x => (x + PROJECTS.length - 1) % PROJECTS.length); });
  return (
    <Overlay onClose={onClose}>
      <div className="pop card w-full max-w-5xl h-[min(660px,94dvh)] p-4 sm:p-6 flex flex-col" style={{background:"var(--card2)"}} onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div><Label>Works · {PROJECTS.length} projects</Label><div className="text-lg uppercase mt-1">Selected projects</div></div>
          <CloseBtn onClose={onClose}/>
        </div>
        <div className="flex flex-col md:flex-row gap-5 flex-1 min-h-0 mt-5">
          <nav className="flex md:flex-col gap-2 md:w-64 shrink-0 overflow-x-auto md:overflow-visible" aria-label="Projects">
            {PROJECTS.map((q, n) => (
              <button key={q.name} onClick={() => setI(n)} aria-pressed={n === i}
                className={"text-left rounded-2xl p-3 md:p-4 min-w-[190px] md:min-w-0 flex items-center gap-3 transition-all duration-200 " + (n === i ? "" : "hover:brightness-110")}
                style={n === i ? {background:"var(--tile)",color:"var(--tileink)"} : {background:"var(--chip)"}}>
                <span className="text-[11px] opacity-50 tabular-nums">{String(n + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] uppercase truncate">{q.name}</span>
                  <span className="block text-[11px] mt-1 opacity-70 truncate">{q.soon ? "Coming soon" : q.kind}</span>
                </span>
                <ArrowUR cls={"shrink-0 transition-all duration-200 " + (n === i ? "opacity-100" : "opacity-0 -translate-x-1")}/>
              </button>
            ))}
            <div className="hidden md:block mt-auto text-[11px] leading-relaxed" style={{color:"var(--mute)"}}>Use ↑ ↓ to browse<br/>Esc to close</div>
          </nav>

          <div key={i} className="pop flex-1 min-w-0 min-h-0 flex flex-col gap-4 overflow-y-auto pr-1">
            <div>
              <Label>{p.kind}</Label>
              <h2 className="text-2xl uppercase mt-1">{p.name}</h2>
              <p className="mt-2 text-[13px] leading-relaxed max-w-[62ch]" style={{color:"var(--mute)"}}>{p.desc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map(t => <span key={t} className="text-[11px] px-3 py-1 rounded-full" style={{background:"var(--chip)"}}>{t}</span>)}
              </div>
            </div>

            {p.items ? (
              <div className="flex-1 min-h-0 flex flex-col gap-2">
                <Label>Case studies · {p.items.length}</Label>
                <div className="flex-1 grid sm:grid-cols-2 gap-3">
                  {p.items.map((it, n) => (
                    <a key={it.name} href={it.figma} target="_blank" rel="noopener noreferrer" style={{background:"var(--chip)",animationDelay:(n * 90) + "ms"}}
                      className="pop group relative overflow-hidden rounded-3xl p-5 min-h-[170px] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                      
                      <div className="relative flex items-start justify-between">
                        <img src={it.logo} alt={it.name + " logo"} className="w-16 h-16 rounded-[18px]" style={{boxShadow:"0 8px 18px -8px rgba(0,0,0,.6)"}}/>
                        <span className="glass grid place-items-center w-10 h-10 rounded-full"><ArrowUR cls="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></span>
                      </div>
                      <div className="relative">
                        <div className="text-xl uppercase">{it.name}</div>
                        <div className="text-[12px] mt-1" style={{color:"var(--mute)"}}>View on Figma</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex-1 min-h-0 flex flex-col gap-2">
                <Label>{p.soon ? "Status" : "Preview"}</Label>
                {p.soon ? (<div className="flex-1 min-h-[160px] rounded-2xl grid place-items-center text-center p-6" style={{background:"var(--chip)",boxShadow:"inset 0 0 0 1px rgba(255,255,255,.08)"}}><div><span className="glass inline-block text-[12px] px-4 py-1.5 rounded-full"><span>Coming soon</span></span><div className="mt-4 text-lg uppercase">Something new is in the works</div><p className="mt-2 text-[12px]" style={{color:"var(--mute)"}}>Details will be added here soon.</p></div></div>) : (<div className="flex-1 min-h-[160px] rounded-2xl overflow-hidden"><Preview p={p} i={i}/></div>)}
                <div className="flex justify-end">
                  {!p.soon && <a href={p.figma} target="_blank" rel="noopener noreferrer" className="glass text-[12px] px-4 py-2 rounded-full"><span>View on Figma</span></a>}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Overlay>
  );
}

function AboutModal({ onClose }) {
  useEsc(e => e.key === "Escape" && onClose());
  return (
    <Overlay onClose={onClose}>
      <div className="pop card w-full max-w-4xl h-[min(660px,94dvh)] p-4 sm:p-5 flex flex-col" style={{background:"var(--card2)"}} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between"><Label>About me</Label><CloseBtn onClose={onClose}/></div>
        <div className="mt-4 flex-1 min-h-0 overflow-y-auto grid md:grid-cols-[230px_1fr] gap-5 content-start">
          <div>
            <div className="rounded-2xl overflow-hidden h-44 md:h-52"><Portrait/></div>
            <div className="mt-3 text-[15px] uppercase">Anish Samadder</div>
            <p className="text-[12px] mt-1 leading-relaxed" style={{color:"var(--mute)"}}>UI/UX Designer &amp; Web Developer. M.Sc. AI candidate at RACE, REVA University.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {LINKS.map(([n,h]) => <a key={n} href={h} target={h.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="glass text-[11px] px-3 py-1.5 rounded-full"><span>{n}</span></a>)}
            </div>
          </div>
          <div>
            <p className="text-[15px] leading-relaxed uppercase">Hi, I’m Anish Samadder, a UI/UX designer and web developer who enjoys turning ideas into meaningful digital experiences.</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {["about","love","exploring","works"].map(k => (
                <div key={k} className="rounded-2xl p-4" style={{background:"var(--chip)"}}>
                  <div className="text-[13px] uppercase">{SECTIONS[k].title}</div>
                  <p className="mt-2 text-[12px] leading-relaxed" style={{color:"var(--mute)"}}>{SECTIONS[k].body}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3" style={{background:"var(--tile)",color:"var(--tileink)"}}>
              <p className="text-[12px] leading-relaxed max-w-[48ch]">Let’s connect. I’m open to meeting designers, developers and technology enthusiasts who enjoy building meaningful things.</p>
              <a href={EMAIL} target="_blank" rel="noopener noreferrer" className="glass text-[12px] px-4 py-2 rounded-full"><span>Say hello</span></a>
            </div>
          </div>
        </div>
      </div>
    </Overlay>
  );
}

function ResumeCard() {
  return (
    <a href="/Anish-Samadder-Resume.pdf" download="Anish-Samadder-Resume.pdf" aria-label="Download resume (PDF)" style={{animationDelay:"500ms"}} className="card rise relative p-4 flex flex-col justify-between overflow-hidden min-h-[190px] lg:min-h-0 text-left">
      <div><Label>Resume</Label><div className="mt-2 text-[15px] leading-snug uppercase">Download my CV</div></div>
      <span className="glass self-start text-[11px] px-3 py-1.5 rounded-full"><span>PDF</span></span>
      <span className="glass absolute bottom-3 right-3 grid place-items-center w-9 h-9 rounded-full" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 1.5v8M3.5 6.5 7 10l3.5-3.5M2 12.5h10"/></svg>
      </span>
    </a>
  );
}

function CertCard({ c }) {
  const Tag = c.link ? "a" : "div";
  const props = c.link ? { href: c.link, target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Tag {...props} className="rounded-2xl p-3 flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-0.5" style={{background:"var(--chip)"}}>
      <div className="h-32 rounded-xl overflow-hidden grid place-items-center" style={{background:"var(--card)"}}>
        {c.img ? <img src={c.img} alt={c.title} className="w-full h-full object-cover"/> :
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" style={{opacity:.55}} aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="M8.5 13.5 7 21l5-3 5 3-1.5-7.5"/></svg>}
      </div>
      <div>
        <div className="text-[13px] uppercase leading-snug">{c.title}</div>
        <div className="text-[11px] mt-1" style={{color:"var(--mute)"}}>{c.issuer} · {c.date}</div>
        {c.link && <div className="text-[11px] mt-2 underline underline-offset-4">View credential</div>}
      </div>
    </Tag>
  );
}

function CertsModal({ onClose }) {
  useEsc(e => e.key === "Escape" && onClose());
  return (
    <Overlay onClose={onClose}>
      <div className="pop card w-full max-w-5xl h-[min(660px,94dvh)] p-4 sm:p-5 flex flex-col" style={{background:"var(--card2)"}} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between"><div><Label>Certificates</Label><div className="text-base uppercase mt-1">Courses &amp; credentials</div></div><CloseBtn onClose={onClose}/></div>
        <div className="mt-4 flex-1 min-h-0 overflow-y-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-3 content-start">
          {CERTS.map((c, i) => <CertCard key={i} c={c}/>)}
        </div>
      </div>
    </Overlay>
  );
}

const TRACK = 92, THUMB = 36, PAD = 5;
const SHUT_X = PAD, OPEN_X = TRACK - THUMB - PAD, MID_X = (SHUT_X + OPEN_X) / 2;
const clampN = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const spring = (p, v, to, k, c, m, h) => { v += ((-k * (p - to) - c * v) / m) * h; return [p + v * h, v]; };

// Liquid toggle: one droplet, spring-settled, lengthens along its travel (area kept).
// on = thumb at the far end. Drag it, click it, or use Space/Enter.
function LiquidToggle({ on, onChange, stretch = 36, speed = 50 }) {
  const rail = useRef(null), thumb = useRef(null), S = useRef(null);
  if (!S.current) S.current = { x: on ? OPEN_X : SHUT_X, xv: 0, e: 0, ev: 0, sw: 1, swv: 0, hot: false, held: false, on, raf: 0, last: 0, grip: null };
  const st = S.current;

  const draw = () => {
    const len = 1 + Math.min(0.4, Math.abs(st.e) / 600) * (clampN(stretch, 0, 100) / 100);
    if (thumb.current) thumb.current.style.transform = `translateX(${st.x}px) scale(${len * st.sw},${st.sw / len})`;
  };
  const tick = (t) => {
    const dt = Math.min(0.032, (t - st.last) / 1000 || 0.016); st.last = t;
    const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n;
    const to = st.on ? OPEN_X : SHUT_X, k = 170 - (50 - speed) * 1.1, before = st.x, goal = st.hot ? 1.035 : 1;
    for (let i = 0; i < n; i++) { if (!st.held) { [st.x, st.xv] = spring(st.x, st.xv, to, k, 21.5, 0.9, h); } }
    const raw = (st.x - before) / dt;
    for (let i = 0; i < n; i++) {
      [st.e, st.ev] = spring(st.e, st.ev, raw, 380, 34, 0.6, h);
      [st.sw, st.swv] = spring(st.sw, st.swv, goal, 380, 34, 0.6, h);
    }
    const busy = st.held || Math.abs(st.x - to) > 0.01 || Math.abs(st.xv) > 0.01 || Math.abs(st.e) > 0.5 || Math.abs(st.ev) > 0.5 || Math.abs(st.sw - goal) > 0.0005 || Math.abs(st.swv) > 0.001;
    if (!busy) { st.x = to; st.xv = 0; st.e = 0; st.ev = 0; st.sw = goal; st.swv = 0; }
    draw();
    st.raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => { if (!st.raf) { st.last = performance.now(); st.raf = requestAnimationFrame(tick); } };

  useEffect(() => { draw(); return () => cancelAnimationFrame(st.raf); }, []);
  useEffect(() => {
    st.on = on;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { st.x = on ? OPEN_X : SHUT_X; st.xv = 0; draw(); }
    else if (!st.held) kick();
  }, [on]);

  const local = (cx) => {
    const el = rail.current; if (!el) return 0;
    const b = el.getBoundingClientRect(), k = b.width / (el.offsetWidth || b.width) || 1;
    return (cx - b.left) / k;
  };
  const flip = (v) => { if (v !== st.on) { st.on = v; onChange(v); } };
  const down = (e) => {
    st.grip = { id: e.pointerId, grab: null, moved: false }; st.held = true;
    try { rail.current.setPointerCapture(e.pointerId); } catch (_) {}
    kick();
  };
  const move = (e) => {
    const g = st.grip; if (!g || g.id !== e.pointerId) return;
    const at = local(e.clientX);
    if (g.grab === null) g.grab = at - st.x;
    const next = clampN(at - g.grab, SHUT_X, OPEN_X);
    if (Math.abs(next - st.x) > 0.4) g.moved = true;
    st.x = next; st.xv = 0;
    flip(next > MID_X); kick();
  };
  const up = (e) => {
    const g = st.grip; if (!g) return;
    st.grip = null;
    try { rail.current.releasePointerCapture(e.pointerId); } catch (_) {}
    if (!g.moved) flip(!st.on);
    st.held = false; kick();
  };
  const hover = (v) => { st.hot = v; kick(); };

  return (
    <div className="liq-well" style={{"--liq-thumb": THUMB + "px"}}>
      <button ref={rail} className="liq-sw" data-on={on} role="switch" aria-checked={on} aria-label="Dark mode"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onPointerEnter={() => hover(true)} onPointerLeave={() => hover(false)}
        onKeyDown={(e) => { if (e.key !== " " && e.key !== "Enter") return; e.preventDefault(); flip(!st.on); }}>
        <svg className="liq-ic l" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="10" r="3.5" fill="currentColor"/><path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M4 16l1.4-1.4M14.6 5.4 16 4"/></svg>
        <svg className="liq-ic r" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M16 11.5A7 7 0 1 1 8.5 4a5.5 5.5 0 0 0 7.5 7.5z"/></svg>
        <span ref={thumb} className="liq-thumb" aria-hidden="true"/>
      </button>
    </div>
  );
}

const SWOOSH = "M16.4775 6.5C12.9775 10.5 12.5674 12 8.97754 12C5.38769 12 3.47754 8.00001 2.47754 7.07046C3.97754 7.00001 5.88769 10.0703 9.47754 10.0703C13.0674 10.0703 13.4775 7.5 16.4775 6.5Z";
const GLYPH = "M5.81585 4.2413C5.91113 3.80302 6.28657 3.48179 6.73431 3.45545L13.3125 3.06848C13.9245 3.03248 14.4245 3.55066 14.3667 4.16103L13.3492 14.9066C13.2362 16.1003 11.5012 16.1203 11.3606 14.9296L10.5622 8.16826C10.4413 7.14432 9.03762 6.95113 8.64459 7.90434L5.27242 16.0828C4.80727 17.2109 3.11154 16.6816 3.37074 15.4892L5.81585 4.2413Z";
const WORD = "M19.2822 7.49219C19.2718 8.03385 19.2666 8.65104 19.2666 9.34375C19.2666 10.3281 19.2848 11.4557 19.3213 12.7266C19.3577 13.9922 19.3864 14.7135 19.4072 14.8906C19.4281 15.0625 19.4541 15.2135 19.4854 15.3438C19.5374 15.5573 19.6182 15.776 19.7275 16H17.6338C17.79 15.6823 17.8838 15.3724 17.915 15.0703C17.9515 14.763 17.9801 14.4583 18.001 14.1562C18.0426 13.5417 18.0635 12.7161 18.0635 11.6797C18.0635 10.4245 18.0426 9.27865 18.001 8.24219L17.915 6.09375C17.8838 5.30208 17.7588 4.73958 17.54 4.40625C17.4515 4.28125 17.3421 4.16146 17.2119 4.04688H19.6416C19.9489 4.75521 20.2744 5.45833 20.6182 6.15625L21.6807 8.23438L23.9619 12.4297C23.9671 12.1016 23.9697 11.75 23.9697 11.375V10.1562C23.9697 7.55208 23.8109 5.67188 23.4932 4.51562C23.4307 4.30208 23.363 4.14583 23.29 4.04688L25.6416 4.03906C25.3812 4.5599 25.2171 6.02604 25.1494 8.4375C25.139 8.8125 25.1338 9.17188 25.1338 9.51562L25.1416 10.1719V13.3594C25.1416 14.7083 25.152 15.5885 25.1729 16H23.9072L21.6416 11.7812L19.2822 7.49219ZM30.3291 4.04688C30.1364 4.53125 30.0244 5.01823 29.9932 5.50781C29.9619 5.99219 29.9385 6.40885 29.9229 6.75781C29.9072 7.10677 29.8942 7.46875 29.8838 7.84375C29.8682 8.71875 29.8604 9.51562 29.8604 10.2344C29.8604 13.1823 29.9697 14.9896 30.1885 15.6562C30.2249 15.7708 30.2718 15.8854 30.3291 16H27.6338C27.7952 15.6458 27.8916 15.3255 27.9229 15.0391C27.9541 14.7526 27.9827 14.4115 28.0088 14.0156C28.0713 13.1979 28.1025 12.2552 28.1025 11.1875C28.1025 10.1198 28.0999 9.39062 28.0947 9C28.0895 8.60417 28.0817 8.21875 28.0713 7.84375C28.0348 6.01562 27.9255 4.85417 27.7432 4.35938L27.6338 4.04688H30.3291ZM34.2588 11.8594C34.1911 12.401 34.1572 12.8333 34.1572 13.1562C34.1572 13.474 34.1963 13.7682 34.2744 14.0391C34.3525 14.3099 34.4645 14.5443 34.6104 14.7422C34.9229 15.1641 35.3187 15.375 35.7979 15.375C36.7145 15.375 37.1729 14.8698 37.1729 13.8594C37.1729 13.0469 36.7015 12.1849 35.7588 11.2734L34.9463 10.4844C34.2327 9.79688 33.7458 9.24479 33.4854 8.82812C32.9697 8.00521 32.7119 7.1875 32.7119 6.375C32.7119 5.71354 32.9255 5.15885 33.3525 4.71094C33.8682 4.16406 34.6104 3.89062 35.5791 3.89062C35.9593 3.89062 36.2458 3.90885 36.4385 3.94531C36.7979 4.01302 37.0374 4.04688 37.1572 4.04688C37.4593 4.04688 37.6937 3.95312 37.8604 3.76562C37.9229 3.69792 37.9906 3.60938 38.0635 3.5C38.4437 3.71354 38.6338 4.4974 38.6338 5.85156C38.6338 6.71615 38.5479 7.35417 38.376 7.76562C38.3187 7.90625 38.2536 7.99479 38.1807 8.03125C38.0973 7.24479 37.8421 6.54167 37.415 5.92188C36.915 5.19271 36.3369 4.82812 35.6807 4.82812C35.1182 4.82812 34.7718 5.08594 34.6416 5.60156C34.6051 5.7474 34.5869 5.92969 34.5869 6.14844C34.5869 6.36198 34.652 6.60677 34.7822 6.88281C34.9124 7.15885 35.0817 7.4349 35.29 7.71094C35.5036 7.98177 35.7484 8.25521 36.0244 8.53125C36.8577 9.38542 37.4098 9.96354 37.6807 10.2656C37.9567 10.5677 38.2015 10.8802 38.415 11.2031C38.8838 11.9271 39.1182 12.6276 39.1182 13.3047C39.1182 14.1224 38.8005 14.7995 38.165 15.3359C37.5088 15.8828 36.665 16.1562 35.6338 16.1562C34.7796 16.1562 34.0452 15.9427 33.4307 15.5156C32.7536 15.0469 32.415 14.4271 32.415 13.6562C32.6182 12.9323 33.0609 12.401 33.7432 12.0625C33.9255 11.9688 34.0973 11.901 34.2588 11.8594ZM46.2666 11.3516L46.2588 9.21094C46.2588 8.91927 46.2119 8.72135 46.1182 8.61719C45.9463 8.42448 45.6286 8.32812 45.165 8.32812H43.9307C43.2848 8.32812 42.9307 8.51042 42.8682 8.875C42.8525 8.97917 42.8447 9.09115 42.8447 9.21094L42.8369 11.5547C42.8369 13.5755 42.9411 14.8411 43.1494 15.3516C43.2327 15.5495 43.363 15.7656 43.54 16H40.6104C40.777 15.6042 40.8734 15.2734 40.8994 15.0078C40.9307 14.7422 40.9619 14.4141 40.9932 14.0234C41.0505 13.2057 41.0791 12.2708 41.0791 11.2188C41.0791 10.1667 41.0765 9.44271 41.0713 9.04688C41.0661 8.64583 41.0609 8.25521 41.0557 7.875C41.0192 6.29688 40.9697 5.35156 40.9072 5.03906C40.8447 4.72135 40.7926 4.50781 40.751 4.39844L40.6104 4.04688H43.54C43.165 4.46354 42.9567 5.02604 42.915 5.73438C42.8994 5.94792 42.8916 6.17188 42.8916 6.40625C42.8916 6.64062 42.9124 6.82552 42.9541 6.96094C43.001 7.09115 43.0765 7.1875 43.1807 7.25C43.3213 7.34375 43.652 7.39062 44.1729 7.39062H44.915C45.4463 7.39062 45.7744 7.35156 45.8994 7.27344C46.1077 7.13802 46.2119 6.84375 46.2119 6.39062C46.2119 5.28125 45.9932 4.5 45.5557 4.04688H48.4854C48.3291 4.39062 48.2327 4.70833 48.1963 5C48.165 5.29167 48.1416 5.57292 48.126 5.84375C48.1104 6.10938 48.0947 6.41927 48.0791 6.77344C48.0635 7.1276 48.0505 7.49479 48.04 7.875C48.0244 8.76042 48.0166 9.5625 48.0166 10.2812C48.0166 13.2031 48.126 14.9922 48.3447 15.6484C48.3812 15.7578 48.4281 15.875 48.4854 16H45.5557C45.8161 15.651 45.9749 15.3516 46.0322 15.1016C46.0895 14.8464 46.1338 14.5469 46.165 14.2031C46.2327 13.5417 46.2666 12.5911 46.2666 11.3516Z";

// Site mark: only the "A" from the logo (swoosh + outlined glyph).
function LogoA({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="1.5 2 16 16" fill="none" role="img" aria-label="Anish logo" style={{overflow:"visible"}}>
      <path d={SWOOSH} fill="currentColor"/>
      <path d={GLYPH} style={{fill:"var(--card)"}} stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round"/>
    </svg>
  );
}

// Intro: the full logo draws itself, the letters rise one by one, then the curtain lifts.
function Intro({ onReveal, onDone }) {
  const [out, setOut] = useState(false);
  const fin = useRef(false);
  const leave = () => { if (fin.current) return; fin.current = true; setOut(true); onReveal(); setTimeout(onDone, 950); };
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(leave, reduce ? 500 : 3100);
    return () => clearTimeout(t);
  }, []);
  const cuts = [[17, 26.6], [26.6, 31.4], [31.4, 39.9], [39.9, 50]];
  return (
    <div className={"intro" + (out ? " out" : "")} onClick={leave} role="status" aria-label="Loading Anish Samadder portfolio">
      <div className="intro-in">
        <svg viewBox="1 2 49 15.5" className="intro-logo" fill="none" aria-hidden="true">
          <defs>{cuts.map(([a, b], i) => <clipPath key={i} id={"ln" + i}><rect x={a} y="0" width={b - a} height="30"/></clipPath>)}</defs>
          <path className="lg-sw" d={SWOOSH} fill="#fff"/>
          <path className="lg-a" d={GLYPH} pathLength="1" fill="#0b0b0b" stroke="#fff"/>
          {cuts.map((_, i) => <g key={i} className="lg-l" style={{animationDelay: (1.25 + i * 0.13) + "s"}}><path d={WORD} fill="#fff" clipPath={"url(#ln" + i + ")"}/></g>)}
        </svg>
        <div className="intro-bar"><i/></div>
      </div>
    </div>
  );
}

function App() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(null);
  const [ready, setReady] = useState(false);
  const [intro, setIntro] = useState(true);
  useEffect(() => { document.documentElement.setAttribute("data-theme", dark ? "dark" : "light"); }, [dark]);

  return (
    <main className={"min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden flex p-2 sm:p-3" + (ready ? "" : " pre")}>
      <div className="w-full flex flex-col lg:min-h-0 p-2 sm:p-2.5 rounded-[28px] sm:rounded-[34px] transition-colors duration-300" style={{background:"var(--frame)"}}>
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[minmax(0,1.9fr)_minmax(0,1fr)] lg:min-h-0 gap-2 flex-1">

          {/* Intro */}
          <section style={{animationDelay:"0ms"}} className="card rise lg:col-span-5 p-5 flex flex-col justify-between min-h-[380px] lg:min-h-0 overflow-hidden">
            <div className="flex items-start justify-between">
              <LogoA size={44}/>
              <Clock/>
            </div>
            <div>
              <h1 className="text-[19px] sm:text-[21px] leading-snug uppercase font-normal">
                Hello: I’m Anish 👋 UI/UX designer &amp; web developer, now studying AI.
              </h1>
              <p className="mt-3 text-[12px] leading-relaxed max-w-[38ch]" style={{color:"var(--mute)"}}>
                Turning ideas into meaningful digital experiences. M.Sc. AI candidate at RACE, REVA University.
              </p>
              <ul className="mt-5 flex flex-wrap gap-y-1.5 gap-x-5 text-[11px] uppercase">
                {LINKS.map(([n,h]) => <li key={n}><a href={h} target={h.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="hover:underline underline-offset-4">{n}</a></li>)}
              </ul>
            </div>
          </section>

          {/* Portrait + hello */}
          <div className="lg:col-span-4 flex flex-col gap-2 lg:min-h-0">
            <div style={{animationDelay:"80ms"}} className="card rise overflow-hidden flex-1 min-h-[260px] lg:min-h-0"><Portrait/></div>
            <a href={EMAIL} target="_blank" rel="noopener noreferrer" style={{animationDelay:"160ms"}} className="card rise p-4 block">
              <Label>Say hello 👋</Label>
              <div className="mt-2 flex items-end justify-between">
                <span className="text-[15px] uppercase">Let’s work together</span><Arrow/>
              </div>
            </a>
          </div>

          {/* Right stack */}
          <div className="lg:col-span-3 flex flex-col gap-2 lg:min-h-0">
            <div style={{animationDelay:"120ms"}} className="card rise px-4 py-3 flex items-start justify-between">
              <div><Label>Status</Label>
                <div className="mt-1.5 text-[13px] uppercase flex items-center gap-2"><span className="pulse inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>Available</div></div>
              
            </div>
            <div style={{animationDelay:"200ms",background:"var(--tile)",color:"var(--tileink)"}}
              className="rise edge rounded-[22px] px-4 py-3 lg:h-[clamp(72px,10vh,96px)] shrink-0 flex items-center justify-between gap-3 transition-colors duration-300">
              <span className="text-[11px] uppercase leading-relaxed">Switch to<br/>{dark ? "light" : "dark"} mode</span>
              <LiquidToggle on={dark} onChange={setDark}/>
            </div>
            <Tile label="Works" text="View my projects" onClick={() => setOpen("works")} d={280} className="flex-1 min-h-[140px] lg:min-h-0"><ul className="mt-2 w-full pr-10 text-[12px] leading-5 overflow-hidden" style={{color:"var(--mute)"}}>{PROJECTS.map(p => <li key={p.name} className="truncate">{p.name}</li>)}</ul></Tile>
            <Tile label="About me" text="Designer, developer, AI learner" onClick={() => setOpen("about")} d={340} className="min-h-[96px] !py-3 shrink-0"/>
          </div>

          {/* Bottom row */}
          <Tile label="What I’m exploring" text={<>AI, machine learning<br/>&amp; computer vision.</>} onClick={() => setOpen("exploring")} d={400} className="lg:col-span-4 min-h-[190px] lg:min-h-0">
            <div className="flex gap-2 mt-4 flex-wrap pr-12">
              {["AI","ML","Vision"].map(c => <span key={c} className="glass text-[11px] px-3.5 py-1.5 rounded-full"><span>{c}</span></span>)}
            </div>
          </Tile>
          <div className="lg:col-span-4 grid grid-cols-2 gap-2 lg:min-h-0">
            <Tile label="Certificates" text="Courses & credentials" onClick={() => setOpen("certs")} d={460} className="min-h-[190px] lg:min-h-0"><span className="glass self-start text-[11px] px-3 py-1.5 rounded-full"><span>{CERTS.length} certificates</span></span></Tile>
            <ResumeCard/>
          </div>

          <section style={{animationDelay:"520ms"}} className="card rise lg:col-span-4 p-4 min-h-[190px] lg:min-h-0 flex flex-col justify-between overflow-hidden">
            <div><Label>Tools I use</Label><div className="mt-2 text-[15px] uppercase">My daily stack</div></div>
            <div className="overflow-hidden -mx-4 mt-4" style={{maskImage:"linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)",WebkitMaskImage:"linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)"}}>
              <div className="marquee ml-4">
                {Array(6).fill(TOOLS).flat().map(([n,L],i) => (
                  <div key={i} title={n} aria-label={n} className="w-14 h-14 mr-3 grid place-items-center shrink-0 transition-transform duration-200 hover:scale-110"><L/></div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
      {intro && <Intro onReveal={() => setReady(true)} onDone={() => setIntro(false)}/>}
      {open === "about" && <AboutModal onClose={() => setOpen(null)}/>}
      {open === "works" && <WorksModal onClose={() => setOpen(null)}/>}
      {open === "certs" && <CertsModal onClose={() => setOpen(null)}/>}
      {open && open !== "about" && open !== "works" && open !== "certs" && <Modal k={open} onClose={() => setOpen(null)}/>}
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
