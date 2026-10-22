import HowItWorks from "@/components/howItWorks";
import { Info } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex flex-col justify-center w-full xl:w-5/7 items-center select-none gap-6 pt-8">
      <div className="flex flex-col items-center gap-2 xl:gap-3 px-5 w-6/7 sm:w-5/7 md:w-4/7 lg:w-3/7 xl:w-2.5/7">
        <h3 className="text-brand font-bold">ABOUT TRACE</h3>
        <div className="text-2xl text-center">
          Know when to <strong>leave your room</strong>, or when to
          <strong> switch to plan B</strong>
        </div>
        <p className="text-center text-sm md:text-base text-muted">
          Trace shows you where campus buses and kekes are right now, so you can
          time your walk or look for another option.
        </p>
      </div>

      <div className="flex flex-col items-center gap-6 px-5 lg:px-20 xl:px-25">
        {/* How it works */}
        <HowItWorks />
        {/* How Trace started */}
        <div className="flex flex-col w-full sm:w-6/7 items-start gap-2 py-5 px-5 bg-white shadow-sm rounded-lg">
          <h1 className="text-lg xl:text-xl font-bold">
            How Trace started
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-muted ">
            One hot afternoon, I went to the market to buy foodstuff. I had a
            lot to carry, and{" "}
            <strong>
              I waited at the campus market bus stop for almost an hour before a
              bus going my way showed up
            </strong>
            . I was angry, but I had no choice but to wait in the sun. I&apos;ve
            spent a lot of time at bus stops, but that day was on another level.
            <br />
            That&apos;s when I asked myself:{" "}
            <i>
              what if I could just know when a vehicle is coming my way, or just
              use my <strong>legedes Benz</strong> instead?
            </i>
            <br />
            <strong>
              That question became <span className="text-brand">Trace</span>.
            </strong>
          </p>
        </div>
        {/* Disclaimer */}
        <div className="w-full flex gap-2 py-5 px-5 items-start justify-start bg-[#e9edfe] rounded-lg">
          <Info color="#4F46E5" size={20} />
          <div className="flex flex-col items-start">
            <h2 className="text-sm xl:text-base font-semibold">This is an early version</h2>
            <p className="text-xs xl:text-sm text-muted ">
              Vehicle movement is simulated while we test. Real tracking comes
              later.
            </p>
          </div>
        </div>
      </div>

      {/* Open Map Button */}
      <Link
        href="/map"
        className="cursor-pointer bg-brand rounded-full px-7 md:px-8 py-3 md:py-3.5 flex items-center gap-2 text-white font-semibold text-xs sm:text-sm md:text-base lg:text-xl transition-all duration-150 hover:bg-[#7871f1] active:scale-85"
      >
        Open live map
      </Link>
    </div>
  );
}
