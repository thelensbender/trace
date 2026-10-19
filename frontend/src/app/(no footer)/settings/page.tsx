"use client";

import Toggle from "@/components/toggleButton";
import { Bell, BusFront, ChevronDown, Phone, SunMoon } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const [enabled, setEnabled] = useState(false);
  const settings = [
    {
      heading: "Appearance",
      icon: SunMoon,
      description: "Choose how Trace looks.",
      options: ["System", "Light", "Dark"],
    },
    {
      heading: "Vehicles",
      icon: BusFront,
      description: "What you see first on the map.",
      options: ["All", "Bus", "Keke"],
    },
  ];
  return (
    <div className="md:w-4/5 lg:max-w-2/5 py-8 px-5 select-none overflow-hidden">
      <div className="w-full flex flex-col gap-5">
        {/* Headings */}
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl lg:text-3xl font-bold">Settings</h1>
          <div className="flex gap-1 items-center">
            <Phone size={12} color="#4A4F5C" />
            <p className="text-xs lg:text-sm text-muted">
              Saved on this device only. No account needed.
            </p>
          </div>
        </div>


        {/* Settings panel */}
        <div className="flex flex-col gap-4">
          {settings.map((each) => {
            const Icon = each.icon;
            const options = each.options;
            return (
              <div
                key={each.heading}
                className="flex flex-col items-start gap-3 bg-white px-5 py-3.5 rounded-lg shadow-xs"
              >
                {/* Header */}
                <div>
                  <div className="flex items-center gap-2">
                    <Icon size={22} color="#4F46E5" />
                    <h2 className="text-lg lg:text-xl font-bold">{each.heading}</h2>
                  </div>
                  <p className="text-muted text-sm lg:text-base">{each.description}</p>
                </div>
                {/* Options */}
                <div className="flex w-full items-center bg-background rounded-full">
                  {options.map((option) => {
                    if (option === "System" || option === "All") {
                      return (
                        <p
                          key={option}
                          className=" flex justify-center w-1/3 bg-brand text-white text-xs lg:text-sm font-semibold px-8 py-2 lg:py-3 rounded-full cursor-pointer"
                        >
                          {option}
                        </p>
                      );
                    }
                    return (
                      <p
                        key={option}
                        className=" flex justify-center w-1/3 bg-background text-muted text-xs lg:text-sm font-semibold px-8 py-2 lg:py-3 rounded-full cursor-pointer"
                      >
                        {option}
                      </p>
                    );
                  })}
                </div>
              </div>
            );
          })}


          {/* Alert */}
          <div className="flex flex-col items-start gap-3 bg-white px-5 py-3.5 rounded-lg shadow-xs grayscale-60 opacity-70 pointer-events-none cursor-not-allowed">
            {/* Header */}
            <div className="w-full">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <Bell size={22} color="#4F46E5" />
                  <h2 className="text-lg lg:text-xl font-bold">Alerts</h2>
                </div>
                <p className="bg-[#e9edfe] rounded-full px-2.5 py-0.5 text-xs lg:text-sm flex items-center h-fit">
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
              <div>
                <p className="text-xs font-semibold">Alert type</p>
                <button
                    className="relative flex items-center justify-between px-3 py-3 w-full bg-[#e9edfe] rounded-lg"
                  >
                    <p className="text-muted text-xs lg:text-sm">Distance</p>
                    <ChevronDown size={16} color="#4A4F5C" />
                  </button>
              </div>
              {/* Alert Value */}
              <div>
                <p className="text-xs font-semibold">Distance</p>
                <button
                    className="relative flex items-center justify-between px-3 py-3 w-full bg-[#e9edfe] rounded-lg"
                  >
                    <p className="text-muted text-xs lg:text-sm">2 km</p>
                    <ChevronDown size={16} color="#4A4F5C" />
                  </button>
              </div>
              {/* Sound */}
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold">Sound</p>
                <Toggle enabled = {enabled} setEnabled = {setEnabled}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}