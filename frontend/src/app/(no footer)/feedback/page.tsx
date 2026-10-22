"use client";

import FeedbackPageForm from "@/components/feedbackForm";
import FeedbackReceived from "@/components/feedbackReceived";
import { useState } from "react";

export type Status = "idle" | "submitting" | "success" | "error";

export default function FeedbackPage() {
  const [status, setStatus] = useState<Status>("idle");

  if (status === "success") {
    return (
      <FeedbackReceived/>
    );
  }
  return (
    <div className="flex flex-col items-center select-none">
      <div className="flex flex-col items-center gap-2 pt-8 px-5 md:px-40 lg:px-60">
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
