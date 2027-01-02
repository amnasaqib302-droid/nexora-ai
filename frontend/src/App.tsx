import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight, AudioLines, Bot, Check, ChevronDown, CircleHelp,
  Code2, FileText, Folders, Globe2, LayoutDashboard, Menu, MessageSquare,
  Palette, Paperclip, Plus, Send, Settings2, ShieldCheck, Sparkles,
  Laptop, BriefcaseBusiness, PenLine, NotebookText, Coffee, Calculator,
  ClipboardList, Smartphone, Headphones, FileText as OfficeFile,
  Video, WandSparkles, X, Zap, GripVertical,
} from "lucide-react";

type Service = {
  id: string;
  name: string;
  description: string;
  intake_fields: string[];
};

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  text: string;
};

const fallbackServices: Service[] = [
  { id: "website-development", name: "Website Development", description: "Websites, stores and web applications.", intake_fields: [] },
  { id: "mobile-app-development", name: "Mobile App Development", description: "iOS, Android and cross-platform apps.", intake_fields: [] },
  { id: "ai-development-automation", name: "AI Development & Automation", description: "AI assistants and smart workflows.", intake_fields: [] },
  { id: "software-development", name: "Software Development", description: "Custom software and business tools.", intake_fields: [] },
  { id: "graphic-design-branding", name: "Graphic Design & Branding", description: "Visual identity and design systems.", intake_fields: [] },
  { id: "video-editing-animation", name: "Video Editing & Animation", description: "Video, motion graphics and animation.", intake_fields: [] },
  { id: "digital-marketing", name: "Digital Marketing", description: "Campaigns, content and growth strategy.", intake_fields: [] },
  { id: "custom-project", name: "Custom Projects", description: "Have an idea that doesn't fit a category?", intake_fields: [] },
];

const serviceIcons = [Globe2, Code2, WandSparkles, Folders, Palette, Video, Zap, CircleHelp];
const rawApiBase = import.meta.env.VITE_API_BASE_URL ?? "";
const API_BASE_URL = rawApiBase.endsWith("/") ? rawApiBase.slice(0, -1) : rawApiBase;
const isStaticPreview = import.meta.env.VITE_STATIC_PREVIEW === "true" && !API_BASE_URL;

const languageOptions = [
  ["auto", "Auto-detect"], ["en", "English"], ["ur", "اردو"], ["roman-ur", "Roman Urdu"],
  ["ar", "العربية"], ["es", "Español"], ["fr", "Français"], ["de", "Deutsch"],
  ["hi", "हिन्दी"], ["zh", "中文"], ["pt", "Português"], ["ru", "Русский"],
  ["tr", "Türkçe"], ["it", "Italiano"], ["ja", "日本語"], ["ko", "한국어"],
  ["bn", "বাংলা"], ["pa", "ਪੰਜਾਬੀ"], ["fa", "فارسی"], ["id", "Bahasa Indonesia"],
  ["ms", "Bahasa Melayu"], ["nl", "Nederlands"], ["pl", "Polski"], ["uk", "Українська"],
  ["th", "ไทย"], ["vi", "Tiếng Việt"], ["sw", "Kiswahili"], ["ta", "தமிழ்"],
  ["te", "తెలుగు"], ["mr", "मराठी"], ["gu", "ગુજરાતી"], ["ps", "پښتو"],
  ["he", "עברית"], ["el", "Ελληνικά"], ["sv", "Svenska"], ["no", "Norsk"],
  ["da", "Dansk"], ["fi", "Suomi"], ["ro", "Română"], ["hu", "Magyar"],
  ["cs", "Čeština"], ["sr", "Српски"], ["hr", "Hrvatski"], ["fil", "Filipino"],
  ["am", "አማርኛ"], ["yo", "Yorùbá"], ["ha", "Hausa"], ["zu", "isiZulu"]
] as const;

