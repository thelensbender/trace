import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ThemeSync from "@/components/ThemeSync";
import AppShell from "@/components/appShell";

const JakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trace",
  description: "A bus tracking app created by students for students",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${JakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ThemeSync />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
