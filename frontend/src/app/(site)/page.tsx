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
// import HamburgerMenu from "./hamburgerMenu";
export default function LandingPage() {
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

  const steps = [
    {
      heading: "Open the map",
      subheading: "See every campus bus and keke live.",
    },
    {
      heading: "Pick your stop or let us find the nearest one",
      subheading: "Choose a stop, or let Trace suggest the closest one.",
    },
    {
      heading: "Leave on time, or switch to plan B",
      subheading:
        "Head out right when a bus or keke is near, or get a plan B if none is.",
    },
  ];
  return (
    <div>
      {/* <HamburgerMenu/> */}
      {/* Top heading and map image */}
      <section className="flex flex-col items-center gap-5 lg:flex-row lg:justify-between py-8 px-5 lg:px-20 xl:px-25 select-none">
        <div className="flex flex-col lg:items-start items-center gap-5 max-w-90 sm:max-w-120 md:max-w-150">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-center lg:text-start">
            Spend less time at the bus stop.
          </h1>
          <p className="text-center lg:text-start text-muted text-xs sm:text-sm md:text-base lg:text-xl max-w-70 md:max-w-100 lg:max-w-120 leading-relaxed">
            Track campus transport live and leave your room
            <strong> exactly when you need to</strong>.
          </p>
          <div className="cursor-pointer bg-brand rounded-full px-7 md:px-8 lg:px-10 py-3 md:py-3.5 lg:py-5 flex items-center gap-2">
            <Link
              href="/"
              className="text-white font-semibold text-xs sm:text-sm md:text-base lg:text-xl"
            >
              View map
            </Link>
            <ArrowRight color="white" size={17} />
          </div>
        </div>
        <Image
          src="/mapScreenPicture.png"
          width={1122}
          height={1402}
          alt="Map screen mockup"
          className="md:w-100 lg:w-110 drop-shadow-2xl"
        />
      </section>

      {/* Everything you need to catch a bus or keke */}
      <section className="bg-[#e9edfe] py-12 lg:py-15 px-5 lg:px-20 xl:px-25 flex flex-col items-center gap-7 select-none">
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
                  className="bg-card p-5 flex flex-col gap-3 rounded-lg shadow-md"
                >
                  <div className="bg-[#e9edfe] p-2.5 lg:p-3.5 rounded-full w-fit">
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
                  <p className="bg-[#e9edfe] rounded-full px-2.5 py-0.5 text-xs lg:text-sm flex items-center h-fit">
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
      <section className="flex flex-col items-center gap-7 select-none py-12 lg:py-15 px-5 lg:px-20 xl:px-25">
        <h1 className="text-xl md:text-2xl xl:text-3xl text-center font-bold">
          How it works
        </h1>

        <div className="relative flex flex-col md:grid md:grid-cols-2 md:grid-rows-2 lg:grid-cols-3 lg:grid-rows-1 gap-7 lg:gap-9">
          <div className="absolute md:hidden left-5 right-0 top-0 w-0.5 h-full bg-border opacity-90" />
          <div className="hidden md:flex absolute left-70 lg:left-40 right-0 top-20 2xl:top-10 h-0.5 w-70 lg:w-160 xl:w-260 2xl:w-360 bg-border opacity-90" />
          <div className="hidden md:flex lg:hidden absolute left-170 right-0 top-20 w-0.5 h-50 bg-border opacity-90" />
          {steps.map((each, i) => {
            return (
              <div
                key={i}
                className={`relative flex items-center gap-3 rounded-lg shadow-md p-5 bg-card ${each.heading === steps[steps.length - 1].heading ? "md:col-start-2 md:row-start-2 lg:col-start-3 lg:row-start-1" : ""}`}
              >
                <div className="flex items-center justify-center bg-brand size-9 lg:size-11 shrink-0 rounded-full text-white text-sm md:text-base lg:text-lg font-semibold">
                  {i + 1}
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-sm md:text-lg xl:text-xl font-bold">
                    {each.heading}
                  </p>
                  <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted">
                    {each.subheading}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand flex flex-col items-center gap-7 select-none py-12 lg:py-15 px-5 lg:px-20 xl:px-25">
        <h1 className="text-white text-xl md:text-2xl xl:text-3xl text-center font-bold">
          Don&apos;t just wait at the stop. <br /> Check the map first
        </h1>
        <div className="cursor-pointer bg-white rounded-full px-7 md:px-8 lg:px-10 py-3 md:py-3.5 lg:py-5 flex items-center gap-2">
          <Link
            href="/"
            className="text-[#4F46E5] font-semibold text-xs sm:text-sm md:text-base lg:text-xl"
          >
            View map
          </Link>
          <ArrowRight color="#4F46E5" size={17} />
        </div>
      </section>
    </div>
  );
}