export default function App() {
  const [services, setServices] = useState<Service[]>(fallbackServices);
  const [selected, setSelected] = useState<Service | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: "assistant", text: "Hi there! I'm Nexora, your AI project assistant. What are you looking to create today?" },
  ]);
  const [draft, setDraft] = useState("");\n  const [responseLanguage, setResponseLanguage] = useState("auto");
  const [apiStatus, setApiStatus] = useState<"checking" | "online" | "offline">("checking");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarOffset, setSidebarOffset] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const [notice, setNotice] = useState("Choose a service to begin shaping your project brief.");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (isStaticPreview) {
      setApiStatus("offline");
      setNotice("Public frontend preview. Connect a hosted API to enable live project discovery.");
      return;
    }
    fetch(`${API_BASE_URL}/api/services`)
      .then((response) => {
        if (!response.ok) throw new Error("API unavailable");
        return response.json();
      })
      .then((data: { services: Service[] }) => {
        if (Array.isArray(data.services) && data.services.length) setServices(data.services);
        setApiStatus("online");
      })
      .catch(() => setApiStatus("offline"));
  }, []);

  const selectedLabel = useMemo(() => selected?.name ?? "Choose a service", [selected]);

  async function askAssistant(value: string, serviceId: string | null = selected?.id ?? null) {
    const clean = value.trim();
    if (!clean || isSending) return;
    const nextMessages: ChatMessage[] = [...messages, { id: Date.now(), role: "user", text: clean }];
    if (isStaticPreview) {
      setMessages([...nextMessages, { id: Date.now() + 1, role: "assistant", text: "Thanks for sharing your idea. This is the public NEXORA AI frontend preview; live AI discovery will be available after the backend is deployed." }]);
      setDraft("");
      return;
    }
    setMessages(nextMessages);
    setDraft("");
    setIsSending(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          messages: nextMessages.slice(-20).map(({ role, text }) => ({ role, content: text })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail ?? "Nexora could not respond.");
      setMessages((current) => [...current, { id: Date.now() + 1, role: "assistant", text: data.reply }]);
      setNotice("AI discovery is active. Your conversation is currently held in this browser session.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setMessages((current) => [...current, { id: Date.now() + 1, role: "assistant", text: message }]);
    } finally {
      setIsSending(false);
    }
  }

  async function chooseService(service: Service) {
    setSelected(service);
    if (isStaticPreview) {
      setNotice("Preview only — the backend will be connected in a later deployment.");
      setMessages((current) => [...current, { id: Date.now(), role: "assistant", text: `${service.name} selected. This public site is currently a frontend preview; live AI discovery is not connected yet.` }]);
      return;
    }
    setNotice("Starting your service-specific discovery…");
    try {
      const response = await fetch(`${API_BASE_URL}/api/intake/start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service_id: service.id }),
      });
      if (!response.ok) throw new Error("Unable to start intake");
      const data = await response.json();
      setNotice(data.message ?? "Service selected.");
      await askAssistant(`I'd like help with ${service.name}. Please start by asking me the most useful first discovery question.`, service.id);
    } catch {
      setNotice("The API is offline. Start the backend to connect service selection.");
    }
  }

  function sendMessage() {
    void askAssistant(draft);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""} ${sidebarCollapsed ? "sidebar-collapsed" : ""}`} style={mobileMenu ? undefined : { transform: `translate(${sidebarOffset.x}px, ${sidebarOffset.y}px)` }}>
        <div className="brand sidebar-drag-handle" onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); setDragStart({ x: event.clientX, y: event.clientY, ox: sidebarOffset.x, oy: sidebarOffset.y }); }} onPointerMove={(event) => { if (!dragStart) return; setSidebarOffset({ x: Math.max(-20, Math.min(280, dragStart.ox + event.clientX - dragStart.x)), y: Math.max(-80, Math.min(80, dragStart.oy + event.clientY - dragStart.y)) }); }} onPointerUp={() => setDragStart(null)} onPointerCancel={() => setDragStart(null)}>
          <div className="brand-mark"><Bot size={21} strokeWidth={2.1} /></div>
          <div><strong>NEXORA<span> AI</span></strong><small>PROJECT WORKSPACE</small></div>
          <button className="icon-button mobile-close" onClick={() => setMobileMenu(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        <button className="new-project"><Plus size={17} /> New project <span>⌘ K</span></button>
        <div className="nav-label">WORKSPACE</div>
        <nav className="side-nav">
          <a className="nav-item active" href="#overview"><LayoutDashboard size={17} /> Overview</a>
          <a className="nav-item" href="#assistant"><MessageSquare size={17} /> AI Assistant <span className="nav-dot" /></a>
          <a className="nav-item" href="#projects"><Folders size={17} /> My projects</a>
          <a className="nav-item" href="#proposals"><FileText size={17} /> Proposals</a>
        </nav>
        <div className="nav-label service-label">YOUR SERVICES</div>
        <nav className="side-nav service-nav">
          {services.slice(0, 5).map((service, index) => {
            const Icon = serviceIcons[index];
            return <button className={`nav-item ${selected?.id === service.id ? "selected" : ""}`} key={service.id} onClick={() => chooseService(service)}><Icon size={16} /> {service.name}</button>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><ShieldCheck size={17} /></div><strong>Your work, protected</strong><p>Project details stay private to your workspace.</p><a href="#security">Learn about security <ArrowUpRight size={13} /></a></div>
          <button className="profile-row"><div className="avatar">A</div><div className="profile-copy"><strong>Workspace owner</strong><small>Personal workspace</small></div><Settings2 size={17} /></button>
        </div>
      </aside>

      {mobileMenu && <button className="mobile-scrim" onClick={() => setMobileMenu(false)} aria-label="Close navigation" />}

      <main className="main-area" id="overview">
        <div className="office-float-layer" aria-hidden="true">
          <span className="office-float office-laptop"><i className="real-laptop"><i className="laptop-screen" /><i className="laptop-base" /></i></span>
          <span className="office-float office-bag"><i className="real-bag"><i className="bag-handle" /><i className="bag-pocket" /></i></span>
          <span className="office-float office-pen"><i className="real-pen"><i /></i></span>
          <span className="office-float office-notebook"><i className="real-notebook"><i className="notebook-lines" /></i></span>
          <span className="office-float office-coffee"><i className="real-cup"><i className="cup-handle" /><i className="cup-coffee" /></i></span>
          <span className="office-float office-calculator"><i className="real-calculator"><i className="calc-screen" /><i className="calc-keys" /></i></span>
          <span className="office-float office-clipboard"><i className="real-clipboard"><i className="clip-top" /><i className="clip-lines" /></i></span>
          <span className="office-float office-phone"><i className="real-phone"><i /></i></span>
          <span className="office-float office-headphones"><i className="real-headphones"><i /><b /><em /></i></span>
          <span className="office-float office-file"><i className="real-doc"><i /><i /><i /></i></span>
        </div>
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu-button" onClick={() => setMobileMenu(true)} aria-label="Open menu"><Menu size={19} /></button>\n            <button className="icon-button desktop-sidebar-toggle" onClick={() => setSidebarCollapsed((v) => !v)} aria-label="Toggle sidebar" title="Open / close sidebar"><Menu size={19} /></button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
          </div>
          <div className="topbar-right">
            <div className={`connection ${apiStatus}`}><span /> {apiStatus === "online" ? "API connected" : apiStatus === "offline" ? "Preview mode" : "Connecting…"}</div>
            <button className="icon-button" aria-label="Help"><CircleHelp size={18} /></button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> YOUR IDEAS, IN MOTION</div>
              <h1>Let's build something<br /><span>remarkable.</span></h1>
              <p className="welcome-copy">From first thought to finished project, your work starts here.</p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
              <div className="art-core"><Sparkles size={30} /></div>
              <div className="art-chip chip-one"><Zap size={14} /> Smart planning</div>
              <div className="art-chip chip-two"><Check size={14} /> Clear next steps</div>
            </div>
          </section>

          <section className="assistant-panel" id="assistant">
            <div className="assistant-main">
              <div className="panel-heading">
                <div className="assistant-badge"><Bot size={19} /></div>
                <div><h2>Meet your AI project assistant</h2><p>Tell us what you have in mind. We'll help organize the details.</p></div>
                <span className="beta-pill">AI WORKSPACE</span>
              </div>
              <div className="chat-window">
                <div className="chat-day">TODAY</div>
                {messages.map((message) => (
                  <div className={`message-row ${message.role}`} key={message.id}>
                    {message.role === "assistant" && <div className="message-avatar"><Sparkles size={14} /></div>}
                    <div className="message-bubble">{message.text}</div>
                    {message.role === "user" && <div className="user-message-avatar">A</div>}
                  </div>
                ))}
                {isSending && <div className="message-row assistant"><div className="message-avatar"><Sparkles size={14} /></div><div className="message-bubble typing-indicator">Nexora is thinking…</div></div>}
                <div className="suggestion-row">
                  <span>Try asking</span>
                  {["I need a business website", "Help automate my workflow"].map((item) => <button key={item} onClick={() => setDraft(item)}>{item} <ArrowUpRight size={12} /></button>)}
                </div>
              </div>
              <div className="composer">
                <textarea value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(); } }} placeholder="Describe your project or ask a question…" rows={1} aria-label="Message your project assistant" />
                <div className="composer-actions"><button className="attach-button" aria-label="Attach file" title="File uploads will be added in a future phase"><Paperclip size={17} /></button><span className="composer-hint">Shift + Enter for a new line</span><button className="send-button" onClick={sendMessage} disabled={!draft.trim() || isSending} aria-label="Send message">{isSending ? <span className="send-spinner" /> : <Send size={16} />}</button></div>
              </div>
              <div className="privacy-note"><ShieldCheck size={13} /> Your project details are handled with care. <span>{isSending ? "Nexora is thinking…" : "AI-powered discovery preview."}</span></div>
            </div>
            <aside className="assistant-aside">
              <div className="aside-label">PROJECT STARTER</div>
              <h3>What are we<br />working on?</h3>
              <p>Choose a service to tailor your project discovery.</p>
              <div className="service-picker">
                {services.map((service) => {
                  const index = fallbackServices.findIndex((item) => item.id === service.id);
                  const Icon = serviceIcons[index >= 0 ? index : 7];
                  return (
                    <button key={service.id} className={`service-option ${selected?.id === service.id ? "service-active" : ""}`} onClick={() => chooseService(service)}>
                      <span className="service-icon"><Icon size={16} /></span><span className="service-name">{service.name}</span>{selected?.id === service.id ? <Check size={15} className="selected-check" /> : <ArrowUpRight size={14} className="service-arrow" />}
                    </button>
                  );
                })}
              </div>
              <div className="selection-status"><span className={selected ? "status-check" : "status-empty"}>{selected ? <Check size={11} /> : <span />}</span><div><strong>{selectedLabel}</strong><small>{notice}</small></div></div>
            </aside>
          </section>

          <section className="bottom-grid" id="projects">
            <div className="mini-card">
              <div className="mini-icon violet"><Folders size={18} /></div><div><strong>Projects, organized</strong><p>Keep briefs, milestones and tasks in one place.</p></div><span className="coming-soon">COMING NEXT</span>
            </div>
            <div className="mini-card" id="proposals">
              <div className="mini-icon blue"><FileText size={18} /></div><div><strong>Proposals, simplified</strong><p>Turn confirmed requirements into clear proposals.</p></div><span className="coming-soon">COMING NEXT</span>
            </div>
          </section>
          <footer className="page-footer"><span>© 2026 NEXORA AI</span><span>Intelligent Project Management. Simplified.</span><a href="#security">Privacy & security <ArrowUpRight size={12} /></a></footer>
        </div>
      </main>
    </div>
  );
}
