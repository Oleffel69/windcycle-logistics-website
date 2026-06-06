import { ArrowDown, ArrowRight } from "lucide-react";
import { processSteps } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function ProcessFlow() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase text-wind-green">Project process</p>
          <h2 className="mt-3 text-3xl font-bold text-wind-navy sm:text-4xl">
            A structured path from blade assessment to closeout
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            WindCycle works as the coordination layer between owners, utilities,
            contractors, landfill operators, transportation providers, shredding
            teams, and recycling partners.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:hidden">
          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal delay={index * 0.03} key={step.title}>
                <div className="rounded-lg border border-wind-line bg-white p-5 shadow-soft">
                  <div className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-wind-ice text-wind-blue">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-bold text-wind-navy">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
                {index < processSteps.length - 1 ? (
                  <div className="flex justify-center py-2 text-wind-green">
                    <ArrowDown aria-hidden="true" className="h-6 w-6" />
                  </div>
                ) : null}
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 hidden lg:grid lg:grid-cols-6 lg:items-stretch lg:gap-3">
          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal delay={index * 0.04} key={step.title}>
                <div className="relative h-full rounded-lg border border-wind-line bg-white p-5 shadow-soft">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-wind-ice text-wind-blue">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-wind-navy">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
                  {index < processSteps.length - 1 ? (
                    <span className="absolute -right-5 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-wind-line bg-white text-wind-green shadow-line">
                      <ArrowRight aria-hidden="true" className="h-5 w-5" />
                    </span>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
