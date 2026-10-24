"use client";

import { Status } from "@/app/(no footer)/feedback/page";
import { AlertCircle, Info } from "lucide-react";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";


export default function FeedbackPageForm({
  status,
  setStatus,
}: {
  status: string;
  setStatus: React.Dispatch<React.SetStateAction<Status>>;
}) {
  const router = useRouter();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setTimeout(() => router.push("/map"), 2000); // redirect after 2s
    } catch {
      setStatus("error");
      if (timerRef.current) clearTimeout(timerRef.current); // clear the old one first
      timerRef.current = setTimeout(() => {
        setStatus("idle");
      }, 2000);
    }
  }
  return (
    <form
      onSubmit={handleSubmit}
      action="/submit-feedback"
      className="w-full flex flex-col items-start gap-5 bg-card p-5 rounded-lg shadow-sm"
    >
      <div className="flex flex-col gap-1">
        <p className="text-sm font-bold">What is this about?</p>
        <div className="flex items-center gap-1">
          {label.map((each) => (
            <div key={each.for}>
              <input
                type="radio"
                name="reason"
                id={each.for}
                value={each.for}
                checked={selectedFor === each.for}
                onChange={() => setSeletedFor(each.for)}
                required
                className="peer sr-only"
              />
              <label
                htmlFor={each.for}
                className={`cursor-pointer text-nowrap rounded-full bg-card px-3 py-1 text-xs font-semibold text-muted transition-all duration-150 peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand ${selectedFor === each.for ? "" : " hover:bg-background"}`}
              >
                {each.text}
              </label>
            </div>
          ))}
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
            className="w-full h-50 p-3 bg-background transition-all duration-150 focus:bg-hardbg outline-0 focus:outline-0 resize-none overflow-y-scroll scrollbar-thin [scrollbar-color:var(--border)_transparent] placeholder:text-sm text-sm rounded-lg"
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
          className={`flex items-center gap-2 text-sm text-error transition-all duration-200 ${status === "error" ? "flex scale-100 opacity-100" : "invisible scale-95 opacity-0 pointer-events-none"}`}
        >
          <AlertCircle size={16} /> Something went wrong. Please try again.
        </p>
        {/* Send feedback button */}
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`flex items-center justify-center w-full cursor-pointer bg-brand rounded-full px-7 md:px-8 py-3 md:py-3.5 gap-2 text-white font-semibold text-xs sm:text-sm md:text-base transition-all duration-150 hover:bg-brandHover active:scale-85 ${status === "submitting" ? "opacity-40" : ""}`}
        >
          {status === "submitting" ? "Sending…" : "Send feedback"}
        </button>
      </div>
    </form>
  );
}
