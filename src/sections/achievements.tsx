import { motion } from "motion/react";
import {
  ArrowUpRight, Award, BadgeCheck, Briefcase, Code2, Laptop, Network, Star, Trophy,
} from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { RichText } from "@/components/fx/rich-text";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { SectionHeading } from "@/components/section-heading";
import { achievements, type Achievement } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const icons: Record<Achievement["icon"], React.ComponentType<{ className?: string }>> = {
  star: Star,
  trophy: Trophy,
  cert: BadgeCheck,
  award: Award,
  network: Network,
  laptop: Laptop,
  briefcase: Briefcase,
  code: Code2,
  google: SiGoogle,
};

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading
        index="05"
        eyebrow="Recognition"
        title="Achievements & certifications."
        description="Competitive programming, certifications and recognition along the way."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = icons[a.icon];
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={cn(a.featured && "lg:col-span-2")}
            >
              <SpotlightCard containerClassName="group" className="flex flex-col gap-4 p-6">
                <div className="flex items-start justify-between">
                  <span
                    className={cn(
                      "grid size-11 place-items-center rounded-xl border",
                      a.featured ? "bg-brand-soft text-brand" : "bg-muted text-foreground",
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  {a.href && (
                    <a
                      href={a.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${a.linkLabel}: ${a.title}`}
                      className="grid size-9 place-items-center rounded-full text-muted-foreground transition group-hover:bg-accent group-hover:text-foreground hover:rotate-45"
                    >
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
                <div className="mt-auto">
                  <h3 className={cn("font-semibold tracking-tight", a.featured ? "text-2xl" : "text-lg")}>
                    {a.title}
                  </h3>
                  <p className="mt-1.5 text-pretty text-muted-foreground">
                    <RichText text={a.text} />
                  </p>
                  {a.href && (
                    <a
                      href={a.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-sm text-brand underline-offset-4 hover:underline"
                    >
                      {a.linkLabel}
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
