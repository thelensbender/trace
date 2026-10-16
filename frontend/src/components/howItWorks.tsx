export default function HowItWorks() {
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
    <section className="flex flex-col items-center gap-4">
      <h1 className="text-xl md:text-2xl xl:text-3xl text-center font-bold">
        How it works
      </h1>

      <div className="relative flex flex-col md:grid md:grid-cols-2 md:grid-rows-2 lg:grid-cols-3 lg:grid-rows-1 gap-7 lg:gap-9">
        {/* Link Lines */}
        <div className="absolute md:hidden left-5 right-0 top-0 w-0.5 h-full bg-border opacity-90" />
        <div className="hidden md:flex absolute left-70 lg:left-40 right-0 top-20 2xl:top-10 h-0.5 w-70 lg:w-160 xl:w-260 bg-border opacity-90" />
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
  );
}
