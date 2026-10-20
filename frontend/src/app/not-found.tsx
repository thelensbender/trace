import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center w-full gap-5 px-10">
      <div className="flex flex-col items-center w-full">
        {/* SVG Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 240 200"
          fill="none"
          role="img"
          className="w-80"
          aria-label="A confused map pin with googly eyes that has lost its way"
        >
          {/* <!-- goofy looping trail --> */}
          <path
            d="M16 184 C46 196 78 156 52 142 C26 128 24 172 70 174 C92 175 100 168 106 164"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1 10"
            opacity="0.55"
          />
          {/* <!-- shadow --> */}
          <ellipse
            cx="128"
            cy="172"
            rx="32"
            ry="6"
            fill="currentColor"
            opacity="0.15"
          />
          {/* <!-- pin, tilted --> */}
          <g transform="rotate(-10 128 100)">
            <path
              d="M128 160 C128 160 86 120 86 88 A42 42 0 1 1 170 88 C170 120 128 160 128 160Z"
              fill="#4F46E5"
            />
            {/* <!-- googly eyes --> */}
            <circle cx="112" cy="86" r="11" fill="#fff" />
            <circle cx="146" cy="82" r="14" fill="#fff" />
            <circle cx="116" cy="91" r="5" fill="#1e1b4b" />
            <circle cx="140" cy="76" r="6" fill="#1e1b4b" />
            {/* <!-- wobbly worried mouth --> */}
            <path
              d="M110 114 q6 -7 12 0 t12 0 t12 0"
              stroke="#fff"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          {/* <!-- floating question marks --> */}
          <g stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" fill="none">
            <g transform="translate(184 28) rotate(14)">
              <path d="M0 8 a8 8 0 1 1 11 7 c-4 2 -4 4 -4 8" />
              <circle cx="7" cy="31" r="1" fill="#4F46E5" />
            </g>
            <g transform="translate(60 40) rotate(-16) scale(0.75)">
              <path d="M0 8 a8 8 0 1 1 11 7 c-4 2 -4 4 -4 8" />
              <circle cx="7" cy="31" r="1" fill="#4F46E5" />
            </g>
          </g>
        </svg>
        <div className="flex flex-col items-center w-full gap-2">
          <h1 className="text-6xl lg:text-7xl text-brand font-bold">404</h1>
          <div className="flex flex-col items-center">
            <p className="font-bold lg:text-lg">Looks like you took a wrong turn</p>
            <p className="text-brand text-sm lg:text-base font-bold">Trace your way back</p>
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
          className={`flex items-center justify-center w-full cursor-pointer bg-brand rounded-full px-10 lg:px-15 py-3 lg:py-4 text-white font-semibold text-sm lg:text-base`}
        >
          Open live map
        </Link>

        <Link
          href="/"
          className={`flex items-center justify-center w-full cursor-pointer bg-[#e9edfe] rounded-full px-10 lg:px-15 py-3 lg:py-4 text-brand font-semibold text-sm lg:text-base`}
        >
          Go back home
        </Link>
      </div>
    </div>
  );
}
