import NavBar from "@/components/navbar";

export default function MapLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-dvh flex-col overflow-hidden select-none">
      <NavBar/>
      <main className="h-dvh pt-18">{children}</main>
    </div>
  );
}