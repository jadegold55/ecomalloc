import { useState } from 'react';
import { Leaf, Sparkles, GitBranch, BarChart2, Cpu, ShieldAlert, Info, Network } from 'lucide-react';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import MatchingDemo from './components/MatchingDemo';
import ImpactDashboard from './components/ImpactDashboard';
import TechPipeline from './components/TechPipeline';
import RisksSection from './components/RisksSection';
import KnowledgeGraph from './components/KnowledgeGraph';
import Footer from './components/Footer';

const TABS = [
  { id: 'overview',    label: 'Overview',          icon: <Leaf size={16} />,         shortLabel: 'Overview' },
  { id: 'how',         label: 'How It Works',      icon: <Sparkles size={16} />,     shortLabel: 'How It Works' },
  { id: 'demo',        label: 'Live Demo',          icon: <GitBranch size={16} />,    shortLabel: 'Live Demo' },
  { id: 'graph',       label: 'Knowledge Graph',   icon: <Network size={16} />,      shortLabel: 'K-Graph' },
  { id: 'impact',      label: 'Impact',             icon: <BarChart2 size={16} />,    shortLabel: 'Impact' },
  { id: 'technology',  label: 'Technology',         icon: <Cpu size={16} />,          shortLabel: 'Technology' },
  { id: 'risks',       label: 'Risks & Solutions',  icon: <ShieldAlert size={16} />,  shortLabel: 'Risks' },
  { id: 'about',       label: 'About',              icon: <Info size={16} />,         shortLabel: 'About' },
] as const;

type TabId = typeof TABS[number]['id'];

