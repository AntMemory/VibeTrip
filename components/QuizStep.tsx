import type { ReactNode } from "react";

interface QuizStepProps {
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function QuizStep({ eyebrow, title, description, children }: QuizStepProps) {
  return (
    <section className="rounded-lg border border-sky-100 bg-white/96 p-5 shadow-glow backdrop-blur sm:p-7">
      <p className="text-xs font-black uppercase text-lagoon">{eyebrow}</p>
      <h1 className="hero-title mt-3 text-3xl font-black text-ink sm:text-5xl">{title}</h1>
      {description ? <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{description}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}
