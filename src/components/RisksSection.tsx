import { useState } from 'react';
import { ChevronDown, Database, Shield, Truck, FileCheck, Users } from 'lucide-react';

const risks = [
  {
    icon: <Database size={18} color="#52b788" />,
    title: 'Cold Start Problem',
    summary: 'Building supply and demand simultaneously in a new marketplace',
    solution: (
      <div>
        <p style={{ marginBottom: 12 }}>
          Partner with EPA waste generator databases (Toxics Release Inventory, RCRA
          generator data) to pre-seed supply listings with ~800,000 registered waste producers.
          Offer <strong style={{ color: '#52b788' }}>free first 100 exchanges</strong> with full
          impact reporting to demonstrate value before monetization.
        </p>
        <p>
          Start hyperlocal in metro Atlanta — 47 Fortune 500 facilities within 50 miles — then
          expand to Southeast US, then nationally. Regional density creates a flywheel: more supply
          attracts more demand, improving match quality, attracting more supply.
        </p>
      </div>
    ),
  },
  {
    icon: <Shield size={18} color="#52b788" />,
    title: 'Material Safety & Compliance',
    summary: 'Hazardous waste handling, RCRA compliance, liability exposure',
    solution: (
      <div>
        <p style={{ marginBottom: 12 }}>
          AI automatically flags hazardous materials via EWC code classification before any match
          is surfaced. RCRA compliance checking is integrated — waste streams flagged with EWC
          hazardous codes (*) require verified permits from both parties before a match is presented.
        </p>
        <ul style={{ paddingLeft: 16, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>
          <li>Required certifications displayed prominently on match cards</li>
          <li>Hazmat transport requirements automatically calculated (DOT/PHMSA)</li>
          <li>RCRA manifest tracking integrated for hazardous transfers</li>
          <li>Platform is not a waste broker — connects parties, not a handler</li>
        </ul>
      </div>
    ),
  },
  {
    icon: <Truck size={18} color="#52b788" />,
    title: 'Logistics Economics',
    summary: 'Transport cost may negate environmental and economic benefit',
    solution: (
      <div>
        <p style={{ marginBottom: 12 }}>
          Logistics feasibility scoring filters out matches where transport cost exceeds
          economic value. Three structural mechanisms reduce per-unit cost:
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 12 }}>
          {[
            { title: 'Backhaul Matching', desc: 'Match waste pickups with trucks returning empty from nearby deliveries. Saves 15–40% per load.' },
            { title: 'Regional Hubs', desc: 'Aggregate small streams into full truckloads. 3 companies at 3 tons each = 1 viable shipment.' },
            { title: 'Distance-Weighted Scoring', desc: 'Only surface matches where net economic benefit exceeds transport cost by ≥20%.' },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                background: 'rgba(45,106,79,0.08)',
                border: '1px solid rgba(82,183,136,0.1)',
                borderRadius: 8,
                padding: '10px 12px',
              }}
            >
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 13, fontWeight: 600, color: '#52b788', marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    icon: <FileCheck size={18} color="#52b788" />,
    title: 'Data Quality',
    summary: 'Inconsistent or incorrect waste descriptions lead to bad matches',
    solution: (
      <div>
        <p style={{ marginBottom: 12 }}>
          The NLP classification layer normalizes inconsistent natural language descriptions into
          standardized EWC codes with confidence scores. Classifications below 85% confidence are
          flagged for human review before matching begins.
        </p>
        <ul style={{ paddingLeft: 16, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>
          <li>Photo upload for visual verification of material condition</li>
          <li>Sample shipment protocol before committing to full exchange</li>
          <li>Receiving party confirms material matches spec — feeds back into model</li>
          <li>Material property conflicts (e.g., "non-hazardous" label on hazardous EWC code) auto-flagged</li>
        </ul>
      </div>
    ),
  },
  {
    icon: <Users size={18} color="#52b788" />,
    title: 'Trust Between Companies',
    summary: 'Companies won\'t exchange materials without verification and accountability',
    solution: (
      <div>
        <p style={{ marginBottom: 12 }}>
          Trust is built through a layered verification and accountability system — not assumed.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { icon: '⭐', title: 'Ratings System', desc: 'Mutual ratings after each exchange. Companies with <4.0 stars are flagged.' },
            { icon: '🔬', title: 'Sample Verification', desc: 'Optional 5kg sample shipment before committing to full exchange volumes.' },
            { icon: '💰', title: 'Escrow Confirmation', desc: 'Both parties confirm material and logistics before transfer proceeds.' },
            { icon: '📋', title: 'Compliance Records', desc: 'Full audit trail of all exchanges for regulatory reporting and ESG disclosure.' },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                background: '#0e1610',
                border: '1px solid rgba(82,183,136,0.08)',
                borderRadius: 8,
                padding: '10px 12px',
              }}
            >
              <div style={{ marginBottom: 3 }}>
                <span style={{ marginRight: 6 }}>{item.icon}</span>
                <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{item.title}</span>
              </div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

function RiskCard({ risk }: { risk: typeof risks[0] }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{
      background: '#111a16',
      border: `1px solid rgba(82,183,136,${open ? 0.25 : 0.1})`,
      borderRadius: 10,
      overflow: 'hidden',
      transition: 'border-color 0.2s ease',
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: '18px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          textAlign: 'left',
          outline: 'none',
        }}
      >
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: 'rgba(82,183,136,0.08)',
          border: '1px solid rgba(82,183,136,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          {risk.icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: 16,
            fontWeight: 600,
            color: '#e8e4dc',
            marginBottom: 2,
          }}>
            {risk.title}
          </div>
          <div style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 13,
            color: 'rgba(255,255,255,0.4)',
          }}>
            {risk.summary}
          </div>
        </div>
        <div style={{
          width: 28,
          height: 28,
          borderRadius: 6,
          background: 'rgba(82,183,136,0.06)',
          border: '1px solid rgba(82,183,136,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          transition: 'transform 0.2s ease',
          transform: open ? 'rotate(180deg)' : 'rotate(0)',
        }}>
          <ChevronDown size={14} color="rgba(82,183,136,0.6)" />
        </div>
      </button>

      {open && (
        <div style={{
          borderTop: '1px solid rgba(82,183,136,0.1)',
          padding: '16px 20px 20px',
          fontFamily: 'DM Sans, sans-serif',
          fontSize: 13.5,
          lineHeight: 1.65,
          color: 'rgba(255,255,255,0.55)',
        }}>
          <div style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 11,
            color: '#52b788',
            textTransform: 'uppercase',
            letterSpacing: '0.8px',
            marginBottom: 10,
          }}>
            How We Address This
          </div>
          {risk.solution}
        </div>
      )}
    </div>
  );
}

export default function RisksSection() {
  return (
    <section id="risks" style={{ background: '#0e1610', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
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
                Risk Mitigation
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
              We've thought through the hard parts
            </h2>
            <p style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 16,
              color: 'rgba(255,255,255,0.45)',
              maxWidth: 500,
              margin: '0 auto',
            }}>
              Marketplaces for industrial waste face real challenges. Here's how EcoMalloc
              addresses each one.
            </p>
          </div>

          {/* Accordion */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {risks.map((risk) => (
              <RiskCard key={risk.title} risk={risk} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
