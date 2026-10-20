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
    <section className="flex flex-col items-center gap-4 lg:gap-6">
      <h1 className="text-xl md:text-2xl xl:text-3xl text-center font-bold">
        How it works
      </h1>

      <div className="relative flex flex-col md:grid md:grid-cols-2 md:grid-rows-2 lg:grid-cols-3 lg:grid-rows-1 gap-7 lg:gap-9">
        {steps.map((each, i) => {
          const isLast = i === steps.length - 1;

          return (
            <div
              key={i}
              className={`relative flex items-center gap-3 rounded-lg shadow-md p-5 bg-card transition-all duration-300 hover:scale-105 ${each.heading === steps[steps.length - 1].heading ? "md:col-start-2 md:row-start-2 lg:col-start-3 lg:row-start-1" : ""}`}
            >
              {!isLast && (
                <>
                  {/* Vertical link: mobile (under every card) and md (card 2 -> card 3) */}
                  <span
                    aria-hidden
                    className={`absolute -bottom-7 left-9.5 h-7 w-0.5 -translate-x-1/2 bg-border opacity-90 md:left-1/2 lg:hidden ${
                      i === 1 ? "md:block" : "md:hidden"
                    }`}
                  />

                  {/* Horizontal link: md (card 1 -> card 2) and lg (all cards) */}
                  <span
                    aria-hidden
                    className={`absolute top-1/2 -right-7 hidden h-0.5 w-7 -translate-y-1/2 bg-border opacity-90 lg:-right-9 lg:block lg:w-9 ${
                      i === 0 ? "md:block" : ""
                    }`}
                  />
                </>
              )}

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
