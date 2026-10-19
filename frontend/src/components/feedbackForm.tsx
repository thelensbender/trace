"use client";

import { Status } from "@/app/(no footer)/feedback/page";
import { AlertCircle, Info } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FeedbackPageForm({
  status,
  setStatus,
}: {
  status: string;
  setStatus: React.Dispatch<React.SetStateAction<Status>>;
}) {
  const router = useRouter();

  // Labels for the form. Reason selection
  const label = [
    {
      text: "Something is wrong",
      for: "something_wrong",
    },
    {
      text: "I have an idea",
      for: "idea",
    },
    {
      text: "Other",
      for: "other",
    },
  ];
  const [selectedFor, setSeletedFor] = useState("something_wrong");
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setTimeout(() => router.push("/map"), 2000); // redirect after 2s
    } catch {
      setStatus("error");
      const timer = setTimeout(() => {
        setStatus("idle");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }
  return (
    <form
      onSubmit={handleSubmit}
      action="/submit-feedback"
      className="w-full flex flex-col items-start gap-5 bg-white p-5 rounded-lg shadow-sm"
    >
      <div className="flex flex-col gap-1">
        <p className="text-sm font-bold">What is this about?</p>
        <div>
          {label.map((each) => {
            if (selectedFor === each.for) {
              return (
                <label
                  key={each.for}
                  htmlFor={each.for}
                  className="px-3 py-1 bg-brand text-white text-xs font-semibold rounded-full text-nowrap cursor-pointer"
                >
                  {each.text}
                </label>
              );
            }
            return (
              <label
                key={each.for}
                onClick={() => setSeletedFor(each.for)}
                htmlFor={each.for}
                className="px-3 py-1 bg-background text-muted text-xs font-semibold rounded-full text-nowrap cursor-pointer"
              >
                {each.text}
              </label>
            );
          })}
        </div>
      </div>

      <div className="w-full flex flex-col gap-3">
        {/* Message */}
        <div className="w-full flex flex-col gap-1">
          <p className="text-sm font-bold">Your message</p>
          <textarea
            name="message"
            id="message"
            required
            placeholder="Tell us what happened or what you would like to see"
            className="w-full h-50 p-3 bg-background focus:bg-[#ebebfc] focus:outline-0 resize-none overflow-y-scroll placeholder:text-sm text-sm rounded-lg"
          />
          <div className="flex items-start gap-1">
            <Info color="#4A4F5C" size={15} />
            <p className="text-xs text-muted">
              Include your name and email if you are expecting a response from
              us.
            </p>
          </div>
        </div>
        <p
          role="alert"
          className={`flex items-center gap-2 text-sm text-error ${status === "error" ? "flex" : "invisible"}`}
        >
          <AlertCircle size={16} /> Something went wrong. Please try again.
        </p>
        {/* Send feedback button */}
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`flex items-center justify-center w-full cursor-pointer bg-brand rounded-full px-7 md:px-8 py-3 md:py-3.5 gap-2 text-white font-semibold text-xs sm:text-sm md:text-base ${status === "submitting" ? "opacity-40" : ""}`}
        >
          {status === "submitting" ? "Sending…" : "Send feedback"}
        </button>
      </div>
    </form>
  );
}
