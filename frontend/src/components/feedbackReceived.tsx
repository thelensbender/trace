import { Check } from "lucide-react";

export default function FeedbackReceived() {
  return (
    <div className="w-full h-full flex -pt-18 items-center justify-center">
      <div className="w-fit flex items-center justify-center px-5 py-10 sm:p-10 lg:p-15 mx-5 bg-white shadow-lg rounded-lg">
        <div className="flex flex-col gap-5 items-center max-w-6/7 sm:max-w-4/5 text-center">
          <div className="bg-[#EFF8F4] flex items-center p-5 w-fit rounded-full">
            <Check color="#1E9E5A" />
          </div>
          <div className="flex flex-col gap-3 items-center">
            <h1 className="text-2xl lg:text-3xl font-bold">Thanks, we got it.</h1>
            <p className="text-muted text-xs lg:text-base">We read every message. Your feedback helps make Trace better.</p>
          </div>
          <p className="text-brand text-xs lg:text-sm animate-pulse">Redirecting you back to live map...</p>
        </div>
      </div>
    </div>
  );
}
