import Footer from "@/components/footer";
import NavBar from "@/components/navbar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div  className="flex h-full flex-col">
      <NavBar/>
      <main className="flex justify-center h-full pt-18">{children}</main>
      <Footer />
    </div>
  );
}