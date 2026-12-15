import { Reveal } from "@/components/fx/reveal";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-12 flex flex-col gap-4 md:mb-16">
      <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
        <span className="text-brand">{index}</span>
        <span className="h-px w-8 bg-border" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-lg text-pretty text-muted-foreground">{description}</p>
      )}
    </Reveal>
  );
}
