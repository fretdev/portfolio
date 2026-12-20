"use client";

import React from "react";
import { Quote } from "lucide-react";
import { cn } from "@/src/lib/utils";
import type { TestimonialItem } from "@/src/data";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "slow",
  pauseOnHover = true,
  className,
}: {
  items: TestimonialItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const duration =
    speed === "fast" ? "24s" : speed === "normal" ? "44s" : "75s";
  const animationDirection = direction === "left" ? "forwards" : "reverse";

  return (
    <div
      style={
        {
          "--animation-duration": duration,
          "--animation-direction": animationDirection,
        } as React.CSSProperties
      }
      className={cn(
        "scroller relative z-20 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
        className
      )}
    >
      <ul
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4 animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {[...items, ...items].map((item, idx) => {
          const isDuplicate = idx >= items.length;
          return (
            <li
              key={`${item.name}-${idx}`}
              aria-hidden={isDuplicate ? true : undefined}
              className="relative flex w-[84vw] max-w-[360px] shrink-0 flex-col justify-between rounded-2xl border border-brand-border bg-surface p-6 sm:w-[460px] sm:max-w-none md:w-[540px] md:p-9 transition-colors duration-300 hover:border-accent/40"
            >
              {/* Subtle Top Surface Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent"
              />

              <blockquote className="relative z-10 flex h-full flex-col justify-between gap-6">
                <div>
                  <Quote className="mb-4 h-5 w-5 text-accent/55" />
                  <p className="text-sm leading-relaxed font-normal text-white-200 sm:text-base md:text-[17px]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 border-t border-brand-border/70 pt-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/35 bg-elevated text-xs font-semibold tracking-wider text-accent">
                    {item.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold leading-snug text-white-200 sm:text-base">
                      {item.name}
                    </span>
                    <span className="text-xs leading-snug text-white-100 sm:text-sm">
                      {item.title}
                    </span>
                  </div>
                </div>
              </blockquote>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
