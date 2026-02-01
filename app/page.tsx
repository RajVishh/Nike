
import {Hero} from "../app/components/Hero"
import { Navbar } from "./components/Navbar";

export default function Home() {
  return (
   <div className="bg-white pt-5">
     <Navbar/>
    <Hero/>
   </div>
  );
}
