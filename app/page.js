import Image from "next/image";
// import Page from "./sign-in/[[...sign-in]]/page";
import { UserButton } from "@clerk/nextjs";
import SearchSection from "../components/Home/SearchSection";
import GoogleMapSection from "../components/Home/GoogleMapSection";

export default function Home() {
  return (
    <div className="grid grid-cols-1 p-6 md:grid-cols-3 gap-5  h-full text-black">
      <div>
        <SearchSection />
      </div>
      <div className="col-span-2">
        <GoogleMapSection />
      </div>
    </div>
  );
}
