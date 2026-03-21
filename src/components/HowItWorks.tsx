import { CheckCircle2, GitBranch, Zap } from 'lucide-react';

const TREE_TEXT = `MATERIAL CLASSIFICATION
├── Category:      Wood / Biomass
├── Subcategory:   Sawdust & Shavings
├── EWC Code:      03 01 05
├── Grade:         Untreated softwood (pine)
├── Hazard Class:  Non-hazardous
├── Physical State: Solid (particulate)
└── Confidence:    97.2%`;

const GRAPH_TEXT = `KNOWLEDGE GRAPH TRAVERSAL
Your waste: Untreated pine sawdust (EWC 03 01 05)
    │
    ├──→ Direct reuse: Particle board manufacturing
    │    (sawdust is primary feedstock, no processing needed)
    │
    ├──→ Energy recovery: Biomass pellet production
    │    (compression into fuel pellets, minimal processing)
    │
    ├──→ Agricultural use: Mushroom substrate
    │    (sawdust + nitrogen source = growing medium)
    │
    └──→ Novel pathway: Biochar production
         (pyrolysis creates soil amendment + carbon sequestration)`;

const MATCH_TEXT = `MATCH BREAKDOWN
Material Compatibility  ██████████████████  98
Logistics Feasibility   ███████████████░░░  85
Timing Alignment        ██████████████████  96
Net Carbon Benefit      ████████████████░░  88
─────────────────────────────────────────────
Overall Score                               92`;

const steps = [
  {
    number: '01',
    icon: <CheckCircle2 size={20} color="#52b788" />,
    title: 'Describe Your Waste',
    description: 'Companies describe their waste stream in plain English. Our NLP engine classifies it into standardized codes and extracts material properties automatically.',
    inputLabel: 'Natural language input',
    inputText: '"We produce about 40 tons/month of sawdust and wood shavings from our lumber mill. Untreated softwood, mostly pine. Available continuously."',
    outputLabel: 'AI classification output',
    outputText: TREE_TEXT,
    outputColor: '#52b788',
  },
  {
    number: '02',
    icon: <GitBranch size={20} color="#52b788" />,
    title: 'AI Discovers Matches',
    description: 'Our knowledge graph (33,679 relationships across 8,000 waste and resource entities) traverses reuse pathways — including multi-hop chains no simple keyword search would find.',
    inputLabel: 'Knowledge graph reasoning',
    inputText: '',
    outputLabel: 'Pathway discovery',
    outputText: GRAPH_TEXT,
    outputColor: '#95d5b2',
  },
  {
    number: '03',
    icon: <Zap size={20} color="#52b788" />,
    title: 'Connect With Verified Impact',
    description: 'Every match is scored across material compatibility, logistics feasibility, timing, and net carbon benefit. Environmental impact is calculated using EPA WARM emissions factors.',
    inputLabel: 'Match scoring breakdown',
    inputText: '',
    outputLabel: 'Deterministic impact scoring',
    outputText: MATCH_TEXT,
    outputColor: '#e9c46a',
  },
];


