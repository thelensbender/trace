import Link from "next/link";
import Logo from "./logo";

export default function Footer() {
  const tabs = [
    { name: "Map", link: "/map" },
    { name: "Routes & Stops", link: "/routes" },
    { name: "About", link: "/about" },
    { name: "FAQ", link: "/faq" },
    { name: "Feedback", link: "/feedback" },
  ];
  return (
    <footer className="flex flex-col items-center gap-7 select-none py-12 lg:py-15 px-5 lg:px-20 xl:px-25">
      <div className="w-full flex flex-col items-center lg:flex-row lg:justify-between gap-5">
        <div className="flex flex-col items-center lg:items-start gap-2">
          <Logo />
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted">
            Built by students for students.
          </p>
        </div>
        <nav className="flex items-center">
          {tabs.map((each) => {
            return (
              <Link
                key={each.name}
                href={each.link}
                className="flex justify-center items-center text-muted text-xs lg:text-base font-semibold cursor-pointer px-2 py-1.5 rounded-full transition-all duration-150 hover:bg-buttonThover hover:gap-3 active:scale-85"
              >
                {each.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="h-px w-full bg-border" />
      <div>
        <p className="flex justify-center items-center text-muted text-xs text-center px-2 py-1.5 rounded-full">Trace is in beta. Vehicle data is currently simulated.</p>
        <p className="flex justify-center items-center text-muted text-xs px-2 py-1.5 rounded-full">© 2025 Trace. All rights reserved.</p>
      </div>
    </footer>
  );
}
