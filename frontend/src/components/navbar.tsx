import { Moon, Menu } from "lucide-react";
import LogoTextOnly from "./logoTextOnly";
import Link from "next/link";
export default function NavBar() {
  const tabs = [
    { name: "Map", link: "/map" },
    { name: "Routes & Stops", link: "/routes" },
    { name: "About", link: "/about" },
    { name: "FAQ", link: "/FAQ" },
    { name: "Feedback", link: "/feedback" },
  ];
  return (
    <div className="fixed z-100 bg-white w-full flex justify-between items-center px-5 lg:px-25 py-4 border-b border-border select-none">
      <LogoTextOnly />
      {/* Tab and desktop Navbar */}
      <nav className="sm:flex hidden items-center">
        {tabs.map((each) => {
          if (each.name === "Map") {
            return (
              <Link
                key={each.name}
                href=""
                className="flex justify-center items-center bg-brand text-white text-sm xl:text-base font-semibold cursor-pointer px-4 py-1.5 rounded-full"
              >
                {each.name}
              </Link>
            );
          }
          return (
            <Link
            key={each.name}
              href=""
              className="flex justify-center items-center text-muted text-sm xl:text-base font-semibold cursor-pointer px-4 py-1.5 rounded-full"
            >
              {each.name}
            </Link>
          );
        })}
      </nav>

      <div className="flex gap-4">
        <div className="p-2.5 cursor-pointer shadow w-fit rounded-full">
          <Moon size={22} />
        </div>
        <div className="p-2.5 cursor-pointer shadow w-fit rounded-full sm:hidden">
          <Menu size={22} />
        </div>
      </div>
    </div>
  );
}
