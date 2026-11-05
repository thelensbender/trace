"use client";

import { usePathname } from "next/navigation";
import AccessGate from "./accessGate";
import WakeGate from "./wakeGate";
import SocketProvider from "./socketProvider";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // The admin dashboard has its own password login, so it skips the visitor gate
  if (pathname.startsWith("/admin")) return <>{children}</>;
  if (pathname === "/offline") return <>{children}</>;
  return (
    <WakeGate>
      <AccessGate>
        <SocketProvider>{children}</SocketProvider>
      </AccessGate>
    </WakeGate>
  );
}
