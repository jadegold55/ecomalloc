import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';

interface Stat {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

const stats: Stat[] = [
  { label: 'Tons Diverted',       value: 12847,   suffix: ' tons' },
  { label: 'CO₂ Avoided',         value: 8234,    suffix: ' tonnes' },
  { label: 'Economic Value',      value: 2.4,     prefix: '$', suffix: 'M', decimals: 1 },
  { label: 'Companies Connected', value: 347 },
];

function useCountUp(target: number, duration = 2000, active = false, decimals = 0) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((ease * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration, decimals]);
  return count;
}

function StatCard({ stat, active, index }: { stat: Stat; active: boolean; index: number }) {
  const val = useCountUp(stat.value, 2000 + index * 200, active, stat.decimals ?? 0);
  const display = stat.decimals ? val.toFixed(stat.decimals) : Math.floor(val).toLocaleString();

  return (
    <div style={{
      background: 'rgba(17, 26, 22, 0.7)',
      border: '1px solid rgba(82, 183, 136, 0.15)',
      borderRadius: 12,
      padding: '20px 24px',
      textAlign: 'center',
      backdropFilter: 'blur(8px)',
      minWidth: 160,
    }}>
      <div style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 28,
        fontWeight: 600,
        color: '#52b788',
        letterSpacing: '-1px',
        lineHeight: 1.1,
      }}>
        {stat.prefix}{display}{stat.suffix}
      </div>
      <div style={{
        fontFamily: 'DM Sans, sans-serif',
        fontSize: 12,
        color: 'rgba(255,255,255,0.45)',
        marginTop: 4,
        textTransform: 'uppercase',
        letterSpacing: '0.8px',
      }}>
        {stat.label}
      </div>
    </div>
  );
}

// Simple canvas-based particle network
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const N = 40;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < N; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      }
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            const alpha = (1 - dist / 160) * 0.18;
            ctx.strokeStyle = `rgba(82, 183, 136, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(nodes[i].x, nodes[i].y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(82, 183, 136, 0.35)';
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}

export default function Hero() {
  const [active, setActive] = useState(true); // always active in paginated view
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActive(true);
  }, []);

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: '#080f0b',
    }}>
      <ParticleCanvas />

      {/* Radial gradient glow */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 800,
        height: 600,
        background: 'radial-gradient(ellipse, rgba(45, 106, 79, 0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div ref={ref} style={{
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
        maxWidth: 860,
        margin: '0 auto',
        padding: '80px 32px 48px',
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          background: 'rgba(45, 106, 79, 0.12)',
          border: '1px solid rgba(82, 183, 136, 0.25)',
          borderRadius: 100,
          padding: '6px 16px',
          marginBottom: 32,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#52b788', boxShadow: '0 0 6px #52b788' }} />
          <span style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 13,
            color: '#95d5b2',
            letterSpacing: '0.3px',
          }}>
            AI-Powered Industrial Waste Exchange
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: 'Outfit, sans-serif',
          fontSize: 72,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: '-2px',
          color: '#e8e4dc',
          margin: '0 0 24px',
        }}>
          Your Waste Is{' '}
          <span style={{
            background: 'linear-gradient(135deg, #52b788 0%, #95d5b2 60%, #2d6a4f 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Someone's Resource
          </span>
        </h1>

        {/* Subheadline */}
        <p style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: 18,
          lineHeight: 1.7,
          color: 'rgba(255,255,255,0.55)',
          maxWidth: 640,
          margin: '0 auto 48px',
        }}>
          EcoMalloc uses AI to match industrial waste producers with companies that need those
          materials — turning disposal costs into revenue and environmental liabilities into
          positive impact.
        </p>

        {/* Stat counters */}
        <div style={{
          display: 'flex',
          gap: 16,
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: 48,
        }}>
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} active={active} index={i} />
          ))}
        </div>

        {/* CTA hint */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          color: 'rgba(255,255,255,0.3)',
          fontFamily: 'DM Sans, sans-serif',
          fontSize: 13,
        }}>
          <ArrowDown size={14} />
          Use the sidebar to explore each section
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 100,
        background: 'linear-gradient(to bottom, transparent, #080f0b)',
        pointerEvents: 'none',
      }} />
    </section>
  );
}
