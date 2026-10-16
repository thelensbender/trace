"use client";

import FeedbackPageForm from "@/components/feedbackForm";
import { CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export type Status = "idle" | "submitting" | "success" | "error";

export default function FeedbackPage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 p-6 text-center"
      >
        <CheckCircle color="#1E9E5A" size={40} />
        <h2 className="font-semibold">Thanks for your feedback!</h2>
        <p className="text-sm text-muted">Taking you back to the map…</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center select-none">
      <div className="flex flex-col items-start gap-2 pt-8 px-5 md:px-40 lg:px-60">
        <h3 className="text-brand font-bold">Feedback</h3>
        <div className="text-2xl text-start font-bold">
          Tell us what you think
        </div>
        <p className="text-start text-sm md:text-base text-muted">
          Found a bug, spotted a wrong stop, or have an idea? Send it here and
          we&apos;ll read it.
        </p>
        <FeedbackPageForm
          status={status}
          setStatus={setStatus}
        />
      </div>
    </div>
  );
}
