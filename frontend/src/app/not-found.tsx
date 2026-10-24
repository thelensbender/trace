"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const EYES = [
  { cx: 112, cy: 86, r: 11, pr: 5, max: 6 },
  { cx: 146, cy: 82, r: 14, pr: 6, max: 8 },
];
const TILT = (10 * Math.PI) / 180;

export default function NotFound() {
  const whiteRefs = useRef<(SVGCircleElement | null)[]>([]);
  const pupilRefs = useRef<(SVGCircleElement | null)[]>([]);
  const [wiggle, setWiggle] = useState(0);
  const [mouth, setMouth] = useState<{
    id: number;
    mx: number;
    my: number;
    mr: number;
    msx: number;
    msy: number;
  } | null>(null);

  useEffect(() => {
    // vx, vy: unit direction in screen space; f: 0 to 1 of max travel
    const place = (i: number, vx: number, vy: number, f: number) => {
      const el = pupilRefs.current[i];
      if (!el) return;
      // undo the group's -10deg rotation so "up" on screen stays up
      const lx = vx * Math.cos(TILT) - vy * Math.sin(TILT);
      const ly = vx * Math.sin(TILT) + vy * Math.cos(TILT);
      const d = EYES[i].max * f;
      el.style.transform = `translate(${lx * d}px, ${ly * d}px)`;
    };

    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    let interval: ReturnType<typeof setInterval> | undefined;

    const onMove = (e: MouseEvent) => {
      EYES.forEach((_, i) => {
        const white = whiteRefs.current[i];
        if (!white) return;
        const rect = white.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        const dist = Math.hypot(dx, dy);
        const f = Math.min(1, dist / 150); // full travel once cursor is 150px+ away
        place(i, dist ? dx / dist : 0, dist ? dy / dist : 0, f);
      });
    };

    const onTouch = () => setWiggle((w) => w + 1);

    if (fine) {
      window.addEventListener("mousemove", onMove);
    } else {
      interval = setInterval(() => {
        EYES.forEach((_, i) => {
          const a = Math.random() * Math.PI * 2;
          place(i, Math.cos(a), Math.sin(a), 0.4 + Math.random() * 0.6);
        });
      }, 1000);
    }
    window.addEventListener("touchstart", onTouch, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchstart", onTouch);
      if (interval) clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const rand = (range: number) => (Math.random() * 2 - 1) * range;
    let id = 0;
    let timer: ReturnType<typeof setTimeout>;

    const schedule = () => {
      timer = setTimeout(
        () => {
          const s = 0.8 + Math.random() * 0.45; // 0.8 to 1.25
          id += 1;
          setMouth({
            id,
            mx: rand(4),
            my: rand(4),
            mr: rand(8),
            msx: s,
            msy: 1 / s,
          });
          schedule();
        },
        2000 + Math.random() * 6000,
      ); // 2 to 8 seconds
    };

    schedule();
    return () => clearTimeout(timer);
  }, []);

  const wiggleClass = wiggle > 0 ? "trace-wiggle" : undefined;
  return (
    <div className="flex flex-col items-center justify-center w-full gap-5 px-10 select-none">
      <div className="flex flex-col items-center w-full">
        {/* SVG Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 240 200"
          fill="none"
          role="img"
          className="trace-pop h-auto w-full max-w-80"
          aria-label="A confused map pin with googly eyes that has lost its way"
        >
          {/* trail */}
          <path
            d="M16 184 C46 196 78 156 52 142 C26 128 24 172 70 174 C92 175 100 168 106 164"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1 10"
            opacity="0.55"
          />
          {/* shadow (shrinks as the pin swells) */}
          <ellipse
            className="trace-breathe-shadow"
            cx="128"
            cy="172"
            rx="32"
            ry="6"
            fill="currentColor"
            opacity="0.15"
          />
          {/* pin: outer g keeps the tilt, inner g breathes */}
          <g transform="rotate(-10 128 100)">
            <g className="trace-breathe-pin">
              <path
                d="M128 160 C128 160 86 120 86 88 A42 42 0 1 1 170 88 C170 120 128 160 128 160Z"
                fill="#4F46E5"
              />
              {EYES.map((eye, i) => (
                <g key={i}>
                  <circle
                    ref={(el) => {
                      whiteRefs.current[i] = el;
                    }}
                    cx={eye.cx}
                    cy={eye.cy}
                    r={eye.r}
                    fill="#fff"
                  />
                  <circle
                    ref={(el) => {
                      pupilRefs.current[i] = el;
                    }}
                    cx={eye.cx}
                    cy={eye.cy}
                    r={eye.pr}
                    fill="#1e1b4b"
                    className="transition-transform duration-150 ease-out"
                  />
                </g>
              ))}
              {/* Mouth */}
              <g
                key={mouth?.id ?? 0}
                className={mouth ? "trace-mouth" : undefined}
                style={
                  mouth
                    ? ({
                        "--msx": mouth.msx,
                        "--msy": mouth.msy,
                        "--mx": `${mouth.mx}px`,
                        "--my": `${mouth.my}px`,
                        "--mr": `${mouth.mr}deg`,
                      } as React.CSSProperties)
                    : undefined
                }
              >
                <path
                  d="M110 114 q6 -7 12 0 t12 0 t12 0"
                  stroke="#fff"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          </g>
          {/* question marks: outer g keeps position, inner g wiggles */}
          <g stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" fill="none">
            <g transform="translate(184 28) rotate(14)">
              <g key={`a${wiggle}`} className={wiggleClass}>
                <path d="M0 8 a8 8 0 1 1 11 7 c-4 2 -4 4 -4 8" />
                <circle cx="7" cy="31" r="1" fill="#4F46E5" />
              </g>
            </g>
            <g transform="translate(60 40) rotate(-16) scale(0.75)">
              <g
                key={`b${wiggle}`}
                className={wiggleClass}
                style={{ animationDelay: "100ms" }}
              >
                <path d="M0 8 a8 8 0 1 1 11 7 c-4 2 -4 4 -4 8" />
                <circle cx="7" cy="31" r="1" fill="#4F46E5" />
              </g>
            </g>
          </g>
        </svg>
        <div className="flex flex-col items-center w-full gap-2">
          <h1 className="text-6xl lg:text-7xl text-brand font-bold">404</h1>
          <div className="flex flex-col items-center">
            <p className="font-bold lg:text-lg">
              Looks like you took a wrong turn
            </p>
            <p className="text-brand text-sm lg:text-base font-bold">
              Trace your way back
            </p>
          </div>
          <p className="text-sm lg:text-base text-muted text-center">
            This page doesn&apos;t exist or has moved. Let&apos;s get you back
            on route.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Link
          href="/map"
          className={`flex items-center justify-center w-full cursor-pointer bg-brand rounded-full px-10 lg:px-15 py-3 lg:py-4 text-white font-semibold text-sm lg:text-base transition-all duration-150 hover:bg-brandHover active:scale-85`}
        >
          Open live map
        </Link>

        <Link
          href="/"
          className={`flex items-center justify-center w-full cursor-pointer bg-[#e9edfe] rounded-full px-10 lg:px-15 py-3 lg:py-4 text-brand font-semibold text-sm lg:text-base transition-all duration-150 hover:bg-[#d2d0f3] active:scale-85`}
        >
          Go back home
        </Link>
      </div>
    </div>
  );
}
