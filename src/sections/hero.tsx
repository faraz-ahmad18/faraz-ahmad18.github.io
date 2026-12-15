import { useRef, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { FlipWords } from "@/components/fx/flip-words";
import { NumberTicker } from "@/components/fx/number-ticker";
import { profile, socials, stats } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

function Letters({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ delay: delay + i * 0.04, duration: 0.9, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(30);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}% ${my}%, var(--brand-soft), transparent 65%)`;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  function onMove(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  }

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-16"
    >
      {/* backdrop: grid + cursor spotlight + top beam */}
      <div className="absolute inset-0 -z-10 bg-grid mask-radial" />
      <motion.div className="absolute inset-0 -z-10" style={{ background: spotlight }} />
      <div className="absolute top-0 left-1/2 -z-10 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
      <div className="absolute top-0 left-1/2 -z-10 h-48 w-2/3 -translate-x-1/2 bg-brand/10 blur-3xl" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-8 flex items-center gap-3 font-mono text-xs tracking-wide text-muted-foreground"
          >
            <span className="h-px w-8 bg-brand" />
            <span>
              {profile.status} <span className="text-foreground/30">/</span> {profile.location.split(",")[0]}
            </span>
          </motion.div>

          <h1 className="text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.9] font-semibold tracking-[-0.045em]">
            <Letters text={profile.firstName} delay={0.1} />
            <br />
            <span className="text-muted-foreground/50">
              <Letters text={profile.lastName} delay={0.3} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-baseline gap-x-2 font-mono text-base sm:text-lg"
          >
            <span className="text-muted-foreground">~/</span>
            <FlipWords words={profile.roles} className="text-brand" />
            <span className="inline-block h-5 w-2 translate-y-0.5 animate-pulse bg-brand/80" />
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease }}
          className="flex flex-col gap-6"
        >
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Senior Software Engineer at <span className="text-foreground">{profile.company}</span> with
            5+ years building production{" "}
            <span className="text-foreground">LLM applications, ML infrastructure</span> and distributed
            backend systems, from RAG and MLOps to Next.js front ends and Kubernetes services.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="group rounded-full">
              <a href="#experience">
                View my work
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <a href={`mailto:${profile.email}`}>Get in touch</a>
            </Button>
          </div>
          <div className="flex items-center gap-1">
            {socials
              .filter((s) => s.label !== "CodeChef")
              .map((s) => (
                <Tooltip key={s.label}>
                  <TooltipTrigger asChild>
                    <a
                      href={s.href}
                      target={s.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noreferrer"
                      aria-label={s.label}
                      className="grid size-10 place-items-center rounded-full text-muted-foreground transition hover:-translate-y-0.5 hover:bg-accent hover:text-foreground"
                    >
                      <s.icon className="size-[18px]" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>{s.label}</TooltipContent>
                </Tooltip>
              ))}
          </div>
        </motion.div>

        {/* stats strip */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease }}
          className="grid grid-cols-2 overflow-hidden rounded-2xl border bg-border/60 [gap:1px] sm:grid-cols-4 lg:col-span-2"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-background/80 p-5 backdrop-blur sm:p-6">
              <dd className="flex items-baseline text-3xl font-semibold tracking-tight sm:text-4xl">
                <NumberTicker value={s.value} />
                <span className="text-brand">{s.suffix}</span>
              </dd>
              <dt className="mt-1 text-sm text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground md:block"
      >
        <motion.span
          className="block"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
