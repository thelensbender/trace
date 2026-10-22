"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = [
    {
      question: "Is the vehicle movement real?",
      answer:
        "Not yet. While Trace is in beta, vehicle movement is simulated. Real tracking comes later.",
    },
    {
      question: "How does Trace pick the nearest stop?",
      answer:
        "Trace uses your device's location and calculates the straight-line distance to each campus stop. The closest one is shown as your nearest stop. This distance doesn't follow walking paths, so your actual route may be a bit longer.",
    },
    {
      question: "Why can't I see my nearest stop?",
      answer:
        "Trace needs access to your location to work out your nearest stop. Allow location access for the website in your browser, then refresh the page and your closest stop will appear.",
    },
    {
      question: 'What does "Already passed" mean?',
      answer: `“Already passed” means the bus has gone past your selected stop. It's unlikely to return to that stop on its current trip.`,
    },
    {
      question: "Can I get an alert when my vehicle is close?",
      answer:
        "Not yet, but this feature is coming soon. For now, you can check the live map to see how close your vehicle is.",
    },
    {
      question: "Do I need an account?",
      answer:
        "No, you don’t need an account to use Trace. Anything the app remembers, like your settings, is saved only on your device.",
    },
  ];
  return (
    <div className="flex flex-col gap-4 justify-start w-full md:w-4/5 lg:max-w-2/5 py-8 px-5 select-none">
      {/* Heading and descriptions */}
      <div className="flex flex-col items-center gap-2">
        <p className="text-brand font-bold">FAQ</p>
        <p className="text-center text-sm md:text-base text-muted">
          Quick answers about how Trace works.
        </p>
      </div>

      {/* Questions and Answers */}
      <div className="w-full space-y-3">
        {faqs.map((faq, index) => (
          <div key={index} className="group rounded-lg bg-white transition-all duration-300 hover:bg-gray-50 shadow-xs">
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="flex w-full items-center justify-between p-4 text-left"
              aria-expanded={openIndex === index}
            >
              <span className="font-medium">{faq.question}</span>

              <span>
                {openIndex === index ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} className="group-hover:animate-[chevron-bounce_5s_ease-in-out_infinite]"/>
                )}
              </span>
            </button>

            <div
              className={`grid transition-all duration-300 ease-out ${
                openIndex === index
                  ? "grid-rows-[1fr] translate-y-0 scale-100 opacity-100"
                  : "invisible grid-rows-[0fr] -translate-y-2 scale-95 opacity-0 pointer-events-none"
              }`}
            >
              <div className="flex flex-col gap-4 overflow-hidden">
                <div className="px-4 pb-4 text-sm text-muted">{faq.answer}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col w-full items-start gap-3 p-4 rounded-lg bg-[#e9edfe] shadow-xs">
        <div className="flex flex-col">
          <p className="font-medium">Still have a question?</p>
          <p className="text-muted text-sm">
            Send them to us on the Feedback page.
          </p>
        </div>
        <Link
          href="/feedback"
          type="submit"
          className="flex items-center justify-center w-full cursor-pointer bg-brand rounded-full px-7 py-2.5 lg:py-3 text-white font-semibold text-sm transition-all duration-150 hover:bg-[#7871f1] active:scale-85"
        >
          Send feedback
        </Link>
      </div>
    </div>
  );
}
