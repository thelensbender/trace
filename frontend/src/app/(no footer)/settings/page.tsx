"use client";

import Toggle from "@/components/toggleButton";
import { useTraceStore } from "@/store/useTraceStore";
import { Bell, BusFront, ChevronDown, Info, SunMoon } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

function useHydrated() {
  return useSyncExternalStore(
    (onChange) => useTraceStore.persist.onFinishHydration(onChange),
    () => useTraceStore.persist.hasHydrated(),
    () => false,
  );
}

export default function SettingsPage() {
  const hydrated = useHydrated();
  const [enabled, setEnabled] = useState(false);
  const settingsTabs = [
    {
      type: "appearance",
      heading: "Appearance",
      icon: SunMoon,
      description: "Choose how Trace looks.",
      options: [
        { label: "System", value: "system" },
        { label: "Light", value: "light" },
        { label: "Dark", value: "dark" },
      ],
    },
    {
      type: "vehicle",
      heading: "Vehicles",
      icon: BusFront,
      description: "What you see first on the map.",
      options: [
        { label: "All", value: "all" },
        { label: "Bus", value: "bus" },
        { label: "Keke", value: "keke" },
      ],
    },
  ] as const;

  const appearance = useTraceStore((s) => s.appearance);
  const vehicleChoice = useTraceStore((s) => s.vehicleChoice);
  const { setAppearance, setVehicleChoice } = useTraceStore.getState();

  function handleSelect(type: "appearance" | "vehicle", value: string) {
    if (type === "appearance")
      setAppearance(value as "system" | "light" | "dark");
    else setVehicleChoice(value as "all" | "bus" | "keke");
  }
  function setEnabledFunction() {
    setEnabled((prev) => !prev);
  }

  const toggleDetails = {
    type: "button" as const,
    onClick: setEnabledFunction,
    ariaPressed: enabled,
    disabled: false,
    role: "switch",
  }
  return (
    <div className="md:w-4/5 lg:w-6/11 py-8 px-5 select-none overflow-y-scroll scrollbar-none">
      <div className="w-full flex flex-col gap-5">
        {/* Headings */}
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl lg:text-3xl font-bold">Settings</h1>
          <div className="flex gap-1 items-center">
            <Info size={12} color="#4A4F5C" />
            <p className="text-xs lg:text-sm text-muted">
              Saved on this device only. No account needed.
            </p>
          </div>
        </div>

        {/* Settings panel */}
        <div className="flex flex-col gap-4">
          {settingsTabs.map((each) => {
            const Icon = each.icon;
            const options = each.options;
            return (
              <div
                key={each.heading}
                className="flex flex-col items-start gap-3 bg-card px-5 py-3.5 rounded-lg shadow-xs"
              >
                {/* Header */}
                <div>
                  <div className="flex items-center gap-2">
                    <Icon size={22} color="#4F46E5" />
                    <h2 className="text-lg lg:text-xl font-bold">
                      {each.heading}
                    </h2>
                  </div>
                  <p className="text-muted text-sm lg:text-base">
                    {each.description}
                  </p>
                </div>
                {/* Options */}
                <div className="flex w-full items-center bg-background rounded-full">
                  {options.map((option) => {
                    const activeAppearance = hydrated && option.value === appearance;
                    const activeVehicleChoice = hydrated && option.value === vehicleChoice;
                    return (
                      <p
                        key={option.value}
                        onClick={() => handleSelect(each.type, option.value)}
                        className={`flex justify-center w-1/3 text-xs lg:text-sm font-semibold px-8 py-2 lg:py-3 rounded-full cursor-pointer transition-all duration-300 ${activeAppearance || activeVehicleChoice ? "bg-brand text-white" : "bg-background text-muted"}`}
                      >
                        {option.label}
                      </p>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Alert */}
          <div className="flex flex-col items-start gap-3 bg-card px-5 py-3.5 rounded-lg shadow-xs grayscale-60 opacity-70 pointer-events-none cursor-not-allowed">
            {/* Header */}
            <div className="w-full">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <Bell size={22} color="#4F46E5" />
                  <h2 className="text-lg lg:text-xl font-bold">Alerts</h2>
                </div>
                <p className="bg-hardbg rounded-full px-2.5 py-0.5 text-xs lg:text-sm flex items-center h-fit">
                  Coming soon
                </p>
              </div>
              <p className="text-muted text-sm lg:text-base">
                Get a heads-up when your vehicle is close.
              </p>
            </div>
            {/* Options */}
            <div className="w-full flex flex-col gap-3">
              {/* Alert type */}
              <div className="flex flex-col items-start gap-1">
                <p className="text-xs lg:text-base font-semibold">Alert type</p>
                <button name="alert type button" className="relative flex items-center justify-between px-3 py-3 w-full bg-hardbg rounded-lg">
                  <p className="text-muted text-xs lg:text-base">Distance</p>
                  <ChevronDown size={16} color="#4A4F5C" />
                </button>
              </div>

              {/* Alert Value */}
              <div className="flex flex-col items-start gap-1">
                <p className="text-xs lg:text-base font-semibold">Distance</p>
                <button name="alert value button" className="relative flex items-center justify-between px-3 py-3 w-full bg-hardbg rounded-lg">
                  <p className="text-muted text-xs lg:text-base">2 km</p>
                  <ChevronDown size={16} color="#4A4F5C" />
                </button>
              </div>
              {/* Sound */}
              <div className="flex items-center justify-between">
                <p className="text-xs lg:text-base font-semibold">Sound</p>
                <Toggle enabled={enabled} toggleDetails={toggleDetails} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
