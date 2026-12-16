import { Navigation } from "lucide-react";
import { projects } from "../data";
import { PinContainer } from "./ui/3d-pin";

const RecentProjects = () => {
  return (
    <div className="py-20" id="projects">
      <h1 className="heading">
        A small selection of{" "}
        <span className="text-purple">recent projects</span>
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 place-items-center p-4 gap-x-12 gap-y-10 mt-10 max-w-6xl mx-auto">
        {projects.map(({ id, title, des, img, iconLists, link }) => (
          <div
            className="sm:h-[36rem] h-[30rem] flex items-center justify-center w-full max-w-[520px]"
            key={id}
          >
            <PinContainer title={link} href={link}>
              <div className="relative flex items-center justify-center sm:w-[460px] w-[76vw] overflow-hidden sm:h-[30vh] h-[24vh] mb-8 rounded-2xl lg:rounded-3xl bg-[#13162D]">
                <img
                  src="/bg.png"
                  alt="bgimg"
                  className="w-full h-full object-cover opacity-80"
                />
                <img
                  src={img}
                  alt={title}
                  className="z-10 absolute inset-0 m-auto w-[90%] h-[90%] object-contain rounded-xl transition-transform duration-300 group-hover/pin:scale-105"
                />
              </div>

              <h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
                {title}
              </h1>

              <p
                className="lg:text-lg lg:font-normal font-light text-sm line-clamp-2"
                style={{
                  color: "#BEC1DD",
                  margin: "1vh 0",
                }}
              >
                {des}
              </p>

              <div className="flex items-center justify-between mt-7 mb-3">
                <div className="flex items-center">
                  {iconLists.map((icon, index) => (
                    <div
                      key={index}
                      className="border border-white/[.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{
                        transform: `translateX(-${5 * index + 2}px)`,
                      }}
                    >
                      <img src={icon} alt={icon} className="p-2" />
                    </div>
                  ))}
                </div>

                <div className="flex justify-center items-center">
                  <p className="flex lg:text-xl md:text-xs text-sm text-purple">
                    Check Live Site
                  </p>
                  <Navigation
                    className="ms-3 w-4 h-4 fill-[#cbacf9]"
                    color="#cbacf9"
                  />
                </div>
              </div>
            </PinContainer>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;