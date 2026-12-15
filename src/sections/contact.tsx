import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/fx/reveal";
import { nav, profile, socials } from "@/data/portfolio";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }
  return (
    <Button variant="outline" size="lg" className="rounded-full font-mono" onClick={copy}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "ok" : "copy"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.15 }}
          className="flex items-center gap-2"
        >
          {copied ? <Check className="text-emerald-500" /> : <Copy />}
          {copied ? "Copied to clipboard" : profile.email}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}

export function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t">
      <div className="absolute inset-0 -z-10 bg-grid mask-radial opacity-70" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-64 w-3/4 -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />

      <div className="mx-auto max-w-6xl px-6 pt-24 pb-10 md:pt-32">
        <Reveal className="flex flex-col items-start gap-8">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <span className="text-brand">07</span>
            <span className="h-px w-8 bg-border" />
            <span>Contact</span>
          </div>
          <h2 className="max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance">
            Let's build something <span className="text-brand">great</span> together.
          </h2>
          <p className="max-w-xl text-lg text-muted-foreground">
            Open to exciting opportunities, collaborations, and interesting conversations.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="group rounded-full">
              <a href={`mailto:${profile.email}`}>
                <Mail /> Get in touch
                <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>
            <CopyEmail />
          </div>
        </Reveal>

        <div className="mt-24 grid gap-10 border-t pt-10 sm:grid-cols-2">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {nav.filter((n) => n.id !== "contact").map((n) => (
              <a key={n.id} href={`#${n.id}`} className="transition-colors hover:text-foreground">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap gap-1 sm:justify-end">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
                className="grid size-10 place-items-center rounded-full text-muted-foreground transition hover:-translate-y-0.5 hover:bg-accent hover:text-foreground"
              >
                <s.icon className="size-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 font-mono text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Faraz Ahmad. Designed & built by me.</p>
        </div>
      </div>
    </footer>
  );
}
