import { useState } from 'react';
import { CheckCircle2, Clock, AlertTriangle, Truck, Leaf, DollarSign, Droplets, ChevronRight } from 'lucide-react';
import { wasteListings } from '../data/wasteListings';
import { getMatchesForListing, type MatchResult } from '../data/matchResults';

const ANALYSIS_STEPS = [
  { label: 'Classifying material properties...', ms: 500 },
  { label: 'Querying knowledge graph (33,679 relationships)...', ms: 1100 },
  { label: 'Evaluating logistics feasibility...', ms: 1700 },
  { label: 'Calculating environmental impact...', ms: 2200 },
];

function ScoreBar({ value, color }: { value: number; color: string }) {
  const fill = color === 'amber' ? '#e9c46a' : color === 'red' ? '#e76f51' : '#52b788';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
      <div style={{ flex: 1, height: 5, background: 'rgba(255,255,255,0.08)', borderRadius: 3 }}>
        <div
          style={{
            height: '100%',
            width: `${value}%`,
            background: fill,
            borderRadius: 3,
            transition: 'width 0.8s ease',
          }}
        />
      </div>
      <span style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 13,
        fontWeight: 600,
        color: fill,
        minWidth: 28,
        textAlign: 'right',
      }}>
        {value}
      </span>
    </div>
  );
}

function scoreColor(v: number) {
  if (v >= 80) return 'green';
  if (v >= 50) return 'amber';
  return 'red';
}

function PathwayBadge({ type }: { type: MatchResult['pathwayType'] }) {
  const cfg: Record<string, { label: string; bg: string; color: string }> = {
    direct:     { label: 'Direct Reuse',   bg: 'rgba(82,183,136,0.12)',  color: '#52b788' },
    energy:     { label: 'Energy Recovery', bg: 'rgba(233,196,106,0.12)', color: '#e9c46a' },
    agricultural:{ label: 'Agricultural',   bg: 'rgba(100,181,246,0.12)', color: '#64b5f6' },
    novel:      { label: '★ Novel Pathway', bg: 'rgba(149,213,178,0.15)', color: '#95d5b2' },
    industrial: { label: 'Industrial',      bg: 'rgba(231,111,81,0.12)',  color: '#e76f51' },
  };
  const c = cfg[type];
  return (
    <span style={{
      background: c.bg,
      border: `1px solid ${c.color}33`,
      color: c.color,
      fontFamily: 'DM Sans, sans-serif',
      fontSize: 11,
      fontWeight: 600,
      padding: '3px 10px',
      borderRadius: 100,
      letterSpacing: '0.3px',
    }}>
      {c.label}
    </span>
  );
}

