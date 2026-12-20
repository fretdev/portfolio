import Hero from "@/src/components/Hero";
import { FloatingNav } from "../components/ui/FloatingNav";
import { Grid } from "../components/Grid";
import RecentProjects from "../components/RecentProjects";
import Clients from "../components/Clients";
import Experience from "../components/Experience";
import Approach from "../components/Approach";
import Footer from "../components/Footer";
import { navItems } from "../data";

export default function Home() {
  return (
    <main className="relative mx-auto flex flex-col items-center justify-center overflow-x-clip bg-black-100 px-5 sm:px-10">
      <div className="w-full max-w-7xl">
        <FloatingNav navItems={navItems} />
        <Hero />
        <Grid />
        <RecentProjects />
        <Clients />
        <Experience />
        <Approach />
        <Footer />
      </div>
    </main>
  );
}
