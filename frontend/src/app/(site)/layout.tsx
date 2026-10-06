import Footer from "@/components/footer";
import NavBar from "@/components/navbar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar/>
      {children}
      <Footer />
    </>
  );
}