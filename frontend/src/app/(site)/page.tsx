import Link from "next/link";
import {
  ArrowRight,
  Radio,
  MapPin,
  Clock,
  CircleCheckBig,
  Bell,
} from "lucide-react";
import Image from "next/image";
import HowItWorks from "@/components/howItWorks";
// import HamburgerMenu from "./hamburgerMenu";
export default function LandingPage() {
  {
    /* Everything you need to catch a bus or keke info */
  }
  const everythingCard = [
    {
      heading: "Live tracking",
      icon: Radio,
      subheading: "See buses and kekes moving on the map in real time.",
      status: true,
    },
    {
      heading: "Nearest stop",
      icon: MapPin,
      subheading: "We find the closest stop that hasn't been passed yet.",
      status: true,
    },
    {
      heading: "Arrival time",
      icon: Clock,
      subheading:
        "Know how many minutes until a bus or keke reaches your stop.",
      status: true,
    },
    {
      heading: "Pick your stop",
      icon: CircleCheckBig,
      subheading: "Choose any upcoming stop and get its arrival time.",
      status: true,
    },
    {
      heading: "Alerts",
      icon: Bell,
      subheading: "Get notified when a bus or keke is almost at your stop.",
      status: false,
    },
  ];
  return (
    <div className="select-none">
      {/* Top heading and map image */}
      <section className="flex flex-col items-center gap-5 lg:flex-row lg:justify-between py-8 px-5 lg:px-40">
        <div className="flex flex-col lg:items-start items-center gap-5 max-w-90 sm:max-w-120 md:max-w-150">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-center lg:text-start">
            Spend less time at the bus stop.
          </h1>
          <p className="text-center lg:text-start text-muted text-xs sm:text-sm md:text-base lg:text-xl max-w-70 md:max-w-100 lg:max-w-120 leading-relaxed">
            Track campus transport live and leave your room
            <strong> exactly when you need to</strong>.
          </p>
          <Link
            href="/map"
            className="text-white font-semibold text-xs sm:text-sm md:text-base lg:text-xl cursor-pointer bg-brand transition-all duration-150 hover:bg-brandHover hover:gap-3 active:scale-85 rounded-full px-7 md:px-8 lg:px-10 py-3 md:py-3.5 lg:py-5 flex items-center gap-2"
          >
            <p>View map</p>
            <ArrowRight color="white" size={17} />
          </Link>
        </div>
        <Image
          src="/mapScreenPictureLight.png"
          width={627}
          height={941}
          alt="Map screen mockup"
          loading="eager"
          className="w-90 sm:w-100 drop-shadow-2xl block in-data-[theme=dark]:hidden"
        />
        <Image
          src="/mapScreenPictureDark.png"
          width={627}
          height={941}
          alt="Map screen mockup"
          loading="eager"
          className="w-90 sm:w-100 drop-shadow-2xl hidden in-data-[theme=dark]:block"
        />
      </section>

      {/* Everything you need to catch a bus or keke */}
      <section className="bg-hardbg py-12 lg:py-15 px-5 lg:px-20 xl:px-25 flex flex-col items-center gap-4 lg:gap-6 ">
        <h1 className="text-xl md:text-2xl xl:text-3xl text-center font-bold">
          Everything you need to catch a bus or keke
        </h1>

        {/* Cards */}
        <div className="flex flex-col gap-4 md:grid md:grid-cols-2 md:gap-5 lg:gap-6">
          {everythingCard.map((each) => {
            const Icon = each.icon;
            if (each.status) {
              return (
                <div
                  key={each.heading}
                  className="bg-card p-5 flex flex-col gap-3 rounded-lg shadow-md transition-all duration-300 hover:scale-105"
                >
                  <div className="bg-background p-2.5 lg:p-3.5 rounded-full w-fit">
                    <Icon color="#4F46E5" size={20} className="lg:scale-125" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-sm md:text-lg xl:text-xl font-bold">
                      {each.heading}
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted">
                      {each.subheading}
                    </p>
                  </div>
                </div>
              );
            }
            return (
              <div
                key={each.heading}
                className="bg-card p-5 flex flex-col gap-3 rounded-lg shadow-md col-span-2 grayscale-60 opacity-70"
              >
                <div className="flex justify-between">
                  <div className="bg-[#e9edfe] p-2.5 lg:p-3.5 rounded-full w-fit">
                    <Icon color="#4F46E5" size={20} className="lg:scale-125" />
                  </div>
                  <p className="bg-background rounded-full px-2.5 py-0.5 text-xs lg:text-sm flex items-center h-fit">
                    Coming soon
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="text-sm md:text-lg xl:text-xl font-bold">
                    {each.heading}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted">
                    {each.subheading}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <div className="py-12 lg:py-15 px-5 lg:px-20 xl:px-25">
        <HowItWorks />
      </div>

      {/* CTA */}
      <section className="bg-brand flex flex-col items-center gap-4  py-12 lg:py-15 px-5 lg:px-20 xl:px-25">
        <h1 className="text-white text-xl md:text-2xl xl:text-3xl text-center font-bold">
          Don&apos;t just wait at the stop. <br /> Check the map first
        </h1>
        <Link
          href="/map"
          className="text-brand font-semibold text-xs sm:text-sm md:text-base lg:text-xl cursor-pointer bg-white rounded-full px-7 md:px-8 lg:px-10 py-3 md:py-3.5 lg:py-5 flex items-center gap-2 transition-all duration-150 hover:bg-[#ffffffe3] hover:gap-3 active:scale-85"
        >
          View map
          <ArrowRight color="#4F46E5" size={17} />
        </Link>
      </section>
    </div>
  );
}
