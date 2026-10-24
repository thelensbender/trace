import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SocketProvider from "@/components/socketProvider";
import ThemeSync from "@/components/ThemeSync";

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
        <SocketProvider>{children}</SocketProvider>
      </body>
    </html>
  );
}
