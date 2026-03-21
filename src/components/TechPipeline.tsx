import { useState } from 'react';
import { ArrowRight, Brain, Network, Truck, BarChart2, MessageSquare } from 'lucide-react';

const steps = [
  {
    icon: <Brain size={22} color="#52b788" />,
    title: 'Material Understanding',
    subtitle: 'NLP Classification',
    detail:
      'SBERT embeddings (all-mpnet-base-v2) classify free-text waste descriptions into standardized EWC/NAICS codes. Achieves 83%+ top-1 accuracy across 1,114 material categories.',
    stats: [
      { label: 'Accuracy', val: '83%+' },
      { label: 'Categories', val: '1,114' },
      { label: 'Model', val: 'SBERT' },
    ],
    color: '#52b788',
  },
  {
    icon: <Network size={22} color="#95d5b2" />,
    title: 'Knowledge Graph Reasoning',
    subtitle: 'W2RKG Framework',
    detail:
      'A waste-to-resource knowledge graph with 3,518 waste entities and 33,679 relationships discovers reuse pathways across industries — including multi-hop chains that simple keyword matching would miss.',
    stats: [
      { label: 'Waste entities', val: '3,518' },
      { label: 'Resource entities', val: '4,471' },
      { label: 'Relationships', val: '33,679' },
    ],
    color: '#95d5b2',
  },
  {
    icon: <Truck size={22} color="#64b5f6" />,
    title: 'Logistics Optimization',
    subtitle: 'Feasibility Filtering',
    detail:
      'Constraint-aware matching filters by transport distance, cost, emissions, hazmat requirements, timing, and backhaul availability. Only logistically viable matches surface.',
    stats: [
      { label: 'Score factors', val: '6' },
      { label: 'Backhaul detection', val: '✓' },
      { label: 'Hazmat check', val: 'RCRA' },
    ],
    color: '#64b5f6',
  },
  {
    icon: <BarChart2 size={22} color="#e9c46a" />,
    title: 'Impact Scoring',
    subtitle: 'EPA WARM Model',
    detail:
      'Deterministic environmental impact calculation using EPA WARM emissions factors. Every number traces back to published data — CO₂ avoided, water saved, landfill diverted, economic value.',
    stats: [
      { label: 'CO₂ method', val: 'WARM' },
      { label: 'Transport', val: '161.8 g/t·mi' },
      { label: 'Source', val: 'Ecoinvent 3.9' },
    ],
    color: '#e9c46a',
  },
  {
    icon: <MessageSquare size={22} color="#e76f51" />,
    title: 'AI Facilitation',
    subtitle: 'LLM Reasoning Agent',
    detail:
      'An LLM agent explains WHY each match works, discovers novel reuse pathways across industry silos, and helps companies understand the value proposition of each exchange.',
    stats: [
      { label: 'Novel pathways', val: 'Multi-hop' },
      { label: 'Explanations', val: 'Per-match' },
      { label: 'Reasoning', val: 'Chain-of-thought' },
    ],
    color: '#e76f51',
  },
];

const competitors = [
  {
    name: 'EPA Waste Exchange',
    issue: 'Passive bulletin board. No matching intelligence, no logistics filtering, no impact quantification. Requires manual browsing.',
    severity: 'red',
  },
  {
    name: 'Excess Materials Exchange',
    issue: 'Expert-augmented but no knowledge graph reasoning, no multi-hop pathway discovery, no deterministic impact scoring.',
    severity: 'amber',
  },
  {
    name: 'Traditional Waste Brokers',
    issue: 'Human-speed, limited cross-industry knowledge, no environmental impact tracking, opaque pricing.',
    severity: 'amber',
  },
];

