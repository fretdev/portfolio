"use client";

import { useState } from "react";
import Image from "next/image";
import { FileText, Mail, Navigation } from "lucide-react";
import { socialMedia } from "@/src/data";
import { MagicButton } from "./ui/MagicButton";
import { ContactModal } from "./ContactModal";
import { ResumeModal } from "./ResumeModal";

const Footer = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <footer
      className="relative w-full overflow-hidden pt-20 pb-10"
      id="contact"
    >
      {/* Subtle Radial-Faded Background Grid Matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex h-full w-full items-center justify-center bg-black-100 bg-grid"
      >
        <div className="absolute inset-0 bg-black-100 [mask-image:radial-gradient(ellipse_at_center,transparent_18%,black_78%)]" />
      </div>

      {/* Centered Contact CTA */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <h2 className="heading max-w-2xl text-white-200">
          Ready to take <span className="text-accent">your</span> digital
          presence to the next level?
        </h2>

        <p className="mt-5 mb-8 max-w-xl text-sm leading-relaxed text-white-100 md:text-base">
          Reach out today to discuss engineering roles, product partnerships, or
          how we can build reliable software systems together.
        </p>

        <div className="flex w-full max-w-md flex-col items-center justify-center gap-3.5 sm:w-auto sm:max-w-none sm:flex-row">
          <div className="w-full sm:w-auto">
            <MagicButton
              title="Contact Me Now"
              icon={<Navigation className="h-4 w-4" fill="currentColor" />}
              position="right"
              handleClick={() => setContactOpen(true)}
            />
          </div>

          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-brand-border bg-surface/90 px-7 text-sm font-medium text-white-200 backdrop-blur-sm transition-colors duration-200 hover:border-accent/55 hover:bg-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
          >
            <FileText className="h-4 w-4 text-accent" />
            <span>View Resume</span>
          </button>
        </div>
      </div>

      {/* Bottom Copyright & Glassmorphic Social Links */}
      <div className="relative z-10 mt-16 flex flex-col items-center justify-between gap-6 border-t border-brand-border/70 pt-8 md:flex-row">
        <p className="text-xs font-light text-white-100 sm:text-sm md:font-normal">
          Copyright &copy; 2026 Prosper Ibrahim
        </p>

        <div className="flex items-center gap-3 md:gap-4">
          {socialMedia.map((profile) => {
            const isExternal = profile.href.startsWith("http");
            return (
              <a
                key={profile.id}
                href={profile.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={profile.name}
                title={profile.name}
                className="group flex h-10 w-10 items-center justify-center rounded-lg border border-brand-border bg-surface/80 text-white-100 backdrop-blur-lg transition-all duration-200 hover:border-accent/60 hover:bg-elevated hover:text-accent"
              >
                {profile.img ? (
                  <Image
                    src={profile.img}
                    alt={profile.name}
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] opacity-80 transition-opacity duration-200 group-hover:opacity-100"
                  />
                ) : (
                  <Mail className="h-[18px] w-[18px]" />
                )}
              </a>
            );
          })}
        </div>
      </div>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </footer>
  );
};

export default Footer;
