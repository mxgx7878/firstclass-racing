"use client";

import { useEffect, useState } from "react";

/**
 * Signature shattered-glass overlay.
 * Fine fracture lines + a few angular fragments that fly outward on load,
 * then settle into a subtle, permanent glass detail. Respects
 * prefers-reduced-motion and never intercepts pointer events.
 */

interface Crack {
  d: string;
  delay: number;
  width: number;
}

interface Shard {
  points: string;
  dx: string;
  dy: string;
  rot: string;
  delay: number;
  opacity: number;
}

const CRACKS: Crack[] = [
  // Impact point A (upper-left area)
  { d: "M380 240 L300 180 L210 190 L120 150", delay: 0.05, width: 1.4 },
  { d: "M380 240 L340 300 L260 330 L170 320", delay: 0.12, width: 1.2 },
  { d: "M380 240 L430 170 L520 140 L640 150", delay: 0.18, width: 1.6 },
  { d: "M380 240 L470 260 L560 300 L680 290", delay: 0.08, width: 1.1 },
  { d: "M380 240 L360 330 L330 420 L300 520", delay: 0.22, width: 1.3 },
  { d: "M380 240 L300 260 L180 280 L60 270", delay: 0.15, width: 1 },
  // Impact point B (lower-right area)
  { d: "M820 360 L900 300 L1010 290 L1130 320", delay: 0.1, width: 1.4 },
  { d: "M820 360 L880 430 L990 460 L1100 450", delay: 0.16, width: 1.2 },
  { d: "M820 360 L760 440 L700 520 L640 590", delay: 0.2, width: 1.1 },
  { d: "M820 360 L740 330 L620 350 L520 330", delay: 0.06, width: 1.5 },
  { d: "M820 360 L860 260 L940 190 L1060 170", delay: 0.14, width: 1.2 },
  { d: "M820 360 L700 380 L560 400 L430 390", delay: 0.24, width: 1 },
  // Long fracture lines crossing the composition
  { d: "M120 150 L300 260 L520 300 L700 360 L900 300 L1130 320", delay: 0.3, width: 0.9 },
  { d: "M60 270 L260 330 L470 260 L700 380 L880 430 L1100 450", delay: 0.34, width: 0.9 },
];

const SHARDS: Shard[] = [
  { points: "380,240 330,200 360,160", dx: "-90px", dy: "-70px", rot: "-24deg", delay: 0.25, opacity: 0.16 },
  { points: "380,240 430,190 470,230", dx: "80px", dy: "-60px", rot: "18deg", delay: 0.3, opacity: 0.14 },
  { points: "380,240 320,270 350,310", dx: "-70px", dy: "60px", rot: "30deg", delay: 0.35, opacity: 0.15 },
  { points: "380,240 440,270 420,320", dx: "70px", dy: "70px", rot: "-16deg", delay: 0.28, opacity: 0.13 },
  { points: "820,360 770,320 800,280", dx: "-60px", dy: "-80px", rot: "22deg", delay: 0.32, opacity: 0.15 },
  { points: "820,360 880,320 900,370", dx: "90px", dy: "-50px", rot: "-20deg", delay: 0.27, opacity: 0.14 },
  { points: "820,360 770,400 800,440", dx: "-80px", dy: "60px", rot: "14deg", delay: 0.38, opacity: 0.13 },
  { points: "820,360 880,400 860,450", dx: "60px", dy: "80px", rot: "-28deg", delay: 0.33, opacity: 0.15 },
  { points: "600,120 560,90 610,70", dx: "30px", dy: "-60px", rot: "12deg", delay: 0.45, opacity: 0.1 },
  { points: "150,480 110,450 160,430", dx: "-50px", dy: "50px", rot: "-12deg", delay: 0.48, opacity: 0.1 },
];

export default function ShatterGlass({ className = "" }: { className?: string }) {
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const t = setTimeout(() => setActive(true), 350);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {/* Large glass panes */}
        <polygon
          points="0,0 480,0 380,240 0,300"
          fill="rgba(255,255,255,0.045)"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
        />
        <polygon
          points="1200,600 700,600 820,360 1200,300"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <polygon
          points="480,0 1200,0 1200,300 820,360 380,240"
          fill="rgba(255,255,255,0.025)"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />

        {/* Fracture lines */}
        {CRACKS.map((c, i) => (
          <path
            key={i}
            d={c.d}
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth={c.width}
            strokeLinejoin="round"
            strokeLinecap="round"
            pathLength={600}
            style={
              reduced
                ? { opacity: 0.22 }
                : {
                    strokeDasharray: 600,
                    strokeDashoffset: active ? 0 : 600,
                    opacity: active ? undefined : 0,
                    animation: active
                      ? `crack-draw 1.6s ease-out ${c.delay}s both`
                      : undefined,
                  }
            }
          />
        ))}

        {/* Flying fragments */}
        {SHARDS.map((s, i) => (
          <polygon
            key={i}
            points={s.points}
            fill={`rgba(255,255,255,${s.opacity})`}
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1"
            style={
              reduced
                ? { opacity: 0.1 }
                : ({
                    "--dx": s.dx,
                    "--dy": s.dy,
                    "--rot": s.rot,
                    opacity: active ? undefined : 0,
                    animation: active
                      ? `shard-fly 1.5s cubic-bezier(0.16,1,0.3,1) ${s.delay}s both`
                      : undefined,
                  } as React.CSSProperties)
            }
          />
        ))}
      </svg>

      {/* Light sheen sweep */}
      {!reduced && active && (
        <div
          className="animate-sheen-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          style={{ animationDelay: "0.5s" }}
        />
      )}
    </div>
  );
}
