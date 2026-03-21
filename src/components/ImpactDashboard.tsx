import { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import { Leaf, Droplets, TrendingUp, Building2 } from 'lucide-react';
import { categoryBreakdown, cumulativeMonthly } from '../data/platformStats';
import { matchResults } from '../data/matchResults';

const kpis = [
  {
    icon: <Leaf size={20} color="#52b788" />,
    label: 'Total Waste Diverted',
    value: '12,847',
    unit: 'tons',
    delta: '+1,873 this month',
    color: '#52b788',
  },
  {
    icon: <TrendingUp size={20} color="#95d5b2" />,
    label: 'CO₂ Emissions Avoided',
    value: '8,234',
    unit: 'tonnes',
    delta: '+1,188 this month',
    color: '#95d5b2',
  },
  {
    icon: <Droplets size={20} color="#64b5f6" />,
    label: 'Water Conserved',
    value: '2.1B',
    unit: 'liters',
    delta: '+288M this month',
    color: '#64b5f6',
  },
  {
    icon: <Building2 size={20} color="#e9c46a" />,
    label: 'Economic Value Created',
    value: '$2.4M',
    unit: 'total',
    delta: '+$267K this month',
    color: '#e9c46a',
  },
];

// Custom tooltip for area chart
function AreaTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#111a16',
      border: '1px solid rgba(82,183,136,0.2)',
      borderRadius: 8,
      padding: '10px 14px',
    }}>
      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: p.color }}>
            {p.value.toLocaleString()} {p.dataKey === 'wasteDivertedTons' ? 'tons' : 'tonnes'}
          </span>
        </div>
      ))}
    </div>
  );
}

function PieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#111a16',
      border: '1px solid rgba(82,183,136,0.2)',
      borderRadius: 8,
      padding: '8px 12px',
    }}>
      <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#e8e4dc' }}>
        {payload[0].name}: <span style={{ fontFamily: 'JetBrains Mono, monospace', color: payload[0].payload.color }}>{payload[0].value}%</span>
      </span>
    </div>
  );
}

