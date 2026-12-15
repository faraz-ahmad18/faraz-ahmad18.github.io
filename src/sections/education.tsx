import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/fx/reveal";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { SectionHeading } from "@/components/section-heading";
import { education } from "@/data/portfolio";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading index="06" eyebrow="Education" title="Where it started." />
      <Reveal>
        <SpotlightCard className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-5">
            <span className="grid size-12 place-items-center rounded-xl border bg-brand-soft text-brand">
              <GraduationCap className="size-6" />
            </span>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{education.degree}</h3>
              <p className="mt-2 text-muted-foreground">{education.school}</p>
            </div>
            <div className="flex flex-wrap gap-6 font-mono text-sm">
              <div>
                <p className="text-muted-foreground">Years</p>
                <p className="mt-1">{education.period}</p>
              </div>
              <div>
                <p className="text-muted-foreground">CGPA</p>
                <p className="mt-1 text-brand">{education.gpa}</p>
              </div>
            </div>
          </div>
          <div>
            <p className="mb-4 font-mono text-xs tracking-widest text-muted-foreground uppercase">Highlights</p>
            <ul className="grid gap-3">
              {education.highlights.map((h) => (
                <li key={h} className="flex gap-3 rounded-xl border bg-background/50 p-3 text-sm">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