function MatchCard({ match, index }: { match: MatchResult; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const { scoreBreakdown, logistics } = match;

  const overallColor = scoreColor(match.overallScore);
  const overallFill = overallColor === 'green' ? '#52b788' : overallColor === 'amber' ? '#e9c46a' : '#e76f51';

  return (
    <div
      style={{
        background: '#111a16',
        border: `1px solid rgba(82, 183, 136, ${expanded ? 0.3 : 0.12})`,
        borderRadius: 12,
        overflow: 'hidden',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
        boxShadow: expanded ? '0 0 24px rgba(82, 183, 136, 0.08)' : 'none',
        cursor: 'pointer',
        animation: `fadeUp 0.4s ease ${index * 80}ms both`,
      }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Header */}
      <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
        {/* Rank badge */}
        <div style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: index === 0 ? 'rgba(82,183,136,0.15)' : 'rgba(255,255,255,0.05)',
          border: `1px solid ${index === 0 ? 'rgba(82,183,136,0.3)' : 'rgba(255,255,255,0.08)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 13,
          fontWeight: 600,
          color: index === 0 ? '#52b788' : 'rgba(255,255,255,0.4)',
          flexShrink: 0,
        }}>
          #{match.rank}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <span style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: 16,
              fontWeight: 600,
              color: '#e8e4dc',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}>
              {match.company}
            </span>
            <PathwayBadge type={match.pathwayType} />
          </div>
          <div style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 12,
            color: 'rgba(255,255,255,0.35)',
          }}>
            {match.location} · {match.distance} mi
          </div>
        </div>

        {/* Score */}
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 22,
            fontWeight: 700,
            color: overallFill,
            lineHeight: 1,
          }}>
            {match.overallScore}
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
            Score
          </div>
        </div>

        <ChevronRight
          size={16}
          color="rgba(255,255,255,0.25)"
          style={{ transition: 'transform 0.2s ease', transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)', flexShrink: 0 }}
        />
      </div>

      {/* Expanded content */}
      {expanded && (
        <div style={{ borderTop: '1px solid rgba(82,183,136,0.1)', padding: '16px 20px' }}>
          {/* Needs */}
          <div style={{
            background: 'rgba(14, 22, 16, 0.6)',
            borderRadius: 8,
            padding: '10px 14px',
            marginBottom: 16,
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 13,
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.5,
          }}>
            <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.8px', display: 'block', marginBottom: 4 }}>NEEDS</span>
            {match.needs}
          </div>

          {/* Score breakdown */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>Match Breakdown</div>
            {[
              { label: 'Material Compatibility', val: scoreBreakdown.materialCompatibility },
              { label: 'Logistics Feasibility', val: scoreBreakdown.logisticsFeasibility },
              { label: 'Timing Alignment', val: scoreBreakdown.timingAlignment },
              { label: 'Net Carbon Benefit', val: scoreBreakdown.netCarbonBenefit },
            ].map(({ label, val }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 7 }}>
                <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.45)', width: 170, flexShrink: 0 }}>{label}</span>
                <ScoreBar value={val} color={scoreColor(val)} />
              </div>
            ))}
          </div>

          {/* Knowledge graph path */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>
              Knowledge Graph Path
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap' }}>
              {match.knowledgeGraphPath.map((node, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={{
                    background: 'rgba(45,106,79,0.15)',
                    border: '1px solid rgba(82,183,136,0.2)',
                    borderRadius: 6,
                    padding: '3px 10px',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 11,
                    color: '#95d5b2',
                  }}>
                    {node}
                  </span>
                  {i < match.knowledgeGraphPath.length - 1 && (
                    <span style={{ color: 'rgba(82,183,136,0.4)', margin: '0 4px', fontSize: 12 }}>→</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Why it works */}
          <div style={{
            background: 'rgba(45,106,79,0.08)',
            border: '1px solid rgba(82,183,136,0.15)',
            borderRadius: 8,
            padding: '12px 14px',
            marginBottom: 16,
          }}>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(82,183,136,0.6)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>
              Why This Works
            </div>
            <p style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 13,
              lineHeight: 1.65,
              color: 'rgba(255,255,255,0.65)',
              margin: 0,
            }}>
              {match.whyItWorks}
            </p>
          </div>

          {/* Bottom row: impact + logistics */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {/* Impact */}
            <div style={{
              background: '#0e1610',
              border: '1px solid rgba(82,183,136,0.1)',
              borderRadius: 8,
              padding: '12px 14px',
            }}>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>
                Environmental Impact (monthly)
              </div>
              {[
                { icon: <Leaf size={12} color="#52b788" />, label: 'CO₂ Avoided', val: `${match.impact.co2AvoidedKg.toLocaleString()} kg`, color: '#52b788' },
                { icon: <Droplets size={12} color="#64b5f6" />, label: 'Water Saved', val: `${(match.impact.waterSavedL / 1e6).toFixed(1)}M L`, color: '#64b5f6' },
                { icon: <CheckCircle2 size={12} color="#e9c46a" />, label: 'Landfill Diverted', val: `${match.impact.landfillDivertedTons} t`, color: '#e9c46a' },
                { icon: <DollarSign size={12} color="#95d5b2" />, label: 'Economic Value', val: `$${match.impact.economicValueUSD.toLocaleString()}`, color: '#95d5b2' },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  {item.icon}
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.4)', flex: 1 }}>{item.label}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, fontWeight: 600, color: item.color }}>{item.val}</span>
                </div>
              ))}
            </div>

            {/* Logistics */}
            <div style={{
              background: '#0e1610',
              border: '1px solid rgba(82,183,136,0.1)',
              borderRadius: 8,
              padding: '12px 14px',
            }}>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>
                Logistics
              </div>
              {[
                { icon: <Truck size={12} color="rgba(255,255,255,0.4)" />, label: 'Distance', val: `${logistics.distanceMiles} mi` },
                { icon: <DollarSign size={12} color="rgba(255,255,255,0.4)" />, label: 'Est. Cost', val: `$${logistics.estimatedCostPerLoad}/load` },
                {
                  icon: <Clock size={12} color="rgba(255,255,255,0.4)" />,
                  label: 'Backhaul',
                  val: logistics.backhaulAvailable
                    ? `Yes (–${logistics.backhaulSavingsPercent}%)`
                    : 'Not available',
                  color: logistics.backhaulAvailable ? '#52b788' : 'rgba(255,255,255,0.35)',
                },
                {
                  icon: <AlertTriangle size={12} color={logistics.hazmatRequired ? '#e76f51' : 'rgba(255,255,255,0.4)'} />,
                  label: 'Hazmat',
                  val: logistics.hazmatRequired ? (logistics.hazmatClass?.split(' ')[0] + ' ' + logistics.hazmatClass?.split(' ')[1]) : 'Not required',
                  color: logistics.hazmatRequired ? '#e76f51' : 'rgba(255,255,255,0.35)',
                },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  {item.icon}
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.4)', flex: 1 }}>{item.label}</span>
                  <span style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 11,
                    fontWeight: 600,
                    color: (item as any).color || 'rgba(255,255,255,0.55)',
                  }}>
                    {item.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AnalyzingState({ steps: doneSteps }: { steps: number }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 24px',
      gap: 16,
    }}>
      <div style={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        border: '2px solid rgba(82,183,136,0.2)',
        borderTop: '2px solid #52b788',
        animation: 'spin 0.8s linear infinite',
        marginBottom: 8,
      }} />
      {ANALYSIS_STEPS.map((step, i) => (
        <div key={i} style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          opacity: i < doneSteps ? 1 : i === doneSteps ? 0.7 : 0.25,
          transition: 'opacity 0.3s ease',
        }}>
          {i < doneSteps
            ? <CheckCircle2 size={14} color="#52b788" />
            : <div style={{ width: 14, height: 14, borderRadius: '50%', border: '1.5px solid rgba(82,183,136,0.3)' }} />
          }
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 13,
            color: i < doneSteps ? '#95d5b2' : 'rgba(255,255,255,0.4)',
          }}>
            {step.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function MatchingDemo() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeStep, setAnalyzeStep] = useState(0);
  const [matches, setMatches] = useState<MatchResult[]>([]);

  const selectListing = (id: string) => {
    if (id === selectedId && !analyzing) return;
    setSelectedId(id);
    setMatches([]);
    setAnalyzing(true);
    setAnalyzeStep(0);

    ANALYSIS_STEPS.forEach((step, i) => {
      setTimeout(() => setAnalyzeStep(i + 1), step.ms);
    });
    setTimeout(() => {
      setAnalyzing(false);
      setMatches(getMatchesForListing(id));
    }, 2600);
  };

  return (
    <section id="demo" style={{ background: '#080f0b', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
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
              Live Matching Demo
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
            Select a waste stream to see AI matching
          </h2>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 16,
            color: 'rgba(255,255,255,0.45)',
            maxWidth: 520,
            margin: '0 auto',
          }}>
            Click any company below to run the full matching pipeline — knowledge graph traversal,
            logistics scoring, and impact calculation in real time.
          </p>
        </div>

        {/* Main panel */}
        <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 24 }}>
          {/* Left: waste profiles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 11,
              color: 'rgba(255,255,255,0.25)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: 4,
              paddingLeft: 2,
            }}>
              Waste Producers
            </div>
            {wasteListings.map((listing) => {
              const isSelected = selectedId === listing.id;
              return (
                <div
                  key={listing.id}
                  onClick={() => selectListing(listing.id)}
                  style={{
                    background: isSelected ? '#1b2e24' : '#111a16',
                    border: `1px solid ${isSelected ? 'rgba(82,183,136,0.4)' : 'rgba(82,183,136,0.1)'}`,
                    borderRadius: 10,
                    padding: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected ? '0 0 16px rgba(82,183,136,0.1)' : 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = '#1b2e24';
                      e.currentTarget.style.borderColor = 'rgba(82,183,136,0.25)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = '#111a16';
                      e.currentTarget.style.borderColor = 'rgba(82,183,136,0.1)';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <span style={{ fontSize: 20, lineHeight: 1, marginTop: 1 }}>{listing.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontFamily: 'Outfit, sans-serif',
                        fontSize: 15,
                        fontWeight: 600,
                        color: isSelected ? '#e8e4dc' : 'rgba(255,255,255,0.8)',
                        marginBottom: 3,
                      }}>
                        {listing.company}
                      </div>
                      <div style={{
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: 12,
                        color: 'rgba(255,255,255,0.35)',
                        marginBottom: 8,
                      }}>
                        {listing.location}
                      </div>
                      <p style={{
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: 12,
                        lineHeight: 1.55,
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: 10,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}>
                        {listing.description}
                      </p>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{
                          background: 'rgba(82,183,136,0.08)',
                          border: '1px solid rgba(82,183,136,0.15)',
                          borderRadius: 5,
                          padding: '2px 8px',
                          fontFamily: 'JetBrains Mono, monospace',
                          fontSize: 10,
                          color: '#95d5b2',
                        }}>
                          {listing.quantity}
                        </span>
                        <span style={{
                          background: listing.hazardous ? 'rgba(231,111,81,0.1)' : 'rgba(82,183,136,0.06)',
                          border: `1px solid ${listing.hazardous ? 'rgba(231,111,81,0.25)' : 'rgba(82,183,136,0.12)'}`,
                          borderRadius: 5,
                          padding: '2px 8px',
                          fontFamily: 'DM Sans, sans-serif',
                          fontSize: 10,
                          color: listing.hazardous ? '#e76f51' : 'rgba(255,255,255,0.35)',
                        }}>
                          {listing.hazardous ? '⚠ Hazardous' : 'Non-hazardous'}
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <div style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: '#52b788',
                        flexShrink: 0,
                        marginTop: 4,
                        boxShadow: '0 0 8px #52b788',
                      }} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: results */}
          <div style={{
            background: '#0e1610',
            border: '1px solid rgba(82,183,136,0.1)',
            borderRadius: 12,
            minHeight: 500,
          }}>
            {!selectedId && !analyzing && (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                minHeight: 500,
                gap: 12,
                padding: 32,
              }}>
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  background: 'rgba(82,183,136,0.08)',
                  border: '1px solid rgba(82,183,136,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 8,
                }}>
                  <ChevronRight size={24} color="rgba(82,183,136,0.4)" />
                </div>
                <p style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: 18,
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.35)',
                  textAlign: 'center',
                }}>
                  Select a waste profile to run AI matching
                </p>
                <p style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.2)',
                  textAlign: 'center',
                  maxWidth: 300,
                }}>
                  Click any company card on the left to see ranked matches with full impact analysis
                </p>
              </div>
            )}

            {analyzing && (
              <AnalyzingState steps={analyzeStep} />
            )}

            {!analyzing && matches.length > 0 && (
              <div style={{ padding: '20px' }}>
                {/* Results header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 16,
                  paddingBottom: 12,
                  borderBottom: '1px solid rgba(82,183,136,0.1)',
                }}>
                  <div>
                    <div style={{
                      fontFamily: 'Outfit, sans-serif',
                      fontSize: 16,
                      fontWeight: 600,
                      color: '#e8e4dc',
                    }}>
                      {matches.length} Matches Found
                    </div>
                    <div style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: 12,
                      color: 'rgba(255,255,255,0.3)',
                    }}>
                      Ranked by weighted score · All within viable logistics range
                    </div>
                  </div>
                  <div style={{
                    background: 'rgba(82,183,136,0.1)',
                    border: '1px solid rgba(82,183,136,0.2)',
                    borderRadius: 8,
                    padding: '6px 12px',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 11,
                    color: '#52b788',
                  }}>
                    {wasteListings.find(l => l.id === selectedId)?.ewcCode}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {matches.map((m, i) => (
                    <MatchCard key={m.id} match={m} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
