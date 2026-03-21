import { Leaf, Github, ExternalLink } from 'lucide-react';

const teamMembers = [
  'Alex Chen',
  'Jordan Rivera',
  'Sam Patel',
  'Morgan Liu',
];

export default function Footer() {
  return (
    <footer style={{
      background: '#080f0b',
      borderTop: '1px solid rgba(82,183,136,0.12)',
      padding: '64px 0 40px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 9,
                background: 'rgba(82, 183, 136, 0.12)',
                border: '1px solid rgba(82, 183, 136, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Leaf size={18} color="#52b788" />
              </div>
              <span style={{
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 700,
                fontSize: 20,
                color: '#e8e4dc',
              }}>
                Eco<span style={{ color: '#52b788' }}>Malloc</span>
              </span>
            </div>
            <p style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 13,
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.35)',
              maxWidth: 260,
              marginBottom: 20,
            }}>
              AI-driven industrial waste exchange for a circular economy. Turning
              disposal costs into resource value.
            </p>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(45,106,79,0.1)',
              border: '1px solid rgba(82,183,136,0.2)',
              borderRadius: 8,
              padding: '8px 14px',
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#52b788', boxShadow: '0 0 6px #52b788' }} />
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                Net Positive Hackathon Demo
              </span>
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <div style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 11,
              color: 'rgba(255,255,255,0.25)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: 16,
            }}>
              Powered By
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'SBERT (all-mpnet-base-v2)', desc: 'Material NLP classification' },
                { label: 'W2RKG Knowledge Graph', desc: '33,679 waste-to-resource relationships' },
                { label: 'EPA WARM Model', desc: 'Deterministic emissions factors' },
                { label: 'Ecoinvent 3.9', desc: 'Life cycle assessment database' },
              ].map((item) => (
                <div key={item.label} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                }}>
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(82,183,136,0.4)', marginTop: 6, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#95d5b2', marginBottom: 1 }}>{item.label}</div>
                    <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team + links */}
          <div>
            <div style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 11,
              color: 'rgba(255,255,255,0.25)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: 16,
            }}>
              Team
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
              {teamMembers.map((member) => (
                <div key={member} style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 14,
                  color: 'rgba(255,255,255,0.55)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}>
                  <div style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: 'rgba(82,183,136,0.1)',
                    border: '1px solid rgba(82,183,136,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#52b788',
                    flexShrink: 0,
                  }}>
                    {member.split(' ').map(n => n[0]).join('')}
                  </div>
                  {member}
                </div>
              ))}
            </div>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                padding: '8px 14px',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 13,
                color: 'rgba(255,255,255,0.5)',
                textDecoration: 'none',
                transition: 'background 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.color = '#e8e4dc';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
              }}
            >
              <Github size={14} />
              View on GitHub
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(82,183,136,0.08)',
          paddingTop: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 12,
            color: 'rgba(255,255,255,0.2)',
          }}>
            © 2025 EcoMalloc · Built for Net Positive Hackathon — Carbon Negative + Biosphere Positive
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}>
            {['Privacy', 'Methodology', 'Contact'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.2)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.2)')}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
