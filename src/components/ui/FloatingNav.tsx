"use client";
import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (mobileOpen) return;
    if (typeof current === "number") {
      const previous = scrollYProgress.getPrevious() ?? 0;
      const direction = current - previous;

      if (current < 0.05) {
        setVisible(true);
      } else if (direction < 0) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    }
  });

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close on Escape key or resize to desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 640) setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.nav
          initial={{ opacity: 0, y: -24 }}
          animate={{
            y: visible || mobileOpen ? 0 : -100,
            opacity: visible || mobileOpen ? 1 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 28,
          }}
          className={cn(
            "fixed z-[5010] top-4 sm:top-7 inset-x-0 mx-auto w-[92vw] max-w-[440px] sm:max-w-none sm:w-fit",
            className
          )}
        >
          {/* Desktop Floating Glass Bar */}
          <div className="hidden sm:flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/[0.12] bg-[#04071D]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.14)]">
            {navItems.map((navItem, idx) => (
              <a
                key={`desktop-link-${idx}`}
                href={navItem.link}
                className="px-3.5 py-1.5 text-sm font-medium text-neutral-300 hover:text-white transition-colors whitespace-nowrap"
              >
                {navItem.name}
              </a>
            ))}
          </div>

          {/* Mobile Header Bar */}
          <div className="sm:hidden flex items-center justify-between pl-4 pr-2.5 py-2 rounded-2xl border border-white/[0.14] bg-[#04071D]/80 backdrop-blur-2xl shadow-[0_12px_36px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.16)]">
            <a
              href="#"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-semibold tracking-tight text-white"
            >
              Prosper<span className="text-purple">.</span>
            </a>

            {/* Morphing 2-Line Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={cn(
                "relative flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 active:scale-95",
                mobileOpen
                  ? "border-purple/40 bg-purple/15 text-white"
                  : "border-white/[0.08] bg-white/[0.04] text-neutral-200 hover:bg-white/[0.08]"
              )}
            >
              <div className="relative w-4 h-3 flex flex-col justify-between items-center">
                <motion.span
                  animate={
                    mobileOpen
                      ? { rotate: 45, y: 5.25, width: "16px" }
                      : { rotate: 0, y: 0, width: "16px" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="block h-[1.5px] rounded-full bg-current origin-center"
                />
                <motion.span
                  animate={
                    mobileOpen
                      ? { rotate: -45, y: -5.25, width: "16px" }
                      : { rotate: 0, y: 0, width: "12px" }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="block h-[1.5px] rounded-full bg-current self-end origin-center"
                />
              </div>
            </button>
          </div>
        </motion.nav>
      </AnimatePresence>

      {/* Full-Screen Translucent Frosted Overlay for Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[5000] h-dvh w-full bg-[#04071D]/80 backdrop-blur-2xl sm:hidden flex flex-col justify-between px-7 pt-28 pb-10"
          >
            {/* Clean Navigation Links */}
            <div className="flex flex-col gap-2">
              {navItems.map((navItem, idx) => (
                <motion.a
                  key={`mobile-link-${idx}`}
                  href={navItem.link}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    delay: 0.05 * idx,
                    type: "spring",
                    stiffness: 300,
                    damping: 26,
                  }}
                  className="group flex items-center justify-between py-4 border-b border-white/[0.08] text-2xl font-semibold tracking-tight text-neutral-200 hover:text-white active:scale-[0.99] transition-all"
                >
                  <span>{navItem.name}</span>
                  <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-purple group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </motion.a>
              ))}
            </div>

            {/* Bottom Status Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-between text-xs text-neutral-400 pt-4 border-t border-white/[0.08]"
            >
              <span>Available for engineering roles</span>
              <span className="text-purple font-medium">Lagos, NG</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};