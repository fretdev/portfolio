"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { FileText, Navigation } from "lucide-react";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import { MagicButton } from "./ui/MagicButton";
import { ResumeModal } from "./ResumeModal";

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section className="relative flex min-h-dvh w-full items-center overflow-hidden bg-black-100 pt-24 pb-12 sm:pt-28 lg:pt-24 lg:pb-16">
      {/* Ambient Spotlights */}
      <div className="pointer-events-none">
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="var(--color-white)"
        />
        <Spotlight
          className="top-10 left-full h-[80vh] w-[50vw]"
          fill="var(--color-accent-brass)"
        />
        <Spotlight
          className="top-28 left-80 h-[80vh] w-[50vw]"
          fill="var(--color-highlight)"
        />
      </div>

      {/* Full-Section Grid & Radial Fade Background */}
      <div className="pointer-events-none absolute inset-0 flex h-full w-full items-center justify-center bg-black-100 bg-grid">
        <div className="absolute inset-0 flex items-center justify-center bg-black-100 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      {/* Foreground Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[89vw] lg:max-w-[76rem]">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-0">
          {/* Copy Column */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left lg:pr-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mb-3 text-xs uppercase tracking-[0.22em] text-blue-100/90"
            >
              Systems &amp; Product Engineer
            </motion.p>

            <TextGenerateEffect
              className="text-[34px] leading-[1.12] sm:text-5xl lg:text-[54px]"
              words="Engineering Resilient Systems & Seamless Digital Products"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
              className="mt-2 mb-7 max-w-lg text-sm text-blue-100/80 md:text-lg"
            >
              Hi, I&apos;m Prosper, a Software &amp; AI Engineer based in
              Nigeria.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
              className="flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
            >
              <Link href="/projects">
                <MagicButton
                  title="Show my work"
                  icon={<Navigation className="h-4 w-4" fill="currentColor" />}
                  position="right"
                />
              </Link>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-brand-border bg-surface/85 px-6 text-sm font-medium text-white-200 backdrop-blur-sm transition-colors duration-200 hover:border-accent/55 hover:bg-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <FileText className="h-4 w-4 text-accent" />
                <span>Resume</span>
              </button>
            </motion.div>
          </div>

          {/* Seamless Unboxed Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 relative mx-auto w-full max-w-[18rem] sm:max-w-[22rem] lg:order-2 lg:col-span-5 lg:-ml-8 lg:max-w-none"
          >
            {/* Atmospheric Backlight Glow Synced to Spotlights */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_55%_45%,var(--color-accent-brass)_0%,transparent_70%)] opacity-20 blur-2xl"
            />

            {/* Feathered, Borderless Portrait Canvas */}
            <div className="relative aspect-[4/5] max-h-[68dvh] w-full [mask-image:radial-gradient(ellipse_78%_82%_at_55%_45%,black_38%,transparent_86%)]">
              <Image
                src="/Prosper.jpg"
                alt="Prosper, Software & AI Engineer"
                fill
                priority
                sizes="(max-width: 640px) 288px, (max-width: 1024px) 352px, 480px"
                className="object-cover object-top brightness-[0.92] contrast-[1.06] saturate-[0.92]"
              />

              {/* Left Edge Fade so Portrait Merges Seamlessly into the Text Side */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-black-100 via-black-100/40 to-transparent lg:block"
              />

              {/* Bottom Fade Directly into the Hero Background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black-100 via-black-100/50 to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Clean Bottom Horizon Fade into Next Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-black-100 to-transparent"
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}