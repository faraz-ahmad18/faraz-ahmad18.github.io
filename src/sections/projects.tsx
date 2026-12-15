import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Maximize2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal, ModalBody, ModalContent, ModalFooter } from "@/components/fx/animated-modal";
import { SpotlightCard } from "@/components/fx/spotlight-card";
import { Reveal } from "@/components/fx/reveal";
import { SectionHeading } from "@/components/section-heading";
import { projectFilters, projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <SpotlightCard containerClassName="group" className="flex flex-col overflow-hidden">
      <button
        onClick={onOpen}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b text-left"
        aria-label={`Open details for ${project.title}`}
      >
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="size-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />
        <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full border bg-background/70 opacity-0 backdrop-blur transition group-hover:opacity-100">
          <Maximize2 className="size-4" />
        </span>
      </button>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="font-mono text-xs tracking-wider text-brand uppercase">
            {project.type}
            {project.year && <span className="text-muted-foreground"> · {project.year}</span>}
          </p>
          <h3 className="mt-1.5 text-xl font-semibold tracking-tight">{project.title}</h3>
          <p className="mt-2 text-muted-foreground">{project.summary}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Badge key={t} variant="secondary" className="rounded-md font-mono text-xs font-normal">
              {t}
            </Badge>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Button size="sm" variant="outline" className="rounded-full" onClick={onOpen}>
            Details
          </Button>
          <Button asChild size="sm" variant="ghost" className="rounded-full">
            <a href={project.github} target="_blank" rel="noreferrer">
              <SiGithub /> Code
            </a>
          </Button>
          {project.demo && (
            <Button asChild size="sm" variant="ghost" className="rounded-full">
              <a href={project.demo} target="_blank" rel="noreferrer">
                {project.demoLabel ?? "Live"} <ArrowUpRight />
              </a>
            </Button>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]["id"]>("all");
  // `selected` outlives `open` so the modal can animate out with its content intact.
  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const openProject = (p: Project) => {
    setSelected(p);
    setOpen(true);
  };
  const visible = projects.filter((p) => filter === "all" || p.categories.includes(filter));

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading
        index="04"
        eyebrow="Projects"
        title="Things I've built on my own time."
        description="Full-stack AI products and computer vision. Click any card for the details."
      />

      <Reveal className="mb-10 flex">
        <div className="inline-flex rounded-full border bg-muted/50 p-1" role="tablist" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-sm transition-colors",
                filter === f.id ? "text-background" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {filter === f.id && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <ProjectCard project={p} onOpen={() => openProject(p)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Modal open={open} onOpenChange={setOpen}>
        {selected && (
          <ModalBody label={selected.title}>
            <div className="aspect-[16/8] shrink-0 overflow-hidden border-b">
              <motion.img
                src={selected.image}
                alt={`${selected.title} screenshot`}
                className="size-full object-cover"
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <ModalContent>
              <p className="font-mono text-xs tracking-wider text-brand uppercase">{selected.type}</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight">{selected.title}</h3>
              <p className="mt-3 text-lg text-muted-foreground">{selected.summary}</p>
              <ul className="mt-6 grid gap-3">
                {selected.details.map((d, i) => (
                  <motion.li
                    key={d}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.07 }}
                    className="flex gap-3"
                  >
                    <Check className="mt-0.5 size-5 shrink-0 text-brand" />
                    <span>{d}</span>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {selected.tech.map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, y: 6, rotate: -4 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                  >
                    <Badge variant="outline" className="rounded-md font-mono text-xs font-normal">{t}</Badge>
                  </motion.span>
                ))}
              </div>
            </ModalContent>
            <ModalFooter>
              <Button asChild variant="outline" className="rounded-full">
                <a href={selected.github} target="_blank" rel="noreferrer">
                  <SiGithub /> View code
                </a>
              </Button>
              {selected.demo && (
                <Button asChild className="rounded-full">
                  <a href={selected.demo} target="_blank" rel="noreferrer">
                    {selected.demoLabel ?? "Live demo"} <ArrowUpRight />
                  </a>
                </Button>
              )}
            </ModalFooter>
          </ModalBody>
        )}
      </Modal>
    </section>
  );
}
