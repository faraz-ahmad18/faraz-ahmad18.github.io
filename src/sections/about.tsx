import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Briefcase, GraduationCap, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/fx/reveal";
import { RichText } from "@/components/fx/rich-text";
import { SectionHeading } from "@/components/section-heading";
import { about, profile } from "@/data/portfolio";

/** Photo that tilts in 3D toward the cursor. */
function TiltPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-8, 8]), { stiffness: 150, damping: 18 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = ref.current!.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] overflow-hidden rounded-3xl border bg-card"
      >
        {/* backdrop for the transparent cutout: grid + warm glow behind the head */}
        <div className="absolute inset-0 bg-grid [background-size:32px_32px] mask-radial" />
        <div className="absolute top-[18%] left-1/2 size-[75%] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl" />
        <img
          src={profile.portrait}
          alt="Portrait of Faraz Ahmad"
          loading="lazy"
          decoding="async"
          className="absolute bottom-0 left-1/2 w-[112%] max-w-none drop-shadow-2xl"
          style={{ transform: "translateX(-50%) translateZ(20px)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
        <div
          className="absolute inset-x-4 bottom-4 rounded-2xl border bg-background/70 p-4 backdrop-blur-md"
          style={{ transform: "translateZ(40px)" }}
        >
          <ul className="grid gap-2 text-sm">
            <li className="flex items-center gap-2.5"><MapPin className="size-4 text-brand" /> {profile.location}</li>
            <li className="flex items-center gap-2.5"><Briefcase className="size-4 text-brand" /> {profile.company}</li>
            <li className="flex items-center gap-2.5"><GraduationCap className="size-4 text-brand" /> {profile.education}</li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 text-brand" />
              <a href={`mailto:${profile.email}`} className="underline-offset-4 hover:underline">{profile.email}</a>
            </li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading index="01" eyebrow="About" title="Engineer who cares about the milliseconds and the dollars." />
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <Reveal>
          <TiltPhoto />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-6">
          <h3 className="text-2xl font-medium tracking-tight">Hello, I'm Faraz.</h3>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed text-pretty text-muted-foreground">
              <RichText text={p} />
            </p>
          ))}
          <div className="mt-2 flex flex-wrap gap-2">
            {about.highlights.map((h, i) => (
              <motion.div
                key={h}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.05 }}
              >
                <Badge variant="outline" className="rounded-full px-3 py-1 text-sm font-normal">
                  <span className="size-1.5 rounded-full bg-brand" />
                  {h}
                </Badge>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
