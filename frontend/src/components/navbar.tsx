"use client";

import { Moon, Settings, Sun } from "lucide-react";
import LogoTextOnly from "./logoTextOnly";
import Link from "next/link";
import HamburgerMenu from "./hamburgerMenu";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();
  const tabs = [
    { name: "Map", link: "/map" },
    { name: "Routes & Stops", link: "/routes" },
    { name: "About", link: "/about" },
    { name: "FAQ", link: "/faq" },
    { name: "Feedback", link: "/feedback" },
  ];
  const [show, setShow] = useState(false);
  const [dark, setDark] = useState(false);

  // Closes the hamburger menu automatically when max screensize is exceeded.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 640px)");

    const apply = (matches: boolean) => {
      if (matches) setShow(false);
    };

    apply(mql.matches); // set once for the current size
    const onChange = (e: MediaQueryListEvent) => apply(e.matches);

    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="fixed z-100 bg-white w-full flex justify-between items-center px-5 lg:px-25 py-4 border-b border-border select-none">
      <LogoTextOnly />
      {/* Tab and desktop Navbar */}
      <nav className="sm:flex hidden items-center gap-1">
        {tabs.map((each) => {
          const isActive = pathname === each.link;
          return (
            <Link
              key={each.name}
              href={each.link}
              className={`flex justify-center items-center text-sm xl:text-base font-semibold cursor-pointer px-4 py-1.5 rounded-full transition-all duration-150 ${isActive ? " bg-brand text-white" : "text-muted hover:bg-[#e6e6f5] hover:gap-3 active:scale-85"} `}
            >
              {each.name}
            </Link>
          );
        })}
      </nav>

      <div className="flex gap-4">
        {/* Theme mode toggle */}
        <button
          onClick={() => setDark(!dark)}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="relative h-10 w-10 shrink-0 cursor-pointer rounded-full shadow sm:hidden"
        >
          <Sun
            size={20}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
              dark
                ? "rotate-0 scale-100 opacity-100"
                : "rotate-90 scale-0 opacity-0"
            }`}
          />
          <Moon
            size={20}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
              dark
                ? "-rotate-90 scale-0 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
          />
        </button>

        {/* Hamburger toggle */}
        <button
          onClick={() => setShow(!show)}
          aria-label={show ? "Close menu" : "Open menu"}
          aria-expanded={show}
          className="relative h-10 w-10 shrink-0 cursor-pointer rounded-full shadow sm:hidden"
        >
          {/* top bar */}
          <span
            className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-0.5 w-4 rounded bg-black transition-all duration-300 ${
              show ? "top-1/2 rotate-45" : "top-[calc(50%-6px)]"
            }`}
          />
          {/* middle bar */}
          <span
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-0.5 w-4 rounded bg-black transition-all duration-300 ${
              show ? "opacity-0" : "opacity-100"
            }`}
          />
          {/* bottom bar */}
          <span
            className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-0.5 w-4 rounded bg-black transition-all duration-300 ${
              show ? "top-1/2 -rotate-45" : "top-[calc(50%+6px)]"
            }`}
          />
        </button>

        {/* Settings */}
        <Link
          href={"/settings"}
          className="hidden sm:flex items-center justify-center h-10 w-10 shrink-0 cursor-pointer rounded-full shadow transition-all duration-150 active:scale-85"
        >
          <Settings
            size={20}
          />
        </Link>
        <HamburgerMenu show={show} setShow={setShow} />
      </div>
    </div>
  );
}
