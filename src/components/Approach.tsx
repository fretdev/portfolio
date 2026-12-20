"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { approachPhases } from "@/src/data";
import { CanvasRevealEffect } from "./ui/CanvasRevealEffect";
import { cn } from "@/src/lib/utils";

const Approach = () => {
  return (
    <section id="approach" className="w-full py-20">
      <h2 className="heading">
        My <span className="text-accent">approach</span>
      </h2>

      <div className="mx-auto mt-14 grid w-full max-w-6xl grid-cols-1 gap-8 lg:grid-cols-3">
        {approachPhases.map((phase) => (
          <Card
            key={phase.id}
            title={phase.title}
            order={phase.order}
            des={phase.des}
            icon={<AceternityIcon order={phase.order} />}
          >
            <CanvasRevealEffect
              animationSpeed={phase.animationSpeed}
              containerClassName={cn(phase.containerClassName, "rounded-3xl")}
              colors={phase.colors}
              dotSize={phase.dotSize}
            />
          </Card>
        ))}
      </div>
    </section>
  );
};

const Card = ({
  title,
  order,
  icon,
  children,
  des,
}: {
  title: string;
  order: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  des: string;
}) => {
  const [active, setActive] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive((prev) => !prev);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={active}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setActive(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          setActive(false);
        }
      }}
      onClick={() => setActive((prev) => !prev)}
      onKeyDown={handleKeyDown}
      className={cn(
        "group/canvas-card relative mx-auto flex min-h-[24rem] w-full max-w-md cursor-pointer items-center justify-center rounded-3xl border bg-surface p-6 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:h-[34rem] lg:max-w-none",
        active ? "border-accent/55" : "border-brand-border"
      )}
    >
      {/* Corner + Crosshair Markers */}
      <Icon className="absolute -top-3 -left-3 h-6 w-6 text-highlight" />
      <Icon className="absolute -bottom-3 -left-3 h-6 w-6 text-highlight" />
      <Icon className="absolute -top-3 -right-3 h-6 w-6 text-highlight" />
      <Icon className="absolute -bottom-3 -right-3 h-6 w-6 text-highlight" />

      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--color-accent-brass)_0%,transparent_58%)] opacity-[0.06]" />
      </div>

      {/* Lazily Mounted Three.js Canvas Only While Active */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden rounded-3xl"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card Foreground Content */}
      <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-3 text-center">
        {/* Default State: Rotating Conic-Gradient Phase Pill */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col items-center justify-center gap-4 transition-all duration-300",
            active
              ? "pointer-events-none -translate-y-4 opacity-0"
              : "translate-y-0 opacity-100"
          )}
        >
          {icon}
          <span className="text-xs font-medium tracking-wider uppercase text-white-100/55 lg:hidden">
            Tap to explore
          </span>
        </div>

        {/* Active / Hovered State: Phase Details */}
        <div
          className={cn(
            "relative z-10 flex flex-col items-center transition-all duration-300",
            active
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-4 opacity-0"
          )}
        >
          <span className="mb-3 rounded-full border border-accent/40 bg-black-100/80 px-3.5 py-1 text-xs font-semibold tracking-widest uppercase text-accent backdrop-blur-sm">
            {order}
          </span>
          <h3 className="text-2xl font-bold tracking-tight text-white-200 sm:text-3xl">
            {title}
          </h3>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white-100 sm:text-base">
            {des}
          </p>
        </div>
      </div>
    </div>
  );
};

const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <span className="relative inline-flex overflow-hidden rounded-full p-[1px]">
      <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,var(--color-accent-hover)_0%,var(--color-brand-border)_50%,var(--color-accent-brass)_100%)]" />
      <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-black-100 px-6 py-2.5 text-lg font-semibold tracking-wide text-accent backdrop-blur-3xl sm:text-xl">
        {order}
      </span>
    </span>
  );
};

export const Icon = ({ className }: { className?: string }) => {
  return (
    <Plus
      aria-hidden="true"
      strokeWidth={1.5}
      className={cn("pointer-events-none", className)}
    />
  );
};

export default Approach;