export default function TechPipeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="technology" style={{ background: '#080f0b', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(45,106,79,0.12)',
            border: '1px solid rgba(82,183,136,0.2)',
            borderRadius: 100,
            padding: '5px 14px',
            marginBottom: 20,
          }}>
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#95d5b2', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
              Architecture
            </span>
          </div>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: 48,
            fontWeight: 700,
            color: '#e8e4dc',
            letterSpacing: '-1.2px',
            margin: '0 0 16px',
          }}>
            How the AI pipeline works
          </h2>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 16,
            color: 'rgba(255,255,255,0.45)',
            maxWidth: 520,
            margin: '0 auto',
          }}>
            Five layered AI systems working together — from raw text input to ranked,
            impact-quantified matches in seconds.
          </p>
        </div>

        {/* Pipeline diagram */}
        <div style={{ marginBottom: 48 }}>
          {/* Step nodes */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 0,
            overflowX: 'auto',
            marginBottom: 32,
            paddingBottom: 4,
          }}>
            {steps.map((step, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 'none', minWidth: 0 }}>
                <button
                  onClick={() => setActiveStep(i)}
                  style={{
                    background: activeStep === i ? `${step.color}18` : '#111a16',
                    border: `1px solid ${activeStep === i ? step.color + '55' : 'rgba(82,183,136,0.12)'}`,
                    borderRadius: 10,
                    padding: '14px 16px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.2s ease',
                    minWidth: 160,
                    flexShrink: 0,
                    outline: 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (activeStep !== i) e.currentTarget.style.background = '#1b2e24';
                  }}
                  onMouseLeave={(e) => {
                    if (activeStep !== i) e.currentTarget.style.background = '#111a16';
                  }}
                >
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: activeStep === i ? `${step.color}20` : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${activeStep === i ? step.color + '40' : 'rgba(255,255,255,0.08)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 10px',
                  }}>
                    {step.icon}
                  </div>
                  <div style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: 13,
                    fontWeight: 600,
                    color: activeStep === i ? step.color : '#e8e4dc',
                    marginBottom: 3,
                    lineHeight: 1.2,
                  }}>
                    {step.title}
                  </div>
                  <div style={{
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: 11,
                    color: 'rgba(255,255,255,0.3)',
                  }}>
                    {step.subtitle}
                  </div>
                </button>

                {i < steps.length - 1 && (
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>
                    <ArrowRight size={16} color="rgba(82,183,136,0.25)" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Detail panel */}
          <div style={{
            background: '#111a16',
            border: `1px solid ${steps[activeStep].color}33`,
            borderRadius: 12,
            padding: '24px 28px',
            transition: 'border-color 0.3s ease',
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 24 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div style={{
                    width: 32,
                    height: 32,
                    borderRadius: 7,
                    background: `${steps[activeStep].color}18`,
                    border: `1px solid ${steps[activeStep].color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    {steps[activeStep].icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 18, fontWeight: 700, color: '#e8e4dc' }}>
                      {steps[activeStep].title}
                    </div>
                    <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: steps[activeStep].color }}>
                      {steps[activeStep].subtitle}
                    </div>
                  </div>
                </div>
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 14,
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,0.6)',
                  maxWidth: 600,
                }}>
                  {steps[activeStep].detail}
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 180 }}>
                {steps[activeStep].stats.map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      background: '#0e1610',
                      border: '1px solid rgba(82,183,136,0.1)',
                      borderRadius: 8,
                      padding: '10px 14px',
                    }}
                  >
                    <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.3)', marginBottom: 3 }}>{stat.label}</div>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, fontWeight: 700, color: steps[activeStep].color }}>{stat.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Differentiators */}
        <div>
          <h3 style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: 22,
            fontWeight: 700,
            color: '#e8e4dc',
            letterSpacing: '-0.5px',
            marginBottom: 20,
          }}>
            EcoMalloc vs. existing solutions
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {competitors.map((comp) => (
              <div
                key={comp.name}
                style={{
                  background: '#111a16',
                  border: '1px solid rgba(82,183,136,0.1)',
                  borderRadius: 10,
                  padding: '18px 20px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: comp.severity === 'red' ? '#e76f51' : '#e9c46a',
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: 14,
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.75)',
                  }}>
                    {comp.name}
                  </span>
                </div>
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.4)',
                }}>
                  {comp.issue}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
