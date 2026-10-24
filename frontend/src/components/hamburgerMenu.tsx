"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import { usePathname } from "next/navigation";

export default function HamburgerMenu({
  show,
  setShow,
}: {
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const pathname = usePathname();
  const tabs = [
    { name: "Map", link: "/map" },
    { name: "Routes & Stops", link: "/routes" },
    { name: "About", link: "/about" },
    { name: "FAQ", link: "/faq" },
    { name: "Feedback", link: "/feedback" },
    { name: "Settings", link: "/settings" },
  ];
  return (
    <nav
      aria-hidden={!show}
      inert={!show}
      className={`absolute top-full right-4 mt-2 px-4 py-4 bg-background rounded-xl border-b border-[#EBECF3] shadow-md origin-top-right transition-all duration-300 ease-out sm:hidden ${
        show
          ? "translate-y-0 scale-100 opacity-100"
          : "-translate-y-2 scale-95 opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex flex-col gap-1">
        {tabs.map((each) => {
          const isActive = pathname === each.link;
          return (
            <Link
              key={each.name}
              href={each.link}
              onClick={() => setShow(false)}
              className={`px-4 py-2.5 rounded-full flex justify-between items-center text-sm font-semibold text-nowrap ${isActive ? "bg-brand  gap-3 text-white" : "hover:bg-[#e3e3e4]"}`}
            >
              {each.name}
              {isActive && <Compass color="white" size={15} />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
