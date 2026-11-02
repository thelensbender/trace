"use client";

export type SleepyMood = "asleep" | "stir" | "awake";

// asleep = snoring. stir = one tap (tries to wake, dozes off again).
// awake = rubs eyes, yawns, waves. Change nudge on every tap so "stir" replays.
export default function SleepyCharacter({
  mood,
  nudge = 0,
  className = "",
}: {
  mood: SleepyMood;
  nudge?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label="A sleepy blob wearing a nightcap"
      className={`sc sc-${mood} ${className}`}
    >
      <style>{CSS}</style>
      <ellipse className="sc-shadow" cx="120" cy="216" rx="64" ry="8" />
      <g key={`${mood}-${nudge}`} className="sc-rig">
      <g className="sc-body">
      <ellipse cx="120" cy="140" rx="72" ry="70" fill="#4F46E5"/>
      <ellipse cx="120" cy="178" rx="38" ry="26" fill="#8B85F5"/>
      <path d="M126 46 C176 34 202 66 196 100" fill="none" stroke="#FBBF24" strokeWidth="18" strokeLinecap="round"/>
      <circle cx="196" cy="106" r="11" fill="#fff"/>
      <path d="M62 104 C64 56 100 40 124 42 C158 44 180 76 180 104 Z" fill="#FBBF24"/>
      <rect x="56" y="98" width="128" height="18" rx="9" fill="#fff"/>
      <circle cx="80" cy="152" r="7" fill="#F9A8D4" fillOpacity=".65"/>
      <circle cx="160" cy="152" r="7" fill="#F9A8D4" fillOpacity=".65"/>
      <g className="sc-closed"><path d="M84 132 Q95 142 106 132"/><path d="M134 132 Q145 142 156 132"/></g>
      <g className="sc-half"><path d="M84 132 A11 11 0 0 0 106 132 Z" fill="#fff"/><circle cx="96" cy="136" r="4" fill="#12121A"/><path d="M83 132 H107" stroke="#12121A" strokeWidth="4" strokeLinecap="round"/><path d="M134 132 A11 11 0 0 0 156 132 Z" fill="#fff"/><circle cx="146" cy="136" r="4" fill="#12121A"/><path d="M133 132 H157" stroke="#12121A" strokeWidth="4" strokeLinecap="round"/></g>
      <g className="sc-open"><circle cx="95" cy="132" r="11" fill="#fff"/><circle cx="97" cy="134" r="5.5" fill="#12121A"/><circle cx="145" cy="132" r="11" fill="#fff"/><circle cx="147" cy="134" r="5.5" fill="#12121A"/></g>
      <ellipse className="sc-mouth" cx="120" cy="148" rx="6" ry="4" fill="#12121A"/>
      <path className="sc-smile" d="M108 146 Q120 158 132 146" fill="none" stroke="#12121A" strokeWidth="4" strokeLinecap="round"/>
      <circle className="sc-drool" cx="127" cy="154" r="6" fill="#fff" fillOpacity=".75"/>
      </g>
      <ellipse className="sc-arm sc-armL" cx="52" cy="152" rx="12" ry="22" fill="#4338CA"/>
      <ellipse className="sc-arm sc-armR" cx="188" cy="152" rx="12" ry="22" fill="#4338CA"/>
      <g className="sc-zzz"><text x="198" y="70" fontSize="16">z</text><text x="210" y="48" fontSize="20">Z</text><text x="218" y="22" fontSize="24">Z</text></g>
      </g>
    </svg>
  );
}