export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ background: '#080f0b', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(45, 106, 79, 0.12)',
            border: '1px solid rgba(82, 183, 136, 0.2)',
            borderRadius: 100,
            padding: '5px 14px',
            marginBottom: 20,
          }}>
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#95d5b2', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
              The Process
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
            From waste to resource in three steps
          </h2>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 16,
            color: 'rgba(255,255,255,0.45)',
            maxWidth: 520,
            margin: '0 auto',
          }}>
            EcoMalloc automates the discovery, matching, and impact quantification that would
            otherwise take weeks of expert analysis.
          </p>
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
          {steps.map((step, idx) => (
            <div
              key={step.number}
              style={{
                display: 'grid',
                gridTemplateColumns: idx % 2 === 0 ? '1fr 1fr' : '1fr 1fr',
                gap: 48,
                alignItems: 'start',
              }}
            >
              {/* Left: info */}
              <div style={{ order: idx % 2 === 0 ? 0 : 1 }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 20,
                }}>
                  <div style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 11,
                    fontWeight: 600,
                    color: 'rgba(82, 183, 136, 0.6)',
                    letterSpacing: '2px',
                  }}>
                    STEP {step.number}
                  </div>
                  <div style={{ flex: 1, height: 1, background: 'rgba(82, 183, 136, 0.1)' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: 'rgba(82, 183, 136, 0.1)',
                    border: '1px solid rgba(82, 183, 136, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    {step.icon}
                  </div>
                  <h3 style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: 28,
                    fontWeight: 700,
                    color: '#e8e4dc',
                    letterSpacing: '-0.5px',
                  }}>
                    {step.title}
                  </h3>
                </div>
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,0.55)',
                  maxWidth: 440,
                  marginBottom: 28,
                }}>
                  {step.description}
                </p>

                {step.inputText && (
                  <div style={{ marginBottom: 16 }}>
                    <div style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: 11,
                      color: 'rgba(255,255,255,0.3)',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: 8,
                    }}>
                      {step.inputLabel}
                    </div>
                    <div style={{
                      background: 'rgba(14, 22, 16, 0.8)',
                      border: '1px solid rgba(82, 183, 136, 0.12)',
                      borderRadius: 10,
                      padding: '14px 16px',
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: 14,
                      color: 'rgba(255,255,255,0.65)',
                      lineHeight: 1.6,
                      fontStyle: 'italic',
                      position: 'relative',
                    }}>
                      {step.inputText}
                      <span style={{
                        display: 'inline-block',
                        width: 2,
                        height: 16,
                        background: '#52b788',
                        marginLeft: 2,
                        verticalAlign: 'middle',
                        animation: 'blink 1s step-end infinite',
                      }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Right: code output */}
              <div style={{ order: idx % 2 === 0 ? 1 : 0 }}>
                <div style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 11,
                  color: 'rgba(255,255,255,0.3)',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginBottom: 8,
                }}>
                  {step.outputLabel}
                </div>
                <div style={{
                  background: '#0e1610',
                  border: '1px solid rgba(82, 183, 136, 0.15)',
                  borderRadius: 12,
                  overflow: 'hidden',
                }}>
                  {/* Title bar */}
                  <div style={{
                    padding: '10px 16px',
                    borderBottom: '1px solid rgba(82, 183, 136, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#e76f51' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#e9c46a' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#52b788' }} />
                    <span style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 11,
                      color: 'rgba(255,255,255,0.2)',
                      marginLeft: 8,
                    }}>
                      ecomalloc — ai output
                    </span>
                  </div>
                  <pre style={{
                    padding: '20px',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 12.5,
                    lineHeight: 1.75,
                    color: step.outputColor,
                    overflowX: 'auto',
                    margin: 0,
                    whiteSpace: 'pre',
                  }}>
                    {step.outputText}
                  </pre>
                </div>

                {/* For step 3: mini score bars */}
                {idx === 2 && (
                  <div style={{
                    marginTop: 16,
                    background: 'rgba(17, 26, 22, 0.8)',
                    border: '1px solid rgba(82, 183, 136, 0.12)',
                    borderRadius: 10,
                    padding: '16px',
                  }}>
                    <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 12 }}>
                      Environmental Impact (per month)
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px' }}>
                      {[
                        { label: 'CO₂ Avoided', val: '15,772 kg', color: '#52b788' },
                        { label: 'Water Saved', val: '20M liters', color: '#64b5f6' },
                        { label: 'Landfill Diverted', val: '40 tonnes', color: '#e9c46a' },
                        { label: 'Economic Value', val: '$3,200', color: '#95d5b2' },
                      ].map((item) => (
                        <div key={item.label}>
                          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>{item.label}</div>
                          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 600, color: item.color }}>{item.val}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
