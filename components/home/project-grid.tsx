"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { ProjectArea, ProjectCardData } from "@/lib/data";
import { ProjectCard } from "@/components/site/project-bits";
import { Container } from "@/components/site/section-header";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectArea;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web & software" },
  { id: "ai", label: "AI" },
  { id: "game", label: "Games & XR" },
  { id: "video", label: "Video" },
];

/** Three rows on desktop before "Show all". */
const FIRST = 9;

/**
 * Every project, filterable by area. A grid from tablet up, where all cards
 * can be scanned at once; a swipeable row on phones to keep the page short.
 */
export function ProjectGrid({ projects }: { projects: ProjectCardData[] }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);

  const inFilter = (id: Filter) => (id === "all" ? projects : projects.filter((project) => project.areas.includes(id)));
  const matches = inFilter(filter);
  const shown = expanded ? matches : matches.slice(0, FIRST);

  function choose(id: Filter) {
    setFilter(id);
    setExpanded(false);
  }

  return (
    <Container>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2">
        {FILTERS.map(({ id, label }) => {
          const active = filter === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => choose(id)}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
                active ? "border-ink bg-ink text-canvas" : "border-line-2 bg-surface text-dim hover:text-ink",
              )}
            >
              {label}
              <span className={cn("text-xs tabular-nums", active ? "opacity-75" : "opacity-80")}>{inFilter(id).length}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {shown.length} of {matches.length} projects
      </p>

      <motion.ul
        key={filter}
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-3"
      >
        {shown.map((project) => (
          <li key={project.slug} className="w-[80vw] max-w-[21rem] shrink-0 snap-start sm:w-auto sm:max-w-none">
            <ProjectCard project={project} />
          </li>
        ))}
      </motion.ul>

      {matches.length > FIRST && (
        <div className="mt-4 text-center">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((open) => !open)}
            className="inline-flex min-h-12 items-center rounded-xl border border-line-2 bg-surface px-6 text-sm font-bold text-ink transition-colors hover:bg-surface-2"
          >
            {expanded ? "Show fewer" : `Show all ${matches.length}`}
          </button>
        </div>
      )}
    </Container>
  );
}
