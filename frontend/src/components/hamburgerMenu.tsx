"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
export default function HamburgerMenu() {
  const tabs = [
    { name: "Map", link: "/map" },
    { name: "Routes & Stops", link: "/routes" },
    { name: "About", link: "/about" },
    { name: "FAQ", link: "/FAQ" },
    { name: "Feedback", link: "/feedback" },
  ];
  return (
    <div className="px-4 py-4 border-b border-[#EBECF3] flex flex-col gap-1">
      {tabs.map(each => {
        {
          if (each.name === "Map") {
            return (
              <div key={each.name} className="bg-brand px-4 cursor-pointer py-2.5 rounded-full flex justify-between items-center">
                <Link href="/map" className="text-white text-sm font-semibold">
                  {each.name}
                </Link>
                <Compass color="white" size={15} />
              </div>
            );
          };
          return (
            <div key={each.name} className="hover:bg-[#e3e3e4] cursor-pointer px-4 py-3 rounded-full flex justify-between items-center">
              <Link href="/map" className="text-text text-sm font-semibold">
                {each.name}
              </Link>
            </div>
          )
        }
      })}
    </div>
  );
}
