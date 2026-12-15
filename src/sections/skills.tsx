import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Marquee } from "@/components/fx/marquee";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { Reveal } from "@/components/fx/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups, type Skill } from "@/data/portfolio";

const all = skillGroups.flatMap((g) => g.items);
const half = Math.ceil(all.length / 2);

function Chip({ skill }: { skill: Skill }) {
  return (
    <div className="flex items-center gap-2.5 rounded-full border bg-card/60 px-4 py-2 text-sm whitespace-nowrap">
      <skill.icon className="size-4" style={{ color: skill.color }} />
      {skill.name}
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          eyebrow="Stack"
          title="Tools I reach for."
          description="LLMs and ML infrastructure on top of a solid full-stack, cloud-native foundation."
        />
      </div>

      <Reveal className="grid gap-4">
        <Marquee duration={45}>
          {all.slice(0, half).map((s) => <Chip key={s.name} skill={s} />)}
        </Marquee>
        <Marquee duration={55} reverse>
          {all.slice(half).map((s) => <Chip key={s.name} skill={s} />)}
        </Marquee>
      </Reveal>

      <div className="mx-auto mt-16 max-w-6xl px-6">
        <Reveal>
          <Tabs defaultValue={skillGroups[0].title} className="gap-6">
            <TabsList className="h-auto w-full flex-wrap justify-start gap-1 rounded-full p-1 sm:w-fit">
              {skillGroups.map((g) => (
                <TabsTrigger key={g.title} value={g.title} className="rounded-full px-4 py-1.5">
                  {g.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {skillGroups.map((g) => (
              <TabsContent key={g.title} value={g.title}>
                <p className="mb-4 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  Proficiency · <span className="text-brand">{g.level}</span>
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {g.items.map((s, i) => (
                    <motion.div
                      key={s.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <SpotlightCard size={180} containerClassName="group" className="flex aspect-[4/3] flex-col lg:aspect-[2/1] items-center justify-center gap-3 p-4">
                        <s.icon
                          className="size-9 transition-transform duration-300 group-hover:scale-110"
                          style={{ color: s.color }}
                        />
                        <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                          {s.name}
                        </span>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
