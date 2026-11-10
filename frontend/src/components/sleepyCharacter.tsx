"use client";

import type { CSSProperties } from "react";

export type SleepyMood = "asleep" | "stir" | "awake" | "glitch";

// How long each animation runs, so the screen that uses it can time things.
export const STIR_MS = 5200; // one poke: tries to stand, wobbles, falls
export const AWAKE_MS = 4200; // boot-up sequence, until "Hello!" has popped up
export const GLITCH_MS = 2600; // failing to go back to sleep (keep in sync with 2.6s in the CSS)

// asleep = lying down in standby: breathing, dim LEDs, drooping antenna.
// stir   = one poke: reboots, tries to stand, wobbles, spins its eyes, then
//          either flops down or tumbles onto its back (random per poke).
// glitch = it tries to go back to sleep and malfunctions very obviously
//          (RGB split, static, flickering eyes, X eyes), then powers down.
// awake  = boots up (LEDs light one by one, screen flashes), stands, vents,
//          stretches, says hello and keeps twitching its antenna.
// Change `nudge` on every poke so "stir" replays with new random values.

// Cheap deterministic "random" from the poke number, so every render agrees.
function rnd(n: number, salt: number) {
  const x = Math.sin(n * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

// Where it is after poke number n: alternates sides, random distance.
function spot(n: number) {
  if (n <= 0) return 0;
  return Math.round((n % 2 === 0 ? -1 : 1) * (18 + rnd(n, 1) * 32));
}

const TORSO =
  "M104 152 H204 Q218 152 218 166 V200 Q218 214 204 214 H104 Q90 214 90 200 V166 Q90 152 104 152Z";

// Standing legs. The order matters: the CSS uses odd/even to mirror the wobble.
const LEGS = [
  { cls: "sc-leg-bl", x: 98, g: "dark" },
  { cls: "sc-leg-br", x: 120, g: "body" },
  { cls: "sc-leg-fl", x: 176, g: "dark" },
  { cls: "sc-leg-fn", x: 196, g: "body" },
];

// Legs that kick in the air when it is on its back.
const AIR = [
  { x: 94, g: "dark" },
  { x: 118, g: "body" },
  { x: 164, g: "dark" },
  { x: 188, g: "body" },
];

// Server-rack units on the torso (y of each slot).
const UNITS = [160, 175, 190];

// Dust puffs when it lands.
const PUFF: [number, number, number][] = [
  [104, 210, 11],
  [122, 214, 8],
  [206, 212, 9],
  [222, 214, 7],
];

// Static bars that show on the screen while it glitches: x, y, width, height, colour.
const NOISE: [number, number, number, number, string][] = [
  [208, 162, 34, 3, "#67E8F9"],
  [226, 170, 30, 2, "#F472B6"],
  [209, 185, 46, 4, "#FFFFFF"],
  [216, 193, 28, 2, "#67E8F9"],
  [232, 166, 24, 3, "#F472B6"],
];

export default function SleepyCharacter({
  mood,
  nudge = 0,
  bubble = "Hello!",
  className = "",
}: {
  mood: SleepyMood;
  nudge?: number;
  bubble?: string;
  className?: string;
}) {
  const tumble = rnd(nudge, 4) < 0.4; // ~40% of pokes end upside down
  const vars = {
    "--x0": `${spot(nudge - 1)}px`,
    "--x1": `${spot(nudge)}px`,
    "--d": rnd(nudge, 2) > 0.5 ? 1 : -1,
    "--amp": (0.8 + rnd(nudge, 3) * 0.6).toFixed(2),
  } as CSSProperties;

  const bw = Math.max(76, bubble.length * 9.5 + 28);

  return (
    <svg
      viewBox="10 0 340 240"
      role="img"
      aria-label="A sleepy little server robot"
      className={`sc sc-${mood} ${tumble ? "sc-v-flip" : "sc-v-flop"} ${className}`}
      style={vars}
    >
      <style>{CSS}</style>
      <defs>
        <linearGradient id="sc-g-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6D69F2" />
          <stop offset=".5" stopColor="#4F46E5" />
          <stop offset="1" stopColor="#4338CA" />
        </linearGradient>
        <linearGradient id="sc-g-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4338CA" />
          <stop offset="1" stopColor="#312E81" />
        </linearGradient>
        <linearGradient id="sc-g-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F5F7FF" />
          <stop offset="1" stopColor="#C7D2FE" />
        </linearGradient>
        <radialGradient id="sc-g-shadow">
          <stop offset="0" stopColor="#1E1B4B" stopOpacity=".28" />
          <stop offset="1" stopColor="#1E1B4B" stopOpacity="0" />
        </radialGradient>
        <filter id="sc-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="sc-clip-torso">
          <path d={TORSO} />
        </clipPath>
      </defs>

      <g key={`${mood}-${nudge}`} className="sc-area">
        <ellipse cx="160" cy="219" rx="104" ry="9" fill="url(#sc-g-shadow)" />

        <g className="sc-puff">
          {PUFF.map(([cx, cy, r]) => (
            <circle key={cx} cx={cx} cy={cy} r={r} />
          ))}
        </g>
        <g className="sc-puff2">
          {PUFF.map(([cx, cy, r]) => (
            <circle key={cx} cx={cx} cy={cy} r={r} />
          ))}
        </g>

        <g className="sc-rig">
          <g className="sc-flip">
            {/* legs that kick in the air when it is on its back */}
            <g className="sc-air">
              {AIR.map((l) => (
                <g key={l.x} className="sc-al">
                  <rect x={l.x} y="204" width="20" height="42" rx="7" fill={`url(#sc-g-${l.g})`} />
                  <path d={`M${l.x + 3} 222H${l.x + 17}M${l.x + 3} 227H${l.x + 17}`} fill="none" stroke="#818CF8" strokeOpacity=".55" strokeWidth="1.6" strokeLinecap="round" />
                  <rect x={l.x - 1.5} y="240" width="23" height="12" rx="6" fill="url(#sc-g-light)" />
                </g>
              ))}
            </g>

            {/* standing legs, squashed away while it lies down */}
            <g className="sc-legs">
              {LEGS.map((l) => (
                <g key={l.cls} className={`sc-leg ${l.cls}`}>
                  <rect x={l.x} y="170" width="20" height="40" rx="7" fill={`url(#sc-g-${l.g})`} />
                  <path d={`M${l.x + 3} 186H${l.x + 17}M${l.x + 3} 191H${l.x + 17}`} fill="none" stroke="#818CF8" strokeOpacity=".55" strokeWidth="1.6" strokeLinecap="round" />
                  <rect x={l.x - 1.5} y="205" width="23" height="12" rx="6" fill="url(#sc-g-light)" />
                </g>
              ))}
            </g>

            <g className="sc-body">
              {/* power cable instead of a tail */}
              <g className="sc-tail">
                <path d="M92 186 C66 192 56 162 72 144" fill="none" stroke="#818CF8" strokeWidth="5" strokeLinecap="round" />
                <path d="M69 126 V119 M75 126 V119" fill="none" stroke="#C7D2FE" strokeWidth="2.6" strokeLinecap="round" />
                <rect x="65" y="125" width="14" height="19" rx="4" fill="url(#sc-g-light)" />
              </g>

              <path d={TORSO} fill="url(#sc-g-body)" />
              <g clipPath="url(#sc-clip-torso)">
                <rect x="90" y="202" width="128" height="14" fill="url(#sc-g-dark)" />
                <path d="M100 157 H208" fill="none" stroke="#8B93FF" strokeOpacity=".55" strokeWidth="4" strokeLinecap="round" />
                {UNITS.map((y, u) => (
                  <g key={y}>
                    <rect x="100" y={y} width="96" height="12" rx="4" fill="#1E1B4B" fillOpacity=".75" />
                    <path d={`M106 ${y + 6}H${u === 1 ? 140 : 152}`} fill="none" stroke="#818CF8" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
                    <circle className="sc-led sc-led-b" cx="176" cy={y + 6} r="2.6" fill="#FBBF24" style={{ "--i": u * 2 } as CSSProperties} />
                    <circle className="sc-led" cx="186" cy={y + 6} r="2.6" fill="#34D399" style={{ "--i": u * 2 + 1 } as CSSProperties} />
                  </g>
                ))}
              </g>
              {/* folded hind leg, only visible while it lies down */}
              <g className="sc-tuck">
                <rect x="94" y="184" width="46" height="30" rx="13" fill="url(#sc-g-dark)" />
                <rect x="100" y="189" width="30" height="6" rx="3" fill="#6D69F2" fillOpacity=".3" />
                <rect x="124" y="205" width="32" height="10" rx="5" fill="url(#sc-g-light)" />
              </g>
            </g>

            <g className="sc-head">
              {/* antenna (sits behind the head, the cap is drawn on top below) */}
              <g className="sc-captail">
                <path d="M230 153 C229 141 236 133 240 123" fill="none" stroke="#818CF8" strokeWidth="4.5" strokeLinecap="round" />
                <circle className="sc-tip" cx="240" cy="118" r="7" filter="url(#sc-glow)" />
              </g>

              <rect x="196" y="150" width="72" height="64" rx="18" fill="url(#sc-g-body)" />
              <path d="M208 160 C216 153 240 151 256 155" fill="none" stroke="#8B93FF" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />

              {/* screen face */}
              <rect x="204" y="158" width="56" height="44" rx="12" fill="#0F0D2E" stroke="#312E81" strokeWidth="2" />
              <path d="M210 164 C220 161 238 160 252 163" fill="none" stroke="#fff" strokeOpacity=".1" strokeWidth="3" strokeLinecap="round" />

              <g className="sc-noise">
                {NOISE.map(([x, y, w, h, c]) => (
                  <rect key={y} x={x} y={y} width={w} height={h} fill={c} />
                ))}
              </g>

              {/* speaker grille, opens for the yawn / "huh" */}
              <path d="M212 206 H232 M214 210 H230" fill="none" stroke="#312E81" strokeWidth="2.4" strokeLinecap="round" />
              <rect className="sc-mouth" x="213" y="203" width="18" height="4" rx="2" fill="#1E1B4B" />

              {/* front feet under the chin */}
              <g className="sc-fpaws">
                <rect x="236" y="204" width="32" height="11" rx="5.5" fill="url(#sc-g-light)" />
                <rect x="260" y="205" width="26" height="10" rx="5" fill="url(#sc-g-light)" />
                <path d="M244 208 V212 M251 208 V212 M268 209 V213 M275 209 V213" fill="none" stroke="#A5B4FC" strokeWidth="1.6" strokeLinecap="round" />
              </g>

              <g className="sc-closed" filter="url(#sc-glow)">
                <path d="M212 181 Q222 190 232 181" />
                <path d="M236 181 Q246 190 256 181" />
              </g>
              <g className="sc-half">
                <path d="M212 180 A10 10 0 0 0 232 180Z" fill="#A5F3FC" />
                <circle cx="222" cy="184" r="4" fill="#0F0D2E" />
                <path d="M211 180H233" fill="none" stroke="#0F0D2E" strokeWidth="4" strokeLinecap="round" />
                <path d="M236 180 A10 10 0 0 0 256 180Z" fill="#A5F3FC" />
                <circle cx="246" cy="184" r="4" fill="#0F0D2E" />
                <path d="M235 180H257" fill="none" stroke="#0F0D2E" strokeWidth="4" strokeLinecap="round" />
              </g>
              <g className="sc-open" filter="url(#sc-glow)">
                <circle cx="222" cy="181" r="10.5" fill="#A5F3FC" />
                <circle cx="246" cy="181" r="10.5" fill="#A5F3FC" />
                <g className="sc-orb sc-orbL">
                  <circle cx="226" cy="181" r="5.4" fill="#0F0D2E" />
                  <circle cx="227.6" cy="179.2" r="1.8" fill="#fff" />
                </g>
                <g className="sc-orb sc-orbR">
                  <circle cx="250" cy="181" r="5.4" fill="#0F0D2E" />
                  <circle cx="251.6" cy="179.2" r="1.8" fill="#fff" />
                </g>
              </g>
              {/* error eyes, only shown while it glitches */}
              <g className="sc-xeyes" filter="url(#sc-glow)">
                <path d="M213 172 L231 190 M231 172 L213 190" />
                <path d="M237 172 L255 190 M255 172 L237 190" />
              </g>
              <g className="sc-brow">
                <path d="M212 167 Q221 163 230 167" />
                <path d="M237 166 Q246 162 255 166" />
              </g>

              {/* boot-up flash and scan line */}
              <rect className="sc-flash" x="204" y="158" width="56" height="44" rx="12" fill="#A5F3FC" />
              <rect className="sc-scan" x="206" y="158" width="52" height="4" rx="2" fill="#A5F3FC" />

              {/* standby icon instead of a snot bubble */}
              <g className="sc-snot">
                <circle cx="283" cy="188" r="9" fill="#0F0D2E" fillOpacity=".8" stroke="#67E8F9" strokeWidth="1.6" />
                <path d="M283 182 V187 M279.4 184.4 A5 5 0 1 0 286.6 184.4" fill="none" stroke="#67E8F9" strokeWidth="1.8" strokeLinecap="round" />
              </g>

              {/* side panel instead of a floppy ear */}
              <g className="sc-ear">
                <rect x="188" y="157" width="18" height="46" rx="9" fill="url(#sc-g-dark)" />
                <rect x="194" y="166" width="6" height="28" rx="3" fill="#67E8F9" fillOpacity=".55" />
              </g>

              {/* antenna base */}
              <rect x="222" y="146" width="16" height="7" rx="3.5" fill="url(#sc-g-dark)" />
            </g>
          </g>

          <g className="sc-zzz">
            <text x="268" y="132" fontSize="16">z</text>
            <text x="282" y="108" fontSize="20">Z</text>
            <text x="298" y="80" fontSize="24">Z</text>
          </g>
        </g>

        {/* dizzy sparks circling its head while it wobbles */}
        <g className="sc-stars" transform="translate(238 52)">
          <path className="sc-star sc-star1" d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2Z" fill="#FBBF24" />
          <path className="sc-star sc-star2" d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2Z" fill="#FBBF24" />
          <path className="sc-star sc-star3" d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2Z" fill="#FBBF24" />
        </g>

        <g className="sc-bubble">
          <rect x={243 - bw / 2} y="14" width={bw} height="38" rx="14" fill="#fff" stroke="#C7D2FE" strokeWidth="2" />
          <polygon points="232,51 252,51 240,68" fill="#fff" stroke="#C7D2FE" strokeWidth="2" strokeLinejoin="round" />
          <rect x="231" y="49" width="22" height="4" fill="#fff" />
          <text x="243" y="39" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1E1B4B">{bubble}</text>
        </g>
      </g>
    </svg>
  );
}

const CSS = `
.sc{overflow:visible;display:block}
.sc-area{transform:translateX(var(--x1))}

.sc-rig,.sc-flip,.sc-body,.sc-head,.sc-tail,.sc-ear,.sc-captail,.sc-orb,.sc-snot,.sc-bubble,.sc-open{transform-box:view-box}
.sc-rig{transform-origin:160px 216px}
.sc-flip{transform-origin:150px 186px}
.sc-body{transform-origin:150px 216px}
.sc-head{transform-origin:204px 190px}
.sc-tail{transform-origin:92px 186px}
.sc-ear{transform-origin:204px 160px}
.sc-captail{transform-origin:230px 153px;transform:rotate(-38deg)}
.sc-open{transform-origin:234px 181px}
.sc-orbL{transform-origin:222px 181px}
.sc-orbR{transform-origin:246px 181px}
.sc-snot{transform-origin:276px 189px;opacity:0}
.sc-bubble{transform-origin:243px 68px;opacity:0}
.sc-leg,.sc-al{transform-box:fill-box;transform-origin:50% 0}
.sc-leg{transform:scaleY(.3)}
.sc-leg:nth-child(odd),.sc-al:nth-child(odd){--s:1}
.sc-leg:nth-child(even),.sc-al:nth-child(even){--s:-1}
.sc-mouth{transform-box:fill-box;transform-origin:50% 0;opacity:0}
.sc-air,.sc-stars,.sc-puff,.sc-puff2{opacity:0}
.sc-puff,.sc-puff2{transform-box:fill-box;transform-origin:50% 100%}
.sc-puff circle,.sc-puff2 circle{fill:#C7D2FE}
.sc-closed path{fill:none;stroke:#67E8F9;stroke-width:4.5;stroke-linecap:round}
.sc-xeyes path{fill:none;stroke:#F472B6;stroke-width:4.5;stroke-linecap:round}
.sc-brow path{fill:none;stroke:#A5F3FC;stroke-opacity:.7;stroke-width:3.5;stroke-linecap:round}
.sc-half,.sc-open,.sc-xeyes,.sc-noise,.sc-flash,.sc-scan{opacity:0}
.sc-zzz text{fill:#818CF8;font-weight:800;opacity:0}
.sc-tip{fill:#FBBF24;opacity:.5}
.sc-led{opacity:.25}

/* ---------- asleep: standby ---------- */
.sc-asleep .sc-body{animation:sc-breathe 3.4s ease-in-out infinite}
.sc-asleep .sc-snot{animation:sc-snot 3.4s ease-in-out infinite}
.sc-asleep .sc-captail{animation:sc-ant-sleep 3.4s ease-in-out infinite}
.sc-asleep .sc-tip{animation:sc-tipsleep 3.4s ease-in-out infinite}
.sc-asleep .sc-led{animation:sc-ledsleep 3.4s ease-in-out infinite;animation-delay:calc(var(--i) * .45s)}
.sc-asleep .sc-ear{animation:sc-earsway 3.4s ease-in-out infinite}
.sc-asleep .sc-zzz text{animation:sc-z 2.6s ease-in-out infinite}
.sc-asleep .sc-zzz text:nth-child(2){animation-delay:.8s}
.sc-asleep .sc-zzz text:nth-child(3){animation-delay:1.6s}

/* ---------- stir: shared parts ---------- */
.sc-stir .sc-area{animation:sc-walk 5.2s ease-in-out both}
.sc-stir .sc-brow{animation:sc-brow 5.2s ease-in-out both}
.sc-stir .sc-stars{animation:sc-stars-vis 5.2s linear both}
.sc-stir .sc-star1{animation:sc-star .9s linear infinite}
.sc-stir .sc-star2{animation:sc-star .9s linear -.3s infinite}
.sc-stir .sc-star3{animation:sc-star .9s linear -.6s infinite}
.sc-stir .sc-ear{animation:sc-ear .38s ease-in-out 1.5s 8 alternate both}
.sc-stir .sc-captail{animation:sc-ant-stir 5.2s ease-in-out both}
.sc-stir .sc-tip{animation:sc-tip-stir 5.2s linear both}
.sc-stir .sc-orbL{animation:sc-orbit .5s linear 1.6s 3 both}
.sc-stir .sc-orbR{animation:sc-orbit .5s linear 1.6s 3 reverse both}

/* ---------- stir: flop onto its belly ---------- */
.sc-stir.sc-v-flop .sc-rig{animation:sc-rig-flop 5.2s ease-in-out both}
.sc-stir.sc-v-flop .sc-body{animation:sc-body-flop 5.2s ease-in-out both}
.sc-stir.sc-v-flop .sc-head{animation:sc-head-flop 5.2s ease-in-out both}
.sc-stir.sc-v-flop .sc-leg{animation:sc-leg-flop 5.2s ease-in-out both}
.sc-stir.sc-v-flop .sc-led{animation:sc-led-flop 5.2s linear both}
.sc-stir.sc-v-flop .sc-tuck,.sc-stir.sc-v-flop .sc-fpaws{animation:sc-tuck-flop 5.2s linear both}
.sc-stir.sc-v-flop .sc-closed{animation:sc-sc-flop 5.2s linear both}
.sc-stir.sc-v-flop .sc-half{animation:sc-sh-flop 5.2s linear both}
.sc-stir.sc-v-flop .sc-open{animation:sc-so-flop 5.2s linear both}
.sc-stir.sc-v-flop .sc-mouth{animation:sc-huh-flop 5.2s both}
.sc-stir.sc-v-flop .sc-puff{animation:sc-puff .6s ease-out 4s forwards}

/* ---------- stir: tumble onto its back, kick, roll over ---------- */
.sc-stir.sc-v-flip .sc-rig{animation:sc-rig-flip 5.2s ease-in-out both}
.sc-stir.sc-v-flip .sc-flip{animation:sc-flip 5.2s ease-in-out both}
.sc-stir.sc-v-flip .sc-body{animation:sc-body-flip 5.2s ease-in-out both}
.sc-stir.sc-v-flip .sc-head{animation:sc-head-flip 5.2s ease-in-out both}
.sc-stir.sc-v-flip .sc-leg{animation:sc-leg-flip 5.2s ease-in-out both}
.sc-stir.sc-v-flip .sc-led{animation:sc-led-flip 5.2s linear both}
.sc-stir.sc-v-flip .sc-air{animation:sc-air-flip 5.2s linear both}
.sc-stir.sc-v-flip .sc-al{animation:sc-kick .2s ease-in-out 3.95s 4 alternate both}
.sc-stir.sc-v-flip .sc-tuck,.sc-stir.sc-v-flip .sc-fpaws{animation:sc-tuck-flip 5.2s linear both}
.sc-stir.sc-v-flip .sc-closed{animation:sc-sc-flip 5.2s linear both}
.sc-stir.sc-v-flip .sc-half{animation:sc-sh-flip 5.2s linear both}
.sc-stir.sc-v-flip .sc-open{animation:sc-so-flip 5.2s linear both}
.sc-stir.sc-v-flip .sc-mouth{animation:sc-huh-flip 5.2s both}
.sc-stir.sc-v-flip .sc-orbL{animation:sc-orbit .5s linear 1.6s 6 both}
.sc-stir.sc-v-flip .sc-orbR{animation:sc-orbit .5s linear 1.6s 6 reverse both}
.sc-stir.sc-v-flip .sc-puff{animation:sc-puff .6s ease-out 3.9s forwards}
.sc-stir.sc-v-flip .sc-puff2{animation:sc-puff .6s ease-out 5.05s forwards}

/* ---------- glitch: fails to go back to sleep ---------- */
.sc-glitch{animation:sc-g-rgb 2.6s steps(1,end) both}
.sc-glitch .sc-rig{animation:sc-g-jit 2.6s steps(1,end) both}
.sc-glitch .sc-head{animation:sc-g-head 2.6s steps(1,end) both}
.sc-glitch .sc-captail{animation:sc-g-ant 2.6s steps(1,end) both}
.sc-glitch .sc-ear{animation:sc-g-ear 2.6s steps(1,end) both}
.sc-glitch .sc-tip{fill:#F43F5E;animation:sc-g-tip 2.6s steps(1,end) both}
.sc-glitch .sc-led{animation:sc-g-led 2.6s steps(1,end) both;animation-delay:calc(var(--i) * .06s)}
.sc-glitch .sc-closed{animation:sc-g-closed 2.6s linear both}
.sc-glitch .sc-half{animation:sc-g-half 2.6s linear both}
.sc-glitch .sc-open{animation:sc-g-open 2.6s linear both}
.sc-glitch .sc-xeyes{animation:sc-g-x 2.6s linear both}
.sc-glitch .sc-noise{animation:sc-g-noise 2.6s linear both,sc-g-shift .3s steps(1,end) infinite}
.sc-glitch .sc-flash{animation:sc-g-flash 2.6s linear both}
.sc-glitch .sc-orbL{animation:sc-orbit .7s steps(7) .1s 3 both}
.sc-glitch .sc-orbR{animation:sc-orbit .7s steps(7) .1s 3 reverse both}

/* ---------- awake: boots up, stands, vents, stretches, says hello ---------- */
.sc-awake .sc-body{transform:translateY(-34px);animation:sc-aw-body 4.2s ease-in-out both}
.sc-awake .sc-head{transform:translate(8px,-52px);animation:sc-aw-head 4.2s ease-in-out both}
.sc-awake .sc-rig{animation:sc-aw-rig 4.2s ease-in-out both}
.sc-awake .sc-leg{transform:scaleY(1);animation:sc-aw-rear 4.2s ease-in-out both}
.sc-awake .sc-leg-fl{animation:sc-aw-front 4.2s ease-in-out both}
.sc-awake .sc-leg-fn{animation:sc-aw-front 4.2s ease-in-out both,sc-wave 2.4s ease-in-out 4.2s infinite}
.sc-awake .sc-tuck,.sc-awake .sc-fpaws{opacity:0;animation:sc-aw-tuck 4.2s linear both}
.sc-awake .sc-tail{animation:sc-sway 2.4s ease-in-out infinite}
.sc-awake .sc-ear{animation:sc-twitch 3.1s ease-in-out 1.4s infinite}
.sc-awake .sc-captail{transform:rotate(0deg);animation:sc-ant-aw 4.2s ease-in-out both,sc-twitch 2.6s ease-in-out 4.2s infinite}
.sc-awake .sc-tip{fill:#34D399;animation:sc-tip-aw 4.2s linear both,sc-tipbeat 1.2s ease-in-out 4.2s infinite}
.sc-awake .sc-led{animation:sc-aw-led .35s ease-out both;animation-delay:calc(1s + var(--i) * .2s)}
.sc-awake .sc-led-b{animation:sc-aw-led .35s ease-out both,sc-blink 1.4s steps(1,end) infinite;animation-delay:calc(1s + var(--i) * .2s),calc(2.6s + var(--i) * .3s)}
.sc-awake .sc-flash{animation:sc-aw-flash 4.2s linear both}
.sc-awake .sc-scan{animation:sc-aw-scan 4.2s linear both}
.sc-awake .sc-brow{transform:translateY(-3px);animation:sc-aw-brow 4.2s ease-in-out both}
.sc-awake .sc-closed{opacity:0;animation:sc-aw-sc 4.2s linear both}
.sc-awake .sc-half{animation:sc-aw-sh 4.2s linear both}
.sc-awake .sc-open{opacity:1;animation:sc-aw-so 4.2s linear both}
.sc-awake .sc-mouth{animation:sc-yawn 4.2s both}
.sc-awake .sc-bubble{opacity:1;animation:sc-bpop .45s ease-out 3.6s both,sc-bob 2.2s ease-in-out 4.05s infinite}

/* ---------- small loops ---------- */
@keyframes sc-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.015,1.045)}}
@keyframes sc-snot{0%,100%{transform:scale(.25);opacity:.4}50%{transform:scale(1);opacity:1}}
@keyframes sc-z{0%{opacity:0;transform:translate(0,6px)}30%{opacity:1}100%{opacity:0;transform:translate(6px,-14px)}}
@keyframes sc-ant-sleep{0%,100%{transform:rotate(-38deg)}50%{transform:rotate(-34deg)}}
@keyframes sc-tipsleep{0%,100%{opacity:.25}50%{opacity:.7}}
@keyframes sc-ledsleep{0%,100%{opacity:.15}50%{opacity:.5}}
@keyframes sc-earsway{0%,100%{transform:rotate(0deg)}50%{transform:rotate(-2deg)}}
@keyframes sc-ear{from{transform:rotate(-6deg)}to{transform:rotate(12deg)}}
@keyframes sc-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}
@keyframes sc-twitch{
0%,62%,100%{transform:rotate(0deg)}
66%{transform:rotate(-14deg)}
70%{transform:rotate(10deg)}
74%{transform:rotate(-7deg)}
78%{transform:rotate(0deg)}}
@keyframes sc-tipbeat{0%,100%{opacity:1}50%{opacity:.55}}
@keyframes sc-blink{0%{opacity:1}50%{opacity:.2}}
@keyframes sc-orbit{to{transform:rotate(360deg)}}
@keyframes sc-star{
0%{transform:translate(32px,0)}
25%{transform:translate(0,10px)}
50%{transform:translate(-32px,0)}
75%{transform:translate(0,-10px)}
100%{transform:translate(32px,0)}}
@keyframes sc-stars-vis{0%,29%{opacity:0}33%,56%{opacity:1}60%,100%{opacity:0}}
@keyframes sc-puff{from{opacity:.75;transform:scale(.4)}to{opacity:0;transform:translateY(-10px) scale(1.7)}}
@keyframes sc-brow{0%,14%{transform:translateY(0)}18%,90%{transform:translateY(-3px)}96%,100%{transform:translateY(0)}}
@keyframes sc-kick{
from{transform:rotate(calc(var(--s) * -20deg))}
to{transform:rotate(calc(var(--s) * 20deg))}}

/* ---------- stir: antenna, tip light and rack LEDs ---------- */
@keyframes sc-ant-stir{
0%,14%{transform:rotate(-38deg)}
18%{transform:rotate(10deg)}
30%{transform:rotate(14deg)}
36%{transform:rotate(-14deg)}
42%{transform:rotate(16deg)}
48%{transform:rotate(-12deg)}
54%{transform:rotate(14deg)}
60%{transform:rotate(-10deg)}
66%{transform:rotate(8deg)}
74%{transform:rotate(-4deg)}
82%,100%{transform:rotate(-38deg)}}
@keyframes sc-tip-stir{0%,14%{opacity:.5}18%,74%{opacity:1}80%,100%{opacity:.5}}
@keyframes sc-led-flop{0%,14%{opacity:.25}18%,72%{opacity:1}78%,100%{opacity:.25}}
@keyframes sc-led-flip{0%,14%{opacity:.25}18%,90%{opacity:1}94%,100%{opacity:.25}}

/* ---------- stir: walk about ---------- */
@keyframes sc-walk{
0%,28%{transform:translateX(var(--x0))}
36%{transform:translateX(calc(var(--x0) + (var(--x1) - var(--x0)) * .35))}
42%{transform:translateX(calc(var(--x0) + (var(--x1) - var(--x0)) * .12))}
48%{transform:translateX(calc(var(--x0) + (var(--x1) - var(--x0)) * .5))}
54%{transform:translateX(calc(var(--x0) + (var(--x1) - var(--x0)) * .3))}
60%{transform:translateX(calc(var(--x0) + (var(--x1) - var(--x0)) * .7))}
68%{transform:translateX(calc(var(--x0) + (var(--x1) - var(--x0)) * .85))}
76%,100%{transform:translateX(var(--x1))}}

/* ---------- stir: belly flop ---------- */
@keyframes sc-rig-flop{
0%,30%{transform:rotate(0deg) translateY(0) scale(1,1)}
34%{transform:rotate(calc(var(--d) * var(--amp) * 7deg)) translateY(0) scale(1,1)}
40%{transform:rotate(calc(var(--d) * var(--amp) * -10deg)) translateY(0) scale(1,1)}
46%{transform:rotate(calc(var(--d) * var(--amp) * 12deg)) translateY(0) scale(1,1)}
52%{transform:rotate(calc(var(--d) * var(--amp) * -14deg)) translateY(0) scale(1,1)}
58%{transform:rotate(calc(var(--d) * var(--amp) * 16deg)) translateY(0) scale(1,1)}
63%{transform:rotate(calc(var(--d) * 22deg)) translateY(0) scale(1,1)}
69%{transform:rotate(calc(var(--d) * 12deg)) translateY(-4px) scale(1,1)}
74%{transform:rotate(calc(var(--d) * 26deg)) translateY(0) scale(1,1)}
78%{transform:rotate(0deg) translateY(0) scale(1.22,.74)}
82%{transform:rotate(0deg) translateY(-14px) scale(.94,1.1)}
86%{transform:rotate(0deg) translateY(0) scale(1.08,.92)}
90%{transform:rotate(0deg) translateY(0) scale(.99,1.02)}
100%{transform:rotate(0deg) translateY(0) scale(1,1)}}

@keyframes sc-body-flop{
0%,15%{transform:translateY(0)}
30%,66%{transform:translateY(-34px)}
74%{transform:translateY(-14px)}
78%,100%{transform:translateY(0)}}

@keyframes sc-head-flop{
0%{transform:translate(0,0) rotate(0deg)}
8%{transform:translate(0,-8px) rotate(-5deg)}
15%{transform:translate(0,-3px) rotate(3deg)}
30%{transform:translate(8px,-52px) rotate(0deg)}
36%{transform:translate(12px,-48px) rotate(calc(var(--d) * 10deg))}
42%{transform:translate(4px,-56px) rotate(calc(var(--d) * -14deg))}
48%{transform:translate(14px,-46px) rotate(calc(var(--d) * 14deg))}
54%{transform:translate(2px,-56px) rotate(calc(var(--d) * -16deg))}
60%{transform:translate(12px,-48px) rotate(calc(var(--d) * 16deg))}
66%{transform:translate(10px,-30px) rotate(calc(var(--d) * 26deg))}
74%{transform:translate(16px,-18px) rotate(calc(var(--d) * 34deg))}
78%{transform:translate(0,0) rotate(0deg)}
82%{transform:translate(0,-6px) rotate(-6deg)}
100%{transform:translate(0,0) rotate(0deg)}}

@keyframes sc-leg-flop{
0%,15%{transform:scaleY(.3) rotate(0deg)}
30%{transform:scaleY(1) rotate(0deg)}
34%{transform:scaleY(1) rotate(calc(var(--s) * var(--amp) * 10deg))}
40%{transform:scaleY(1) rotate(calc(var(--s) * var(--amp) * -12deg))}
46%{transform:scaleY(1) rotate(calc(var(--s) * var(--amp) * 14deg))}
52%{transform:scaleY(1) rotate(calc(var(--s) * var(--amp) * -15deg))}
58%{transform:scaleY(1) rotate(calc(var(--s) * var(--amp) * 16deg))}
63%{transform:scaleY(.9) rotate(calc(var(--s) * 20deg))}
69%{transform:scaleY(.6) rotate(calc(var(--s) * 28deg))}
74%{transform:scaleY(.4) rotate(calc(var(--s) * 14deg))}
78%,100%{transform:scaleY(.3) rotate(0deg)}}

@keyframes sc-tuck-flop{0%,14%{opacity:1}22%,72%{opacity:0}78%,100%{opacity:1}}
@keyframes sc-sc-flop{0%,7%{opacity:1}8%,88%{opacity:0}89%,100%{opacity:1}}
@keyframes sc-sh-flop{0%,7%{opacity:0}8%,15%{opacity:1}16%,73%{opacity:0}74%,88%{opacity:1}89%,100%{opacity:0}}
@keyframes sc-so-flop{0%,15%{opacity:0}16%,73%{opacity:1}74%,100%{opacity:0}}
@keyframes sc-huh-flop{
0%,28%{opacity:0;transform:scale(1.2,1)}
32%,70%{opacity:1;transform:scale(1.2,3)}
74%,100%{opacity:0;transform:scale(1.2,1)}}

/* ---------- stir: tumble ---------- */
@keyframes sc-rig-flip{
0%,30%{transform:rotate(0deg) translateY(0) scale(1,1)}
34%{transform:rotate(calc(var(--d) * var(--amp) * 7deg)) translateY(0) scale(1,1)}
40%{transform:rotate(calc(var(--d) * var(--amp) * -10deg)) translateY(0) scale(1,1)}
46%{transform:rotate(calc(var(--d) * var(--amp) * 12deg)) translateY(0) scale(1,1)}
52%{transform:rotate(calc(var(--d) * var(--amp) * -14deg)) translateY(0) scale(1,1)}
58%{transform:rotate(calc(var(--d) * var(--amp) * 16deg)) translateY(0) scale(1,1)}
63%{transform:rotate(calc(var(--d) * 18deg)) translateY(0) scale(1,1)}
68%{transform:rotate(calc(var(--d) * 10deg)) translateY(0) scale(1,1)}
72%{transform:rotate(calc(var(--d) * 4deg)) translateY(-64px) scale(1,1)}
76%{transform:rotate(0deg) translateY(0) scale(1.18,.82)}
79%{transform:rotate(0deg) translateY(-8px) scale(.96,1.05)}
82%{transform:rotate(0deg) translateY(0) scale(1.04,.96)}
85%,92%{transform:rotate(0deg) translateY(0) scale(1,1)}
95%{transform:rotate(0deg) translateY(-14px) scale(.97,1.04)}
98%{transform:rotate(0deg) translateY(0) scale(1.12,.88)}
100%{transform:rotate(0deg) translateY(0) scale(1,1)}}

@keyframes sc-flip{
0%,68%{transform:rotate(0deg)}
76%,92%{transform:rotate(calc(var(--d) * 180deg))}
98%,100%{transform:rotate(calc(var(--d) * 360deg))}}

@keyframes sc-body-flip{
0%,15%{transform:translateY(0)}
30%,66%{transform:translateY(-34px)}
72%{transform:translateY(-20px)}
76%,100%{transform:translateY(0)}}

@keyframes sc-head-flip{
0%{transform:translate(0,0) rotate(0deg)}
8%{transform:translate(0,-8px) rotate(-5deg)}
15%{transform:translate(0,-3px) rotate(3deg)}
30%{transform:translate(8px,-52px) rotate(0deg)}
36%{transform:translate(12px,-48px) rotate(calc(var(--d) * 10deg))}
42%{transform:translate(4px,-56px) rotate(calc(var(--d) * -14deg))}
48%{transform:translate(14px,-46px) rotate(calc(var(--d) * 14deg))}
54%{transform:translate(2px,-56px) rotate(calc(var(--d) * -16deg))}
60%{transform:translate(12px,-48px) rotate(calc(var(--d) * 16deg))}
66%{transform:translate(10px,-34px) rotate(calc(var(--d) * 22deg))}
70%{transform:translate(10px,-30px) rotate(calc(var(--d) * 26deg))}
76%,100%{transform:translate(0,0) rotate(0deg)}}

@keyframes sc-leg-flip{
0%,15%{transform:scaleY(.3) rotate(0deg)}
30%{transform:scaleY(1) rotate(0deg)}
34%{transform:scaleY(1) rotate(calc(var(--s) * var(--amp) * 10deg))}
40%{transform:scaleY(1) rotate(calc(var(--s) * var(--amp) * -12deg))}
46%{transform:scaleY(1) rotate(calc(var(--s) * var(--amp) * 14deg))}
52%{transform:scaleY(1) rotate(calc(var(--s) * var(--amp) * -15deg))}
58%{transform:scaleY(1) rotate(calc(var(--s) * var(--amp) * 16deg))}
63%{transform:scaleY(.9) rotate(calc(var(--s) * 20deg))}
69%{transform:scaleY(.6) rotate(calc(var(--s) * 28deg))}
73%,100%{transform:scaleY(.3) rotate(0deg)}}

@keyframes sc-air-flip{0%,72%{opacity:0}74%,91%{opacity:1}94%,100%{opacity:0}}
@keyframes sc-tuck-flip{0%,14%{opacity:1}22%,70%{opacity:0}94%,100%{opacity:1}}
@keyframes sc-sc-flip{0%,7%{opacity:1}8%,97%{opacity:0}98%,100%{opacity:1}}
@keyframes sc-sh-flip{0%,7%{opacity:0}8%,15%{opacity:1}16%,91%{opacity:0}92%,97%{opacity:1}98%,100%{opacity:0}}
@keyframes sc-so-flip{0%,15%{opacity:0}16%,91%{opacity:1}92%,100%{opacity:0}}
@keyframes sc-huh-flip{
0%,28%{opacity:0;transform:scale(1.2,1)}
32%,56%{opacity:1;transform:scale(1.2,3)}
60%,74%{opacity:0;transform:scale(1.2,1)}
76%,90%{opacity:1;transform:scale(1.2,2.4)}
94%,100%{opacity:0;transform:scale(1.2,1)}}

/* ---------- glitch ---------- */
@keyframes sc-g-rgb{
0%{filter:none}
6%{filter:drop-shadow(4px 0 0 rgba(255,0,80,.9)) drop-shadow(-4px 0 0 rgba(0,240,255,.9))}
11%{filter:none}
16%{filter:drop-shadow(-7px 0 0 rgba(255,0,80,.9)) drop-shadow(7px 0 0 rgba(0,240,255,.9))}
21%{filter:none}
31%{filter:drop-shadow(5px 2px 0 rgba(255,0,80,.9)) drop-shadow(-5px -2px 0 rgba(0,240,255,.9))}
35%{filter:none}
41%{filter:drop-shadow(-9px 0 0 rgba(255,0,80,.9)) drop-shadow(9px 0 0 rgba(0,240,255,.9))}
44%{filter:none}
52%{filter:drop-shadow(6px -2px 0 rgba(255,0,80,.9)) drop-shadow(-6px 2px 0 rgba(0,240,255,.9))}
57%{filter:none}
60%{filter:drop-shadow(-8px 0 0 rgba(255,0,80,.9)) drop-shadow(8px 0 0 rgba(0,240,255,.9))}
64%{filter:none}
76%{filter:drop-shadow(5px 0 0 rgba(255,0,80,.9)) drop-shadow(-5px 0 0 rgba(0,240,255,.9))}
79%,100%{filter:none}}

@keyframes sc-g-jit{
0%,5%{transform:none}
6%{transform:translate(-4px,0) skewX(-8deg)}
9%{transform:translate(5px,1px) skewX(6deg)}
11%{transform:none}
16%{transform:translate(-6px,0) skewX(10deg)}
18%{transform:translate(3px,-1px) skewX(-4deg)}
21%{transform:none}
31%{transform:translate(6px,0) skewX(-10deg)}
34%{transform:translate(-3px,1px) skewX(4deg)}
36%{transform:none}
41%{transform:translate(-8px,0) skewX(12deg)}
43%{transform:translate(4px,0) skewX(-6deg)}
45%{transform:none}
52%{transform:translate(5px,-1px) skewX(-8deg)}
55%{transform:translate(-6px,1px) skewX(9deg)}
57%{transform:none}
60%{transform:translate(8px,0) skewX(-12deg)}
62%{transform:translate(-4px,0) skewX(5deg)}
64%{transform:none}
76%{transform:translate(-5px,0) skewX(7deg)}
78%{transform:translate(3px,1px) skewX(-3deg)}
80%,100%{transform:none}}

@keyframes sc-g-head{
0%{transform:translate(0,0) rotate(0deg)}
7%{transform:translate(2px,-3px) rotate(4deg)}
12%{transform:translate(0,0) rotate(0deg)}
17%{transform:translate(-2px,2px) rotate(-5deg)}
22%{transform:translate(0,0) rotate(0deg)}
42%{transform:translate(3px,-2px) rotate(6deg)}
46%{transform:translate(0,0) rotate(0deg)}
61%{transform:translate(-3px,3px) rotate(-6deg)}
65%{transform:translate(0,0) rotate(0deg)}
77%{transform:translate(2px,2px) rotate(3deg)}
80%,100%{transform:translate(0,0) rotate(0deg)}}

@keyframes sc-g-ant{
0%{transform:rotate(-38deg)}
6%{transform:rotate(18deg)}
9%{transform:rotate(-30deg)}
12%{transform:rotate(-38deg)}
17%{transform:rotate(30deg)}
20%{transform:rotate(-20deg)}
24%{transform:rotate(25deg)}
28%{transform:rotate(-38deg)}
33%{transform:rotate(15deg)}
37%{transform:rotate(-38deg)}
41%{transform:rotate(35deg)}
44%{transform:rotate(-10deg)}
47%{transform:rotate(40deg)}
52%{transform:rotate(-38deg)}
59%{transform:rotate(28deg)}
62%{transform:rotate(-25deg)}
66%{transform:rotate(10deg)}
70%,100%{transform:rotate(-38deg)}}

@keyframes sc-g-ear{
0%{transform:rotate(0deg)}
6%{transform:rotate(14deg)}
10%{transform:rotate(-6deg)}
17%{transform:rotate(16deg)}
22%{transform:rotate(0deg)}
41%{transform:rotate(14deg)}
45%{transform:rotate(0deg)}
59%{transform:rotate(12deg)}
63%,100%{transform:rotate(0deg)}}

@keyframes sc-g-tip{
0%{opacity:.5}
6%{opacity:1}
10%{opacity:.2}
14%{opacity:1}
20%{opacity:.2}
26%{opacity:1}
34%{opacity:.2}
42%{opacity:1}
50%{opacity:.2}
58%{opacity:1}
66%{opacity:.2}
70%{opacity:1}
74%,100%{opacity:.5}}

@keyframes sc-g-led{
0%{opacity:.25}
6%{opacity:1}
9%{opacity:.1}
12%{opacity:1}
17%{opacity:.1}
20%{opacity:1}
30%{opacity:.1}
34%{opacity:1}
40%{opacity:.1}
44%{opacity:1}
52%{opacity:.1}
56%{opacity:1}
62%{opacity:.1}
66%{opacity:1}
70%{opacity:.1}
74%,100%{opacity:.25}}

@keyframes sc-g-closed{
0%,6%{opacity:1}
7%,11%{opacity:0}
12%,16%{opacity:1}
17%,36%{opacity:0}
37%,40%{opacity:1}
41%,75%{opacity:0}
76%,100%{opacity:1}}

@keyframes sc-g-half{0%,24%{opacity:0}25%,32%{opacity:1}33%,100%{opacity:0}}

@keyframes sc-g-open{
0%,6%{opacity:0;transform:none}
7%,11%{opacity:1;transform:none}
12%,16%{opacity:0;transform:none}
17%,24%{opacity:1;transform:none}
25%,32%{opacity:0;transform:none}
33%,36%{opacity:1;transform:none}
37%,40%{opacity:0;transform:none}
41%,46%{opacity:1;transform:none}
47%,52%{opacity:0;transform:none}
53%,59%{opacity:1;transform:none}
63%{opacity:1;transform:scale(1.3,.07)}
68%{opacity:1;transform:scale(.06,.07)}
70%,100%{opacity:0;transform:scale(.06,.07)}}

@keyframes sc-g-x{0%,46%{opacity:0}47%,52%{opacity:1}53%,100%{opacity:0}}

@keyframes sc-g-noise{
0%,5%{opacity:0}
6%,12%{opacity:1}
13%,16%{opacity:0}
17%,26%{opacity:1}
27%,32%{opacity:0}
33%,37%{opacity:1}
38%,40%{opacity:0}
41%,58%{opacity:1}
59%,66%{opacity:.6}
67%,72%{opacity:1}
73%,100%{opacity:0}}

@keyframes sc-g-shift{
0%{transform:translateX(0)}
25%{transform:translateX(5px)}
50%{transform:translateX(-4px)}
75%{transform:translateX(3px)}}

@keyframes sc-g-flash{
0%,6%{opacity:0}
7%{opacity:.8}
9%,16%{opacity:0}
17%{opacity:.7}
19%,40%{opacity:0}
41%{opacity:.8}
43%,58%{opacity:0}
59%{opacity:.7}
61%,100%{opacity:0}}

/* ---------- awake ---------- */
@keyframes sc-aw-rig{
0%,10%{transform:rotate(0deg) translateY(0)}
15%{transform:rotate(0deg) translateY(-12px)}
22%{transform:rotate(0deg) translateY(0)}
72%{transform:rotate(-3deg) translateY(0)}
76%{transform:rotate(3deg) translateY(0)}
80%{transform:rotate(-2deg) translateY(0)}
84%,100%{transform:rotate(0deg) translateY(0)}}

@keyframes sc-aw-body{
0%,8%{transform:translateY(0) rotate(0deg)}
20%,50%{transform:translateY(-34px) rotate(0deg)}
56%,68%{transform:translateY(-30px) rotate(11deg)}
76%,100%{transform:translateY(-34px) rotate(0deg)}}

@keyframes sc-aw-head{
0%{transform:translate(0,0) rotate(0deg)}
6%{transform:translate(0,-6px) rotate(-6deg)}
10%{transform:translate(0,-4px) rotate(3deg)}
20%,26%{transform:translate(8px,-52px) rotate(0deg)}
32%,44%{transform:translate(4px,-60px) rotate(-16deg)}
50%{transform:translate(8px,-52px) rotate(0deg)}
56%,68%{transform:translate(14px,-36px) rotate(10deg)}
76%,100%{transform:translate(8px,-52px) rotate(0deg)}}

@keyframes sc-aw-rear{0%,8%{transform:scaleY(.3)}20%,100%{transform:scaleY(1)}}
@keyframes sc-aw-front{
0%,8%{transform:scaleY(.3) translateX(0)}
20%,50%{transform:scaleY(1) translateX(0)}
56%,68%{transform:scaleY(.75) translateX(14px)}
76%,100%{transform:scaleY(1) translateX(0)}}
@keyframes sc-wave{
0%,100%{transform:rotate(0deg)}
20%,60%{transform:rotate(-50deg)}
40%,80%{transform:rotate(-72deg)}}
@keyframes sc-aw-tuck{0%,8%{opacity:1}20%,100%{opacity:0}}
@keyframes sc-aw-brow{0%,8%{transform:translateY(0)}12%,100%{transform:translateY(-3px)}}
@keyframes sc-aw-sc{0%,3%{opacity:1}4%,25%{opacity:0}26%,47%{opacity:1}48%,100%{opacity:0}}
@keyframes sc-aw-sh{0%,3%{opacity:0}4%,9%{opacity:1}10%,100%{opacity:0}}
@keyframes sc-aw-so{0%,9%{opacity:0}10%,25%{opacity:1}26%,47%{opacity:0}48%,100%{opacity:1}}
@keyframes sc-yawn{
0%,28%{opacity:0;transform:scale(1.2,1)}
32%,44%{opacity:1;transform:scale(1.4,3.2)}
48%,100%{opacity:0;transform:scale(1.2,1)}}
@keyframes sc-ant-aw{
0%,8%{transform:rotate(-38deg)}
20%{transform:rotate(10deg)}
28%{transform:rotate(-6deg)}
36%,100%{transform:rotate(0deg)}}
@keyframes sc-tip-aw{0%,8%{opacity:.5}20%,100%{opacity:1}}
@keyframes sc-aw-led{from{opacity:.25}to{opacity:1}}
@keyframes sc-aw-flash{0%,8%{opacity:0}10%{opacity:.7}16%,100%{opacity:0}}
@keyframes sc-aw-scan{
0%,8%{opacity:0;transform:translateY(0)}
9%{opacity:1;transform:translateY(0)}
18%{opacity:1;transform:translateY(38px)}
19%,100%{opacity:0;transform:translateY(38px)}}
@keyframes sc-bpop{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:scale(1)}}
@keyframes sc-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}

// @media (prefers-reduced-motion:reduce){
// .sc,.sc *{animation:none!important}
// .sc-asleep .sc-zzz text{opacity:1}
// .sc-awake .sc-bubble{opacity:1}
// .sc-awake .sc-led,.sc-awake .sc-tip{opacity:1}
// }
// `;