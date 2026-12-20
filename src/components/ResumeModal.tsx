"use client";

import React, { useId } from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { ModalShell } from "./ui/ModalShell";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_PATH = "/resume.pdf";
const RESUME_FILENAME = "Prosper_Ibrahim_Resume.pdf";

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const titleId = useId();
  const descId = useId();

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy={titleId}
      ariaDescribedBy={descId}
      panelClassName="max-w-5xl p-5 sm:p-6"
    >
      {/* Top Toolbar */}
      <div className="flex flex-col gap-4 border-b border-brand-border/70 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-elevated text-accent">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3
                id={titleId}
                className="text-lg font-bold tracking-tight text-white-200 sm:text-xl"
              >
                Prosper Ibrahim
              </h3>
              <p id={descId} className="text-xs text-white-100">
                Software &amp; AI Engineer Resume
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-brand-border bg-elevated/80 text-white-100 transition-colors duration-200 hover:border-accent/50 hover:text-white-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Desktop & Tablet Action Controls */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-elevated px-4 py-2.5 text-xs font-medium text-white-200 transition-colors duration-200 hover:border-accent/50 hover:text-accent sm:text-sm"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Open in New Tab</span>
          </a>

          <a
            href={RESUME_PATH}
            download={RESUME_FILENAME}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-black-100 transition-colors duration-200 hover:bg-accent-hover sm:text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-brand-border bg-elevated/80 text-white-100 transition-colors duration-200 hover:border-accent/50 hover:text-white-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Desktop Inline PDF Viewer */}
      <div className="mt-4 hidden md:block">
        <div className="relative overflow-hidden rounded-2xl border border-brand-border bg-black-100">
          <iframe
            src={`${RESUME_PATH}#view=FitH`}
            title="Prosper Ibrahim Resume PDF Preview"
            className="h-[72dvh] w-full bg-black-100"
          />
        </div>
        <p className="mt-3 text-center text-xs text-white-100/75">
          Prefer your browser PDF viewer? Use Open in New Tab or Download Resume
          above.
        </p>
      </div>

      {/* Mobile Friendly Fallback */}
      <div className="mt-5 md:hidden">
        <div className="rounded-2xl border border-brand-border bg-black-100/85 p-5 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/35 bg-elevated text-accent">
            <FileText className="h-7 w-7" />
          </div>

          <h4 className="mt-4 text-lg font-bold text-white-200">
            Ready to view or save
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-white-100">
            Mobile browsers display embedded PDF documents inconsistently. Open
            the resume in a dedicated tab for crisp reading or download a copy
            directly to your device.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={RESUME_PATH}
              download={RESUME_FILENAME}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-black-100 transition-colors duration-200 hover:bg-accent-hover"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-border bg-elevated px-5 py-3 text-sm font-medium text-white-200 transition-colors duration-200 hover:border-accent/50"
            >
              <ExternalLink className="h-4 w-4 text-accent" />
              <span>Open in New Tab</span>
            </a>
          </div>

          <p className="mt-4 text-xs text-white-100/70">
            PDF document · Prosper_Ibrahim_Resume.pdf
          </p>
        </div>
      </div>
    </ModalShell>
  );
}
