import Hero from "@/src/components/Hero";
import { FloatingNav } from "../components/ui/FloatingNav";
import { HomeIcon } from "lucide-react";
import { Grid } from "../components/Grid";

export default function Home() {
  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={[{name:'Home',link: '.',icon: <HomeIcon className="w-4 h-4"/>}]}/>
        <Hero />
        <Grid />
      </div>
    </main>
  );
}
