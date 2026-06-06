import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export function PageHeader({ eyebrow, title, children }: PageHeaderProps) {
  return (
    <section className="bg-wind-ice bg-grid-faint field-grid">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal className="max-w-4xl">
          <p className="text-sm font-bold uppercase text-wind-green">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-bold text-wind-navy sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">{children}</p>
        </Reveal>
      </div>
    </section>
  );
}
