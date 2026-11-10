"use client";

import { useEffect, useRef, useState } from "react";
import { useServerWake } from "@/hooks/useServerWake";
import SleepyCharacter, {
  GLITCH_MS,
  STIR_MS,
  type SleepyMood,
} from "./sleepyCharacter";

type Phase = "checking" | "sleeping" | "greeting" | "done";

export default function WakeGate({ children }: { children: React.ReactNode }) {
  const { status, retry } = useServerWake();
  const [phase, setPhase] = useState<Phase>("checking");
  const [mood, setMood] = useState<SleepyMood>("asleep");
  const [nudge, setNudge] = useState(0);
  // Timers for "poke -> glitch -> back to sleep"
  const sleepTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  // After 1 second with no answer, show the sleeping screen
  useEffect(() => {
    const t = setTimeout(
      () => setPhase((p) => (p === "checking" ? "sleeping" : p)),
      1000,
    );
    return () => clearTimeout(t);
  }, []);

  // Server answered: greet it if the screen was showing, else go straight in
  useEffect(() => {
    if (status !== "awake") return;
    const t = setTimeout(
      () => setPhase((p) => (p === "sleeping" ? "greeting" : "done")),
      0,
    );
    return () => clearTimeout(t);
  }, [status]);

  // Show the greeting for 7 seconds, then open the app
  useEffect(() => {
    if (phase !== "greeting") return;
    const t = setTimeout(() => setPhase("done"), 7000);
    return () => clearTimeout(t);
  }, [phase]);

  // Stop the sleep timers if this component goes away
  useEffect(
    () => () => {
      sleepTimers.current.forEach(clearTimeout);
    },
    [],
  );

  function poke() {
    if (phase !== "sleeping") return;
    sleepTimers.current.forEach(clearTimeout);
    setNudge((n) => n + 1);
    setMood("stir");
    // When the poke animation ends, it tries to sleep again, glitches, then powers down.
    sleepTimers.current = [
      setTimeout(() => setMood("glitch"), STIR_MS + 600),
      setTimeout(() => setMood("asleep"), STIR_MS + 600 + GLITCH_MS),
    ];
  }

  if (phase === "done") return <>{children}</>;
  if (phase === "checking") return null;

  const screen: React.CSSProperties = {
    height: "100dvh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    padding: "24px",
    textAlign: "center",
    background: "var(--page-bg)",
    overflow: "hidden",
    userSelect: "none",
  };

  if (status === "failed") {
    return (
      <main style={screen}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
          Trace is having trouble waking up
        </h1>
        <p style={{ maxWidth: "320px", opacity: 0.8 }}>
          The server isn’t answering. Check your connection, then try again.
        </p>
        <button
          onClick={retry}
          style={{
            padding: "12px 24px",
            borderRadius: "12px",
            border: "none",
            background: "#4F46E5",
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </main>
    );
  }

  const shownMood: SleepyMood = phase === "greeting" ? "awake" : mood;
  const text =
    phase === "greeting"
      ? "Hello, welcome to Trace!"
      : mood === "stir"
        ? "Rebooting… just five more minutes…"
        : mood === "glitch"
          ? "Bzzt… no… must… stay… online… fzzzt… standby."
          : "Trace’s server is asleep (we couldn’t afford one that stays awake). Poke the robot until it wakes up.";

  return (
    <main style={screen}>
      <button
        type="button"
        onClick={poke}
        aria-label="Poke the sleepy robot"
        style={{
          background: "none",
          border: "none",
          padding: 0,
          width: "300px",
          cursor: "pointer",
        }}
      >
        <SleepyCharacter mood={shownMood} nudge={nudge} />
      </button>
      <p aria-live="polite" style={{ maxWidth: "320px", minHeight: "3.2em" }}>
        {text}
      </p>
    </main>
  );
}