// Impact calculator for a specific match
function ImpactCalculator({ matchId }: { matchId: string }) {
  const match = matchResults.find((m) => m.id === matchId);
  if (!match) return null;

  const { impactBreakdown: b } = match;
  const total = b.disposalAvoidedKg + b.virginAvoidedKg - b.transportAddedKg;

  const trees = Math.round(total / 22 / 10); // ~22 kg CO2/tree/year * 10 years
  const miles = Math.round(total / 0.404 * 1000) / 1000; // EPA: 404g CO2/mile
  const kwh = Math.round(total / 0.997); // EPA: ~1 kg CO2 per kWh coal

  return (
    <div style={{
      background: '#0e1610',
      border: '1px solid rgba(82,183,136,0.12)',
      borderRadius: 10,
      padding: '16px 20px',
    }}>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 12.5,
        lineHeight: 1.9,
        color: 'rgba(255,255,255,0.55)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>Disposal emissions avoided:</span>
          <span style={{ color: '#52b788' }}>+{b.disposalAvoidedKg.toLocaleString()} kg CO₂</span>
        </div>
        <div style={{ paddingLeft: 12, fontSize: 10.5, color: 'rgba(255,255,255,0.25)', marginBottom: 4 }}>
          {(match.impact.landfillDivertedTons * 1000).toLocaleString()} kg × {(b.disposalAvoidedKg / (match.impact.landfillDivertedTons * 1000)).toFixed(2)} kg CO₂/kg landfill
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>Virgin production avoided:</span>
          <span style={{ color: '#52b788' }}>+{b.virginAvoidedKg.toLocaleString()} kg CO₂</span>
        </div>
        <div style={{ paddingLeft: 12, fontSize: 10.5, color: 'rgba(255,255,255,0.25)', marginBottom: 4 }}>
          {(match.impact.landfillDivertedTons * 1000).toLocaleString()} kg × {(b.virginAvoidedKg / (match.impact.landfillDivertedTons * 1000)).toFixed(2)} kg CO₂/kg virgin material
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>Transport emissions added:</span>
          <span style={{ color: '#e76f51' }}>−{b.transportAddedKg.toLocaleString()} kg CO₂</span>
        </div>
        <div style={{ paddingLeft: 12, fontSize: 10.5, color: 'rgba(255,255,255,0.25)', marginBottom: 4 }}>
          {match.logistics.distanceMiles} mi × {match.logistics.tripsPerMonth} trips × EPA 161.8 g CO₂/ton·mi
        </div>
        <div style={{
          borderTop: '1px solid rgba(82,183,136,0.15)',
          marginTop: 6,
          paddingTop: 8,
          display: 'flex',
          justifyContent: 'space-between',
        }}>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>NET BENEFIT:</span>
          <span style={{ color: '#95d5b2', fontWeight: 700, fontSize: 14 }}>
            {total.toLocaleString()} kg CO₂/month
          </span>
        </div>
      </div>

      <div style={{
        marginTop: 14,
        paddingTop: 12,
        borderTop: '1px solid rgba(82,183,136,0.1)',
      }}>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>
          Equivalent to
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {[
            { emoji: '🌲', label: 'trees grown for 10 years', val: trees },
            { emoji: '🚗', label: 'miles not driven', val: `${(miles / 1000).toFixed(1)}K` },
            { emoji: '⚡', label: 'kWh coal electricity avoided', val: `${(kwh / 1000).toFixed(1)}K` },
          ].map((item) => (
            <div key={item.label} style={{
              flex: 1,
              background: 'rgba(45,106,79,0.08)',
              border: '1px solid rgba(82,183,136,0.1)',
              borderRadius: 8,
              padding: '10px 12px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{item.emoji}</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700, color: '#52b788' }}>{item.val}</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: 'rgba(255,255,255,0.3)', lineHeight: 1.3, marginTop: 2 }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ImpactDashboard() {
  const [selectedMatchId, setSelectedMatchId] = useState('lm-match-1');

  return (
    <section id="impact" style={{ background: '#080f0b', padding: '100px 0' }}>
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
              Platform Impact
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
            Every number is traceable to published data
          </h2>
          <p style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 16,
            color: 'rgba(255,255,255,0.45)',
            maxWidth: 540,
            margin: '0 auto',
          }}>
            Impact scores are calculated deterministically using EPA WARM emissions factors,
            USFS life cycle assessments, and Ecoinvent 3.9 — not estimates.
          </p>
        </div>

        {/* KPI row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              style={{
                background: '#111a16',
                border: '1px solid rgba(82,183,136,0.12)',
                borderRadius: 12,
                padding: '20px 24px',
                transition: 'box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 20px rgba(82,183,136,0.08)')}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
            >
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: 'rgba(82,183,136,0.08)',
                border: '1px solid rgba(82,183,136,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}>
                {kpi.icon}
              </div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 4 }}>{kpi.label}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 28, fontWeight: 700, color: kpi.color, letterSpacing: '-1px' }}>{kpi.value}</span>
                <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>{kpi.unit}</span>
              </div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(82,183,136,0.6)', marginTop: 6 }}>{kpi.delta}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
          {/* Area chart */}
          <div style={{
            background: '#111a16',
            border: '1px solid rgba(82,183,136,0.12)',
            borderRadius: 12,
            padding: '24px',
          }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 16, fontWeight: 600, color: '#e8e4dc', marginBottom: 4 }}>
                Cumulative Platform Impact
              </div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
                12-month running total · Waste diverted (tons) and CO₂ avoided (tonnes)
              </div>
            </div>
            <div style={{ display: 'flex', gap: 20, marginBottom: 16 }}>
              {[
                { color: '#52b788', label: 'Waste Diverted (tons)' },
                { color: '#95d5b2', label: 'CO₂ Avoided (tonnes)' },
              ].map((l) => (
                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: l.color }} />
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{l.label}</span>
                </div>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={cumulativeMonthly} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
                <defs>
                  <linearGradient id="gWaste" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#52b788" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#52b788" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gCO2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#95d5b2" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#95d5b2" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(82,183,136,0.07)" />
                <XAxis dataKey="month" tick={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fill: 'rgba(255,255,255,0.3)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fill: 'rgba(255,255,255,0.3)' }} axisLine={false} tickLine={false} width={50} />
                <Tooltip content={<AreaTooltip />} />
                <Area type="monotone" dataKey="wasteDivertedTons" stroke="#52b788" strokeWidth={2} fill="url(#gWaste)" dot={false} />
                <Area type="monotone" dataKey="co2AvoidedTonnes" stroke="#95d5b2" strokeWidth={2} fill="url(#gCO2)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Donut chart */}
          <div style={{
            background: '#111a16',
            border: '1px solid rgba(82,183,136,0.12)',
            borderRadius: 12,
            padding: '24px',
          }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 16, fontWeight: 600, color: '#e8e4dc', marginBottom: 4 }}>
                By Material Category
              </div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
                Share of waste diverted
              </div>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
              {categoryBreakdown.map((cat) => (
                <div key={cat.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.45)', flex: 1 }}>{cat.name}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: cat.color }}>{cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Impact calculator */}
        <div style={{
          background: '#111a16',
          border: '1px solid rgba(82,183,136,0.12)',
          borderRadius: 12,
          padding: '24px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 16, fontWeight: 600, color: '#e8e4dc', marginBottom: 4 }}>
                Per-Match Impact Calculator
              </div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
                Full environmental accounting — every number traces to published emissions factors
              </div>
            </div>
            <select
              value={selectedMatchId}
              onChange={(e) => setSelectedMatchId(e.target.value)}
              style={{
                background: '#0e1610',
                border: '1px solid rgba(82,183,136,0.2)',
                borderRadius: 8,
                padding: '8px 12px',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 13,
                color: '#e8e4dc',
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {matchResults.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.company} — {m.location}
                </option>
              ))}
            </select>
          </div>

          <ImpactCalculator matchId={selectedMatchId} />

          <div style={{
            marginTop: 16,
            paddingTop: 14,
            borderTop: '1px solid rgba(82,183,136,0.08)',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 11,
            color: 'rgba(255,255,255,0.2)',
            lineHeight: 1.6,
          }}>
            All emissions factors sourced from EPA WARM Model, USFS Life Cycle Assessments, and Ecoinvent 3.9.
            Transport emissions use EPA average heavy-duty truck factor (161.8 g CO₂/ton-mile). Calculations
            are deterministic and reproducible.
          </div>
        </div>
      </div>
    </section>
  );
}
