import type { Metadata } from "next";
import { SiteHeader } from "@/src/components/layout/SiteHeader";
import { SiteFooter } from "@/src/components/sections/SiteFooter";
import { ResumeExperience } from "@/src/components/resume/ResumeExperience";
import { resumeData } from "@/data/resumeData";
import { profile } from "@/src/content/profile";

export const metadata: Metadata = {
  title: "Résumé",
  description: `View and download ${profile.name}'s résumé.`,
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <>
      <SiteHeader variant="sub" />
      <main id="main" className="min-h-screen bg-paper">
        <div className="sticky top-[var(--header-h)] z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
          <div className="shell flex h-14 items-center justify-between">
            <span className="font-mono text-mono uppercase tracking-[0.13em] text-ink-3">Résumé</span>
            <a href={resumeData.downloadPath} download="Shivam_Sharma_PM_Resume.pdf" className="inline-flex items-center rounded-full bg-accent-fill px-4 py-2 font-mono text-mono uppercase tracking-[0.11em] text-accent-fill-fg transition-colors hover:bg-accent-fill-hover">
              Download PDF
            </a>
          </div>
        </div>
        <section className="shell py-12 sm:py-16 lg:py-20"><ResumeExperience /></section>
      </main>
      <SiteFooter />
    </>
  );
}