export default function App() {
  const [active, setActive] = useState<TabId>('overview');

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#080f0b', overflow: 'hidden' }}>
      {/* ── Sidebar ── */}
      <aside style={{
        width: 220,
        flexShrink: 0,
        background: '#080f0b',
        borderRight: '1px solid rgba(82, 183, 136, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'sticky',
        top: 0,
      }}>
        {/* Logo */}
        <div style={{
          padding: '24px 20px 20px',
          borderBottom: '1px solid rgba(82, 183, 136, 0.08)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'rgba(82, 183, 136, 0.12)',
              border: '1px solid rgba(82, 183, 136, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Leaf size={16} color="#52b788" />
            </div>
            <span style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 700,
              fontSize: 17,
              color: '#e8e4dc',
              letterSpacing: '-0.3px',
              whiteSpace: 'nowrap',
            }}>
              Eco<span style={{ color: '#52b788' }}>Malloc</span>
            </span>
          </div>
          <div style={{
            marginTop: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#52b788', boxShadow: '0 0 5px #52b788' }} />
            <span style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 11,
              color: 'rgba(255,255,255,0.3)',
              letterSpacing: '0.2px',
            }}>
              AI Waste Exchange Platform
            </span>
          </div>
        </div>

        {/* Nav tabs */}
        <nav style={{ flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
          {TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  transition: 'all 0.15s ease',
                  background: isActive ? 'rgba(82, 183, 136, 0.12)' : 'transparent',
                  outline: 'none',
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.background = 'transparent';
                }}
              >
                {/* Active indicator */}
                {isActive && (
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: '20%',
                    bottom: '20%',
                    width: 2,
                    borderRadius: 2,
                    background: '#52b788',
                  }} />
                )}
                <span style={{ color: isActive ? '#52b788' : 'rgba(255,255,255,0.3)', flexShrink: 0, display: 'flex' }}>
                  {tab.icon}
                </span>
                <span style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 13.5,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#e8e4dc' : 'rgba(255,255,255,0.45)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom badge */}
        <div style={{
          padding: '16px 14px',
          borderTop: '1px solid rgba(82, 183, 136, 0.08)',
        }}>
          <div style={{
            background: 'rgba(45, 106, 79, 0.1)',
            border: '1px solid rgba(82, 183, 136, 0.15)',
            borderRadius: 8,
            padding: '10px 12px',
          }}>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 11, fontWeight: 600, color: '#95d5b2', marginBottom: 2 }}>
              Net Positive Hackathon
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10.5, color: 'rgba(255,255,255,0.25)', lineHeight: 1.5 }}>
              Carbon Negative +<br />Biosphere Positive
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main
        key={active}
        style={{
          flex: 1,
          overflowY: 'auto',
          height: '100vh',
          background: '#080f0b',
          animation: 'pageFade 0.2s ease both',
        }}
      >
        {active === 'overview'   && <Hero />}
        {active === 'how'        && <><HowItWorks /><PageFooter /></>}
        {active === 'demo'       && <><MatchingDemo /><PageFooter /></>}
        {active === 'graph'      && <KnowledgeGraph />}
        {active === 'impact'     && <><ImpactDashboard /><PageFooter /></>}
        {active === 'technology' && <><TechPipeline /><PageFooter /></>}
        {active === 'risks'      && <><RisksSection /><PageFooter /></>}
        {active === 'about'      && <><AboutPage onNav={setActive} /><Footer /></>}
      </main>

      <style>{`
        @keyframes pageFade {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function PageFooter() {
  return (
    <div style={{
      borderTop: '1px solid rgba(82, 183, 136, 0.08)',
      padding: '20px 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.2)' }}>
        © 2025 EcoMalloc · Net Positive Hackathon
      </span>
      <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.2)' }}>
        Powered by SBERT · W2RKG · EPA WARM
      </span>
    </div>
  );
}

function AboutPage({ onNav }: { onNav: (id: TabId) => void }) {
  const cards = [
    { id: 'how' as TabId,        emoji: '⚙️', label: 'How It Works',       desc: '3-step walkthrough of the AI pipeline' },
    { id: 'demo' as TabId,       emoji: '🧪', label: 'Live Demo',           desc: 'Click a waste stream and watch AI match it' },
    { id: 'graph' as TabId,      emoji: '🕸️', label: 'Knowledge Graph',    desc: 'Interactive force-directed W2RKG visualization' },
    { id: 'impact' as TabId,     emoji: '📊', label: 'Impact Dashboard',    desc: 'Charts, KPIs, and impact calculator' },
    { id: 'technology' as TabId, emoji: '🧠', label: 'Technology',          desc: 'Architecture, pipeline, and differentiators' },
    { id: 'risks' as TabId,      emoji: '🛡️', label: 'Risks & Solutions',   desc: 'Cold start, compliance, logistics, and trust' },
  ];

  return (
    <div style={{ padding: '72px 56px', maxWidth: 900 }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        background: 'rgba(45,106,79,0.12)',
        border: '1px solid rgba(82,183,136,0.2)',
        borderRadius: 100,
        padding: '5px 14px',
        marginBottom: 24,
      }}>
        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#95d5b2', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
          About This Demo
        </span>
      </div>

      <h1 style={{
        fontFamily: 'Outfit, sans-serif',
        fontSize: 52,
        fontWeight: 800,
        color: '#e8e4dc',
        letterSpacing: '-1.5px',
        lineHeight: 1.05,
        margin: '0 0 20px',
      }}>
        Your Waste Is<br />
        <span style={{ color: '#52b788' }}>Someone's Resource</span>
      </h1>

      <p style={{
        fontFamily: 'DM Sans, sans-serif',
        fontSize: 16,
        lineHeight: 1.75,
        color: 'rgba(255,255,255,0.5)',
        maxWidth: 620,
        marginBottom: 48,
      }}>
        EcoMalloc is an AI-driven industrial waste exchange platform for the circular economy.
        It uses a multi-layer AI system — NLP classification, knowledge graph matching, logistics
        scoring, and deterministic impact quantification — to connect companies that produce waste
        with companies that can use it as a resource input.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 12,
        marginBottom: 48,
      }}>
        {[
          { val: '12,847', unit: 'tons diverted', color: '#52b788' },
          { val: '8,234', unit: 'tonnes CO₂ avoided', color: '#95d5b2' },
          { val: '$2.4M', unit: 'economic value', color: '#e9c46a' },
          { val: '347', unit: 'companies connected', color: '#64b5f6' },
          { val: '33,679', unit: 'knowledge graph edges', color: '#52b788' },
          { val: '83%+', unit: 'NLP classification accuracy', color: '#95d5b2' },
        ].map((item) => (
          <div key={item.unit} style={{
            background: '#111a16',
            border: '1px solid rgba(82,183,136,0.1)',
            borderRadius: 10,
            padding: '16px 18px',
          }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: 700, color: item.color, letterSpacing: '-0.5px' }}>
              {item.val}
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 3 }}>
              {item.unit}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        fontFamily: 'DM Sans, sans-serif',
        fontSize: 13,
        color: 'rgba(255,255,255,0.3)',
        marginBottom: 20,
        textTransform: 'uppercase',
        letterSpacing: '0.8px',
      }}>
        Explore the demo
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {cards.map((c) => (
          <button
            key={c.id}
            onClick={() => onNav(c.id)}
            style={{
              background: '#111a16',
              border: '1px solid rgba(82,183,136,0.12)',
              borderRadius: 10,
              padding: '16px 18px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
              outline: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#1b2e24';
              e.currentTarget.style.borderColor = 'rgba(82,183,136,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#111a16';
              e.currentTarget.style.borderColor = 'rgba(82,183,136,0.12)';
            }}
          >
            <div style={{ fontSize: 22, marginBottom: 8 }}>{c.emoji}</div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 14, fontWeight: 600, color: '#e8e4dc', marginBottom: 4 }}>{c.label}</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.35)', lineHeight: 1.5 }}>{c.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
