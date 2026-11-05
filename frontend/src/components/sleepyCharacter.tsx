"use client";

import type { CSSProperties } from "react";

export type SleepyMood = "asleep" | "stir" | "awake";

// How long each animation runs, so the screen that uses him can time things.
export const STIR_MS = 5200; // one poke: tries to stand, wobbles, falls
export const AWAKE_MS = 4200; // waking sequence, until "Hello!" has popped up

// asleep = on his belly, snoring, snot bubble.
// stir   = one poke: tries to stand, wobbles, spins his eyes, then either
//          flops on his belly or tumbles onto his back (random per poke).
// awake  = stands up, yawns, stretches, says hello and keeps wagging.
// Change `nudge` on every poke so "stir" replays with new random values.

// Cheap deterministic "random" from the poke number, so every render agrees.
function rnd(n: number, salt: number) {
  const x = Math.sin(n * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

// Where he is after poke number n: alternates sides, random distance.
function spot(n: number) {
  if (n <= 0) return 0;
  return Math.round((n % 2 === 0 ? -1 : 1) * (18 + rnd(n, 1) * 32));
}

const TORSO =
  "M88 188 C84 166 112 154 150 154 C188 154 216 164 218 186 C220 208 198 216 150 216 C112 216 92 210 88 188Z";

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
      aria-label="A goofy sleepy pup in a nightcap"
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
        <clipPath id="sc-clip-torso">
          <path d={TORSO} />
        </clipPath>
      </defs>

      <g key={`${mood}-${nudge}`} className="sc-area">
        <ellipse cx="160" cy="219" rx="104" ry="9" fill="url(#sc-g-shadow)" />

        <g className="sc-puff">
          <circle cx="104" cy="210" r="11" />
          <circle cx="122" cy="214" r="8" />
          <circle cx="206" cy="212" r="9" />
          <circle cx="222" cy="214" r="7" />
        </g>
        <g className="sc-puff2">
          <circle cx="104" cy="210" r="11" />
          <circle cx="122" cy="214" r="8" />
          <circle cx="206" cy="212" r="9" />
          <circle cx="222" cy="214" r="7" />
        </g>

        <g className="sc-rig">
          <g className="sc-flip">
            {/* legs that kick in the air when he is on his back */}
            <g className="sc-air">
              <g className="sc-al">
                <path d="M94 204 L114 204 C114 226 113 238 113 244 Q113 252 104 252 Q95 252 95 244 C95 238 94 226 94 204Z" fill="url(#sc-g-dark)" />
                <ellipse cx="104" cy="246" rx="11.5" ry="6.5" fill="url(#sc-g-light)" />
              </g>
              <g className="sc-al">
                <path d="M118 204 L138 204 C138 226 137 238 137 244 Q137 252 128 252 Q119 252 119 244 C119 238 118 226 118 204Z" fill="url(#sc-g-body)" />
                <ellipse cx="128" cy="246" rx="11.5" ry="6.5" fill="url(#sc-g-light)" />
              </g>
              <g className="sc-al">
                <path d="M164 204 L184 204 C184 226 183 238 183 244 Q183 252 174 252 Q165 252 165 244 C165 238 164 226 164 204Z" fill="url(#sc-g-dark)" />
                <ellipse cx="174" cy="246" rx="11.5" ry="6.5" fill="url(#sc-g-light)" />
              </g>
              <g className="sc-al">
                <path d="M188 204 L208 204 C208 226 207 238 207 244 Q207 252 198 252 Q189 252 189 244 C189 238 188 226 188 204Z" fill="url(#sc-g-body)" />
                <ellipse cx="198" cy="246" rx="11.5" ry="6.5" fill="url(#sc-g-light)" />
              </g>
            </g>

            {/* standing legs, squashed away while he lies down */}
            <g className="sc-legs">
              <g className="sc-leg sc-leg-bl">
                <path d="M98 170 L118 170 C118 190 117 200 117 206 Q117 216 108 216 Q99 216 99 206 C99 200 98 190 98 170Z" fill="url(#sc-g-dark)" />
                <ellipse cx="108" cy="211" rx="11.5" ry="6.5" fill="url(#sc-g-light)" />
              </g>
              <g className="sc-leg sc-leg-br">
                <path d="M120 170 L140 170 C140 190 139 200 139 206 Q139 216 130 216 Q121 216 121 206 C121 200 120 190 120 170Z" fill="url(#sc-g-body)" />
                <ellipse cx="130" cy="211" rx="11.5" ry="6.5" fill="url(#sc-g-light)" />
              </g>
              <g className="sc-leg sc-leg-fl">
                <path d="M176 170 L196 170 C196 190 195 200 195 206 Q195 216 186 216 Q177 216 177 206 C177 200 176 190 176 170Z" fill="url(#sc-g-dark)" />
                <ellipse cx="186" cy="211" rx="11.5" ry="6.5" fill="url(#sc-g-light)" />
              </g>
              <g className="sc-leg sc-leg-fn">
                <path d="M196 170 L216 170 C216 190 215 200 215 206 Q215 216 206 216 Q197 216 197 206 C197 200 196 190 196 170Z" fill="url(#sc-g-body)" />
                <ellipse cx="206" cy="211" rx="11.5" ry="6.5" fill="url(#sc-g-light)" />
              </g>
            </g>

            <g className="sc-body">
              <g className="sc-tail">
                <path d="M92 180 C68 184 56 154 72 136" fill="none" stroke="#4F46E5" strokeWidth="15" strokeLinecap="round" />
                <circle cx="72" cy="136" r="8.5" fill="#C7D2FE" />
              </g>
              <path d={TORSO} fill="url(#sc-g-body)" />
              <g clipPath="url(#sc-clip-torso)">
                <ellipse cx="150" cy="212" rx="56" ry="13" fill="url(#sc-g-light)" />
                <path d="M112 160 C128 152 160 154 164 168 C168 184 140 188 122 182 C108 178 104 166 112 160Z" fill="#4338CA" fillOpacity=".7" />
                <path d="M100 166 C124 154 176 152 206 166" fill="none" stroke="#8B93FF" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" />
              </g>
              {/* folded hind leg, only visible while he lies down */}
              <g className="sc-tuck">
                <ellipse cx="116" cy="194" rx="27" ry="19" fill="url(#sc-g-dark)" />
                <ellipse cx="114" cy="188" rx="19" ry="10" fill="#6D69F2" fillOpacity=".25" />
                <ellipse cx="140" cy="210" rx="17" ry="7" fill="url(#sc-g-light)" />
              </g>
            </g>

            <g className="sc-head">
              <g className="sc-captail">
                <path d="M208 146 C186 138 166 152 162 178" fill="none" stroke="#FBBF24" strokeWidth="17" strokeLinecap="round" />
                <circle cx="162" cy="182" r="10" fill="#F8FAFC" />
              </g>

              <ellipse cx="228" cy="182" rx="34" ry="31" fill="url(#sc-g-body)" />
              <path d="M206 168 C214 158 232 155 246 160" fill="none" stroke="#8B93FF" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="255" cy="196" rx="21" ry="14" fill="url(#sc-g-light)" />
              <ellipse cx="228" cy="201" rx="7" ry="4.5" fill="#F9A8D4" fillOpacity=".7" />
              <ellipse cx="272" cy="189" rx="7" ry="5.5" fill="#1E1B4B" />
              <ellipse cx="270" cy="187" rx="2.6" ry="1.5" fill="#fff" fillOpacity=".55" />
              <path d="M241 204 Q252 212 266 203" fill="none" stroke="#312E81" strokeWidth="2.6" strokeLinecap="round" />
              <ellipse className="sc-mouth" cx="254" cy="206" rx="9" ry="2.5" fill="#1E1B4B" />

              {/* front paws under his chin */}
              <g className="sc-fpaws">
                <ellipse cx="248" cy="210" rx="16" ry="7" fill="url(#sc-g-light)" />
                <ellipse cx="270" cy="211" rx="15" ry="6.5" fill="url(#sc-g-light)" />
                <path d="M244 205 V210 M251 204 V209 M266 206 V211 M273 206 V211" fill="none" stroke="#A5B4FC" strokeWidth="1.6" strokeLinecap="round" />
              </g>

              <g className="sc-tongue">
                <path d="M250 206 Q249 219 257 218 Q265 216 262 205Z" fill="#F472B6" />
                <path d="M256 208 V214" fill="none" stroke="#DB2777" strokeWidth="1.5" strokeLinecap="round" />
              </g>

              <g className="sc-closed">
                <path d="M212 181 Q222 190 232 181" />
                <path d="M236 181 Q246 190 256 181" />
              </g>
              <g className="sc-half">
                <path d="M212 180 A10 10 0 0 0 232 180Z" fill="#fff" />
                <circle cx="222" cy="184" r="4" fill="#1E1B4B" />
                <path d="M211 180H233" fill="none" stroke="#1E1B4B" strokeWidth="4" strokeLinecap="round" />
                <path d="M236 180 A10 10 0 0 0 256 180Z" fill="#fff" />
                <circle cx="246" cy="184" r="4" fill="#1E1B4B" />
                <path d="M235 180H257" fill="none" stroke="#1E1B4B" strokeWidth="4" strokeLinecap="round" />
              </g>
              <g className="sc-open">
                <circle cx="222" cy="181" r="10.5" fill="#fff" />
                <circle cx="246" cy="181" r="10.5" fill="#fff" />
                <g className="sc-orb sc-orbL">
                  <circle cx="226" cy="181" r="5.4" fill="#1E1B4B" />
                  <circle cx="227.6" cy="179.2" r="1.8" fill="#fff" />
                </g>
                <g className="sc-orb sc-orbR">
                  <circle cx="250" cy="181" r="5.4" fill="#1E1B4B" />
                  <circle cx="251.6" cy="179.2" r="1.8" fill="#fff" />
                </g>
              </g>
              <g className="sc-brow">
                <path d="M212 168 Q221 164 230 168" />
                <path d="M237 167 Q246 163 255 167" />
              </g>

              <circle className="sc-snot" cx="283" cy="188" r="9" fill="#fff" fillOpacity=".55" stroke="#fff" strokeOpacity=".9" strokeWidth="1.5" />

              {/* floppy ear */}
              <g className="sc-ear">
                <path d="M200 160 C184 168 182 200 196 216 C210 214 220 192 218 166Z" fill="url(#sc-g-dark)" />
                <path d="M199 172 C192 180 191 198 197 208 C205 202 209 188 207 174Z" fill="#F9A8D4" fillOpacity=".5" />
              </g>

              {/* nightcap */}
              <path d="M200 162 C196 134 226 122 248 138 C260 148 258 158 256 164 Q228 146 200 162Z" fill="#FBBF24" />
              <path d="M214 134 C222 140 224 150 222 156" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
              <path d="M232 130 C240 138 242 148 240 154" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
              <path d="M200 164 Q228 146 256 164" fill="none" stroke="#F8FAFC" strokeWidth="9" strokeLinecap="round" />
            </g>
          </g>

          <g className="sc-zzz">
            <text x="268" y="132" fontSize="16">z</text>
            <text x="282" y="108" fontSize="20">Z</text>
            <text x="298" y="80" fontSize="24">Z</text>
          </g>
        </g>

        {/* dizzy stars circling his head while he wobbles */}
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

.sc-rig,.sc-flip,.sc-body,.sc-head,.sc-tail,.sc-ear,.sc-captail,.sc-orb,.sc-snot,.sc-bubble{transform-box:view-box}
.sc-rig{transform-origin:160px 216px}
.sc-flip{transform-origin:150px 186px}
.sc-body{transform-origin:150px 216px}
.sc-head{transform-origin:204px 190px}
.sc-tail{transform-origin:92px 180px}
.sc-ear{transform-origin:204px 160px}
.sc-captail{transform-origin:208px 146px}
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
.sc-closed path{fill:none;stroke:#1E1B4B;stroke-width:4.5;stroke-linecap:round}
.sc-brow path{fill:none;stroke:#312E81;stroke-width:4;stroke-linecap:round}
.sc-half,.sc-open{opacity:0}
.sc-zzz text{fill:#818CF8;font-weight:800;opacity:0}

/* ---------- asleep ---------- */
.sc-asleep .sc-body{animation:sc-breathe 3.4s ease-in-out infinite}
.sc-asleep .sc-snot{animation:sc-snot 3.4s ease-in-out infinite}
.sc-asleep .sc-captail{animation:sc-capsway 3.4s ease-in-out infinite}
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
.sc-stir .sc-captail{animation:sc-capflap .4s ease-in-out 1.5s 8 alternate both}
.sc-stir .sc-orbL{animation:sc-orbit .5s linear 1.6s 3 both}
.sc-stir .sc-orbR{animation:sc-orbit .5s linear 1.6s 3 reverse both}

/* ---------- stir: flop onto his belly ---------- */
.sc-stir.sc-v-flop .sc-rig{animation:sc-rig-flop 5.2s ease-in-out both}
.sc-stir.sc-v-flop .sc-body{animation:sc-body-flop 5.2s ease-in-out both}
.sc-stir.sc-v-flop .sc-head{animation:sc-head-flop 5.2s ease-in-out both}
.sc-stir.sc-v-flop .sc-leg{animation:sc-leg-flop 5.2s ease-in-out both}
.sc-stir.sc-v-flop .sc-tuck,.sc-stir.sc-v-flop .sc-fpaws{animation:sc-tuck-flop 5.2s linear both}
.sc-stir.sc-v-flop .sc-closed{animation:sc-sc-flop 5.2s linear both}
.sc-stir.sc-v-flop .sc-half{animation:sc-sh-flop 5.2s linear both}
.sc-stir.sc-v-flop .sc-open{animation:sc-so-flop 5.2s linear both}
.sc-stir.sc-v-flop .sc-mouth{animation:sc-huh-flop 5.2s both}
.sc-stir.sc-v-flop .sc-puff{animation:sc-puff .6s ease-out 4s forwards}

/* ---------- stir: tumble onto his back, kick, roll over ---------- */
.sc-stir.sc-v-flip .sc-rig{animation:sc-rig-flip 5.2s ease-in-out both}
.sc-stir.sc-v-flip .sc-flip{animation:sc-flip 5.2s ease-in-out both}
.sc-stir.sc-v-flip .sc-body{animation:sc-body-flip 5.2s ease-in-out both}
.sc-stir.sc-v-flip .sc-head{animation:sc-head-flip 5.2s ease-in-out both}
.sc-stir.sc-v-flip .sc-leg{animation:sc-leg-flip 5.2s ease-in-out both}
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

/* ---------- awake: stands, yawns, stretches, says hello ---------- */
.sc-awake .sc-body{transform:translateY(-34px);animation:sc-aw-body 4.2s ease-in-out both}
.sc-awake .sc-head{transform:translate(8px,-52px);animation:sc-aw-head 4.2s ease-in-out both}
.sc-awake .sc-rig{animation:sc-aw-rig 4.2s ease-in-out both}
.sc-awake .sc-leg{transform:scaleY(1);animation:sc-aw-rear 4.2s ease-in-out both}
.sc-awake .sc-leg-fl{animation:sc-aw-front 4.2s ease-in-out both}
.sc-awake .sc-leg-fn{animation:sc-aw-front 4.2s ease-in-out both,sc-wave 2.4s ease-in-out 4.2s infinite}
.sc-awake .sc-tuck,.sc-awake .sc-fpaws{opacity:0;animation:sc-aw-tuck 4.2s linear both}
.sc-awake .sc-tail{animation:sc-wag .45s ease-in-out infinite alternate}
.sc-awake .sc-ear{animation:sc-ear .5s ease-in-out infinite alternate}
.sc-awake .sc-captail{animation:sc-capsway 1.6s ease-in-out infinite}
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
@keyframes sc-capsway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes sc-earsway{0%,100%{transform:rotate(0deg)}50%{transform:rotate(-2deg)}}
@keyframes sc-ear{from{transform:rotate(-6deg)}to{transform:rotate(12deg)}}
@keyframes sc-capflap{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}
@keyframes sc-wag{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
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
32%,44%{opacity:1;transform:scale(1.4,5)}
48%,100%{opacity:0;transform:scale(1.2,1)}}
@keyframes sc-bpop{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:scale(1)}}
@keyframes sc-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}

// @media (prefers-reduced-motion:reduce){
// .sc *{animation:none!important}
// .sc-asleep .sc-zzz text{opacity:1}
// }
// `;