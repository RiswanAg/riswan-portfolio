"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useSectionProgress } from "@/components/motion/use-section-progress";
import { ArrowDown, FileText } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { cn } from "@/lib/utils";
import { NightScene } from "./night-scene";

export type HeroFact = { value: string; label: string };

/**
 * Full-screen opener. Name, role and the two main actions are on screen from
 * the first paint; scrolling only adds to that. The section is 150svh tall
 * with a sticky viewport inside it, so half a screen of scrolling drives:
 *   0 → 0.6   the copy lifts away while the mountains part at different depths
 *   0.55 → 1  the scene dissolves into the page backdrop
 * With reduced motion it is a single static screen.
 */
export function HeroIntro({ photo, facts }: { photo: string | null; facts: HeroFact[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useSectionProgress(ref);

  const photoScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.26]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);
  const copyY = useTransform(scrollYProgress, [0, 0.7], ["0vh", "-16vh"]);
  const copyOpacity = useTransform(scrollYProgress, [0.25, 0.65], [1, 0]);
  const sceneOpacity = useTransform(scrollYProgress, [0.55, 0.98], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      aria-labelledby="hero-title"
      className={reduce ? "relative h-svh" : "relative h-[150svh]"}
    >
      <motion.div
        style={reduce ? undefined : { opacity: sceneOpacity }}
        className={cn(
          "sticky top-0 h-svh overflow-hidden bg-canvas",
          // without the scroll dissolve, feather the bottom edge into the backdrop
          reduce && "[mask-image:linear-gradient(to_bottom,black_78%,transparent)]",
        )}
      >
        <motion.div
          aria-hidden
          className="absolute inset-0 will-change-transform"
          style={reduce ? undefined : { scale: photoScale, y: photoY }}
        >
          {photo ? (
            <Image src={photo} alt="" fill loading="eager" sizes="100vw" className="object-cover" />
          ) : (
            <NightScene progress={scrollYProgress} still={Boolean(reduce)} />
          )}
        </motion.div>

        {/* Readability: navy behind the copy (left on wide screens, top on phones) and along the bottom. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(1_26_41/0.72),rgb(1_26_41/0.62)_58%,transparent_82%)] md:bg-[linear-gradient(to_right,rgb(1_26_41/0.86),rgb(1_26_41/0.62)_42%,transparent_76%)]"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,rgb(1_26_41/0.92),transparent)]" />

        <motion.div
          style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
          className="relative mx-auto flex h-full w-full max-w-6xl flex-col px-5 pb-7 pt-24 sm:px-8 sm:pb-10 md:pt-28"
        >
          <div className="my-auto max-w-4xl">
            <h1 id="hero-title" className="text-white">
              <span className="block text-[clamp(3.4rem,min(12.5vw,17svh),9.5rem)] font-black leading-[0.86] tracking-[-0.045em]">
                {PROFILE.name}
              </span>
              <span className="mt-5 block text-[clamp(1.25rem,min(3vw,5svh),2.25rem)] font-bold leading-tight tracking-tight text-amber sm:mt-6">
                {PROFILE.roles.slice(0, 2).join(" & ")}
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{PROFILE.tagline}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-amber px-6 text-sm font-bold text-on-accent transition-transform hover:-translate-y-0.5 active:scale-[0.97]"
              >
                See my work <ArrowDown size={16} aria-hidden />
              </a>
              <a
                href={PROFILE.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 bg-[rgb(1_26_41/0.45)] px-6 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-white/60"
              >
                <FileText size={16} aria-hidden /> View CV
              </a>
            </div>
          </div>

          {/* Short landscape screens keep the actions and drop the facts. */}
          <dl className="grid grid-cols-3 gap-4 border-t border-white/20 pt-4 text-white sm:gap-8 sm:pt-5 [@media(max-height:520px)]:hidden">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end gap-0.5">
                <dt className="text-balance text-xs leading-snug text-white/75 sm:text-sm">{fact.label}</dt>
                <dd className="text-xl font-extrabold tracking-tight sm:text-3xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </motion.div>
    </section>
  );
}
