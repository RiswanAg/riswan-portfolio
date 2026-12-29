import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import type { ProjectCardData } from "@/lib/data";
import { SpotlightCard } from "@/components/aceternity/spotlight-card";
import { Reveal } from "@/components/motion/reveal";
import { ProjectMedia, StatusPill, TechChip } from "@/components/site/project-bits";
import { Container } from "@/components/site/section-header";
import { cn } from "@/lib/utils";

/**
 * "Selected work", straight after the hero: the few projects that show the
 * range best (picked by FEATURED_PROJECT_SLUGS). The first one gets a wide
 * card; the rest pair up. The full archive stays in the portfolio section.
 */
export function FeaturedWork({ projects, total }: { projects: ProjectCardData[]; total: number }) {
  return (
    <section id="work" aria-labelledby="work-title" className="relative -scroll-mt-14 pb-20 pt-24 sm:pb-28 sm:pt-28">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 id="work-title" className="text-5xl font-black leading-none tracking-tight text-ink sm:text-7xl">
            Selected work
          </h2>
          <a
            href="#portfolio-showcase"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent-strong hover:underline"
          >
            All {total} projects <ArrowRight size={16} aria-hidden />
          </a>
        </Reveal>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-6">
          {projects.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={index % 2 ? 0.08 : 0} className={index === 0 ? "md:col-span-2" : undefined}>
              <FeaturedCard project={project} wide={index === 0} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function FeaturedCard({ project, wide }: { project: ProjectCardData; wide: boolean }) {
  return (
    <SpotlightCard as="article" className="h-full">
      <div className={cn("flex h-full flex-col", wide && "lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]")}>
        <ProjectMedia
          project={project}
          sizes={wide ? "(min-width: 1152px) 640px, (min-width: 1024px) 58vw, 92vw" : "(min-width: 1152px) 530px, (min-width: 768px) 46vw, 92vw"}
          className={cn("aspect-video", wide && "lg:aspect-auto lg:min-h-[24rem]")}
        />
        <div className={cn("flex flex-1 flex-col p-5 sm:p-7", wide && "lg:justify-center lg:p-9")}>
          <p className="text-sm font-semibold text-dim">{project.role}</p>
          <h3
            className={cn(
              "mt-2 font-extrabold leading-[1.08] tracking-tight text-ink",
              wide ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl",
            )}
          >
            {/* The link covers the whole card. */}
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-[2] after:rounded-3xl after:content-['']">
              {project.title}
            </Link>
          </h3>
          <p className="mt-3 text-base leading-relaxed text-dim">{project.summary}</p>
          {project.award && (
            <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-amber-strong">
              <Award size={16} className="shrink-0" aria-hidden /> {project.award}
            </p>
          )}
          <div className={cn("flex flex-wrap items-center gap-1.5 pt-5", !wide && "mt-auto")}>
            {project.tech.slice(0, wide ? 5 : 3).map((tool) => (
              <TechChip key={tool}>{tool}</TechChip>
            ))}
            <StatusPill status={project.status} className="ml-auto" />
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
