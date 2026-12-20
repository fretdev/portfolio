import Image from "next/image";
import { companies, testimonials } from "@/src/data";
import { InfiniteMovingCards } from "./ui/InfiniteMovingCards";

const Clients = () => {
  return (
    <section id="testimonials" className="py-20">
      <h2 className="heading">
        Kind words from <span className="text-accent">satisfied clients</span>
      </h2>

      <div className="mt-10 flex flex-col items-center">
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-md py-4 antialiased">
          <InfiniteMovingCards
            items={testimonials}
            direction="right"
            speed="slow"
            pauseOnHover
          />
        </div>

        {/* Restrained Monochrome Tech Logo Strip */}
        <div
          aria-label="Core technologies and platforms"
          className="mt-10 flex w-full max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-5 border-t border-brand-border/60 pt-10 sm:gap-x-12 md:gap-x-14"
        >
          {companies.map(({ id, img, name }) => (
            <div
              key={id}
              className="group flex items-center gap-2.5 opacity-45 grayscale transition-all duration-300 hover:opacity-90 hover:grayscale-0"
            >
              <Image
                src={img}
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
                className="h-5 w-5 object-contain sm:h-6 sm:w-6"
              />
              <span className="text-sm font-medium tracking-tight text-white-100 transition-colors duration-300 group-hover:text-white-200 sm:text-base">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
