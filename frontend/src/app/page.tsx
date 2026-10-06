// import DynamicBusMap from "@/components/dynamicMap";
import LandingPage from "@/components/landingPage";
import NavBar from "@/components/navbar";

export default function Home() {
  return (
    <div>
      {/* <DynamicBusMap/> */}
      <NavBar />
      <main><LandingPage/></main>
    </div>
  );
}