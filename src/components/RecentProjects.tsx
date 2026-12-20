import Link from "next/link";
import { ArrowRight, Navigation } from "lucide-react";
import { projects } from "../data";
import { PinContainer } from "./ui/3d-pin";
import { MagicButton } from "./ui/MagicButton";

const RecentProjects = () => {
  const featuredProjects = projects.slice(0, 4);

  return (
    <section className="py-20" id="projects">
      <h2 className="heading">
        A small selection of{" "}
        <span className="text-accent">recent projects</span>
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 place-items-center p-4 gap-x-12 gap-y-10 mt-10 max-w-6xl mx-auto">
        {featuredProjects.map(({ id, title, des, img, iconLists, link }) => (
          <div
            className="sm:h-[36rem] h-[30rem] flex items-center justify-center w-full max-w-[520px]"
            key={id}
          >
            <PinContainer title={link} href={link}>
              <div className="relative flex items-center justify-center sm:w-[460px] w-[76vw] aspect-[16/10] overflow-hidden mb-8 rounded-2xl lg:rounded-3xl bg-surface border border-white/10">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover object-top rounded-2xl lg:rounded-3xl transition-transform duration-300 group-hover/pin:scale-[1.03]"
                />
              </div>

              <h3 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
                {title}
              </h3>

              <p className="mt-[1vh] mb-[1vh] text-sm font-light text-white-100 line-clamp-2 lg:text-lg lg:font-normal">
                {des}
              </p>

              <div className="flex items-center justify-between mt-7 mb-3">
                <div className="flex items-center">
                  {iconLists.map((icon, index) => (
                    <div
                      key={index}
                      className="border border-brand-border rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{
                        transform: `translateX(-${5 * index + 2}px)`,
                      }}
                    >
                      <img src={icon} alt={icon} className="p-2" />
                    </div>
                  ))}
                </div>

                <div className="flex justify-center items-center">
                  <p className="flex lg:text-xl md:text-xs text-sm text-accent">
                    Check Live Site
                  </p>
                  <Navigation className="ms-3 w-4 h-4 text-accent" />
                </div>
              </div>
            </PinContainer>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link href="/projects" className="w-full max-w-xs sm:w-auto">
          <MagicButton
            title="View All Projects"
            icon={
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            }
            position="right"
          />
        </Link>
      </div>
    </section>
  );
};

export default RecentProjects;