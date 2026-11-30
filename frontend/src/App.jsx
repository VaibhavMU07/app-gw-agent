import { useEffect, useState } from 'react'
import {
  Activity, AppWindow, Bot, BrainCircuit, ChartNoAxesCombined,
  CircleHelp, Command, Gauge, LayoutDashboard, Plug, Settings,
  ShieldCheck, Boxes, Menu, Bell, Search, ArrowUpRight, Server,
  CheckCircle2, CircleDot, Clock3
} from 'lucide-react'

const navigation = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Applications', icon: AppWindow, tag: 'Phase 4' },
  { label: 'AI Agents', icon: Bot, tag: 'Phase 4' },
  { label: 'Models & aliases', icon: BrainCircuit, tag: 'Phase 2' },
  { label: 'MCP servers', icon: Plug, tag: 'Phase 5' },
  { label: 'Gateway policies', icon: ShieldCheck, tag: 'Phase 3' },
  { label: 'Usage & costs', icon: ChartNoAxesCombined, tag: 'Phase 7' },
]

function App() {
  const [apiStatus, setApiStatus] = useState('Checking')
  const [platform, setPlatform] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    fetch('/api/health')
      .then(r => { if (!r.ok) throw new Error('API unavailable'); return r.json() })
      .then(() => setApiStatus('Connected'))
      .catch(() => setApiStatus('Unavailable'))

    fetch('/api/platform/info')
      .then(r => r.json())
      .then(setPlatform)
      .catch(() => setPlatform(null))
  }, [])

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Command size={21} /></div>
          <div><strong>Northstar AI</strong><span>PLATFORM CONSOLE</span></div>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace"><div className="workspace-avatar">E</div><div><b>Enterprise workspace</b><small>Starter environment</small></div><span className="chevron">⌄</span></div>
        <div className="nav-label">PLATFORM</div>
        <nav>
          {navigation.map(({ label, icon: Icon, active, tag }) => (
            <button className={`nav-item ${active ? 'active' : ''}`} key={label} onClick={() => active || window.alert(`${label} will be enabled in ${tag}.`)}>
              <Icon size={18} /><span>{label}</span>{tag && <small>{tag}</small>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><Settings size={18}/><span>Settings</span></button>
          <button className="nav-item"><CircleHelp size={18}/><span>Documentation</span></button>
          <div className="user-card"><div className="user-avatar">AD</div><div><b>Platform Admin</b><small>Administrator</small></div><span>•••</span></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={20}/></button>
          <div className="breadcrumbs">Workspace <span>/</span> <b>Overview</b></div>
          <div className="top-actions"><div className="env-pill"><i/> DEVELOPMENT</div><button className="icon-button"><Search size={18}/></button><button className="icon-button"><Bell size={18}/></button><div className="top-avatar">AD</div></div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div><div className="eyebrow">PLATFORM CONTROL CENTER</div><h1>Good to see you, Admin</h1><p>Manage your AI applications, agents, models and governance from one place.</p></div>
            <button className="primary-button" onClick={() => window.alert('Application registration will be added in Phase 4.')}><AppWindow size={16}/> Register application</button>
          </section>

          <section className="hero-card">
            <div className="hero-copy"><div className="hero-tag"><span/> PHASE 1 · FOUNDATION</div><h2>Your AI platform starts here.</h2><p>A centralized control plane for your AI workloads. Connect model providers, govern agent access and understand usage from a single workspace.</p><div className="hero-actions"><button className="hero-button" onClick={() => window.location.href='/api/docs'}>Explore API <ArrowUpRight size={15}/></button><span className="hero-note"><CheckCircle2 size={15}/> Backend API is {apiStatus.toLowerCase()}</span></div></div>
            <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="core"><BrainCircuit size={43}/></div><div className="orbit-node node-a"><Bot size={19}/></div><div className="orbit-node node-b"><Boxes size={19}/></div><div className="orbit-node node-c"><Activity size={19}/></div></div>
          </section>

          <div className="section-heading"><div><h3>Platform overview</h3><p>Your environment at a glance</p></div><span className="updated"><Clock3 size={14}/> Live status</span></div>
          <section className="stats-grid">
            <Stat icon={AppWindow} label="Applications" value="0" note="No apps registered" />
            <Stat icon={Bot} label="AI agents" value="0" note="No agents configured" />
            <Stat icon={BrainCircuit} label="Model deployments" value="0" note="Connect in Phase 2" />
            <Stat icon={Gauge} label="Requests today" value="0" note="Usage tracking planned" />
          </section>

          <section className="lower-grid">
            <div className="panel">
              <div className="panel-heading"><div><h3>Platform components</h3><p>Implementation roadmap</p></div><span className="subtle-badge">Phase 1 of 7</span></div>
              <Roadmap title="Docker application foundation" status="Completed" done />
              <Roadmap title="Azure AI Foundry connection" status="Next phase" />
              <Roadmap title="AI Gateway integration" status="Planned" />
              <Roadmap title="Applications and agent registry" status="Planned" />
              <Roadmap title="MCP, policies and observability" status="Planned" />
            </div>
            <div className="panel status-panel">
              <div className="panel-heading"><div><h3>Environment health</h3><p>Service connectivity</p></div><span className="live-dot"/></div>
              <HealthRow icon={Server} label="Frontend" value="Operational" good />
              <HealthRow icon={Activity} label="Backend API" value={apiStatus} good={apiStatus === 'Connected'} />
              <HealthRow icon={BrainCircuit} label="Azure AI Foundry" value="Not connected" />
              <HealthRow icon={ShieldCheck} label="AI Gateway" value="Not connected" />
              <div className="info-callout"><CircleDot size={16}/><span>Model and gateway integrations will be configured in the next implementation phases.</span></div>
            </div>
          </section>
          <footer>Northstar AI Platform <span>·</span> Phase 1 foundation <span>·</span> {platform?.environment || 'development'}</footer>
        </div>
      </main>
    </div>
  )
}

function Stat({ icon: Icon, label, value, note }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><div className="stat-icon"><Icon size={18}/></div></div><strong>{value}</strong><small>{note}</small></div>
}
function Roadmap({ title, status, done }) {
  return <div className="roadmap-row"><span className={`roadmap-check ${done ? 'done' : ''}`}>{done ? <CheckCircle2 size={17}/> : <CircleDot size={17}/>}</span><span>{title}</span><small className={done ? 'success-text' : ''}>{status}</small></div>
}
function HealthRow({ icon: Icon, label, value, good }) {
  return <div className="health-row"><div className="health-label"><Icon size={17}/>{label}</div><span className={`health-value ${good ? 'healthy' : ''}`}><i/>{value}</span></div>
}

export default App
