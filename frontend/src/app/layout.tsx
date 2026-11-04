import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ThemeSync from "@/components/ThemeSync";
import AppShell from "@/components/appShell";
import RegisterSW from "@/components/registerSW";
import InstallBanner from "@/components/installBanner";
import IosInstallHint from "@/components/iosInstallHint";
import { SpeedInsights } from "@vercel/speed-insights/next";

const JakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  let allowIndexing = false;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/admin/indexing`,
      {
        next: { revalidate: 60 },
      },
    );
    if (res.ok) {
      const data = await res.json();
      allowIndexing = data.allowIndexing === true;
    }
  } catch {
    // backend unreachable: stay hidden
  }

  return {
    // title: "Trace",
    // description: "...",
    robots: { index: allowIndexing, follow: allowIndexing },
  };
}
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${JakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ThemeSync />
        <InstallBanner />
        <IosInstallHint />
        <RegisterSW />
        <SpeedInsights />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
