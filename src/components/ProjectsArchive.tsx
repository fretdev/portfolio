"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Navigation,
} from "lucide-react";
import {
  projects,
  projectCategories,
  type ProjectCategory,
} from "@/src/data";
import { cn } from "@/src/lib/utils";

const PROJECTS_PER_PAGE = 6;

export default function ProjectsArchive() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProjects = useMemo(() => {
    const startIndex = (safePage - 1) * PROJECTS_PER_PAGE;
    return filteredProjects.slice(startIndex, startIndex + PROJECTS_PER_PAGE);
  }, [filteredProjects, safePage]);

  const handleCategoryChange = (category: "All" | ProjectCategory) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    setCurrentPage(page);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const getCategoryCount = (category: "All" | ProjectCategory) => {
    if (category === "All") return projects.length;
    return projects.filter((project) => project.category === category).length;
  };

  const startItem =
    filteredProjects.length === 0 ? 0 : (safePage - 1) * PROJECTS_PER_PAGE + 1;
  const endItem = Math.min(
    safePage * PROJECTS_PER_PAGE,
    filteredProjects.length
  );

  return (
    <section className="relative w-full pt-28 pb-16 sm:pt-36">
      {/* Subtle Grid & Radial Fade Backdrop Matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-black-100 bg-grid"
      >
        <div className="absolute inset-0 bg-black-100 [mask-image:radial-gradient(ellipse_at_top,transparent_18%,black_78%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Header Bar */}
        <div className="flex flex-col items-start gap-6">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-brand-border bg-surface/90 px-4 py-2 text-xs font-medium text-white-100 transition-colors duration-200 hover:border-accent/50 hover:text-white-200"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-3xl">
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-blue-100/90">
              Engineering Archive
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white-200 sm:text-5xl">
              Selected <span className="text-accent">Projects</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-white-100 sm:text-base md:text-lg">
              Full stack web platforms, resilient backend APIs, and applied AI
              systems engineered with Java, Spring Boot, TypeScript, Next.js,
              Python, and PostgreSQL.
            </p>
          </div>

          {/* Subtle Category Filter Tabs */}
          <div className="flex w-full flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2"
            >
              {projectCategories.map((category) => {
                const isActive = activeCategory === category;
                const count = getCategoryCount(category);

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={cn(
                      "relative cursor-pointer rounded-xl border px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm",
                      isActive
                        ? "border-accent/60 text-white-200"
                        : "border-brand-border bg-surface/70 text-white-100 hover:border-highlight hover:bg-elevated hover:text-white-200"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectCategory"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-[11px] bg-elevated"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span>{category}</span>
                      <span
                        className={cn(
                          "text-[11px]",
                          isActive ? "text-accent" : "text-highlight"
                        )}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-white-100/80 sm:text-sm">
              Showing{" "}
              <span className="font-medium text-white-200">
                {startItem} to {endItem}
              </span>{" "}
              of{" "}
              <span className="font-medium text-white-200">
                {filteredProjects.length}
              </span>{" "}
              projects
            </p>
          </div>
        </div>

        {/* Responsive 2-column / 3-column Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${safePage}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3"
          >
            {paginatedProjects.map(
              ({ id, title, des, img, iconLists, link, category, featured }) => (
                <article
                  key={id}
                  className="group flex flex-col justify-between rounded-3xl border border-brand-border bg-surface p-5 transition-colors duration-300 hover:border-accent/45"
                >
                  <div>
                    {/* 16:10 Image Container Matching RecentProjects */}
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative mb-6 block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-black-100"
                    >
                      <Image
                        src={img}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="rounded-2xl object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />

                      {category && (
                        <span className="absolute top-3 right-3 z-10 rounded-full border border-brand-border bg-black-100/85 px-3 py-1 text-[11px] font-medium text-accent backdrop-blur-md">
                          {category}
                        </span>
                      )}
                    </a>

                    <div className="flex items-start justify-between gap-3">
                      <h2 className="line-clamp-1 text-lg font-bold text-white-200 transition-colors duration-200 group-hover:text-accent lg:text-xl">
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus:outline-none focus-visible:underline"
                        >
                          {title}
                        </a>
                      </h2>
                      {featured && (
                        <span className="shrink-0 rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                          Featured
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed font-light text-white-100">
                      {des}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-brand-border/70 pt-4">
                    <div className="flex items-center">
                      {iconLists.map((icon, index) => (
                        <div
                          key={`${id}-icon-${index}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-border bg-black-100 lg:h-9 lg:w-9"
                          style={{
                            transform: `translateX(-${5 * index}px)`,
                          }}
                        >
                          <Image
                            src={icon}
                            alt=""
                            aria-hidden="true"
                            width={32}
                            height={32}
                            className="h-full w-full p-2"
                          />
                        </div>
                      ))}
                    </div>

                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-accent transition-colors duration-200 hover:text-accent-hover sm:text-sm"
                    >
                      <span>Check Live Site</span>
                      <Navigation className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              )
            )}
          </motion.div>
        </AnimatePresence>

        {/* Client-side Pagination Controls */}
        {totalPages > 1 && (
          <nav
            aria-label="Projects pagination"
            className="mt-14 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            <button
              type="button"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-surface px-3.5 py-2.5 text-xs font-medium text-white-100 transition-colors duration-200 sm:px-4 sm:text-sm",
                safePage === 1
                  ? "cursor-not-allowed opacity-40"
                  : "cursor-pointer hover:border-accent/50 hover:bg-elevated hover:text-white-200"
              )}
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {Array.from({ length: totalPages }, (_, index) => {
                const pageNumber = index + 1;
                const isCurrent = pageNumber === safePage;

                return (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => handlePageChange(pageNumber)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-semibold transition-colors duration-200 sm:text-sm",
                      isCurrent
                        ? "border-accent bg-accent/15 text-accent"
                        : "cursor-pointer border-brand-border bg-surface text-white-100 hover:border-highlight hover:bg-elevated hover:text-white-200"
                    )}
                  >
                    {pageNumber}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-surface px-3.5 py-2.5 text-xs font-medium text-white-100 transition-colors duration-200 sm:px-4 sm:text-sm",
                safePage === totalPages
                  ? "cursor-not-allowed opacity-40"
                  : "cursor-pointer hover:border-accent/50 hover:bg-elevated hover:text-white-200"
              )}
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
