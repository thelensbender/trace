
import Link from "next/link";
import { ArrowRight } from "lucide-react";
// import HamburgerMenu from "./hamburgerMenu";
export default function LandingPage() {
  return (
    <div className="pt-8">
      {/* <HamburgerMenu/> */}
      <section className="flex flex-col items-center gap-5">
        <h1 className="text-2xl md:text-4xl font-bold text-center">Spend less time at the bus stop.</h1>
        <p className="text-center text-muted text-xs md:text-base w-70 md:w-95 leading-relaxed">Track campus transport live and leave your room <strong>exactly when you need to</strong>.</p>
        <div className="cursor-pointer bg-brand rounded-full px-7 md:px-8 py-3 md:py-3.5 flex items-center gap-2">
          <Link href="/" className="text-white font-semibold text-sm md:text-base">View map</Link>
          <ArrowRight color="white" size={17}/>
        </div>
      </section>
    </div>
  );
}