const CSS = `
.sc{overflow:visible;display:block}
.sc *{transform-box:fill-box}
.sc-rig,.sc-body{transform-origin:50% 100%}
.sc-shadow{fill:rgba(0,0,0,.15)}
.sc-closed path{fill:none;stroke:#12121A;stroke-width:5;stroke-linecap:round}
.sc-half,.sc-open,.sc-smile{opacity:0}
.sc-arm{transform-origin:50% 0}
.sc-body{animation:sc-breathe 3.4s ease-in-out infinite}
.sc-drool{transform-origin:50% 0;animation:sc-drool 3.4s ease-in-out infinite}
.sc-zzz text{fill:#818CF8;font-weight:800;opacity:0;animation:sc-z 2.6s ease-in-out infinite}
.sc-zzz text:nth-child(2){animation-delay:.8s}
.sc-zzz text:nth-child(3){animation-delay:1.6s}
.sc-stir .sc-rig{animation:sc-jolt 1.3s ease-out both}
.sc-stir .sc-closed{animation:sc-sc 1.3s linear both}
.sc-stir .sc-half{animation:sc-sh 1.3s linear both}
.sc-stir .sc-open{animation:sc-so 1.3s linear both}
.sc-stir .sc-mouth{transform-origin:50% 50%;animation:sc-huh 1.3s both}
.sc-awake .sc-zzz,.sc-awake .sc-drool{display:none}
.sc-awake .sc-body{animation:none}
.sc-awake .sc-rig{animation:sc-pop .5s ease-out both}
.sc-awake .sc-closed,.sc-awake .sc-mouth{opacity:0}
.sc-awake .sc-open,.sc-awake .sc-smile{opacity:1}
.sc-awake .sc-closed{animation:sc-ac .8s both}
.sc-awake .sc-half{animation:sc-ah .8s both}
.sc-awake .sc-open{animation:sc-ao .8s both}
.sc-awake .sc-mouth{transform-origin:50% 50%;animation:sc-yawn 1.5s 1.7s both}
.sc-awake .sc-smile{animation:sc-smile .3s 3.2s both}
.sc-awake .sc-armL{animation:sc-aL 3.4s ease-in-out both}
.sc-awake .sc-armR{animation:sc-aR 3.4s ease-in-out both,sc-wave 1.2s ease-in-out 3.4s infinite}
@keyframes sc-breathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,1.045)}}
@keyframes sc-drool{0%,100%{transform:scale(.35)}50%{transform:scale(1)}}
@keyframes sc-z{0%{opacity:0;transform:translate(0,6px)}30%{opacity:1}100%{opacity:0;transform:translate(6px,-14px)}}
@keyframes sc-jolt{0%{transform:none}12%{transform:translate(0,-14px) rotate(-4deg)}30%{transform:translate(0,-4px) rotate(3deg)}55%{transform:translate(0,-8px) rotate(-2deg)}100%{transform:none}}
@keyframes sc-sc{0%,10%{opacity:1}12%,72%{opacity:0}76%,100%{opacity:1}}
@keyframes sc-sh{0%,11%{opacity:0}12%,30%{opacity:1}31%,58%{opacity:0}59%,72%{opacity:1}73%,100%{opacity:0}}
@keyframes sc-so{0%,30%{opacity:0}31%,58%{opacity:1}59%,100%{opacity:0}}
@keyframes sc-huh{0%,100%{transform:scale(1)}30%,55%{transform:scale(1.6,2.4)}}
@keyframes sc-pop{0%{transform:none}25%{transform:translateY(-16px)}100%{transform:none}}
@keyframes sc-ac{0%{opacity:1}12%,100%{opacity:0}}
@keyframes sc-ah{0%{opacity:0}12%,74%{opacity:1}75%,100%{opacity:0}}
@keyframes sc-ao{0%,74%{opacity:0}75%,100%{opacity:1}}
@keyframes sc-yawn{0%{opacity:1;transform:scale(1)}30%,70%{opacity:1;transform:scale(2.4,5)}95%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1)}}
@keyframes sc-smile{from{opacity:0}to{opacity:1}}
@keyframes sc-aL{0%{transform:none}15%{transform:translate(40px,-20px)}22%{transform:translate(36px,-20px)}29%{transform:translate(42px,-18px)}36%{transform:translate(37px,-20px)}46%{transform:none}58%,80%{transform:translate(-6px,-44px)}92%,100%{transform:none}}
@keyframes sc-aR{0%{transform:none}15%{transform:translate(-40px,-20px)}22%{transform:translate(-36px,-20px)}29%{transform:translate(-42px,-18px)}36%{transform:translate(-37px,-20px)}46%{transform:none}58%,80%{transform:translate(6px,-44px)}92%,100%{transform:none}}
@keyframes sc-wave{0%,100%{transform:rotate(0)}50%{transform:rotate(-32deg)}}
@media (prefers-reduced-motion:reduce){.sc *{animation:none!important}.sc-zzz text{opacity:1}}
`;