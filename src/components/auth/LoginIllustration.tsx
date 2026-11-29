"use client";

import React from "react";

export function LoginIllustration({
  className = "w-full max-w-[350px]",
  theme = "dark"
}: {
  className?: string;
  theme?: "light" | "dark";
}) {
  const isLight = theme === "light";

  return (
    <div
      className={`relative flex items-center justify-center py-6 sm:py-8 select-none ${className} animate-in scale-in-95 duration-700 ease-out`}
      style={{ perspective: "1200px" }}
    >
      {/* Self-contained GPU-composited 3D Keyframes (Zero JS overhead) */}
      <style>{`
        @keyframes ppCardFloat3D {
          0%, 100% {
            transform: rotateX(15deg) rotateY(-18deg) rotateZ(2deg) translate3d(0, 0px, 0);
          }
          50% {
            transform: rotateX(7deg) rotateY(-6deg) rotateZ(-1.5deg) translate3d(0, -10px, 12px);
          }
        }
        @keyframes ppFloatTopRight {
          0%, 100% {
            transform: translateZ(46px) translateY(0px);
          }
          50% {
            transform: translateZ(56px) translateY(-7px);
          }
        }
        @keyframes ppFloatBottomLeft {
          0%, 100% {
            transform: translateZ(38px) translateY(0px);
          }
          50% {
            transform: translateZ(48px) translateY(6px);
          }
        }
        @keyframes ppFloatCoin {
          0%, 100% {
            transform: translateZ(58px) translateY(0px) rotateY(0deg);
          }
          50% {
            transform: translateZ(68px) translateY(-8px) rotateY(18deg);
          }
        }
        @keyframes ppHoloSweep {
          0% {
            transform: translateX(-160%) skewX(-25deg);
          }
          45%, 100% {
            transform: translateX(260%) skewX(-25deg);
          }
        }
        @keyframes ppPulseWave {
          0% {
            stroke-dashoffset: 240;
          }
          50% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -240;
          }
        }
        @keyframes ppOrbitSpin {
          0% {
            transform: translateZ(-35px) rotateX(68deg) rotateZ(0deg);
          }
          100% {
            transform: translateZ(-35px) rotateX(68deg) rotateZ(360deg);
          }
        }
        @keyframes ppShadowBreath {
          0%, 100% {
            transform: translateZ(-32px) translateY(16px) scale(1);
            opacity: 0.45;
          }
          50% {
            transform: translateZ(-32px) translateY(24px) scale(0.92);
            opacity: 0.28;
          }
        }
        .pp-scene-3d {
          transform-style: preserve-3d;
          animation: ppCardFloat3D 6s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
          will-change: transform;
        }
        .pp-badge-tr {
          animation: ppFloatTopRight 4.5s ease-in-out infinite;
          will-change: transform;
        }
        .pp-badge-bl {
          animation: ppFloatBottomLeft 5.2s ease-in-out infinite;
          will-change: transform;
        }
        .pp-coin-tl {
          animation: ppFloatCoin 4s ease-in-out infinite;
          will-change: transform;
        }
        .pp-holo-beam {
          animation: ppHoloSweep 5s ease-in-out infinite;
          will-change: transform;
        }
        .pp-wave-line {
          stroke-dasharray: 240;
          animation: ppPulseWave 4s linear infinite;
        }
        .pp-orbit-ring {
          animation: ppOrbitSpin 18s linear infinite;
          will-change: transform;
        }
        .pp-shadow-plate {
          animation: ppShadowBreath 6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pp-scene-3d,
          .pp-badge-tr,
          .pp-badge-bl,
          .pp-coin-tl,
          .pp-holo-beam,
          .pp-wave-line,
          .pp-orbit-ring,
          .pp-shadow-plate {
            animation: none !important;
          }
        }
      `}</style>

      {/* Ambient Backlight Aura - Light: Teal glow / Dark: Crimson glow */}
      <div
        className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full blur-2xl pointer-events-none"
        style={{
          backgroundColor: isLight
            ? "rgba(34, 181, 186, 0.25)"
            : "rgba(197, 3, 55, 0.15)"
        }}
      />

      {/* 3D Animated Scene Container */}
      <div className="pp-scene-3d relative w-full max-w-[285px] sm:max-w-[305px] h-[205px] sm:h-[225px]">
        {/* 0. 3D Orbiting Gyro Ring Behind Card */}
        <div
          className="pp-orbit-ring absolute -inset-6 rounded-full border border-dashed pointer-events-none"
          style={{
            borderColor: isLight
              ? "rgba(141, 229, 218, 0.5)"
              : "rgba(197, 3, 55, 0.4)"
          }}
        />

        {/* 1. Dynamic Breathing 3D Shadow Plate */}
        <div
          className="pp-shadow-plate absolute inset-3 rounded-3xl blur-md pointer-events-none"
          style={{
            backgroundColor: isLight
              ? "rgba(34, 181, 186, 0.2)"
              : "rgba(197, 3, 55, 0.2)"
          }}
        />

        {/* 2. Main 3D Metallic Paisa Pulse Vault Card */}
        <div
          className="absolute inset-0 rounded-3xl p-5 flex flex-col justify-between text-white overflow-hidden"
          style={{
            background: isLight
              ? "linear-gradient(160deg, #06242B 0%, #126471 100%)"
              : "linear-gradient(135deg, #02060E 0%, #0D0E16 48%, #1A080C 100%)",
            boxShadow: isLight
              ? "inset 0 1px 1px rgba(255,255,255,0.15), inset 0 -2px 6px rgba(0,0,0,0.4), 0 18px 32px -8px rgba(34,181,186,0.35), -5px 6px 0 rgba(6,36,43,0.9)"
              : "inset 0 1px 1px rgba(255,255,255,0.08), inset 0 -2px 6px rgba(0,0,0,0.6), 0 18px 32px -8px rgba(197,3,55,0.35), -5px 6px 0 rgba(100,1,10,0.9)",
            borderColor: isLight
              ? "rgba(141, 229, 218, 0.35)"
              : "rgba(197, 3, 55, 0.35)",
            borderWidth: "1px",
            borderStyle: "solid",
            transform: "translateZ(0px)",
          }}
        >
          {/* Animated Holographic Foil Light Sweep */}
          <div className="pp-holo-beam absolute inset-y-0 -left-10 w-20 pointer-events-none" style={{
            background: isLight
              ? "linear-gradient(90deg, transparent, rgba(141,229,218,0.3), transparent)"
              : "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)"
          }} />

          {/* Top Row: 3D Gold EMV Chip + Brand Title */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-6 rounded-md bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_4px_rgba(0,0,0,0.35)] border border-amber-300/70 flex flex-col justify-between">
                <div className="w-full h-[1px] bg-amber-900/40" />
                <div className="w-full h-[1px] bg-amber-900/40" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold" style={{
                color: isLight ? "#E4FCF5" : "#FFD1D9"
              }}>
                Paisa Pulse · 3D
              </span>
            </div>

            {/* Contactless / Live Signal Waves */}
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              style={{ color: isLight ? "#E4FCF5" : "#FFD1D9" }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0"
              />
            </svg>
          </div>

          {/* Center Row: Net Balance + Animated Live ECG Pulse Line */}
          <div className="relative z-10 flex items-end justify-between gap-2 my-1">
            <div>
              <span className="text-[10px] uppercase tracking-wider block font-medium" style={{
                color: isLight ? "#E4FCF5" : "#FFD1D9"
              }}>
                Net Available Balance
              </span>
              <div className="text-2xl sm:text-[26px] font-extrabold tracking-tight font-mono mt-0.5 drop-shadow-sm">
                ₹1,42,850<span className="text-xs" style={{ color: isLight ? "#E4FCF5" : "#FFD1D9" }}> .00</span>
              </div>
            </div>

            {/* Animated Live Pulse Waveform SVG */}
            <svg className="w-20 h-9 overflow-visible shrink-0" viewBox="0 0 100 36" fill="none">
              <path
                d="M2 24 L22 24 L32 10 L44 30 L56 6 L68 24 L98 24"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="pp-wave-line"
                d="M2 24 L22 24 L32 10 L44 30 L56 6 L68 24 L98 24"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ stroke: isLight ? "#8DE5DA" : "#C50337" }}
              />
            </svg>
          </div>

          {/* Bottom Row: Card Footer & Live Sync Status */}
          <div className="relative z-10 flex items-center justify-between text-[10px] pt-2 border-t" style={{
            color: isLight ? "#E4FCF5" : "#FFD1D9",
            borderColor: isLight ? "rgba(141,229,218,0.2)" : "rgba(255,255,255,0.1)"
          }}>
            <span className="font-mono tracking-wider">•••• 2026</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-semibold" style={{
              backgroundColor: isLight ? "rgba(141, 229, 218, 0.18)" : "rgba(197, 3, 55, 0.2)",
              borderColor: isLight ? "rgba(141, 229, 218, 0.4)" : "rgba(197, 3, 55, 0.4)",
              color: isLight ? "#E4FCF5" : "#FF4D79",
              borderWidth: "1px",
              borderStyle: "solid",
            }}>
              <span
                className="w-1.5 h-1.5 rounded-full animate-ping"
                style={{ backgroundColor: isLight ? "#8DE5DA" : "#C50337" }}
              />
              Live Sync
            </span>
          </div>
        </div>

        {/* 3. Floating Top-Left 3D Gold Rupee Orb (Z: +58px) - Keep gold, it's iconic */}
        <div className="pp-coin-tl absolute -top-4 -left-3 w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 border border-white/70 shadow-[inset_0_1px_1px_#fff,0_10px_20px_-3px_rgba(245,158,11,0.5),0_2px_0_#b45309] flex items-center justify-center text-amber-950 font-extrabold text-lg">
          ₹
        </div>

        {/* 4. Floating Top-Right 3D Pill: UPI Inflow Alert (Z: +46px) - Glassmorphic */}
        <div
          className="pp-badge-tr absolute -top-3 -right-3 sm:-right-5 px-3 py-2 rounded-2xl backdrop-blur-md flex items-center gap-2"
          style={{
            backgroundColor: isLight
              ? "rgba(141, 229, 218, 0.18)"
              : "rgba(2, 6, 14, 0.75)",
            borderColor: isLight
              ? "rgba(141, 229, 218, 0.4)"
              : "rgba(197, 3, 55, 0.3)",
            borderWidth: "1px",
            borderStyle: "solid",
            boxShadow: isLight
              ? "inset 0 1px 0 rgba(255,255,255,0.08), 0 14px 26px -4px rgba(34,181,186,0.15), 0 2px 0 rgba(141,229,218,0.06)"
              : "inset 0 1px 0 rgba(255,255,255,0.08), 0 14px 26px -4px rgba(197,3,55,0.15), 0 2px 0 rgba(197,3,55,0.06)",
          }}
        >
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold"
            style={{
              backgroundColor: isLight ? "rgba(141,229,218,0.2)" : "rgba(197,3,55,0.2)",
              borderColor: isLight ? "rgba(141,229,218,0.5)" : "rgba(197,3,55,0.5)",
              color: isLight ? "#E4FCF5" : "#FF4D79",
              borderWidth: "1px",
              borderStyle: "solid",
            }}
          >
            ↓
          </div>
          <div className="leading-tight">
            <span className="text-[11px] font-extrabold block font-mono" style={{ color: isLight ? "#E4FCF5" : "#FF4D79" }}>
              +₹24,500
            </span>
            <span className="text-[9px] font-medium block" style={{ color: isLight ? "#8DE5DA" : "#A1A1AA" }}>
              UPI Auto-Parsed
            </span>
          </div>
        </div>

        {/* 5. Floating Bottom-Left 3D Pill: Mochi Budget Shield (Z: +38px) - Glassmorphic */}
        <div
          className="pp-badge-bl absolute -bottom-4 -left-2 sm:-left-4 px-3 py-2 rounded-2xl w-44"
          style={{
            backgroundColor: isLight
              ? "rgba(141, 229, 218, 0.18)"
              : "rgba(2, 6, 14, 0.75)",
            borderColor: isLight
              ? "rgba(141, 229, 218, 0.4)"
              : "rgba(197, 3, 55, 0.3)",
            borderWidth: "1px",
            borderStyle: "solid",
            boxShadow: isLight
              ? "inset 0 1px 0 rgba(255,255,255,0.08), 0 14px 26px -4px rgba(34,181,186,0.15), 0 2px 0 rgba(141,229,218,0.06)"
              : "inset 0 1px 0 rgba(255,255,255,0.08), 0 14px 26px -4px rgba(197,3,55,0.15), 0 2px 0 rgba(197,3,55,0.06)",
          }}
        >
          <div className="flex items-center justify-between text-[10px] font-semibold mb-1">
            <span className="flex items-center gap-1" style={{ color: isLight ? "#E4FCF5" : "#F5F5F5" }}>
              <span>🍡</span> Budget Shield
            </span>
            <span className="font-mono" style={{ color: isLight ? "#8DE5DA" : "#FF4D79" }}>64%</span>
          </div>
          <div className="w-full h-1.5 rounded-full overflow-hidden p-[1px] shadow-inner" style={{ backgroundColor: isLight ? "#126471" : "#0D0E16" }}>
            <div
              className="h-full w-[64%] rounded-full"
              style={{
                background: isLight
                  ? "linear-gradient(90deg, #22B5BA, #8DE5DA)"
                  : "linear-gradient(90deg, #C50337, #FF4D79)"
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginIllustration;