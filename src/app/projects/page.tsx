import type { Metadata } from "next";
import { FloatingNav } from "@/src/components/ui/FloatingNav";
import ProjectsArchive from "@/src/components/ProjectsArchive";
import Footer from "@/src/components/Footer";
import { navItems } from "@/src/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore full stack platforms, backend APIs, and applied AI systems built by Prosper Ibrahim.",
};

export default function ProjectsPage() {
  return (
    <main className="relative mx-auto flex min-h-dvh flex-col items-center justify-between overflow-x-clip bg-black-100 px-5 sm:px-10">
      <div className="w-full max-w-7xl">
        <FloatingNav navItems={navItems} />
        <ProjectsArchive />
        <Footer />
      </div>
    </main>
  );
}
