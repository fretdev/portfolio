import { Briefcase, Code2, Cpu, Layers } from "lucide-react";
import { workExperience, type WorkExperienceItem } from "@/src/data";
import { MovingBorderCard } from "./ui/MovingBorders";

const experienceDurations = [11500, 14500, 12800, 16000];

const iconMap: Record<WorkExperienceItem["icon"], React.ReactNode> = {
  layers: <Layers className="h-7 w-7 text-accent" />,
  code: <Code2 className="h-7 w-7 text-accent" />,
  briefcase: <Briefcase className="h-7 w-7 text-accent" />,
  cpu: <Cpu className="h-7 w-7 text-accent" />,
};

const Experience = () => {
  return (
    <section id="experience" className="w-full py-20">
      <h2 className="heading">
        My <span className="text-accent">work experience</span>
      </h2>

      <div className="mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {workExperience.map((card, index) => (
          <MovingBorderCard
            key={card.id}
            duration={experienceDurations[index % experienceDurations.length]}
            borderRadius="1.5rem"
            containerClassName="w-full"
            className="w-full"
          >
            <div className="flex w-full flex-col gap-5 p-6 sm:flex-row sm:items-start md:p-8">
              {/* Custom Icon Tile */}
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-brand-border bg-elevated sm:h-16 sm:w-16">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,var(--color-accent-brass)_0%,transparent_72%)] opacity-15"
                />
                <div className="relative z-10">{iconMap[card.icon]}</div>
              </div>

              {/* Role Copy */}
              <div className="flex flex-1 flex-col text-start">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium tracking-wider uppercase text-accent">
                    {card.org}
                  </span>
                  <span className="rounded-full border border-brand-border bg-black-100/80 px-2.5 py-0.5 text-[11px] font-medium text-white-100">
                    {card.duration}
                  </span>
                </div>

                <h3 className="mt-1.5 text-lg font-bold text-white-200 sm:text-xl md:text-2xl">
                  {card.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed font-normal text-white-100 sm:text-[15px]">
                  {card.desc}
                </p>
              </div>
            </div>
          </MovingBorderCard>
        ))}
      </div>
    </section>
  );
};

export default Experience;
