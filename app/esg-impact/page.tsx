import type { Metadata } from "next";
import Image from "next/image";
import { impactPrinciples } from "@/lib/site";
import { MetricGrid } from "@/components/MetricGrid";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "ESG Impact",
  description:
    "Circular economy, landfill reduction, renewable energy lifecycle management, and sustainable material recovery planning for wind turbine blade disposal.",
  alternates: {
    canonical: "/esg-impact"
  }
};

export default function ESGImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="ESG Impact"
        title="Responsible blade disposal supports the full lifecycle of renewable energy"
      >
        WindCycle helps project teams evaluate circular economy opportunities,
        reduce landfill reliance where feasible, and document responsible
        decommissioning decisions.
      </PageHeader>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Lifecycle thinking"
              title="From renewable generation to responsible end-of-life planning"
            >
              Wind turbine blades are durable composite structures, which makes
              disposal and recycling coordination complex. WindCycle brings a
              structured planning layer to help owners, utilities, contractors,
              and landfill operators compare realistic options.
            </SectionHeading>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-wind-line shadow-soft">
              <Image
                alt="Composite blade material recovery planning in an engineering workspace"
                className="h-full w-full object-cover"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                src="/images/material-recovery.png"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-wind-ice py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Impact priorities"
              title="ESG workstreams WindCycle helps coordinate"
            >
              The company focuses on practical, documentable decisions that fit
              the project location, material volume, vendor availability, and
              stakeholder requirements.
            </SectionHeading>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {impactPrinciples.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <Reveal delay={index * 0.04} key={principle.title}>
                  <article className="h-full rounded-lg border border-wind-line bg-white p-6 shadow-soft">
                    <span className="flex h-12 w-12 items-center justify-center rounded-md bg-wind-ice text-wind-blue">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-wind-navy">
                      {principle.title}
                    </h3>
                    <p className="mt-3 leading-7 text-slate-600">
                      {principle.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Metrics"
              title="Placeholder impact metrics ready for project data"
            >
              These values are intentionally marked as placeholders until
              WindCycle has verified project data and client-approved reporting
              boundaries.
            </SectionHeading>
          </Reveal>
          <div className="mt-10">
            <MetricGrid />
          </div>
        </div>
      </section>
    </>
  );
}
