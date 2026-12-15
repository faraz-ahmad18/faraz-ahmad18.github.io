import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { RichText } from "@/components/fx/rich-text";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { SectionHeading } from "@/components/section-heading";
import { experience, type Job } from "@/data/portfolio";

function JobCard({ job }: { job: Job }) {
  return (
    <SpotlightCard className="p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
          {job.team && <p className="mt-1 text-foreground/80">{job.team}</p>}
          <p className="mt-1 text-sm text-muted-foreground">
            {job.company} · {job.location}
          </p>
        </div>
        {job.current && (
          <Badge className="rounded-full bg-brand-soft text-brand" variant="secondary">
            Current
          </Badge>
        )}
      </div>

      <ul className="mt-6 grid gap-4">
        {job.wins.map((w, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            className="grid gap-1 sm:grid-cols-[10.5rem_1fr] sm:gap-4"
          >
            <span className="font-mono text-sm font-medium text-brand">{w.metric}</span>
            <span className="leading-relaxed text-muted-foreground">
              <RichText text={w.text} />
            </span>
          </motion.li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-1.5 border-t pt-6">
        {job.tech.map((t) => (
          <Badge key={t} variant="secondary" className="rounded-md font-mono text-xs font-normal">
            {t}
          </Badge>
        ))}
      </div>
    </SpotlightCard>
  );
}

/** Timeline whose rail fills in as you scroll (Aceternity-style tracing beam). */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title="Five years shipping AI and data systems to production."
        description="From real-time ML pipelines at CommerceIQ to LLM assistants and MLOps at Samsung."
      />

      <div ref={ref} className="relative">
        {/* rail */}
        <div className="absolute top-2 bottom-0 left-[7px] w-px bg-border md:left-[calc(12rem+7px)]" />
        <motion.div
          style={{ height }}
          className="absolute top-2 left-[7px] w-px bg-gradient-to-b from-brand via-brand to-transparent md:left-[calc(12rem+7px)]"
        />

        <div className="grid gap-16">
          {experience.map((job) => (
            <div key={job.company} className="relative grid gap-4 pl-10 md:grid-cols-[12rem_1fr] md:gap-0 md:pl-0">
              <div className="md:sticky md:top-32 md:self-start md:pr-10">
                <p className="font-mono text-sm text-muted-foreground">{job.period}</p>
                <p className="mt-1 text-lg font-medium">{job.company}</p>
              </div>
              <span className="absolute top-1.5 left-0 grid size-[15px] place-items-center rounded-full border bg-background md:left-48">
                <span className={job.current ? "size-[7px] rounded-full bg-brand" : "size-[7px] rounded-full bg-muted-foreground/40"} />
              </span>
              <div className="md:pl-12">
                <JobCard job={job} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
