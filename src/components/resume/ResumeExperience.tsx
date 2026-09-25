"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { resumeData } from "@/data/resumeData";

const metricPattern = /(\b\d{1,3}%|\b\d[\d,]*\+|<2 second|~30%|\b\d+-person|\b\d+ core clinical modules|\b\d+ distinct user personas|\b\d+ high-impact workflows)/;
const metricSplitPattern = new RegExp(metricPattern.source, "g");

function HighlightMetrics({ text }: { text: string }) {
  return text.split(metricSplitPattern).map((part, index) =>
    metricPattern.test(part) ? (
      <strong key={`${part}-${index}`} className="font-semibold text-accent">
        {part}
      </strong>
    ) : part,
  );
}

const fadeInUp = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } };

export function ResumeExperience() {
  const reducedMotion = useReducedMotion();
  const headerContentRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState<number>();
  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const };

  /* The portrait is decorative, so the text column alone defines this row's
     height. Measuring it avoids a wide image column influencing CSS grid sizing. */
  useLayoutEffect(() => {
    const content = headerContentRef.current;
    if (!content) return;
    const updateHeight = () => setHeaderHeight(content.getBoundingClientRect().height);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: reducedMotion ? 0 : 0.09 } } }}>
      <motion.section variants={fadeInUp} transition={transition} className="border-b border-line pb-10 sm:pb-12">
        <div className="grid h-full grid-cols-1 items-stretch gap-8 md:grid-cols-12">
          <div ref={headerContentRef} className="flex flex-col justify-between py-1 md:col-span-8">
            <p className="font-mono text-mono uppercase tracking-[0.14em] text-accent">Curriculum vitae · 2026</p>
            <div className="mt-5">
            <h1 className="text-[clamp(2.8rem,7vw,6rem)] font-medium leading-[0.88] tracking-[-0.055em] text-ink">{resumeData.name}</h1>
            <p className="mt-5 text-xl font-medium text-ink-2 sm:text-2xl">{resumeData.title}</p>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-4 gap-y-2 font-mono text-mono uppercase tracking-[0.09em] text-ink-3">
              <span>{resumeData.location}</span><span aria-hidden="true">•</span><a className="hover:text-accent" href={`mailto:${resumeData.email}`}>{resumeData.email}</a><span aria-hidden="true">•</span><a className="hover:text-accent" href={`tel:${resumeData.phone.replaceAll(" ", "")}`}>{resumeData.phone}</a>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-mono uppercase tracking-[0.1em] text-ink-3">
              {resumeData.links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="link-draw hover:text-accent">{link.label} ↗</a>)}
            </div>
          </div>
          <div style={headerHeight ? { height: headerHeight } : undefined} className="relative hidden w-full overflow-hidden rounded-sm border border-line-2 shadow-e2 md:col-span-4 md:block">
            <Image src="/images/shivam-sharma-portrait.webp" alt="Shivam Sharma" fill priority sizes="(min-width: 768px) 33vw, 0px" className="h-full w-full object-cover object-center" />
          </div>
        </div>
      </motion.section>

      <motion.section variants={fadeInUp} transition={transition} className="grid gap-10 border-b border-line py-10 sm:py-12 lg:grid-cols-12">
        <h2 className="font-mono text-mono uppercase tracking-[0.14em] text-ink-4 lg:col-span-3">01 · Summary</h2>
        <p className="narrative max-w-[63ch] text-xl leading-[1.55] text-ink-2 lg:col-span-8">{resumeData.summary}</p>
      </motion.section>

      <motion.section variants={fadeInUp} transition={transition} className="grid gap-10 border-b border-line py-10 sm:py-12 lg:grid-cols-12">
        <h2 className="font-mono text-mono uppercase tracking-[0.14em] text-ink-4 lg:col-span-3">02 · Core skills</h2>
        <div className="grid gap-3 lg:col-span-9">{resumeData.skills.map((skill) => <motion.article whileHover={reducedMotion ? undefined : { y: -3 }} key={skill.label} className="rounded-sm border border-line bg-card p-5 shadow-e1 transition-colors hover:border-accent/40 hover:bg-accent-tint"><h3 className="font-medium text-ink">{skill.label}</h3><p className="mt-2 leading-relaxed text-ink-2">{skill.items}</p></motion.article>)}</div>
      </motion.section>

      <motion.section variants={fadeInUp} transition={transition} className="grid gap-10 border-b border-line py-10 sm:py-12 lg:grid-cols-12">
        <h2 className="font-mono text-mono uppercase tracking-[0.14em] text-ink-4 lg:col-span-3">03 · Product experience</h2>
        <div className="space-y-4 lg:col-span-9">{resumeData.experience.map((item, index) => <motion.article whileHover={reducedMotion ? undefined : { y: -3 }} key={item.company} className="group rounded-sm border border-line bg-card p-5 shadow-e1 transition-colors hover:border-accent/40 hover:shadow-e2 sm:p-7"><div className="flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between"><div><h3 className="text-lg font-medium tracking-[-0.02em] text-ink">{item.company}</h3><p className="mt-1 text-ink-2">{item.role}</p></div><span className="font-mono text-mono uppercase tracking-[0.1em] text-ink-4">{item.period}</span></div><ol className="mt-5 space-y-3">{item.highlights.map((highlight) => <li key={highlight} className="flex gap-3 leading-relaxed text-ink-2"><span className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-accent" /><span><HighlightMetrics text={highlight} /></span></li>)}</ol><span className="mt-5 block font-mono text-mono uppercase tracking-[0.12em] text-ink-4">{String(index + 1).padStart(2, "0")}</span></motion.article>)}</div>
      </motion.section>

      <motion.section variants={fadeInUp} transition={transition} className="grid gap-10 py-10 sm:py-12 lg:grid-cols-12">
        <h2 className="font-mono text-mono uppercase tracking-[0.14em] text-ink-4 lg:col-span-3">04 · Education</h2>
        <div className="lg:col-span-9"><article className="border-b border-line pb-7"><div className="flex flex-col justify-between gap-2 sm:flex-row"><div><h3 className="text-lg font-medium text-ink">{resumeData.education.school}</h3><p className="mt-1 text-ink-2">{resumeData.education.degree}</p></div><span className="font-mono text-mono uppercase tracking-[0.1em] text-ink-4">{resumeData.education.period}</span></div></article><h3 className="mt-7 font-mono text-mono uppercase tracking-[0.13em] text-ink-4">Certifications</h3><ul className="mt-4 flex flex-wrap gap-2">{resumeData.certifications.map((certification) => <li key={certification} className="rounded-full border border-line-2 bg-card px-3 py-1.5 text-sm text-ink-2">{certification}</li>)}</ul></div>
      </motion.section>
    </motion.div>
  );
}
