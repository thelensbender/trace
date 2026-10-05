
import Link from "next/link";
import HamburgerMenu from "./hamburgerMenu";
export default function LandingPage() {
  return (
    <>
      
      {/* <HamburgerMenu/> */}
      <section>
        <h1>Spend less time at the bus stop.</h1>
        <p>Track campus transport live and leave your room exactly when you need to.</p>
        <Link href="/map">View Map</Link>
      </section>
    </>
  );
}
