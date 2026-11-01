"use client";

export default function OfflinePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        padding: "24px",
        textAlign: "center",
        background: "var(--page-bg)",
      }}
    >
      <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>You&apos;re offline</h1>
      <p style={{ maxWidth: "320px", opacity: 0.8 }}>
        Trace needs an internet connection to show live campus transport.
        Check your connection and try again.
      </p>
      <button
        onClick={() => window.location.reload()}
        style={{
          marginTop: "8px",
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